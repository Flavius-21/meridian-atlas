#!/usr/bin/env python3
"""
Meridian Atlas 本地全栈服务 (零第三方依赖，纯 Python 标准库)
功能：
1. 静态文件服务 (index.html, styles.css, data/, js/)
2. 多引擎级联实时机票查询 (/api/flights)：
   按优先级顺序自动尝试已配置的 API 引擎：
   - Amadeus Self-Service API (~2000次/月免费)
   - SerpApi Google Flights (100~250次/月免费，含廉航)
   - RapidAPI Skyscanner (sky-scrapper / skyscanner80，50~100次/月免费)
3. 按自然日持久化缓存 (data/flight_cache.json)：
   - 同一天内重复查同一航线+日期，直接返回当日全部已排序航班（0 额度消耗）
   - 跨天后自动重新拉取最新实时报价
   - 若所有引擎均失败或未配 Key，自动回退到该航线最近一次成功查到的历史缓存（标注缓存日期）
"""

import base64
from concurrent.futures import ThreadPoolExecutor
import json
import os
import re
import ssl
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
CACHE_FILE = DATA_DIR / "flight_cache.json"
CONFIG_FILE = DATA_DIR / "api_config.json"
TILE_CACHE_DIR = DATA_DIR / "tile_cache"
TILE_PATH_RE = re.compile(r"^/api/tiles/(voyager|bing|dark|topo)/(\d{1,2})/(\d+)/(\d+)\.png$")


def tile_to_quadkey(x: int, y: int, z: int) -> str:
    digits = []
    for i in range(z, 0, -1):
        d = 0
        mask = 1 << (i - 1)
        if (x & mask) != 0:
            d += 1
        if (y & mask) != 0:
            d += 2
        digits.append(str(d))
    return "".join(digits)


def build_tile_urls(style: str, z: int, x: int, y: int):
    qk = tile_to_quadkey(x, y, z)
    sub_num = (x + y) % 4
    sub_abc = ("a", "b", "c")[(x + y) % 3]
    if style in ("voyager", "dark"):
        # 原版经典 OSM Carto 风格官方合规镜像（德国 FOSSGIS + 法国 OSMFR），零封禁
        return [
            f"https://tile.openstreetmap.de/{z}/{x}/{y}.png",
            f"https://{sub_abc}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png",
        ]
    if style == "bing":
        # 微软 Bing Akamai 全球 CDN（130ms 极速全中文 + 山体阴影 + 纯 WGS84）
        return [
            f"https://t{sub_num}.ssl.ak.dynamic.tiles.virtualearth.net/comp/ch/{qk}?mkt=zh-CN&it=G,L&shading=hill&og=2000&n=z",
            f"https://t{(sub_num + 1) % 4}.ssl.ak.dynamic.tiles.virtualearth.net/comp/ch/{qk}?mkt=zh-CN&it=G,L&shading=hill&og=2000&n=z",
        ]
    # topo：高清卫星+山体标注混合（Bing 卫星图 ~150ms），备源 OpenTopoMap
    return [
        f"https://t{sub_num}.ssl.ak.tiles.virtualearth.net/tiles/h{qk}.jpeg?mkt=zh-CN&g=14000",
        f"https://{sub_abc}.tile.opentopomap.org/{z}/{x}/{y}.png",
    ]


def fetch_cached_tile(style: str, z: int, x: int, y: int):
    cache_path = TILE_CACHE_DIR / style / str(z) / str(x) / f"{y}.bin"
    if cache_path.exists():
        try:
            data = cache_path.read_bytes()
            if data.startswith(b"\x89PNG"):
                return data, "image/png"
            if data.startswith(b"\xff\xd8"):
                return data, "image/jpeg"
        except Exception:
            pass

    ctx = ssl.create_default_context()
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
    }
    for url in build_tile_urls(style, z, x, y):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
                data = resp.read()
                ctype = None
                if data.startswith(b"\x89PNG") and len(data) > 100:
                    ctype = "image/png"
                elif data.startswith(b"\xff\xd8") and len(data) > 100:
                    ctype = "image/jpeg"
                if ctype:
                    try:
                        cache_path.parent.mkdir(parents=True, exist_ok=True)
                        tmp = cache_path.with_suffix(".tmp")
                        tmp.write_bytes(data)
                        tmp.replace(cache_path)
                    except Exception:
                        pass
                    return data, ctype
        except Exception:
            continue
    return None, None

PORT = int(os.environ.get("PORT", "8765"))

# 内存级 Amadeus OAuth Token 缓存
_AMADEUS_TOKEN = {"token": None, "expires_at": 0}


def load_json_file(path: Path, default):
    if not path.exists():
        return default
    try:
        with path.open("r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def save_json_file(path: Path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    tmp.replace(path)


def default_config():
    return {
        "order": ["google_web", "serpapi", "rapidapi"],
        "google_web": {"enabled": True},
        "amadeus": {"clientId": "", "clientSecret": "", "env": "test"},
        "serpapi": {"apiKey": ""},
        "rapidapi": {"apiKey": "", "host": "sky-scrapper.p.rapidapi.com"},
    }


def get_config():
    cfg = default_config()
    saved = load_json_file(CONFIG_FILE, {})
    if isinstance(saved, dict):
        if isinstance(saved.get("order"), list) and saved["order"]:
            order = [k for k in saved["order"] if k in PROVIDERS]
            if "google_web" not in order:
                order = ["google_web"] + order
            cfg["order"] = order
        for k in ("google_web", "amadeus", "serpapi", "rapidapi"):
            if isinstance(saved.get(k), dict):
                cfg[k].update(saved[k])
    return cfg


def http_json(url, method="GET", headers=None, data=None, timeout=18):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        raw = resp.read().decode("utf-8", errors="replace")
        return json.loads(raw)


def parse_iso_duration(dur: str) -> str:
    if not dur:
        return ""
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?", dur)
    if not m:
        return dur
    h = m.group(1) or "0"
    mins = m.group(2) or "0"
    return f"{h}h{mins}m"


def parse_minutes_duration(mins) -> str:
    try:
        m = int(mins)
        return f"{m // 60}h{m % 60}m"
    except Exception:
        return ""


# ==================== 引擎 0: Google Flights 免Key公开页实时解析（纯标准库） ====================
def _pb_varint(n: int) -> bytes:
    out = bytearray()
    while True:
        b = n & 0x7F
        n >>= 7
        out.append(b | 0x80 if n else b)
        if not n:
            break
    return bytes(out)


def _pb_field_varint(num: int, val: int) -> bytes:
    return _pb_varint((num << 3) | 0) + _pb_varint(val)


def _pb_field_bytes(num: int, data) -> bytes:
    if isinstance(data, str):
        data = data.encode("utf-8")
    return _pb_varint((num << 3) | 2) + _pb_varint(len(data)) + data


def _build_gflights_tfs(origin: str, destination: str, dep_date: str) -> str:
    orig_msg = _pb_field_varint(1, 1) + _pb_field_bytes(2, origin.upper())
    dest_msg = _pb_field_varint(1, 1) + _pb_field_bytes(2, destination.upper())
    leg_msg = _pb_field_bytes(2, dep_date) + _pb_field_bytes(13, orig_msg) + _pb_field_bytes(14, dest_msg)
    root = (
        _pb_field_varint(1, 28)
        + _pb_field_varint(2, 2)
        + _pb_field_bytes(3, leg_msg)
        + _pb_field_varint(8, 1)
        + _pb_field_varint(9, 1)
        + _pb_field_varint(14, 1)
        + _pb_field_varint(19, 2)
    )
    return base64.urlsafe_b64encode(root).decode("ascii").rstrip("=")


METRO_PRIMARY_AIRPORT = {
    "TYO": "NRT", "PAR": "CDG", "LON": "LHR", "NYC": "JFK", "ROM": "FCO",
    "MIL": "MXP", "SEL": "ICN", "OSA": "KIX", "BJS": "PEK", "SHA": "PVG",
    "MOW": "SVO", "STO": "ARN", "RIO": "GIG", "BUE": "EZE", "SAO": "GRU",
    "YTO": "YYZ", "YMQ": "YUL", "WAS": "IAD", "CHI": "ORD",
}

METRO_AIRPORT_PAIRS = {
    "TYO": ["NRT", "HND"],
    "PAR": ["CDG", "ORY"],
    "LON": ["LHR", "LGW"],
    "NYC": ["JFK", "EWR"],
    "SHA": ["PVG", "SHA"],
    "BJS": ["PEK", "PKX"],
    "SEL": ["ICN", "GMP"],
    "OSA": ["KIX", "ITM"],
    "MIL": ["MXP", "LIN"],
    "ROM": ["FCO", "CIA"],
    "IST": ["IST", "SAW"],
    "MOW": ["SVO", "DME"],
}


def _fmt_hm(hm) -> str:
    if not isinstance(hm, list) or not hm:
        return "--:--"
    h = int(hm[0] or 0) if len(hm) > 0 else 0
    m = int(hm[1] or 0) if len(hm) > 1 else 0
    return f"{h:02d}:{m:02d}"


def _fmt_ymd(ymd) -> str:
    if isinstance(ymd, list) and len(ymd) >= 3 and all(x is not None for x in ymd[:3]):
        return f"{int(ymd[0]):04d}-{int(ymd[1]):02d}-{int(ymd[2]):02d}"
    return ""


def _calc_day_offset(d1_str: str, d2_str: str) -> int:
    try:
        return (date.fromisoformat(d2_str) - date.fromisoformat(d1_str)).days
    except Exception:
        return 0


def _fetch_gflights_single(origin, destination, dep_date):
    tfs = _build_gflights_tfs(origin, destination, dep_date)
    url = f"https://www.google.com/travel/flights/search?tfs={tfs}&hl=zh-CN&curr=CNY"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    }
    html = ""
    final_url = url
    last_err = None
    for attempt in range(2):
        try:
            req = urllib.request.Request(url, headers=headers)
            ctx = ssl.create_default_context()
            with urllib.request.urlopen(req, timeout=14, context=ctx) as resp:
                final_url = resp.geturl()
                html = resp.read().decode("utf-8", errors="ignore")
            last_err = None
            break
        except Exception as e:
            last_err = e
            if attempt == 0:
                time.sleep(0.5)
    if last_err is not None:
        raise last_err

    if "/sorry/" in final_url or "consent.google" in final_url or "Before you continue to Google" in html:
        return None, None, "Google Flights 公开页触发人机校验或地区提示，已自动跳过"

    m = re.search(r"AF_initDataCallback\(\{key:\s*'ds:1',\s*hash:\s*'[^']+',\s*data:([\s\S]*?),\s*sideChannel:", html)
    if not m:
        return None, None, "Google Flights 页面结构未返回航班数据集"

    try:
        data = json.loads(m.group(1))
    except Exception:
        return None, None, "Google Flights 航班数据 JSON 解析失败"

    # 解析历史价格研判（data[5]: [flag, [None, cur], [None, ...], [None, diff], [None, low], [None, high]]）
    price_insights = None
    try:
        p5 = data[5] if len(data) > 5 and isinstance(data[5], list) else None
        if p5 and len(p5) >= 6:
            cur_p = p5[1][1] if isinstance(p5[1], list) and len(p5[1]) > 1 else None
            typ_low = p5[4][1] if isinstance(p5[4], list) and len(p5[4]) > 1 else None
            typ_high = p5[5][1] if isinstance(p5[5], list) and len(p5[5]) > 1 else None
            if isinstance(typ_low, (int, float)) and isinstance(typ_high, (int, float)) and typ_low > 0:
                level = "typical"
                if isinstance(cur_p, (int, float)):
                    if cur_p < typ_low:
                        level = "low"
                    elif cur_p > typ_high:
                        level = "high"
                price_insights = {
                    "typicalLow": round(float(typ_low)),
                    "typicalHigh": round(float(typ_high)),
                    "currentLowest": round(float(cur_p)) if isinstance(cur_p, (int, float)) else None,
                    "level": level,
                }
    except Exception:
        price_insights = None

    offers = []
    seen = set()
    for bucket_idx in (2, 3):
        if bucket_idx >= len(data) or not isinstance(data[bucket_idx], list) or not data[bucket_idx]:
            continue
        flights = data[bucket_idx][0]
        if not isinstance(flights, list):
            continue
        is_best_bucket = bucket_idx == 2
        for entry in flights:
            try:
                info = entry[0]
                price_block = entry[1] if len(entry) > 1 else None
                raw_price = None
                if isinstance(price_block, list) and price_block and isinstance(price_block[0], list) and len(price_block[0]) > 1:
                    rp = price_block[0][1]
                    if isinstance(rp, (int, float)) and rp > 0:
                        raw_price = round(float(rp))

                carrier_code = info[0]
                airline_names = info[1] if isinstance(info[1], list) else []
                segs = info[2] if isinstance(info[2], list) else []
                if not segs:
                    continue

                legs = []
                for s in segs:
                    s_dep_ap = str(s[3] or "") if len(s) > 3 else ""
                    s_dep_name = str(s[4] or s_dep_ap) if len(s) > 4 else s_dep_ap
                    s_arr_name = str(s[5] or "") if len(s) > 5 else ""
                    s_arr_ap = str(s[6] or "") if len(s) > 6 else ""
                    s_dep_t = _fmt_hm(s[8] if len(s) > 8 else None)
                    s_arr_t = _fmt_hm(s[10] if len(s) > 10 else None)
                    s_dur_m = int(s[11]) if len(s) > 11 and isinstance(s[11], (int, float)) else 0
                    s_legroom = str(s[14] or (s[30] if len(s) > 30 else "") or "")
                    s_aircraft = str(s[17] or "") if len(s) > 17 else ""
                    s_dep_date = _fmt_ymd(s[20] if len(s) > 20 else None) or dep_date
                    s_arr_date = _fmt_ymd(s[21] if len(s) > 21 else None) or s_dep_date
                    s_fno = ""
                    s_airline = airline_names[0] if airline_names else str(carrier_code)
                    if len(s) > 22 and isinstance(s[22], list):
                        f22 = s[22]
                        if len(f22) >= 2:
                            s_fno = f"{f22[0] or ''}{f22[1] or ''}"
                        if len(f22) >= 4 and f22[3]:
                            s_airline = str(f22[3])
                    legs.append(
                        {
                            "depAirport": s_dep_ap,
                            "depAirportName": s_dep_name,
                            "arrAirport": s_arr_ap,
                            "arrAirportName": s_arr_name or s_arr_ap,
                            "depDate": s_dep_date,
                            "depTime": s_dep_t,
                            "arrDate": s_arr_date,
                            "arrTime": s_arr_t,
                            "durationMin": s_dur_m,
                            "duration": parse_minutes_duration(s_dur_m) if s_dur_m else "",
                            "airline": s_airline,
                            "flightNo": s_fno,
                            "aircraft": s_aircraft,
                            "legroom": s_legroom,
                        }
                    )

                layovers = []
                raw_lays = info[13] if len(info) > 13 and isinstance(info[13], list) else []
                for lay in raw_lays:
                    if isinstance(lay, list) and len(lay) >= 2:
                        lm = int(lay[0]) if isinstance(lay[0], (int, float)) else 0
                        l_ap = str(lay[1] or "")
                        l_name = str(lay[4] or l_ap) if len(lay) > 4 else l_ap
                        l_city = str(lay[5] or "") if len(lay) > 5 else ""
                        layovers.append(
                            {
                                "minutes": lm,
                                "duration": parse_minutes_duration(lm) if lm else "",
                                "airport": l_ap,
                                "airportName": l_name,
                                "city": l_city,
                            }
                        )

                dep_ap = str(info[3] or legs[0]["depAirport"]) if len(info) > 3 else legs[0]["depAirport"]
                arr_ap = str(info[6] or legs[-1]["arrAirport"]) if len(info) > 6 else legs[-1]["arrAirport"]
                dep_date_str = _fmt_ymd(info[4] if len(info) > 4 else None) or legs[0]["depDate"]
                arr_date_str = _fmt_ymd(info[7] if len(info) > 7 else None) or legs[-1]["arrDate"]
                day_offset = _calc_day_offset(dep_date_str, arr_date_str)
                dep_t = _fmt_hm(info[5] if len(info) > 5 else None)
                if dep_t == "--:--":
                    dep_t = legs[0]["depTime"]
                arr_t = _fmt_hm(info[8] if len(info) > 8 else None)
                if arr_t == "--:--":
                    arr_t = legs[-1]["arrTime"]
                total_min = int(info[9]) if len(info) > 9 and isinstance(info[9], (int, float)) else sum(l["durationMin"] for l in legs)
                dur = parse_minutes_duration(total_min) if total_min else ""

                co2_kg = None
                co2_diff_pct = None
                if len(info) > 22 and isinstance(info[22], list):
                    e22 = info[22]
                    if len(e22) > 7 and isinstance(e22[7], (int, float)) and e22[7] > 0:
                        co2_kg = round(float(e22[7]) / 1000.0)
                    if len(e22) > 3 and isinstance(e22[3], (int, float)):
                        co2_diff_pct = int(round(float(e22[3])))

                airline_url = ""
                if len(info) > 24 and isinstance(info[24], list) and info[24] and isinstance(info[24][0], list) and len(info[24][0]) > 2:
                    airline_url = str(info[24][0][2] or "")

                aname = " + ".join(str(x) for x in airline_names[:2]) if airline_names else legs[0]["airline"]
                fno_summary = " / ".join(l["flightNo"] for l in legs if l["flightNo"])
                dedup_k = (raw_price, aname, fno_summary, dep_t, arr_t, dep_ap, arr_ap)
                if dedup_k in seen:
                    continue
                seen.add(dedup_k)

                offers.append(
                    {
                        "price": raw_price,
                        "currency": "CNY",
                        "airline": aname,
                        "flightNo": legs[0]["flightNo"],
                        "flightNos": fno_summary,
                        "depAirport": dep_ap,
                        "arrAirport": arr_ap,
                        "depTime": dep_t,
                        "arrTime": arr_t,
                        "dayOffset": day_offset,
                        "durationMin": total_min,
                        "duration": dur,
                        "stops": max(0, len(legs) - 1),
                        "legs": legs,
                        "layovers": layovers,
                        "co2Kg": co2_kg,
                        "co2DiffPct": co2_diff_pct,
                        "isBest": is_best_bucket,
                        "airlineUrl": airline_url,
                        "googleFlightsUrl": url,
                        "provider": "Google Flights (免Key直连)",
                    }
                )
            except Exception:
                continue

    # 有价格的按低价排前面，无实时价的附在末尾（避免丢掉航司班次）
    priced = [o for o in offers if isinstance(o["price"], (int, float)) and o["price"] > 0]
    unpriced = [o for o in offers if not (isinstance(o["price"], (int, float)) and o["price"] > 0)]
    priced.sort(key=lambda x: (x["price"], x["durationMin"]))
    unpriced.sort(key=lambda x: x["durationMin"])
    combined = priced + unpriced
    if not priced:
        return None, price_insights, "Google Flights 该航线/日期暂无公开报价"
    return combined[:35], price_insights, None


def _merge_gflights_offers(lists):
    seen = set()
    merged = []
    for lst in lists:
        for o in (lst or []):
            k = (o.get("price"), o.get("airline"), o.get("flightNos") or o.get("flightNo"), o.get("depTime"), o.get("arrTime"), o.get("depAirport"), o.get("arrAirport"))
            if k in seen:
                continue
            seen.add(k)
            merged.append(o)
    priced = [o for o in merged if isinstance(o.get("price"), (int, float)) and o["price"] > 0]
    unpriced = [o for o in merged if not (isinstance(o.get("price"), (int, float)) and o["price"] > 0)]
    priced.sort(key=lambda x: (x["price"], x.get("durationMin", 99999)))
    unpriced.sort(key=lambda x: x.get("durationMin", 99999))
    return (priced + unpriced)[:45], len(priced)


def fetch_google_flights_web(cfg, origin, destination, dep_date):
    if cfg and cfg.get("enabled") is False:
        return None, None, "已手动禁用 Google Flights 免Key直连"

    o_up = origin.upper()
    d_up = destination.upper()
    # 若出发地或目的地属于多机场都会代码（如 TYO=NRT+HND, PAR=CDG+ORY, LON=LHR+LGW 等），并发拉取双机场合并去重，覆盖量直接翻倍
    pairs = []
    if d_up in METRO_AIRPORT_PAIRS and o_up not in METRO_AIRPORT_PAIRS:
        pairs = [(o_up, ap) for ap in METRO_AIRPORT_PAIRS[d_up]]
    elif o_up in METRO_AIRPORT_PAIRS and d_up not in METRO_AIRPORT_PAIRS:
        pairs = [(ap, d_up) for ap in METRO_AIRPORT_PAIRS[o_up]]
    elif o_up in METRO_AIRPORT_PAIRS and d_up in METRO_AIRPORT_PAIRS:
        pairs = [(METRO_AIRPORT_PAIRS[o_up][0], METRO_AIRPORT_PAIRS[d_up][0]), (o_up, d_up)]

    if len(pairs) >= 2:
        with ThreadPoolExecutor(max_workers=2) as ex:
            futs = [ex.submit(_fetch_gflights_single, a, b, dep_date) for a, b in pairs]
            results = []
            for f in futs:
                try:
                    results.append(f.result())
                except Exception as e:
                    results.append((None, None, str(e)))
        all_lists = [r[0] for r in results if r[0]]
        insights = next((r[1] for r in results if r[1]), None)
        if all_lists:
            merged, priced_cnt = _merge_gflights_offers(all_lists)
            if priced_cnt > 0:
                return merged, insights, None
        errs = [r[2] for r in results if r[2]]
        if any("人机校验" in e for e in errs):
            return None, None, errs[0]

    offers, insights, err = _fetch_gflights_single(o_up, d_up, dep_date)
    if offers:
        return offers, insights, None
    if err and "人机校验" in err:
        return None, None, err
    alt_o = METRO_PRIMARY_AIRPORT.get(o_up, o_up)
    alt_d = METRO_PRIMARY_AIRPORT.get(d_up, d_up)
    if (alt_o, alt_d) != (o_up, d_up):
        time.sleep(0.5)
        offers2, insights2, err2 = _fetch_gflights_single(alt_o, alt_d, dep_date)
        if offers2:
            return offers2, insights2, None
        return None, insights2 or insights, err2 or err
    return None, insights, err


# ==================== 引擎 1: Amadeus Self-Service ====================
def fetch_amadeus(cfg, origin, destination, dep_date):
    cid = (cfg.get("clientId") or "").strip()
    csec = (cfg.get("clientSecret") or "").strip()
    if not cid or not csec:
        return None, "未配置 Amadeus Key"

    host = "api.amadeus.com" if cfg.get("env") == "prod" else "test.api.amadeus.com"
    now = time.time()
    if not _AMADEUS_TOKEN["token"] or now >= _AMADEUS_TOKEN["expires_at"] - 30:
        token_body = urllib.parse.urlencode(
            {"grant_type": "client_credentials", "client_id": cid, "client_secret": csec}
        ).encode("utf-8")
        token_res = http_json(
            f"https://{host}/v1/security/oauth2/token",
            method="POST",
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            data=token_body,
        )
        _AMADEUS_TOKEN["token"] = token_res["access_token"]
        _AMADEUS_TOKEN["expires_at"] = now + int(token_res.get("expires_in", 1500))

    qs = urllib.parse.urlencode(
        {
            "originLocationCode": origin,
            "destinationLocationCode": destination,
            "departureDate": dep_date,
            "adults": 1,
            "currencyCode": "CNY",
            "max": 25,
        }
    )
    res = http_json(
        f"https://{host}/v2/shopping/flight-offers?{qs}",
        headers={"Authorization": f"Bearer {_AMADEUS_TOKEN['token']}"},
    )
    carriers_dict = res.get("dictionaries", {}).get("carriers", {})
    offers = []
    for item in res.get("data", []):
        try:
            price = round(float(item["price"]["total"]))
            currency = item["price"].get("currency", "CNY")
            itin = item["itineraries"][0]
            segs = itin["segments"]
            first_seg = segs[0]
            last_seg = segs[-1]
            carrier_code = item.get("validatingAirlineCodes", [first_seg.get("carrierCode", "")])[0]
            carrier_name = carriers_dict.get(carrier_code, carrier_code)
            dep_t = first_seg["departure"]["at"][11:16]
            arr_t = last_seg["arrival"]["at"][11:16]
            offers.append(
                {
                    "price": price,
                    "currency": currency,
                    "airline": carrier_name,
                    "flightNo": f"{first_seg.get('carrierCode', '')}{first_seg.get('number', '')}",
                    "depTime": dep_t,
                    "arrTime": arr_t,
                    "duration": parse_iso_duration(itin.get("duration", "")),
                    "stops": max(0, len(segs) - 1),
                    "provider": "Amadeus",
                }
            )
        except Exception:
            continue

    offers.sort(key=lambda x: x["price"])
    if not offers:
        return None, "Amadeus 该航线/日期无可用报价"
    return offers, None


# ==================== 引擎 2: SerpApi Google Flights ====================
def fetch_serpapi(cfg, origin, destination, dep_date):
    key = (cfg.get("apiKey") or "").strip()
    if not key:
        return None, "未配置 SerpApi Key"

    qs = urllib.parse.urlencode(
        {
            "engine": "google_flights",
            "departure_id": origin,
            "arrival_id": destination,
            "outbound_date": dep_date,
            "type": "2",  # One way
            "currency": "CNY",
            "hl": "zh-cn",
            "api_key": key,
        }
    )
    res = http_json(f"https://serpapi.com/search.json?{qs}")
    if "error" in res:
        return None, f"SerpApi 错误: {res['error']}"

    raw_list = (res.get("best_flights") or []) + (res.get("other_flights") or [])
    offers = []
    for item in raw_list:
        try:
            price = item.get("price")
            if price is None:
                continue
            flights = item.get("flights") or []
            if not flights:
                continue
            first_f = flights[0]
            last_f = flights[-1]
            dep_t = (first_f.get("departure_airport", {}).get("time") or "")[-5:]
            arr_t = (last_f.get("arrival_airport", {}).get("time") or "")[-5:]
            offers.append(
                {
                    "price": round(float(price)),
                    "currency": "CNY",
                    "airline": first_f.get("airline", "航司"),
                    "flightNo": first_f.get("flight_number", ""),
                    "depTime": dep_t,
                    "arrTime": arr_t,
                    "duration": parse_minutes_duration(item.get("total_duration")),
                    "stops": max(0, len(flights) - 1),
                    "provider": "Google Flights (SerpApi)",
                }
            )
        except Exception:
            continue

    offers.sort(key=lambda x: x["price"])
    if not offers:
        return None, "SerpApi Google Flights 无可用报价"
    return offers, None


# ==================== 引擎 3: RapidAPI Skyscanner ====================
def fetch_rapidapi_skyscanner(cfg, origin, destination, dep_date):
    key = (cfg.get("apiKey") or "").strip()
    host = (cfg.get("host") or "sky-scrapper.p.rapidapi.com").strip()
    if not key:
        return None, "未配置 RapidAPI Key"

    headers = {
        "x-rapidapi-key": key,
        "x-rapidapi-host": host,
    }
    # 1. 先解析 origin / destination 的 skyId 与 entityId（sky-scrapper v1/flights/searchAirport）
    def resolve_airport(iata):
        qs = urllib.parse.urlencode({"query": iata, "locale": "en-US"})
        r = http_json(f"https://{host}/api/v1/flights/searchAirport?{qs}", headers=headers)
        arr = r.get("data") or []
        if not arr:
            return None, None
        first = arr[0]
        return first.get("skyId") or iata, first.get("entityId")

    o_sky, o_ent = resolve_airport(origin)
    d_sky, d_ent = resolve_airport(destination)
    if not o_ent or not d_ent:
        return None, "RapidAPI 无法解析机场实体 ID"

    qs = urllib.parse.urlencode(
        {
            "originSkyId": o_sky,
            "destinationSkyId": d_sky,
            "originEntityId": o_ent,
            "destinationEntityId": d_ent,
            "date": dep_date,
            "cabinClass": "economy",
            "adults": "1",
            "currency": "CNY",
            "market": "CN",
        }
    )
    res = http_json(f"https://{host}/api/v2/flights/searchFlights?{qs}", headers=headers)
    itins = res.get("data", {}).get("itineraries") or []
    offers = []
    for it in itins[:25]:
        try:
            raw_price = it.get("price", {}).get("raw")
            if raw_price is None:
                continue
            leg = (it.get("legs") or [{}])[0]
            carriers = leg.get("carriers", {}).get("marketing") or [{}]
            offers.append(
                {
                    "price": round(float(raw_price)),
                    "currency": "CNY",
                    "airline": carriers[0].get("name", "航司"),
                    "flightNo": "",
                    "depTime": (leg.get("departure") or "")[11:16],
                    "arrTime": (leg.get("arrival") or "")[11:16],
                    "duration": parse_minutes_duration(leg.get("durationInMinutes")),
                    "stops": int(leg.get("stopCount", 0)),
                    "provider": "Skyscanner (RapidAPI)",
                }
            )
        except Exception:
            continue

    offers.sort(key=lambda x: x["price"])
    if not offers:
        return None, "RapidAPI Skyscanner 无可用报价"
    return offers, None


PROVIDERS = {
    "google_web": ("Google Flights 免Key直连", fetch_google_flights_web),
    "serpapi": ("SerpApi Google Flights", fetch_serpapi),
    "rapidapi": ("RapidAPI Skyscanner", fetch_rapidapi_skyscanner),
    "amadeus": ("Amadeus", fetch_amadeus),
}


def query_flights_cascading(origin, destination, dep_date, force_refresh=False):
    today_str = date.today().isoformat()
    cache = load_json_file(CACHE_FILE, {})
    route_key = f"{origin.upper()}_{destination.upper()}_{dep_date}"
    pair_key = f"{origin.upper()}_{destination.upper()}"

    existing = cache.get(route_key)
    # 1. 命中今日缓存（且为 v3 多机场合并完整明细格式） -> 直接返回，零外部消耗
    if existing and existing.get("fetchedDate") == today_str and existing.get("schemaVersion", 1) >= 3 and not force_refresh:
        return {
            "status": "cached_today",
            "sourceLabel": f"当日缓存 · {existing.get('providerName', '实时引擎')}",
            "fetchedDate": existing["fetchedDate"],
            "fetchedAt": existing.get("fetchedAt", ""),
            "lowestPrice": existing["offers"][0]["price"],
            "priceInsights": existing.get("priceInsights"),
            "offers": existing["offers"],
            "attempts": [],
        }

    # 2. 跨天或无今日缓存 -> 按顺序级联尝试已配置引擎
    cfg = get_config()
    attempts = []
    for p_key in cfg.get("order", ["google_web", "serpapi", "rapidapi"]):
        if p_key not in PROVIDERS:
            continue
        p_label, fn = PROVIDERS[p_key]
        try:
            res_tuple = fn(cfg.get(p_key, {}), origin.upper(), destination.upper(), dep_date)
            if len(res_tuple) == 3:
                offers, price_insights, err = res_tuple
            else:
                offers, err = res_tuple
                price_insights = None
            if offers:
                entry = {
                    "schemaVersion": 3,
                    "origin": origin.upper(),
                    "destination": destination.upper(),
                    "depDate": dep_date,
                    "fetchedDate": today_str,
                    "fetchedAt": datetime.now().strftime("%Y-%m-%d %H:%M"),
                    "providerKey": p_key,
                    "providerName": p_label,
                    "priceInsights": price_insights,
                    "offers": offers,
                }
                cache[route_key] = entry
                cache[f"LATEST_{pair_key}"] = entry  # 记录该航线最近一次可用报价，供兜底
                save_json_file(CACHE_FILE, cache)
                attempts.append({"provider": p_label, "ok": True, "count": len(offers)})
                return {
                    "status": "live",
                    "sourceLabel": f"实时报价 · {p_label}",
                    "fetchedDate": today_str,
                    "fetchedAt": entry["fetchedAt"],
                    "lowestPrice": offers[0]["price"],
                    "priceInsights": price_insights,
                    "offers": offers,
                    "attempts": attempts,
                }
            else:
                attempts.append({"provider": p_label, "ok": False, "error": err or "无结果"})
        except urllib.error.HTTPError as e:
            attempts.append({"provider": p_label, "ok": False, "error": f"HTTP {e.code}"})
        except Exception as e:
            attempts.append({"provider": p_label, "ok": False, "error": str(e)[:120]})

    # 3. 全部实时引擎失败或未配置 -> 回退到最近一次历史缓存
    fallback = existing or cache.get(f"LATEST_{pair_key}")
    if fallback and fallback.get("offers"):
        return {
            "status": "stale_cache",
            "sourceLabel": f"最近缓存 ({fallback['fetchedDate']}) · {fallback.get('providerName', '')}",
            "fetchedDate": fallback["fetchedDate"],
            "fetchedAt": fallback.get("fetchedAt", ""),
            "lowestPrice": fallback["offers"][0]["price"],
            "priceInsights": fallback.get("priceInsights"),
            "offers": fallback["offers"],
            "attempts": attempts,
        }

    # 4. 连历史缓存也没有 -> 告知前端使用模型估算参考价
    return {
        "status": "unavailable",
        "sourceLabel": "暂无实时报价（请配置至少 1 个 API Key）",
        "fetchedDate": None,
        "lowestPrice": None,
        "offers": [],
        "attempts": attempts,
    }


class MeridianHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def send_json(self, code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/config":
            cfg = get_config()
            # 脱敏返回，同时告知各引擎是否已配置
            masked = {
                "order": cfg["order"],
                "configured": {
                    "google_web": True,
                    "serpapi": bool(cfg["serpapi"].get("apiKey")),
                    "rapidapi": bool(cfg["rapidapi"].get("apiKey")),
                    "amadeus": bool(cfg["amadeus"].get("clientId") and cfg["amadeus"].get("clientSecret")),
                },
                "amadeusEnv": cfg["amadeus"].get("env", "test"),
                "rapidapiHost": cfg["rapidapi"].get("host", "sky-scrapper.p.rapidapi.com"),
            }
            return self.send_json(200, masked)

        if parsed.path == "/api/cache/stats":
            cache = load_json_file(CACHE_FILE, {})
            today_str = date.today().isoformat()
            real_entries = [v for k, v in cache.items() if not k.startswith("LATEST_")]
            today_count = sum(1 for v in real_entries if v.get("fetchedDate") == today_str)
            return self.send_json(
                200,
                {
                    "today": today_str,
                    "todayCachedRoutes": today_count,
                    "totalCachedRoutes": len(real_entries),
                },
            )

        m_tile = TILE_PATH_RE.match(parsed.path)
        if m_tile:
            style, zs, xs, ys = m_tile.groups()
            data, ctype = fetch_cached_tile(style, int(zs), int(xs), int(ys))
            if data and ctype:
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "public, max-age=2592000")
                self.end_headers()
                self.wfile.write(data)
                return
            self.send_response(502)
            self.end_headers()
            return

        if parsed.path == "/api/flights":
            qs = urllib.parse.parse_qs(parsed.query)
            origin = (qs.get("origin") or [""])[0].strip()
            destination = (qs.get("destination") or [""])[0].strip()
            dep_date = (qs.get("date") or [""])[0].strip()
            force = (qs.get("force") or ["0"])[0] == "1"
            if not origin or not destination or not dep_date:
                return self.send_json(400, {"error": "缺少 origin / destination / date 参数"})
            result = query_flights_cascading(origin, destination, dep_date, force_refresh=force)
            return self.send_json(200, result)

        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/config":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length).decode("utf-8", errors="replace")
            try:
                body = json.loads(raw)
            except Exception:
                return self.send_json(400, {"error": "JSON 格式错误"})

            cfg = get_config()
            if isinstance(body.get("order"), list) and body["order"]:
                cfg["order"] = [k for k in body["order"] if k in PROVIDERS]

            if "amadeus" in body and isinstance(body["amadeus"], dict):
                for f in ("clientId", "clientSecret", "env"):
                    if f in body["amadeus"] and body["amadeus"][f] is not None:
                        val = str(body["amadeus"][f]).strip()
                        if val != "__KEEP__":
                            cfg["amadeus"][f] = val
            if "serpapi" in body and isinstance(body["serpapi"], dict):
                val = str(body["serpapi"].get("apiKey", "")).strip()
                if val != "__KEEP__":
                    cfg["serpapi"]["apiKey"] = val
            if "rapidapi" in body and isinstance(body["rapidapi"], dict):
                val = str(body["rapidapi"].get("apiKey", "")).strip()
                if val != "__KEEP__":
                    cfg["rapidapi"]["apiKey"] = val
                if body["rapidapi"].get("host"):
                    cfg["rapidapi"]["host"] = str(body["rapidapi"]["host"]).strip()

            save_json_file(CONFIG_FILE, cfg)
            return self.send_json(
                200,
                {
                    "ok": True,
                    "order": cfg["order"],
                    "configured": {
                        "google_web": True,
                        "serpapi": bool(cfg["serpapi"].get("apiKey")),
                        "rapidapi": bool(cfg["rapidapi"].get("apiKey")),
                        "amadeus": bool(cfg["amadeus"].get("clientId") and cfg["amadeus"].get("clientSecret")),
                    },
                },
            )

        return self.send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), MeridianHandler)
    print(f"Meridian Atlas server running at http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()

// 旅行知识库 · 全球 343 座 A 级及以上城市公共交通网络 + 服务机场坐标与点对点出行能力装配
import { TRANSIT_A_B1 } from "./transit_a_b1.js";
import { TRANSIT_A_B2 } from "./transit_a_b2.js";
import { TRANSIT_A_B3 } from "./transit_a_b3.js";
import { TRANSIT_A_B4 } from "./transit_a_b4.js";
import { EXTRA_AIRPORT_COORDS, CITY_AIRPORT_MAP } from "./airport_coords.js";

const ALL_TIER_A_TRANSIT = {
  ...TRANSIT_A_B1,
  ...TRANSIT_A_B2,
  ...TRANSIT_A_B3,
  ...TRANSIT_A_B4
};

function _havKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(Math.min(1, a)));
}

function _parseCapabilities(city, raw) {
  const combined = `${raw?.modeTag || ""} ${raw?.network || ""}`;
  const explicitlyNoMetro = /无地铁|没有地铁|尚无地铁|无现代市区地铁/.test(combined);
  const hasMetro = !explicitlyNoMetro && /(地铁|U-Bahn|MTR|T-Bana|Tube|Subway|RER|MRT|BTS|轨交|Metro|轻轨)/.test(combined);
  const hasTram = /(有轨电车|电车|Tram|Luas|街车|叮叮车)/.test(combined);
  const hasFerry = /(水上巴士|渡轮|公渡|Vaporetto|Ferry|轮渡)/.test(combined);
  const hasCableOrFunicular = /(缆车|索道|Funicular|登山铁)/.test(combined);
  const isWalkCore = /(老城纯步行|完全禁车|纯步行|无车|禁车)/.test(combined);
  const isIslandOrScenicBus = /(海岛|岛屿大巴|KTEL|景区环保车|旅游专线|小巴|Dolmuş)/.test(combined);

  // 提炼本城最地道的市内骨干公交称呼（绝不对无地铁城市显示“地铁”）
  let rapidLabel = "公交/网约车";
  if (city.id === "venice") {
    rapidLabel = "水上巴士 Vaporetto";
  } else if (hasMetro && hasTram) {
    rapidLabel = "地铁/有轨电车";
  } else if (hasMetro && hasFerry) {
    rapidLabel = "地铁/渡轮";
  } else if (hasMetro) {
    rapidLabel = /轻轨|BTS|LRT/.test(combined) && !/地铁/.test(combined) ? "轻轨/快线" : "地铁/轨交";
  } else if (hasTram) {
    rapidLabel = "有轨电车/公交";
  } else if (hasFerry) {
    rapidLabel = "渡轮/公交";
  } else if (isIslandOrScenicBus) {
    rapidLabel = "区域公交/专线";
  } else if (isWalkCore) {
    rapidLabel = "老城步行/接驳车";
  }

  // 抽取单程参考票价短语
  const fareHint = raw?.fareHint || "";
  const singleFareMatch = fareHint.split("·")[0]?.trim() || "";
  const isChinaMainland = /中国/.test(city.country || "") && !/香港|澳门|台湾/.test(`${city.country} ${city.name}`);

  // 估算当地打车起步价与每公里费用（按城市中档日预算自适应缩放，人民币参考）
  const mid = city.budgetDaily?.mid || 900;
  const taxiBaseCny = isChinaMainland ? 12 : Math.round(Math.max(15, Math.min(68, mid * 0.032)));
  const taxiPerKmCny = isChinaMainland ? 2.6 : Number(Math.max(3.2, Math.min(20, mid * 0.0095)).toFixed(1));

  return {
    hasMetro,
    hasTram,
    hasFerry,
    hasCableOrFunicular,
    isWalkCore,
    isIslandOrScenicBus,
    rapidLabel,
    singleFareText: singleFareMatch,
    isChinaMainland,
    taxiBaseCny,
    taxiPerKmCny
  };
}

export function buildCityTransit(city) {
  const curated = ALL_TIER_A_TRANSIT[city.id];
  const mappedAirport = CITY_AIRPORT_MAP[city.id];
  const fallbackHub = !mappedAirport && city.iata ? EXTRA_AIRPORT_COORDS[String(city.iata).toUpperCase()] : null;

  let airportPoint = null;
  const cleanCityName = (city.name || "").replace(/[（(][^）)]*[）)]/g, "");
  const normalizeAirportName = (rawName, code) => {
    const s = String(rawName || "").trim();
    if (!s || s.toUpperCase() === code) return `${cleanCityName}机场`;
    return s;
  };
  if (Array.isArray(mappedAirport) && mappedAirport.length >= 4) {
    const [iata, lat, lng, name] = mappedAirport;
    airportPoint = {
      iata,
      name: normalizeAirportName(name, iata),
      lat,
      lng,
      distKm: Number(_havKm(city.lat, city.lng, lat, lng).toFixed(1)),
      verified: true
    };
  } else if (Array.isArray(fallbackHub) && fallbackHub.length >= 3) {
    const [lat, lng, name] = fallbackHub;
    const code = String(city.iata).toUpperCase();
    airportPoint = {
      iata: code,
      name: normalizeAirportName(name, code),
      lat,
      lng,
      distKm: Number(_havKm(city.lat, city.lng, lat, lng).toFixed(1)),
      verified: true
    };
  }

  if (curated) {
    return {
      isCurated: true,
      ...curated,
      airportPoint,
      capabilities: _parseCapabilities(city, curated)
    };
  }

  // B 级城市诚实参考（仅基于评分与机场坐标，不虚构具体线路名）
  const isChinaMainland = /中国/.test(city.country || "") && !/香港|澳门|台湾/.test(`${city.country} ${city.name}`);
  const transitGood = (city.scores?.transit ?? 7.8) >= 8.4;
  return {
    isCurated: false,
    modeTag: transitGood ? "公交+打车便利" : "步行+打车/包车为主",
    fareHint: isChinaMainland ? "公交 ¥2 · 打车起步约 ¥10–12" : "市内公交/网约车参考当地实时价",
    pass: isChinaMainland ? "支付宝/微信乘车码通刷公交" : "建议提前确认本地公交卡或 Visa/Mastercard 非接触拍卡",
    airport: airportPoint
      ? `主要经由 ${airportPoint.name}（${airportPoint.iata}，距市中心约 ${airportPoint.distKm} km）进出，建议落地后用实时导航查看机场大巴或网约车。`
      : `请提前核对最近机场或火车站至 ${city.name} 市区的接驳班次。`,
    network: transitGood
      ? "核心区步行搭配公交或网约车可高效串联主要景点。"
      : "景点分布较散或以老城步行为主，跨区建议打车或预约包车。",
    apps: isChinaMainland ? "高德地图 · 滴滴出行 · 铁路12306" : "Google Maps · Uber / 本地网约车",
    tip: "点对点跨区前点击下方「实时公交导航」即可核对当下班次与候车时间。",
    airportPoint,
    capabilities: _parseCapabilities(city, { modeTag: transitGood ? "公交便利" : "无地铁·打车为主", network: "", fareHint: "" })
  };
}

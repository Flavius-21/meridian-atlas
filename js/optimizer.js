// Meridian Atlas · 路线优化引擎、多式联运估算器与实时比价直达链接生成器

const EARTH_RADIUS_KM = 6371;

export function toRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * Haversine 大圆距离（公里）
 */
export function haversineKm(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * 生成美观的地图大圆弧线坐标点（自动处理跨越国际日期变更线的最短路径）
 */
export function generateArcPoints(a, b, steps = 40) {
  const lat1 = a.lat;
  const lng1 = a.lng;
  let lat2 = b.lat;
  let lng2 = b.lng;

  // 若经度差超过 180°，沿最短半球方向延展
  let dLng = lng2 - lng1;
  if (dLng > 180) dLng -= 360;
  if (dLng < -180) dLng += 360;
  lng2 = lng1 + dLng;

  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;

  const distDeg = Math.hypot(lat2 - lat1, lng2 - lng1);
  // 控制点向高纬/垂直方向拱起，呈现大圆航线视觉美感
  const archOffset = Math.min(22, distDeg * 0.22);
  const angle = Math.atan2(lat2 - lat1, lng2 - lng1);
  const ctrlLat = Math.max(-80, Math.min(80, midLat + Math.cos(angle) * archOffset * 0.65 + archOffset * 0.35));
  const ctrlLng = midLng - Math.sin(angle) * archOffset * 0.25;

  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const lat = inv * inv * lat1 + 2 * inv * t * ctrlLat + t * t * lat2;
    const lng = inv * inv * lng1 + 2 * inv * t * ctrlLng + t * t * lng2;
    pts.push([lat, lng]);
  }
  return pts;
}

/**
 * 季节性票价波动系数（根据出发日期）
 */
export function getSeasonMultiplier(dateStr) {
  if (!dateStr) return { mult: 1.0, label: "平季" };
  const d = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(d.getTime())) return { mult: 1.0, label: "平季" };
  const m = d.getMonth() + 1;
  const day = d.getDate();

  // 寒暑假、国庆、圣诞新年旺季
  if ((m === 10 && day <= 8) || (m === 12 && day >= 20) || (m === 1 && day <= 15) || m === 7 || m === 8) {
    return { mult: 1.28, label: "旺季（机票溢价明显）" };
  }
  if (m === 4 || m === 5 || m === 9) {
    return { mult: 1.08, label: "平旺季" };
  }
  return { mult: 0.88, label: "淡季（性价比高）" };
}

/**
 * 提前预订天数系数
 */
export function getAdvanceMultiplier(dateStr) {
  if (!dateStr) return 1.0;
  const now = new Date();
  const target = new Date(dateStr + "T00:00:00");
  const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  if (diffDays <= 7) return 1.35;
  if (diffDays <= 21) return 1.12;
  if (diffDays <= 90) return 0.92;
  return 1.0;
}

/**
 * 格式化 Skyscanner YYMMDD 日期
 */
export function formatSkyscannerDate(dateStr) {
  const d = dateStr ? new Date(dateStr + "T00:00:00") : new Date(Date.now() + 30 * 86400000);
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yy}${mm}${dd}`;
}

export function addDays(dateStr, offset) {
  const base = dateStr ? new Date(dateStr + "T00:00:00") : new Date();
  base.setDate(base.getDate() + offset);
  const yyyy = base.getFullYear();
  const mm = String(base.getMonth() + 1).padStart(2, "0");
  const dd = String(base.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * 构建真实实时比价平台深链（Deep Links）
 */
export function buildBookingLinks(fromCity, toCity, dateStr) {
  const skyDate = formatSkyscannerDate(dateStr);
  const fromIata = fromCity.iata.toLowerCase();
  const toIata = toCity.iata.toLowerCase();

  const skyscanner = `https://www.skyscanner.com/transport/flights/${fromIata}/${toIata}/${skyDate}/?adults=1&cabinclass=economy`;
  const googleFlights = `https://www.google.com/travel/flights?q=Flights+to+${toCity.iata}+from+${fromCity.iata}+on+${dateStr}`;
  const rome2rio = `https://www.rome2rio.com/map/${encodeURIComponent(fromCity.enName)}/${encodeURIComponent(toCity.enName)}`;
  const trip = `https://www.trip.com/flights/${fromIata}-to-${toIata}/tickets-${fromIata}-${toIata}?dcity=${fromIata}&acity=${toIata}&ddate=${dateStr}&flighttype=s`;
  const rail12306 =
    fromCity.railZone === "cn_mainland" && toCity.railZone === "cn_mainland"
      ? `https://kyfw.12306.cn/otn/leftTicket/init`
      : null;

  return { skyscanner, googleFlights, rome2rio, trip, rail12306 };
}

/**
 * 估算两座城市间的多式联运方案（机票直飞 / 廉航中转 / 高铁城际）
 * 明确区分算法估算值与实时平台链接
 */
export function evaluateSegmentTransport(fromCity, toCity, dateStr) {
  const distKm = Math.round(haversineKm(fromCity, toCity));
  const season = getSeasonMultiplier(dateStr);
  const adv = getAdvanceMultiplier(dateStr);
  const factor = season.mult * adv;

  const sameCountry = fromCity.country === toCity.country;
  const sameRailZone =
    fromCity.railZone &&
    fromCity.railZone !== "none" &&
    fromCity.railZone === toCity.railZone;

  const options = [];

  // 1. 高铁 / 城际快铁（当同属陆路铁路网且直线距离 < 1450km 时）
  if (sameRailZone && distKm <= 1450) {
    const trackKm = Math.round(distKm * 1.18);
    let speedKmh = 250;
    let pricePerKm = 0.46; // CNY/km (中国高铁基准)
    let modeLabel = "高铁 / 动车";

    if (fromCity.railZone === "japan") {
      speedKmh = 240;
      pricePerKm = 1.25;
      modeLabel = "新干线 / 特急列车";
    } else if (fromCity.railZone === "europe_west") {
      speedKmh = 195;
      pricePerKm = 0.95;
      modeLabel = "欧铁高铁 (TGV/ICE/Eurostar)";
    } else if (fromCity.railZone === "malay" || fromCity.railZone === "thailand") {
      speedKmh = 100;
      pricePerKm = 0.32;
      modeLabel = "城际铁路 / 跨境大巴";
    }

    const travelHours = trackKm / speedKmh;
    const doorToDoorHours = travelHours + 0.7; // 市中心直达，安检冗余小
    const estPrice = Math.max(80, Math.round((trackKm * pricePerKm * (0.9 + 0.1 * season.mult)) / 10) * 10);
    const co2Kg = Math.round(trackKm * 0.032);

    options.push({
      type: "rail",
      name: modeLabel,
      estPrice,
      estRange: [Math.round(estPrice * 0.85), Math.round(estPrice * 1.2)],
      durationHrs: Number(doorToDoorHours.toFixed(1)),
      pureHrs: Number(travelHours.toFixed(1)),
      co2Kg,
      badge: distKm < 900 ? "市中心直达 · 推荐" : "低碳陆路"
    });
  }

  // 2. 直飞航班（常规航司）
  const flightHours = distKm / 810 + 0.65;
  const flightDoorToDoor = flightHours + (sameCountry ? 2.2 : 3.2);
  let baseFlight = 320 + distKm * (sameCountry ? 0.52 : 0.62);
  // 洲际长途非线性衰减
  if (distKm > 4500) {
    baseFlight = 1650 + (distKm - 4500) * 0.36;
  }
  const directPrice = Math.round((baseFlight * factor) / 10) * 10;
  const flightCo2 = Math.round(distKm * 0.145);

  options.push({
    type: "flight_direct",
    name: distKm > 4500 ? "洲际直飞航班" : "经济舱直飞",
    estPrice: directPrice,
    estRange: [Math.round(directPrice * 0.78), Math.round(directPrice * 1.32)],
    durationHrs: Number(flightDoorToDoor.toFixed(1)),
    pureHrs: Number(flightHours.toFixed(1)),
    co2Kg: flightCo2,
    badge: distKm >= 900 ? "省时首选" : "快速航线"
  });

  // 3. 廉航 / 中转特价航班（适合预算优先）
  if (distKm >= 600) {
    const budgetPrice = Math.round((directPrice * (distKm > 3500 ? 0.68 : 0.74)) / 10) * 10;
    const budgetHrs = flightDoorToDoor + (distKm > 3500 ? 4.2 : 2.1);
    options.push({
      type: "flight_budget",
      name: distKm > 3500 ? "一次中转特价机票" : "廉航 / 错峰航班",
      estPrice: budgetPrice,
      estRange: [Math.round(budgetPrice * 0.8), Math.round(budgetPrice * 1.2)],
      durationHrs: Number(budgetHrs.toFixed(1)),
      pureHrs: Number((budgetHrs - 2.8).toFixed(1)),
      co2Kg: Math.round(flightCo2 * 1.15),
      badge: "最省钱"
    });
  }

  // 挑选综合推荐
  const cheapest = [...options].sort((a, b) => a.estPrice - b.estPrice)[0];
  const fastest = [...options].sort((a, b) => a.durationHrs - b.durationHrs)[0];

  // 综合最优：如果高铁存在且门到门耗时不比直飞多超过 1.5 小时，优先高铁；否则选最便宜或最快的折中
  let recommended = cheapest;
  const railOpt = options.find((o) => o.type === "rail");
  const directOpt = options.find((o) => o.type === "flight_direct");
  if (railOpt && directOpt && railOpt.durationHrs <= directOpt.durationHrs + 1.5) {
    recommended = railOpt;
  } else if (directOpt && directOpt.estPrice <= cheapest.estPrice * 1.2) {
    recommended = directOpt;
  }

  return {
    from: fromCity,
    to: toCity,
    date: dateStr,
    distKm,
    seasonLabel: season.label,
    options,
    cheapest,
    fastest,
    recommended,
    links: buildBookingLinks(fromCity, toCity, dateStr)
  };
}

/**
 * 计算两城市间的边权（距离优先 vs 成本优先）
 */
function edgeWeight(a, b, mode, dateStr) {
  if (mode === "distance") {
    return haversineKm(a, b);
  }
  // 成本优先：用最低估算交通费作为权重
  const seg = evaluateSegmentTransport(a, b, dateStr);
  return seg.cheapest.estPrice;
}

/**
 * TSP 最优行程排序（最近邻构造 + 2-opt 局部最优消除路径交叉）
 * @param {Object} startCity 出发城市
 * @param {Array} targetCities 目标城市数组
 * @param {Object} opts { mode: 'distance' | 'cost', roundTrip: boolean, startDate: string }
 */
export function optimizeRoute(startCity, targetCities, opts = {}) {
  const { mode = "distance", roundTrip = true, startDate = "" } = opts;
  const uniqueTargets = targetCities.filter((c) => c.id !== startCity.id);
  if (uniqueTargets.length === 0) {
    return { orderedCities: [startCity], segments: [], totalDistKm: 0, totalEstCost: 0 };
  }

  // 1. 最近邻启发式初始化
  const remaining = [...uniqueTargets];
  const route = [startCity];
  while (remaining.length > 0) {
    const curr = route[route.length - 1];
    let bestIdx = 0;
    let bestVal = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const w = edgeWeight(curr, remaining[i], mode, startDate);
      if (w < bestVal) {
        bestVal = w;
        bestIdx = i;
      }
    }
    route.push(remaining.splice(bestIdx, 1)[0]);
  }

  // 2. 2-opt 局部最优优化（保持起点 route[0] 固定）
  const routeCost = (seq) => {
    let sum = 0;
    for (let i = 0; i < seq.length - 1; i++) {
      sum += edgeWeight(seq[i], seq[i + 1], mode, startDate);
    }
    if (roundTrip && seq.length > 1) {
      sum += edgeWeight(seq[seq.length - 1], seq[0], mode, startDate);
    }
    return sum;
  };

  let improved = true;
  let guard = 0;
  while (improved && guard < 120) {
    improved = false;
    guard++;
    for (let i = 1; i < route.length - 1; i++) {
      for (let k = i + 1; k < route.length; k++) {
        const candidate = [
          ...route.slice(0, i),
          ...route.slice(i, k + 1).reverse(),
          ...route.slice(k + 1)
        ];
        if (routeCost(candidate) + 1e-6 < routeCost(route)) {
          for (let j = 0; j < route.length; j++) route[j] = candidate[j];
          improved = true;
        }
      }
    }
  }

  // 3. 拼装各段日期与交通方案
  const finalSeq = roundTrip ? [...route, startCity] : [...route];
  const segments = [];
  let dayCursor = 0;
  let totalDistKm = 0;
  let totalEstCost = 0;
  let totalCo2Kg = 0;

  for (let i = 0; i < finalSeq.length - 1; i++) {
    const from = finalSeq[i];
    const to = finalSeq[i + 1];
    if (i > 0) {
      dayCursor += from.customDays || from.daysSuggested || 3;
    }
    const segDate = addDays(startDate, dayCursor);
    const seg = evaluateSegmentTransport(from, to, segDate);
    segments.push(seg);
    totalDistKm += seg.distKm;
    totalEstCost += seg.recommended.estPrice;
    totalCo2Kg += seg.recommended.co2Kg;
  }

  return {
    orderedCities: route, // 不含末尾重复的起点
    fullSequence: finalSeq,
    segments,
    totalDistKm,
    totalEstCost,
    totalCo2Kg
  };
}

/**
 * 调用本地后端 /api/flights：多引擎级联实时机票查询 + 当日持久化缓存 + 历史缓存兜底
 */
export async function fetchCascadingFlights(origin, destination, departureDate, force = false) {
  const qs = new URLSearchParams({
    origin,
    destination,
    date: departureDate,
    force: force ? "1" : "0"
  });
  const res = await fetch(`/api/flights?${qs.toString()}`);
  if (!res.ok) {
    throw new Error(`本地机票代理请求失败 (${res.status})`);
  }
  return res.json();
}

export async function fetchBackendConfig() {
  const res = await fetch("/api/config");
  if (!res.ok) return null;
  return res.json();
}

export async function saveBackendConfig(payload) {
  const res = await fetch("/api/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`保存配置失败 (${res.status})`);
  return res.json();
}

export async function fetchCacheStats() {
  const res = await fetch("/api/cache/stats");
  if (!res.ok) return null;
  return res.json();
}

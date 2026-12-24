// Meridian Atlas · 主应用交互控制器（77+全球城市 · 多引擎级联实时机票与按日缓存 · 三时段充实行程引擎）
import { CITIES, REGIONS, CIVILIZATION_TRAILS } from "../data/cities.js";
import { CITY_HONORS, ATTRACTION_HONORS_RULES } from "../data/honors.js";
import { EXTRA_AIRPORT_COORDS } from "../data/airport_coords.js";
import {
  generateArcPoints,
  optimizeRoute,
  addDays,
  buildBookingLinks,
  fetchCascadingFlights,
  fetchBackendConfig,
  saveBackendConfig,
  fetchCacheStats
} from "./optimizer.js";
import { computeTerminatorGeometry } from "./terminator.js";

// ==================== 全局状态 ====================
const STORAGE_NOTES_KEY = "meridian_city_notes_v1";
const STORAGE_CUSTOM_ATTR_KEY = "meridian_custom_attr_v1";
const STORAGE_SELECTED_HOTEL_KEY = "meridian_selected_hotel_v1";

const state = {
  region: "all",
  tier: "all",
  era: "all",
  search: "",
  visaFreeOnly: false,
  sortBy: "rating",
  activeCityId: null,
  originId: "nanjing",
  startDate: addDays(new Date().toISOString().slice(0, 10), 14),
  optMode: "distance",
  tripType: "round",
  paceMode: "standard", // standard | intense | relaxed
  selectedIds: [],
  customDays: {},
  lastPlan: null,
  liveFlights: {}, // { "NKG_TYO_2026-12-31": backendResponse }
  flightSort: {}, // { segKey: "price" | "duration" | "nonstop" }
  backendConfig: {
    order: ["google_web", "serpapi", "rapidapi"],
    configured: { google_web: true, serpapi: false, rapidapi: false }
  },
  notes: loadJson(STORAGE_NOTES_KEY, {}),
  customAttractions: loadJson(STORAGE_CUSTOM_ATTR_KEY, {}),
  selectedHotels: loadJson(STORAGE_SELECTED_HOTEL_KEY, {})
};

const cityById = new Map(CITIES.map((c) => [c.id, c]));

// ==================== 地图初始化 ====================
// 默认「经典地图」：日本 OSM 官方节点（tile.openstreetmap.jp）openmaptiles @2x 高清样式（校准对齐经典 OSM Carto 配色）
// 东亚高速直连，无需本地缓存，不触发主站 IP 封禁
function tileToQuadkey(x, y, z) {
  let qk = "";
  for (let i = z; i > 0; i--) {
    let d = 0;
    const mask = 1 << (i - 1);
    if ((x & mask) !== 0) d += 1;
    if ((y & mask) !== 0) d += 2;
    qk += String(d);
  }
  return qk;
}

const FastBingSatelliteLayer = L.TileLayer.extend({
  getTileUrl: function (coords) {
    const { z, x, y } = coords;
    const qk = tileToQuadkey(x, y, z);
    const sub = Math.abs(x + y) % 4;
    return `https://t${sub}.ssl.ak.tiles.virtualearth.net/tiles/h${qk}.jpeg?mkt=zh-CN&g=14000`;
  }
});

function attachFallbacks(layer, fallbackUrls) {
  layer.on("tileerror", (ev) => {
    const img = ev.tile;
    if (!img) return;
    const tried = Number(img.dataset.retryIdx || "0");
    if (tried >= fallbackUrls.length) return;
    img.dataset.retryIdx = String(tried + 1);
    const { z, x, y } = ev.coords;
    const sub = ["a", "b", "c"][Math.abs(x + y) % 3];
    img.src = fallbackUrls[tried]
      .replace("{s}", sub)
      .replace("{z}", String(z))
      .replace("{x}", String(x))
      .replace("{y}", String(y));
  });
  return layer;
}

const BASEMAPS = {
  voyager: attachFallbacks(
    L.tileLayer("https://tile.openstreetmap.jp/styles/openmaptiles/{z}/{x}/{y}@2x.png", {
      attribution: "&copy; OpenStreetMap contributors (OSM Carto · JP HD)",
      maxZoom: 19,
      tileSize: 256,
      updateWhenZooming: false,
      keepBuffer: 4
    }),
    [
      "https://tile.openstreetmap.jp/styles/openmaptiles/{z}/{x}/{y}.png",
      "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png",
      "https://tile.openstreetmap.de/{z}/{x}/{y}.png"
    ]
  ),
  topo: attachFallbacks(
    new FastBingSatelliteLayer("", {
      attribution: "&copy; Microsoft Bing Satellite &copy; OpenTopoMap",
      maxZoom: 18,
      updateWhenZooming: false,
      keepBuffer: 4
    }),
    ["https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"]
  ),
  dark: attachFallbacks(
    L.tileLayer("https://tile.openstreetmap.jp/styles/openmaptiles/{z}/{x}/{y}@2x.png", {
      attribution: "&copy; OpenStreetMap contributors (OSM Carto · JP HD)",
      maxZoom: 19,
      tileSize: 256,
      updateWhenZooming: false,
      keepBuffer: 4
    }),
    [
      "https://tile.openstreetmap.jp/styles/openmaptiles/{z}/{x}/{y}.png",
      "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
    ]
  )
};

// ==================== 城市等级（精雅矿物色板）+ 景点分类 + 矢量图标 + 权威称号 ====================
const SVG_ICONS = {
  rank: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M8 1.8l1.85 3.75 4.15.6-3 2.92.71 4.13L8 11.25 4.29 13.2 5 9.07 2 6.15l4.15-.6L8 1.8z"/></svg>`,
  wonder: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M8 2l5.5 11.5h-11L8 2z"/><line x1="5.2" y1="9.5" x2="10.8" y2="9.5"/></svg>`,
  unesco: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.2 6h11.6L8 2.4 2.2 6z"/><line x1="4" y1="6" x2="4" y2="12"/><line x1="8" y1="6" x2="8" y2="12"/><line x1="12" y1="6" x2="12" y2="12"/><line x1="2.2" y1="12.8" x2="13.8" y2="12.8"/></svg>`,
  museum: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="3" width="11" height="10" rx="1"/><circle cx="6.2" cy="6.8" r="1.1"/><path d="M3.2 11.5l3-3 2.3 2 1.8-1.6 2.5 2.6"/></svg>`,
  atlas: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.8"/><path d="M8 2.2v11.6M2.2 8h11.6"/></svg>`,
  city_title: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="6.4" r="3.6"/><path d="M5.6 9.5L4.5 14l3.5-1.6L11.5 14l-1.1-4.5"/></svg>`,
  sacred: `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2v2.5M5.5 4.5h5M3.5 13.5h9M5 13.5V7.5a3 3 0 0 1 6 0v6"/></svg>`,
  heritage: `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13.5V4h2.5v2h5V4H13v9.5H3z"/><path d="M6.5 13.5V10a1.5 1.5 0 0 1 3 0v3.5"/></svg>`,
  engineering: `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12h12M3.5 12V7.5a4.5 4.5 0 0 1 9 0V12M8 3v9"/></svg>`,
  nature: `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1.8 13L6.2 5l2.8 4.4 1.8-2.4L14.2 13H1.8z"/></svg>`,
  culture: `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="5.2"/><circle cx="8" cy="8" r="1.6"/></svg>`,
  hotel: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13V4.5M2 10h12v3M2 8.5h4.5a1.5 1.5 0 0 1 1.5 1.5H14V8a2 2 0 0 0-2-2H8v2.5"/><circle cx="4.8" cy="6.6" r="1.1"/></svg>`,
  food: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 2.2v4.6a2 2 0 0 0 2 2v5M6.2 2.2v3.6M8.2 2.2v4.6a2 2 0 0 1-2 2M11.8 2.2v11.6M11.8 2.2c1.6.5 2.2 2.3 2.2 4.3h-2.2"/></svg>`,
  plane: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2L9.5 14l-2-4.5L3 7.5 14 2z"/><path d="M14 2L7.5 9.5"/></svg>`,
  transit: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2.2" width="10" height="9.6" rx="2"/><line x1="3" y1="7.5" x2="13" y2="7.5"/><circle cx="5.5" cy="9.8" r="0.7" fill="currentColor"/><circle cx="10.5" cy="9.8" r="0.7" fill="currentColor"/><line x1="4.5" y1="11.8" x2="3.5" y2="14"/><line x1="11.5" y1="11.8" x2="12.5" y2="14"/></svg>`
};

const CITY_TIERS = {
  sp: {
    key: "sp",
    code: "S+",
    label: "S+ 殿堂级",
    shortLabel: "S+ 殿堂",
    range: "9.3+",
    color: "#8b2635",
    secondary: "#9c7a3c",
    radarFill: "rgba(139, 38, 53, 0.16)"
  },
  s: {
    key: "s",
    code: "S",
    label: "S 必访级",
    shortLabel: "S 必访",
    range: "8.9–9.2",
    color: "#1e3a5f",
    secondary: "#4b6b8f",
    radarFill: "rgba(30, 58, 95, 0.16)"
  },
  a: {
    key: "a",
    code: "A",
    label: "A 精选级",
    shortLabel: "A 精选",
    range: "8.5–8.8",
    color: "#1f5c4e",
    secondary: "#467d70",
    radarFill: "rgba(31, 92, 78, 0.16)"
  },
  b: {
    key: "b",
    code: "B",
    label: "B 探索级",
    shortLabel: "B 探索",
    range: "<8.5",
    color: "#6b5b4d",
    secondary: "#8c7d70",
    radarFill: "rgba(107, 91, 77, 0.15)"
  }
};

function getCityTierKey(city) {
  if (city.rating >= 9.3) return "sp";
  if (city.rating >= 8.9) return "s";
  if (city.rating >= 8.5) return "a";
  return "b";
}

function getCityTierInfo(city) {
  return CITY_TIERS[getCityTierKey(city)];
}

// 动态计算全库 290 城真实排名 & 全库 3,859 景点真实 Top 100 排名
const cityGlobalRankMap = new Map();
[...CITIES]
  .sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    if ((b.scores?.history || 0) !== (a.scores?.history || 0)) return (b.scores?.history || 0) - (a.scores?.history || 0);
    return b.attractions.length - a.attractions.length;
  })
  .forEach((c, idx) => cityGlobalRankMap.set(c.id, idx + 1));

const cityHistoryRankMap = new Map();
[...CITIES]
  .sort((a, b) => {
    if ((b.scores?.history || 0) !== (a.scores?.history || 0)) return (b.scores?.history || 0) - (a.scores?.history || 0);
    return b.rating - a.rating;
  })
  .forEach((c, idx) => cityHistoryRankMap.set(c.id, idx + 1));

const attrGlobalRankMap = new Map();
(() => {
  const all = [];
  CITIES.forEach((c) => {
    c.attractions.forEach((a) => {
      all.push({ key: `${c.id}||${a.name}`, score: a.score, curated: a._hasCuratedGuide ? 1 : 0, cityRating: c.rating });
    });
  });
  all
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.curated !== a.curated) return b.curated - a.curated;
      return b.cityRating - a.cityRating;
    })
    .slice(0, 100)
    .forEach((x, idx) => attrGlobalRankMap.set(x.key, idx + 1));
})();

function getCityHonorBadges(city) {
  const list = [...(CITY_HONORS[city.id] || [])];
  const gRank = cityGlobalRankMap.get(city.id);
  const hRank = cityHistoryRankMap.get(city.id);
  if (gRank && gRank <= 50) {
    list.push({
      badge: `综合评分全球第 ${gRank} 名`,
      kind: "atlas",
      source: `旅行知识库 ${CITIES.length} 座独立城市综合评分排序（${city.rating.toFixed(1)} 分）`
    });
  }
  if (hRank && hRank <= 30 && (city.scores?.history || 0) >= 9.6) {
    list.push({
      badge: `历史底蕴全球第 ${hRank} 名`,
      kind: "atlas",
      source: `旅行知识库历史维度评分排序（${city.scores.history.toFixed(1)} 分）`
    });
  }
  return list;
}

function getAttractionHonorBadges(city, attr) {
  const list = [];
  const seen = new Set();
  for (const rule of ATTRACTION_HONORS_RULES) {
    if (rule.match.test(attr.name) && !seen.has(rule.badge)) {
      seen.add(rule.badge);
      list.push({ badge: rule.badge, kind: rule.kind, source: rule.source });
    }
  }
  const topRank = attrGlobalRankMap.get(`${city.id}||${attr.name}`);
  if (topRank && topRank <= 100) {
    list.push({
      badge: `百大地标 · No.${topRank}`,
      kind: "atlas",
      source: `旅行知识库 ${CITIES.reduce((s, c) => s + c.attractions.length, 0)} 处独立地标综合评定`
    });
  }
  return list;
}

function getAttractionCategory(attr) {
  const text = `${attr.name} ${attr.desc || ""}`;
  if (/博物|美术馆|画廊|科技馆|艺术馆|图书馆|展览|纪念馆|Museum|Gallery|Library|M\+/i.test(text)) {
    return { key: "museum", label: "博物艺术", svg: SVG_ICONS.museum, color: "#4c3a75" };
  }
  if (/寺|庙|教堂|清真寺|神庙|修道院|神社|大佛|石窟|塔|礼拜堂|佛|Cathedral|Temple|Mosque|Basilica|Shrine/i.test(text)) {
    return { key: "sacred", label: "圣殿宗教", svg: SVG_ICONS.sacred, color: "#8c5828" };
  }
  if (/桥|铁|缆车|水坝|水利|运河|天文|钟|摩天|塔楼|实验|飞机|航天|船|汽车|科学|CERN|矿|地铁|站|Bridge|Tower|Canal/i.test(text)) {
    return { key: "engineering", label: "工程建筑", svg: SVG_ICONS.engineering, color: "#23476e" };
  }
  if (/宫|城堡|城墙|遗址|古城|废墟|陵|金字塔|剧场|要塞|堡垒|卫城|皇宫|王宫|古镇|Palace|Castle|Ruins|Forum|Acropolis/i.test(text)) {
    return { key: "heritage", label: "古迹史迹", svg: SVG_ICONS.heritage, color: "#8b312f" };
  }
  if (/山|湖|海|岛|峡湾|瀑布|火山|冰川|沙漠|公园|森林|悬崖|梯田|沙滩|溶洞|极光|草原|谷|溪|园|泉|礁|湾|Peak|Lake|Park|Beach|Canyon|Falls|Glacier/i.test(text)) {
    return { key: "nature", label: "自然地貌", svg: SVG_ICONS.nature, color: "#265c42" };
  }
  return { key: "culture", label: "街区人文", svg: SVG_ICONS.culture, color: "#7a3e54" };
}

let currentBasemapKey = "voyager";
const map = L.map("map", {
  center: [30, 35],
  zoom: 3,
  minZoom: 2,
  maxZoom: 18,
  zoomControl: false,
  worldCopyJump: true
});

document.body.dataset.theme = "light";
document.getElementById("map").dataset.basemap = "voyager";
BASEMAPS.voyager.addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);

const cityMarkersLayer = L.layerGroup().addTo(map);
const graticuleLayer = L.layerGroup().addTo(map);
const terminatorLayer = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);
const selectedFlightLayer = L.layerGroup().addTo(map);
const dayRouteLayer = L.layerGroup().addTo(map);
const attractionLayer = L.layerGroup().addTo(map);
const fxLayer = L.layerGroup().addTo(map);

// 全球主要航空枢纽与中转机场精确 WGS84 坐标字典（供点击任意航班时在地图实时绘制真实中转航线）
const HUB_AIRPORT_COORDS = {
  NKG: [31.7420, 118.8620, "南京禄口"], PVG: [31.1443, 121.8083, "上海浦东"], SHA: [31.1979, 121.3363, "上海虹桥"],
  PEK: [40.0799, 116.6031, "北京首都"], PKX: [39.5098, 116.4105, "北京大兴"], CAN: [23.3924, 113.2988, "广州白云"],
  SZX: [22.6393, 113.8107, "深圳宝安"], HKG: [22.3080, 113.9185, "香港赤鱲角"], MFM: [22.1496, 113.5915, "澳门"],
  TPE: [25.0797, 121.2342, "台北桃园"], TSA: [25.0694, 121.5525, "台北松山"], KHH: [22.5771, 120.3500, "高雄"],
  CTU: [30.5785, 103.9471, "成都双流"], TFU: [30.3125, 104.4414, "成都天府"], CKG: [29.7192, 106.6417, "重庆江北"],
  XIY: [34.4471, 108.7516, "西安咸阳"], KMG: [25.1019, 102.9292, "昆明长水"], WUH: [30.7838, 114.2081, "武汉天河"],
  CSX: [28.1892, 113.2196, "长沙黄花"], HGH: [30.2295, 120.4344, "杭州萧山"], XMN: [24.5440, 118.1277, "厦门高崎"],
  FOC: [25.9351, 119.6633, "福州长乐"], TAO: [36.3661, 120.0972, "青岛胶东"], DLC: [38.9657, 121.5386, "大连周水子"],
  SHE: [41.6398, 123.4834, "沈阳桃仙"], TSN: [39.1244, 117.3462, "天津滨海"], CGO: [34.5197, 113.8409, "郑州新郑"],
  HAK: [19.9349, 110.4590, "海口美兰"], SYX: [18.3029, 109.4123, "三亚凤凰"], HRB: [45.6234, 126.2503, "哈尔滨太平"],
  URC: [43.9071, 87.4742, "乌鲁木齐"], KWE: [26.5385, 106.8007, "贵阳龙洞堡"], NNG: [22.6083, 108.1724, "南宁吴圩"],
  TNA: [36.8572, 117.2160, "济南遥墙"], HFE: [31.9872, 116.9758, "合肥新桥"], WUX: [31.4944, 120.4294, "无锡硕放"],
  NRT: [35.7720, 140.3929, "东京成田"], HND: [35.5494, 139.7798, "东京羽田"], KIX: [34.4347, 135.2440, "大阪关西"],
  ITM: [34.7855, 135.4382, "大阪伊丹"], NGO: [34.8584, 136.8054, "名古屋中部"], FUK: [33.5859, 130.4507, "福冈"],
  CTS: [42.7752, 141.6923, "札幌新千岁"], OKA: [26.1958, 127.6459, "冲绳那霸"],
  ICN: [37.4602, 126.4407, "首尔仁川"], GMP: [37.5583, 126.7906, "首尔金浦"], PUS: [35.1796, 128.9382, "釜山金海"],
  CJU: [33.5113, 126.4930, "济州"], SIN: [1.3644, 103.9915, "新加坡樟宜"], KUL: [2.7456, 101.7072, "吉隆坡"],
  BKK: [13.6900, 100.7501, "曼谷素万那普"], DMK: [13.9126, 100.6068, "曼谷廊曼"], HKT: [8.1132, 98.3169, "普吉"],
  SGN: [10.8188, 106.6520, "胡志明新山一"], HAN: [21.2212, 105.8072, "河内内排"], MNL: [14.5086, 121.0194, "马尼拉"],
  CGK: [-6.1256, 106.6559, "雅加达"], DPS: [-8.7482, 115.1672, "巴厘岛"], DEL: [28.5562, 77.1000, "新德里"],
  BOM: [19.0896, 72.8656, "孟买"], CMB: [7.1808, 79.8841, "科伦坡"], KTM: [27.6966, 85.3592, "加德满都"],
  DXB: [25.2532, 55.3657, "迪拜"], AUH: [24.4330, 54.6511, "阿布扎比"], DOH: [25.2731, 51.6081, "多哈"],
  BAH: [26.2708, 50.6336, "巴林"], RUH: [24.9576, 46.6988, "利雅得"], JED: [21.6796, 39.1565, "吉达"],
  MCT: [23.5933, 58.2844, "马斯喀特"], IST: [41.2753, 28.7519, "伊斯坦布尔"], SAW: [40.8986, 29.3092, "伊斯坦布尔萨比哈"],
  CAI: [30.1219, 31.4056, "开罗"], ADD: [8.9779, 38.7993, "亚的斯亚贝巴"], CMN: [33.3675, -7.5898, "卡萨布兰卡"],
  LHR: [51.4700, -0.4543, "伦敦希思罗"], LGW: [51.1537, -0.1821, "伦敦盖特威克"], CDG: [49.0097, 2.5479, "巴黎戴高乐"],
  ORY: [48.7262, 2.3652, "巴黎奥利"], AMS: [52.3105, 4.7683, "阿姆斯特丹史基浦"], FRA: [50.0379, 8.5622, "法兰克福"],
  MUC: [48.3538, 11.7861, "慕尼黑"], ZRH: [47.4582, 8.5555, "苏黎世"], VIE: [48.1103, 16.5697, "维也纳"],
  FCO: [41.8003, 12.2389, "罗马菲乌米奇诺"], MXP: [45.6306, 8.7281, "米兰马尔彭萨"], MAD: [40.4983, -3.5676, "马德里"],
  BCN: [41.2974, 2.0833, "巴塞罗那"], LIS: [38.7742, -9.1342, "里斯本"], ATH: [37.9364, 23.9445, "雅典"],
  HEL: [60.3172, 24.9633, "赫尔辛基"], CPH: [55.6180, 12.6508, "哥本哈根"], ARN: [59.6519, 17.9186, "斯德哥尔摩"],
  OSL: [60.1939, 11.1004, "奥斯陆"], WAW: [52.1657, 20.9671, "华沙"], BUD: [47.4369, 19.2556, "布达佩斯"],
  PRG: [50.1008, 14.2600, "布拉格"], BEG: [44.8184, 20.3091, "贝尔格莱德"], SVO: [55.9726, 37.4146, "莫斯科谢列梅捷沃"],
  DME: [55.4088, 37.9063, "莫斯科多莫杰多沃"], DUB: [53.4213, -6.2701, "都柏林"], BRU: [50.9010, 4.4844, "布鲁塞尔"],
  JFK: [40.6413, -73.7781, "纽约肯尼迪"], EWR: [40.6895, -74.1745, "纽约纽瓦克"], LAX: [33.9416, -118.4085, "洛杉矶"],
  SFO: [37.6213, -122.3790, "旧金山"], ORD: [41.9742, -87.9073, "芝加哥"], SEA: [47.4502, -122.3088, "西雅图"],
  BOS: [42.3656, -71.0096, "波士顿"], IAD: [38.9531, -77.4565, "华盛顿杜勒斯"], DFW: [32.8998, -97.0403, "达拉斯"],
  ATL: [33.6407, -84.4277, "亚特兰大"], MIA: [25.7959, -80.2870, "迈阿密"], YYZ: [43.6777, -79.6248, "多伦多"],
  YVR: [49.1967, -123.1815, "温哥华"], YUL: [45.4706, -73.7408, "蒙特利尔"], MEX: [19.4363, -99.0721, "墨西哥城"],
  GRU: [-23.4356, -46.4731, "圣保罗"], EZE: [-34.8222, -58.5358, "布宜诺斯艾利斯"], SCL: [-33.3930, -70.7858, "圣地亚哥"],
  SYD: [-33.9399, 151.1753, "悉尼"], MEL: [-37.6690, 144.8410, "墨尔本"], BNE: [-27.3842, 153.1175, "布里斯班"],
  AKL: [-37.0082, 174.7850, "奥克兰"]
};

const cityByIata = new Map();
CITIES.forEach((c) => {
  if (c.iata && !cityByIata.has(c.iata.toUpperCase())) cityByIata.set(c.iata.toUpperCase(), c);
});

function resolveAirportPoint(iata, fallbackCity = null) {
  const code = String(iata || "").toUpperCase();
  if (HUB_AIRPORT_COORDS[code]) {
    const [lat, lng, label] = HUB_AIRPORT_COORDS[code];
    return { lat, lng, code, label };
  }
  if (typeof EXTRA_AIRPORT_COORDS !== "undefined" && EXTRA_AIRPORT_COORDS[code]) {
    const [lat, lng, label] = EXTRA_AIRPORT_COORDS[code];
    return { lat, lng, code, label };
  }
  const c = cityByIata.get(code);
  if (c) return { lat: c.lat, lng: c.lng, code, label: c.name };
  if (fallbackCity) return { lat: fallbackCity.lat, lng: fallbackCity.lng, code: code || fallbackCity.iata, label: fallbackCity.name };
  return null;
}

/**
 * 点击具体航班时，在地图上实时高亮绘制该航班的真实逐程中转大圆航线（如 南京 NKG → 广州 CAN → 东京 HND）
 */
function drawFlightItineraryOnMap(seg, offer) {
  selectedFlightLayer.clearLayers();
  if (!offer) return;
  if (map.hasLayer(routeLayer)) map.removeLayer(routeLayer);
  const legs = Array.isArray(offer.legs) && offer.legs.length > 0 ? offer.legs : null;
  const layovers = Array.isArray(offer.layovers) ? offer.layovers : [];
  const legPairs = [];

  if (legs) {
    legs.forEach((leg, idx) => {
      const fromPt = resolveAirportPoint(leg.depAirport, idx === 0 ? seg.from : null);
      const toPt = resolveAirportPoint(leg.arrAirport, idx === legs.length - 1 ? seg.to : null);
      if (fromPt && toPt) legPairs.push({ fromPt, toPt, leg, idx });
    });
  } else {
    const fromPt = resolveAirportPoint(offer.depAirport || seg.from.iata, seg.from);
    const toPt = resolveAirportPoint(offer.arrAirport || seg.to.iata, seg.to);
    if (fromPt && toPt) {
      legPairs.push({
        fromPt,
        toPt,
        leg: { flightNo: offer.flightNo || offer.airline, duration: offer.duration, depTime: offer.depTime, arrTime: offer.arrTime },
        idx: 0
      });
    }
  }
  if (legPairs.length === 0) return;

  const boundsPts = [];
  legPairs.forEach(({ fromPt, toPt, leg, idx }) => {
    const pts = generateArcPoints(fromPt, toPt, 48);
    pts.forEach((p) => boundsPts.push(p));

    // 璀璨金边光晕 + 实景流光主航线
    L.polyline(pts, { color: "#d4a64a", weight: 9, opacity: 0.28, interactive: false }).addTo(selectedFlightLayer);
    L.polyline(pts, {
      color: "#8b2635",
      weight: 3.2,
      opacity: 0.96,
      dashArray: "9 6",
      className: "route-arc-flow",
      interactive: false
    }).addTo(selectedFlightLayer);

    // 每程中点航班号徽章
    const mid = pts[Math.floor(pts.length / 2)];
    if (mid) {
      const badgeTxt = `${leg.flightNo || `第${idx + 1}程`}${leg.duration ? ` · ${leg.duration}` : ""}`;
      L.marker(mid, {
        interactive: false,
        zIndexOffset: 1080,
        icon: L.divIcon({
          className: "meridian-div-icon",
          html: `<div class="flight-leg-badge">${escapeHtml(badgeTxt)}</div>`,
          iconSize: [0, 0]
        })
      }).addTo(selectedFlightLayer);
    }
  });

  // 起飞机场、中转机场、抵达机场标牌
  const firstLeg = legPairs[0];
  const lastLeg = legPairs[legPairs.length - 1];
  L.marker([firstLeg.fromPt.lat, firstLeg.fromPt.lng], {
    interactive: false,
    zIndexOffset: 1120,
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="flight-ap-pin is-origin">起飞 ${escapeHtml(firstLeg.fromPt.code)} · ${escapeHtml(offer.depTime || "")}</div>`,
      iconSize: [0, 0]
    })
  }).addTo(selectedFlightLayer);

  for (let i = 0; i < legPairs.length - 1; i++) {
    const midPt = legPairs[i].toPt;
    const lay = layovers[i];
    const layLabel = lay ? `中转 ${midPt.label || midPt.code} (${midPt.code}) · 停${lay.duration || ""}` : `中转 ${midPt.label || midPt.code} (${midPt.code})`;
    L.marker([midPt.lat, midPt.lng], {
      interactive: false,
      zIndexOffset: 1150,
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="flight-ap-pin is-layover">${escapeHtml(layLabel)}</div>`,
        iconSize: [0, 0]
      })
    }).addTo(selectedFlightLayer);
    triggerMapPulse(midPt.lat, midPt.lng, "#b45309");
  }

  const daySuffix = offer.dayOffset > 0 ? ` +${offer.dayOffset}天` : "";
  L.marker([lastLeg.toPt.lat, lastLeg.toPt.lng], {
    interactive: false,
    zIndexOffset: 1120,
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="flight-ap-pin is-dest">抵达 ${escapeHtml(lastLeg.toPt.code)} · ${escapeHtml(offer.arrTime || "")}${daySuffix}</div>`,
      iconSize: [0, 0]
    })
  }).addTo(selectedFlightLayer);

  if (boundsPts.length > 1) {
    const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
    map.fitBounds(L.latLngBounds(boundsPts), {
      paddingTopLeft: [leftOpen ? 440 : 70, 90],
      paddingBottomRight: [70, 70],
      maxZoom: 6
    });
  }
}

/**
 * 在目标经纬度触发同心罗盘光波扩散特效
 */
function triggerMapPulse(lat, lng, color = "#c8324b") {
  fxLayer.clearLayers();
  const ripple = L.marker([lat, lng], {
    interactive: false,
    zIndexOffset: 950,
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="map-sonar-fx" style="--fx-color:${color};"><span></span><span></span></div>`,
      iconSize: [0, 0]
    })
  }).addTo(fxLayer);
  setTimeout(() => {
    try {
      fxLayer.removeLayer(ripple);
    } catch {
      // ignore
    }
  }, 1900);
}

let terminatorVisible = true;
let graticuleVisible = true;
let flythroughTimer = null;
let flythroughAnimId = null;
let flythroughActive = false;
let lastCursorCoordText = "";
const serendipityVisited = new Set();

/**
 * 绘制精密黄铜经纬刻度网 + 赤道、南北回归线、北极圈与本初子午线
 */
function renderMeridianGraticule() {
  graticuleLayer.clearLayers();
  if (!graticuleVisible) return;

  const isDark = currentBasemapKey === "dark";
  const gridColor = isDark ? "rgba(214, 179, 106, 0.16)" : "rgba(138, 106, 48, 0.14)";
  const specialColor = isDark ? "rgba(229, 193, 118, 0.34)" : "rgba(139, 38, 53, 0.24)";

  // 常规经线（每 30°）
  for (let lng = -150; lng <= 180; lng += 30) {
    if (lng === 0) continue;
    L.polyline([[-80, lng], [80, lng]], {
      color: gridColor,
      weight: 0.75,
      interactive: false
    }).addTo(graticuleLayer);
  }
  // 常规纬线（每 30°）
  for (let lat = -60; lat <= 60; lat += 30) {
    if (lat === 0) continue;
    L.polyline([[lat, -180], [lat, 180]], {
      color: gridColor,
      weight: 0.75,
      interactive: false
    }).addTo(graticuleLayer);
  }

  // 特殊天文纬度线与本初子午线
  const specials = [
    { pts: [[0, -180], [0, 180]], dash: "6 5", label: "EQUATOR · 0°", pos: [0.8, 18] },
    { pts: [[23.436, -180], [23.436, 180]], dash: "3 5", label: "北回归线 23.4°N", pos: [24.2, 62] },
    { pts: [[-23.436, -180], [-23.436, 180]], dash: "3 5", label: "南回归线 23.4°S", pos: [-22.6, 62] },
    { pts: [[66.564, -180], [66.564, 180]], dash: "2 5", label: "北极圈 66.6°N", pos: [67.2, 16] },
    { pts: [[-80, 0], [80, 0]], dash: "5 5", label: "0° 本初子午线", pos: [32, 1.2] }
  ];
  specials.forEach((s) => {
    L.polyline(s.pts, {
      color: specialColor,
      weight: 1.05,
      dashArray: s.dash,
      interactive: false
    }).addTo(graticuleLayer);
    L.marker(s.pos, {
      interactive: false,
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="graticule-label">${s.label}</div>`,
        iconSize: [0, 0]
      })
    }).addTo(graticuleLayer);
  });
}

/**
 * 绘制实时地球昼夜晨昏线 + 太阳直射点
 */
function renderSolarTerminator() {
  terminatorLayer.clearLayers();
  if (!terminatorVisible) return;
  const { sun, linePts, polygonPts } = computeTerminatorGeometry(new Date());

  // 柔和夜幕阴影多边形（晴空地图下通透淡雅靛蓝暮色，暗夜底图下深邃层次）
  L.polygon(polygonPts, {
    color: "transparent",
    fillColor: currentBasemapKey === "dark" ? "#020611" : "#1e293b",
    fillOpacity: currentBasemapKey === "dark" ? 0.34 : 0.13,
    interactive: false
  }).addTo(terminatorLayer);

  // 晨昏线光晕
  L.polyline(linePts, {
    color: currentBasemapKey === "dark" ? "#f59e0b" : "#ea580c",
    weight: 4,
    opacity: currentBasemapKey === "dark" ? 0.22 : 0.18,
    interactive: false
  }).addTo(terminatorLayer);

  L.polyline(linePts, {
    color: currentBasemapKey === "dark" ? "#fbbf24" : "#d97706",
    weight: 1.5,
    opacity: currentBasemapKey === "dark" ? 0.78 : 0.72,
    dashArray: "4 5",
    interactive: false
  }).addTo(terminatorLayer);

  // 当前太阳直射点
  L.marker([sun.lat, sun.lng], {
    interactive: false,
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="subsolar-pin" title="当前太阳直射点"></div>`,
      iconSize: [0, 0]
    })
  }).addTo(terminatorLayer);
}

/**
 * 计算避开左右抽屉的真实可视画布中心，并平滑飞行至该目标坐标（防止弹窗被两侧面板裁切）
 */
function flyToVisibleCenter(lat, lng, targetZoom) {
  const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
  const rightOpen = !document.getElementById("right-drawer").classList.contains("hidden");
  const isMobile = window.innerWidth <= 900;
  const leftPad = !isMobile && leftOpen ? 410 : 0;
  const rightPad = !isMobile && rightOpen ? 424 : 0;
  const shiftX = (rightPad - leftPad) / 2;

  const z = targetZoom ?? map.getZoom();
  const projected = map.project([lat, lng], z);
  const adjustedCenter = map.unproject([projected.x + shiftX, projected.y], z);
  map.flyTo(adjustedCenter, z, { duration: 0.95 });
}

/**
 * 生成 5 维体验 SVG 雷达图
 */
function renderRadarSvg(scores, tierKey = "s") {
  const theme = CITY_TIERS[tierKey] || CITY_TIERS.s;
  const isDark = currentBasemapKey === "dark";
  const gradId = `radar-grad-${tierKey}-${Math.floor(Math.random() * 10000)}`;
  const gridStroke = isDark ? "rgba(226,196,136,0.20)" : "rgba(24,27,32,0.13)";
  const spokeStroke = isDark ? "rgba(226,196,136,0.16)" : "rgba(24,27,32,0.11)";
  const labelFill = isDark ? "#c9bfa9" : "#3f4650";
  const axes = [
    ["历史", scores.history],
    ["自然", scores.nature],
    ["美食", scores.food],
    ["性价", scores.value],
    ["交通", scores.transit]
  ];
  const cx = 74;
  const cy = 74;
  const maxR = 52;
  const angleOf = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / axes.length;

  const ringPolys = [0.33, 0.66, 1.0]
    .map((ratio, idx) => {
      const pts = axes
        .map((_, i) => {
          const a = angleOf(i);
          return `${(cx + Math.cos(a) * maxR * ratio).toFixed(1)},${(cy + Math.sin(a) * maxR * ratio).toFixed(1)}`;
        })
        .join(" ");
      return `<polygon points="${pts}" fill="${idx === 2 ? (isDark ? "rgba(255,255,255,0.02)" : "rgba(180,152,98,0.045)") : "none"}" stroke="${gridStroke}" stroke-width="${idx === 2 ? "1.1" : "0.8"}" stroke-dasharray="${idx === 1 ? "2 2" : "none"}" />`;
    })
    .join("");

  const spokes = axes
    .map(([label], i) => {
      const a = angleOf(i);
      const x2 = cx + Math.cos(a) * maxR;
      const y2 = cy + Math.sin(a) * maxR;
      const lx = cx + Math.cos(a) * (maxR + 15);
      const ly = cy + Math.sin(a) * (maxR + 15) + 3;
      return `
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${spokeStroke}" stroke-width="0.9" />
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="${labelFill}" font-size="10.5" font-weight="600">${label}</text>
      `;
    })
    .join("");

  const dataPts = axes
    .map(([, val], i) => {
      const a = angleOf(i);
      const r = (Math.max(0, Math.min(10, val)) / 10) * maxR;
      return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
    })
    .join(" ");

  const dots = axes
    .map(([, val], i) => {
      const a = angleOf(i);
      const r = (Math.max(0, Math.min(10, val)) / 10) * maxR;
      return `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="3.4" fill="${theme.secondary}" stroke="${isDark ? "#131722" : "#fffdf9"}" stroke-width="1.3" />`;
    })
    .join("");

  return `
    <svg class="radar-svg" viewBox="0 0 148 148" aria-label="城市五维体验雷达图">
      <defs>
        <radialGradient id="${gradId}" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="${theme.secondary}" stop-opacity="0.46" />
          <stop offset="100%" stop-color="${theme.color}" stop-opacity="0.18" />
        </radialGradient>
      </defs>
      ${ringPolys}
      ${spokes}
      <polygon points="${dataPts}" fill="url(#${gradId})" stroke="${theme.color}" stroke-width="2" stroke-linejoin="round" />
      ${dots}
    </svg>
  `;
}

// ==================== 工具函数 ====================
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore
  }
}

function isVisaEasy(city) {
  return /免签|落地签|国内/.test(city.visa);
}

function getLocalTimeString(tz) {
  try {
    return new Intl.DateTimeFormat("zh-CN", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

function getTzOffsetHours(tz) {
  try {
    const now = new Date();
    const utc = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
    const local = new Date(now.toLocaleString("en-US", { timeZone: tz }));
    return (local - utc) / 3600000;
  } catch {
    return 0;
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3000);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function segKey(seg) {
  return `${seg.from.iata}_${seg.to.iata}_${seg.date}`;
}

/**
 * 获取某段行程当前用于规划展示的最优价格（优先用实时/当日缓存/最近历史缓存最低机票，若高铁更便宜则对比）
 */
function getEffectiveSegmentPrice(seg) {
  const live = state.liveFlights[segKey(seg)];
  if (live && live.lowestPrice != null) {
    const railOpt = seg.options.find((o) => o.type === "rail");
    if (railOpt && railOpt.estPrice < live.lowestPrice) {
      return {
        price: railOpt.estPrice,
        isLive: false,
        label: `${railOpt.name}参考价`
      };
    }
    return {
      price: live.lowestPrice,
      isLive: true,
      status: live.status,
      label: live.sourceLabel
    };
  }
  return {
    price: seg.recommended.estPrice,
    isLive: false,
    label: "模型参考价"
  };
}

// ==================== 筛选与排序 ====================
function getFilteredCities() {
  const q = state.search.trim().toLowerCase();
  return CITIES.filter((c) => {
    if (state.region !== "all" && c.region !== state.region) return false;
    if (state.tier !== "all" && getCityTierKey(c) !== state.tier) return false;
    if (state.era !== "all" && !c.era.includes(state.era)) return false;
    if (state.visaFreeOnly && !isVisaEasy(c)) return false;
    if (q) {
      const hay = [
        c.name,
        c.enName,
        c.country,
        c.visa,
        c.summary,
        c.historyNote,
        c.musicVibe,
        ...c.tags,
        ...c.attractions.map((a) => a.name)
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (state.sortBy === "rating") return b.rating - a.rating;
    return (b.scores[state.sortBy] || 0) - (a.scores[state.sortBy] || 0);
  });
}

// ==================== 渲染地图标记（4 级视角分级 LOD + 屏幕空间像素防碰撞避让） ====================
const TIER1_ANCHOR_IDS = new Set([
  "newyork", "london", "paris", "rome", "tokyo", "kyoto", "beijing", "nanjing", "guangzhou",
  "shanghai", "hongkong", "singapore", "bangkok", "istanbul", "cairo", "athens", "sydney",
  "sanfrancisco", "reykjavik", "cusco", "rio", "capetown", "dubai", "moscow", "berlin",
  "barcelona", "vienna", "prague", "samarkand", "dunhuang", "lhasa", "easterisland",
  "ilulissat", "queenstown", "dolomites", "nairobi", "mexicocity", "buenosaires", "belgrade",
  "tbilisi", "santorini", "marrakech", "anchorage", "uluru"
]);

function getCityLodTier(city) {
  if (TIER1_ANCHOR_IDS.has(city.id) || city.rating >= 9.6) return 1;
  if (city.rating >= 9.1) return 2;
  return 3;
}

function renderMapMarkers() {
  cityMarkersLayer.clearLayers();
  const visibleSet = new Set(getFilteredCities().map((c) => c.id));
  const orderedMap = new Map();
  if (state.lastPlan) {
    state.lastPlan.orderedCities.forEach((c, idx) => {
      orderedMap.set(c.id, idx);
    });
  }

  const zoom = map.getZoom();
  const viewBounds = map.getBounds().pad(0.18);
  const isFiltered = Boolean(
    state.search.trim() || state.region !== "all" || state.tier !== "all" || state.era !== "all" || state.visaFreeOnly
  );

  // 视角分级定义（L1 全球 → L2 大洲 → L3 区域/国家 → L4 近景全显）
  let lodLevel = 1;
  let lodName = "L1 · 全球总览";
  let maxEligibleTier = 1;
  let boxW = 112;
  let boxH = 30;

  if (zoom <= 2) {
    lodLevel = 1;
    lodName = "L1 · 全球总览";
    maxEligibleTier = 1;
    boxW = 122;
    boxH = 32;
  } else if (zoom === 3) {
    lodLevel = 1;
    lodName = "L1 · 世界广角";
    maxEligibleTier = 1;
    boxW = 104;
    boxH = 28;
  } else if (zoom === 4) {
    lodLevel = 2;
    lodName = "L2 · 大洲视角";
    maxEligibleTier = 2;
    boxW = 92;
    boxH = 25;
  } else if (zoom === 5) {
    lodLevel = 3;
    lodName = "L3 · 区域展开";
    maxEligibleTier = 3;
    boxW = 78;
    boxH = 22;
  } else {
    lodLevel = 4;
    lodName = "L4 · 细节全显";
    maxEligibleTier = 3;
    boxW = 0; // 近景不做隐藏避让，全部展开
    boxH = 0;
  }

  // 按显示优先级排序：行程起点/航点 > 当前聚焦城 > 筛选命中城 > Tier1 > Tier2 > Tier3 > 高评分
  const prioritized = [...CITIES].sort((a, b) => {
    const scoreOf = (c) => {
      let s = 0;
      if (c.id === state.originId) s += 10000;
      if (state.selectedIds.includes(c.id)) s += 8000;
      if (c.id === state.activeCityId) s += 6000;
      if (isFiltered && visibleSet.has(c.id)) s += 3000;
      const tier = getCityLodTier(c);
      s += (4 - tier) * 400 + c.rating * 20;
      return s;
    };
    return scoreOf(b) - scoreOf(a);
  });

  const placedRects = [];
  let fullPillCount = 0;
  let dotCount = 0;
  let inViewTotal = 0;

  prioritized.forEach((city) => {
    const isOrigin = city.id === state.originId;
    const inTrip = state.selectedIds.includes(city.id);
    const isActive = city.id === state.activeCityId;
    const seqIdx = orderedMap.has(city.id) ? orderedMap.get(city.id) : null;
    const isDimmed = !visibleSet.has(city.id) && !inTrip && !isOrigin;
    const tier = getCityLodTier(city);

    const inView = viewBounds.contains([city.lat, city.lng]);
    if (inView) inViewTotal++;

    const mustShowPill = isOrigin || inTrip || isActive;
    // 视口剔除：屏幕外且非核心航点/聚焦城的城市不创建 DOM 节点，大幅降低地图缩放与拖拽开销
    if (!inView && !mustShowPill) return;
    const eligibleForPill =
      mustShowPill ||
      lodLevel === 4 ||
      (isFiltered && visibleSet.has(city.id) && lodLevel >= 2) ||
      (!isDimmed && tier <= maxEligibleTier);

    let showFullPill = false;
    if (eligibleForPill) {
      if (mustShowPill || boxW === 0 || !inView) {
        showFullPill = true;
      } else {
        // 屏幕像素空间碰撞检测：避免两个城市标签相互遮挡
        const pt = map.latLngToContainerPoint([city.lat, city.lng]);
        const estW = Math.max(boxW, Math.min(160, city.name.length * 11 + 44));
        const rect = {
          x1: pt.x - estW / 2,
          x2: pt.x + estW / 2,
          y1: pt.y - boxH / 2,
          y2: pt.y + boxH / 2
        };
        const collides = placedRects.some(
          (r) => !(rect.x2 < r.x1 || rect.x1 > r.x2 || rect.y2 < r.y1 || rect.y1 > r.y2)
        );
        if (!collides) {
          placedRects.push(rect);
          showFullPill = true;
        }
      }
    }

    // 对强制显示的航点也登记其碰撞盒，避免普通标签盖到航点上
    if (mustShowPill && inView && boxW > 0) {
      const pt = map.latLngToContainerPoint([city.lat, city.lng]);
      placedRects.push({
        x1: pt.x - 62,
        x2: pt.x + 62,
        y1: pt.y - 16,
        y2: pt.y + 16
      });
    }

    const tierKey = getCityTierKey(city);
    const tierInfo = CITY_TIERS[tierKey];
    let html = "";
    if (showFullPill) {
      if (inView) fullPillCount++;
      let cls = `city-pin tier-${tierKey}`;
      if (inTrip) cls += " in-trip";
      if (isOrigin) cls += " is-origin";
      if (isActive) cls += " is-active";
      if (isDimmed) cls += " dimmed";

      const prefix = isOrigin ? "起点" : seqIdx !== null && inTrip ? `#${seqIdx}` : "";
      html = `
        <div class="${cls}" data-tier="${tierKey}">
          <span class="pin-tier-badge">${tierInfo.code}</span>
          ${prefix ? `<span class="pin-prefix">${prefix}</span>` : ""}
          <span>${escapeHtml(city.name)}</span>
          <span class="pin-score">${city.rating.toFixed(1)}</span>
        </div>
      `;
    } else {
      if (inView) dotCount++;
      let dotCls = `city-dot tier-${tierKey}`;
      if (tier === 3 && zoom <= 3) dotCls += " micro";
      if (isDimmed) dotCls += " dimmed";
      html = `<div class="${dotCls}" data-tier="${tierKey}"></div>`;
    }

    const icon = L.divIcon({
      className: "meridian-div-icon",
      html,
      iconSize: [0, 0]
    });

    const marker = L.marker([city.lat, city.lng], {
      icon,
      zIndexOffset: isOrigin ? 500 : inTrip ? 400 : isActive ? 350 : showFullPill ? 200 - tier * 30 : 10
    });

    marker.on("click", () => {
      emitMapSonar(city.lat, city.lng, tierInfo.color);
      openCityDetail(city.id, true);
    });

    // 惰性生成 Tooltip：仅在鼠标真正悬停时才格式化当地时刻，避免缩放/平移时重复调用 427 次 Intl.DateTimeFormat
    marker.bindTooltip(
      () =>
        `<strong>${escapeHtml(city.name)}</strong> (${escapeHtml(city.country)}) · ${city.rating}分 · ${city.attractions.length}处景点<br/>当地时刻 ${getLocalTimeString(
          city.tz
        )} · ${escapeHtml(city.visa)}`,
      { direction: "top", offset: [0, -14], opacity: 0.94 }
    );

    marker.addTo(cityMarkersLayer);
  });

  // 更新左下角视角分级 HUD + 实时经纬度游标
  const hud = document.getElementById("lod-hud");
  if (hud) {
    const hint = lodLevel < 4 ? " · 放大逐级展开" : " · 全显";
    const coordHtml = lastCursorCoordText ? `<span class="cursor-coord">${lastCursorCoordText}</span>` : "";
    hud.innerHTML = `<strong>${lodName}</strong><span>视口 ${fullPillCount} 标签 / ${dotCount} 星点（共 ${inViewTotal} 城）${hint}</span>${coordHtml}`;
  }
}

// ==================== 渲染航线弧线 ====================
function renderRouteArcs(fitMap = true, customColor = null) {
  routeLayer.clearLayers();
  selectedFlightLayer.clearLayers();
  dayRouteLayer.clearLayers();
  if (!map.hasLayer(routeLayer)) routeLayer.addTo(map);
  if (!state.lastPlan || state.lastPlan.segments.length === 0) return;

  const boundsPts = [];
  state.lastPlan.segments.forEach((seg, idx) => {
    const pts = generateArcPoints(seg.from, seg.to, 44);
    pts.forEach((p) => boundsPts.push(p));

    const isRail = seg.recommended.type === "rail";
    const lineColor = customColor || (isRail ? "#1f5c4e" : "#8b2635");
    const glowColor = customColor || (isRail ? "#2d7d69" : "#b89047");
    const eff = getEffectiveSegmentPrice(seg);

    // 外层金箔/翡翠光晕线
    L.polyline(pts, { color: glowColor, weight: 7, opacity: 0.22 }).addTo(routeLayer);
    // 流动脉冲主航线（铁路为实线，航空为定向流动虚线）
    const mainLine = L.polyline(pts, {
      color: lineColor,
      weight: 2.6,
      opacity: 0.94,
      dashArray: isRail ? null : "8 7",
      className: isRail ? "" : "route-arc-flow"
    }).addTo(routeLayer);

    // 航段中点航标徽章
    const mid = pts[Math.floor(pts.length / 2)];
    if (mid) {
      L.marker(mid, {
        interactive: false,
        icon: L.divIcon({
          className: "meridian-div-icon",
          html: `<div class="route-mid-badge" style="--arc-color:${lineColor};">${idx + 1} · ¥${eff.price.toLocaleString()}</div>`,
          iconSize: [0, 0]
        })
      }).addTo(routeLayer);
    }

    mainLine.bindTooltip(
      `第 ${idx + 1} 段：${escapeHtml(seg.from.name)} → ${escapeHtml(seg.to.name)}<br/>` +
        `距离 ${seg.distKm.toLocaleString()} km · 最低 ¥${eff.price.toLocaleString()}（${escapeHtml(eff.label)}）`,
      { sticky: true }
    );
  });

  if (fitMap && boundsPts.length > 1) {
    const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
    map.fitBounds(L.latLngBounds(boundsPts), {
      paddingTopLeft: [leftOpen ? 430 : 60, 80],
      paddingBottomRight: [60, 60],
      maxZoom: 6
    });
  }
}

// ==================== 探索列表渲染 ====================
function renderTierChips() {
  const wrap = document.getElementById("tier-chips");
  if (!wrap) return;
  const counts = { sp: 0, s: 0, a: 0, b: 0 };
  CITIES.forEach((c) => {
    counts[getCityTierKey(c)]++;
  });
  const items = [
    ["all", "全部等级", "", CITIES.length],
    ["sp", CITY_TIERS.sp.shortLabel, "sp", counts.sp],
    ["s", CITY_TIERS.s.shortLabel, "s", counts.s],
    ["a", CITY_TIERS.a.shortLabel, "a", counts.a],
    ["b", CITY_TIERS.b.shortLabel, "b", counts.b]
  ];
  wrap.innerHTML = items
    .map(
      ([key, label, tcls, cnt]) =>
        `<button class="chip tier-chip ${tcls ? `chip-tier-${tcls}` : ""} ${state.tier === key ? "active" : ""}" data-tier="${key}">${label}<span class="chip-cnt">${cnt}</span></button>`
    )
    .join("");
  wrap.querySelectorAll(".tier-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tier = btn.dataset.tier;
      renderTierChips();
      renderExploreList();
      renderMapMarkers();
    });
  });
}

function renderRegionChips() {
  const wrap = document.getElementById("region-chips");
  wrap.innerHTML = Object.entries(REGIONS)
    .map(
      ([key, label]) =>
        `<button class="chip ${state.region === key ? "active" : ""}" data-region="${key}">${label}</button>`
    )
    .join("");

  wrap.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.region = btn.dataset.region;
      renderRegionChips();
      renderExploreList();
      renderMapMarkers();
    });
  });
}

let _exploreListItems = [];
let _exploreRenderedCount = 0;
let _exploreObserver = null;
let _exploreDelegated = false;
const EXPLORE_CHUNK_SIZE = 36;

function _buildCityCardHtml(c) {
  const inTrip = state.selectedIds.includes(c.id);
  const isOrigin = c.id === state.originId;
  const tierInfo = getCityTierInfo(c);
  const topHonor = CITY_HONORS[c.id]?.[0];
  return `
    <article class="city-card tier-${tierInfo.key} ${inTrip ? "in-trip" : ""}" data-id="${c.id}" data-tier="${tierInfo.key}">
      <div class="city-card-head">
        <div class="city-title-group">
          <span class="city-tier-tag tier-${tierInfo.key}">${tierInfo.code}</span>
          <span class="city-name">${escapeHtml(c.name)}</span>
          <span class="city-country">${escapeHtml(c.country)} · ${c.iata}</span>
        </div>
        <span class="score-pill">${c.rating.toFixed(1)}</span>
      </div>
      ${
        topHonor
          ? `<div class="city-card-honor" title="${escapeHtml(topHonor.source)}"><span class="honor-dot"></span>${escapeHtml(topHonor.badge)}</div>`
          : ""
      }
      <p class="city-summary">${escapeHtml(c.summary)}</p>
      <div class="city-meta-row">
        <div class="tag-row">
          <span class="mini-tag ${isVisaEasy(c) ? "visa-good" : ""}">${escapeHtml(c.visa.split("（")[0])}</span>
          <span class="mini-tag">日均 ¥${c.budgetDaily.low}-${c.budgetDaily.mid}</span>
        </div>
        <button class="btn small ${inTrip ? "danger" : "ghost"} toggle-trip-btn" data-id="${c.id}">
          ${isOrigin ? "当前起点" : inTrip ? "移出行程" : "+ 加入行程"}
        </button>
      </div>
    </article>
  `;
}

function _appendExploreChunk(container) {
  if (_exploreRenderedCount >= _exploreListItems.length) return;
  const oldSentinel = container.querySelector(".explore-load-sentinel");
  if (oldSentinel) oldSentinel.remove();

  const nextEnd = Math.min(_exploreListItems.length, _exploreRenderedCount + EXPLORE_CHUNK_SIZE);
  const slice = _exploreListItems.slice(_exploreRenderedCount, nextEnd);
  _exploreRenderedCount = nextEnd;

  const tpl = document.createElement("template");
  tpl.innerHTML = slice.map(_buildCityCardHtml).join("");
  container.appendChild(tpl.content);

  if (_exploreRenderedCount < _exploreListItems.length) {
    const sentinel = document.createElement("div");
    sentinel.className = "explore-load-sentinel";
    sentinel.textContent = `已加载 ${_exploreRenderedCount} / ${_exploreListItems.length} 城 · 向下滚动自动展开`;
    container.appendChild(sentinel);
    if (_exploreObserver) _exploreObserver.observe(sentinel);
  }
}

function emitMapSonar(lat, lng, color = "#8b2635") {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
  const icon = L.divIcon({
    className: "meridian-sonar-icon",
    html: `<div class="map-sonar-ring" style="--sonar-color:${color}"><span></span><span></span></div>`,
    iconSize: [0, 0]
  });
  const m = L.marker([lat, lng], { icon, interactive: false, zIndexOffset: 900 }).addTo(fxLayer);
  setTimeout(() => {
    try {
      fxLayer.removeLayer(m);
    } catch {}
  }, 1150);
}

function renderExploreList() {
  const list = getFilteredCities();
  const totalAttractions = list.reduce((acc, c) => acc + c.attractions.length, 0);
  document.getElementById("explore-count").textContent = `共 ${list.length} / ${CITIES.length} 座城市 · ${totalAttractions} 个核心景点`;
  const container = document.getElementById("city-list");

  if (!_exploreDelegated) {
    _exploreDelegated = true;
    container.addEventListener("click", (e) => {
      const tripBtn = e.target.closest(".toggle-trip-btn");
      if (tripBtn) {
        e.stopPropagation();
        toggleCityInTrip(tripBtn.dataset.id);
        return;
      }
      const card = e.target.closest(".city-card");
      if (card) {
        const c = cityById.get(card.dataset.id);
        if (c) emitMapSonar(c.lat, c.lng, getCityTierInfo(c).color);
        openCityDetail(card.dataset.id, true);
      }
    });
  }

  if (_exploreObserver) {
    _exploreObserver.disconnect();
  }
  if ("IntersectionObserver" in window) {
    _exploreObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          _appendExploreChunk(container);
        }
      },
      { root: container.parentElement, rootMargin: "260px 0px" }
    );
  }

  if (list.length === 0) {
    _exploreListItems = [];
    _exploreRenderedCount = 0;
    container.innerHTML = `<div class="muted-text" style="padding:20px 6px;text-align:center;">未找到匹配城市，请尝试放宽筛选或清空搜索关键词。</div>`;
    return;
  }

  _exploreListItems = list;
  _exploreRenderedCount = 0;
  container.innerHTML = "";
  _appendExploreChunk(container);
}

// ==================== 右侧城市深度档案 ====================
function openCityDetail(cityId, flyToCity = false) {
  const city = cityById.get(cityId);
  if (!city) return;
  state.activeCityId = cityId;
  attractionLayer.clearLayers();

  const originCity = cityById.get(state.originId) || CITIES[0];
  const inTrip = state.selectedIds.includes(city.id);
  const isOrigin = city.id === state.originId;
  const quickLinks = buildBookingLinks(originCity, city, state.startDate);
  const customAttrs = state.customAttractions[city.id] || [];
  const allAttrs = [...city.attractions, ...customAttrs];

  const scoreItems = [
    ["历史底蕴", city.scores.history],
    ["自然景观", city.scores.nature],
    ["美食体验", city.scores.food],
    ["性价比", city.scores.value],
    ["交通便利", city.scores.transit]
  ];

  const monthsHtml = Array.from({ length: 12 }, (_, idx) => {
    const m = idx + 1;
    const best = city.bestMonths.includes(m);
    return `<div class="month-cell ${best ? "best" : ""}" title="${m}月${best ? "适宜" : ""}">${m}月</div>`;
  }).join("");

  const latDir = city.lat >= 0 ? "N" : "S";
  const lngDir = city.lng >= 0 ? "E" : "W";
  const coordStr = `${Math.abs(city.lat).toFixed(2)}°${latDir} · ${Math.abs(city.lng).toFixed(2)}°${lngDir}`;

  const tierInfo = getCityTierInfo(city);
  const gRank = cityGlobalRankMap.get(city.id);
  const cityHonors = getCityHonorBadges(city);
  const honorSvgOf = (kind) => SVG_ICONS[kind] || SVG_ICONS.city_title;

  const honorsHtml = cityHonors.length
    ? `
      <div class="detail-block honors-block">
        <h4>荣誉称号与权威榜单</h4>
        <div class="honor-badge-grid">
          ${cityHonors
            .map(
              (h) => `
            <div class="honor-pill kind-${h.kind}" title="出处：${escapeHtml(h.source)}">
              <span class="honor-icon">${honorSvgOf(h.kind)}</span>
              <div class="honor-text">
                <strong>${escapeHtml(h.badge)}</strong>
                <span>${escapeHtml(h.source)}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  const html = `
    <div class="detail-hero tier-${tierInfo.key}">
      <svg class="hero-filigree" viewBox="0 0 360 170" fill="none" aria-hidden="true">
        <circle cx="315" cy="24" r="96" stroke="currentColor" stroke-width="0.7" opacity="0.22"/>
        <circle cx="315" cy="24" r="70" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.24"/>
        <circle cx="315" cy="24" r="42" stroke="currentColor" stroke-width="0.55" opacity="0.18"/>
        <path d="M210 170 Q285 95 360 88" stroke="currentColor" stroke-width="0.6" opacity="0.18"/>
        <path d="M245 0 Q290 85 360 135" stroke="currentColor" stroke-width="0.6" opacity="0.16"/>
        <polygon points="315,6 318,21 315,24 312,21" fill="currentColor" opacity="0.30"/>
        <polygon points="315,42 318,27 315,24 312,27" fill="currentColor" opacity="0.18"/>
      </svg>
      <div class="hero-frame" aria-hidden="true"></div>
      <div class="hero-sheen" aria-hidden="true"></div>
      <div class="detail-tier-row">
        <span class="detail-tier-ribbon tier-${tierInfo.key}">${tierInfo.label}</span>
        ${gRank ? `<span class="detail-rank-chip">NO. ${String(gRank).padStart(2, "0")} / ${CITIES.length}</span>` : ""}
      </div>
      <h2>${escapeHtml(city.name)}<span class="detail-en-sub">${escapeHtml(city.enName)}</span></h2>
      <div class="detail-sub">${escapeHtml(city.country)} · ${coordStr} · ${city.iata} · 当地 ${getLocalTimeString(city.tz)}</div>
      <div class="detail-badges">
        <span class="score-pill">${city.rating.toFixed(1)} / 10</span>
        <span class="mini-tag ${isVisaEasy(city) ? "visa-good" : ""}">${escapeHtml(city.visa)}</span>
        <span class="mini-tag">建议 ${city.daysSuggested} 天</span>
        <span class="mini-tag">日均 ¥${city.budgetDaily.low}–${city.budgetDaily.mid}</span>
      </div>
    </div>

    ${honorsHtml}

    <div class="detail-actions">
      <button id="detail-toggle-trip" class="btn ${inTrip ? "danger" : "primary"}">
        ${isOrigin ? "已是出发地" : inTrip ? "移出行程" : "+ 加入我的行程"}
      </button>
      <button id="detail-set-origin" class="btn ghost">设为出发地</button>
      ${
        !isOrigin
          ? `<a class="ext-link skyscanner" href="${quickLinks.skyscanner}" target="_blank" rel="noopener">Skyscanner 查直飞</a>`
          : ""
      }
    </div>

    <div class="detail-block">
      <h4>历史文化脉络与文明注记</h4>
      <p class="essay-text">${escapeHtml(city.historyNote)}</p>
      <div class="tag-row" style="margin-top:9px;">
        ${city.tags.map((t) => `<span class="mini-tag"># ${escapeHtml(t)}</span>`).join("")}
      </div>
    </div>

    <div class="detail-block">
      <h4>城市声景与音乐基因</h4>
      <p class="essay-text">${escapeHtml(city.musicVibe)}</p>
    </div>

    <div class="detail-block">
      <h4>五维体验雷达</h4>
      <div class="radar-wrap">
        ${renderRadarSvg(city.scores, tierInfo.key)}
        <div class="score-bars">
          ${scoreItems
            .map(
              ([label, val]) => `
            <div class="score-bar-row">
              <span>${label}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${val * 10}%"></div></div>
              <span style="text-align:right;font-variant-numeric:tabular-nums;">${val.toFixed(1)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div class="rating-formula-note">综合分（${city.rating.toFixed(1)}）统一度量公式：峰值维度 25% + 五维均衡 35% + 前五地标 20% + 景点体量 20% + 权威遗产与国际榜单加权</div>
    </div>

    <div class="detail-block">
      <h4>全年最佳旅行月份（高亮为黄金季）</h4>
      <div class="months-grid">${monthsHtml}</div>
    </div>

    ${renderTransitModuleHtml(city)}

    ${renderStayFoodBlocksHtml(city)}

    <div class="detail-block">
      <div class="section-head" style="margin-bottom:8px;">
        <h4 style="margin-bottom:0;">核心景点深度导览（共 ${allAttrs.length} 处）</h4>
        <button id="btn-show-all-attrs" class="btn small secondary" title="在地图上同时展开该城市所有景点坐标">地图全显景点</button>
      </div>
      <div id="detail-attractions">
        ${allAttrs
          .map((a, idx) => {
            const g = a.guide;
            const guideHtml = g
              ? `
                <details class="attr-guide-details">
                  <summary>展开历史与看点</summary>
                  <div class="attr-guide-body">
                    <div class="guide-section">
                      <div class="guide-section-title">历史渊源</div>
                      <p>${escapeHtml(g.history)}</p>
                    </div>
                    <div class="guide-section">
                      <div class="guide-section-title">值得看什么</div>
                      <p>${escapeHtml(g.worthSeeing)}</p>
                    </div>
                    <div class="guide-section must-see">
                      <div class="guide-section-title">重点必看清单</div>
                      <ul class="highlight-list">
                        ${(g.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                      </ul>
                    </div>
                  </div>
                </details>
              `
              : "";
            const cat = getAttractionCategory(a);
            const attrHonors = getAttractionHonorBadges(city, a);
            const attrHonorsHtml = attrHonors.length
              ? `<div class="attr-honor-row">${attrHonors
                  .map(
                    (h) =>
                      `<span class="attr-honor-chip kind-${h.kind}" title="出处：${escapeHtml(h.source)}">${honorSvgOf(h.kind)}<span>${escapeHtml(h.badge)}</span></span>`
                  )
                  .join("")}</div>`
              : "";
            const p = a.practical || getFallbackPractical(city, a);
            const practicalRowHtml = `
              <div class="attr-practical-row">
                <span class="prac-chip prac-dur" title="建议游览时长">${escapeHtml(p.durationText)}</span>
                <span class="prac-chip ${p.isFree ? "prac-free" : "prac-ticket"}" title="${escapeHtml(p.bookingTip || "")}">${escapeHtml(p.ticketText)}</span>
                ${p.closedText ? `<span class="prac-chip prac-closed">${escapeHtml(p.closedText)}</span>` : ""}
                <span class="prac-chip prac-slot">${escapeHtml(p.slotReason)}</span>
              </div>
            `;
            return `
              <div class="attraction-card cat-${cat.key}" data-attr-idx="${idx}" style="--cat-color:${cat.color};">
                <div class="attr-head">
                  <div class="attr-title-wrap">
                    <span class="attr-rank-num">${String(idx + 1).padStart(2, "0")}</span>
                    <strong style="font-size:13.5px;">${escapeHtml(a.name)}</strong>
                    <span class="attr-cat-pill" style="--cat-color:${cat.color};">${cat.svg}<span>${cat.label}</span></span>
                    ${g?.isCuratedGuide ? `<span class="curated-badge">深度导览</span>` : ""}
                  </div>
                  <div class="attr-actions-inline">
                    <span class="score-pill">${Number(a.score).toFixed(1)}</span>
                    <button class="btn small ghost locate-attr-btn" data-attr-idx="${idx}" title="在地图上定位该景点">定位</button>
                  </div>
                </div>
                ${attrHonorsHtml}
                ${practicalRowHtml}
                <p class="muted-text" style="line-height:1.58;">${escapeHtml(a.desc)}</p>
                ${guideHtml}
              </div>
            `;
          })
          .join("")}
      </div>
      <details style="margin-top:8px;">
        <summary class="btn-link" style="font-size:12px;">+ 向知识库补充自定义景点</summary>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
          <input type="text" id="new-attr-name" placeholder="景点名称（如：某小众博物馆/咖啡馆）" />
          <input type="text" id="new-attr-desc" placeholder="一句话看点或历史备注" />
          <button id="btn-add-attr" class="btn small secondary">保存到本地知识库</button>
        </div>
      </details>
    </div>

    <div class="detail-block">
      <h4>我的行记笔记（自动本地保存）</h4>
      <textarea id="city-note-input" class="note-textarea" placeholder="记录你对这座城市的灵感、必听唱片、想逛的书店或预算备注...">${escapeHtml(
        state.notes[city.id] || ""
      )}</textarea>
      <button id="btn-save-note" class="btn small ghost">保存笔记</button>
    </div>
  `;

  const rightDrawerEl = document.getElementById("right-drawer");
  const detailScrollEl = document.getElementById("city-detail-content");
  rightDrawerEl.dataset.tier = tierInfo.key;
  delete rightDrawerEl.dataset.region;
  detailScrollEl.innerHTML = html;
  detailScrollEl.scrollTop = 0;
  rightDrawerEl.classList.remove("hidden");
  document.body.classList.add("right-open");
  renderMapMarkers();

  // 窄屏/分屏下（<1220px）打开右侧详情时自动收起左侧抽屉，为地图与暗夜弹窗留出宽敞无遮挡视野
  if (window.innerWidth < 1220) {
    document.getElementById("left-drawer").classList.add("collapsed");
    document.body.classList.add("left-collapsed");
  }

  if (flyToCity) {
    flyToVisibleCenter(city.lat, city.lng, Math.max(map.getZoom(), 6));
    triggerMapPulse(city.lat, city.lng, tierInfo.color);
  }

  document.getElementById("detail-toggle-trip").addEventListener("click", () => {
    toggleCityInTrip(city.id);
    openCityDetail(city.id, false);
  });

  document.getElementById("detail-set-origin").addEventListener("click", () => {
    state.originId = city.id;
    state.selectedIds = state.selectedIds.filter((id) => id !== city.id);
    document.getElementById("origin-select").value = city.id;
    recomputePlan();
    openCityDetail(city.id, false);
    showToast(`已将出发地设为 ${city.name}`);
  });

  document.getElementById("btn-show-all-attrs").addEventListener("click", () => {
    showAllCityAttractionsOnMap(city, allAttrs);
  });

  document.querySelectorAll(".locate-attr-btn").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const a = allAttrs[Number(el.dataset.attrIdx)];
      if (!a) return;
      focusAttractionOnMap(city, a);
    });
  });

  // 机场与点对点公共交通查路器事件
  bindTransitModuleEvents(city);

  // 酒店与餐厅地图定位 + 设为本城下榻酒店
  const hotelsList = city.stayFood?.stay?.hotels || [];
  const spotsList = city.stayFood?.food?.spots || [];
  document.getElementById("btn-show-all-hotels")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    showAllStayFoodOnMap(city, "hotel");
  });
  document.getElementById("btn-show-all-spots")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    showAllStayFoodOnMap(city, "food");
  });
  document.querySelectorAll(".locate-hotel-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const h = hotelsList[Number(btn.dataset.hotelIdx)];
      if (h) focusStayFoodOnMap(city, "hotel", h);
    });
  });
  document.querySelectorAll(".select-hotel-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const h = hotelsList[Number(btn.dataset.hotelIdx)];
      if (h) setSelectedHotel(city.id, h.name);
    });
  });
  document.querySelectorAll(".locate-spot-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const s = spotsList[Number(btn.dataset.spotIdx)];
      if (s) focusStayFoodOnMap(city, "food", s);
    });
  });

  document.getElementById("btn-save-note").addEventListener("click", () => {
    const val = document.getElementById("city-note-input").value.trim();
    state.notes[city.id] = val;
    saveJson(STORAGE_NOTES_KEY, state.notes);
    showToast(`已保存 ${city.name} 的个人笔记`);
  });

  document.getElementById("btn-add-attr").addEventListener("click", () => {
    const name = document.getElementById("new-attr-name").value.trim();
    const desc = document.getElementById("new-attr-desc").value.trim();
    if (!name) return showToast("请填写景点名称");
    if (!state.customAttractions[city.id]) state.customAttractions[city.id] = [];
    state.customAttractions[city.id].push({
      name,
      desc: desc || "用户自定义收藏景点",
      score: 9.0,
      lat: city.lat + (Math.random() - 0.5) * 0.02,
      lng: city.lng + (Math.random() - 0.5) * 0.02
    });
    saveJson(STORAGE_CUSTOM_ATTR_KEY, state.customAttractions);
    openCityDetail(city.id, false);
    recomputePlan(false);
    showToast(`已将「${name}」加入 ${city.name} 知识库`);
  });
}

function getSelectedHotel(city) {
  const hotels = city?.stayFood?.stay?.hotels || [];
  if (hotels.length === 0) return null;
  const savedName = state.selectedHotels[city.id];
  if (savedName) {
    const found = hotels.find((h) => h.name === savedName);
    if (found) return found;
  }
  return (
    hotels.find((h) => /精品|舒适|连锁/.test(h.tier || "")) ||
    hotels[0]
  );
}

function setSelectedHotel(cityId, hotelName) {
  state.selectedHotels[cityId] = hotelName;
  saveJson(STORAGE_SELECTED_HOTEL_KEY, state.selectedHotels);
  if (state.activeCityId === cityId && !document.getElementById("right-drawer").classList.contains("hidden")) {
    openCityDetail(cityId, false);
  }
  if (state.selectedIds.includes(cityId)) {
    recomputePlan(false);
  }
  const city = cityById.get(cityId);
  showToast(`已将「${hotelName}」设为 ${city?.name || ""} 下榻酒店，已同步重算每日出发/返程路线与预算`);
}

function buildHotelBookingLinks(city, checkin, checkout) {
  const qEn = `${city.enName || city.name}, ${city.country || ""}`;
  return {
    booking: `https://www.booking.com/searchresults.zh-cn.html?ss=${encodeURIComponent(qEn)}&checkin=${encodeURIComponent(checkin)}&checkout=${encodeURIComponent(checkout)}`,
    googleHotels: `https://www.google.com/travel/search?q=${encodeURIComponent(`${city.enName || city.name} hotels ${checkin} to ${checkout}`)}`,
    trip: `https://www.trip.com/hotels/list?keyword=${encodeURIComponent(city.name)}&checkin=${encodeURIComponent(checkin)}&checkout=${encodeURIComponent(checkout)}`
  };
}

function buildStayFoodPopupHtml(city, kind, item) {
  const isHotel = kind === "hotel";
  const activeHotel = isHotel ? getSelectedHotel(city) : null;
  const isChosen = isHotel && activeHotel?.name === item.name;
  const coordNote = item.coordVerified ? "实测精准坐标" : "片区参考坐标";
  return `<div class="meridian-attr-popup sf-map-popup" style="--cat-color:${isHotel ? "#1e3a5f" : "#9a3412"};">
    <div class="popup-cat-row">
      <span class="popup-cat-tag">${isHotel ? SVG_ICONS.hotel : SVG_ICONS.food}<span>${escapeHtml(isHotel ? item.tier || "精选酒店" : item.type || "地道食肆")}</span></span>
      <span class="popup-score" style="font-size:11.5px;">${escapeHtml(isHotel ? item.priceHint || "" : item.price || "")}</span>
    </div>
    <strong class="popup-title">${escapeHtml(item.name)}</strong>
    <div class="popup-prac-bar">
      <span>${escapeHtml(isHotel ? item.area || city.name : city.name)}</span> · <span>${coordNote}</span>${isChosen ? ` · <strong style="color:#155745;">当前下榻酒店</strong>` : ""}
    </div>
    <div class="popup-desc">${escapeHtml(item.note || "")}</div>
    ${
      isHotel
        ? `<div style="margin-top:7px;"><button class="btn small ${isChosen ? "secondary" : "primary"} popup-set-hotel-btn" data-city-id="${city.id}" data-hotel-name="${escapeHtml(item.name)}">${isChosen ? "✓ 已设为本城下榻酒店" : "设为本城下榻（纳入行程）"}</button></div>`
        : ""
    }
  </div>`;
}

function focusStayFoodOnMap(city, kind, item) {
  attractionLayer.clearLayers();
  const lat = Number.isFinite(item.lat) ? item.lat : city.lat;
  const lng = Number.isFinite(item.lng) ? item.lng : city.lng;
  const isHotel = kind === "hotel";
  const color = isHotel ? "#1e3a5f" : "#9a3412";
  emitMapSonar(lat, lng, color);
  const pin = L.marker([lat, lng], {
    icon: L.divIcon({
      className: "meridian-attr-icon",
      html: `<div class="attraction-pin sf-pin-${kind}" style="--cat-color:${color};">${isHotel ? SVG_ICONS.hotel : SVG_ICONS.food}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    }),
    zIndexOffset: 940
  }).addTo(attractionLayer);
  pin.bindPopup(buildStayFoodPopupHtml(city, kind, item), { maxWidth: 285, autoPan: false });
  pin.on("popupopen", () => {
    const btn = document.querySelector(".popup-set-hotel-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        setSelectedHotel(btn.dataset.cityId, btn.dataset.hotelName);
        pin.setPopupContent(buildStayFoodPopupHtml(city, kind, item));
      });
    }
  });
  pin.openPopup();
  flyToVisibleCenter(lat, lng, 15);
  triggerMapPulse(lat, lng, color);
}

function showAllStayFoodOnMap(city, kind) {
  attractionLayer.clearLayers();
  const isHotel = kind === "hotel";
  const list = isHotel ? city.stayFood?.stay?.hotels || [] : city.stayFood?.food?.spots || [];
  if (list.length === 0) return showToast(`该城市暂未录入单体${isHotel ? "酒店" : "餐厅"}坐标`);
  const activeHotel = isHotel ? getSelectedHotel(city) : null;
  const color = isHotel ? "#1e3a5f" : "#9a3412";
  const pts = [];
  list.forEach((item, idx) => {
    const lat = Number.isFinite(item.lat) ? item.lat : city.lat;
    const lng = Number.isFinite(item.lng) ? item.lng : city.lng;
    pts.push([lat, lng]);
    const isChosen = isHotel && activeHotel?.name === item.name;
    const shortName = item.name.replace(/[（(][^）)]*[）)]/g, "").slice(0, 14);
    const badgeText = isHotel ? (isChosen ? "宿★" : `宿${idx + 1}`) : `食${idx + 1}`;
    const marker = L.marker([lat, lng], {
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="attr-num-pin attr-cascade sf-num-pin sf-${kind} ${isChosen ? "is-chosen-hotel" : ""}" style="--cat-color:${isChosen ? "#1f5c4e" : color};--pin-delay:${idx * 45}ms;"><span class="attr-num-badge">${badgeText}</span><span class="attr-pin-label">${escapeHtml(shortName)}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: isChosen ? 990 : 880 + idx
    }).addTo(attractionLayer);
    marker.bindPopup(buildStayFoodPopupHtml(city, kind, item), { maxWidth: 285 });
    marker.on("popupopen", () => {
      const btn = document.querySelector(".popup-set-hotel-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          setSelectedHotel(btn.dataset.cityId, btn.dataset.hotelName);
          showAllStayFoodOnMap(city, kind);
        });
      }
    });
  });
  const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
  const rightOpen = !document.getElementById("right-drawer").classList.contains("hidden");
  const isMobile = window.innerWidth <= 900;
  map.fitBounds(L.latLngBounds(pts), {
    paddingTopLeft: [!isMobile && leftOpen ? 430 : 60, 90],
    paddingBottomRight: [!isMobile && rightOpen ? 440 : 60, 70],
    maxZoom: 14
  });
  showToast(`已在地图标出 ${city.name} 全部 ${list.length} 处${isHotel ? "精选酒店" : "口碑食肆"}定位`);
}

function renderStayFoodBlocksHtml(city) {
  const sf = city.stayFood;
  if (!sf) return "";
  const stayDays = state.customDays[city.id] || city.daysSuggested || 3;
  const checkin = state.startDate || "2026-10-01";
  const checkout = addDays(checkin, stayDays);
  const links = buildHotelBookingLinks(city, checkin, checkout);

  const stay = sf.stay;
  const food = sf.food;
  const activeHotel = getSelectedHotel(city);

  const districtsHtml = (stay.districts || [])
    .map(
      (d) => `
      <div class="sf-district-item">
        <div class="sf-district-head">
          <strong>${escapeHtml(d.name)}</strong>
          <span class="sf-tag">${escapeHtml(d.tag)}</span>
        </div>
        <div class="sf-item-desc">${escapeHtml(d.why)}</div>
      </div>`
    )
    .join("");

  const hotelsHtml =
    stay.hotels && stay.hotels.length
      ? `
      <div class="sf-subhead-row">
        <span class="sf-subhead">代表性口碑酒店 / 旅宿（共 ${stay.hotels.length} 家）</span>
        <button id="btn-show-all-hotels" class="sf-map-all-btn" title="在地图上标出本城全部精选酒店位置">地图全显酒店</button>
      </div>
      <div class="sf-list">
        ${stay.hotels
          .map((h, idx) => {
            const isChosen = activeHotel?.name === h.name;
            return `
          <div class="sf-row-card ${isChosen ? "is-selected-hotel" : ""}">
            <div class="sf-row-top">
              <span class="sf-tier-badge">${escapeHtml(h.tier)}</span>
              <strong>${escapeHtml(h.name)}</strong>
              <span class="sf-price-pill">${escapeHtml(h.priceHint)}</span>
            </div>
            <div class="sf-item-desc">${escapeHtml(h.area)} · ${escapeHtml(h.note)}</div>
            <div class="sf-card-actions">
              <button class="sf-mini-btn locate-hotel-btn" data-hotel-idx="${idx}" title="在地图定位这家酒店">定位</button>
              <button class="sf-mini-btn ${isChosen ? "is-active" : ""} select-hotel-btn" data-hotel-idx="${idx}" title="设为本城下榻酒店并纳入每日行程动线与预算">${isChosen ? "✓ 已设为下榻" : "设为下榻"}</button>
            </div>
          </div>`;
          })
          .join("")}
      </div>`
      : `<div class="sf-honest-note">该 B 级城市暂未录入单体酒店坐标，建议使用下方实时房价入口按「评分 ≥ 8.5 + 推荐片区」筛选。</div>`;

  const dishesHtml = (food.dishes || [])
    .map(
      (d) => `
      <div class="sf-row-card">
        <div class="sf-row-top">
          <strong>${escapeHtml(d.name)}</strong>
          <span class="sf-price-pill">${escapeHtml(d.price)}</span>
        </div>
        <div class="sf-item-desc">${escapeHtml(d.note)}</div>
      </div>`
    )
    .join("");

  const spotsHtml =
    food.spots && food.spots.length
      ? `
      <div class="sf-subhead-row">
        <span class="sf-subhead">口碑老字号 / 美食市集（共 ${food.spots.length} 处）</span>
        <button id="btn-show-all-spots" class="sf-map-all-btn is-food" title="在地图上标出本城全部口碑餐厅位置">地图全显餐厅</button>
      </div>
      <div class="sf-list">
        ${food.spots
          .map(
            (s, idx) => `
          <div class="sf-row-card is-spot">
            <div class="sf-row-top">
              <span class="sf-spot-badge">${escapeHtml(s.type)}</span>
              <strong>${escapeHtml(s.name)}</strong>
              <span class="sf-price-pill">${escapeHtml(s.price)}</span>
            </div>
            <div class="sf-item-desc">${escapeHtml(s.note)}</div>
            <div class="sf-card-actions">
              <button class="sf-mini-btn locate-spot-btn" data-spot-idx="${idx}" title="在地图定位这家餐厅/市集">定位</button>
            </div>
          </div>`
          )
          .join("")}
      </div>`
      : `<div class="sf-honest-note">本城按${escapeHtml(food.cuisineLabel || "所属地区真实菜系")}整理招牌风味，不编造未经核验的虚构店名。</div>`;

  return `
    <details class="detail-block stay-food-block" open>
      <summary class="sf-summary-head">
        <span>住宿选址与参考酒店</span>
        <span class="sf-source-pill ${stay.isCurated ? "is-curated" : ""}">${stay.isCurated ? `核验实店 · ${stay.hotels.length}家` : "区域物价参考"}</span>
      </summary>
      <div class="sf-body">
        <div class="sf-price-grid">
          <div class="sf-price-cell"><span>经济 / 青旅</span><strong>${escapeHtml(stay.priceTiers.budget)}</strong></div>
          <div class="sf-price-cell"><span>舒适 / 精品</span><strong>${escapeHtml(stay.priceTiers.mid)}</strong></div>
          <div class="sf-price-cell"><span>传奇 / 奢华</span><strong>${escapeHtml(stay.priceTiers.luxury)}</strong></div>
        </div>
        <div class="sf-subhead">推荐居住片区</div>
        <div class="sf-list">${districtsHtml}</div>
        ${stay.avoid ? `<div class="sf-caution-box"><strong>选址避坑：</strong>${escapeHtml(stay.avoid)}</div>` : ""}
        ${hotelsHtml}
        <div class="sf-live-links">
          <span class="sf-live-label">实时查房价（${checkin} 入住 · ${stayDays}晚）：</span>
          <a href="${links.booking}" target="_blank" rel="noopener">Booking ↗</a>
          <a href="${links.googleHotels}" target="_blank" rel="noopener">Google Hotels ↗</a>
          <a href="${links.trip}" target="_blank" rel="noopener">Trip.com ↗</a>
        </div>
      </div>
    </details>

    <details class="detail-block stay-food-block" open>
      <summary class="sf-summary-head">
        <span>地道美食与必吃地图</span>
        <span class="sf-source-pill ${food.isCurated ? "is-curated" : ""}">${food.isCurated ? `核验名店 · ${food.spots.length}处` : "地域菜系参考"}</span>
      </summary>
      <div class="sf-body">
        <div class="sf-food-budget">${escapeHtml(food.budgetText)}</div>
        <div class="sf-subhead">必吃招牌风味</div>
        <div class="sf-list">${dishesHtml}</div>
        ${spotsHtml}
        ${food.tip ? `<div class="sf-tip-box"><strong>本地用餐贴士：</strong>${escapeHtml(food.tip)}</div>` : ""}
      </div>
    </details>
  `;
}

function buildAttractionPopupHtml(city, attr) {
  const cat = getAttractionCategory(attr);
  const honors = getAttractionHonorBadges(city, attr);
  const p = attr.practical || getFallbackPractical(city, attr);
  const honorHtml = honors.length
    ? `<div class="popup-honor-line">${escapeHtml(honors[0].badge)}</div>`
    : "";
  const topHighlights = (attr.guide?.highlights || [])
    .slice(0, 2)
    .map((h) => `<div class="popup-highlight-item">· ${escapeHtml(h)}</div>`)
    .join("");
  return `<div class="meridian-attr-popup" style="--cat-color:${cat.color};">
    <div class="popup-cat-row">
      <span class="popup-cat-tag">${cat.svg}<span>${cat.label}</span></span>
      <span class="popup-score">${Number(attr.score).toFixed(1)}</span>
    </div>
    <strong class="popup-title">${escapeHtml(attr.name)}</strong>
    ${honorHtml}
    <div class="popup-prac-bar">
      <span>时长 ${escapeHtml(p.durationText)}</span> · <span>门票 ${escapeHtml(p.ticketText)}</span>${
        p.closedText ? ` · <span style="color:#9f1239;font-weight:600;">${escapeHtml(p.closedText)}</span>` : ""
      }
    </div>
    <div class="popup-desc">${escapeHtml(attr.desc)}</div>
    ${
      topHighlights
        ? `<div class="popup-highlights"><strong class="popup-highlights-head">重点看点</strong>${topHighlights}</div>`
        : ""
    }
  </div>`;
}

function focusAttractionOnMap(city, attr) {
  attractionLayer.clearLayers();
  const lat = attr.lat ?? city.lat;
  const lng = attr.lng ?? city.lng;
  const cat = getAttractionCategory(attr);
  const pin = L.marker([lat, lng], {
    icon: L.divIcon({
      className: "meridian-attr-icon",
      html: `<div class="attraction-pin cat-${cat.key}" style="--cat-color:${cat.color};">${cat.svg}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    }),
    zIndexOffset: 900
  }).addTo(attractionLayer);
  pin.bindPopup(buildAttractionPopupHtml(city, attr), { maxWidth: 285, autoPan: false }).openPopup();
  flyToVisibleCenter(lat, lng, 14);
  triggerMapPulse(lat, lng, cat.color);
}

/**
 * 一键在地图上同时展开某座城市的全部景点编号标点，按景点分类色彩区分，自动适配最佳视野
 */
function showAllCityAttractionsOnMap(city, attrs) {
  attractionLayer.clearLayers();
  if (!attrs || attrs.length === 0) return;
  const pts = [];
  attrs.forEach((attr, idx) => {
    const lat = attr.lat ?? city.lat;
    const lng = attr.lng ?? city.lng;
    pts.push([lat, lng]);
    const cat = getAttractionCategory(attr);
    const hasHonor = getAttractionHonorBadges(city, attr).some((h) => h.kind === "wonder" || h.kind === "rank" || h.kind === "unesco");
    const shortName = attr.name.replace(/[（(][^）)]*[）)]/g, "").slice(0, 12);
    const marker = L.marker([lat, lng], {
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="attr-num-pin attr-cascade cat-${cat.key} ${hasHonor ? "has-honor" : ""}" style="--cat-color:${cat.color};--pin-delay:${Math.min(idx, 20) * 28}ms;"><span class="attr-num-badge">${idx + 1}</span><span class="attr-pin-label">${escapeHtml(shortName)}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: 850 + idx
    }).addTo(attractionLayer);
    marker.bindPopup(buildAttractionPopupHtml(city, attr), { maxWidth: 285 });
  });

  const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
  const rightOpen = !document.getElementById("right-drawer").classList.contains("hidden");
  const isMobile = window.innerWidth <= 900;
  map.fitBounds(L.latLngBounds(pts), {
    paddingTopLeft: [!isMobile && leftOpen ? 430 : 60, 90],
    paddingBottomRight: [!isMobile && rightOpen ? 440 : 60, 70],
    maxZoom: 13
  });
  showToast(`已在地图同时标出 ${city.name} 全部 ${attrs.length} 处独立景点坐标`);
}

// ==================== 航线电影漫游模式 ====================
function stopFlythrough() {
  flythroughActive = false;
  clearTimeout(flythroughTimer);
  if (flythroughAnimId) cancelAnimationFrame(flythroughAnimId);
  flythroughAnimId = null;
  fxLayer.clearLayers();
  document.getElementById("flythrough-banner").classList.add("hidden");
}

function animateGliderAlongArc(fromCity, toCity, durationMs = 1500) {
  const pts = generateArcPoints(fromCity, toCity, 48);
  if (pts.length < 2) return;
  const glider = L.marker(pts[0], {
    interactive: false,
    zIndexOffset: 1050,
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="flythrough-glider"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z"/></svg></div>`,
      iconSize: [0, 0]
    })
  }).addTo(fxLayer);
  const start = performance.now();
  const tick = (now) => {
    if (!flythroughActive) {
      try { fxLayer.removeLayer(glider); } catch {}
      return;
    }
    const t = Math.min(1, (now - start) / durationMs);
    const fIdx = t * (pts.length - 1);
    const idx = Math.floor(fIdx);
    const next = Math.min(pts.length - 1, idx + 1);
    const frac = fIdx - idx;
    const lat = pts[idx][0] + (pts[next][0] - pts[idx][0]) * frac;
    const lng = pts[idx][1] + (pts[next][1] - pts[idx][1]) * frac;
    glider.setLatLng([lat, lng]);
    if (t < 1) {
      flythroughAnimId = requestAnimationFrame(tick);
    } else {
      try { fxLayer.removeLayer(glider); } catch {}
    }
  };
  flythroughAnimId = requestAnimationFrame(tick);
}

function startFlythrough() {
  if (!state.lastPlan || state.lastPlan.fullSequence.length < 2) {
    return showToast("请先选择至少 1 个目的地再开启漫游");
  }
  stopFlythrough();
  flythroughActive = true;

  // 进入沉浸视角欣赏航线
  document.getElementById("left-drawer").classList.add("collapsed");
  document.body.classList.add("left-collapsed");
  document.getElementById("right-drawer").classList.add("hidden");
  document.body.classList.remove("right-open");

  const seq = state.lastPlan.fullSequence;
  const banner = document.getElementById("flythrough-banner");
  const textEl = document.getElementById("flythrough-text");
  banner.classList.remove("hidden");

  let i = 0;
  const step = () => {
    if (!flythroughActive || i >= seq.length) {
      stopFlythrough();
      renderRouteArcs(true);
      showToast("航线漫游回放完成！");
      return;
    }
    const c = seq[i];
    const prev = i > 0 ? seq[i - 1] : null;
    const seg = i > 0 ? state.lastPlan.segments[i - 1] : null;
    const stepTag = i === 0 ? "出发起点" : i === seq.length - 1 && state.tripType === "round" ? "返程闭环" : `第 ${i} 站`;
    textEl.innerHTML = `
      <strong>${stepTag} · ${escapeHtml(c.name)} (${escapeHtml(c.country)})</strong>
      <div>${seg ? `上段距离 ${seg.distKm.toLocaleString()} km · 推荐 ${escapeHtml(seg.recommended.name)} · ` : ""}${escapeHtml(c.summary)}</div>
    `;
    if (prev) animateGliderAlongArc(prev, c, 1550);
    map.flyTo([c.lat, c.lng], 6, { duration: 1.6 });
    setTimeout(() => {
      if (flythroughActive) triggerMapPulse(c.lat, c.lng, getCityTier(c).color);
    }, 1350);
    i++;
    flythroughTimer = setTimeout(step, 3400);
  };
  step();
}

// ==================== 智能时空行程规划引擎（交通聚类 × 参观时长 × 最佳时段） ====================
function haversineKmLocal(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(Math.min(1, a)));
}

function fmtClockMin(totalMin) {
  const clamped = Math.max(0, Math.min(23 * 60 + 55, Math.round(totalMin / 5) * 5));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function fmtDurationHours(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}分钟`;
  return m === 0 ? `${h}小时` : `${h}h${m}m`;
}

const WEEKDAY_CN = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function getWeekdayOfDate(dateStr) {
  try {
    return new Date(`${dateStr}T12:00:00`).getDay();
  } catch {
    return 3;
  }
}

function getFallbackPractical(city, attr) {
  const lat = Number.isFinite(attr.lat) ? attr.lat : city.lat;
  const lng = Number.isFinite(attr.lng) ? attr.lng : city.lng;
  const distFromCenterKm = Number(haversineKmLocal(city.lat, city.lng, lat, lng).toFixed(1));
  return {
    durationMin: 90,
    durationText: "约 1.5 小时",
    ticketText: "参考以现场为准",
    ticketCny: 0,
    isFree: true,
    isOfficialPrice: false,
    closedWeekdays: [],
    closedText: "",
    bookingTip: "",
    fatigue: distFromCenterKm >= 14 ? "heavy" : "light",
    bestSlot: "afternoon",
    slotReason: "自定义收藏地标",
    isExcursion: distFromCenterKm >= 14,
    distFromCenterKm
  };
}

function profileAttraction(attr, city) {
  const lat = Number.isFinite(attr.lat) ? attr.lat : city.lat;
  const lng = Number.isFinite(attr.lng) ? attr.lng : city.lng;
  const p = attr.practical || getFallbackPractical(city, attr);
  return {
    ...attr,
    lat,
    lng,
    ...p,
    closesEarly: p.bestSlot === "morning" || p.bestSlot === "midday" || (p.closedWeekdays && p.closedWeekdays.length > 0),
    isHeavy: p.fatigue === "heavy" || p.durationMin >= 165 || p.isExcursion
  };
}

/**
 * 在用户未固定天数时，根据该城市核心高分景点的真实时长、远郊专线数与重磅大馆数，推算从容玩透的合理完整天数
 */
function computeRecommendedFullDays(city, paceMode = "standard") {
  const attrs = (city.attractions || []).map((a) => profileAttraction(a, city));
  // 仅统计真正值得专程安排的核心高分景点（>= 8.8分，且特大都市封顶取前15处精华，不要求全刷冷门点）
  const core = attrs.filter((a) => a.score >= 8.8).slice(0, 15);
  const pool = core.length >= 4 ? core : attrs.slice(0, Math.min(8, attrs.length));

  const excGroups = [];
  const urbanHeavies = [];
  let normalMin = 0;

  pool.forEach((a) => {
    if (a.isExcursion) {
      const grp = excGroups.find((g) => haversineKmLocal(g[0].lat, g[0].lng, a.lat, a.lng) <= 6);
      if (grp) grp.push(a);
      else excGroups.push([a]);
    } else if (a.isHeavy) {
      urbanHeavies.push(a);
    } else {
      normalMin += a.durationMin;
    }
  });

  // 每个重磅日（大馆）仍可搭配约 150 分钟轻松周边景点
  const companionCapacity = urbanHeavies.length * (paceMode === "relaxed" ? 90 : paceMode === "intense" ? 180 : 140);
  const remainNormalMin = Math.max(0, normalMin - companionCapacity);
  const normalDayCap = paceMode === "relaxed" ? 280 : paceMode === "intense" ? 460 : 370;
  const neededDays = excGroups.length + urbanHeavies.length + Math.ceil(remainNormalMin / normalDayCap);
  return Math.max(1, Math.min(7, Math.max(neededDays, city.daysSuggested ? Math.min(city.daysSuggested, neededDays + 1) : 2)));
}

/**
 * 生成真实起终点实时公交/步行/打车导航链接（国内城市走高德 WGS84 自动纠偏直链，海外/港澳台走 Google Maps Transit）
 */
function buildLiveTransitNavUrl(fromPt, toPt, city, travelMode = "transit") {
  const isCn = Boolean(city?.transit?.capabilities?.isChinaMainland);
  const fLat = Number(fromPt.lat).toFixed(5);
  const fLng = Number(fromPt.lng).toFixed(5);
  const tLat = Number(toPt.lat).toFixed(5);
  const tLng = Number(toPt.lng).toFixed(5);
  if (isCn) {
    const m = travelMode === "walking" ? "walk" : travelMode === "driving" ? "car" : "bus";
    return `https://uri.amap.com/navigation?from=${fLng},${fLat},${encodeURIComponent(fromPt.name || "起点")}&to=${tLng},${tLat},${encodeURIComponent(toPt.name || "终点")}&mode=${m}&coordinate=wgs84&callnative=0`;
  }
  return `https://www.google.com/maps/dir/?api=1&origin=${fLat},${fLng}&destination=${tLat},${tLng}&travelmode=${travelMode}`;
}

/**
 * 估算同城/机场-市内两点之间的最优公共交通方案、耗时、参考票价、备选对比与实时导航链接
 * 严格基于该城市真实轨交/公交/水运/步行能力（绝不对无地铁城市虚构地铁）
 */
function estimateUrbanTransit(fromPt, toPt, city) {
  const straightKm = haversineKmLocal(fromPt.lat, fromPt.lng, toPt.lat, toPt.lng);
  const roadKm = Number((straightKm * 1.26).toFixed(1));
  const tr = city?.transit || null;
  const cap = tr?.capabilities || {
    hasMetro: (city?.scores?.transit ?? 8.0) >= 8.7,
    hasTram: false,
    hasFerry: false,
    isWalkCore: false,
    isIslandOrScenicBus: false,
    rapidLabel: (city?.scores?.transit ?? 8.0) >= 8.7 ? "地铁/轻轨" : "公交/网约车",
    singleFareText: "",
    isChinaMainland: /中国/.test(city?.country || "") && !/香港|澳门|台湾/.test(`${city?.country || ""} ${city?.name || ""}`),
    taxiBaseCny: 16,
    taxiPerKmCny: 4.5
  };
  const isAirportLeg = Boolean(fromPt?.isAirport || toPt?.isAirport);
  const taxiEstCny = Math.max(cap.taxiBaseCny, Math.round(cap.taxiBaseCny + roadKm * cap.taxiPerKmCny));
  const taxiMin = Math.max(5, Math.round(5 + roadKm * (roadKm > 15 ? 1.35 : 2.35)));
  const walkMin = Math.max(3, Math.round((roadKm / 4.3) * 60));
  const navLabel = cap.isChinaMainland ? "高德公交导航 ↗" : "Google 公交导航 ↗";
  const singleFare = cap.singleFareText || (cap.isChinaMainland ? "¥2–6" : "参考当地单程票");

  // 场景 0：机场 ↔ 酒店/景点 接驳专线推荐
  if (isAirportLeg) {
    const airText = tr?.airport || "";
    const hasAirportRail = /(地铁|快线|快轨|高铁|城际|RER|Express|火车|轻轨|MRT|BTS|S-Bahn|U-Bahn|机场线|铁路)/.test(airText) && !/尚无地铁|无轨道交通|无直达轨道|均无轨道/.test(airText);
    const hasAirportBus = /(大巴|巴士|公交|Bus|Shuttle|专线|Alibus|KTEL|Airlink|Flygbussarna)/.test(airText) && !/无直达轨道与机场巴士/.test(airText);
    const railMin = Math.max(14, Math.round(14 + roadKm * 1.25));
    const busMin = Math.max(18, Math.round(18 + roadKm * 1.65));
    const alternatives = [];
    let mode = "机场打车/预约接驳";
    let minutes = taxiMin;
    let fareText = `参考约 ¥${taxiEstCny}`;
    let navMode = "driving";

    if (hasAirportRail) {
      mode = "机场轨交/快线";
      minutes = railMin;
      fareText = singleFare;
      navMode = "transit";
      if (hasAirportBus) alternatives.push({ mode: "机场大巴", minutes: busMin, fareText: "经济直达", note: "大件行李免换乘" });
      alternatives.push({ mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "2–4人拼车或红眼航班更省心" });
    } else if (hasAirportBus) {
      mode = "机场专线大巴";
      minutes = busMin;
      fareText = singleFare;
      navMode = "transit";
      alternatives.push({ mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "门到门直达酒店，携大箱更省力" });
    } else {
      alternatives.push({ mode: "公交/接驳拼车", minutes: busMin, fareText: "需核对时刻", note: "班次较少，建议提前预约酒店接送" });
    }

    return {
      mode,
      minutes,
      km: roadKm,
      fareText,
      reason: airText || `机场距目标点约 ${roadKm} km，优先选用机场快线或正规网约车进出城。`,
      alternatives,
      navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, navMode),
      navLabel,
      isAirportLeg: true
    };
  }

  // 场景 1：威尼斯水城专属（步行穿桥 vs 水上巴士 Vaporetto）
  if (city?.id === "venice") {
    if (roadKm <= 1.35) {
      return {
        mode: "水城步行穿桥",
        minutes: walkMin,
        km: roadKm,
        fareText: "免费",
        reason: "本岛距离近且无机动车辆，步行穿巷跨桥往往比等水上巴士更快。",
        alternatives: [{ mode: "水上巴士 Vaporetto", minutes: Math.round(12 + roadKm * 5), fareText: "€9.50 / 通票免费", note: "大运河沿线可省脚力" }],
        navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "walking"),
        navLabel: "Google 步行导航 ↗",
        isAirportLeg: false
      };
    }
    const vapMin = Math.round(10 + roadKm * 4.5);
    return {
      mode: "水上巴士 Vaporetto",
      minutes: vapMin,
      km: roadKm,
      fareText: "€9.50 / 24h通票",
      reason: "跨岛或沿大运河长距移动首选 ACTV 水上巴士（1/2号线），持 24h/48h 通票最划算。",
      alternatives: roadKm <= 3.5 ? [{ mode: "步行穿巷", minutes: walkMin, fareText: "免费", note: "沿途小桥台阶较多" }] : [],
      navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "transit"),
      navLabel,
      isAirportLeg: false
    };
  }

  // 场景 2：短距离（<= 1.15 km）优先步行
  if (roadKm <= 1.15) {
    const alternatives =
      roadKm >= 0.65
        ? [{ mode: cap.hasMetro || cap.hasTram ? cap.rapidLabel : "公交/网约车", minutes: Math.max(5, Math.round(5 + roadKm * 2.5)), fareText: cap.hasMetro ? singleFare : `打车约 ¥${taxiEstCny}`, note: "雨天或携行李备选" }]
        : [];
    return {
      mode: "步行",
      minutes: walkMin,
      km: roadKm,
      fareText: "免费",
      reason: `路程约 ${roadKm} km，步行 ${walkMin} 分钟直达，比进出站候车更省时省力。`,
      alternatives,
      navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "walking"),
      navLabel: cap.isChinaMainland ? "高德步行导航 ↗" : "Google 步行导航 ↗",
      isAirportLeg: false
    };
  }

  // 场景 3：中短距（1.15 – 5.5 km）
  if (roadKm <= 5.5) {
    if (cap.hasMetro) {
      const mMin = Math.round(7 + roadKm * 2.5);
      const alts = [{ mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "2–4人分摊或避步行换乘" }];
      if (roadKm <= 2.3) alts.push({ mode: "城市漫步", minutes: walkMin, fareText: "免费", note: "适合顺路逛老城街景" });
      return {
        mode: cap.rapidLabel,
        minutes: mMin,
        km: roadKm,
        fareText: singleFare,
        reason: `优先乘${cap.rapidLabel}避开地面拥堵，约 ${mMin} 分钟直达目标片区。`,
        alternatives: alts,
        navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "transit"),
        navLabel,
        isAirportLeg: false
      };
    }
    if (cap.hasTram || cap.hasFerry) {
      const tMin = Math.round(8 + roadKm * 3.0);
      return {
        mode: cap.rapidLabel,
        minutes: tMin,
        km: roadKm,
        fareText: singleFare,
        reason: `本城无地铁，${cap.rapidLabel}覆盖核心街区，票价友好且沿途可观光。`,
        alternatives: [{ mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "点对点免候车" }],
        navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "transit"),
        navLabel,
        isAirportLeg: false
      };
    }
    const busMin = Math.round(10 + roadKm * 3.3);
    const preferTaxi = taxiEstCny <= 28 || (city?.scores?.transit ?? 8.0) < 7.8;
    return {
      mode: preferTaxi ? "打车/网约车" : "公交/小巴",
      minutes: preferTaxi ? taxiMin : busMin,
      km: roadKm,
      fareText: preferTaxi ? `约 ¥${taxiEstCny}` : singleFare,
      reason: preferTaxi
        ? `本城无地铁且短途打车性价比较高，点对点约 ${taxiMin} 分钟直达最省折腾。`
        : `本城无地铁，乘常规公交/小巴约 ${busMin} 分钟可达，人多也可直接网约车。`,
      alternatives: [
        preferTaxi
          ? { mode: "公交/小巴", minutes: busMin, fareText: singleFare, note: "预算优先选公交" }
          : { mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "省去候车与绕行" }
      ],
      navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, preferTaxi ? "driving" : "transit"),
      navLabel,
      isAirportLeg: false
    };
  }

  // 场景 4：跨区中长距（5.5 – 22 km）
  if (roadKm <= 22) {
    if (cap.hasMetro) {
      const mMin = Math.round(10 + roadKm * 1.9);
      return {
        mode: cap.rapidLabel,
        minutes: mMin,
        km: roadKm,
        fareText: singleFare,
        reason: `跨区距离 ${roadKm} km，首选${cap.rapidLabel}准点不堵车，性价比远胜打车。`,
        alternatives: [{ mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "行李多或同行3–4人划算" }],
        navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "transit"),
        navLabel,
        isAirportLeg: false
      };
    }
    const busMin = Math.round(14 + roadKm * 2.2);
    return {
      mode: "公交专线/网约车",
      minutes: busMin,
      km: roadKm,
      fareText: `${singleFare} / 打车约 ¥${taxiEstCny}`,
      reason: `跨区 ${roadKm} km 且无地铁，预算优先查实时公交专线，赶时间或多人直接打车。`,
      alternatives: [{ mode: "打车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "点对点省约 15–25 分钟" }],
      navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "transit"),
      navLabel,
      isAirportLeg: false
    };
  }

  // 场景 5：远郊专线（> 22 km）
  const railMin = Math.round(18 + roadKm * 1.15);
  return {
    mode: "城郊列车/专线巴士",
    minutes: railMin,
    km: roadKm,
    fareText: singleFare,
    reason: `远郊跨城约 ${roadKm} km，优先查城郊火车或官方旅游专线大巴，避免长途打车溢价。`,
    alternatives: [{ mode: "包车/网约车", minutes: taxiMin, fareText: `约 ¥${taxiEstCny}`, note: "3–4人拼车更灵活" }],
    navUrl: buildLiveTransitNavUrl(fromPt, toPt, city, "transit"),
    navLabel,
    isAirportLeg: false
  };
}

/**
 * 汇总某城市所有可用于「点对点查路」的真实节点（机场 + 下榻/核验酒店 + 全部景点 + 核验餐厅）
 */
function getCityP2PPoints(city) {
  const pts = [];
  const air = city?.transit?.airportPoint;
  if (air && Number.isFinite(air.lat) && Number.isFinite(air.lng)) {
    pts.push({
      key: "airport::0",
      group: "机场门户",
      kind: "airport",
      isAirport: true,
      name: `${air.name} (${air.iata})`,
      shortName: `${air.iata} 机场`,
      lat: air.lat,
      lng: air.lng,
      meta: air
    });
  }
  const activeHotel = getSelectedHotel(city);
  (city?.stayFood?.stay?.hotels || []).forEach((h, i) => {
    if (!Number.isFinite(h.lat) || !Number.isFinite(h.lng)) return;
    const isChosen = activeHotel?.name === h.name;
    pts.push({
      key: `hotel::${i}`,
      group: "核验酒店",
      kind: "hotel",
      isChosenHotel: isChosen,
      name: isChosen ? `${h.name} [当前下榻]` : h.name,
      shortName: h.name,
      lat: h.lat,
      lng: h.lng,
      meta: h
    });
  });
  const attrs = [...(city?.attractions || []), ...(state.customAttractions[city.id] || [])];
  attrs.forEach((a, i) => {
    if (!Number.isFinite(a.lat) || !Number.isFinite(a.lng)) return;
    pts.push({
      key: `attr::${i}`,
      group: "核心景点",
      kind: "attr",
      name: a.name,
      shortName: a.name,
      lat: a.lat,
      lng: a.lng,
      meta: a
    });
  });
  (city?.stayFood?.food?.spots || []).forEach((s, i) => {
    if (!Number.isFinite(s.lat) || !Number.isFinite(s.lng)) return;
    pts.push({
      key: `spot::${i}`,
      group: "地道食肆",
      kind: "food",
      name: s.name,
      shortName: s.name,
      lat: s.lat,
      lng: s.lng,
      meta: s
    });
  });
  return pts;
}

function focusAirportOnMap(city) {
  const air = city?.transit?.airportPoint;
  if (!air) return showToast("该城暂无独立机场坐标，请查看交通指南中的邻近枢纽说明");
  attractionLayer.clearLayers();
  emitMapSonar(air.lat, air.lng, "#0f4c81");
  const marker = L.marker([air.lat, air.lng], {
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="attr-num-pin sf-num-pin sf-airport" style="--cat-color:#0f4c81;"><span class="attr-num-badge">航</span><span class="attr-pin-label">${escapeHtml(air.iata)} · ${escapeHtml(air.name.slice(0, 12))}</span></div>`,
      iconSize: [0, 0]
    }),
    zIndexOffset: 1050
  }).addTo(attractionLayer);
  marker
    .bindPopup(
      `<div class="meridian-attr-popup" style="--cat-color:#0f4c81;">
        <div class="popup-cat-row">
          <span class="popup-cat-tag">${SVG_ICONS.plane}<span>服务机场 · ${escapeHtml(air.iata)}</span></span>
          <span class="popup-score" style="font-size:11px;">距市心 ${air.distKm} km</span>
        </div>
        <strong class="popup-title">${escapeHtml(air.name)}</strong>
        <div class="popup-desc">${escapeHtml(city.transit?.airport || "")}</div>
      </div>`,
      { maxWidth: 295 }
    )
    .openPopup();
  flyToVisibleCenter(air.lat, air.lng, 12);
}

function drawP2PRouteOnMap(city, fromPt, toPt, rec) {
  dayRouteLayer.clearLayers();
  attractionLayer.clearLayers();
  selectedFlightLayer.clearLayers();
  if (map.hasLayer(routeLayer)) map.removeLayer(routeLayer);

  const badgeOf = (pt, fallback) => (pt.kind === "airport" ? "航" : pt.kind === "hotel" ? "宿" : pt.kind === "food" ? "食" : fallback);
  const colorOf = (pt, fallback) => (pt.kind === "airport" ? "#0f4c81" : pt.kind === "hotel" ? "#1f5c4e" : pt.kind === "food" ? "#9a3412" : fallback);

  const pts = [
    [fromPt.lat, fromPt.lng],
    [toPt.lat, toPt.lng]
  ];
  L.polyline(pts, { color: "#d4a64a", weight: 7, opacity: 0.3, interactive: false }).addTo(dayRouteLayer);
  L.polyline(pts, { color: "#0f4c81", weight: 3, opacity: 0.92, dashArray: "7 6", className: "route-arc-flow", interactive: false }).addTo(dayRouteLayer);

  const fCol = colorOf(fromPt, "#1e3a5f");
  const tCol = colorOf(toPt, "#8b2635");
  L.marker([fromPt.lat, fromPt.lng], {
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="attr-num-pin sf-num-pin" style="--cat-color:${fCol};"><span class="attr-num-badge">${badgeOf(fromPt, "起")}</span><span class="attr-pin-label">${escapeHtml(fromPt.shortName.slice(0, 14))}</span></div>`,
      iconSize: [0, 0]
    }),
    zIndexOffset: 1030
  })
    .addTo(dayRouteLayer)
    .bindPopup(`<strong>起点 · ${escapeHtml(fromPt.shortName)}</strong>`);

  L.marker([toPt.lat, toPt.lng], {
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="attr-num-pin sf-num-pin" style="--cat-color:${tCol};"><span class="attr-num-badge">${badgeOf(toPt, "终")}</span><span class="attr-pin-label">${escapeHtml(toPt.shortName.slice(0, 14))}</span></div>`,
      iconSize: [0, 0]
    }),
    zIndexOffset: 1040
  })
    .addTo(dayRouteLayer)
    .bindPopup(`<strong>终点 · ${escapeHtml(toPt.shortName)}</strong><div style="margin-top:4px;font-size:12px;">推荐：${escapeHtml(rec.mode)} · 约 ${rec.minutes} 分钟（${rec.km} km）</div>`);

  L.marker([(fromPt.lat + toPt.lat) / 2, (fromPt.lng + toPt.lng) / 2], {
    interactive: false,
    zIndexOffset: 1020,
    icon: L.divIcon({
      className: "meridian-div-icon",
      html: `<div class="day-transit-badge is-p2p-badge">${escapeHtml(rec.mode)} · ${rec.minutes}分 · ${rec.km}km</div>`,
      iconSize: [0, 0]
    })
  }).addTo(dayRouteLayer);

  emitMapSonar(toPt.lat, toPt.lng, tCol);
  const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
  const rightOpen = !document.getElementById("right-drawer").classList.contains("hidden");
  map.fitBounds(L.latLngBounds(pts), {
    paddingTopLeft: [leftOpen ? 440 : 70, 95],
    paddingBottomRight: [rightOpen ? 440 : 70, 80],
    maxZoom: 15
  });
}

function renderTransitModuleHtml(city) {
  const tr = city.transit;
  if (!tr) return "";
  const pts = getCityP2PPoints(city);
  const groups = ["机场门户", "核验酒店", "核心景点", "地道食肆"];
  const buildOptions = (selectedKey) =>
    groups
      .map((g) => {
        const sub = pts.filter((p) => p.group === g);
        if (!sub.length) return "";
        return `<optgroup label="${g}">${sub
          .map((p) => `<option value="${escapeHtml(p.key)}" ${p.key === selectedKey ? "selected" : ""}>${escapeHtml(p.name)}</option>`)
          .join("")}</optgroup>`;
      })
      .join("");

  const defaultFrom = pts.find((p) => p.kind === "airport")?.key || pts.find((p) => p.isChosenHotel)?.key || pts[0]?.key || "";
  const defaultTo =
    (pts.find((p) => p.kind === "airport")
      ? pts.find((p) => p.isChosenHotel)?.key || pts.find((p) => p.kind === "attr")?.key
      : pts.find((p) => p.kind === "attr" && p.key !== defaultFrom)?.key) || pts[1]?.key || defaultFrom;

  const air = tr.airportPoint;
  const airportCardHtml = air
    ? `
      <div class="tr-airport-card">
        <div class="tr-airport-head">
          <div class="tr-airport-title">
            ${SVG_ICONS.plane}
            <strong>${escapeHtml(air.name)}</strong>
            <span class="tr-iata-pill">${escapeHtml(air.iata)}</span>
            <span class="tr-dist-pill">距市心 ${air.distKm} km</span>
          </div>
          <button id="btn-locate-airport" class="sf-mini-btn is-accent" title="在地图定位服务机场">定位机场</button>
        </div>
        <div class="tr-airport-text">${escapeHtml(tr.airport)}</div>
      </div>`
    : `<div class="tr-airport-card"><div class="tr-airport-text"><strong>机场/枢纽进城：</strong>${escapeHtml(tr.airport)}</div></div>`;

  return `
    <details class="detail-block stay-food-block transit-block" open>
      <summary class="sf-summary-head">
        <span style="display:inline-flex;align-items:center;gap:6px;">${SVG_ICONS.transit}<span>机场接驳与点对点公共交通</span></span>
        <span class="sf-source-pill ${tr.isCurated ? "is-curated" : ""}">${escapeHtml(tr.modeTag)}</span>
      </summary>
      <div class="sf-body">
        <div class="tr-meta-bar">
          <span><strong>参考票价：</strong>${escapeHtml(tr.fareHint)}</span>
        </div>
        ${airportCardHtml}

        ${
          pts.length >= 2
            ? `
          <div class="p2p-box">
            <div class="p2p-box-title">点对点怎么去最好（支持机场 / 酒店 / 景点 / 餐厅互查）</div>
            <div class="p2p-selectors">
              <div class="p2p-field">
                <span class="p2p-dot is-from">起</span>
                <select id="p2p-from" class="p2p-select" aria-label="起点">${buildOptions(defaultFrom)}</select>
              </div>
              <button id="p2p-swap-btn" class="p2p-swap-btn" title="互换起点与终点">⇅</button>
              <div class="p2p-field">
                <span class="p2p-dot is-to">终</span>
                <select id="p2p-to" class="p2p-select" aria-label="终点">${buildOptions(defaultTo)}</select>
              </div>
            </div>
            <div id="p2p-result" class="p2p-result"></div>
          </div>`
            : ""
        }

        <div class="tr-info-grid">
          <div class="tr-info-row"><strong>市内路网：</strong>${escapeHtml(tr.network)}</div>
          <div class="tr-info-row"><strong>乘车卡/支付：</strong>${escapeHtml(tr.pass)}</div>
          <div class="tr-info-row"><strong>实用 App：</strong>${escapeHtml(tr.apps)}</div>
        </div>
        ${tr.tip ? `<div class="sf-tip-box"><strong>出行避坑：</strong>${escapeHtml(tr.tip)}</div>` : ""}
      </div>
    </details>
  `;
}

function bindTransitModuleEvents(city) {
  document.getElementById("btn-locate-airport")?.addEventListener("click", (e) => {
    e.stopPropagation();
    focusAirportOnMap(city);
  });

  const fromEl = document.getElementById("p2p-from");
  const toEl = document.getElementById("p2p-to");
  const resEl = document.getElementById("p2p-result");
  if (!fromEl || !toEl || !resEl) return;

  const pts = getCityP2PPoints(city);
  const ptByKey = new Map(pts.map((p) => [p.key, p]));

  const updateP2P = () => {
    const f = ptByKey.get(fromEl.value);
    const t = ptByKey.get(toEl.value);
    if (!f || !t) return;
    if (f.key === t.key) {
      resEl.innerHTML = `<div class="muted-text" style="font-size:12px;">起点与终点相同，请选择两个不同地点。</div>`;
      return;
    }
    const rec = estimateUrbanTransit(f, t, city);
    const altsHtml = (rec.alternatives || [])
      .map(
        (a) =>
          `<div class="p2p-alt-item"><span>备选 · <strong>${escapeHtml(a.mode)}</strong> 约 ${a.minutes} 分钟 · ${escapeHtml(a.fareText)}</span><small>${escapeHtml(a.note)}</small></div>`
      )
      .join("");

    resEl.innerHTML = `
      <div class="p2p-primary-card">
        <div class="p2p-primary-top">
          <span class="p2p-rec-badge">首选推荐</span>
          <strong class="p2p-mode-title">${escapeHtml(rec.mode)}</strong>
          <span class="p2p-stat-pill">约 ${rec.minutes} 分钟 · ${rec.km} km</span>
          <span class="p2p-fare-pill">${escapeHtml(rec.fareText)}</span>
        </div>
        <div class="p2p-reason">${escapeHtml(rec.reason)}</div>
        ${altsHtml ? `<div class="p2p-alts">${altsHtml}</div>` : ""}
        <div class="p2p-actions">
          <button id="btn-p2p-draw" class="sf-mini-btn is-accent">地图画路线</button>
          <a class="sf-mini-btn p2p-nav-link" href="${rec.navUrl}" target="_blank" rel="noopener">${escapeHtml(rec.navLabel)}</a>
        </div>
      </div>
    `;

    document.getElementById("btn-p2p-draw")?.addEventListener("click", () => {
      drawP2PRouteOnMap(city, f, t, rec);
    });
  };

  fromEl.addEventListener("change", updateP2P);
  toEl.addEventListener("change", updateP2P);
  document.getElementById("p2p-swap-btn")?.addEventListener("click", () => {
    const tmp = fromEl.value;
    fromEl.value = toEl.value;
    toEl.value = tmp;
    updateP2P();
  });

  updateP2P();
}

function orderClusterNearest(items, startPt) {
  if (items.length <= 1) return items.slice();
  const rem = items.slice();
  const out = [];
  let cur = startPt;
  while (rem.length > 0) {
    let bestI = 0;
    let bestD = Infinity;
    for (let i = 0; i < rem.length; i++) {
      const d = haversineKmLocal(cur.lat, cur.lng, rem[i].lat, rem[i].lng);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    const chosen = rem.splice(bestI, 1)[0];
    out.push(chosen);
    cur = chosen;
  }
  return out;
}

/**
 * 强约束智能时空排程引擎：
 * 1. 硬约束：每天最多 1 处重磅大馆/远郊专线（卢浮宫与凡尔赛宫绝不可能同天）
 * 2. 硬约束：远郊专线（>=14km）独立成日，绝不混入市区博物馆
 * 3. 硬约束：按真实日历星期自动避开闭馆日（周一避凡尔赛/奥赛/故宫，周二避卢浮宫，周日避梵蒂冈）
 * 4. 硬约束：按停留天数与真实体力时长预算精选必去景点，不硬塞全城，未排入的归入备选延展池
 */
function buildCityDaySchedule(city, stayDays, arrivalSeg, paceMode, cityStartDateStr) {
  const rawAttrs = [...city.attractions, ...(state.customAttractions[city.id] || [])];
  const profiled = rawAttrs.map((a) => profileAttraction(a, city));
  const recommendedFullDays = computeRecommendedFullDays(city, paceMode);

  const paceCfg =
    paceMode === "intense"
      ? { maxStops: 5, dayStartMin: 8 * 60 + 30, maxVisitMin: 500 }
      : paceMode === "relaxed"
      ? { maxStops: 3, dayStartMin: 9 * 60 + 30, maxVisitMin: 310 }
      : { maxStops: 4, dayStartMin: 9 * 60, maxVisitMin: 410 };

  // 预先推算每一天的真实日期、星期几、抵达日起始时刻与可用时长预算
  let day0StartMin = paceCfg.dayStartMin;
  let day0ArrivalBlock = null;
  if (arrivalSeg) {
    const eff = getEffectiveSegmentPrice(arrivalSeg);
    const liveFlight = state.liveFlights[segKey(arrivalSeg)]?.offers?.[0];
    let arrHint = "";
    if (liveFlight?.arrTime && /^\d{2}:\d{2}$/.test(liveFlight.arrTime)) {
      const [ah, am] = liveFlight.arrTime.split(":").map(Number);
      const readyMin = ah * 60 + am + 105;
      day0StartMin = Math.max(10 * 60, Math.min(19 * 60 + 30, readyMin));
      arrHint = `（实时最低航班 ${liveFlight.airline} ${liveFlight.flightNo || ""} ${liveFlight.arrTime} 抵达，含入城入住约 ${fmtClockMin(day0StartMin)} 开逛）`;
    } else {
      const durH = arrivalSeg.recommended.durationHrs || 4;
      day0StartMin = durH >= 6 ? 15 * 60 : durH >= 3 ? 13 * 60 + 30 : 11 * 60;
      arrHint = `（门到门约 ${durH}h，预计 ${fmtClockMin(day0StartMin)} 安顿后开启首日轻松行程）`;
    }
    day0ArrivalBlock = {
      kind: "arrival",
      period: "抵达衔接",
      text: `${arrivalSeg.from.name} → ${city.name} · 最低 ¥${eff.price.toLocaleString()} ${arrHint}`
    };
  }

  const dayBuckets = Array.from({ length: stayDays }, (_, d) => {
    const dateStr = addDays(cityStartDateStr, d);
    const weekday = getWeekdayOfDate(dateStr);
    const isArrivalHalfDay = d === 0 && Boolean(arrivalSeg) && day0StartMin >= 13 * 60;
    const availClockMin = Math.max(90, 21 * 60 - (d === 0 ? day0StartMin : paceCfg.dayStartMin) - 70);
    return {
      dayIdx: d,
      dateStr,
      weekday,
      weekdayCn: WEEKDAY_CN[weekday],
      startMin: d === 0 ? day0StartMin : paceCfg.dayStartMin,
      isArrivalHalfDay,
      isExcursionDay: false,
      hasHeavy: false,
      maxVisitMin: isArrivalHalfDay ? Math.min(220, availClockMin) : paceCfg.maxVisitMin,
      maxStops: isArrivalHalfDay ? 2 : paceCfg.maxStops,
      usedVisitMin: 0,
      items: [],
      avoidedClosedNotes: []
    };
  });

  const assignedSet = new Set();
  const isClosedOn = (attr, weekday) => Array.isArray(attr.closedWeekdays) && attr.closedWeekdays.includes(weekday);

  // Phase A：远郊专线聚类（<= 6km 同片区合并，如 凡尔赛宫 + 凡尔赛皇家园林），独立成日
  const excursions = profiled.filter((a) => a.isExcursion);
  const excGroups = [];
  excursions.forEach((ex) => {
    const grp = excGroups.find((g) => haversineKmLocal(g[0].lat, g[0].lng, ex.lat, ex.lng) <= 6);
    if (grp) grp.push(ex);
    else excGroups.push([ex]);
  });
  excGroups.sort((a, b) => Math.max(...b.map((x) => x.score)) - Math.max(...a.map((x) => x.score)));

  const excursionDominated = excursions.length > profiled.length * 0.5;
  excGroups.forEach((grp) => {
    // 若城市以市区为主且只停留 1 天，跳过远郊长途折腾；停留 >= 2 天或本身是远郊景城则安排独立日
    if (stayDays < 2 && !excursionDominated) return;
    // 找一个非抵达半日、无重磅、且不撞闭馆日的最佳日
    const candDays = dayBuckets.filter((b) => !b.hasHeavy && (!b.isArrivalHalfDay || excursionDominated));
    const openDay = candDays.find((b) => grp.every((a) => !isClosedOn(a, b.weekday)));
    if (!openDay) return;
    openDay.isExcursionDay = true;
    openDay.hasHeavy = true;
    // 记录避开闭馆日的证明
    grp.forEach((a) => {
      if (a.closedWeekdays?.length) openDay.avoidedClosedNotes.push(`${a.name}(${a.closedText})`);
    });
    // 同一远郊组最多放 3 处（防止单日超过 6.5h）
    let grpMin = 0;
    grp
      .slice()
      .sort((a, b) => b.score - a.score)
      .forEach((a) => {
        if (openDay.items.length < 3 && (grpMin === 0 || grpMin + a.durationMin <= 420)) {
          openDay.items.push(a);
          assignedSet.add(a);
          grpMin += a.durationMin;
          openDay.usedVisitMin += a.durationMin;
        }
      });
    // 远郊日封顶：不再塞任何市区大馆，最多回城补 1 处轻松夜景
    openDay.maxStops = Math.min(openDay.items.length + 1, 3);
    openDay.maxVisitMin = Math.max(openDay.usedVisitMin, 440);
  });

  // Phase B：市区重磅大馆/巨型古迹（fatigue==='heavy' 或 >=165min，如 卢浮宫、奥赛、故宫、大英、梵蒂冈）
  // 严格保证：每天最多 1 处！绝不和凡尔赛或另一个大馆撞在同一天，且严格避开闭馆星期！
  const urbanHeavies = profiled.filter((a) => !assignedSet.has(a) && !a.isExcursion && a.isHeavy);
  urbanHeavies.sort((a, b) => b.score - a.score);

  urbanHeavies.forEach((heavy) => {
    const eligible = dayBuckets.filter(
      (b) => !b.hasHeavy && !b.isExcursionDay && !b.isArrivalHalfDay && !isClosedOn(heavy, b.weekday)
    );
    if (eligible.length === 0) return; // 宁可放进备选池，也绝不跟另一个大馆挤在同一天或闭馆日强行安排！
    // 优先选择与该大馆不冲突且尚未被占用的较早整日
    const chosen = eligible[0];
    chosen.hasHeavy = true;
    chosen.items.push(heavy);
    chosen.usedVisitMin += heavy.durationMin;
    assignedSet.add(heavy);
    if (heavy.closedWeekdays?.length) chosen.avoidedClosedNotes.push(`${heavy.name}(${heavy.closedText})`);
    // 自动绑定同联票/同园区内的附属地标（如 梵蒂冈博物馆+西斯廷礼拜堂、雅典卫城+帕特农神庙、斗兽场+古罗马广场）到同一天
    const comboChildren = profiled.filter(
      (a) =>
        !assignedSet.has(a) &&
        !a.isHeavy &&
        !a.isExcursion &&
        /含在/.test(a.ticketText || "") &&
        !isClosedOn(a, chosen.weekday) &&
        haversineKmLocal(heavy.lat, heavy.lng, a.lat, a.lng) <= 1.5
    );
    comboChildren.forEach((child) => {
      chosen.items.push(child);
      chosen.usedVisitMin += child.durationMin;
      assignedSet.add(child);
    });
    // 重磅大馆日体力控制：除该大馆（及其联票子馆）外，最多顺路配 1–2 个邻近轻松景点（不塞爆）
    chosen.maxStops = Math.max(chosen.items.length, paceMode === "intense" ? 3 : 2 + (heavy.durationMin <= 180 ? 1 : 0));
    chosen.maxVisitMin = Math.max(
      chosen.usedVisitMin,
      Math.min(chosen.maxVisitMin, heavy.durationMin + (paceMode === "relaxed" ? 95 : 170))
    );
  });

  // Phase C：剩余中轻度市区景点——按「地理紧密度 + 评分重要性 + 闭馆日合规 + 每日时长硬上限」精准填充
  const remainingUrban = () =>
    profiled.filter((a) => !assignedSet.has(a) && !a.isExcursion && !a.isHeavy);

  // 先给没有锚点的空白市区整日选一个高分且不撞闭馆日的片区锚点（彼此尽量分散在不同片区）
  dayBuckets.forEach((b) => {
    if (b.items.length > 0 || b.isExcursionDay) return;
    const cands = remainingUrban().filter((a) => {
      if (isClosedOn(a, b.weekday)) return false;
      if (b.isArrivalHalfDay && (a.bestSlot === "morning" || a.durationMin > 135)) return false;
      return a.durationMin <= b.maxVisitMin;
    });
    if (cands.length === 0) return;
    // 抵达半日优先挑夕阳/夜景/轻松街区地标；普通整日优先挑最高分地标
    cands.sort((x, y) => {
      const bx = b.isArrivalHalfDay && (x.bestSlot === "sunset" || x.bestSlot === "evening") ? 1.2 : 0;
      const by = b.isArrivalHalfDay && (y.bestSlot === "sunset" || y.bestSlot === "evening") ? 1.2 : 0;
      return y.score + by - (x.score + bx);
    });
    const anchor = cands[0];
    b.items.push(anchor);
    b.usedVisitMin += anchor.durationMin;
    assignedSet.add(anchor);
    if (anchor.closedWeekdays?.length) b.avoidedClosedNotes.push(`${anchor.name}(${anchor.closedText})`);
  });

  // 轮询为每一天就近补齐顺路景点，直至达到单日合理时长上限或站数上限
  let progress = true;
  while (progress) {
    progress = false;
    for (const b of dayBuckets) {
      if (b.items.length >= b.maxStops) continue;
      if (b.usedVisitMin >= b.maxVisitMin - 50) continue;

      const anchor = b.items.length > 0 ? b.items[b.items.length - 1] : { lat: city.lat, lng: city.lng };
      const hasSunset = b.items.some((x) => x.bestSlot === "sunset");
      const hasEvening = b.items.some((x) => x.bestSlot === "evening");

      const cands = remainingUrban().filter((a) => {
        if (isClosedOn(a, b.weekday)) return false;
        if (b.usedVisitMin + a.durationMin > b.maxVisitMin + 25) return false;
        // 远郊专线日：只允许在回城后加 1 个轻松晚间/日落地标，绝不加白天博物馆
        if (b.isExcursionDay) {
          return (a.bestSlot === "evening" || a.bestSlot === "sunset") && a.fatigue === "light" && b.usedVisitMin <= 340;
        }
        // 抵达半日：不塞需要早起的大古迹
        if (b.isArrivalHalfDay && a.bestSlot === "morning") return false;
        // 重磅大馆日：只配轻松/顺路景点（距离 <= 4.5km），绝不连逛两个重馆
        if (b.hasHeavy && a.durationMin >= 135) return false;
        return true;
      });

      if (cands.length === 0) continue;

      // 综合「地理距离紧密度 + 评分 + 时段互补性」打分
      let bestCand = null;
      let bestScore = -1e9;
      for (const a of cands) {
        const dKm = haversineKmLocal(anchor.lat, anchor.lng, a.lat, a.lng);
        // 同一天跨城距离 > 8km 时重罚（远郊日回城夜景除外）
        if (!b.isExcursionDay && b.items.length > 0 && dKm > 8.5) continue;
        const slotBonus =
          (a.bestSlot === "sunset" && !hasSunset ? 0.65 : 0) +
          (a.bestSlot === "evening" && !hasEvening ? 0.7 : 0) -
          (a.bestSlot === "sunset" && hasSunset ? 0.8 : 0) -
          (a.bestSlot === "evening" && hasEvening ? 0.8 : 0);
        const mustSeeBoost = a.score >= 9.4 ? 2.2 : a.score >= 9.1 ? 0.8 : 0;
        const distPenalty = b.isExcursionDay ? 0 : dKm * 0.45;
        const val = a.score * 3.0 + mustSeeBoost - distPenalty + slotBonus;
        if (val > bestScore) {
          bestScore = val;
          bestCand = a;
        }
      }

      if (bestCand) {
        b.items.push(bestCand);
        b.usedVisitMin += bestCand.durationMin;
        assignedSet.add(bestCand);
        if (bestCand.closedWeekdays?.length) b.avoidedClosedNotes.push(`${bestCand.name}(${bestCand.closedText})`);
        progress = true;
      }
    }
  }

  // 收集本次未排入的备选延展景点（按评分降序）
  const unscheduled = profiled.filter((a) => !assignedSet.has(a)).sort((a, b) => b.score - a.score);

  // 解析本城选定下榻酒店（纳入每日出发点、返程点与顺路餐厅距离精算）
  const activeHotel = getSelectedHotel(city);
  const hotelPt =
    activeHotel && Number.isFinite(activeHotel.lat) && Number.isFinite(activeHotel.lng)
      ? activeHotel
      : null;
  if (day0ArrivalBlock && hotelPt) {
    day0ArrivalBlock.text += ` · 入住/寄存行李：${hotelPt.name}（${hotelPt.area || city.name}）`;
  }

  const allFoodSpots = (city.stayFood?.food?.spots || []).filter(
    (s) => Number.isFinite(s.lat) && Number.isFinite(s.lng)
  );
  const usedSpotNames = new Set();
  const pickNearestSpot = (refPt) => {
    if (allFoodSpots.length === 0) return null;
    const pool = allFoodSpots.filter((s) => !usedSpotNames.has(s.name));
    const list = pool.length > 0 ? pool : allFoodSpots;
    let best = list[0];
    let bestD = Infinity;
    for (const s of list) {
      const d = haversineKmLocal(refPt.lat, refPt.lng, s.lat, s.lng);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    usedSpotNames.add(best.name);
    return best;
  };

  // Phase D：逐日内以「下榻酒店」为起终点，按「上午 → 午后 → 日落 → 夜景」+ 最近邻动线排精确时钟与顺路餐厅
  const days = [];
  for (const bucket of dayBuckets) {
    const items = bucket.items;
    let clockMin = bucket.startMin;

    const morningItems = items.filter((a) => a.isExcursion || a.bestSlot === "morning");
    const dayItems = items.filter((a) => !a.isExcursion && (a.bestSlot === "midday" || a.bestSlot === "afternoon"));
    const sunsetItems = items.filter((a) => !a.isExcursion && a.bestSlot === "sunset");
    const eveningItems = items.filter((a) => !a.isExcursion && a.bestSlot === "evening");

    const ordered = [];
    let anchor = hotelPt ? { lat: hotelPt.lat, lng: hotelPt.lng } : { lat: city.lat, lng: city.lng };
    [morningItems, dayItems, sunsetItems, eveningItems].forEach((grp) => {
      if (grp.length === 0) return;
      const sortedGrp = orderClusterNearest(grp, anchor);
      ordered.push(...sortedGrp);
      anchor = sortedGrp[sortedGrp.length - 1];
    });

    const blocks = [];
    if (bucket.dayIdx === 0 && day0ArrivalBlock) blocks.push(day0ArrivalBlock);

    // 抵达首日：自动插入「机场 → 下榻酒店/首站」公共交通接驳建议与实时公交导航链接
    const airPt = city.transit?.airportPoint;
    if (bucket.dayIdx === 0 && airPt && Number.isFinite(airPt.lat) && Number.isFinite(airPt.lng)) {
      const targetPt = hotelPt || ordered[0] || { name: `${city.name}市中心`, lat: city.lat, lng: city.lng };
      const airFrom = { name: `${airPt.name} (${airPt.iata})`, lat: airPt.lat, lng: airPt.lng, isAirport: true };
      const airLeg = estimateUrbanTransit(airFrom, targetPt, city);
      const navHtml = airLeg.navUrl
        ? ` <a class="sched-nav-link" href="${airLeg.navUrl}" target="_blank" rel="noopener">${escapeHtml(airLeg.navLabel)}</a>`
        : "";
      blocks.push({
        kind: "airport_leg",
        period: "机场进城",
        transit: airLeg,
        text: `<strong>${escapeHtml(airPt.name)} (${escapeHtml(airPt.iata)})</strong> → ${escapeHtml(targetPt.name)} · 推荐 <strong>${escapeHtml(airLeg.mode)} 约 ${airLeg.minutes} 分钟</strong>（${airLeg.km} km · ${escapeHtml(airLeg.fareText)}）${navHtml}<div class="sched-air-sub">${escapeHtml(city.transit?.airport || "")}</div>`
      });
    }

    let lunchInserted = clockMin >= 13 * 60;
    let dinnerInserted = clockMin >= 19 * 60;
    let totalTransitMin = 0;
    let totalTransitKm = 0;
    let totalVisitMin = 0;
    let totalTicketCny = 0;
    const dayStopsForMap = [];
    const mealStopsForMap = [];
    let departTransitFromHotel = null;
    let returnTransitToHotel = null;

    ordered.forEach((attr, idx) => {
      let transitInfo = null;
      if (idx > 0) {
        const prev = ordered[idx - 1];
        transitInfo = estimateUrbanTransit(prev, attr, city);
        totalTransitMin += transitInfo.minutes;
        totalTransitKm += transitInfo.km;
        clockMin += transitInfo.minutes;
      } else if (hotelPt) {
        transitInfo = estimateUrbanTransit(hotelPt, attr, city);
        departTransitFromHotel = transitInfo;
        totalTransitMin += transitInfo.minutes;
        totalTransitKm += transitInfo.km;
        clockMin += transitInfo.minutes;
      } else if (attr.isExcursion) {
        transitInfo = estimateUrbanTransit({ lat: city.lat, lng: city.lng }, attr, city);
        totalTransitMin += transitInfo.minutes;
        totalTransitKm += transitInfo.km;
        clockMin += transitInfo.minutes;
      }

      if (!lunchInserted && clockMin >= 11 * 60 + 50 && clockMin <= 13 * 60 + 40 && idx > 0) {
        const prevStop = ordered[idx - 1];
        const midRef = { lat: (prevStop.lat + attr.lat) / 2, lng: (prevStop.lng + attr.lng) / 2 };
        const nearSpot = pickNearestSpot(midRef);
        const dishes = city.stayFood?.food?.dishes || [];
        const dish = dishes[bucket.dayIdx % Math.max(1, dishes.length)];
        const mealWindow = `${fmtClockMin(clockMin)}–${fmtClockMin(clockMin + 55)}`;
        let lunchDetail = `就在周边街区品尝${escapeHtml(city.name)}招牌风味，恢复体力`;
        if (nearSpot) {
          const tSpot = estimateUrbanTransit(prevStop, nearSpot, city);
          lunchDetail = `顺路推荐 <strong>${escapeHtml(nearSpot.name)}</strong>（${escapeHtml(nearSpot.type)} · ${escapeHtml(nearSpot.price)} · 距上一站${tSpot.mode}约 ${tSpot.minutes} 分/${tSpot.km}km）${dish ? ` · 必尝「${escapeHtml(dish.name)}」` : ""}`;
          mealStopsForMap.push({ label: "午", spot: nearSpot, timeWindow: mealWindow, dishName: dish?.name || "" });
        } else if (dish) {
          lunchDetail = `推荐试「${escapeHtml(dish.name)}」（${escapeHtml(dish.price)}）· ${escapeHtml(dish.note)}`;
        }
        blocks.push({
          kind: "meal",
          period: mealWindow,
          spot: nearSpot,
          text: `<strong>顺路地道午餐</strong> · ${lunchDetail}`
        });
        clockMin += 55;
        lunchInserted = true;
      }

      if (attr.bestSlot === "evening" && !dinnerInserted && clockMin >= 17 * 60 + 15 && clockMin <= 19 * 60 + 15) {
        const prevStop = idx > 0 ? ordered[idx - 1] : attr;
        const nearSpot = pickNearestSpot(attr);
        const dishes = city.stayFood?.food?.dishes || [];
        const dish = dishes[(bucket.dayIdx + 1) % Math.max(1, dishes.length)];
        const mealWindow = `${fmtClockMin(clockMin)}–${fmtClockMin(clockMin + 55)}`;
        let dinnerDetail = `衔接夜游声景（${escapeHtml(city.musicVibe)}）`;
        if (nearSpot) {
          const tSpot = estimateUrbanTransit(prevStop, nearSpot, city);
          dinnerDetail = `顺路推荐 <strong>${escapeHtml(nearSpot.name)}</strong>（${escapeHtml(nearSpot.type)} · ${escapeHtml(nearSpot.price)} · ${tSpot.mode}约 ${tSpot.minutes} 分）${dish ? ` · 必点「${escapeHtml(dish.name)}」` : ""}`;
          mealStopsForMap.push({ label: "晚", spot: nearSpot, timeWindow: mealWindow, dishName: dish?.name || "" });
        } else if (dish) {
          dinnerDetail = `推荐「${escapeHtml(dish.name)}」（${escapeHtml(dish.price)}）`;
        }
        blocks.push({
          kind: "meal",
          period: mealWindow,
          spot: nearSpot,
          text: `<strong>傍晚地道晚餐</strong> · ${dinnerDetail}`
        });
        clockMin += 55;
        dinnerInserted = true;
      }

      const lateWarn =
        attr.closesEarly && clockMin >= 16 * 60 + 45
          ? `<span class="sched-warn-tag">临近闭馆 · 注意入场截止</span>`
          : "";

      if (transitInfo) {
        const isFromHotel = idx === 0 && Boolean(hotelPt);
        const fareTag = transitInfo.fareText && transitInfo.fareText !== "免费" ? ` · ${escapeHtml(transitInfo.fareText)}` : "";
        const navTag = transitInfo.navUrl
          ? ` <a class="sched-nav-link" href="${transitInfo.navUrl}" target="_blank" rel="noopener">${escapeHtml(transitInfo.navLabel)}</a>`
          : "";
        blocks.push({
          kind: isFromHotel ? "hotel_leg" : "transit",
          period: isFromHotel ? "酒店出发" : transitInfo.mode,
          transit: transitInfo,
          text: isFromHotel
            ? `从下榻酒店「<strong>${escapeHtml(hotelPt.name)}</strong>」出发 · <strong>${escapeHtml(transitInfo.mode)} 约 ${transitInfo.minutes} 分钟</strong>（${transitInfo.km} km${fareTag}）${navTag}`
            : `${idx === 0 ? "从市区出发" : "前往下一站"} · <strong>${escapeHtml(transitInfo.mode)} 约 ${transitInfo.minutes} 分钟</strong>（${transitInfo.km} km${fareTag}）${navTag}`
        });
      }

      const startStr = fmtClockMin(clockMin);
      const endStr = fmtClockMin(clockMin + attr.durationMin);
      clockMin += attr.durationMin;
      totalVisitMin += attr.durationMin;
      totalTicketCny += attr.ticketCny || 0;

      const keyHighlight = attr.guide?.highlights?.[0];
      const descShort = keyHighlight ? `${attr.desc} 【重点】${keyHighlight}` : attr.desc;

      blocks.push({
        kind: "stop",
        stopIndex: dayStopsForMap.length + 1,
        period: `${startStr}–${endStr}`,
        durationLabel: attr.durationText || fmtDurationHours(attr.durationMin),
        ticketText: attr.ticketText || "免费开放",
        isFree: attr.isFree,
        bookingTip: attr.bookingTip || "",
        closedText: attr.closedText || "",
        slotReason: attr.slotReason,
        lateWarn,
        attr,
        text: `<strong>${escapeHtml(attr.name)}</strong>：${escapeHtml(descShort)}`
      });

      dayStopsForMap.push({
        index: dayStopsForMap.length + 1,
        attr,
        timeWindow: `${startStr}–${endStr}`,
        transitFromPrev: transitInfo
      });
    });

    if (ordered.length === 0 || (ordered.length <= 2 && clockMin < 18 * 60 + 30 && !bucket.isExcursionDay)) {
      const s = fmtClockMin(Math.max(clockMin + 25, 18 * 60 + 30));
      const lastRef = ordered[ordered.length - 1] || hotelPt || { lat: city.lat, lng: city.lng };
      const dinnerSpot = !dinnerInserted ? pickNearestSpot(lastRef) : null;
      if (dinnerSpot) {
        mealStopsForMap.push({ label: "晚", spot: dinnerSpot, timeWindow: `${s} 起`, dishName: "" });
      }
      blocks.push({
        kind: "evening_hint",
        period: `${s} 起`,
        text: dinnerSpot
          ? `<strong>夜游与晚餐推荐 · ${escapeHtml(dinnerSpot.name)}</strong>（${escapeHtml(dinnerSpot.type)} · ${escapeHtml(dinnerSpot.price)}）：${escapeHtml(dinnerSpot.note)}`
          : `<strong>${escapeHtml(city.name)}自由慢逛与声景夜游</strong>：${escapeHtml(city.musicVibe)}（参考日均 ¥${city.budgetDaily.low}-${city.budgetDaily.mid}）`
      });
    }

    // 每日结束：计算从最后一站返回下榻酒店的通勤
    if (hotelPt && ordered.length > 0) {
      const lastStop = ordered[ordered.length - 1];
      returnTransitToHotel = estimateUrbanTransit(lastStop, hotelPt, city);
      totalTransitMin += returnTransitToHotel.minutes;
      totalTransitKm += returnTransitToHotel.km;
      const rFare = returnTransitToHotel.fareText && returnTransitToHotel.fareText !== "免费" ? ` · ${escapeHtml(returnTransitToHotel.fareText)}` : "";
      const rNav = returnTransitToHotel.navUrl
        ? ` <a class="sched-nav-link" href="${returnTransitToHotel.navUrl}" target="_blank" rel="noopener">${escapeHtml(returnTransitToHotel.navLabel)}</a>`
        : "";
      blocks.push({
        kind: "hotel_leg",
        period: "返回酒店",
        transit: returnTransitToHotel,
        text: `返回下榻酒店「<strong>${escapeHtml(hotelPt.name)}</strong>」休整 · <strong>${escapeHtml(returnTransitToHotel.mode)} 约 ${returnTransitToHotel.minutes} 分钟</strong>（${returnTransitToHotel.km} km${rFare}）${rNav}`
      });
    }

    // 本城最后一日：补充「下榻酒店 → 服务机场」送机公共交通方案
    if (bucket.dayIdx === dayBuckets.length - 1 && airPt && Number.isFinite(airPt.lat) && Number.isFinite(airPt.lng)) {
      const depFrom = hotelPt || ordered[ordered.length - 1] || { name: `${city.name}市中心`, lat: city.lat, lng: city.lng };
      const airTo = { name: `${airPt.name} (${airPt.iata})`, lat: airPt.lat, lng: airPt.lng, isAirport: true };
      const depAirLeg = estimateUrbanTransit(depFrom, airTo, city);
      const depNav = depAirLeg.navUrl
        ? ` <a class="sched-nav-link" href="${depAirLeg.navUrl}" target="_blank" rel="noopener">${escapeHtml(depAirLeg.navLabel)}</a>`
        : "";
      blocks.push({
        kind: "airport_leg",
        period: "离城赴机场",
        transit: depAirLeg,
        text: `从「${escapeHtml(depFrom.name)}」前往 <strong>${escapeHtml(airPt.name)} (${escapeHtml(airPt.iata)})</strong> · 建议 <strong>${escapeHtml(depAirLeg.mode)} 约 ${depAirLeg.minutes} 分钟</strong>（${depAirLeg.km} km · 国际航班建议额外预留 2.5–3h 办理值机安检）${depNav}`
      });
    }

    const heavyInDay = ordered.find((a) => a.isHeavy);
    const themeTag = bucket.isExcursionDay
      ? `远郊专线 · ${ordered[0]?.name || ""}`
      : bucket.isArrivalHalfDay
      ? "抵达顺游半日"
      : heavyInDay
      ? `重磅专日 · ${heavyInDay.name}`
      : "城市街区精华片区";

    days.push({
      city,
      dateStr: bucket.dateStr,
      weekdayCn: bucket.weekdayCn,
      dayIndexInCity: bucket.dayIdx + 1,
      themeTag,
      hotel: hotelPt,
      departTransitFromHotel,
      returnTransitToHotel,
      mealStopsForMap,
      avoidedClosedCount: bucket.avoidedClosedNotes.length,
      totalStops: dayStopsForMap.length,
      totalVisitHours: (totalVisitMin / 60).toFixed(1),
      totalTransitMin,
      totalTransitKm: Number(totalTransitKm.toFixed(1)),
      totalTicketCny,
      stopsForMap: dayStopsForMap,
      blocks
    });
  }

  return { days, unscheduled, recommendedFullDays, activeHotel: hotelPt };
}

/**
 * 点击某一日程卡片的「看当日动线」按钮，在地图上画出：下榻酒店 → 景点1..N → 顺路餐厅 → 返回酒店 的完整物理闭环
 */
function drawDayRouteOnMap(daySchedule, dayNumber) {
  dayRouteLayer.clearLayers();
  attractionLayer.clearLayers();
  selectedFlightLayer.clearLayers();
  if (map.hasLayer(routeLayer)) map.removeLayer(routeLayer);

  const stops = daySchedule?.stopsForMap || [];
  if (stops.length === 0) return showToast("该日暂无可绘制坐标景点");

  const pts = [];
  const hotel = daySchedule.hotel;
  if (hotel && Number.isFinite(hotel.lat) && Number.isFinite(hotel.lng)) {
    pts.push([hotel.lat, hotel.lng]);
    const shortHotel = hotel.name.replace(/[（(][^）)]*[）)]/g, "").slice(0, 14);
    const hMarker = L.marker([hotel.lat, hotel.lng], {
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="attr-num-pin attr-cascade sf-num-pin sf-hotel is-chosen-hotel" style="--cat-color:#1f5c4e;--pin-delay:0ms;"><span class="attr-num-badge">宿</span><span class="attr-pin-label">${escapeHtml(shortHotel)}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: 1020
    }).addTo(dayRouteLayer);
    hMarker.bindPopup(buildStayFoodPopupHtml(daySchedule.city, "hotel", hotel), { maxWidth: 285 });

    // 酒店 → 第 1 站出发线
    const first = stops[0].attr;
    L.polyline([[hotel.lat, hotel.lng], [first.lat, first.lng]], {
      color: "#1f5c4e",
      weight: 2.6,
      opacity: 0.85,
      dashArray: "5 5",
      interactive: false
    }).addTo(dayRouteLayer);
    if (daySchedule.departTransitFromHotel) {
      const t = daySchedule.departTransitFromHotel;
      L.marker([(hotel.lat + first.lat) / 2, (hotel.lng + first.lng) / 2], {
        interactive: false,
        zIndexOffset: 955,
        icon: L.divIcon({
          className: "meridian-div-icon",
          html: `<div class="day-transit-badge is-hotel-leg">酒店出发 · ${escapeHtml(t.mode)} ${t.minutes}分</div>`,
          iconSize: [0, 0]
        })
      }).addTo(dayRouteLayer);
    }

    // 末站 → 返回酒店虚线
    const last = stops[stops.length - 1].attr;
    if (stops.length > 1) {
      L.polyline([[last.lat, last.lng], [hotel.lat, hotel.lng]], {
        color: "#64748b",
        weight: 2,
        opacity: 0.65,
        dashArray: "3 6",
        interactive: false
      }).addTo(dayRouteLayer);
    }
  }

  stops.forEach((s, idx) => {
    const { lat, lng } = s.attr;
    pts.push([lat, lng]);
    const cat = getAttractionCategory(s.attr);
    const shortName = s.attr.name.replace(/[（(][^）)]*[）)]/g, "").slice(0, 12);

    const marker = L.marker([lat, lng], {
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="attr-num-pin attr-cascade cat-${cat.key}" style="--cat-color:${cat.color};--pin-delay:${(idx + 1) * 55}ms;"><span class="attr-num-badge">${s.index}</span><span class="attr-pin-label">${escapeHtml(shortName)}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: 980 + idx
    }).addTo(dayRouteLayer);
    marker.bindPopup(
      `<div style="font-size:12px;line-height:1.5;"><strong>Day ${dayNumber} 第 ${s.index} 站 · ${escapeHtml(s.attr.name)}</strong><div style="color:#64748b;margin-top:2px;">建议时段：${escapeHtml(s.timeWindow)}（约 ${fmtDurationHours(s.attr.durationMin)}）</div><div style="margin-top:4px;">${escapeHtml(s.attr.desc)}</div></div>`,
      { maxWidth: 270 }
    );

    if (idx > 0) {
      const prev = stops[idx - 1].attr;
      const segLine = [
        [prev.lat, prev.lng],
        [lat, lng]
      ];
      L.polyline(segLine, { color: "#d4a64a", weight: 6, opacity: 0.28, interactive: false }).addTo(dayRouteLayer);
      L.polyline(segLine, {
        color: "#1e3a5f",
        weight: 2.8,
        opacity: 0.92,
        dashArray: "7 6",
        className: "route-arc-flow",
        interactive: false
      }).addTo(dayRouteLayer);

      if (s.transitFromPrev) {
        const midLat = (prev.lat + lat) / 2;
        const midLng = (prev.lng + lng) / 2;
        L.marker([midLat, midLng], {
          interactive: false,
          zIndexOffset: 960,
          icon: L.divIcon({
            className: "meridian-div-icon",
            html: `<div class="day-transit-badge">${escapeHtml(s.transitFromPrev.mode)} ${s.transitFromPrev.minutes}分</div>`,
            iconSize: [0, 0]
          })
        }).addTo(dayRouteLayer);
      }
    }
  });

  // 顺路推荐餐厅标点
  (daySchedule.mealStopsForMap || []).forEach((m, idx) => {
    const sp = m.spot;
    if (!sp || !Number.isFinite(sp.lat) || !Number.isFinite(sp.lng)) return;
    pts.push([sp.lat, sp.lng]);
    const shortSp = sp.name.replace(/[（(][^）)]*[）)]/g, "").slice(0, 12);
    const mMarker = L.marker([sp.lat, sp.lng], {
      icon: L.divIcon({
        className: "meridian-div-icon",
        html: `<div class="attr-num-pin attr-cascade sf-num-pin sf-food" style="--cat-color:#9a3412;--pin-delay:${(stops.length + idx + 1) * 50}ms;"><span class="attr-num-badge">${escapeHtml(m.label || "食")}</span><span class="attr-pin-label">${escapeHtml(shortSp)}</span></div>`,
        iconSize: [0, 0]
      }),
      zIndexOffset: 995 + idx
    }).addTo(dayRouteLayer);
    mMarker.bindPopup(buildStayFoodPopupHtml(daySchedule.city, "food", sp), { maxWidth: 285 });
  });

  const leftOpen = !document.getElementById("left-drawer").classList.contains("collapsed");
  const rightOpen = !document.getElementById("right-drawer").classList.contains("hidden");
  map.fitBounds(L.latLngBounds(pts), {
    paddingTopLeft: [leftOpen ? 440 : 70, 90],
    paddingBottomRight: [rightOpen ? 440 : 70, 70],
    maxZoom: 14
  });
  showToast(
    `Day ${dayNumber} ${daySchedule.city.name}动线：${hotel ? `酒店「${hotel.name}」往返 · ` : ""}${stops.length} 站 · 游览 ${daySchedule.totalVisitHours}h · 通勤约 ${daySchedule.totalTransitMin} 分钟`
  );
}

// ==================== 行程管理与最优路线引擎 ====================
function toggleCityInTrip(cityId) {
  if (cityId === state.originId) {
    showToast("该城市已是当前出发地");
    return;
  }
  const idx = state.selectedIds.indexOf(cityId);
  const city = cityById.get(cityId);
  if (idx >= 0) {
    state.selectedIds.splice(idx, 1);
    showToast(`已将 ${city.name} 移出行程`);
  } else {
    state.selectedIds.push(cityId);
    showToast(`已将 ${city.name} 加入行程`);
  }
  recomputePlan();
}

function recomputePlan(fitMap = false, customTrailColor = null) {
  const origin = cityById.get(state.originId) || CITIES[0];
  const targets = state.selectedIds
    .map((id) => {
      const c = cityById.get(id);
      return c ? { ...c, customDays: state.customDays[id] || c.daysSuggested } : null;
    })
    .filter(Boolean);

  if (targets.length === 0) {
    state.lastPlan = null;
    routeLayer.clearLayers();
    selectedFlightLayer.clearLayers();
    dayRouteLayer.clearLayers();
  } else {
    state.lastPlan = optimizeRoute(origin, targets, {
      mode: state.optMode,
      roundTrip: state.tripType === "round",
      startDate: state.startDate
    });
    renderRouteArcs(fitMap, customTrailColor);
  }

  document.getElementById("trip-count-badge").textContent = String(state.selectedIds.length);
  renderExploreList();
  renderMapMarkers();
  renderPlannerPanel();
  renderTransportPanel();
  renderFunTelemetry();
}

function renderPlannerPanel() {
  const stopsEl = document.getElementById("selected-stops");
  const summaryEl = document.getElementById("trip-summary-bar");
  const itinBox = document.getElementById("itinerary-box");
  const itinDaysEl = document.getElementById("itinerary-days");

  const origin = cityById.get(state.originId) || CITIES[0];

  if (!state.lastPlan) {
    summaryEl.classList.add("hidden");
    itinBox.classList.add("hidden");
    stopsEl.innerHTML = `
      <div class="muted-text" style="padding:14px 10px;background:rgba(7,13,22,0.5);border-radius:8px;line-height:1.65;">
        尚未选择目的地。<br/>
        你可以在地图上点击任意城市，或在「探索」页点 <strong>+ 加入行程</strong>，也可以去「趣味工坊」一键载入文明走廊路线。
      </div>
    `;
    return;
  }

  const plan = state.lastPlan;
  const totalStayDays = plan.orderedCities
    .slice(1)
    .reduce((acc, c) => acc + (state.customDays[c.id] || c.daysSuggested), 0);
  const estLivingLow = plan.orderedCities
    .slice(1)
    .reduce((acc, c) => {
      const days = state.customDays[c.id] || c.daysSuggested;
      const h = getSelectedHotel(c);
      const nightly = h?.priceCny ? h.priceCny + Math.round(c.budgetDaily.low * 0.45) : c.budgetDaily.low;
      return acc + nightly * days;
    }, 0);

  let effectiveTransportTotal = 0;
  let liveCount = 0;
  plan.segments.forEach((seg) => {
    const eff = getEffectiveSegmentPrice(seg);
    effectiveTransportTotal += eff.price;
    if (eff.isLive) liveCount++;
  });
  const totalBudget = effectiveTransportTotal + estLivingLow;

  summaryEl.classList.remove("hidden");
  summaryEl.innerHTML = `
    <div class="telemetry-box">
      <strong>${plan.totalDistKm.toLocaleString()} km</strong>
      <span>优化后总航程</span>
    </div>
    <div class="telemetry-box">
      <strong>${totalStayDays} 天</strong>
      <span>行程总时长</span>
    </div>
    <div class="telemetry-box">
      <strong>¥${totalBudget.toLocaleString()}</strong>
      <span>${liveCount > 0 ? `含${liveCount}段实价` : "估算总花费(参考)"}</span>
    </div>
  `;

  stopsEl.innerHTML = plan.orderedCities
    .map((c, idx) => {
      if (idx === 0) {
        return `
          <div class="stop-item">
            <div class="stop-left">
              <span class="stop-num origin">起</span>
              <div>
                <strong>${escapeHtml(c.name)}</strong>
                <div class="muted-text">${state.startDate} 出发 · ${c.iata}</div>
              </div>
            </div>
            <span class="mini-tag">${state.tripType === "round" ? "往返起点" : "单程起点"}</span>
          </div>
        `;
      }
      const days = state.customDays[c.id] || c.daysSuggested;
      const seg = plan.segments[idx - 1];
      const eff = seg ? getEffectiveSegmentPrice(seg) : null;
      return `
        <div class="stop-item">
          <div class="stop-left">
            <span class="stop-num">${idx}</span>
            <div>
              <strong>${escapeHtml(c.name)}</strong>
              <div class="muted-text">${escapeHtml(c.country)} · 前往最低 ¥${eff ? eff.price.toLocaleString() : "-"}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <input type="number" class="stop-days-input" min="1" max="21" value="${days}" data-city-id="${c.id}" aria-label="${c.name}停留天数" />
            <span class="muted-text">天</span>
            <button class="icon-btn remove-stop-btn" data-city-id="${c.id}" title="移除">✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  stopsEl.querySelectorAll(".stop-days-input").forEach((input) => {
    input.addEventListener("change", () => {
      const val = Math.max(1, Math.min(21, Number(input.value) || 1));
      state.customDays[input.dataset.cityId] = val;
      recomputePlan(false);
    });
  });

  stopsEl.querySelectorAll(".remove-stop-btn").forEach((btn) => {
    btn.addEventListener("click", () => toggleCityInTrip(btn.dataset.cityId));
  });

  // 逐日强约束智能时空排程（防疲劳大馆隔离 × 远郊独立日 × 闭馆星期避让 × 门票与时长精算）
  itinBox.classList.remove("hidden");
  let dayIdx = 0;
  const dayCards = [];
  const allDaySchedules = [];

  plan.orderedCities.slice(1).forEach((city, stopNum) => {
    const seg = plan.segments[stopNum];
    const stayDays = state.customDays[city.id] || city.daysSuggested;
    const cityStartDate = addDays(state.startDate, dayIdx);
    const cityEndDate = addDays(cityStartDate, stayDays);
    const { days: citySchedules, unscheduled, recommendedFullDays } = buildCityDaySchedule(
      city,
      stayDays,
      seg,
      state.paceMode,
      cityStartDate
    );

    const sf = city.stayFood;
    if (sf) {
      const hLinks = buildHotelBookingLinks(city, cityStartDate, cityEndDate);
      const topDist = sf.stay.districts?.[0]?.name || `${city.name}核心区`;
      const topDishes = (sf.food.dishes || []).slice(0, 2).map((d) => d.name).join(" / ");
      const activeH = getSelectedHotel(city);
      const hotelsArr = sf.stay.hotels || [];
      const hotelSelectorHtml =
        hotelsArr.length > 0
          ? `
            <div class="csf-hotel-picker">
              <span>下榻酒店：</span>
              <select class="csf-hotel-select" data-city-id="${city.id}" aria-label="选择${city.name}下榻酒店">
                ${hotelsArr
                  .map(
                    (h) =>
                      `<option value="${escapeHtml(h.name)}" ${activeH?.name === h.name ? "selected" : ""}>${escapeHtml(h.name)}（${escapeHtml(h.tier)} · ${escapeHtml(h.priceHint)}）</option>`
                  )
                  .join("")}
              </select>
              <button class="sf-mini-btn csf-locate-hotel-btn" data-city-id="${city.id}" title="在地图查看当前下榻酒店位置">定位</button>
            </div>
          `
          : `<div class="csf-line"><span>推荐住区：</span><strong>${escapeHtml(topDist)}</strong></div>`;
      dayCards.push(`
        <div class="city-stay-food-strip">
          <div class="csf-head">
            <strong>${escapeHtml(city.name)} 食宿速览 · ${cityStartDate} → ${cityEndDate}（${stayDays}晚）</strong>
            <span class="csf-price">${activeH?.priceCny ? `当前酒店约 ¥${(activeH.priceCny * stayDays).toLocaleString()}/${stayDays}晚` : `${escapeHtml(sf.stay.priceTiers.budget)}`}</span>
          </div>
          ${hotelSelectorHtml}
          <div class="csf-line"><span>必吃风味：</span>${escapeHtml(topDishes)}（${escapeHtml(sf.food.budgetText)}）</div>
          <div class="csf-links">
            <span>实时查该日期房价：</span>
            <a href="${hLinks.booking}" target="_blank" rel="noopener">Booking ↗</a>
            <a href="${hLinks.googleHotels}" target="_blank" rel="noopener">Google Hotels ↗</a>
            <a href="${hLinks.trip}" target="_blank" rel="noopener">Trip.com ↗</a>
          </div>
        </div>
      `);
    }

    citySchedules.forEach((sched) => {
      const dateStr = sched.dateStr || addDays(state.startDate, dayIdx);
      const schedIdx = allDaySchedules.length;
      allDaySchedules.push({ sched, dayNum: dayIdx + 1 });

      const blocksHtml = sched.blocks
        .map((b) => {
          if (b.kind === "airport_leg") {
            return `<div class="sched-airport-leg-row"><span class="sched-time-pill airport-leg">${escapeHtml(b.period)}</span><div class="sched-air-body">${b.text}</div></div>`;
          }
          if (b.kind === "hotel_leg") {
            return `<div class="sched-hotel-leg-row"><span class="sched-time-pill hotel-leg">${escapeHtml(b.period)}</span><span>${b.text}</span></div>`;
          }
          if (b.kind === "transit") {
            return `<div class="sched-transit-row"><span class="sched-transit-line">↳</span> ${b.text}</div>`;
          }
          if (b.kind === "meal") {
            return `<div class="sched-meal-row"><span class="sched-time-pill meal">${escapeHtml(b.period)}</span><span>${b.text}</span></div>`;
          }
          if (b.kind === "arrival") {
            return `<div class="sched-arrival-row"><span class="sched-time-pill arrival">${escapeHtml(b.period)}</span><span>${b.text}</span></div>`;
          }
          if (b.kind === "stop") {
            return `
              <div class="sched-stop-row">
                <div class="sched-stop-meta">
                  <span class="sched-time-pill">${escapeHtml(b.period)}</span>
                  <span class="sched-dur-tag">${escapeHtml(b.durationLabel)}</span>
                  <span class="sched-ticket-tag ${b.isFree ? "is-free" : ""}">${escapeHtml(b.ticketText)}</span>
                  <span class="sched-reason-tag">${escapeHtml(b.slotReason)}</span>
                  ${b.lateWarn || ""}
                </div>
                <div class="sched-stop-text">${b.text}</div>
                ${b.bookingTip ? `<div class="sched-booking-tip">预约/贴士：${escapeHtml(b.bookingTip)}</div>` : ""}
              </div>
            `;
          }
          return `<div class="sched-meal-row"><span class="sched-time-pill">${escapeHtml(b.period)}</span><span>${b.text}</span></div>`;
        })
        .join("");

      const ticketSummary = sched.totalTicketCny > 0 ? ` · 门票参考 ¥${sched.totalTicketCny}` : " · 免费为主";
      const closedOkBadge = sched.avoidedClosedCount > 0 ? " · 已避开闭馆日" : "";
      const summaryMeta =
        sched.totalStops > 0
          ? `${sched.themeTag} · ${sched.totalStops} 站 · 游览 ${sched.totalVisitHours}h · 通勤 ${sched.totalTransitMin}分${ticketSummary}${closedOkBadge}`
          : sched.themeTag;

      dayCards.push(`
        <div class="day-card smart-day-card">
          <div class="day-card-head">
            <div>
              <strong>Day ${dayIdx + 1} · ${dateStr} (${sched.weekdayCn || ""}) · ${escapeHtml(city.name)}</strong>
              <div class="day-card-sub">${escapeHtml(summaryMeta)}</div>
            </div>
            ${
              sched.totalStops > 0
                ? `<button class="btn-day-route" data-sched-idx="${schedIdx}" title="在地图上高亮查看当天景点顺序与交通衔接">地图看动线</button>`
                : ""
            }
          </div>
          <div class="sched-timeline">${blocksHtml}</div>
        </div>
      `);
      dayIdx++;
    });

    if (unscheduled.length > 0) {
      const recBtnHtml =
        recommendedFullDays > stayDays
          ? `<button class="btn-apply-rec-days" data-city-id="${city.id}" data-rec-days="${recommendedFullDays}">改用建议完整天数（${recommendedFullDays} 天）</button>`
          : "";
      const unschedRows = unscheduled
        .map(
          (a) => `
            <div class="unsched-item">
              <div>
                <strong>${escapeHtml(a.name)}</strong>
                <span class="muted-text">（${a.score.toFixed(1)}分 · ${escapeHtml(a.durationText)}）</span>
              </div>
              <span class="unsched-ticket">${escapeHtml(a.ticketText)}</span>
            </div>
          `
        )
        .join("");
      dayCards.push(`
        <details class="unscheduled-pool">
          <summary>
            <span>${escapeHtml(city.name)} 其余 ${unscheduled.length} 处备选景点（按 ${stayDays} 天体力上限未硬塞，可随时替换）</span>
            ${recBtnHtml}
          </summary>
          <div class="unsched-list">${unschedRows}</div>
        </details>
      `);
    }
  });

  if (state.tripType === "round" && plan.segments.length > 0) {
    const lastSeg = plan.segments[plan.segments.length - 1];
    const eff = getEffectiveSegmentPrice(lastSeg);
    dayCards.push(`
      <div class="day-card" style="border-left-color: var(--accent-heritage);">
        <div class="day-card-head" style="color: var(--accent-heritage);">
          <span>Day ${dayIdx + 1} · ${addDays(state.startDate, dayIdx)}</span>
          <span>返程 → ${escapeHtml(origin.name)}</span>
        </div>
        <p>${escapeHtml(lastSeg.from.name)} → ${escapeHtml(origin.name)}（推荐 ${escapeHtml(
      lastSeg.recommended.name
    )}，最低 ¥${eff.price.toLocaleString()} · ${escapeHtml(eff.label)}）</p>
      </div>
    `);
  }

  itinDaysEl.innerHTML = dayCards.join("");

  itinDaysEl.querySelectorAll(".btn-day-route").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rec = allDaySchedules[Number(btn.dataset.schedIdx)];
      if (!rec) return;
      itinDaysEl.querySelectorAll(".btn-day-route").forEach((b) => b.classList.toggle("active", b === btn));
      drawDayRouteOnMap(rec.sched, rec.dayNum);
    });
  });

  itinDaysEl.querySelectorAll(".btn-apply-rec-days").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const cid = btn.dataset.cityId;
      const recDays = Number(btn.dataset.recDays);
      if (cid && recDays > 0) {
        state.customDays[cid] = recDays;
        recomputePlan(false);
        showToast(`已调整为建议完整天数（${recDays} 天）并重新防疲劳排期`);
      }
    });
  });

  itinDaysEl.querySelectorAll(".csf-hotel-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      setSelectedHotel(sel.dataset.cityId, sel.value);
    });
  });

  itinDaysEl.querySelectorAll(".csf-locate-hotel-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = cityById.get(btn.dataset.cityId);
      const h = c ? getSelectedHotel(c) : null;
      if (c && h) focusStayFoodOnMap(c, "hotel", h);
    });
  });
}

// ==================== 比价与多引擎实时查价直达页 ====================
async function querySegmentLive(seg, force = false) {
  if (IS_FILE_PROTOCOL) {
    throw new Error("当前为直接双击 index.html 打开（file://），请双击「启动旅行知识库.bat」开启本地后端后即可拉取实时机票");
  }
  const key = segKey(seg);
  const res = await fetchCascadingFlights(seg.from.iata, seg.to.iata, seg.date, force);
  state.liveFlights[key] = res;
  await refreshCacheStats();
  renderRouteArcs(false);
  renderPlannerPanel();
  renderTransportPanel();
  return res;
}

async function fetchAllSegmentsLive() {
  if (!state.lastPlan || state.lastPlan.segments.length === 0) {
    return showToast("请先添加至少 1 个目的地");
  }
  const btn = document.getElementById("btn-fetch-all-live");
  btn.disabled = true;
  btn.textContent = "正在按序拉取全程实时机票...";

  let liveHits = 0;
  let cacheHits = 0;
  let staleHits = 0;
  try {
    for (const seg of state.lastPlan.segments) {
      const res = await querySegmentLive(seg, false);
      if (res.status === "live") liveHits++;
      else if (res.status === "cached_today") cacheHits++;
      else if (res.status === "stale_cache") staleHits++;
    }
    if (liveHits + cacheHits + staleHits === 0) {
      showToast("未拉取到实时报价：请先在下方配置至少 1 个免费 API Key");
      document.getElementById("api-config-panel").open = true;
    } else {
      showToast(`查询完成：实时 ${liveHits} 段 · 当日缓存 ${cacheHits} 段 · 历史兜底 ${staleHits} 段`);
    }
  } catch (err) {
    showToast(`查询出错：${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = "一键拉取全程实时机票";
  }
}

function renderTransportPanel() {
  const container = document.getElementById("transport-segments");
  if (!state.lastPlan || state.lastPlan.segments.length === 0) {
    container.innerHTML = `<div class="muted-text" style="padding:16px 8px;text-align:center;">请先在「探索」或地图中选择至少 1 个目的地，系统将自动拆解每一段最优交通方式并支持多引擎实时查价。</div>`;
    return;
  }

  container.innerHTML = state.lastPlan.segments
    .map((seg, idx) => {
      const key = segKey(seg);
      const live = state.liveFlights[key];

      let liveBlockHtml = "";
      if (live && live.offers && live.offers.length > 0) {
        const best = live.offers[0];
        const isStale = live.status === "stale_cache";
        const sortMode = state.flightSort[key] || "price";
        const hasDirect = live.offers.some((o) => o.stops === 0);

        let displayedOffers = live.offers.slice();
        if (sortMode === "nonstop") {
          displayedOffers = displayedOffers.filter((o) => o.stops === 0);
        } else if (sortMode === "duration") {
          displayedOffers.sort((a, b) => (a.durationMin || 99999) - (b.durationMin || 99999));
        }

        const segLinks = buildBookingLinks(seg.from, seg.to, seg.date);
        const insights = live.priceInsights;
        let insightHtml = "";
        if (insights && insights.typicalLow && insights.typicalHigh) {
          const lvlMap = {
            low: { text: "低于常规价 · 值得入手", cls: "lvl-low" },
            typical: { text: "处于常规价格区间", cls: "lvl-typical" },
            high: { text: "高于常规价 · 建议微调日期或对比周边枢纽", cls: "lvl-high" }
          };
          const meta = lvlMap[insights.level] || lvlMap.typical;
          insightHtml = `
            <div class="price-insight-bar ${meta.cls}">
              <span>历史常规区间 <strong>¥${insights.typicalLow.toLocaleString()}–¥${insights.typicalHigh.toLocaleString()}</strong></span>
              <span class="insight-pill">${meta.text}</span>
            </div>
          `;
        }

        const allRowsHtml =
          displayedOffers.length === 0
            ? `<div class="muted-text" style="padding:8px;text-align:center;">当日暂未查到直飞航班，请切换「按低价」查看中转方案。</div>`
            : displayedOffers
                .map((o, i) => {
                  const legs = Array.isArray(o.legs) ? o.legs : [];
                  const layovers = Array.isArray(o.layovers) ? o.layovers : [];
                  const dayTag = o.dayOffset > 0 ? `<span class="day-offset-tag">+${o.dayOffset}天</span>` : "";
                  const apPair = o.depAirport && o.arrAirport ? `${o.depAirport}→${o.arrAirport}` : "";
                  const priceLabel =
                    typeof o.price === "number" && o.price > 0
                      ? `<strong class="offer-price-val">¥${o.price.toLocaleString()}</strong>`
                      : `<span class="offer-price-unpriced">官网查价</span>`;

                  const legsTimelineHtml =
                    legs.length > 0
                      ? legs
                          .map((leg, lIdx) => {
                            const lay = layovers[lIdx];
                            const layHtml = lay
                              ? `<div class="layover-bar ${lay.minutes >= 300 ? "long" : ""}">
                                   <span>中转 · ${escapeHtml(lay.airportName || lay.airport)} (${escapeHtml(lay.airport)})</span>
                                   <strong>停留 ${escapeHtml(lay.duration || "--")}${lay.minutes >= 360 ? " · 长中转" : ""}</strong>
                                 </div>`
                              : "";
                            return `
                              <div class="leg-item">
                                <div class="leg-head">
                                  <strong>第 ${lIdx + 1} 程 · ${escapeHtml(leg.airline)} ${escapeHtml(leg.flightNo || "")}</strong>
                                  <span class="leg-dur">${escapeHtml(leg.duration || "")}</span>
                                </div>
                                <div class="leg-times">
                                  <span><b>${escapeHtml(leg.depTime)}</b> ${escapeHtml(leg.depAirportName)} (${escapeHtml(leg.depAirport)})</span>
                                  <span class="leg-arrow">→</span>
                                  <span><b>${escapeHtml(leg.arrTime)}</b> ${escapeHtml(leg.arrAirportName)} (${escapeHtml(leg.arrAirport)})</span>
                                </div>
                                <div class="leg-specs">
                                  ${leg.aircraft ? `<span class="spec-chip">机型 ${escapeHtml(leg.aircraft)}</span>` : ""}
                                  ${leg.legroom ? `<span class="spec-chip">腿部空间 ${escapeHtml(leg.legroom)}</span>` : ""}
                                  ${leg.depDate ? `<span class="spec-chip">${escapeHtml(leg.depDate)}</span>` : ""}
                                </div>
                              </div>
                              ${layHtml}
                            `;
                          })
                          .join("")
                      : `<div class="muted-text">航班号：${escapeHtml(o.flightNos || o.flightNo || "见官网")} · ${escapeHtml(o.depTime || "--")} → ${escapeHtml(o.arrTime || "--")}</div>`;

                  const co2Text =
                    o.co2Kg != null
                      ? `<span class="spec-chip ${o.co2DiffPct != null && o.co2DiffPct <= 0 ? "spec-eco" : ""}">碳排 ${o.co2Kg} kg CO₂${
                          o.co2DiffPct != null ? ` (${o.co2DiffPct > 0 ? `+${o.co2DiffPct}` : o.co2DiffPct}%)` : ""
                        }</span>`
                      : "";

                  const gfUrl = o.googleFlightsUrl || segLinks.googleFlights;
                  return `
                    <details class="offer-card ${i === 0 && sortMode === "price" ? "is-cheapest" : ""}" data-seg-idx="${idx}" data-offer-idx="${i}">
                      <summary class="offer-row">
                        <div class="offer-main">
                          <div class="offer-title-line">
                            <strong>#${i + 1} ${escapeHtml(o.airline)} ${escapeHtml(o.flightNos || o.flightNo || "")}</strong>
                            ${o.isBest ? `<span class="best-flight-tag">推荐</span>` : ""}
                          </div>
                          <div class="muted-text offer-sub-line">
                            ${escapeHtml(o.depTime || "--")} → ${escapeHtml(o.arrTime || "--")}${dayTag}
                            ${apPair ? ` · ${escapeHtml(apPair)}` : ""}
                            · ${escapeHtml(o.duration || "")}
                            · ${o.stops === 0 ? "直飞" : `${o.stops}中转`}
                          </div>
                        </div>
                        <div class="offer-right">
                          ${priceLabel}
                          <span class="offer-expand-hint">详情 ▾</span>
                        </div>
                      </summary>
                      <div class="offer-detail-body">
                        <div class="leg-timeline">${legsTimelineHtml}</div>
                        <div class="offer-meta-chips">
                          ${co2Text}
                          <span class="spec-chip">数据源：${escapeHtml(o.provider || "Google Flights")}</span>
                        </div>
                        <div class="offer-detail-links">
                          <a class="ext-link" href="${gfUrl}" target="_blank" rel="noopener">Google Flights 订票/全量</a>
                          <a class="ext-link skyscanner" href="${segLinks.skyscanner}" target="_blank" rel="noopener">Skyscanner 比价</a>
                          <a class="ext-link" href="${segLinks.trip}" target="_blank" rel="noopener">Trip.com</a>
                          ${o.airlineUrl ? `<a class="ext-link" href="${escapeHtml(o.airlineUrl)}" target="_blank" rel="noopener">航司信息</a>` : ""}
                        </div>
                      </div>
                    </details>
                  `;
                })
                .join("");

        const pricedCount = live.offers.filter((o) => typeof o.price === "number" && o.price > 0).length;
        const unpricedCount = live.offers.length - pricedCount;
        liveBlockHtml = `
          <div class="live-offer-box ${isStale ? "stale" : ""}">
            <div class="live-offer-top">
              <div>
                <span class="mini-tag ${isStale ? "" : "visa-good"}">${escapeHtml(live.sourceLabel)}</span>
                <div class="muted-text" style="margin-top:3px;">最低：${escapeHtml(best.airline)} ${escapeHtml(
          best.flightNos || best.flightNo || ""
        )} (${escapeHtml(best.depTime || "--")}→${escapeHtml(best.arrTime || "--")}${
          best.depAirport && best.arrAirport ? ` · ${best.depAirport}→${best.arrAirport}` : ""
        } · ${best.stops === 0 ? "直飞" : `${best.stops}中转`})</div>
              </div>
              <div class="live-price-big">¥${best.price.toLocaleString()}</div>
            </div>
            ${insightHtml}
            <details class="all-offers-details" open>
              <summary>全部 ${live.offers.length} 条航班（点击任意航班展开机型/中转/机场详情）</summary>
              <div class="offer-filter-bar" data-seg-key="${escapeHtml(key)}">
                <button class="offer-sort-btn ${sortMode === "price" ? "active" : ""}" data-sort="price">按最低价</button>
                <button class="offer-sort-btn ${sortMode === "duration" ? "active" : ""}" data-sort="duration">按最短耗时</button>
                <button class="offer-sort-btn ${sortMode === "nonstop" ? "active" : ""}" data-sort="nonstop" ${hasDirect ? "" : "title='当日公开页暂无直飞'"}>仅看直飞</button>
              </div>
              <div class="offer-table">${allRowsHtml}</div>
              <div class="offer-foot-note">
                已解析公开首屏全部 ${pricedCount} 条实时报价${unpricedCount > 0 ? ` + ${unpricedCount} 条官网查价班次` : ""}；更多航司组合可
                <a href="${best.googleFlightsUrl || segLinks.googleFlights}" target="_blank" rel="noopener">在 Google Flights 打开全量日历 ↗</a>
              </div>
            </details>
          </div>
        `;
      } else if (live && live.status === "unavailable") {
        const reasons = (live.attempts || []).map((a) => `${a.provider}:${a.error}`).join("；");
        liveBlockHtml = `
          <div class="muted-text" style="padding:7px 9px;background:rgba(244,63,94,0.08);border:1px solid rgba(244,63,94,0.28);border-radius:6px;">
            实时引擎未返回报价（${escapeHtml(reasons || "请配置至少 1 个 API Key")}），当前展示下方<strong>模型参考价</strong>。
          </div>
        `;
      }

      const modesHtml = seg.options
        .map((opt) => {
          const isBest = opt.type === seg.recommended.type;
          return `
            <div class="mode-row ${isBest ? "best" : ""}">
              <div>
                <strong style="font-size:12.5px;">${escapeHtml(opt.name)}</strong>
                <span class="mini-tag" style="margin-left:5px;">${escapeHtml(opt.badge)}</span>
                <div class="muted-text">门到门约 ${opt.durationHrs} 小时 · 碳排 ${opt.co2Kg} kg CO₂</div>
              </div>
              <div style="text-align:right;">
                <div class="mode-price">参考 ¥${opt.estPrice.toLocaleString()}</div>
                <div class="muted-text" style="font-size:10.5px;">区间 ¥${opt.estRange[0]}-${opt.estRange[1]}</div>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="seg-card" data-seg-idx="${idx}">
          <div class="seg-header">
            <div>
              <div class="seg-route-title">第 ${idx + 1} 段：${escapeHtml(seg.from.name)} (${seg.from.iata}) → ${escapeHtml(
        seg.to.name
      )} (${seg.to.iata})</div>
              <div class="seg-meta">${seg.date} · 大圆距离 ${seg.distKm.toLocaleString()} km · ${escapeHtml(seg.seasonLabel)}</div>
            </div>
            <button class="btn small secondary seg-live-btn" data-seg-idx="${idx}" title="按序调用已配置引擎查询实时最低价">
              ${live && live.offers?.length ? "刷新实价" : "查实时价"}
            </button>
          </div>

          ${liveBlockHtml}

          <div class="mode-list">${modesHtml}</div>

          <div class="deep-links">
            <a class="ext-link skyscanner" href="${seg.links.skyscanner}" target="_blank" rel="noopener">Skyscanner 查实价</a>
            <a class="ext-link" href="${seg.links.googleFlights}" target="_blank" rel="noopener">Google Flights</a>
            <a class="ext-link" href="${seg.links.rome2rio}" target="_blank" rel="noopener">Rome2Rio(含火车)</a>
            <a class="ext-link" href="${seg.links.trip}" target="_blank" rel="noopener">Trip.com</a>
            ${
              seg.links.rail12306
                ? `<a class="ext-link" href="${seg.links.rail12306}" target="_blank" rel="noopener">12306 高铁</a>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".offer-filter-bar").forEach((bar) => {
    const sk = bar.dataset.segKey;
    bar.querySelectorAll(".offer-sort-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.flightSort[sk] = btn.dataset.sort;
        renderTransportPanel();
      });
    });
  });

  // 点击任意航班展开详情时，同步在地图实时绘制该航班的真实逐程中转大圆航线
  container.querySelectorAll(".offer-card").forEach((card) => {
    card.addEventListener("toggle", () => {
      const sIdx = Number(card.dataset.segIdx);
      const oIdx = Number(card.dataset.offerIdx);
      const seg = state.lastPlan?.segments?.[sIdx];
      if (!seg) return;
      if (card.open) {
        // 手风琴效果：收起同段其他已展开航班，避免地图重叠
        container.querySelectorAll(".offer-card[open]").forEach((other) => {
          if (other !== card) other.open = false;
        });
        const sk = segKey(seg);
        const live = state.liveFlights[sk];
        if (!live?.offers?.length) return;
        const sortMode = state.flightSort[sk] || "price";
        let list = live.offers.slice();
        if (sortMode === "nonstop") list = list.filter((o) => o.stops === 0);
        else if (sortMode === "duration") list.sort((a, b) => (a.durationMin || 99999) - (b.durationMin || 99999));
        const offer = list[oIdx];
        if (offer) {
          drawFlightItineraryOnMap(seg, offer);
          const legCodes = offer.legs?.length
            ? [offer.legs[0].depAirport, ...offer.legs.map((l) => l.arrAirport)].filter(Boolean).join(" → ")
            : `${seg.from.iata} → ${seg.to.iata}`;
          showToast(`已在地图绘出真实航线：${offer.airline} ${offer.flightNos || offer.flightNo || ""}（${legCodes}）`);
        }
      } else {
        if (!container.querySelector(".offer-card[open]")) {
          selectedFlightLayer.clearLayers();
          if (!map.hasLayer(routeLayer)) routeLayer.addTo(map);
        }
      }
    });
  });

  container.querySelectorAll(".seg-live-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const idx = Number(btn.dataset.segIdx);
      const seg = state.lastPlan.segments[idx];
      const alreadyHas = Boolean(state.liveFlights[segKey(seg)]?.offers?.length);
      btn.disabled = true;
      btn.textContent = "查询中...";
      try {
        const res = await querySegmentLive(seg, alreadyHas);
        if (res.status === "live") showToast(`已更新 ${seg.from.name}→${seg.to.name} 实时最低价 ¥${res.lowestPrice}`);
        else if (res.status === "cached_today") showToast(`命中当日缓存（0 额度消耗）：最低 ¥${res.lowestPrice}`);
        else if (res.status === "stale_cache") showToast(`实时拉取失败，已使用 ${res.fetchedDate} 历史缓存`);
        else showToast("暂无实时报价，请展开上方配置至少 1 个免费 API Key");
      } catch (err) {
        showToast(err.message);
      }
    });
  });
}

// ==================== 后端配置与缓存状态同步 ====================
const IS_FILE_PROTOCOL = window.location.protocol === "file:";

async function syncBackendConfigUI() {
  if (IS_FILE_PROTOCOL) {
    const sum = document.getElementById("api-configured-summary");
    if (sum) sum.textContent = "需通过启动脚本开启";
    const status = document.getElementById("api-save-status");
    if (status) status.textContent = "当前为双击 index.html 离线打开模式；如需启用本地多引擎实时机票代理，请双击同目录下的「启动旅行知识库.bat」。";
    return;
  }
  try {
    const cfg = await fetchBackendConfig();
    if (!cfg) return;
    state.backendConfig = cfg;

    const orderVal = cfg.order.join(",");
    const orderSel = document.getElementById("provider-order");
    if ([...orderSel.options].some((o) => o.value === orderVal)) {
      orderSel.value = orderVal;
    }

    const activeCount = ["google_web", "serpapi", "rapidapi"].filter((k) => cfg.configured[k]).length;
    document.getElementById("api-configured-summary").textContent =
      activeCount > 1 ? `已启用免Key + ${activeCount - 1}个备用` : "免Key引擎已就绪 ✓";
    document.getElementById("api-configured-summary").classList.toggle("visa-good", activeCount > 0);

    ["google_web", "serpapi", "rapidapi"].forEach((k) => {
      const b = document.getElementById(`badge-${k}`);
      if (!b) return;
      b.textContent = k === "google_web" ? "已内置 ✓" : cfg.configured[k] ? "已配置 ✓" : "未配置";
      b.classList.toggle("visa-good", Boolean(cfg.configured[k]));
    });
  } catch {
    // fallback if running without server.py
  }
}

async function refreshCacheStats() {
  if (IS_FILE_PROTOCOL) {
    const pill = document.getElementById("cache-stats-pill");
    if (pill) pill.textContent = "离线直开模式（双击 .bat 启用实时代理）";
    return;
  }
  try {
    const stats = await fetchCacheStats();
    if (!stats) return;
    document.getElementById(
      "cache-stats-pill"
    ).textContent = `当日缓存 ${stats.todayCachedRoutes} 条 · 历史共 ${stats.totalCachedRoutes} 条`;
  } catch {
    // ignore
  }
}

// ==================== 趣味工坊 ====================
function renderCivilizationTrails() {
  const wrap = document.getElementById("trails-list");
  wrap.innerHTML = CIVILIZATION_TRAILS.map(
    (t) => `
      <div class="trail-item" data-trail-id="${t.id}">
        <div class="trail-title">
          <span class="trail-dot" style="background:${t.color};"></span>
          <span>${escapeHtml(t.name)}</span>
        </div>
        <div class="muted-text" style="margin-top:3px;">${escapeHtml(t.subtitle)}</div>
        <div class="muted-text" style="margin-top:4px;color:var(--ink-secondary);">${escapeHtml(t.note)}</div>
      </div>
    `
  ).join("");

  wrap.querySelectorAll(".trail-item").forEach((el) => {
    el.addEventListener("click", () => {
      const trail = CIVILIZATION_TRAILS.find((t) => t.id === el.dataset.trailId);
      if (!trail) return;
      state.originId = trail.cityIds[0];
      state.selectedIds = trail.cityIds.slice(1);
      state.tripType = "oneway";
      document.getElementById("origin-select").value = state.originId;
      document.getElementById("trip-type").value = "oneway";
      recomputePlan(true, trail.color);
      showToast(`已点亮「${trail.name}」并载入行程规划器`);
    });
  });
}

function runDestinyCompass(randomOnly = false) {
  const month = Number(document.getElementById("compass-month").value);
  const vibe = document.getElementById("compass-vibe").value;
  const out = document.getElementById("compass-result");

  let pool = [...CITIES].filter((c) => c.id !== state.originId);
  if (vibe === "visa_free") pool = pool.filter((c) => isVisaEasy(c));

  let picks = [];
  if (randomOnly) {
    const picked = pool[Math.floor(Math.random() * pool.length)];
    picks = picked ? [picked] : [];
  } else {
    picks = pool
      .map((c) => {
        let score = c.rating * 10;
        if (month > 0 && c.bestMonths.includes(month)) score += 16;
        if (vibe !== "visa_free" && c.scores[vibe]) score += c.scores[vibe] * 4;
        return { city: c, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.city);
  }

  if (picks.length === 0) {
    out.innerHTML = `<div class="muted-text">没有找到匹配的城市。</div>`;
    return;
  }

  out.innerHTML = picks
    .map(
      (c) => `
      <div class="stop-item" style="cursor:pointer;" data-pick-id="${c.id}">
        <div>
          <strong>${escapeHtml(c.name)}</strong> <span class="muted-text">${escapeHtml(c.country)} · ${c.rating}分</span>
          <div class="muted-text">${escapeHtml(c.summary)}</div>
        </div>
        <button class="btn small primary" data-pick-id="${c.id}">查看</button>
      </div>
    `
    )
    .join("");

  out.querySelectorAll("[data-pick-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openCityDetail(el.dataset.pickId, true);
    });
  });

  if (randomOnly && picks[0]) {
    openCityDetail(picks[0].id, true);
    showToast(`命运罗盘为你指向了：${picks[0].name}！`);
  }
}

function renderFunTelemetry() {
  const el = document.getElementById("fun-telemetry");
  if (!state.lastPlan) {
    el.innerHTML = `<p class="muted-text">在地图或列表中加入 1 个以上目的地后，这里将实时计算你的飞行里程（占地球赤道周长比例）、最大时差跨度与碳排放估算。</p>`;
    return;
  }

  const plan = state.lastPlan;
  const earthPct = ((plan.totalDistKm / 40075) * 100).toFixed(1);
  const originTz = getTzOffsetHours(plan.orderedCities[0].tz);
  let maxJetlag = 0;
  let maxJetlagCity = plan.orderedCities[0].name;

  plan.orderedCities.forEach((c) => {
    const diff = Math.abs(getTzOffsetHours(c.tz) - originTz);
    const wrapped = diff > 12 ? 24 - diff : diff;
    if (wrapped > maxJetlag) {
      maxJetlag = wrapped;
      maxJetlagCity = c.name;
    }
  });

  const jetlagAdvice =
    maxJetlag <= 2
      ? "几乎无时差，落地即可全速探索。"
      : maxJetlag <= 6
      ? "轻度时差，建议抵达首日多晒自然光、按当地时间就寝。"
      : "跨半球重度时差，建议提前 2 天微调作息，航班上多补水少饮酒。";

  el.innerHTML = `
    <div class="telemetry-strip" style="margin-bottom:8px;">
      <div class="telemetry-box">
        <strong>${earthPct}%</strong>
        <span>绕地球赤道比例</span>
      </div>
      <div class="telemetry-box">
        <strong>${maxJetlag} 小时</strong>
        <span>最大时差(${escapeHtml(maxJetlagCity)})</span>
      </div>
      <div class="telemetry-box">
        <strong>${plan.totalCo2Kg} kg</strong>
        <span>预估交通碳排</span>
      </div>
    </div>
    <p class="muted-text" style="line-height:1.6;"><strong>倒时差建议：</strong>${jetlagAdvice}</p>
  `;
}

// ==================== 导出 Markdown 行程单 ====================
function exportMarkdownItinerary() {
  if (!state.lastPlan) return showToast("请先添加至少一个目的地");
  const plan = state.lastPlan;
  const lines = [
    `# 旅行知识库 · 最优旅行行程单`,
    ``,
    `- **出发城市**：${plan.orderedCities[0].name} (${plan.orderedCities[0].iata})`,
    `- **出发日期**：${state.startDate}`,
    `- **优化顺序**：${plan.fullSequence.map((c) => c.name).join(" → ")}`,
    `- **优化后总航程**：${plan.totalDistKm.toLocaleString()} km`,
    ``,
    `## 城际交通与最低报价`,
    ``
  ];

  plan.segments.forEach((seg, i) => {
    const eff = getEffectiveSegmentPrice(seg);
    lines.push(`${i + 1}. **${seg.from.name} → ${seg.to.name}**（${seg.date} · ${seg.distKm} km）`);
    lines.push(`   - 最低价：¥${eff.price.toLocaleString()}（${eff.label}）`);
    lines.push(
      `   - 实时查价：[Skyscanner](${seg.links.skyscanner}) | [Google Flights](${seg.links.googleFlights}) | [Rome2Rio](${seg.links.rome2rio})`
    );
  });

  lines.push(``, `## 目的地文化笔记与必去景点`, ``);
  plan.orderedCities.slice(1).forEach((c, i) => {
    const days = state.customDays[c.id] || c.daysSuggested;
    lines.push(`### ${i + 1}. ${c.name}（${c.country} · 停留 ${days} 天）`);
    lines.push(`- **签证**：${c.visa}`);
    lines.push(`- **历史脉络**：${c.historyNote}`);
    if (c.stayFood) {
      const sf = c.stayFood;
      const dists = (sf.stay.districts || []).map((d) => `${d.name}（${d.tag}）`).join("、");
      lines.push(`- **住宿选址**：${dists} | 参考价位：经济 ${sf.stay.priceTiers.budget} / 精品 ${sf.stay.priceTiers.mid}`);
      if (sf.stay.hotels?.length) {
        lines.push(`  - 代表酒店：${sf.stay.hotels.map((h) => `${h.name}（${h.tier}·${h.priceHint}）`).join("；")}`);
      }
      if (sf.stay.avoid) lines.push(`  - 选址避坑：${sf.stay.avoid}`);
      lines.push(`- **地道美食**：${(sf.food.dishes || []).map((d) => `${d.name}（${d.price}）`).join("、")} | ${sf.food.budgetText}`);
      if (sf.food.spots?.length) {
        lines.push(`  - 口碑食肆：${sf.food.spots.map((s) => `${s.name}（${s.type}·${s.price}）`).join("；")}`);
      }
      if (sf.food.tip) lines.push(`  - 用餐贴士：${sf.food.tip}`);
    }
    lines.push(`- **必去景点与重点必看**：`);
    c.attractions.forEach((a) => {
      lines.push(`  - **${a.name}**（${a.score}分）：${a.desc}`);
      if (a.guide?.history) lines.push(`    - 历史渊源：${a.guide.history}`);
      if (a.guide?.highlights?.length) {
        lines.push(`    - 重点必看：${a.guide.highlights.join(" / ")}`);
      }
    });
    if (state.notes[c.id]) lines.push(`- **个人笔记**：${state.notes[c.id]}`);
    lines.push(``);
  });

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `meridian-itinerary-${state.startDate}.md`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("已导出 Markdown 行程单！");
}

// ==================== 初始化与事件绑定 ====================
function init() {
  const originSelect = document.getElementById("origin-select");
  originSelect.innerHTML = CITIES.map(
    (c) => `<option value="${c.id}" ${c.id === state.originId ? "selected" : ""}>${c.name} (${c.iata})</option>`
  ).join("");

  document.getElementById("start-date").value = state.startDate;

  document.getElementById("global-search").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderExploreList();
    renderMapMarkers();
  });

  document.getElementById("era-filter").addEventListener("change", (e) => {
    state.era = e.target.value;
    renderExploreList();
    renderMapMarkers();
  });

  document.getElementById("visa-free-only").addEventListener("change", (e) => {
    state.visaFreeOnly = e.target.checked;
    renderExploreList();
    renderMapMarkers();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderExploreList();
  });

  document.querySelectorAll(".basemap-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.layer;
      if (key === currentBasemapKey) return;
      map.removeLayer(BASEMAPS[currentBasemapKey]);
      BASEMAPS[key].addTo(map);
      currentBasemapKey = key;
      const mapEl = document.getElementById("map");
      mapEl.dataset.basemap = key;
      mapEl.classList.toggle("dark-basemap", key === "dark");
      document.body.dataset.theme = key === "dark" ? "dark" : "light";
      document.querySelectorAll(".basemap-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderMeridianGraticule();
      renderSolarTerminator();
      renderMapMarkers();
      if (state.activeCityId && !document.getElementById("right-drawer").classList.contains("hidden")) {
        openCityDetail(state.activeCityId, false);
      }
    });
  });

  // 黄铜经纬网开关
  const gratBtn = document.getElementById("toggle-graticule-btn");
  if (gratBtn) {
    gratBtn.addEventListener("click", (e) => {
      graticuleVisible = !graticuleVisible;
      e.currentTarget.classList.toggle("active", graticuleVisible);
      renderMeridianGraticule();
      showToast(graticuleVisible ? "已开启黄铜经纬网与回归线刻度" : "已隐藏经纬刻度网");
    });
  }

  // 随机秘境星盘探索按钮
  const serendipityBtn = document.getElementById("btn-serendipity-fly");
  if (serendipityBtn) {
    serendipityBtn.addEventListener("click", () => {
      serendipityBtn.classList.remove("spinning");
      void serendipityBtn.offsetWidth;
      serendipityBtn.classList.add("spinning");
      let pool = CITIES.filter((c) => c.rating >= 8.7 && !serendipityVisited.has(c.id));
      if (pool.length === 0) {
        serendipityVisited.clear();
        pool = CITIES.filter((c) => c.rating >= 8.7);
      }
      const picked = pool[Math.floor(Math.random() * pool.length)] || CITIES[0];
      serendipityVisited.add(picked.id);
      openCityDetail(picked.id, true);
      showToast(`星盘随机秘境 · 已抵达 ${picked.name}（${picked.country} · ${picked.rating.toFixed(1)}分）`);
      setTimeout(() => serendipityBtn.classList.remove("spinning"), 750);
    });
  }

  // 昼夜晨昏线图层切换
  document.getElementById("toggle-terminator-btn").addEventListener("click", (e) => {
    terminatorVisible = !terminatorVisible;
    e.currentTarget.classList.toggle("active", terminatorVisible);
    renderSolarTerminator();
    showToast(terminatorVisible ? "已开启实时地球昼夜晨昏线图层" : "已关闭昼夜晨昏线图层");
  });

  // 一键沉浸全屏地图视角
  document.getElementById("toggle-immersive-btn").addEventListener("click", (e) => {
    const leftDrawer = document.getElementById("left-drawer");
    const rightDrawer = document.getElementById("right-drawer");
    const isNowImmersive = !leftDrawer.classList.contains("collapsed");
    leftDrawer.classList.toggle("collapsed", isNowImmersive);
    document.body.classList.toggle("left-collapsed", isNowImmersive);
    if (isNowImmersive) {
      rightDrawer.classList.add("hidden");
      document.body.classList.remove("right-open");
    }
    e.currentTarget.classList.toggle("active", isNowImmersive);
  });

  document.getElementById("btn-flythrough").addEventListener("click", startFlythrough);
  document.getElementById("btn-stop-flythrough").addEventListener("click", stopFlythrough);

  document.getElementById("toggle-left-btn").addEventListener("click", () => {
    const collapsed = document.getElementById("left-drawer").classList.toggle("collapsed");
    document.body.classList.toggle("left-collapsed", collapsed);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
    });
  });

  document.getElementById("close-right-btn").addEventListener("click", () => {
    document.getElementById("right-drawer").classList.add("hidden");
    document.body.classList.remove("right-open");
    attractionLayer.clearLayers();
  });

  originSelect.addEventListener("change", (e) => {
    state.originId = e.target.value;
    state.selectedIds = state.selectedIds.filter((id) => id !== state.originId);
    recomputePlan(false);
  });

  document.getElementById("start-date").addEventListener("change", (e) => {
    state.startDate = e.target.value || state.startDate;
    recomputePlan(false);
  });

  document.getElementById("opt-mode").addEventListener("change", (e) => {
    state.optMode = e.target.value;
    recomputePlan(false);
  });

  document.getElementById("trip-type").addEventListener("change", (e) => {
    state.tripType = e.target.value;
    recomputePlan(false);
  });

  document.getElementById("pace-mode").addEventListener("change", (e) => {
    state.paceMode = e.target.value;
    renderPlannerPanel();
  });

  document.getElementById("btn-optimize").addEventListener("click", () => {
    if (state.selectedIds.length === 0) return showToast("请先至少选择 1 个想去的城市");
    recomputePlan(true);
    showToast(`已按「${state.optMode === "distance" ? "最短航程" : "最低交通费"}」完成 TSP 2-opt 最优排序！`);
  });

  const autoDaysBtn = document.getElementById("btn-auto-days");
  if (autoDaysBtn) {
    autoDaysBtn.addEventListener("click", () => {
      if (state.selectedIds.length === 0) return showToast("请先至少选择 1 个想去的城市");
      const summary = [];
      state.selectedIds.forEach((id) => {
        const c = cityById.get(id);
        if (!c) return;
        const rec = computeRecommendedFullDays(c, state.paceMode);
        state.customDays[id] = rec;
        summary.push(`${c.name} ${rec}天`);
      });
      recomputePlan(false);
      showToast(`已自动推荐完整天数：${summary.join(" · ")}`);
    });
  }

  document.getElementById("btn-clear-trip").addEventListener("click", () => {
    state.selectedIds = [];
    recomputePlan(false);
    showToast("已清空行程");
  });

  document.getElementById("btn-export-md").addEventListener("click", exportMarkdownItinerary);
  document.getElementById("btn-fetch-all-live").addEventListener("click", fetchAllSegmentsLive);

  // 多引擎配置保存
  document.getElementById("btn-save-apis").addEventListener("click", async () => {
    const order = document.getElementById("provider-order").value.split(",");
    const serpKey = (document.getElementById("serpapi-key")?.value || "").trim();
    const rapidKey = (document.getElementById("rapidapi-key")?.value || "").trim();

    const payload = {
      order,
      serpapi: { apiKey: serpKey || "__KEEP__" },
      rapidapi: { apiKey: rapidKey || "__KEEP__" }
    };
    try {
      await saveBackendConfig(payload);
      const sEl = document.getElementById("serpapi-key");
      const rEl = document.getElementById("rapidapi-key");
      if (sEl) sEl.value = "";
      if (rEl) rEl.value = "";
      document.getElementById("api-save-status").textContent = "已保存至本地后端 data/api_config.json！";
      await syncBackendConfigUI();
      showToast("查价引擎配置已保存");
    } catch (err) {
      document.getElementById("api-save-status").textContent = err.message;
    }
  });

  document.getElementById("btn-clear-apis").addEventListener("click", async () => {
    try {
      await saveBackendConfig({
        order: ["google_web", "serpapi", "rapidapi"],
        serpapi: { apiKey: "" },
        rapidapi: { apiKey: "" }
      });
      document.getElementById("api-save-status").textContent = "已清空全部本地 API Key。";
      await syncBackendConfigUI();
    } catch (err) {
      document.getElementById("api-save-status").textContent = err.message;
    }
  });

  document.getElementById("btn-compass-match").addEventListener("click", () => runDestinyCompass(false));
  document.getElementById("btn-compass-random").addEventListener("click", () => runDestinyCompass(true));

  // 光影追踪 + 典藏封面 3D 微倾物理交互（rAF 节流，杜绝每像素同步重排）
  let activeTiltHero = null;
  let pointerRaf = 0;
  let lastPointerEv = null;
  document.addEventListener("pointermove", (e) => {
    lastPointerEv = e;
    if (pointerRaf) return;
    pointerRaf = requestAnimationFrame(() => {
      pointerRaf = 0;
      const ev = lastPointerEv;
      if (!ev || !ev.target || typeof ev.target.closest !== "function") return;
      const target = ev.target.closest(".detail-hero, .honor-pill, .city-card, .attraction-card");
      if (activeTiltHero && activeTiltHero !== target) {
        activeTiltHero.style.setProperty("--rx", "0deg");
        activeTiltHero.style.setProperty("--ry", "0deg");
        activeTiltHero = null;
      }
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const px = (ev.clientX - rect.left) / Math.max(1, rect.width);
      const py = (ev.clientY - rect.top) / Math.max(1, rect.height);
      target.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      target.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      if (target.classList.contains("detail-hero")) {
        const rx = ((0.5 - py) * 4.2).toFixed(2);
        const ry = ((px - 0.5) * 5.2).toFixed(2);
        target.style.setProperty("--rx", `${rx}deg`);
        target.style.setProperty("--ry", `${ry}deg`);
        activeTiltHero = target;
      }
    });
  }, { passive: true });

  renderTierChips();
  renderRegionChips();
  renderExploreList();
  renderMapMarkers();

  // rAF 节流地图标记刷新与游标坐标更新，保证 60fps 拖拽与缩放流畅度
  let markersRaf = 0;
  const scheduleRenderMarkers = () => {
    if (markersRaf) return;
    markersRaf = requestAnimationFrame(() => {
      markersRaf = 0;
      renderMapMarkers();
    });
  };
  map.on("zoomend moveend", scheduleRenderMarkers);

  let cursorRaf = 0;
  let pendingLatLng = null;
  map.on("mousemove", (e) => {
    pendingLatLng = e.latlng;
    if (cursorRaf) return;
    cursorRaf = requestAnimationFrame(() => {
      cursorRaf = 0;
      if (!pendingLatLng) return;
      const la = pendingLatLng.lat;
      const lo = pendingLatLng.lng;
      const ns = la >= 0 ? "N" : "S";
      const ew = lo >= 0 ? "E" : "W";
      lastCursorCoordText = `${Math.abs(la).toFixed(2)}°${ns}, ${Math.abs(lo).toFixed(2)}°${ew}`;
      const coordSpan = document.querySelector("#lod-hud .cursor-coord");
      if (coordSpan) coordSpan.textContent = lastCursorCoordText;
    });
  });

  // 首帧地图与核心列表渲染完毕后立即揭幕光幕
  requestAnimationFrame(() => {
    document.body.classList.remove("app-booting");
    document.body.classList.add("app-ready");
    const veil = document.getElementById("boot-veil");
    if (veil) setTimeout(() => veil.remove(), 480);
  });

  // 非首屏关键任务延后至浏览器空闲帧，进一步压缩首开耗时
  const runIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60));
  runIdle(() => {
    renderMeridianGraticule();
    renderSolarTerminator();
    renderPlannerPanel();
    renderTransportPanel();
    renderCivilizationTrails();
    renderFunTelemetry();
    syncBackendConfigUI();
    refreshCacheStats();
  });
  setInterval(renderSolarTerminator, 60000 * 5);
}

init();

// Meridian Atlas · 全球旅行知识库核心数据（全量合并全球城市、景点补丁与深度导览库，自动去重）
import { EXTRA_CITIES } from "./cities_extra.js";
import { WORLD_CITIES } from "./cities_world.js";
import { EURASIA_CITIES } from "./cities_eurasia.js";
import { GLOBAL_EXT_CITIES } from "./cities_global_ext.js";
import { BALKAN_EAST_CITIES } from "./cities_balkans_east.js";
import { WORLD_DEEP_CITIES } from "./cities_world_deep.js";
import { GREECE_AND_SPLIT_CITIES } from "./cities_greece_splits.js";
import { EXPANSION_V3_CITIES } from "./cities_expansion_v3.js";
import { ATTRACTIONS_PATCH } from "./attractions_patch.js";
import { ATTRACTIONS_ENRICHED } from "./attractions_enriched.js";
import { ATTRACTIONS_ENRICHED_V2 } from "./attractions_enriched_v2.js";
import { ATTRACTION_GUIDES } from "./attraction_guides.js";
import { ATTRACTION_GUIDES_EXTRA } from "./attraction_guides_extra.js";
import { ATTRACTION_COORDS } from "./attraction_coords.js";
import { ATTRACTIONS_ATOMIC_SPLITS } from "./attractions_atomic_splits.js";
import { CITY_RENAME_MAP, EXISTING_CITY_REHOME, CITY_SPLIT_NEW_CITIES } from "./city_atomic_splits.js";
import { SPLIT_CITY_TOPUPS } from "./split_city_topups.js";
import { CITY_HONORS, ATTRACTION_HONORS_RULES } from "./honors.js";
import { CURATED_PRACTICAL_RULES } from "./attraction_practical.js";
import { buildCityStayFood } from "./city_stay_food.js";
import { buildCityTransit } from "./city_transit.js";

const ALL_GUIDES = { ...ATTRACTION_GUIDES, ...ATTRACTION_GUIDES_EXTRA };

/**
 * 为尚未收入典藏导览表的景点，结合景点类型特征与所属城市历史脉络生成结构化导览（确保全部 728+ 景点均含历史渊源/值得看/重点必看）
 */
function buildStructuredGuide(city, attr) {
  const direct = ALL_GUIDES[attr.name] || (attr.keepGuideFrom ? ALL_GUIDES[attr.keepGuideFrom] : null);
  if (direct) {
    return { ...direct, isCuratedGuide: true };
  }

  const text = `${attr.name} ${attr.desc}`;
  const isMuseum = /博物|美术馆|画廊|科技馆|艺术馆|图书馆|展览|纪念馆|博物馆|Museum|Gallery|Library/i.test(text);
  const isSacred = /寺|庙|教堂|清真寺|神庙|修道院|神社|大佛|石窟|塔|礼拜堂|Cathedral|Temple|Mosque/i.test(text);
  const isRuinsOrPalace = /宫|城堡|城墙|遗址|古城|废墟|陵|金字塔|剧场|要塞|堡垒|广场|Palace|Castle|Ruins/i.test(text);
  const isEng = /桥|铁|缆车|水坝|水利|运河|天文|钟|塔|建筑|实验|飞机|航天|船|汽车|科学|CERN|矿/i.test(text);
  const isNature = /山|湖|海|岛|峡湾|瀑布|火山|冰川|沙漠|公园|森林|悬崖|梯田|沙滩|溶洞|极光|草原|谷/i.test(text);

  const eraMap = {
    ancient: "古典与轴心时代",
    medieval: "中世纪与丝路时代",
    renaissance: "文艺复兴与大航海时代",
    modern: "近现代工业与当代转型期"
  };
  const eraText = (city.era || []).map((e) => eraMap[e]).filter(Boolean).join("、") || "当地历史演进期";
  const bestText = (city.bestMonths || []).slice(0, 4).map((m) => `${m}月`).join("/");

  let history = `作为${city.name}（${city.country}）在「${eraText}」最具代表性的地标之一，${attr.name}紧密嵌入了这座城市的历史脉络：${city.historyNote}`;
  let worthSeeing = `${attr.desc} 建议在${bestText ? `黄金季（${bestText}）` : "光线柔和的清晨或黄昏"}安排充足时间细看其空间层次与周边街区肌理，串联${city.name}「${city.tags.slice(0, 2).join(" / ")}」的整体风貌。`;
  let highlights = [];

  if (isMuseum) {
    highlights = [
      `核心看点：紧扣「${attr.desc.replace(/。$/, "")}」直奔镇馆核心展厅，建议进馆前先领取导览图锁定必看文物/真迹楼层。`,
      `建筑与策展空间：留心观察场馆本身的建筑结构、采光设计与展陈叙事逻辑，很多顶级馆舍本身就是历史建筑或大师杰作。`,
      `实用建议：提前确认官网定时预约与每周闭馆日（欧美多为周一/周二），预留至少 2–3 小时深度慢看，避免走马观花。`
    ];
  } else if (isEng) {
    highlights = [
      `结构与工程看点：重点观察「${attr.desc.replace(/。$/, "")}」背后的材料选择、力学传力路径与当时历史条件下的施工工艺突破。`,
      `全景与细部双视角：先在远景位把握整体几何尺度与周边地形关系，再近距离细看节点构造、铭文或机械运转细节。`,
      `延伸体验：结合${city.name}的科技/工业背景与当地声景（${city.musicVibe}），傍晚华灯初上时往往有截然不同的视觉张力。`
    ];
  } else if (isSacred) {
    highlights = [
      `宗教艺术与建筑核心：重点细看「${attr.desc.replace(/。$/, "")}」，观察穹顶/斗拱/壁画/雕塑如何将神圣空间美学具象化。`,
      `光影与仪式时刻：清晨开门第一波或日落斜光穿透建筑窗洞/门廊时氛围最震撼，顺便留意当地信徒或传统礼仪。`,
      `礼仪与预约提示：注意着装规范（部分教堂/清真寺/寺庙需遮肩过膝或脱鞋），登顶塔楼或核心殿堂常需提前分时段预约。`
    ];
  } else if (isRuinsOrPalace) {
    highlights = [
      `历史现场还原：结合「${attr.desc.replace(/。$/, "")}」，在实景中对照古代防御体系、权力轴线或帝国生活切片。`,
      `细部遗存与制高点：不要只拍正面打卡照，务必寻找城墙/高台/回廊制高点俯瞰全景，并留意石刻、砖铭或修复叠层痕迹。`,
      `避峰策略：热门古迹建议一早入场或选择黄昏闭园前 2 小时，光线柔和且能避开大巴旅行团。`
    ];
  } else if (isNature) {
    highlights = [
      `地貌与自然核心：重点体验「${attr.desc.replace(/。$/, "")}」，留意其背后的地质演化、气候微环境或生态奇观。`,
      `黄金光线与天气窗口：自然景观极度吃光线与能见度，优先卡准日出后 1 小时或日落前 1.5 小时，并提前查好风速/潮汐/云量预报。`,
      `装备与安全：准备防风防晒层、舒适徒步鞋与足够饮水，若涉及高海拔或海上/冰川活动务必跟随正规持证向导。`
    ];
  } else {
    highlights = [
      `核心必体验：围绕「${attr.desc.replace(/。$/, "")}」深入街巷与标志性视角，避开纯游客主街多钻两侧支巷。`,
      `在地生活与味觉：顺路打卡周边高口碑老字号、独立咖啡馆或市集摊档，感受${city.name}最真实的日常脉搏。`,
      `黄昏与夜游氛围：体验「${city.musicVibe}」，很多老城广场、水岸与观景台在蓝调时刻才展现最高颜值。`
    ];
  }

  return { history, worthSeeing, highlights, isCuratedGuide: false };
}

export const REGIONS = {
  all: "全球",
  east_asia: "东亚",
  se_asia: "东南亚与南亚",
  europe: "欧洲",
  mena: "中东中亚与非洲",
  americas: "美洲",
  oceania: "大洋洲"
};

export const ERAS = {
  all: "全部纪元",
  ancient: "古典与轴心时代",
  medieval: "丝路与中世纪",
  renaissance: "文艺复兴与大航海",
  modern: "近现代与未来都市"
};

// 陆路高铁/铁路连通区（同区内且距离 < 1400km 时可对比高铁与机票）
// cn_mainland, japan, europe_west, europe_central, uk, korea, usa_ne, uzbek, india
const BASE_CITIES = [
  // ================= 东亚 =================
  {
    id: "nanjing",
    name: "南京",
    enName: "Nanjing",
    country: "中国",
    region: "east_asia",
    lat: 32.0603,
    lng: 118.7969,
    iata: "NKG",
    tz: "Asia/Shanghai",
    railZone: "cn_mainland",
    rating: 8.9,
    scores: { history: 9.8, nature: 8.2, food: 8.7, value: 9.2, transit: 9.4 },
    era: ["ancient", "medieval", "modern"],
    visa: "国内直达",
    budgetDaily: { low: 280, mid: 620 }, // CNY
    bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "独立民谣 · 李志与先锋书店的梧桐秋夜",
    summary: "六朝古都、十朝都会，一部浓缩的中国南方政权与近现代史活化石。",
    historyNote: "从东吴建业、东晋南渡到明初定都、太平天国与民国首都，南京的城墙与紫金山见证了无数次南北政权的兴衰更迭。梧桐树影下的民国公馆区与明代城砖并置，赋予这座城市极强的时间纵深感与淡淡的沧桑美学。",
    tags: ["六朝古都", "民国建筑", "明城墙", "梧桐大道"],
    daysSuggested: 3,
    attractions: [
      { name: "明孝陵与石象路", lat: 32.0581, lng: 118.8427, score: 9.6, desc: "明太祖朱元璋陵寝，秋日石象路被誉为南京最美600米，奠定明清帝陵规制。" },
      { name: "南京博物院", lat: 32.0411, lng: 118.8249, score: 9.7, desc: "中国三大博物院之一，民国馆与特展馆水准极高，金缕玉衣与竹林七贤砖画必看。" },
      { name: "明城墙（台城-玄武门段）", lat: 32.0631, lng: 118.7955, score: 9.2, desc: "世界现存最长古代城墙，登城俯瞰鸡鸣寺、玄武湖与紫峰大厦的古今同框。" }
    ]
  },
  {
    id: "guangzhou",
    name: "广州",
    enName: "Guangzhou",
    country: "中国",
    region: "east_asia",
    lat: 23.1291,
    lng: 113.2644,
    iata: "CAN",
    tz: "Asia/Shanghai",
    railZone: "cn_mainland",
    rating: 8.8,
    scores: { history: 8.6, nature: 7.5, food: 9.9, value: 9.0, transit: 9.6 },
    era: ["ancient", "medieval", "modern"],
    visa: "国内直达",
    budgetDaily: { low: 300, mid: 680 },
    bestMonths: [10, 11, 12, 1, 2, 3],
    musicVibe: "粤语流行黄金时代 · 珠江夜风与岭南私伙局",
    summary: "两千年从未闭港的海上丝路起点，中国最具烟火气与商业务实精神的南国大都会。",
    historyNote: "自秦代任嚣筑城、汉代南越国起，广州便凭借珠江入海口成为帝国联通印度洋与阿拉伯世界的贸易枢纽。清代“一口通商”的十三行塑造了近代全球白银流动的关键节点，务实、包容、重食的岭南文化至今鲜活。",
    tags: ["海上丝路", "广府美食", "骑楼老街", "南国枢纽"],
    daysSuggested: 3,
    attractions: [
      { name: "陈家祠（广东民间工艺博物馆）", lat: 23.1257, lng: 113.2454, score: 9.5, desc: "岭南建筑装饰艺术巅峰，三雕二塑一铸一画繁复到极致。" },
      { name: "沙面岛", lat: 23.1095, lng: 113.2422, score: 9.0, desc: "近代租界欧陆建筑群与百年古榕树交织的静谧江心岛。" },
      { name: "南越王博物院（王墓展区）", lat: 23.1391, lng: 113.2614, score: 9.4, desc: "岭南规模最大的汉代彩绘石室墓，实证海上丝绸之路早期交流。" }
    ]
  },
  {
    id: "xian",
    name: "西安",
    enName: "Xi'an",
    country: "中国",
    region: "east_asia",
    lat: 34.3416,
    lng: 108.9398,
    iata: "XIY",
    tz: "Asia/Shanghai",
    railZone: "cn_mainland",
    rating: 9.1,
    scores: { history: 9.9, nature: 7.4, food: 9.3, value: 9.3, transit: 9.0 },
    era: ["ancient", "medieval"],
    visa: "国内直达",
    budgetDaily: { low: 260, mid: 580 },
    bestMonths: [3, 4, 5, 9, 10, 11],
    musicVibe: "西北摇滚与秦腔 · 城墙根下的硬核鼓点",
    summary: "十三朝古都长安，欧亚大陆陆上丝绸之路的东方原点。",
    historyNote: "关中盆地“四塞以为固”的地理格局成就了周秦汉唐的大一统帝国气象。盛唐长安曾是百万人口的世界中心，粟特商队、景教徒、遣唐使在此交汇，构成了前现代东亚最具开放性的帝国样本。",
    tags: ["盛唐长安", "丝路起点", "碳水之都", "帝陵群"],
    daysSuggested: 4,
    attractions: [
      { name: "秦始皇帝陵博物院（兵马俑）", lat: 34.3841, lng: 109.2785, score: 9.8, desc: "帝国军工标准化生产的奇迹，千人千面的地下军团。" },
      { name: "陕西历史博物馆", lat: 34.2244, lng: 108.9553, score: 9.7, desc: "“古都明珠，华夏宝库”，何家村窖藏大唐金银器震撼人心。" },
      { name: "西安明城墙与碑林", lat: 34.2546, lng: 108.9531, score: 9.3, desc: "骑行13.7公里完整古城墙，感受古代都城防御体系。" }
    ]
  },
  {
    id: "kyoto",
    name: "京都",
    enName: "Kyoto",
    country: "日本",
    region: "east_asia",
    lat: 35.0116,
    lng: 135.7681,
    iata: "KIX",
    tz: "Asia/Tokyo",
    railZone: "japan",
    rating: 9.6,
    scores: { history: 9.8, nature: 9.1, food: 9.2, value: 7.6, transit: 9.5 },
    era: ["medieval", "renaissance"],
    visa: "需日本签证（电子签/单次）",
    budgetDaily: { low: 650, mid: 1400 },
    bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "尺八与坂本龙一式极简钢琴 · 枯山水雨声",
    summary: "千年平安京，完整保存东亚古典木构美学、禅宗枯山水与侘寂哲学的精神故乡。",
    historyNote: "公元794年仿照唐代长安洛阳营建的平安京，此后千余年为日本皇室与文化中心。从藤原氏贵族美学、室町幕府禅宗枯山水，到幕末维新志士的暗流涌动，京都几乎每一条町屋小巷都叠加着多层历史切片。",
    tags: ["枯山水", "千年木构", "红叶樱花", "侘寂美学"],
    daysSuggested: 4,
    attractions: [
      { name: "伏见稻荷大社", lat: 34.9671, lng: 135.7727, score: 9.5, desc: "绵延整座稻荷山的朱红千本鸟居，清晨登顶避开人潮极具神秘感。" },
      { name: "龙安寺枯山水", lat: 35.0345, lng: 135.7183, score: 9.4, desc: "十五块石头无论从哪个角度看都只能见十四块，禅宗留白哲学的极致。" },
      { name: "清水寺与二三年坂", lat: 34.9949, lng: 135.7850, score: 9.3, desc: "未用一根钉子的悬空木质舞台，俯瞰京都盆地日落。" }
    ]
  },
  {
    id: "tokyo",
    name: "东京",
    enName: "Tokyo",
    country: "日本",
    region: "east_asia",
    lat: 35.6762,
    lng: 139.6503,
    iata: "TYO",
    tz: "Asia/Tokyo",
    railZone: "japan",
    rating: 9.5,
    scores: { history: 8.2, nature: 7.6, food: 9.8, value: 7.4, transit: 9.9 },
    era: ["renaissance", "modern"],
    visa: "需日本签证",
    budgetDaily: { low: 700, mid: 1600 },
    bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "80年代 City Pop · 下北泽 Livehouse 与爵士喫茶",
    summary: "轨道交通精密如机械表、江户下町与赛博霓虹无缝折叠的超密度未来都市。",
    historyNote: "原名江户，1603年德川家康建立幕府后迅速膨胀为百万人口大都市，孕育了浮世绘、歌舞伎等市民文化。明治维新改称东京后，成为东亚现代化与工业精密制造的试验场，也是战后建筑代谢派与亚文化的发源地。",
    tags: ["轨道奇迹", "米其林之都", "二次元与爵士", "建筑巡礼"],
    daysSuggested: 4,
    attractions: [
      { name: "明治神宫与原宿", lat: 35.6764, lng: 139.6993, score: 9.2, desc: "闹市中心由10万棵人工捐赠林木长成的百年森林圣域。" },
      { name: "浅草寺与隅田川", lat: 35.7148, lng: 139.7967, score: 9.0, desc: "江户时代庶民文化中心，远眺晴空塔的古今反差。" },
      { name: "东京国立博物馆（上野）", lat: 35.7188, lng: 139.7765, score: 9.5, desc: "日本历史与东洋美术的最高殿堂，本馆建筑本身即经典。" }
    ]
  },
  {
    id: "seoul",
    name: "首尔",
    enName: "Seoul",
    country: "韩国",
    region: "east_asia",
    lat: 37.5665,
    lng: 126.9780,
    iata: "SEL",
    tz: "Asia/Seoul",
    railZone: "korea",
    rating: 8.6,
    scores: { history: 8.0, nature: 7.8, food: 8.9, value: 8.1, transit: 9.6 },
    era: ["medieval", "modern"],
    visa: "需韩国签证（部分条件简化）",
    budgetDaily: { low: 520, mid: 1150 },
    bestMonths: [4, 5, 9, 10, 11],
    musicVibe: "K-Indie 独立摇滚 · 弘大地下乐队与复古黑胶",
    summary: "朝鲜王朝宫阙与高密度现代设计、咖啡文化碰撞的汉江首都。",
    historyNote: "1394年朝鲜太祖李成桂定都汉阳，背靠北岳山、面朝汉江的风水格局至今清晰。经历战后“汉江奇迹”的压缩式现代化，首尔呈现出高度竞争、审美极致且夜生活极度活跃的东亚都市面貌。",
    tags: ["咖啡之都", "汉江奇迹", "设计建筑", "朝鲜宫阙"],
    daysSuggested: 3,
    attractions: [
      { name: "景福宫与北村韩屋村", lat: 37.5796, lng: 126.9770, score: 8.9, desc: "朝鲜王朝正宫，背靠青山与现代摩天楼同框。" },
      { name: "东大门设计广场 (DDP)", lat: 37.5665, lng: 127.0090, score: 9.0, desc: "扎哈·哈迪德设计的无柱流线型金属巨构，极具机械未来感。" }
    ]
  },
  {
    id: "hongkong",
    name: "香港",
    enName: "Hong Kong",
    country: "中国香港",
    region: "east_asia",
    lat: 22.3193,
    lng: 114.1694,
    iata: "HKG",
    tz: "Asia/Hong_Kong",
    railZone: "cn_mainland",
    rating: 9.1,
    scores: { history: 8.4, nature: 8.8, food: 9.5, value: 7.0, transit: 9.8 },
    era: ["modern"],
    visa: "港澳通行证+有效签注",
    budgetDaily: { low: 600, mid: 1500 },
    bestMonths: [10, 11, 12, 1, 2, 3],
    musicVibe: "王家卫电影原声 · Beyond 与维港霓虹爵士",
    summary: "垂直折叠的金融自由港，半小时即可从摩天丛林切换至离岛山海麦理浩径。",
    historyNote: "1842年后作为自由贸易港崛起，成为连接中国内地与全球资本、航运与文化的超级接口。极高密度的人口催生了独特的立体交通网络、茶餐厅快节奏文化与黄金时代的港片美学。",
    tags: ["维港天际线", "麦理浩径", "金融自由港", "港片美学"],
    daysSuggested: 3,
    attractions: [
      { name: "太平山顶与卢吉道", lat: 22.2759, lng: 114.1455, score: 9.6, desc: "世界级城市天际线视角，沿卢吉道步行可无死角俯瞰维多利亚港。" },
      { name: "M+ 视觉文化博物馆", lat: 22.3010, lng: 114.1592, score: 9.4, desc: "西九文化区亚洲顶流当代艺术、建筑与设计博物馆。" }
    ]
  },
  {
    id: "taipei",
    name: "台北",
    enName: "Taipei",
    country: "中国台湾",
    region: "east_asia",
    lat: 25.0330,
    lng: 121.5654,
    iata: "TPE",
    tz: "Asia/Taipei",
    railZone: "taiwan",
    rating: 9.0,
    scores: { history: 8.6, nature: 8.4, food: 9.5, value: 8.5, transit: 9.3 },
    era: ["modern"],
    visa: "需对应证件与签注政策",
    budgetDaily: { low: 450, mid: 950 },
    bestMonths: [3, 4, 10, 11, 12],
    musicVibe: "台湾民歌运动 · 滚石唱片与独立乐团草东/告五人",
    summary: "温润细腻的华语人文重镇，博物珍藏、独立书店与夜市人情味交织。",
    historyNote: "从清代艋舺、大稻埕的茶商外贸，到日据时期城建与战后渡海而来的故宫文物与知识分子群落，台北在盆地之中沉淀出松弛、温厚且极具创作活力的公民社会与流行文化土壤。",
    tags: ["故宫博物院", "夜市美食", "人文书店", "火山温泉"],
    daysSuggested: 4,
    attractions: [
      { name: "台北故宫博物院", lat: 25.1024, lng: 121.5485, score: 9.8, desc: "翠玉白菜、肉形石、毛公鼎与历代法书名画的顶级宝库。" },
      { name: "大稻埕与迪化街", lat: 25.0561, lng: 121.5096, score: 9.0, desc: "百年巴洛克骑楼、南北货与老茶行，傍晚在码头看淡水河日落。" }
    ]
  },

  // ================= 东南亚 =================
  {
    id: "singapore",
    name: "新加坡",
    enName: "Singapore",
    country: "新加坡",
    region: "se_asia",
    lat: 1.3521,
    lng: 103.8198,
    iata: "SIN",
    tz: "Asia/Singapore",
    railZone: "malay",
    rating: 9.0,
    scores: { history: 7.8, nature: 9.0, food: 9.3, value: 6.8, transit: 9.9 },
    era: ["modern"],
    visa: "中国护照免签（30天）",
    budgetDaily: { low: 750, mid: 1700 },
    bestMonths: [2, 3, 4, 6, 7, 8],
    musicVibe: "南洋热带电子与爵士 · 滨海湾晚风",
    summary: "马六甲咽喉上的精密城邦国家，将热带雨林生态工程与全球金融秩序结合到极致。",
    historyNote: "1819年莱佛士开埠奠定自由港根基，1965年被迫独立后在李光耀主导下以近乎工程学的理性规划，完成从转口港向亚洲金融、航运与科技中心的跃升，是政治经济学与城市治理的教科书级样本。",
    tags: ["免签直达", "花园城市", "马六甲枢纽", "多元南洋"],
    daysSuggested: 3,
    attractions: [
      { name: "滨海湾花园 (Gardens by the Bay)", lat: 1.2816, lng: 103.8636, score: 9.5, desc: "全球最大无柱玻璃温室云雾林与超级树，生态热力学工程奇观。" },
      { name: "星耀樟宜 (Jewel Changi)", lat: 1.3602, lng: 103.9897, score: 9.2, desc: "40米室内雨漩涡瀑布，重新定义国际航空枢纽。" }
    ]
  },
  {
    id: "bangkok",
    name: "曼谷",
    enName: "Bangkok",
    country: "泰国",
    region: "se_asia",
    lat: 13.7563,
    lng: 100.5018,
    iata: "BKK",
    tz: "Asia/Bangkok",
    railZone: "thailand",
    rating: 8.9,
    scores: { history: 8.7, nature: 7.2, food: 9.6, value: 9.5, transit: 8.2 },
    era: ["renaissance", "modern"],
    visa: "中国护照永久互免签证",
    budgetDaily: { low: 240, mid: 650 },
    bestMonths: [11, 12, 1, 2],
    musicVibe: "泰式迷幻放克 (Molam Funk) · 湄南河夜市声浪",
    summary: "金碧辉煌的南传佛教寺庙与高饱和度街头美食、先锋设计共生的热带魔幻都市。",
    historyNote: "1782年拉玛一世迁都曼谷建立却克里王朝，泰国是东南亚唯一在殖民时代保持形式独立的国家，巧妙周旋于英法殖民帝国之间。因此曼谷保留了极高纯度的王室佛教仪式与极其松弛的市井包容度。",
    tags: ["永久免签", "性价比之王", "街头美食", "湄南河"],
    daysSuggested: 4,
    attractions: [
      { name: "大皇宫与玉佛寺", lat: 13.7500, lng: 100.4913, score: 9.4, desc: "暹罗建筑工艺集大成之作，琉璃瓦与金箔在热带烈日下极其耀眼。" },
      { name: "郑王庙 (Wat Arun)", lat: 13.7437, lng: 100.4889, score: 9.5, desc: "镶嵌中国碎瓷片的高棉式佛塔，日落时分在湄南河对岸观赏绝美。" }
    ]
  },
  {
    id: "siemreap",
    name: "暹粒（吴哥窟）",
    enName: "Siem Reap",
    country: "柬埔寨",
    region: "se_asia",
    lat: 13.3633,
    lng: 103.8564,
    iata: "SAI",
    tz: "Asia/Phnom_Penh",
    railZone: "none",
    rating: 9.4,
    scores: { history: 9.9, nature: 8.5, food: 8.0, value: 9.4, transit: 7.4 },
    era: ["medieval"],
    visa: "落地签 / 电子签（便捷）",
    budgetDaily: { low: 220, mid: 550 },
    bestMonths: [11, 12, 1, 2],
    musicVibe: "热带丛林虫鸣 · 古代高棉石雕的静谧回响",
    summary: "被热带雨林吞噬又重现人间的神王帝国遗迹，人类宗教建筑史的巅峰奇迹。",
    historyNote: "公元9至15世纪高棉帝国依靠精妙的大型水利蓄水系统，在热带丛林中养活了近百万人口，修建了占地数百平方公里的吴哥古迹群。吴哥窟既是印度教毗湿奴神庙，又精准对应春分秋分天文历法。",
    tags: ["吴哥奇迹", "高棉微笑", "丛林古迹", "世界遗产"],
    daysSuggested: 3,
    attractions: [
      { name: "吴哥寺 (Angkor Wat)", lat: 13.4125, lng: 103.8670, score: 9.9, desc: "世界最大宗教建筑群，五座莲花塔倒映在莲花池中的日出是人生必看。" },
      { name: "巴戎寺与塔布茏寺", lat: 13.4412, lng: 103.8589, score: 9.7, desc: "216面“高棉的微笑”与百年木棉树根绞杀石殿的震撼现场。" }
    ]
  },
  {
    id: "kualalumpur",
    name: "吉隆坡",
    enName: "Kuala Lumpur",
    country: "马来西亚",
    region: "se_asia",
    lat: 3.1390,
    lng: 101.6869,
    iata: "KUL",
    tz: "Asia/Kuala_Lumpur",
    railZone: "malay",
    rating: 8.5,
    scores: { history: 7.8, nature: 7.6, food: 9.2, value: 9.3, transit: 8.6 },
    era: ["modern"],
    visa: "中国护照免签（30天）",
    budgetDaily: { low: 260, mid: 600 },
    bestMonths: [5, 6, 7, 12, 1, 2],
    musicVibe: "大马华语流行与南洋爵士 · 双子塔霓虹夜",
    summary: "锡矿贸易起家的多元南洋枢纽，华人、马来、印度三族风味与高性价比奢华酒店的天堂。",
    historyNote: "19世纪因锡矿开采在巴生河与鹅麦河交汇处兴起，华人先贤叶亚来与英国殖民当局共同塑造了早期城市格局。这里是东南亚廉航（亚航）的核心中转站，也是深度体验娘惹与南洋华人史的绝佳入口。",
    tags: ["免签直达", "亚航枢纽", "双子塔", "肉骨茶与娘惹"],
    daysSuggested: 3,
    attractions: [
      { name: "双子塔 (Petronas Towers)", lat: 3.1579, lng: 101.7116, score: 9.1, desc: "融合伊斯兰八角星几何与高强混凝土结构工程的经典双塔。" },
      { name: "黑风洞 (Batu Caves)", lat: 3.2379, lng: 101.6840, score: 8.8, desc: "272级彩虹阶梯直通巨大石灰岩溶洞印度教圣地。" }
    ]
  },
  {
    id: "bali",
    name: "巴厘岛",
    enName: "Bali",
    country: "印度尼西亚",
    region: "se_asia",
    lat: -8.4095,
    lng: 115.1889,
    iata: "DPS",
    tz: "Asia/Makassar",
    railZone: "none",
    rating: 8.9,
    scores: { history: 8.2, nature: 9.5, food: 8.6, value: 8.8, transit: 7.0 },
    era: ["medieval", "modern"],
    visa: "落地签（35美元，便捷）",
    budgetDaily: { low: 320, mid: 950 },
    bestMonths: [5, 6, 7, 8, 9, 10],
    musicVibe: "加美兰铜琴打击乐 · 乌布梯田与海浪白噪音",
    summary: "印度洋上的火山与梯田艺术之岛，伊斯兰群岛中独一无二的印度教文化孤岛。",
    historyNote: "16世纪爪哇满者伯夷王朝覆灭后，大批印度教祭司、贵族与工匠渡海避难至巴厘岛，使这座岛屿保留了极其繁复的木雕、绘画、加美兰音乐与“苏巴克”梯田水利哲学，如今也是全球数字游民的大本营。",
    tags: ["火山日出", "数字游民", "乌布梯田", "冲浪悬崖"],
    daysSuggested: 5,
    attractions: [
      { name: "乌布德格拉朗梯田与圣泉寺", lat: -8.4312, lng: 115.2793, score: 9.2, desc: "世界遗产苏巴克水利系统与神秘的泉水净化仪式。" },
      { name: "乌鲁瓦图断崖庙", lat: -8.8291, lng: 115.0849, score: 9.4, desc: "70米垂直海崖上的印度教神庙，傍晚观看凯卡克火舞。" }
    ]
  },

  // ================= 欧洲 =================
  {
    id: "paris",
    name: "巴黎",
    enName: "Paris",
    country: "法国",
    region: "europe",
    lat: 48.8566,
    lng: 2.3522,
    iata: "PAR",
    tz: "Europe/Paris",
    railZone: "europe_west",
    rating: 9.6,
    scores: { history: 9.8, nature: 7.8, food: 9.6, value: 6.5, transit: 9.5 },
    era: ["medieval", "renaissance", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 950, mid: 2200 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "法式香颂与德彪西印象派钢琴 · 塞纳河左岸爵士",
    summary: "启蒙运动、大革命与现代艺术的策源地，奥斯曼规划下如精密雕塑般的欧洲之都。",
    historyNote: "从罗马吕特斯小岛、中世纪索邦神学院，到1789年巴士底狱一声炮响改写现代政治学，再到19世纪奥斯曼男爵大刀阔斧重塑的放射状林荫大道，巴黎定义了现代民族国家、博物馆制度与先锋艺术范式。",
    tags: ["启蒙与革命", "世界顶级博物馆", "左岸哲学", "塞纳河"],
    daysSuggested: 5,
    attractions: [
      { name: "卢浮宫博物馆", lat: 48.8606, lng: 2.3376, score: 9.9, desc: "从汉谟拉比法典到胜利女神，人类文明史的百科全书级殿堂。" },
      { name: "奥赛博物馆", lat: 48.8600, lng: 2.3266, score: 9.7, desc: "由百年火车站改造，梵高、莫奈、雷诺阿等印象派真迹圣地。" },
      { name: "埃菲尔铁塔与战神广场", lat: 48.8584, lng: 2.2945, score: 9.4, desc: "1889年工业时代钢铁桁架力学美学宣言。" }
    ]
  },
  {
    id: "rome",
    name: "罗马",
    enName: "Rome",
    country: "意大利",
    region: "europe",
    lat: 41.9028,
    lng: 12.4964,
    iata: "ROM",
    tz: "Europe/Rome",
    railZone: "europe_west",
    rating: 9.7,
    scores: { history: 10.0, nature: 7.5, food: 9.5, value: 7.6, transit: 8.5 },
    era: ["ancient", "renaissance"],
    visa: "需申根签证",
    budgetDaily: { low: 820, mid: 1850 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "意大利歌剧咏叹调 · 莫里康内电影配乐",
    summary: "永恒之城，西方罗马法、共和政制、穹顶工程与天主教权力的两千八百年叠加层。",
    historyNote: "从七丘之上的拉丁村落，到横跨地中海的元老院共和国与凯撒帝国，再到文艺复兴与巴洛克教廷中心，罗马几乎是一座露天考古剖面：地下是帝国神庙，地面是巴洛克广场，随处一脚都踩在西方政治与工程史的基石上。",
    tags: ["永恒之城", "古罗马工程", "梵蒂冈", "露天博物馆"],
    daysSuggested: 4,
    attractions: [
      { name: "斗兽场与古罗马广场", lat: 41.8902, lng: 12.4922, score: 9.8, desc: "椭圆拱券力学与帝国公共政治剧场的巅峰遗迹。" },
      { name: "万神殿 (Pantheon)", lat: 41.8986, lng: 12.4769, score: 9.9, desc: "近两千年屹立不倒的43.3米无筋混凝土穹顶，建筑工程史奇迹。" },
      { name: "梵蒂冈博物馆与西斯廷礼拜堂", lat: 41.9065, lng: 12.4536, score: 9.8, desc: "米开朗基罗《创世纪》与拉斐尔《雅典学院》真迹所在地。" }
    ]
  },
  {
    id: "florence",
    name: "佛罗伦萨",
    enName: "Florence",
    country: "意大利",
    region: "europe",
    lat: 43.7696,
    lng: 11.2558,
    iata: "FLR",
    tz: "Europe/Rome",
    railZone: "europe_west",
    rating: 9.5,
    scores: { history: 9.9, nature: 8.2, food: 9.4, value: 7.8, transit: 8.8 },
    era: ["renaissance"],
    visa: "需申根签证",
    budgetDaily: { low: 780, mid: 1750 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "文艺复兴鲁特琴与弦乐四重奏 · 阿诺河日落",
    summary: "文艺复兴的心脏，美第奇银行资本与人文主义艺术共同引爆现代世界的起点。",
    historyNote: "14至16世纪，佛罗伦萨以羊毛纺织与美第奇家族的复式记账银行业积累巨额财富，资助了布鲁内莱斯基、达·芬奇、米开朗基罗与马基雅维利。金融创新与艺术觉醒在此共振，彻底敲碎了中世纪神学铁幕。",
    tags: ["文艺复兴", "美第奇家族", "乌菲兹", "托斯卡纳"],
    daysSuggested: 3,
    attractions: [
      { name: "圣母百花大教堂穹顶", lat: 43.7731, lng: 11.2560, score: 9.8, desc: "布鲁内莱斯基发明人字形砖砌与双壳结构建成的文艺复兴第一穹顶。" },
      { name: "乌菲兹美术馆", lat: 43.7678, lng: 11.2553, score: 9.8, desc: "波提切利《维纳斯的诞生》《春》与达芬奇早期杰作殿堂。" }
    ]
  },
  {
    id: "venice",
    name: "威尼斯",
    enName: "Venice",
    country: "意大利",
    region: "europe",
    lat: 45.4408,
    lng: 12.3155,
    iata: "VCE",
    tz: "Europe/Rome",
    railZone: "europe_west",
    rating: 9.3,
    scores: { history: 9.6, nature: 9.0, food: 8.6, value: 6.4, transit: 8.6 },
    era: ["medieval", "renaissance"],
    visa: "需申根签证",
    budgetDaily: { low: 920, mid: 2100 },
    bestMonths: [4, 5, 9, 10],
    musicVibe: "维瓦尔第《四季》小提琴协奏曲 · 贡多拉水波声",
    summary: "打入数百万根木桩建于泻湖之上的海上共和国，曾垄断东西方香料贸易数百年。",
    historyNote: "西罗马帝国崩溃后难民退入亚得里亚海泻湖，竟建立起延续千年的海洋商业共和国。威尼斯发明了现代专利法、国债制度、检疫隔离（Quarantine）与双年展，也是维瓦尔第的故乡。",
    tags: ["水上迷宫", "海上共和国", "圣马可广场", "玻璃岛"],
    daysSuggested: 2,
    attractions: [
      { name: "圣马可广场与总督宫", lat: 45.4342, lng: 12.3388, score: 9.6, desc: "拜占庭金色马赛克与哥特式海洋帝国权力中枢。" },
      { name: "大运河与里亚托桥", lat: 45.4380, lng: 12.3359, score: 9.4, desc: "乘水上巴士穿越S形主航道，两岸皆是中世纪贵族水宫。" }
    ]
  },
  {
    id: "london",
    name: "伦敦",
    enName: "London",
    country: "英国",
    region: "europe",
    lat: 51.5072,
    lng: -0.1276,
    iata: "LON",
    tz: "Europe/London",
    railZone: "europe_west",
    rating: 9.5,
    scores: { history: 9.6, nature: 8.0, food: 8.5, value: 6.2, transit: 9.6 },
    era: ["medieval", "renaissance", "modern"],
    visa: "需英国签证",
    budgetDaily: { low: 1050, mid: 2400 },
    bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "英伦摇滚 Britpop · Abbey Road 与西区音乐剧",
    summary: "现代议会宪政、工业革命、格林尼治时间与全球金融秩序的锻造炉。",
    historyNote: "从罗马伦蒂尼姆、光荣革命后的议会主权，到19世纪作为日不落帝国与金本位金融心脏，伦敦拥有全球最慷慨的免费国立博物馆体系，也是科学史（皇家学会、牛顿、达尔文、图灵）与摇滚乐的圣地。",
    tags: ["免费顶级博物馆", "西区音乐剧", "工业革命", "泰晤士河"],
    daysSuggested: 5,
    attractions: [
      { name: "大英博物馆", lat: 51.5194, lng: -0.1270, score: 9.9, desc: "罗塞塔石碑、帕特农神庙石雕与两河文明浮雕，免费开放。" },
      { name: "伦敦塔与塔桥", lat: 51.5081, lng: -0.0759, score: 9.3, desc: "征服者威廉始建的诺曼堡垒与维多利亚时代液压开合桥。" },
      { name: "大英图书馆与国王十字", lat: 51.5300, lng: -0.1277, score: 9.4, desc: "珍藏《大宪章》、达芬奇手稿与披头士歌词原稿。" }
    ]
  },
  {
    id: "barcelona",
    name: "巴塞罗那",
    enName: "Barcelona",
    country: "西班牙",
    region: "europe",
    lat: 41.3874,
    lng: 2.1686,
    iata: "BCN",
    tz: "Europe/Madrid",
    railZone: "europe_west",
    rating: 9.4,
    scores: { history: 9.1, nature: 8.8, food: 9.4, value: 7.8, transit: 9.2 },
    era: ["medieval", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 760, mid: 1650 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "西班牙吉他与加泰罗尼亚独立电子 · 地中海阳光",
    summary: "高迪用自然悬链线力学重写建筑语法的地中海阳光之城。",
    historyNote: "加泰罗尼亚首府，中世纪曾为阿拉贡海洋帝国核心。19世纪末塞尔达的八角形街区网格规划与安东尼·高迪的现代主义建筑狂想，让巴塞罗那成为全球工科生与建筑迷的终极朝圣地。",
    tags: ["高迪建筑", "悬链线力学", "地中海阳光", "Tapas"],
    daysSuggested: 4,
    attractions: [
      { name: "圣家堂 (Sagrada Família)", lat: 41.4036, lng: 2.1744, score: 9.9, desc: "高迪运用倒悬链线力学模型设计的百年未完神迹，光影如彩色森林。" },
      { name: "米拉之家与巴特罗之家", lat: 41.3954, lng: 2.1620, score: 9.4, desc: "无直线波浪立面与海洋骨骼幻想。" }
    ]
  },
  {
    id: "vienna",
    name: "维也纳",
    enName: "Vienna",
    country: "奥地利",
    region: "europe",
    lat: 48.2082,
    lng: 16.3738,
    iata: "VIE",
    tz: "Europe/Vienna",
    railZone: "europe_west",
    rating: 9.3,
    scores: { history: 9.6, nature: 8.2, food: 8.6, value: 7.7, transit: 9.6 },
    era: ["renaissance", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 780, mid: 1700 },
    bestMonths: [4, 5, 6, 9, 10, 12],
    musicVibe: "莫扎特、贝多芬、马勒与金色大厅交响乐",
    summary: "哈布斯堡帝国余晖下的世界音乐与哲学之都，咖啡馆里诞生了半部20世纪思想史。",
    historyNote: "作为神圣罗马帝国与奥匈帝国数百年首都，维也纳在1900年前后达到了人类智识密度的惊人高峰：弗洛伊德、维特根斯坦、波普尔、哈耶克、克里姆特与马勒曾同时生活在同一片环城大道内。",
    tags: ["古典音乐圣殿", "维也纳学派", "哈布斯堡", "百年咖啡馆"],
    daysSuggested: 3,
    attractions: [
      { name: "金色大厅与国家歌剧院", lat: 48.2007, lng: 16.3728, score: 9.6, desc: "世界顶级声学设计的交响乐殿堂，站票仅数欧元即可听顶级演出。" },
      { name: "艺术史博物馆 (KHM)", lat: 48.2038, lng: 16.3618, score: 9.7, desc: "哈布斯堡皇家珍藏，勃鲁盖尔《巴别塔》与卡拉瓦乔必看。" }
    ]
  },
  {
    id: "prague",
    name: "布拉格",
    enName: "Prague",
    country: "捷克",
    region: "europe",
    lat: 50.0755,
    lng: 14.4378,
    iata: "PRG",
    tz: "Europe/Prague",
    railZone: "europe_west",
    rating: 9.2,
    scores: { history: 9.5, nature: 8.1, food: 8.5, value: 8.6, transit: 9.3 },
    era: ["medieval", "renaissance"],
    visa: "需申根签证",
    budgetDaily: { low: 550, mid: 1200 },
    bestMonths: [4, 5, 6, 9, 10, 12],
    musicVibe: "德沃夏克《自新大陆》与斯美塔那《伏尔塔瓦河》",
    summary: "二战中奇迹般免遭轰炸的百塔之城，炼金术、哥特尖顶与卡夫卡荒诞文学的迷宫。",
    historyNote: "14世纪查理四世将其打造为神圣罗马帝国黄金首都，16世纪鲁道夫二世更将其变为欧洲炼金术士与天文学家（第谷、开普勒）的神秘学圣地。红瓦屋顶与天文钟下流淌着深沉的波希米亚气质。",
    tags: ["百塔之城", "炼金术与天文钟", "卡夫卡", "中欧性价比"],
    daysSuggested: 3,
    attractions: [
      { name: "布拉格天文钟与老城广场", lat: 50.0870, lng: 14.4208, score: 9.4, desc: "1410年制造的精密机械天文钟，至今仍在运转报时。" },
      { name: "查理大桥与布拉格城堡", lat: 50.0865, lng: 14.4114, score: 9.6, desc: "晨雾中穿越30尊巴洛克圣人雕像石桥，仰望圣维特大教堂。" }
    ]
  },
  {
    id: "athens",
    name: "雅典",
    enName: "Athens",
    country: "希腊",
    region: "europe",
    lat: 37.9838,
    lng: 23.7275,
    iata: "ATH",
    tz: "Europe/Athens",
    railZone: "none",
    rating: 9.1,
    scores: { history: 10.0, nature: 8.4, food: 8.9, value: 8.3, transit: 8.2 },
    era: ["ancient"],
    visa: "需申根签证",
    budgetDaily: { low: 580, mid: 1250 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "爱琴海布祖基琴 (Bouzouki) · 卫城晚风",
    summary: "西方哲学、民主城邦、几何学与悲剧艺术的发源地。",
    historyNote: "公元前5世纪的黄金时代，苏格拉底、柏拉图、亚里士多德、伯里克利与欧几里得先驱们在这座城邦的广场（Agora）辩论政体与宇宙本质。帕特农神庙的视觉矫正黄金比例至今仍是古典建筑教科书。",
    tags: ["轴心文明", "西方哲学起点", "帕特农神庙", "爱琴海门户"],
    daysSuggested: 3,
    attractions: [
      { name: "雅典卫城与帕特农神庙", lat: 37.9715, lng: 23.7257, score: 9.9, desc: "矗立于石灰岩绝壁的古典文明灯塔，柱身带有精妙的微凸视错觉矫正。" },
      { name: "古代市集 (Ancient Agora)", lat: 37.9747, lng: 23.7225, score: 9.2, desc: "苏格拉底日常辩论与雅典公民投票放逐的真实历史现场。" }
    ]
  },
  {
    id: "zurich",
    name: "苏黎世 / 瑞士阿尔卑斯",
    enName: "Zurich",
    country: "瑞士",
    region: "europe",
    lat: 47.3769,
    lng: 8.5417,
    iata: "ZRH",
    tz: "Europe/Zurich",
    railZone: "europe_west",
    rating: 9.2,
    scores: { history: 8.1, nature: 9.9, food: 8.0, value: 5.5, transit: 9.9 },
    era: ["modern"],
    visa: "需申根签证",
    budgetDaily: { low: 1250, mid: 2800 },
    bestMonths: [6, 7, 8, 9, 12, 1, 2],
    musicVibe: "阿尔卑斯山谷回声 · 极简精准的钟表节拍",
    summary: "爱因斯坦的母校 ETH 所在地，中立国金融重镇与阿尔卑斯极致雪山铁路的门户。",
    historyNote: "16世纪慈运理宗教改革重镇，19世纪成为欧洲中立避风港（爱因斯坦在苏黎世联邦理工求学，列宁与乔伊斯也曾旅居于此，达达主义在此诞生）。瑞士国铁 SBB 的准点率与山地齿轨铁路堪称机械工程艺术。",
    tags: ["阿尔卑斯门户", "ETH科学圣地", "齿轨火车", "瑞士金融"],
    daysSuggested: 4,
    attractions: [
      { name: "ETH 苏黎世联邦理工主楼", lat: 47.3763, lng: 8.5476, score: 9.1, desc: "爱因斯坦与20余位诺奖得主母校，露台俯瞰老城与苏黎世湖。" },
      { name: "因特拉肯与少女峰铁路（延伸）", lat: 46.5475, lng: 7.9826, score: 9.8, desc: "凿穿冰川岩壁的百年高山齿轨铁路，直抵海拔3454米欧洲之巅。" }
    ]
  },
  {
    id: "reykjavik",
    name: "雷克雅未克（冰岛）",
    enName: "Reykjavik",
    country: "冰岛",
    region: "europe",
    lat: 64.1466,
    lng: -21.9426,
    iata: "KEF",
    tz: "Atlantic/Reykjavik",
    railZone: "none",
    rating: 9.5,
    scores: { history: 7.9, nature: 10.0, food: 8.1, value: 5.8, transit: 7.2 },
    era: ["medieval", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 1300, mid: 2900 },
    bestMonths: [6, 7, 8, 9, 2, 3],
    musicVibe: "Sigur Rós 后摇与 Björk · 冰川极光下的空灵音墙",
    summary: "亚欧与北美板块撕裂带上的冰火异星，地球上最接近外星地貌的极北之地。",
    historyNote: "公元930年维京定居者在辛格维利尔板块裂谷建立了世界最古老的议会之一（Althing）。近乎100%地热与水电能源自给的冰岛，用极致的荒原美学孕育出举世闻名的后摇滚与先锋电子音乐。",
    tags: ["极光与冰川", "板块大裂谷", "后摇圣地", "地热能源"],
    daysSuggested: 6,
    attractions: [
      { name: "黄金圈与辛格维利尔裂谷", lat: 64.2559, lng: -21.1299, score: 9.5, desc: "双脚跨越亚欧与北美两大地质板块的古老议会遗址。" },
      { name: "杰古沙龙冰河湖与黑沙滩", lat: 64.0784, lng: -16.2306, score: 9.9, desc: "千年蓝冰漂浮出海，玄武岩柱群与北大西洋巨浪拍岸。" }
    ]
  },
  {
    id: "lisbon",
    name: "里斯本",
    enName: "Lisbon",
    country: "葡萄牙",
    region: "europe",
    lat: 38.7223,
    lng: -9.1393,
    iata: "LIS",
    tz: "Europe/Lisbon",
    railZone: "europe_west",
    rating: 9.1,
    scores: { history: 9.2, nature: 8.7, food: 9.1, value: 8.5, transit: 8.7 },
    era: ["renaissance"],
    visa: "需申根签证",
    budgetDaily: { low: 620, mid: 1350 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "法朵 (Fado) 哀歌吉他 · 28路黄色有轨电车叮当声",
    summary: "大航海时代的发令枪与欧亚大陆最西端，洋溢着忧郁法朵与大西洋海风的七丘之城。",
    historyNote: "15世纪末达·伽马与麦哲伦从特茹河口扬帆，开启了第一次真正意义上的全球化。1755年里斯本大地震不仅催生了现代地震工程学，更深刻动摇了欧洲启蒙思想家伏尔泰对“神正论”的哲学信念。",
    tags: ["大航海起点", "陆止于此海始于斯", "法朵音乐", "西欧高性价比"],
    daysSuggested: 3,
    attractions: [
      { name: "贝伦塔与热罗尼莫斯修道院", lat: 38.6916, lng: -9.2160, score: 9.4, desc: "曼努埃尔式航海石雕，绳索与星盘刻进教堂石柱。" },
      { name: "罗卡角 (Cabo da Roca)", lat: 38.7804, lng: -9.4991, score: 9.5, desc: "欧亚大陆最西端悬崖，石碑铭刻“陆止于此，海始于斯”。" }
    ]
  },
  {
    id: "amsterdam",
    name: "阿姆斯特丹",
    enName: "Amsterdam",
    country: "荷兰",
    region: "europe",
    lat: 52.3676,
    lng: 4.9041,
    iata: "AMS",
    tz: "Europe/Amsterdam",
    railZone: "europe_west",
    rating: 9.1,
    scores: { history: 9.0, nature: 8.1, food: 8.2, value: 6.7, transit: 9.7 },
    era: ["renaissance", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 880, mid: 1950 },
    bestMonths: [4, 5, 6, 7, 8, 9],
    musicVibe: "欧洲电音与独立爵士 · 运河单车铃声",
    summary: "现代证券交易所、股份制公司与思想宽容的摇篮，运河与单车织就的水利工程奇迹。",
    historyNote: "17世纪黄金时代，阿姆斯特丹诞生了世界第一家证券交易所与荷属东印度公司（VOC），成为现代资本主义金融体系原型；同时极高的宗教与出版自由庇护了笛卡尔、斯宾诺莎与伦勃朗。",
    tags: ["金融史起点", "梵高与伦勃朗", "运河水利", "单车王国"],
    daysSuggested: 3,
    attractions: [
      { name: "荷兰国立博物馆与梵高博物馆", lat: 52.3600, lng: 4.8852, score: 9.7, desc: "伦勃朗《夜巡》、维米尔《倒牛奶的女仆》与全球最大梵高真迹馆。" },
      { name: "运河环带 (Grachtengordel)", lat: 52.3680, lng: 4.8840, score: 9.3, desc: "17世纪同心圆水利城市规划典范。" }
    ]
  },
  {
    id: "munich",
    name: "慕尼黑",
    enName: "Munich",
    country: "德国",
    region: "europe",
    lat: 48.1351,
    lng: 11.5820,
    iata: "MUC",
    tz: "Europe/Berlin",
    railZone: "europe_west",
    rating: 8.9,
    scores: { history: 8.8, nature: 8.7, food: 8.6, value: 7.5, transit: 9.5 },
    era: ["renaissance", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 780, mid: 1700 },
    bestMonths: [5, 6, 7, 9, 10],
    musicVibe: "巴伐利亚铜管乐与理查·施特劳斯 · 啤酒花园合唱",
    summary: "机械工程迷的天堂——德意志科技博物馆、宝马总部与阿尔卑斯新天鹅堡门户。",
    historyNote: "巴伐利亚公国古都，战后凭借精密制造、汽车工业与慕尼黑工大（TUM）成为德国科技与经济重镇。这里的德意志博物馆收藏着从第一台柴油机、蒸汽机车到航空发动机的完整实物剖面，工科生必逛一整天！",
    tags: ["机械工程圣地", "德意志博物馆", "新天鹅堡门户", "啤酒节"],
    daysSuggested: 3,
    attractions: [
      { name: "德意志博物馆 (Deutsches Museum)", lat: 48.1299, lng: 11.5835, score: 9.8, desc: "世界最大科技与机械工程博物馆，航空、内燃机、机器人与物理实验一网打尽！" },
      { name: "宝马世界与博物馆", lat: 48.1772, lng: 11.5562, score: 9.2, desc: "解构主义建筑与百年动力总成工业设计史。" }
    ]
  },

  // ================= 中东与北非 =================
  {
    id: "istanbul",
    name: "伊斯坦布尔",
    enName: "Istanbul",
    country: "土耳其",
    region: "mena",
    lat: 41.0082,
    lng: 28.9784,
    iata: "IST",
    tz: "Europe/Istanbul",
    railZone: "none",
    rating: 9.6,
    scores: { history: 10.0, nature: 8.7, food: 9.3, value: 8.4, transit: 8.8 },
    era: ["ancient", "medieval", "renaissance"],
    visa: "电子签（在线秒出，约60美元）",
    budgetDaily: { low: 480, mid: 1150 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "土耳其安纳托利亚迷幻摇滚 · 博斯普鲁斯渡轮汽笛与宣礼声",
    summary: "横跨欧亚两洲的君士坦丁堡，罗马、拜占庭与奥斯曼三大帝国的皇冠明珠。",
    historyNote: "地扼黑海与地中海唯一咽喉，公元330年君士坦丁大帝建“新罗马”，此后1100年为拜占庭心脏；1453年奥斯曼苏丹穆罕默德二世攻克此城，直接切断传统陆路香料通道，倒逼西欧开启大航海时代。一座城市就是半部欧亚地缘史。",
    tags: ["欧亚十字路口", "三大帝国古都", "圣索菲亚", "猫之城"],
    daysSuggested: 4,
    attractions: [
      { name: "圣索菲亚大教堂", lat: 41.0086, lng: 28.9802, score: 9.9, desc: "公元537年落成的帆拱穹顶工程奇迹，基督教圣像与伊斯兰书法圆盘共处一室。" },
      { name: "地下水宫 (Basilica Cistern)", lat: 41.0084, lng: 28.9779, score: 9.4, desc: "336根科林斯石柱支撑的拜占庭地下蓄水宫殿，藏有倒置美杜莎石雕。" },
      { name: "博斯普鲁斯海峡渡轮", lat: 41.0177, lng: 28.9720, score: 9.5, desc: "20分钟从欧洲岸航行至亚洲岸，海鸥伴飞，尽览两岸帝国宫殿。" }
    ]
  },
  {
    id: "cairo",
    name: "开罗",
    enName: "Cairo",
    country: "埃及",
    region: "mena",
    lat: 30.0444,
    lng: 31.2357,
    iata: "CAI",
    tz: "Africa/Cairo",
    railZone: "none",
    rating: 9.2,
    scores: { history: 10.0, nature: 8.0, food: 8.2, value: 9.2, transit: 7.0 },
    era: ["ancient", "medieval"],
    visa: "落地签（25美元，便捷）",
    budgetDaily: { low: 260, mid: 720 },
    bestMonths: [10, 11, 12, 1, 2, 3, 4],
    musicVibe: "阿拉伯乌德琴 (Oud) · 乌姆·库勒苏姆与尼罗河夜色",
    summary: "四千五百年金字塔与千塔之城伊斯兰开罗并置，人类文明尺度最震撼的时空折叠。",
    historyNote: "尼罗河三角洲顶点孕育了古王国金字塔巨构，阿拉伯征服后又成长为法蒂玛、马穆鲁克与阿尤布王朝的伊斯兰学术中心。站在吉萨高地，你会直观感受到“人类怕时间，时间怕金字塔”的物理压迫感。",
    tags: ["金字塔奇观", "大埃及博物馆", "尼罗河", "神秘学圣地"],
    daysSuggested: 4,
    attractions: [
      { name: "吉萨金字塔群与狮身人面像", lat: 29.9792, lng: 31.1342, score: 10.0, desc: "古代世界七大奇迹唯一幸存者，精准对齐正北方位。" },
      { name: "大埃及博物馆 (GEM)", lat: 29.9942, lng: 31.1194, score: 9.8, desc: "面向金字塔的新一代考古殿堂，完整展出图坦卡蒙黄金墓葬群。" }
    ]
  },
  {
    id: "petra",
    name: "佩特拉（约旦）",
    enName: "Petra",
    country: "约旦",
    region: "mena",
    lat: 30.3285,
    lng: 35.4444,
    iata: "AMM",
    tz: "Asia/Amman",
    railZone: "none",
    rating: 9.4,
    scores: { history: 9.8, nature: 9.5, food: 8.4, value: 7.8, transit: 6.8 },
    era: ["ancient"],
    visa: "落地签（购 Jordan Pass 可免签证费）",
    budgetDaily: { low: 450, mid: 1050 },
    bestMonths: [3, 4, 5, 9, 10, 11],
    musicVibe: "沙漠贝都因长笛 · 玫瑰峡谷回声",
    summary: "在玫瑰色砂岩绝壁上整块雕凿而出的纳巴泰商道奇迹，失落千年的沙漠之城。",
    historyNote: "公元前4世纪起，纳巴泰人凭借精密的沙漠引水与蓄水陶瓷管网工程，在阿拉伯香料与丝绸商路的交叉点凿出这座宏伟石城，将希腊化柱式美学与闪米特沙漠文明熔于一炉。",
    tags: ["玫瑰古城", "古代沙漠水利", "瓦迪拉姆火星地貌", "世界新七大奇迹"],
    daysSuggested: 3,
    attractions: [
      { name: "蛇道与卡兹尼神殿", lat: 30.3222, lng: 35.4516, score: 9.9, desc: "穿越1.2公里百米深狭窄裂谷，拐角瞬间玫瑰色巨型神殿赫然眼前。" },
      { name: "代尔修道院 (The Monastery)", lat: 30.3385, lng: 35.4310, score: 9.6, desc: "攀登800级岩阶抵达山巅，规模比卡兹尼神殿更为宏伟。" }
    ]
  },
  {
    id: "samarkand",
    name: "撒马尔罕",
    enName: "Samarkand",
    country: "乌兹别克斯坦",
    region: "mena",
    lat: 39.6542,
    lng: 66.9597,
    iata: "SKD",
    tz: "Asia/Samarkand",
    railZone: "uzbek",
    rating: 9.3,
    scores: { history: 9.8, nature: 7.6, food: 8.6, value: 9.5, transit: 8.1 },
    era: ["ancient", "medieval"],
    visa: "中国护照免签（10天/政策宽松）",
    budgetDaily: { low: 200, mid: 520 },
    bestMonths: [4, 5, 9, 10],
    musicVibe: "中亚木卡姆 (Shashmaqam) 与冬不拉 · 蓝瓷穹顶星夜",
    summary: "丝绸之路皇冠上的蓝宝石，粟特商队与帖木儿帝国天文台、蓝瓷建筑的巅峰奇观。",
    historyNote: "古代粟特文明中心，汉唐史书中的“康国”。14世纪帖木儿以此为帝国首都，汇聚波斯、印度与叙利亚顶尖工匠，用青金石般耀眼的釉面瓷砖建起雷吉斯坦广场；其孙乌鲁伯格更在此建起当时世界最精准的巨型六分仪天文台。",
    tags: ["免签丝路", "蓝瓷穹顶", "乌鲁伯格天文台", "超高性价比"],
    daysSuggested: 3,
    attractions: [
      { name: "雷吉斯坦广场 (Registan)", lat: 39.6548, lng: 66.9757, score: 9.9, desc: "三座中世纪神学院围合而成的几何蓝瓷建筑群，夜晚灯光秀宛如天方夜谭。" },
      { name: "乌鲁伯格天文台遗址", lat: 39.6750, lng: 67.0056, score: 9.3, desc: "15世纪地下大理石巨型六分仪轨道，测算恒星年误差仅58秒！" }
    ]
  },
  {
    id: "marrakech",
    name: "马拉喀什",
    enName: "Marrakech",
    country: "摩洛哥",
    region: "mena",
    lat: 31.6295,
    lng: -7.9811,
    iata: "RAK",
    tz: "Africa/Casablanca",
    railZone: "morocco",
    rating: 8.9,
    scores: { history: 9.0, nature: 8.6, food: 8.7, value: 8.8, transit: 7.6 },
    era: ["medieval"],
    visa: "中国护照免签（90天）",
    budgetDaily: { low: 350, mid: 880 },
    bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "北非格纳瓦 (Gnawa) 迷幻鼓点 · 德吉玛广场夜市",
    summary: "阿特拉斯雪山脚下的赭红迷城，香料集市、马赛克庭院与撒哈拉沙漠门户。",
    historyNote: "1070年由柏柏尔阿尔摩拉维德王朝建城，作为跨撒哈拉黄金与盐贸易的北端终点。老城麦地那（Medina）如分形几何般错综复杂，庭院里雅得（Riad）内敛而繁复的泽利吉几何瓷砖是伊斯兰数学美学的直观体现。",
    tags: ["免签北非", "撒哈拉门户", "马约尔蓝", "麦地那迷宫"],
    daysSuggested: 3,
    attractions: [
      { name: "德吉玛广场与老城集市", lat: 31.6258, lng: -7.9891, score: 9.2, desc: "千年不歇的北非说书人、乐手与香料大集市。" },
      { name: "本·约瑟夫神学院", lat: 31.6320, lng: -7.9862, score: 9.4, desc: "雪松木雕、灰泥镂空与马赛克几何对称的极致庭院。" }
    ]
  },
  {
    id: "dubai",
    name: "迪拜",
    enName: "Dubai",
    country: "阿联酋",
    region: "mena",
    lat: 25.2048,
    lng: 55.2708,
    iata: "DXB",
    tz: "Asia/Dubai",
    railZone: "none",
    rating: 8.6,
    scores: { history: 6.8, nature: 7.8, food: 8.8, value: 6.9, transit: 9.6 },
    era: ["modern"],
    visa: "中国护照免签（30天）",
    budgetDaily: { low: 780, mid: 2100 },
    bestMonths: [11, 12, 1, 2, 3],
    musicVibe: "中东未来主义电子乐 · 沙漠摩天楼霓虹",
    summary: "在荒漠海岸用资本与土木工程奇迹拔地而起的全球航空与金融超节点。",
    historyNote: "石油储量远不如阿布扎比的迪拜，被迫提前押注港口贸易、免税区、航空枢纽（阿联酋航空）与旅游奇观。从828米哈利法塔到人工棕榈岛，迪拜是现代金融资本改造极端物理环境的极限实验。",
    tags: ["免签中转", "世界第一高楼", "超级工程", "沙漠奇观"],
    daysSuggested: 3,
    attractions: [
      { name: "哈利法塔与未来博物馆", lat: 25.1972, lng: 55.2744, score: 9.4, desc: "828米超高层风工程奇迹与无柱环面钢结构未来博物馆。" }
    ]
  },

  // ================= 美洲 =================
  {
    id: "newyork",
    name: "纽约",
    enName: "New York",
    country: "美国",
    region: "americas",
    lat: 40.7128,
    lng: -74.0060,
    iata: "NYC",
    tz: "America/New_York",
    railZone: "usa_ne",
    rating: 9.5,
    scores: { history: 8.7, nature: 7.5, food: 9.5, value: 5.8, transit: 9.3 },
    era: ["modern"],
    visa: "需美国 B1/B2 签证",
    budgetDaily: { low: 1350, mid: 3000 },
    bestMonths: [4, 5, 6, 9, 10, 11],
    musicVibe: "哈莱姆爵士、百老汇、地下丝绒与东海岸 Hip-Hop",
    summary: "世界金融霸权（华尔街）、联合国、百老汇与现代主义摩天楼的终极能量场。",
    historyNote: "从荷兰新阿姆斯特丹毛皮贸易站起步，凭伊利运河联通北美腹地与深水良港崛起为“世界之都”。曼哈顿网格街道、大都会博物馆、华尔街与格林威治村爵士俱乐部共同构成了20世纪全球文化与资本的发动机。",
    tags: ["华尔街", "大都会与MoMA", "百老汇", "爵士圣地"],
    daysSuggested: 5,
    attractions: [
      { name: "大都会艺术博物馆 (The Met)", lat: 40.7794, lng: -73.9632, score: 9.9, desc: "与大英、卢浮齐名，整座古埃及丹铎神庙直接搬入玻璃厅。" },
      { name: "华尔街与高线公园", lat: 40.7074, lng: -74.0113, score: 9.2, desc: "全球金融中枢与废弃高架铁路改造的城市更新典范。" }
    ]
  },
  {
    id: "sanfrancisco",
    name: "旧金山 / 硅谷",
    enName: "San Francisco",
    country: "美国",
    region: "americas",
    lat: 37.7749,
    lng: -122.4194,
    iata: "SFO",
    tz: "America/Los_Angeles",
    railZone: "none",
    rating: 9.0,
    scores: { history: 8.2, nature: 9.2, food: 8.9, value: 5.7, transit: 8.0 },
    era: ["modern"],
    visa: "需美国签证",
    budgetDaily: { low: 1300, mid: 2800 },
    bestMonths: [5, 6, 9, 10],
    musicVibe: "60年代迷幻摇滚 · 湾区黑客与嬉皮士精神",
    summary: "淘金热、垮掉的一代、嬉皮士反文化与硅谷大模型革命的奇点湾区。",
    historyNote: "1849年淘金热造就了冒险基因，20世纪60年代的嬉皮士自由精神与斯坦福、仙童半导体的硬核电子工程在此奇异融合，催生了个人电脑、互联网与当今人工智能浪潮。",
    tags: ["硅谷AI奇点", "金门大桥", "斯坦福", "一号公路起点"],
    daysSuggested: 4,
    attractions: [
      { name: "金门大桥与恶魔岛", lat: 37.8199, lng: -122.4783, score: 9.5, desc: "大雾中的国际橙色悬索桥工程丰碑。" },
      { name: "计算机历史博物馆与斯坦福", lat: 37.4143, lng: -122.0774, score: 9.6, desc: "从巴贝奇差分机、ENIAC 到现代芯片的极客朝圣必去之地。" }
    ]
  },
  {
    id: "mexicocity",
    name: "墨西哥城",
    enName: "Mexico City",
    country: "墨西哥",
    region: "americas",
    lat: 19.4326,
    lng: -99.1332,
    iata: "MEX",
    tz: "America/Mexico_City",
    railZone: "none",
    rating: 9.3,
    scores: { history: 9.6, nature: 8.2, food: 9.6, value: 8.9, transit: 8.4 },
    era: ["ancient", "renaissance", "modern"],
    visa: "持有效美/日/申根签免签入境",
    budgetDaily: { low: 380, mid: 900 },
    bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "拉美独立摇滚与玛利亚契 (Mariachi) · 亡灵节狂欢",
    summary: "建于阿兹特克湖心古都遗址之上的高原艺术巨城，美洲文明史最浓郁的混血杰作。",
    historyNote: "前身为阿兹特克水上都城特诺奇蒂特兰，1521年西班牙征服者在神庙废墟上建起巴洛克大教堂。如今这座海拔2240米的巨城拥有全球密度最高的博物馆、弗里达蓝房子与顶级的街头 Taco 宇宙。",
    tags: ["阿兹特克文明", "特奥蒂瓦坎", "人类学博物馆", "美食之都"],
    daysSuggested: 4,
    attractions: [
      { name: "国家人类学博物馆", lat: 19.4260, lng: -99.1863, score: 9.9, desc: "阿兹特克太阳历石与玛雅文明文物，美洲第一博物馆。" },
      { name: "特奥蒂瓦坎日月金字塔", lat: 19.6925, lng: -98.8438, score: 9.7, desc: "沿“亡灵大道”直面两千年前的神秘众神之城。" }
    ]
  },
  {
    id: "cusco",
    name: "库斯科（马丘比丘）",
    enName: "Cusco",
    country: "秘鲁",
    region: "americas",
    lat: -13.5319,
    lng: -71.9675,
    iata: "CUZ",
    tz: "America/Lima",
    railZone: "none",
    rating: 9.6,
    scores: { history: 9.9, nature: 9.9, food: 9.0, value: 8.6, transit: 6.8 },
    era: ["medieval"],
    visa: "持有效美/申根等签有条件免签",
    budgetDaily: { low: 360, mid: 920 },
    bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "安第斯排箫《老鹰之歌》 · 云端雪山风声",
    summary: "安第斯山脉海拔3400米的印加帝国肚脐，通往云端天空之城马丘比丘的门户。",
    historyNote: "印加人没有发明轮子和文字，却用结绳记事（Quipu）与严丝合缝到插不进刀片的多边形抗震巨石砌筑技术，在安第斯绝壁上统治了纵贯四千公里的帝国。马丘比丘的精准冬至天文观测台至今令人叹服。",
    tags: ["天空之城", "印加巨石工程", "安第斯秘境", "南美必去"],
    daysSuggested: 4,
    attractions: [
      { name: "马丘比丘 (Machu Picchu)", lat: -13.1631, lng: -72.5450, score: 10.0, desc: "隐匿于热带云雾林山脊之上的15世纪印加圣城，抗震石构奇迹。" },
      { name: "库斯科十二角石与太阳神殿", lat: -13.5160, lng: -71.9765, score: 9.5, desc: "无灰浆咬合的抗震印加石墙之上直接垒砌着西班牙殖民教堂。" }
    ]
  },
  {
    id: "buenosaires",
    name: "布宜诺斯艾利斯",
    enName: "Buenos Aires",
    country: "阿根廷",
    region: "americas",
    lat: -34.6037,
    lng: -58.3816,
    iata: "BUE",
    tz: "America/Argentina/Buenos_Aires",
    railZone: "none",
    rating: 9.1,
    scores: { history: 8.8, nature: 7.8, food: 9.4, value: 8.4, transit: 8.5 },
    era: ["modern"],
    visa: "需阿根廷签证（持美签可办电子签AVE）",
    budgetDaily: { low: 420, mid: 980 },
    bestMonths: [10, 11, 12, 3, 4],
    musicVibe: "皮亚佐拉新探戈手风琴 · 博尔赫斯的书店迷宫",
    summary: "南美巴黎，博尔赫斯的无限图书馆、探戈手风琴与百年经济周期兴衰的魔幻样本。",
    historyNote: "20世纪初曾是全球最富裕的十大国家之一，宏伟的法意新古典建筑与科隆剧院见证了那段黄金时代；随后百年的通胀与政经震荡，反倒为这座城市注入了深沉的忧郁文学气质与热烈的足球探戈灵魂。",
    tags: ["博尔赫斯", "探戈之都", "雅典人书店", "阿根廷牛排"],
    daysSuggested: 4,
    attractions: [
      { name: "雅典人书店 (El Ateneo)", lat: -34.5959, lng: -58.3942, score: 9.5, desc: "由百年华丽歌剧院改造的世界最美书店之一。" },
      { name: "博卡区与科隆剧院", lat: -34.6345, lng: -58.3631, score: 9.3, desc: "彩色铁皮屋探戈发源地与世界声学前三的歌剧院。" }
    ]
  },
  {
    id: "rio",
    name: "里约热内卢",
    enName: "Rio de Janeiro",
    country: "巴西",
    region: "americas",
    lat: -22.9068,
    lng: -43.1729,
    iata: "RIO",
    tz: "America/Sao_Paulo",
    railZone: "none",
    rating: 8.9,
    scores: { history: 8.0, nature: 9.8, food: 8.7, value: 8.2, transit: 7.4 },
    era: ["renaissance", "modern"],
    visa: "需巴西签证",
    budgetDaily: { low: 460, mid: 1100 },
    bestMonths: [4, 5, 6, 8, 9, 10],
    musicVibe: "波萨诺瓦 (Bossa Nova) · 伊帕内玛海滩吉他与桑巴",
    summary: "花岗岩巨峰、大西洋海湾与热带雨林直接撞进城区的自然地形奇观。",
    historyNote: "1808年拿破仑入侵葡萄牙，葡萄牙王室竟然举朝迁都里约，使其成为历史上唯一做过欧洲帝国首都的美洲城市。波萨诺瓦音乐与狂欢节桑巴在此诞生，热烈而充满反差张力。",
    tags: ["上帝之城", "波萨诺瓦", "基督山", "山海奇观"],
    daysSuggested: 4,
    attractions: [
      { name: "科科瓦多基督像与面包山", lat: -22.9519, lng: -43.2105, score: 9.7, desc: "俯瞰世界最戏剧性的山海都市轮廓线。" }
    ]
  },

  // ================= 大洋洲 =================
  {
    id: "sydney",
    name: "悉尼",
    enName: "Sydney",
    country: "澳大利亚",
    region: "oceania",
    lat: -33.8688,
    lng: 151.2093,
    iata: "SYD",
    tz: "Australia/Sydney",
    railZone: "none",
    rating: 9.1,
    scores: { history: 7.8, nature: 9.5, food: 8.9, value: 6.6, transit: 9.0 },
    era: ["modern"],
    visa: "需澳大利亚电子签证",
    budgetDaily: { low: 950, mid: 2100 },
    bestMonths: [10, 11, 12, 2, 3, 4],
    musicVibe: "澳洲独立迷幻流行 (Tame Impala) · 南太平洋海风",
    summary: "南半球最具活力的海港都会，用球面几何壳体结构写就20世纪建筑传奇。",
    historyNote: "1788年英国第一舰队在杰克逊港登陆，从流放地蜕变为南太平洋金融与航运中心。悉尼歌剧院的“橘瓣球面几何”方案是丹麦建筑师约恩·乌松与奥雅纳结构工程师反复博弈后的工程胜利。",
    tags: ["球面壳体建筑", "海港渡轮", "邦迪海滩", "蓝山峡谷"],
    daysSuggested: 4,
    attractions: [
      { name: "悉尼歌剧院与海港大桥", lat: -33.8568, lng: 151.2153, score: 9.7, desc: "所有壳体均切自同一半径球面的预制混凝土工程杰作。" },
      { name: "邦迪至库吉海岸步道", lat: -33.8915, lng: 151.2767, score: 9.4, desc: "6公里绝美砂岩悬崖海景步道，看南太平洋巨浪与岩池泳者。" }
    ]
  },
  {
    id: "queenstown",
    name: "皇后镇（新西兰南岛）",
    enName: "Queenstown",
    country: "新西兰",
    region: "oceania",
    lat: -45.0312,
    lng: 168.6626,
    iata: "ZQN",
    tz: "Pacific/Auckland",
    railZone: "none",
    rating: 9.4,
    scores: { history: 6.8, nature: 10.0, food: 8.3, value: 6.5, transit: 7.0 },
    era: ["modern"],
    visa: "需新西兰电子签证",
    budgetDaily: { low: 920, mid: 2150 },
    bestMonths: [11, 12, 1, 2, 3, 4],
    musicVibe: "《指环王》中土史诗交响 · 冰川湖畔风声",
    summary: "南阿尔卑斯雪峰与瓦卡蒂普冰川湖环抱的中土世界，极限运动与暗夜星空保护区门户。",
    historyNote: "毛利人曾沿此寻找绿玉，19世纪淘金热使其得名“适合女王居住的小镇”。这里是现代商业蹦极发源地，也是探索米尔福德峡湾与南半球银河暗夜星空的终极基地。",
    tags: ["中土世界", "峡湾与雪山", "极限运动", "暗夜星空"],
    daysSuggested: 4,
    attractions: [
      { name: "瓦卡蒂普湖与天空缆车", lat: -45.0265, lng: 168.6572, score: 9.5, desc: "俯瞰锯齿状卓越山脉与S形冰川湖泊。" },
      { name: "米尔福德峡湾（延伸）", lat: -44.6414, lng: 167.8974, score: 9.9, desc: "冰川刨蚀出的千米垂直海壁与瀑布群。" }
    ]
  },

  // ================= 补足关键丝路与世界级名城 =================
  {
    id: "beijing",
    name: "北京",
    enName: "Beijing",
    country: "中国",
    region: "east_asia",
    lat: 39.9042,
    lng: 116.4074,
    iata: "BJS",
    tz: "Asia/Shanghai",
    railZone: "cn_mainland",
    rating: 9.4,
    scores: { history: 10.0, nature: 8.0, food: 8.9, value: 8.9, transit: 9.7 },
    era: ["medieval", "renaissance", "modern"],
    visa: "国内直达",
    budgetDaily: { low: 350, mid: 780 },
    bestMonths: [4, 5, 9, 10],
    musicVibe: "中国摇滚发源地 · 鼓楼胡同与工体现场",
    summary: "7.8公里中轴线串起的元明清帝国礼制巅峰，政治、建筑与当代艺术的宏大现场。",
    historyNote: "背倚燕山军都、扼守农耕与游牧两大板块咽喉，元大都奠定棋盘格局，明清营建紫禁城与天坛。世界文化遗产数量位居全球城市前列，胡同市井与皇城尺度形成极强空间张力。",
    tags: ["中轴线申遗", "紫禁城", "长城", "摇滚胡同"],
    daysSuggested: 4,
    attractions: [
      { name: "故宫博物院", lat: 39.9163, lng: 116.3972, score: 9.9, desc: "世界现存最大木结构宫殿群，中国古代礼制空间美学顶峰。" },
      { name: "慕田峪长城", lat: 40.4319, lng: 116.5704, score: 9.7, desc: "明代军事防御工程杰作，春秋山色极佳。" }
    ]
  },
  {
    id: "chengdu",
    name: "成都",
    enName: "Chengdu",
    country: "中国",
    region: "east_asia",
    lat: 30.5728,
    lng: 104.0668,
    iata: "CTU",
    tz: "Asia/Shanghai",
    railZone: "cn_mainland",
    rating: 9.1,
    scores: { history: 9.1, nature: 8.9, food: 9.8, value: 9.4, transit: 9.2 },
    era: ["ancient", "medieval"],
    visa: "国内直达",
    budgetDaily: { low: 250, mid: 560 },
    bestMonths: [3, 4, 5, 9, 10, 11],
    musicVibe: "中文说唱与独立摇滚 · 小酒馆与玉林路",
    summary: "三千年城址未迁的天府之国，三星堆青铜秘境、都江堰水利与极致松弛感之都。",
    historyNote: "公元前256年李冰父子修筑无坝引水的都江堰，用流体力学与分沙原理让成都平原两千年水旱从人。三星堆则揭示了与中原迥异的神秘古蜀青铜文明。",
    tags: ["三星堆", "都江堰水利", "川菜火锅", "川西门户"],
    daysSuggested: 4,
    attractions: [
      { name: "三星堆博物馆（广汉）", lat: 30.9927, lng: 104.2194, score: 9.9, desc: "青铜神树、纵目面具与黄金权杖，颠覆认知的古蜀神秘文明。" },
      { name: "都江堰水利工程", lat: 31.0005, lng: 103.6105, score: 9.6, desc: "运转两千两百余年仍在发挥作用的无坝流体工程奇迹。" }
    ]
  },
  {
    id: "lhasa",
    name: "拉萨",
    enName: "Lhasa",
    country: "中国",
    region: "east_asia",
    lat: 29.6500,
    lng: 91.1000,
    iata: "LXA",
    tz: "Asia/Shanghai",
    railZone: "cn_mainland",
    rating: 9.4,
    scores: { history: 9.6, nature: 9.8, food: 7.9, value: 8.5, transit: 7.5 },
    era: ["medieval"],
    visa: "国内直达（注意海拔3650米防高反）",
    budgetDaily: { low: 320, mid: 720 },
    bestMonths: [5, 6, 7, 8, 9, 10],
    musicVibe: "藏传佛寺低频法号与高原民谣 · 八廓街转经筒",
    summary: "海拔3650米的日光之城，藏传佛教哲学与喜马拉雅高寒地理的精神高地。",
    historyNote: "公元7世纪松赞干布统一吐蕃迁都拉萨，文成公主与尺尊公主入藏带来中原与尼泊尔工匠，塑造了汉藏印交融的大昭寺与布达拉宫建筑体系。极低含氧量与极高紫外线赋予这里的天空近乎超现实的湛蓝。",
    tags: ["布达拉宫", "日光之城", "藏传哲学", "雪域高原"],
    daysSuggested: 4,
    attractions: [
      { name: "布达拉宫", lat: 29.6555, lng: 91.1186, score: 9.9, desc: "依玛布日山而建的红白宫堡，高原建筑力学与信仰的巅峰。" },
      { name: "大昭寺与八廓街", lat: 29.6531, lng: 91.1322, score: 9.6, desc: "供奉释迦牟尼十二岁等身像，感受虔诚转经的人流磁场。" }
    ]
  },
  {
    id: "st_petersburg",
    name: "圣彼得堡",
    enName: "Saint Petersburg",
    country: "俄罗斯",
    region: "europe",
    lat: 59.9311,
    lng: 30.3609,
    iata: "LED",
    tz: "Europe/Moscow",
    railZone: "russia",
    rating: 9.3,
    scores: { history: 9.6, nature: 8.5, food: 8.3, value: 8.5, transit: 8.8 },
    era: ["renaissance", "modern"],
    visa: "俄罗斯电子签（在线办理便捷）",
    budgetDaily: { low: 460, mid: 1050 },
    bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "柴可夫斯基、肖斯塔科维奇与马林斯基芭蕾",
    summary: "彼得大帝在涅瓦河沼泽上强行劈开的“面向欧洲的窗口”，冬宫、白夜与陀思妥耶夫斯基的帝国背影。",
    historyNote: "1703年彼得大帝为了夺取波罗的海出海口与推进帝国西化，以严苛几何规划建起这座北方威尼斯。这里既见证了罗曼诺夫王朝的极致奢华，也爆发了十月革命并经历了二战900天围城史诗。",
    tags: ["冬宫博物馆", "极昼白夜", "俄罗斯文学", "涅瓦河"],
    daysSuggested: 4,
    attractions: [
      { name: "埃尔米塔日博物馆（冬宫）", lat: 59.9398, lng: 30.3146, score: 9.9, desc: "世界四大博物馆之一，达芬奇、伦勃朗与孔雀机械金钟必看。" },
      { name: "滴血救世主教堂", lat: 59.9401, lng: 30.3289, score: 9.5, desc: "7500平方米室内外马赛克洋葱头穹顶。" }
    ]
  },
  {
    id: "edinburgh",
    name: "爱丁堡",
    enName: "Edinburgh",
    country: "英国",
    region: "europe",
    lat: 55.9533,
    lng: -3.1883,
    iata: "EDI",
    tz: "Europe/London",
    railZone: "europe_west",
    rating: 9.3,
    scores: { history: 9.5, nature: 9.1, food: 8.3, value: 7.2, transit: 9.0 },
    era: ["medieval", "renaissance"],
    visa: "需英国签证",
    budgetDaily: { low: 820, mid: 1750 },
    bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "苏格兰风笛与独立后朋克 · 威士忌酒馆民谣",
    summary: "苏格兰启蒙运动之都（亚当·斯密与大卫·休谟），死火山岩壁上的暗黑哥特诗篇。",
    historyNote: "18世纪，这座北方小城奇迹般地爆发了苏格兰启蒙运动——亚当·斯密写出《国富论》、大卫·休谟重塑哲学、詹姆斯·瓦特改良蒸汽机、麦克斯韦诞生于此。老城中世纪窄巷与新城古典几何规划隔谷相望。",
    tags: ["苏格兰启蒙运动", "国富论与休谟", "暗黑哥特", "高地门户"],
    daysSuggested: 3,
    attractions: [
      { name: "爱丁堡城堡与皇家一英里", lat: 55.9486, lng: -3.1999, score: 9.5, desc: "屹立于死火山玄武岩绝壁之巅的千年王室堡垒。" },
      { name: "卡尔顿山与亚瑟王座", lat: 55.9553, lng: -3.1825, score: 9.4, desc: "徒步登上城市内的古火山丘，360度俯瞰北海与暗灰石城。" }
    ]
  },
  {
    id: "budapest",
    name: "布达佩斯",
    enName: "Budapest",
    country: "匈牙利",
    region: "europe",
    lat: 47.4979,
    lng: 19.0402,
    iata: "BUD",
    tz: "Europe/Budapest",
    railZone: "europe_west",
    rating: 9.2,
    scores: { history: 9.2, nature: 8.5, food: 8.7, value: 8.9, transit: 9.4 },
    era: ["renaissance", "modern"],
    visa: "需申根签证",
    budgetDaily: { low: 480, mid: 1050 },
    bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "李斯特钢琴狂想曲与吉普赛小提琴 · 废墟酒吧电子",
    summary: "多瑙河明珠，奥匈帝国双元君主制的华丽另一半，欧洲最具性价比的夜景与温泉之都。",
    historyNote: "1873年布达、佩斯与老布达合并，以惊人速度建起欧洲大陆第一条地铁与辉煌的新哥特国会大厦。这里也是现代计算机之父冯·诺依曼的故乡，并坐拥百余眼天然地热温泉。",
    tags: ["多瑙河夜景", "冯·诺依曼故乡", "百年温泉", "欧洲高性价比"],
    daysSuggested: 3,
    attractions: [
      { name: "匈牙利国会大厦与渔人堡", lat: 47.5071, lng: 19.0457, score: 9.7, desc: "多瑙河两岸夜色亮起时堪称全欧最震撼的城市画卷。" },
      { name: "塞切尼温泉浴场", lat: 47.5187, lng: 19.0824, score: 9.2, desc: "在新巴洛克宫殿露天温泉池中下国际象棋。" }
    ]
  },
  {
    id: "osaka",
    name: "大阪",
    enName: "Osaka",
    country: "日本",
    region: "east_asia",
    lat: 34.6937,
    lng: 135.5023,
    iata: "OSA",
    tz: "Asia/Tokyo",
    railZone: "japan",
    rating: 8.8,
    scores: { history: 8.0, nature: 7.0, food: 9.6, value: 8.3, transit: 9.7 },
    era: ["renaissance", "modern"],
    visa: "需日本签证",
    budgetDaily: { low: 560, mid: 1200 },
    bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "关西放克摇滚 · 道顿堀霓虹声浪",
    summary: "江户时代的“天下厨房”与现代商业重镇，关西铁道网枢纽与碳水美食天堂。",
    historyNote: "丰臣秀吉筑大阪城后发展为全国大米与金融期货交易所中心（堂岛米会所被视为世界最早有组织的期货市场之一）。相比东京的拘谨，大阪市民文化直爽、幽默、极具商业生命力。",
    tags: ["天下厨房", "金融期货史", "关西枢纽", "环球影城"],
    daysSuggested: 2,
    attractions: [
      { name: "大阪城天守阁", lat: 34.6873, lng: 135.5262, score: 8.8, desc: "战国终结与德川一统的历史舞台，护城河巨石阵极具压迫感。" },
      { name: "道顿堀与黑门市场", lat: 34.6687, lng: 135.5013, score: 9.1, desc: "巨型立体招牌与深夜大阪烧、章鱼烧的市井狂欢。" }
    ]
  },
  {
    id: "chiangmai",
    name: "清迈",
    enName: "Chiang Mai",
    country: "泰国",
    region: "se_asia",
    lat: 18.7883,
    lng: 98.9853,
    iata: "CNX",
    tz: "Asia/Bangkok",
    railZone: "thailand",
    rating: 8.8,
    scores: { history: 8.5, nature: 8.9, food: 9.1, value: 9.7, transit: 7.8 },
    era: ["medieval"],
    visa: "中国护照永久互免签证",
    budgetDaily: { low: 180, mid: 450 },
    bestMonths: [11, 12, 1, 2],
    musicVibe: "泰北兰纳民谣与木吉他 · 宁曼路咖啡馆",
    summary: "泰北兰纳古都，全球性价比最高的数字游民、精品咖啡与慢生活避世山城。",
    historyNote: "1296年孟莱王建城作为兰纳王国首都，四周保留着护城河与红砖古城墙。融合缅甸、老挝与泰中风格的柚木佛寺星罗棋布，如今因极低生活成本与优质社区成为全球独立开发者聚集地。",
    tags: ["免签慢生活", "数字游民圣地", "兰纳古都", "物价极低"],
    daysSuggested: 4,
    attractions: [
      { name: "契迪龙寺与素贴山双龙寺", lat: 18.7870, lng: 98.9866, score: 9.3, desc: "震后残存的沧桑大佛塔与俯瞰清迈盆地的金顶山寺。" }
    ]
  },
  {
    id: "hanoi",
    name: "河内",
    enName: "Hanoi",
    country: "越南",
    region: "se_asia",
    lat: 21.0278,
    lng: 105.8342,
    iata: "HAN",
    tz: "Asia/Ho_Chi_Minh",
    railZone: "none",
    rating: 8.6,
    scores: { history: 8.8, nature: 8.2, food: 9.2, value: 9.5, transit: 7.5 },
    era: ["medieval", "modern"],
    visa: "电子签（在线办理便捷）",
    budgetDaily: { low: 190, mid: 480 },
    bestMonths: [10, 11, 12, 2, 3, 4],
    musicVibe: "法越复古爵士 · 摩托车流与滴漏咖啡声",
    summary: "千年升龙古都，汉字儒家遗韵、法式鹅黄殖民洋楼与浓烈鸡蛋咖啡的奇妙混搭。",
    historyNote: "公元1010年李太祖定都升龙，受中华科举与汉文化影响极深（文庙至今满目汉字匾额）；19世纪末成为法属印度支那总督府所在地，法式林荫道与三十六行老街至今碰撞出极强电影质感。",
    tags: ["法越混血", "文庙汉字", "下龙湾门户", "超高性价比"],
    daysSuggested: 3,
    attractions: [
      { name: "还剑湖与三十六行街", lat: 21.0287, lng: 105.8524, score: 9.0, desc: "千年古树环绕的城市之心与手工业老街迷宫。" },
      { name: "河内文庙", lat: 21.0276, lng: 105.8355, score: 9.1, desc: "越南第一所国立太学，82通汉字进士题名碑见证东亚文化圈。" }
    ]
  },
  {
    id: "vancouver",
    name: "温哥华",
    enName: "Vancouver",
    country: "加拿大",
    region: "americas",
    lat: 49.2827,
    lng: -123.1207,
    iata: "YVR",
    tz: "America/Vancouver",
    railZone: "none",
    rating: 8.9,
    scores: { history: 7.2, nature: 9.7, food: 9.1, value: 6.4, transit: 8.8 },
    era: ["modern"],
    visa: "需加拿大签证",
    budgetDaily: { low: 950, mid: 2100 },
    bestMonths: [6, 7, 8, 9],
    musicVibe: "太平洋西北独立民谣 · 斯坦利公园海湾雨声",
    summary: "雪山、温带雨林与太平洋海湾环抱的宜居天花板，北美粤菜与班夫落基山门户。",
    historyNote: "19世纪加拿大太平洋铁路通车使其迅速崛起为环太平洋门户，融合原住民图腾文化、英联邦秩序与极高比例的粤港及东亚移民社区，上午滑雪、下午帆船的地理禀赋全球罕见。",
    tags: ["山海宜居", "落基山门户", "北美顶级粤菜", "温带雨林"],
    daysSuggested: 4,
    attractions: [
      { name: "斯坦利公园与海堤步道", lat: 49.3043, lng: -123.1443, score: 9.6, desc: "原始红雪松森林半岛，骑行9公里海堤眺望狮门大桥与雪山。" }
    ]
  }
];

const _merged = [
  ...BASE_CITIES,
  ...EXTRA_CITIES,
  ...WORLD_CITIES,
  ...EURASIA_CITIES,
  ...GLOBAL_EXT_CITIES,
  ...BALKAN_EAST_CITIES,
  ...WORLD_DEEP_CITIES,
  ...GREECE_AND_SPLIT_CITIES,
  ...EXPANSION_V3_CITIES
];
const _seenIds = new Set();
const _baseBuiltCities = _merged
  .filter((c) => {
    if (_seenIds.has(c.id)) return false;
    _seenIds.add(c.id);
    return true;
  })
  .map((c) => {
    const extra = ATTRACTIONS_PATCH[c.id];
    const existingNames = new Set(c.attractions.map((a) => a.name));
    let patched = [];
    if (extra && extra.length > 0) {
      patched = extra
        .filter(([name]) => !existingNames.has(name))
        .map(([name, score, desc], idx) => {
          existingNames.add(name);
          const angle = ((idx + 1) / (extra.length + 1)) * Math.PI * 2;
          return {
            name,
            score,
            desc,
            lat: Number((c.lat + Math.cos(angle) * 0.014).toFixed(4)),
            lng: Number((c.lng + Math.sin(angle) * 0.014).toFixed(4))
          };
        });
    }
    const enrichedRaw = ATTRACTIONS_ENRICHED[c.id] || [];
    const enriched = enrichedRaw
      .filter(([name]) => !existingNames.has(name))
      .map(([name, score, desc, lat, lng]) => {
        existingNames.add(name);
        return { name, score, desc, lat, lng };
      });
    const enrichedV2Raw = ATTRACTIONS_ENRICHED_V2[c.id] || [];
    const enrichedV2 = enrichedV2Raw
      .filter(([name]) => !existingNames.has(name))
      .map(([name, score, desc, lat, lng]) => {
        existingNames.add(name);
        return { name, score, desc, lat, lng };
      });

    const rawCombined = [...c.attractions, ...patched, ...enriched, ...enrichedV2];
    const expanded = [];
    for (const a of rawCombined) {
      const splitList = ATTRACTIONS_ATOMIC_SPLITS[`${c.id}||${a.name}`];
      if (splitList && splitList.length > 0) {
        for (const item of splitList) {
          expanded.push({ ...item });
        }
      } else {
        const verified = ATTRACTION_COORDS[`${c.id}||${a.name}`];
        expanded.push({
          ...a,
          lat: verified ? verified[0] : a.lat,
          lng: verified ? verified[1] : a.lng
        });
      }
    }

    const renamePatch = CITY_RENAME_MAP[c.id] || {};
    return {
      ...c,
      ...renamePatch,
      attractions: expanded
    };
  });

// 全量多城联名节点拆分为独立城市，并按景点真实 WGS84 坐标最近邻自动精确归属
const _cityMap = new Map(_baseBuiltCities.map((c) => [c.id, c]));
const _splitGroups = new Map(); // sourceId -> [targetIds]

for (const [srcId, targetId] of EXISTING_CITY_REHOME) {
  if (_cityMap.has(srcId) && _cityMap.has(targetId)) {
    if (!_splitGroups.has(srcId)) _splitGroups.set(srcId, []);
    _splitGroups.get(srcId).push(targetId);
  }
}

for (const spec of CITY_SPLIT_NEW_CITIES) {
  const src = _cityMap.get(spec.sourceId);
  if (!src || _cityMap.has(spec.id)) continue;
  const newCity = {
    ...src,
    id: spec.id,
    name: spec.name,
    enName: spec.enName,
    lat: spec.lat,
    lng: spec.lng,
    iata: spec.iata || src.iata,
    country: spec.country || src.country,
    rating: spec.rating ?? src.rating,
    summary: spec.summary || src.summary,
    historyNote: spec.historyNote || `${spec.name}（${spec.enName}）：${spec.summary || src.historyNote}`,
    attractions: []
  };
  _cityMap.set(spec.id, newCity);
  if (!_splitGroups.has(spec.sourceId)) _splitGroups.set(spec.sourceId, []);
  _splitGroups.get(spec.sourceId).push(spec.id);
}

const _distSqKm = (lat1, lng1, lat2, lng2) => {
  const dLat = (lat2 - lat1) * 111.32;
  const dLng = (lng2 - lng1) * 111.32 * Math.cos(((lat1 + lat2) * Math.PI) / 360);
  return dLat * dLat + dLng * dLng;
};

for (const [srcId, siblingIds] of _splitGroups.entries()) {
  const src = _cityMap.get(srcId);
  if (!src) continue;
  const candidates = [src, ...siblingIds.map((id) => _cityMap.get(id)).filter(Boolean)];
  const keptInSrc = [];
  for (const attr of src.attractions) {
    let bestCity = src;
    let bestD = Infinity;
    for (const cand of candidates) {
      const d = _distSqKm(cand.lat, cand.lng, attr.lat, attr.lng);
      if (d < bestD) {
        bestD = d;
        bestCity = cand;
      }
    }
    if (bestCity.id === src.id) {
      keptInSrc.push(attr);
    } else {
      bestCity.attractions.push(attr);
    }
  }
  src.attractions = keptInSrc;
}

for (const [cid, topups] of Object.entries(SPLIT_CITY_TOPUPS)) {
  const target = _cityMap.get(cid);
  if (!target) continue;
  for (const [name, score, desc, lat, lng] of topups) {
    target.attractions.push({ name, score, desc, lat, lng });
  }
}

// 统一客观的城市综合评分模型（彻底消除跨批次主观打分膨胀，每座城市遵循同一可解释公式）
const _EUROMONITOR_T10 = new Set(["paris","madrid","tokyo","rome","milan","newyork","amsterdam","sydney","singapore","barcelona"]);
const _EUROMONITOR_T20 = new Set(["taipei","seoul","london","dubai","berlin","osaka","bangkok","losangeles","istanbul","melbourne"]);

function computeObjectiveCityRating(city, fullAttrs) {
  const s = city.scores || { history: 8, nature: 8, food: 8, value: 8, transit: 8 };
  const peak = Math.max(s.history || 7, s.nature || 7, s.food || 7);
  const weighted5 =
    (s.history || 7) * 0.34 +
    (s.nature || 7) * 0.28 +
    (s.food || 7) * 0.22 +
    (s.transit || 7) * 0.10 +
    (s.value || 7) * 0.06;
  const top5 = fullAttrs.slice(0, 5);
  const top5Avg = top5.length ? top5.reduce((acc, a) => acc + a.score, 0) / top5.length : 8.4;
  const depthScore = Math.min(10, 5.6 + Math.log2(Math.max(1, fullAttrs.length)) * 0.96);

  // 外部真实权威加权（按层级取最大值，不靠重复叠加地方头衔虚高）
  let authBoost = 0;
  if (_EUROMONITOR_T10.has(city.id)) authBoost = Math.max(authBoost, 0.34);
  else if (_EUROMONITOR_T20.has(city.id)) authBoost = Math.max(authBoost, 0.24);

  let heritageBoost = 0;
  for (const h of CITY_HONORS[city.id] || []) {
    if (h.kind === "wonder" || (h.kind === "rank" && /Lonely Planet/.test(h.badge))) {
      heritageBoost = Math.max(heritageBoost, 0.34);
    } else if (h.kind === "unesco" && /世界文化遗产|世界自然遗产|双遗产/.test(h.badge)) {
      heritageBoost = Math.max(heritageBoost, 0.22);
    } else if (h.kind === "city_title" && /四大古都|四大文明古都|文艺复兴|古典音乐之都|千年古都/.test(h.badge)) {
      heritageBoost = Math.max(heritageBoost, 0.24);
    } else if (h.kind === "city_title") {
      heritageBoost = Math.max(heritageBoost, 0.10);
    }
  }
  for (const a of fullAttrs) {
    for (const r of ATTRACTION_HONORS_RULES) {
      if (r.match.test(a.name)) {
        if (r.kind === "wonder") heritageBoost = Math.max(heritageBoost, 0.32);
        else if (r.kind === "museum" && /全球/.test(r.badge)) heritageBoost = Math.max(heritageBoost, 0.24);
        else if (r.kind === "unesco") heritageBoost = Math.max(heritageBoost, 0.18);
      }
    }
  }

  const raw = peak * 0.25 + weighted5 * 0.35 + top5Avg * 0.20 + depthScore * 0.20 + authBoost + heritageBoost;
  return Number(Math.max(7.2, Math.min(9.8, raw - 0.50)).toFixed(1));
}

const _WEEKDAY_CN = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function _fmtDurCn(mins) {
  if (mins >= 60 && mins % 60 === 0) return `约 ${mins / 60} 小时`;
  if (mins >= 60) return `约 ${(mins / 60).toFixed(1).replace(/\.0$/, "")} 小时`;
  return `约 ${mins} 分钟`;
}

/**
 * 为全库 4,319 处景点生成结构化实用攻略（游览时长 · 门票价格 · 闭馆日 · 预约提示 · 体力负荷 · 最佳时段）
 * 优先匹配 CURATED_PRACTICAL_RULES 官网实价库；其余按所在国家物价档位与景点类型精准校准（标注「参考约」不造假）
 */
function buildAttractionPractical(city, attr) {
  const lat = Number.isFinite(attr.lat) ? attr.lat : city.lat;
  const lng = Number.isFinite(attr.lng) ? attr.lng : city.lng;
  const distFromCenterKm = Number(Math.sqrt(_distSqKm(city.lat, city.lng, lat, lng)).toFixed(1));
  const name = attr.name || "";
  const text = `${name} ${attr.desc || ""}`;
  const excThresholdKm = /东京|北京|上海|重庆|洛杉矶|伦敦|伊斯坦布尔|墨西哥城|圣保罗|首尔|纽约/.test(city.name || "") ? 24 : 14;
  const isExcursion =
    distFromCenterKm >= excThresholdKm ||
    /凡尔赛|远郊|近郊|日游|长城|兵马俑|三星堆|苏尼翁|新天鹅堡|巨石阵|庞贝|日光|石林|平等院/.test(name);

  // 1. 优先命中官网核验地标库
  for (const [rx, spec] of CURATED_PRACTICAL_RULES) {
    if (rx.test(name)) {
      const [durMin, ticketText, ticketCny, closedWeekdays, bookingTip, fatigue, bestSlot, isOfficialPrice] = spec;
      const closedText = closedWeekdays.length ? `${closedWeekdays.map((d) => _WEEKDAY_CN[d]).join("/")}闭馆` : "";
      const slotReasonMap = {
        morning: fatigue === "heavy" ? (isExcursion ? `远郊专程(${Math.round(distFromCenterKm)}km)·宜早出发` : "重磅大馆/古迹·宜上午错峰") : "宜清晨避峰",
        midday: "室内/核心古迹·闭馆前游览",
        afternoon: "午后光线佳·顺路游览",
        sunset: "黄金日落与蓝调时刻极佳",
        evening: "夜景灯火与烟火气最佳"
      };
      return {
        durationMin: durMin,
        durationText: _fmtDurCn(durMin),
        ticketText,
        ticketCny,
        isFree: ticketCny === 0,
        isOfficialPrice: Boolean(isOfficialPrice),
        closedWeekdays,
        closedText,
        bookingTip,
        fatigue: isExcursion && durMin >= 150 ? "heavy" : fatigue,
        bestSlot,
        slotReason: slotReasonMap[bestSlot] || "顺路游览",
        isExcursion,
        distFromCenterKm
      };
    }
  }

  // 2. 国家物价档位校准（区分免费公共空间、中国公益博物馆、各国收费景区）
  const country = city.country || "";
  const isChina = country === "中国";
  const isTaiwanHK = /台湾|香港|澳门/.test(country) || /香港|澳门|台北|台南/.test(city.name);
  const isJapan = country === "日本";
  const isKorea = country === "韩国";
  const isUK = country === "英国";
  const isSwissNordic = /瑞士|挪威|冰岛|丹麦|瑞典|芬兰/.test(country);
  const isWestEu = /法国|意大利|西班牙|葡萄牙|德国|奥地利|荷兰|比利时|希腊|爱尔兰|马耳他|塞浦路斯/.test(country);
  const isUSCanada = /美国|加拿大/.test(country);
  const isOceania = /澳大利亚|新西兰/.test(country);
  const isLowCost = /泰国|越南|柬埔寨|老挝|缅甸|印度|尼泊尔|斯里兰卡|印度尼西亚|马来西亚|菲律宾|伊朗|埃及|摩洛哥|突尼斯|土耳其|乌兹别克斯坦|吉尔吉斯斯坦|格鲁吉亚|亚美尼亚|塞尔维亚|波黑|阿尔巴尼亚|保加利亚|罗马尼亚|墨西哥|秘鲁|玻利维亚|哥伦比亚/.test(country);

  const isFreeOpenSpace =
    /广场|老街|古街|步行街|商店街|街道|大道|街区|胡同|巷|码头|港口|河畔|河岸|海滩|沙滩|海湾|桥|运河|集市|市场|夜市|巴扎|麦地那|公墓|书店|公园|森林公园|山顶|海角|峡湾|灯塔|老城|古城墙外|小威尼斯|湖|瀑布|海岸|哥特区|步行道|之道|小径|栈道|步道|林荫道|纪念碑|喷泉|海滨|Plaza|Square|Bridge|Beach|Market|Street|Quarter|Old Town|Harbour|Bay/i.test(
      name
    ) && !/国家公园|主题公园|游乐园|水上乐园|野生动物园|海洋公园|植物园|玻璃桥|收费|石窟|故居|博物馆|美术馆|宫|城堡|寺|庙|塔|古代市集|古罗马|公园.*门票/i.test(name);

  const isMuseum = /博物|美术馆|艺术馆|艺术中心|科技馆|纪念馆|展览馆|博物馆|Museum|Gallery/i.test(name);
  const isPalaceCastleRuins = /宫|城堡|要塞|堡垒|遗址|考古|古城|废墟|陵|石窟|金字塔|神庙|剧场|斗兽场|盐矿|Palace|Castle|Fort|Ruins|Acropolis/i.test(name);
  const isSacred = /教堂|修道院|清真寺|寺|庙|神社|神宫|大佛|佛塔|石窟|礼拜堂|圣堂|Cathedral|Basilica|Abbey|Mosque|Temple|Shrine/i.test(name);
  const isTowerView = /塔|摩天轮|观景台|缆车|天空步道|展望台|Tower|Eye|Sky|Observatory/i.test(name);
  const isThemeOrZoo = /迪士尼|环球影城|游乐园|海洋公园|动物园|保护区|水族馆|植物园|园林|园/i.test(name);
  const isNature = /山|湖|峡谷|火山|冰川|沙漠|国家公园|石林|溶洞|温泉|岛|草原|森林|峡湾|沙丘/i.test(name);

  const isEvening =
    /夜市|歌舞伎町|道顿堀|涩谷|心斋桥|兰桂坊|洪崖洞|秦淮河|夫子庙|宽窄巷子|香草河岸|歌剧院|音乐厅|夜游|游船|灯笼|酒吧|时代广场|老街|步行街|商店街|神农街|二奶巷/i.test(
      text
    );
  const isSunset =
    /日落|夕阳|观景台|铁塔|摩天轮|电视塔|外滩|维港|海滩|沙滩|悬崖|海湾|大桥|河畔|码头|炮台|旗岩|灯塔|山顶|海角|天空步道/i.test(
      text
    );
  const isMorningPeak = /朝市|早市|鱼市|日出|长城|金字塔|遗址|考古|峡谷|火山|石林/i.test(text);

  // 游览时长与体力负荷
  let durationMin = 75;
  let fatigue = "light";
  let bestSlot = "afternoon";
  let closesEarly = false;
  let closedWeekdays = [];
  let slotReason = "街区顺路串联";

  if (isExcursion) {
    durationMin = isNature || isPalaceCastleRuins || isThemeOrZoo ? 240 : 180;
    fatigue = "heavy";
    bestSlot = "morning";
    closesEarly = true;
    slotReason = `远郊专线(${Math.round(distFromCenterKm)}km)·需专程安排`;
  } else if (isThemeOrZoo && /游乐园|迪士尼|环球|海洋公园/.test(name)) {
    durationMin = 300;
    fatigue = "heavy";
    bestSlot = "morning";
    closesEarly = true;
    slotReason = "大型园区·建议留足大半天";
  } else if (isMuseum) {
    durationMin = /国家|省|国立|艺术|科技|历史|大都会|自然/.test(name) ? 150 : 105;
    fatigue = durationMin >= 150 ? "medium" : "light";
    bestSlot = "midday";
    closesEarly = true;
    if (isChina || isWestEu || isJapan) closedWeekdays = [1]; // 中日西欧多数公立博物馆周一闭馆
    slotReason = "室内展馆·闭馆前游览";
  } else if (isPalaceCastleRuins) {
    durationMin = /王宫|皇宫|古城|遗址|考古|城堡/.test(name) ? 135 : 95;
    fatigue = durationMin >= 135 ? "medium" : "light";
    bestSlot = "morning";
    closesEarly = true;
    slotReason = "核心古迹·上午光线好人少";
  } else if (isEvening) {
    durationMin = 95;
    fatigue = "light";
    bestSlot = "evening";
    slotReason = "夜景灯火与烟火气最佳";
  } else if (isSunset || isTowerView) {
    durationMin = 85;
    fatigue = "light";
    bestSlot = "sunset";
    slotReason = "黄金日落与蓝调视野极佳";
  } else if (isMorningPeak) {
    durationMin = 105;
    fatigue = "medium";
    bestSlot = "morning";
    slotReason = "宜清晨避峰/顺光游览";
  } else if (isSacred) {
    durationMin = 75;
    fatigue = "light";
    bestSlot = "midday";
    closesEarly = true;
    slotReason = "宗教古建·留意着装与开放时段";
  } else if (isNature || isThemeOrZoo) {
    durationMin = 120;
    fatigue = "medium";
    bestSlot = "afternoon";
    slotReason = "户外自然·日照柔和宜慢行";
  } else {
    durationMin = 60;
    fatigue = "light";
    bestSlot = "afternoon";
    slotReason = "开放街区·轻松串联";
  }

  // 门票估算（严格区分免费与参考估算，绝不伪造精确小数）
  let ticketText = "免费开放";
  let ticketCny = 0;
  let bookingTip = "无需提前购票";

  if (isFreeOpenSpace && !isTowerView) {
    ticketText = "免费开放";
    ticketCny = 0;
    bookingTip = "开放空间，随时可逛";
  } else if (isChina && isMuseum && !/私立|腊像|奇观|瓷房子/.test(name)) {
    ticketText = "免费（多数须实名预约）";
    ticketCny = 0;
    bookingTip = "提前3–7天在官方公众号/小程序免费预约";
  } else if (isUK && isMuseum) {
    ticketText = "常设展多免费（特展另计）";
    ticketCny = 0;
    bookingTip = "英国公立博物馆常设展免费，建议官网约时段";
  } else if (isSacred && /清真寺|神社|神宫|圣堂|天主教堂|大教堂/.test(name) && !/登顶|塔楼|宝库|博物馆/.test(name)) {
    if (isWestEu || isUK) {
      ticketText = "主堂多免费（登塔/特区参考约 €6–12）";
      ticketCny = 0;
      bookingTip = "避开弥撒礼拜时段入内";
    } else if (isJapan) {
      ticketText = /神社|神宫/.test(name) ? "免费参拜" : "参考约 ¥300–600日元（¥15–30）";
      ticketCny = /神社|神宫/.test(name) ? 0 : 25;
      bookingTip = "现场投币/购票即可";
    } else {
      ticketText = "免费或随喜（部分古刹参考约 ¥20–50）";
      ticketCny = 20;
      bookingTip = "留意着装规范";
    }
  } else {
    // 收费景点按所在国/地区物价水平校准
    if (isChina) {
      const p = isExcursion || isNature ? 90 : isPalaceCastleRuins ? 60 : isTowerView ? 100 : 45;
      ticketCny = p;
      ticketText = `参考约 ¥${Math.round(p * 0.75)}–${Math.round(p * 1.25)}`;
      bookingTip = "建议提前在官方小程序购票享学生证半价";
    } else if (isTaiwanHK) {
      const p = isTowerView ? 120 : 60;
      ticketCny = p;
      ticketText = `参考约 ¥${Math.round(p * 0.7)}–${Math.round(p * 1.3)}`;
      bookingTip = "可现场或线上购票";
    } else if (isJapan) {
      const p = isThemeOrZoo ? 120 : isTowerView ? 95 : isMuseum ? 55 : 40;
      ticketCny = p;
      ticketText = `参考约 ¥${p}（约${Math.round(p * 20)}日元）`;
      bookingTip = "热门场馆建议提前线上预约";
    } else if (isKorea) {
      const p = isTowerView ? 85 : 35;
      ticketCny = p;
      ticketText = `参考约 ¥${p}`;
      bookingTip = "支持现场刷卡/T-money";
    } else if (isSwissNordic) {
      const p = isTowerView || isExcursion ? 260 : 150;
      ticketCny = p;
      ticketText = `参考约 ¥${Math.round(p * 0.8)}–${Math.round(p * 1.2)}`;
      bookingTip = "瑞士/北欧通票常含免费或半价折扣";
    } else if (isWestEu) {
      const p = isPalaceCastleRuins || isTowerView ? 130 : isMuseum ? 110 : 80;
      ticketCny = p;
      ticketText = `参考约 €${Math.round(p / 7.8)}（约¥${p}）`;
      bookingTip = "旺季建议官网提前预约，学生证常享优惠";
    } else if (isUK) {
      const p = isPalaceCastleRuins || isTowerView ? 190 : 120;
      ticketCny = p;
      ticketText = `参考约 £${Math.round(p / 9.2)}（约¥${p}）`;
      bookingTip = "官网提前买通常比现场便宜";
    } else if (isUSCanada || isOceania) {
      const p = isThemeOrZoo || isTowerView ? 220 : isMuseum ? 165 : 110;
      ticketCny = p;
      ticketText = `参考约 ¥${Math.round(p * 0.8)}–${Math.round(p * 1.2)}`;
      bookingTip = "建议提前官网购票或查城市通票";
    } else if (isLowCost) {
      const p = isPalaceCastleRuins || isExcursion ? 75 : 40;
      ticketCny = p;
      ticketText = `参考约 ¥${Math.round(p * 0.7)}–${Math.round(p * 1.3)}`;
      bookingTip = "现金或线上购票，注意查官方最新外籍票价";
    } else {
      const p = 85;
      ticketCny = p;
      ticketText = `参考约 ¥60–110`;
      bookingTip = "建议出发前核对官网最新票价与开放时间";
    }
  }

  const closedText = closedWeekdays.length ? `多为${closedWeekdays.map((d) => _WEEKDAY_CN[d]).join("/")}闭馆（出行前核对）` : "";
  return {
    durationMin,
    durationText: _fmtDurCn(durationMin),
    ticketText,
    ticketCny,
    isFree: ticketCny === 0,
    isOfficialPrice: false,
    closedWeekdays,
    closedText,
    bookingTip,
    fatigue,
    bestSlot,
    slotReason,
    isExcursion,
    distFromCenterKm
  };
}

export const CITIES = Array.from(_cityMap.values()).map((c) => {
  // 城市内原子去重 + 生成导览 + 严格按重要性评分降序排序
  const cityStem = c.name.replace(/（[^）]*）|\([^)]*\)/g, "").replace(/[城市岛湖]$/, "");
  const normKey = (name) =>
    name
      .replace(/（[^）]*）|\([^)]*\)|[“”"'\s·\-]/g, "")
      .replace(new RegExp(`^${c.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`), "")
      .replace(cityStem.length >= 2 ? new RegExp(`^${cityStem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`) : /^$/, "")
      .toLowerCase();

  const dedupList = [];
  const keyToIdx = new Map();
  const scoreRank = (item) => (item._hasCuratedGuide ? 100 : 0) + item.score;
  const sharesStem = (a, b) => {
    const clean = (s) => s.replace(/（[^）]*）|\([^)]*\)|[“”"'\s·\-的]/g, "");
    const sa = clean(a);
    const sb = clean(b);
    for (let i = 0; i <= sa.length - 2; i++) {
      const bi = sa.slice(i, i + 2);
      if (/^[\u4e00-\u9fa5]{2}$/.test(bi) && sb.includes(bi)) return true;
    }
    return false;
  };

  for (const a of c.attractions) {
    const hasCuratedGuide = Boolean(ALL_GUIDES[a.name] || (a.keepGuideFrom && ALL_GUIDES[a.keepGuideFrom]));
    const enrichedAttr = {
      ...a,
      _hasCuratedGuide: hasCuratedGuide
    };
    Object.defineProperty(enrichedAttr, "guide", {
      enumerable: true,
      configurable: true,
      get() {
        const val = buildStructuredGuide(c, a);
        Object.defineProperty(this, "guide", { value: val, enumerable: true, writable: true, configurable: true });
        return val;
      }
    });
    Object.defineProperty(enrichedAttr, "practical", {
      enumerable: true,
      configurable: true,
      get() {
        const val = buildAttractionPractical(c, a);
        Object.defineProperty(this, "practical", { value: val, enumerable: true, writable: true, configurable: true });
        return val;
      }
    });
    const k = normKey(a.name) || a.name;
    let dupIdx = keyToIdx.has(k) ? keyToIdx.get(k) : -1;
    if (dupIdx === -1) {
      // 检查是否因跨城迁入导致极近距离（<20m）同义词重复（如 阿尔万山 vs 阿尔班山、琼苏市场 vs 琼苏巴扎）
      for (let i = 0; i < dedupList.length; i++) {
        const prev = dedupList[i];
        const dMeters = Math.sqrt(_distSqKm(prev.lat, prev.lng, a.lat, a.lng)) * 1000;
        if (dMeters < 20 && (dMeters < 4 || sharesStem(prev.name, a.name))) {
          dupIdx = i;
          break;
        }
      }
    }
    if (dupIdx === -1) {
      keyToIdx.set(k, dedupList.length);
      dedupList.push(enrichedAttr);
    } else if (scoreRank(enrichedAttr) > scoreRank(dedupList[dupIdx])) {
      dedupList[dupIdx] = enrichedAttr;
    }
  }

  const fullAttrs = dedupList.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const ca = a._hasCuratedGuide ? 1 : 0;
    const cb = b._hasCuratedGuide ? 1 : 0;
    return cb - ca;
  });

  const enrichedCity = {
    ...c,
    rating: computeObjectiveCityRating(c, fullAttrs),
    attractions: fullAttrs
  };
  Object.defineProperty(enrichedCity, "stayFood", {
    enumerable: true,
    configurable: true,
    get() {
      const val = buildCityStayFood(this);
      Object.defineProperty(this, "stayFood", { value: val, enumerable: true, writable: true, configurable: true });
      return val;
    }
  });
  Object.defineProperty(enrichedCity, "transit", {
    enumerable: true,
    configurable: true,
    get() {
      const val = buildCityTransit(this);
      Object.defineProperty(this, "transit", { value: val, enumerable: true, writable: true, configurable: true });
      return val;
    }
  });
  return enrichedCity;
});

// 文明走廊主题路线（趣味探索功能）
export const CIVILIZATION_TRAILS = [
  {
    id: "silk_road",
    name: "丝绸之路：长安至君士坦丁堡",
    subtitle: "跨越欧亚腹地的商队、蓝瓷与帝国交响",
    cityIds: ["xian", "samarkand", "istanbul", "venice"],
    color: "#f59e0b",
    note: "沿着古代欧亚大陆最伟大的贸易与知识大动脉，见证造纸术、天文历法与建筑穹顶如何从长安一路演变至威尼斯泻湖。"
  },
  {
    id: "classical_med",
    name: "地中海古典与文艺复兴轴",
    subtitle: "哲学、罗马法、美第奇银行与现代科学萌芽",
    cityIds: ["cairo", "athens", "rome", "florence", "paris"],
    color: "#38bdf8",
    note: "从吉萨金字塔到雅典卫城，再到罗马万神殿与佛罗伦萨穹顶，完整串联起西方理性主义与工程美学的四千年演进。"
  },
  {
    id: "enlightenment_music",
    name: "中欧音乐、哲学与机械工业之路",
    subtitle: "交响乐厅、维也纳学派、炼金术与精密工科",
    cityIds: ["budapest", "vienna", "prague", "munich", "zurich"],
    color: "#a78bfa",
    note: "专为热爱古典音乐、政治经济学与机械工程的灵魂设计：从多瑙河到德意志科技博物馆与苏黎世 ETH，高铁路网无缝直连！"
  },
  {
    id: "visa_free_asia",
    name: "免签说走就走：南洋与中亚环线",
    subtitle: "中国护照免签/落地签高性价比跨文明体验",
    cityIds: ["guangzhou", "bangkok", "kualalumpur", "singapore", "samarkand"],
    color: "#10b981",
    note: "无需繁琐使馆面签，低成本串联岭南、南传佛教、马六甲城邦与中亚蓝瓷古都，非常适合大学生假期说走就走。"
  },
  {
    id: "east_asia_modern",
    name: "东亚古今折叠线",
    subtitle: "从六朝古都到千年京都与赛博东京",
    cityIds: ["nanjing", "osaka", "kyoto", "tokyo"],
    color: "#f43f5e",
    note: "对比汉唐建筑基因在江南与京都的不同演化，体验东亚最密集的新干线与轨道交通工业美学。"
  },
  {
    id: "balkans_visa_free",
    name: "巴尔干免签穿行线：多瑙河至亚得里亚海",
    subtitle: "塞尔维亚 · 波黑 · 阿尔巴尼亚 全程免签高性价比大纵贯",
    cityIds: ["belgrade", "novisad", "sarajevo", "mostar", "tirana", "berat"],
    color: "#22d3ee",
    note: "中国护照全程免签！一次看尽奥匈巴洛克、一战拉丁桥、奥斯曼单孔古桥、冷战五层防核地堡与爱奥尼亚海果冻蓝海湾。"
  },
  {
    id: "eastern_europe_mystic",
    name: "东欧与巴尔干奇观轴：盐矿、飞碟与天空修道院",
    subtitle: "从波罗的海琥珀港一路南下至爱琴海北岸天空之城",
    cityIds: ["gdansk", "krakow", "cluj", "sofia", "plovdiv", "thessaloniki"],
    color: "#fb923c",
    note: "横跨中东欧最具反差张力的隐藏线：马尔堡红砖城堡、图尔达地下120米科幻盐矿、孤峰冷战飞碟、八千年古城普罗夫迪夫与云端迈泰奥拉！"
  },
  {
    id: "greece_peloponnese",
    name: "伯罗奔尼撒与拉科尼亚史诗环线",
    subtitle: "雅典 · 科林斯 · 迈锡尼 · 斯巴达/米斯特拉斯 · 莫奈姆瓦夏/马尼 · 奥林匹亚 · 德尔斐 · 迈泰奥拉",
    cityIds: ["athens", "corinth", "argolis_mycenae", "laconia_sparta", "laconia_monemvasia", "olympia", "delphi", "meteora"],
    color: "#38bdf8",
    note: "按真实地理与历史纵深串起希腊本土精华：从雅典跨过科林斯运河进入阿戈利斯迈锡尼与埃皮达鲁斯，深入拉科尼亚斯巴达、拜占庭末代王城米斯特拉斯与海上孤岩莫奈姆瓦夏，再经奥林匹亚北渡科林斯湾抵德尔斐与云端迈泰奥拉！"
  },
  {
    id: "greece_odyssey",
    name: "爱琴海与爱奥尼亚群岛跳岛线",
    subtitle: "雅典 · 纳克索斯/帕罗斯 · 米科诺斯/提洛 · 米洛斯 · 圣托里尼 · 克里特 · 罗德岛",
    cityIds: ["athens", "naxos", "mykonos", "milos", "santorini", "crete", "rhodes"],
    color: "#60a5fa",
    note: "从比雷埃夫斯港起航，纵贯基克拉泽斯阿波罗巨门、提洛考古圣岛、米洛斯月球白崖、圣托里尼火山口、克里特米诺斯迷宫与罗德骑士团古城！"
  },
  {
    id: "iberia_golden_cities",
    name: "伊比利亚黄金古城与大西洋轴",
    subtitle: "马德里 · 托莱多 · 塞戈维亚 · 萨拉曼卡 · 科英布拉 · 辛特拉 · 里斯本",
    cityIds: ["madrid", "toledo", "segovia", "salamanca", "coimbra", "sintra", "lisbon"],
    color: "#b45309",
    note: "从卡斯蒂利亚高原的无砂浆古罗马大渡槽、三教圣城托莱多与黄金大学萨拉曼卡，一路西行至蝙蝠守护的科英布拉图书馆与欧亚大陆最西端辛特拉罗卡角！"
  },
  {
    id: "renaissance_science_axis",
    name: "拜占庭金箔、文艺复兴与包豪斯纵贯线",
    subtitle: "魏玛 · 班贝格 · 纽伦堡 · 格拉茨 · 帕多瓦 · 拉韦纳 · 阿西西 · 马泰拉",
    cityIds: ["weimar", "bamberg", "nuremberg", "graz", "padua", "ravenna", "assisi", "matera"],
    color: "#8b2635",
    note: "纵贯欧洲最硬核的思想与艺术坐标：歌德与包豪斯诞生地魏玛、伽利略与乔托星空礼拜堂帕多瓦、查士丁尼黄金马赛克拉韦纳，直至九千年石窟古城马泰拉！"
  },
  {
    id: "china_mountains_lingnan",
    name: "江南文脉、徽州山水与岭南美食线",
    subtitle: "南京 · 绍兴 · 黄山 · 福州 · 潮州 · 佛山 · 广州",
    cityIds: ["nanjing", "shaoxing", "huangshan", "fuzhou", "chaozhou", "foshan", "guangzhou"],
    color: "#1f5c4e",
    note: "高铁无缝串联六朝古都、兰亭乌篷船、黄山徽派村落、三坊七巷船政记忆，直抵潮州与顺德佛山两大联合国世界美食之都！"
  }
];

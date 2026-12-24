// 旅行知识库 · 全球核心城市酒店选址、口碑旅宿与地道美食攻略库
// 原则：严格区分人工核验的真实代表酒店/老字号食肆（isCurated: true）与其余城市的国家物价+菜系参考（isCurated: false），绝不杜撰虚构店名
import { STAY_FOOD_BASE_EXPANDED } from "./stay_food_base_expanded.js";
import { STAY_FOOD_A_B1 } from "./stay_food_a_b1.js";
import { STAY_FOOD_A_B2 } from "./stay_food_a_b2.js";
import { STAY_FOOD_A_B3 } from "./stay_food_a_b3.js";
import { STAY_FOOD_A_B4 } from "./stay_food_a_b4.js";
import { STAY_FOOD_A_B5 } from "./stay_food_a_b5.js";
import { STAY_FOOD_A_R1 } from "./stay_food_a_r1.js";
import { STAY_FOOD_A_R2 } from "./stay_food_a_r2.js";
import { STAY_FOOD_A_R3 } from "./stay_food_a_r3.js";
import { STAY_FOOD_COORDS } from "./stay_food_coords.js";

export const CURATED_STAY_FOOD = {
  // ==================== 欧洲 ====================
  paris: {
    stay: {
      districts: [
        { name: "玛黑区 (第3/4区)", tag: "首推 · 步行核心", why: "安全优雅、画廊与独立咖啡馆密布，步行可达卢浮宫、圣母院与蓬皮杜。" },
        { name: "拉丁区 / 圣日耳曼 (第5/6区)", tag: "左岸书卷气", why: "塞纳河南岸人文底蕴极强，治安优良且靠近奥赛、先贤祠与 RER B 机场线。" },
        { name: "蒙帕纳斯 / 巴士底 (第14/11区)", tag: "高性价比枢纽", why: "房价较核心区低 25–35%，地铁四通八达，去凡尔赛宫火车直达。" }
      ],
      avoid: "慎选巴黎北站/东站 (Gare du Nord/Est) 周边及第18/19区偏北边缘，夜间较杂且扒手多。",
      priceTiers: { budget: "¥450–800/晚", mid: "¥1,200–2,100/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The People Paris Marais / St Christopher's", area: "玛黑南侧/运河", priceHint: "约¥320–680", note: "设计现代、交通便利的口碑青旅与平价房" },
        { tier: "口碑精品", name: "Hôtel Jeanne d'Arc Le Marais", area: "玛黑区孚日广场旁", priceHint: "约¥1,350–1,950", note: "位置无敌、法式复古情调极佳的经典精品馆" },
        { tier: "传奇奢华", name: "Hôtel Le Meurice / Ritz Paris", area: "杜乐丽/旺多姆广场", priceHint: "约¥8,500+", note: "巴黎宫殿级历史地标酒店，达利与香奈儿旧居" }
      ]
    },
    food: {
      budgetText: "面包房简餐 ¥60–110 · 小酒馆正餐 ¥200–380",
      dishes: [
        { name: "油封鸭腿 (Confit de Canard)", price: "€18–26", note: "外皮酥脆、肉质脱骨，配蒜香鸭油煎土豆" },
        { name: "法式洋葱汤 (Soupe à l'Oignon)", price: "€9–14", note: "焦糖化洋葱高汤覆烤格吕耶尔芝士脆面包" },
        { name: "红酒炖牛肉 (Bœuf Bourguignon)", price: "€20–28", note: "勃艮第红酒慢炖牛腩，传统法餐灵魂" },
        { name: "手工牛角包 & 可丽饼", price: "€2–12", note: "认准门口标有 Artisan Boulanger 的现烤面包房" }
      ],
      spots: [
        { name: "Bouillon Chartier (歌剧院老店)", type: "百年平价工人食堂", price: "人均€18–26", note: "1896年开业，美好年代大厅吃正宗油封鸭与蜗牛" },
        { name: "Marché des Enfants Rouges", type: "巴黎最古老室内市集", price: "人均€12–20", note: "玛黑区宝藏食集，法式可丽饼、摩洛哥塔吉与奶酪摊云集" },
        { name: "L'As du Fallafel / Café de Flore", type: "玛黑街头 & 左岸文学咖啡", price: "€9 / €15+", note: "前者玛黑必排口碑小吃，后者萨特与波伏娃常坐的思想地标" }
      ],
      tip: "巴黎餐厅账单已依法含服务费 (Service Compris)，无需强制给高额小费；要免费冰水直接说「Une carafe d'eau」。"
    }
  },
  rome: {
    stay: {
      districts: [
        { name: "蒙蒂区 (Monti)", tag: "首推 · 文艺便利", why: "紧邻斗兽场与古罗马广场，石板巷独立小店与餐馆林立，治安远优于火车站北侧。" },
        { name: "纳沃纳 / 万神殿老城", tag: "纯步行核心", why: "走出门即巴洛克广场与喷泉，适合不依赖地铁的经典罗马漫步。" },
        { name: "普拉蒂区 (Prati)", tag: "安静整洁", why: "紧邻梵蒂冈与圣天使堡，街道宽阔有序，性价比和居住舒适度高。" }
      ],
      avoid: "Termini 中心火车站东/南侧小巷夜间鱼龙混杂，若为赶早班火车住附近，尽量选 Via Nazionale 大道一侧。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥1,050–1,850/晚", luxury: "¥4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Beehive Rome", area: "Termini 北侧安静街", priceHint: "约¥320–650", note: "家族经营二十余年的罗马传奇干净青旅与民宿" },
        { tier: "口碑精品", name: "Hotel Artemide / Albergo del Senato", area: "共和国广场/万神殿", priceHint: "约¥1,400–2,200", note: "屋顶露台直望万神殿或高分服务典范" },
        { tier: "传奇奢华", name: "Hotel Hassler Roma", area: "西班牙阶梯顶端", priceHint: "约¥6,500+", note: "俯瞰永恒之城天际线的罗马贵族老牌酒店" }
      ]
    },
    food: {
      budgetText: "披萨/小吃 ¥50–90 · 传统小馆 Trattoria ¥170–320",
      dishes: [
        { name: "培根蛋酱意面 (Carbonara)", price: "€12–16", note: "罗马四大经典面之首：猪颊肉、佩科里诺羊奶酪与蛋黄乳化，绝不加奶油" },
        { name: "黑胡椒奶酪面 (Cacio e Pepe)", price: "€11–15", note: "极简三原料考验厨师乳化功力，咸香辛辣" },
        { name: "罗马炸饭团 (Supplì)", price: "€3–4", note: "番茄肉酱糯米裹拉丝马苏里拉芝士，最佳街头小吃" },
        { name: "犹太式炸洋蓟 (Carciofi alla Giudia)", price: "€7–10", note: "整朵洋蓟炸成金黄酥脆花瓣，罗马犹太区招牌" }
      ],
      spots: [
        { name: "Da Enzo al 29", type: "特拉斯提弗列口碑老馆", price: "人均€28–38", note: "罗马最火家庭式 Trattoria，建议开门前排队" },
        { name: "Supplizio / Bonci Pizzarium", type: "罗马顶级街头炸饭团与切片披萨", price: "人均€8–15", note: "梵蒂冈旁 Bonci 72小时发酵饼底堪称罗马天花板" },
        { name: "Giolitti / Sant'Eustachio Il Caffè", type: "百年手工冰淇淋 & 浓缩咖啡", price: "€3–6", note: "万神殿旁站着喝一杯意大利人公认的经典 Espresso" }
      ],
      tip: "坚决避开热门景点正门口「门口拉客 + 带多国语言食物图片菜单」的餐厅；正餐留意桌位费 (Coperto €2–3/人) 属正常惯例。"
    }
  },
  florence: {
    stay: {
      districts: [
        { name: "圣母百花大教堂 / 领主广场核心", tag: "零通勤漫步", why: "老城极小，住核心区全程步行即可串完乌菲齐、学院美术馆与老桥。" },
        { name: "阿诺河南岸 (Oltrarno)", tag: "匠人烟火气", why: "皮蒂宫与圣灵广场一带避开旅游团喧嚣，遍布地道小酒馆与手工作坊。" }
      ],
      avoid: "老城石板路拖大箱子较累且属于 ZTL 限行区，自驾切勿误闯老城摄像头，火车到达步行 10 分钟内最省心。",
      priceTiers: { budget: "¥350–650/晚", mid: "¥980–1,700/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Bello Firenze / Plus Florence", area: "SMN 火车站旁", priceHint: "约¥280–580", note: "带屋顶露台、社交氛围极佳的高分青旅" },
        { tier: "口碑精品", name: "Hotel Spadai / Plaza Hotel Lucchesi", area: "大教堂/阿诺河畔", priceHint: "约¥1,300–2,000", note: "地理位置和顶楼泳池眺望百花穹顶极赞" },
        { tier: "传奇奢华", name: "Four Seasons Hotel Firenze", area: "历史私人园林内", priceHint: "约¥7,000+", note: "文艺复兴宫殿与百年私家植物园改建" }
      ]
    },
    food: {
      budgetText: "牛肚包简餐 ¥45–80 · 托斯卡纳正餐 ¥220–400",
      dishes: [
        { name: "佛罗伦萨 T 骨牛排 (Bistecca alla Fiorentina)", price: "€55–75/kg", note: "契安尼娜牛肉炭火厚切三成熟，通常 1kg 起点适合 2–3 人分食" },
        { name: "佛罗伦萨牛肚包 (Lampredotto)", price: "€5–6", note: "慢炖皱胃浇绿酱辣油夹硬面包，市民早餐灵魂" },
        { name: "野猪肉宽面 (Pappardelle al Cinghiale)", price: "€14–18", note: "托斯卡纳经典红酒炖野猪肉酱手工宽面" }
      ],
      spots: [
        { name: "Mercato Centrale (中央市场二楼)", type: "历史铁艺美食大厅", price: "人均€12–22", note: "一楼老字号 Nerbone 牛肚包，二楼集合托斯卡纳小吃" },
        { name: "Trattoria Sostanza / Trattoria Mario", type: "百年炭烤牛排老馆", price: "人均€35–55", note: "黄油鸡胸与传统 T 骨牛排闻名全意，务必提前预约" },
        { name: "All'Antico Vinaio", type: "网红现烤佛卡夏三明治", price: "€7–10", note: "乌菲齐旁，松露奶油火腿三明治分量巨大" }
      ],
      tip: "正宗佛罗伦萨 T 骨牛排按重量而非按份计价，传统做法固定三分熟 (Al Sangue)，切勿要求全熟。"
    }
  },
  venice: {
    stay: {
      districts: [
        { name: "多尔索杜罗 / 圣保罗区 (Dorsoduro)", tag: "首推 · 安静艺术", why: "主岛上避开圣马可人海的学院派街区，清晨与夜晚水巷极其静谧。" },
        { name: "梅斯特雷 (Mestre 火车站旁)", tag: "极致性价比", why: "陆地新城，房价仅为主岛一半，坐火车 10 分钟直达威尼斯主岛，拖大箱子免扛桥！" }
      ],
      avoid: "主岛桥梁多为台阶无坡道，带 28 寸大箱建议选靠近水上巴士站 (Vaporetto) 或 Santa Lucia 火车站旁的酒店。",
      priceTiers: { budget: "¥420–750/晚(梅斯特雷)", mid: "¥1,200–2,200/晚(主岛)", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Generator Venice / Anda Venice (Mestre)", area: "朱代卡岛/梅斯特雷", priceHint: "约¥260–600", note: "前者坐拥对岸圣马可夜景，后者陆地极新且性价比高" },
        { tier: "口碑精品", name: "Hotel Ai Mori d'Oriente", area: "卡纳雷吉欧运河", priceHint: "约¥1,350–2,100", note: "威尼斯摩尔风格建筑，闹中取静且贴近本地酒吧街" },
        { tier: "传奇奢华", name: "The Gritti Palace / Belmond Hotel Cipriani", area: "大运河/朱代卡", priceHint: "约¥8,500+", note: "海明威最爱的威尼斯大运河文艺复兴贵族府邸" }
      ]
    },
    food: {
      budgetText: "小食 Cicchetti ¥60–110 · 海鲜正餐 ¥240–420",
      dishes: [
        { name: "威尼斯小食 (Cicchetti)", price: "€2–3.5/个", note: "法棍片配咸鳕鱼泥 (Baccalà Mantecato)、腌沙丁鱼，配一杯 Spritz 站着吃最地道" },
        { name: "墨鱼汁意面 (Spaghetti al Nero di Seppia)", price: "€16–22", note: "泻湖新鲜墨鱼汁烹制，鲜甜浓郁（吃完注意擦嘴）" },
        { name: "海鲜炸物纸筒 (Fritto Misto)", price: "€8–12", note: "街头现炸小鱿鱼、鲜虾与小鱼，边走边吃绝佳" }
      ],
      spots: [
        { name: "Cantina Do Mori / Osteria Al Squero", type: "五百年历史 Bacaro 小酒馆", price: "人均€12–20", note: "一边吃 Cicchetti 一边看对岸手工修造贡多拉船坞" },
        { name: "Osteria alle Testiere", type: "顶级海鲜小馆", price: "人均€65–85", note: "仅二十余个座位的泻湖海鲜殿堂，须提前数周订位" }
      ],
      tip: "圣马可广场露天乐队咖啡座会收每人 €6–12 音乐附加费；站吧台喝咖啡仅 €1.5–2，体验完全不同。"
    }
  },
  london: {
    stay: {
      districts: [
        { name: "布鲁姆斯伯里 / 考文特花园 (WC1/WC2)", tag: "首推 · 博物馆核心", why: "步行即达大英博物馆、国家美术馆与西区剧院，优雅安全。" },
        { name: "南肯辛顿 / 帕丁顿 (SW7/W2)", tag: "机场直达 · 书香区", why: "紧邻自然历史与 V&A 博物馆，希思罗快线/伊丽莎白线直达免换乘。" },
        { name: "国王十字 / 南岸 (King's Cross / Southwark)", tag: "现代高性价比", why: "欧洲之星与多条地铁交汇，泰特现代与博罗市场就在脚下。" }
      ],
      avoid: "伦敦 3 区以外虽便宜但单程地铁往返费高（日封顶£10+），综合时间与交通费建议优先锁定 1–2 区地铁站旁。",
      priceTiers: { budget: "¥450–850/晚", mid: "¥1,350–2,300/晚", luxury: "¥4,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Point A Hotel / Wombat's City Hostel London", area: "国王十字/伦敦塔旁", priceHint: "约¥380–850", note: "紧凑整洁的高分商务微酒店与连锁青旅" },
        { tier: "口碑精品", name: "The Hoxton, Holborn / CitizenM Tower of London", area: "霍尔本/伦敦塔", priceHint: "约¥1,450–2,200", note: "伦敦极具设计感的潮牌精品酒店，顶楼直望塔桥" },
        { tier: "传奇奢华", name: "The Savoy / Claridge's", area: "泰晤士河畔/梅菲尔", priceHint: "约¥6,800+", note: "英伦传奇历史地标与经典下午茶鼻祖" }
      ]
    },
    food: {
      budgetText: "市集/酒吧简餐 ¥100–160 · 正餐 ¥240–450",
      dishes: [
        { name: "周日烤肉 (Sunday Roast)", price: "£20–30", note: "烤牛肉配约克郡布丁、烤土豆与肉汁，英国最值得体验的正餐" },
        { name: "炸鱼薯条 (Fish & Chips)", price: "£14–19", note: "现炸黑线鳕鱼配麦芽醋与豌豆泥" },
        { name: "全套英式早餐 & 印巴咖喱", price: "£12–22", note: "伦敦拥有印度本土之外最好的咖喱与多元移民料理" },
        { name: "惠灵顿牛排 / 司康下午茶", price: "£45–75", note: "英式高级料理与茶文化精华" }
      ],
      spots: [
        { name: "Borough Market (博罗市场)", type: "千年历史露天美食市集", price: "人均£12–20", note: "油封鸭卷、现开生蚝、黑松露意面与手冲咖啡必打卡" },
        { name: "Dishoom (孟买复古咖啡餐馆)", type: "全伦敦排队王印式料理", price: "人均£25–35", note: "黑扁豆糊、烤羊排与培根馕封神，早餐亦极佳" },
        { name: "Flat Iron / The Churchill Arms", type: "平价牛排 & 花海历史酒馆", price: "人均£18–26", note: "Flat Iron 招牌平价牛排免费送冰激凌，性价比极高" }
      ],
      tip: "伦敦大多数餐厅会在账单自动加收 12.5% 可选服务费 (Optional Service Charge)，看清账单避免重复给小费。"
    }
  },
  barcelona: {
    stay: {
      districts: [
        { name: "扩展区 (Eixample)", tag: "首推 · 格子街区安全舒适", why: "米拉之家、巴特罗之家所在地，街道开阔明亮、治安好且遍布精品餐馆。" },
        { name: "格拉西亚区 (Gràcia)", tag: "本地波西米亚风情", why: "远离拉姆布拉大街游客喧嚣，广场小酒馆氛围极佳，步行可达古埃尔公园。" }
      ],
      avoid: "拉瓦尔区 (El Raval) 南部与兰布拉大道夜巷扒手极多，务必背包前背且手机不离手。",
      priceTiers: { budget: "¥380–700/晚", mid: "¥1,100–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Yeah Barcelona Hostel / Toc Hostel", area: "扩展区/大学广场", priceHint: "约¥280–620", note: "全欧口碑顶尖、带屋顶泳池的超高分青旅" },
        { tier: "口碑精品", name: "H10 Casa Mimosa / Praktik Bakery", area: "米拉之家旁", priceHint: "约¥1,350–2,050", note: "后者一楼就是现烤香喷喷的手工面包房" },
        { tier: "传奇奢华", name: "Hotel Arts / Mandarin Oriental Barcelona", area: "感恩大道/海滨", priceHint: "约¥5,500+", note: "感恩大道现代主义建筑群核心奢华体验" }
      ]
    },
    food: {
      budgetText: "Tapas 简餐 ¥90–150 · 海鲜饭正餐 ¥200–360",
      dishes: [
        { name: "伊比利亚火腿 & 番茄面包 (Pa amb Tomàquet)", price: "€12–24", note: "加泰罗尼亚餐桌基石，橡果级黑标火腿入口即化" },
        { name: "墨鱼汁/海鲜烤饭 (Paella / Arroz Negro)", price: "€18–26/人", note: "真正好海鲜饭带锅巴 (Socarrat) 且常为两人起锅" },
        { name: "蒜香橄榄油鲜虾 & 蜂蜜茄子 (Tapas)", price: "€8–14", note: "配冰镇桑格利亚或卡瓦起泡酒 (Cava)" }
      ],
      spots: [
        { name: "Cervecería Catalana / Ciudad Condal", type: "扩展区传奇 Tapas 酒馆", price: "人均€25–35", note: "鹅肝牛排配蛋、海鲜小食水准极稳，适合错峰去" },
        { name: "Mercat de Sant Antoni / La Boqueria", type: "在地市集与波盖利亚", price: "人均€10–18", note: "波盖利亚往里走避开门口游客高价杯，Sant Antoni 更地道" },
        { name: "Bar Cañete", type: "顶级吧台海鲜 Tapas", price: "人均€40–55", note: "看着厨师现场烹制加泰罗尼亚经典小菜" }
      ],
      tip: "西班牙正餐时间极晚（午餐 13:30–15:30，晚餐 20:30 后才热闹），中午找「Menú del Día」工作日套餐（€14–18 含三道菜+酒水）最划算。"
    }
  },
  madrid: {
    stay: {
      districts: [
        { name: "文学区 (Barrio de las Letras)", tag: "首推 · 艺术金三角", why: "步行 5 分钟即普拉多、提森与索菲亚三大美术馆，塞万提斯故居片区雅致安全。" },
        { name: "萨拉曼卡 / 钱贝里区", tag: "高端安静街区", why: "马德里最优雅宜居的本地富人区与美食聚集地。" }
      ],
      avoid: "太阳门广场 (Sol) 极度喧闹拥挤，浅眠者避开正对主广场的临街房。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥950–1,650/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Hat Madrid / Ok Hostel", area: "马约尔广场旁", priceHint: "约¥240–550", note: "带绝美日落天台酒吧的设计感青旅" },
        { tier: "口碑精品", name: "Only YOU Boutique Hotel Madrid", area: "丘埃卡区", priceHint: "约¥1,400–2,000", note: "19世纪老宅改造的书店风情精品酒店" },
        { tier: "传奇奢华", name: "Mandarin Oriental Ritz, Madrid", area: "普拉多大道", priceHint: "约¥6,000+", note: "紧邻普拉多博物馆的百年皇室级地标" }
      ]
    },
    food: {
      budgetText: "小吃/午间套餐 ¥80–130 · 正餐 ¥180–320",
      dishes: [
        { name: "油条配浓热巧 (Churros con Chocolate)", price: "€5–7", note: "马德里清晨与深夜的灵魂甜点" },
        { name: "马德里炖菜 (Cocido Madrileño) & 炸鱿鱼三明治", price: "€5–22", note: "鹰嘴豆慢炖多肉老汤与马约尔广场国民小吃" },
        { name: "炭烤乳猪 (Cochinillo)", price: "€26–32", note: "卡斯蒂利亚传统名菜，皮脆到能用瓷盘切开" }
      ],
      spots: [
        { name: "Chocolatería San Ginés", type: "1894年24小时油条老店", price: "人均€6", note: "百年传奇，现炸脆油条蘸浓稠不腻热巧克力" },
        { name: "Mercado de San Miguel", type: "玻璃铁艺美食市集", price: "人均€15–25", note: "一站式尝遍伊比利亚火腿、橄榄串与海鲜小食" },
        { name: "Sobrino de Botín", type: "吉尼斯认证世界最古老餐厅(1725)", price: "人均€45–60", note: "海明威《太阳照常升起》结尾同款烤乳猪老店，须预约" }
      ],
      tip: "马德里众多酒吧点一杯酒水常会免费送一盘小 Tapas，傍晚去 La Latina 区的 Cava Baja 街逐家串吧（Tapear）最爽。"
    }
  },
  athens: {
    stay: {
      districts: [
        { name: "普拉卡 / 库卡基区 (Plaka / Koukaki)", tag: "首推 · 卫城脚下", why: "步行 5–10 分钟即达卫城与卫城博物馆，库卡基更是本地年轻人的咖啡与餐馆宝地。" },
        { name: "科洛纳基 (Kolonaki)", tag: "高端安全优雅", why: "狼山脚下大使馆与精品书店聚集区，治安最好。" }
      ],
      avoid: "避开奥莫尼亚广场 (Omonia) 与 Metaxourgeio 偏僻街巷，夜间观感较差。",
      priceTiers: { budget: "¥260–500/晚", mid: "¥750–1,350/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Athens Backpackers / Bedbox Hostel", area: "卫城脚下/蒙纳斯提拉奇", priceHint: "约¥180–420", note: "天台直望夜晚亮灯帕特农神庙的超高性价比选择" },
        { tier: "口碑精品", name: "AthensWas Design Hotel / Electra Metropolis", area: "卫城步行街/宪法广场", priceHint: "约¥1,200–1,900", note: "顶楼露台餐厅正对卫城巨岩" },
        { tier: "传奇奢华", name: "Hotel Grande Bretagne", area: "宪法广场", priceHint: "约¥4,200+", note: "1874年希腊国宾级历史传奇大酒店" }
      ]
    },
    food: {
      budgetText: "烤肉卷简餐 ¥35–65 · 传统酒馆 Taverna ¥120–220",
      dishes: [
        { name: "希腊烤肉卷 (Souvlaki / Gyros Pita)", price: "€3.5–4.5", note: "炭烤猪鸡肉配酸奶黄瓜酱 (Tzatziki) 与薯条，学生党神仙平价美食" },
        { name: "慕萨卡 (Moussaka)", price: "€11–15", note: "烤茄子、肉酱与奶香白酱层层焗烤，希腊国菜" },
        { name: "希腊沙拉配费塔羊奶酪 & 炭烤章鱼", price: "€8–18", note: "整块 Feta 淋初榨橄榄油配甜脆番茄，清爽解暑" }
      ],
      spots: [
        { name: "Kostas / Hoocut", type: "老牌与新派 Souvlaki 烤肉卷", price: "人均€5–8", note: "宪法广场旁 Kostas 卖了几十年，每天售罄打烊" },
        { name: "Karamanlidika (百年熟食酒馆)", type: "中央市场旁安纳托利亚-希腊小馆", price: "人均€20–28", note: "悬挂火腿奶酪墙下吃风味烤肉与免费餐后甜点" },
        { name: "Varvakios 中央市场", type: "百年海鲜与橄榄市集", price: "人均€8–15", note: "感受最生猛的雅典市井烟火" }
      ],
      tip: "在希腊传统 Taverna 吃完结账后，老板常免费赠送一盘哈密瓜、酸奶或甜酒，这是地中海待客礼仪无需加钱。"
    }
  },
  vienna: {
    stay: {
      districts: [
        { name: "内城区 (第1区) / 博物馆区 (第7区 Neubau)", tag: "首推 · 艺术音乐核心", why: "步行覆盖金色大厅、艺术史博物馆与国家歌剧院；第7区年轻设计小店多、性价比更高。" },
        { name: "威登区 (第4区 Wieden)", tag: "安静文艺性价比", why: "紧邻纳旭市场与卡尔教堂，步行 10 分钟即金色大厅。" }
      ],
      avoid: "全城治安极佳几乎无雷区，仅需注意圣诞季/音乐季提前 2 个月订房。",
      priceTiers: { budget: "¥350–650/晚", mid: "¥950–1,650/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Wombat's City Hostel Vienna Naschmarkt", area: "纳旭市场旁", priceHint: "约¥240–520", note: "维也纳公认口碑最佳的干净大空间青旅" },
        { tier: "口碑精品", name: "Hotel Altstadt Vienna / 25hours Hotel", area: "第7区博物馆区", priceHint: "约¥1,200–1,900", note: "每间房由不同艺术家设计的奥地利精品酒店" },
        { tier: "传奇奢华", name: "Hotel Sacher Wien", area: "国家歌剧院正对面", priceHint: "约¥5,500+", note: "原版萨赫巧克力蛋糕诞生地，帝国气质拉满" }
      ]
    },
    food: {
      budgetText: "香肠摊/咖啡馆 ¥70–120 · 传统正餐 ¥180–320",
      dishes: [
        { name: "维也纳炸小牛排 (Wiener Schnitzel)", price: "€20–28", note: "锤薄如纸金黄蓬松，挤柠檬汁配蔓越莓果酱与土豆沙拉" },
        { name: "清炖牛肉 (Tafelspitz)", price: "€24–30", note: "弗朗茨·约瑟夫皇帝最爱，先喝牛骨清汤再吃嫩牛肉配苹果辣根酱" },
        { name: "萨赫蛋糕 & 皇帝煎饼 (Kaiserschmarrn)", price: "€8–14", note: "配一杯维也纳 Mélange 咖啡，体验非遗咖啡馆文化" }
      ],
      spots: [
        { name: "Figlmüller (Bäckerstraße)", type: "比脸还大的百年炸猪/牛排馆", price: "人均€26–35", note: "1905年创立，务必官网提前订位" },
        { name: "Café Central / Café Sperl", type: "非遗百年思想家咖啡馆", price: "人均€12–18", note: "前者弗洛伊德与托洛茨基常去，后者人少且保留1880年原貌" },
        { name: "Bitzinger Würstelstand", type: "歌剧院旁传奇芝士香肠摊", price: "人均€6–9", note: "听完音乐会来一根爆浆 Käsekrainer 芝士肠配啤酒绝了" }
      ],
      tip: "维也纳传统咖啡馆点一杯咖啡可以安静看书坐一下午，服务员会配一杯冰水，不会催客。"
    }
  },
  prague: {
    stay: {
      districts: [
        { name: "小城区 (Malá Strana)", tag: "首推 · 童话静谧", why: "查理大桥西端、布拉格城堡脚下，清晨雾气中的巴洛克石板路美到失语。" },
        { name: "老城 / 新城 (Staré / Nové Město)", tag: "高性价比便利", why: "步行串完天文钟、国家博物馆与火车站，餐饮选择最密集。" }
      ],
      avoid: "老城广场附近兑换货币谨防黑心高手续费换汇点（永远先看汇率或直接刷卡）。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥680–1,250/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The RoadHouse Prague / Sophie's Hostel", area: "老城/新城", priceHint: "约¥180–420", note: "多次入选全球十佳青旅，洁净温馨" },
        { tier: "口碑精品", name: "Archibald at the Charles Bridge / Mosaic House", area: "查理大桥/新城", priceHint: "约¥850–1,400", note: "开窗见伏尔塔瓦河或现代设计生态酒店" },
        { tier: "传奇奢华", name: "Augustine, a Luxury Collection Hotel", area: "小城区修道院", priceHint: "约¥3,500+", note: "13世纪圣托马斯修道院改建，仍自酿修道院啤酒" }
      ]
    },
    food: {
      budgetText: "捷克啤酒馆正餐 ¥80–150（欧洲物价洼地！）",
      dishes: [
        { name: "捷克烤猪肘 (Pečené Vepřové Koleno)", price: "350–480克朗(约¥110–150)", note: "黑啤腌制烤至外皮焦脆，分量极大够2人分食" },
        { name: "奶油炖牛肉配面包片 (Svíčková)", price: "240–320克朗(约¥80)", note: "捷克国菜，根茎蔬菜浓酱配蔓越莓与松软馒头片 (Knedlíky)" },
        { name: "现打皮尔森鲜啤 (Pilsner Urquell)", price: "60–80克朗(约¥20)", note: "比矿泉水还便宜的捷克国宝拉格，认准 Tankovna 铜罐鲜啤" }
      ],
      spots: [
        { name: "Lokál Dlouhááá", type: "本地人最爱铜罐鲜啤食堂", price: "人均¥95–130", note: "捷克最地道平价正餐与现打绵密泡沫皮尔森啤酒" },
        { name: "Café Louvre (卢浮咖啡馆)", type: "1902年卡夫卡与爱因斯坦常去", price: "人均¥80–120", note: "高挑复古大厅，早餐、热巧与传统捷克菜均平价美味" }
      ],
      tip: "街头满街卖的「烟囱卷 Trdelník」其实是现代游客零食而非传统捷克菜，尝个鲜即可不必排长队。"
    }
  },
  istanbul: {
    stay: {
      districts: [
        { name: "卡拉柯伊 / 贝伊奥卢 (Karaköy / Galata)", tag: "首推 · 现代活力", why: "加拉塔大桥北岸，既有百年石塔老街又有独立咖啡馆、电车与渡轮枢纽，夜生活丰富。" },
        { name: "苏丹艾哈迈德老城 (Sultanahmet)", tag: "古迹零距离", why: "圣索菲亚、蓝色清真寺与托普卡帕宫步行 5 分钟全覆盖，适合首次短途打卡。" },
        { name: "卡德柯伊 (Kadıköy 亚洲区)", tag: "在地美食天堂", why: "避开欧洲区游客溢价，坐 20 分钟渡轮横跨博斯普鲁斯海峡上班级通勤极其治愈。" }
      ],
      avoid: "老城拉客兜售地毯/高价餐厅极多，切忌跟陌生热情搭讪者去酒吧喝酒（经典宰客套路）。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥680–1,300/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Cheers Hostel / Moda Suites", area: "老城/亚洲区", priceHint: "约¥180–420", note: "顶楼露台直面圣索菲亚大教堂穹顶" },
        { tier: "口碑精品", name: "Bank Hotel Istanbul / Hammamhane", area: "卡拉柯伊/楚库尔朱马", priceHint: "约¥1,050–1,750", note: "19世纪银行旧址与古董街区精品公寓" },
        { tier: "传奇奢华", name: "Four Seasons Bosphorus / Çırağan Palace Kempinski", area: "博斯普鲁斯海峡岸", priceHint: "约¥5,000+", note: "奥斯曼苏丹临海皇宫改建" }
      ]
    },
    food: {
      budgetText: "街头烤肉/鱼包 ¥35–70 · 传统正餐 ¥120–240",
      dishes: [
        { name: "博斯普鲁斯烤鲭鱼卷 (Balık Dürüm)", price: "约¥30–45", note: "炭烤鲭鱼加洋葱漆树粉与柠檬汁，海峡岸边灵魂味道" },
        { name: "瓦罐焖肉 / 阿达纳烤肉 (Testi / Adana Kebab)", price: "约¥65–110", note: "炭火现烤羊肉配烤青椒与拉瓦什薄饼" },
        { name: "巴克拉瓦果仁蜜饼 & 土耳其红茶", price: "约¥25–45", note: "几十层酥皮夹安泰普开心果，配无糖热红茶解腻" },
        { name: "全套土耳其早餐 (Serpme Kahvaltı)", price: "约¥70–120/人", note: "铺满整张桌子的蜂蜜凝脂奶油 (Kaymak)、奶酪、橄榄与番茄炒蛋 (Menemen)" }
      ],
      spots: [
        { name: "Karaköy Güllüoğlu", type: "1843年全土第一果仁蜜饼老店", price: "人均¥35–55", note: "开心果巴克拉瓦天花板，就在加拉塔桥北" },
        { name: "Çiya Sofrası (亚洲区卡德柯伊)", type: "Netflix 纪录片推荐安纳托利亚古菜馆", price: "人均¥95–150", note: "复原土耳其各地濒危乡土菜，每日换菜单" },
        { name: "Tarihi Eminönü Balık Ekmek", type: "金角湾烤鱼摊", price: "人均¥35", note: "伴着海鸥与清真寺剪影吃现烤鲭鱼三明治" }
      ],
      tip: "土耳其近年通胀快，部分景区菜单会标欧元价或临时涨价，点单前务必确认纸质菜单明确标价。"
    }
  },
  munich: {
    stay: {
      districts: [
        { name: "老城区 / 马克斯近郊 (Altstadt / Maxvorstadt)", tag: "首推 · 大学与博物馆区", why: "紧邻慕尼黑大学、老绘画陈列馆与玛丽恩广场，氛围安全优雅。" },
        { name: "伊萨尔河畔 (Glockenbach / Haidhausen)", tag: "本地生活感", why: "步行可达德意志博物馆，夜晚河畔小酒馆与啤酒花园惬意极了。" }
      ],
      avoid: "十月啤酒节 (Oktoberfest) 期间房价暴涨 3–4 倍，务必提前半年以上预订。",
      priceTiers: { budget: "¥380–700/晚", mid: "¥1,050–1,800/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Wombat's City Hostel Munich / Motel One", area: "中央车站/森德灵门", priceHint: "约¥300–750", note: "德系极简高口碑设计连锁 Motel One 闭眼不踩雷" },
        { tier: "口碑精品", name: "Platzl Hotel / Hotel Torbräu", area: "皇家啤酒屋旁", priceHint: "约¥1,400–2,100", note: "巴伐利亚老城核心，出门 2 分钟即 HB 啤酒屋" },
        { tier: "传奇奢华", name: "Hotel Bayerischer Hof", area: "老城核心", priceHint: "约¥4,500+", note: "慕尼黑安全会议主办地，百年历史名店" }
      ]
    },
    food: {
      budgetText: "谷物市场简餐 ¥70–110 · 啤酒馆正餐 ¥170–290",
      dishes: [
        { name: "巴伐利亚脆皮烤猪肘 (Schweinshaxe)", price: "€20–26", note: "外皮咔嚓酥脆配土豆团子与酸菜，配 1 升装大杯拉格" },
        { name: "慕尼黑白香肠 (Weißwurst)", price: "€9–13", note: "仅在正午 12 点前供应的传统早餐，配甜芥末酱与碱水扭结面包 (Brezel)" }
      ],
      spots: [
        { name: "Augustiner-Keller / Hofbräuhaus (HB)", type: "百年皇家与本地最爱啤酒馆", price: "人均€22–32", note: "HB 看热闹，Augustiner 木桶现打鲜啤更受慕尼黑本地人推崇" },
        { name: "Viktualienmarkt (谷物市场)", type: "老城露天美食市集", price: "人均€10–16", note: "正午在栗子树下喝啤酒吃烤香肠与猪排汉堡" }
      ],
      tip: "在巴伐利亚传统啤酒花园 (Biergarten)，允许自己带外食进去，只需在里面买啤酒即可入座（有桌布区除外）。"
    }
  },
  amsterdam: {
    stay: {
      districts: [
        { name: "约旦区 / 九条小街 (Jordaan)", tag: "首推 · 最美运河画卷", why: "远离红灯区喧嚣，运河石桥、独立书店与百年棕咖啡馆最集中。" },
        { name: "博物馆广场 / 德佩普区 (De Pijp)", tag: "艺术与美食潮区", why: "步行到梵高/国立博物馆，且拥有全城最好的艾伯特露天市场与各国美食。" }
      ],
      avoid: "红灯区 (De Wallen) 夜晚极吵；若预算紧可住 Sloterdijk 或 Noord 渡轮北岸，免费渡轮 5 分钟进主城。",
      priceTiers: { budget: "¥480–900/晚", mid: "¥1,400–2,400/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "ClinkNOORD / Flying Pig Uptown", area: "北岸渡轮/冯德尔公园", priceHint: "约¥320–720", note: "免费 24 小时渡轮直达中央车站，空间宽敞" },
        { tier: "口碑精品", name: "Hotel Pulitzer / The Hoxton Amsterdam", area: "运河带", priceHint: "约¥1,800–2,800", note: "多栋 17 世纪黄金时代运河联排屋打通而成" },
        { tier: "传奇奢华", name: "Waldorf Astoria Amsterdam", area: "绅士运河", priceHint: "约¥6,500+", note: "六座 17 世纪运河贵族豪宅合一" }
      ]
    },
    food: {
      budgetText: "街头小吃 ¥60–100 · 正餐 ¥200–350",
      dishes: [
        { name: "现烤焦糖华夫饼 (Stroopwafel)", price: "€3.5–5", note: "市集现烙夹热肉桂焦糖浆，比超市盒装好吃十倍" },
        { name: "荷兰生鲱鱼三明治 (Haring)", price: "€5–6", note: "肥美不腥配生洋葱碎与酸黄瓜，勇者必尝经典" },
        { name: "印尼米饭大餐 (Rijsttafel)", price: "€30–45", note: "大航海殖民历史留下的独特遗产，一次上十几道印尼风味小碟" }
      ],
      spots: [
        { name: "Albert Cuyp Market (艾伯特市场)", type: "百年露天市集", price: "人均€10–15", note: "Rudi's 原创现烤焦糖华夫饼与现炸鳕鱼块 (Kibbeling)" },
        { name: "Foodhallen / Café Winkel 43", type: "电车库美食厅 & 全城第一苹果派", price: "人均€10–22", note: "Winkel 43 的厚奶油现烤苹果派值得专程排队" }
      ],
      tip: "阿姆斯特丹几乎全面无现金化 (PIN Only)，准备支持 Visa/Mastercard 感应支付的卡最省事。"
    }
  },
  lisbon: {
    stay: {
      districts: [
        { name: "拜萨 / 希亚多区 (Baixa / Chiado)", tag: "首推 · 平地枢纽", why: "里斯本是七丘之城，拜萨区地势平坦，地铁/火车去辛特拉与贝伦极方便。" },
        { name: "普林西比雷亚尔 (Príncipe Real)", tag: "设计雅致", why: "高雅花园街区，精品买手店与观景餐馆林立。" }
      ],
      avoid: "阿尔法玛老城坡陡台阶多，带大行李箱住山坡深处会拖到怀疑人生。",
      priceTiers: { budget: "¥280–550/晚", mid: "¥850–1,500/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Home Lisbon Hostel / Yes! Lisbon Hostel", area: "拜萨核心", priceHint: "约¥220–480", note: "常年蝉联全球最佳青旅，甚至提供“妈妈家常晚餐”" },
        { tier: "口碑精品", name: "AlmaLusa Baixa / Memmo Alfama", area: "老城/阿尔法玛", priceHint: "约¥1,200–1,850", note: "红顶老城与特茹河无边泳池视野绝佳" },
        { tier: "传奇奢华", name: "Four Seasons Hotel Ritz Lisbon", area: "爱德华七世公园", priceHint: "约¥5,000+", note: "屋顶跑道俯瞰全城的老牌名殿" }
      ]
    },
    food: {
      budgetText: "蛋挞简餐 ¥50–90 · 海鲜正餐 ¥150–260",
      dishes: [
        { name: "葡式焦糖蛋挞 (Pastel de Nata)", price: "€1.3–1.5/个", note: "刚出炉撒肉桂粉与糖霜，酥皮薄脆如蝉翼" },
        { name: "百变盐渍鳕鱼 (Bacalhau à Brás)", price: "€14–18", note: "葡萄牙号称有 365 种鳕鱼做法，蛋液炒土豆丝配鳕鱼最经典" },
        { name: "海鲜泡饭 (Arroz de Marisco) & 烤沙丁鱼", price: "€18–26", note: "鲜汤浸润米粒，满满大西洋螃蟹、蛤蜊与大虾" }
      ],
      spots: [
        { name: "Pastéis de Belém (1837创始老店)", type: "贝伦百年秘方蛋挞鼻祖", price: "€1.4/个", note: "修道院秘方传承近两百年，建议直接进蓝白瓷砖内堂坐吃免排外带长队" },
        { name: "Time Out Market Lisboa / Cervejaria Ramiro", type: "名厨食集 & 海鲜朝圣地", price: "人均€18–45", note: "Ramiro 蒜蓉老虎虾与鹅颈藤壶堪称海鲜狂欢" }
      ],
      tip: "葡萄牙餐厅落座后服务员端上的面包、橄榄与奶酪 (Couvert) 不是免费的，不吃可直接退回不收费。"
    }
  },
  budapest: {
    stay: {
      districts: [
        { name: "佩斯内城 (第5区 Belváros)", tag: "首推 · 河岸精华", why: "紧邻国会大厦、链子桥与圣伊什特万圣殿，步行与电车极其顺畅。" },
        { name: "犹太区 (第7区 Erzsébetváros)", tag: "废墟酒吧与美食", why: "年轻活力与复古文化聚集地，性价比极高。" }
      ],
      avoid: "住第7区主酒吧街 (Kazinczy utca) 临街低楼层周末凌晨会较吵。",
      priceTiers: { budget: "¥200–420/晚", mid: "¥650–1,200/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Maverick City Lodge / Wombat's Budapest", area: "第7区", priceHint: "约¥150–380", note: "高颜值中欧平价精品青旅" },
        { tier: "口碑精品", name: "Aria Hotel Budapest / Callas House", area: "圣殿旁/安德拉什大街", priceHint: "约¥1,100–1,800", note: "音乐主题奢华精品馆，楼顶可瞰大教堂穹顶" },
        { tier: "传奇奢华", name: "Four Seasons Hotel Gresham Palace", area: "链子桥东端", priceHint: "约¥4,500+", note: "新艺术运动巅峰建筑，直面布达城堡夜景" }
      ]
    },
    food: {
      budgetText: "市场小吃 ¥45–80 · 传统正餐 ¥120–220",
      dishes: [
        { name: "匈牙利红椒牛肉汤 (Goulash / Gulyás)", price: "约¥45–70", note: "甜红椒粉慢炖牛肉土豆胡萝卜，暖胃灵魂国菜" },
        { name: "香煎鹅肝 (Libamáj)", price: "约¥110–160", note: "全球性价比最高的顶级鹅肝产地，配托卡伊贵腐甜酒绝配" },
        { name: "兰戈斯炸面饼 (Lángos)", price: "约¥25–35", note: "现炸蓬松面饼抹蒜油、酸奶油与拉丝奶酪" }
      ],
      spots: [
        { name: "中央大市场 (Central Market Hall)", type: "百年铁艺市场", price: "人均¥45–70", note: "一楼买红椒粉与鹅肝酱，二楼吃现炸 Lángos" },
        { name: "Menza / Gettó Gulyás", type: "复古口碑匈牙利餐馆", price: "人均¥130–190", note: "鸭腿、鹅肝与红椒鸡炖面疙瘩闭眼点" },
        { name: "Szimpla Kert", type: "世界第一座废墟酒吧", price: "饮品¥35起", note: "废弃老宅改建的奇幻艺术空间，周日上午还变身农夫市集" }
      ],
      tip: "匈牙利使用福林 (HUF) 而非欧元，刷卡最稳；若在街头餐厅付欧元往往汇率极差。"
    }
  },
  belgrade: {
    stay: {
      districts: [
        { name: "老城区 (Stari Grad / 米哈伊洛大公街)", tag: "首推 · 零距离步行", why: "步行覆盖卡莱梅格丹城堡、共和广场与波西米亚街，治安极佳且对中国游客极友好。" },
        { name: "多尔乔尔区 (Dorćol)", tag: "独立咖啡与工业风", why: "多瑙河畔历史老区，遍布精品烘焙与设计小酒馆。" }
      ],
      avoid: "机场打车务必在到达厅官方出租车柜台领固定价凭证 (Taxi Voucher)，切勿搭黑车。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥500–900/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "San Art Floating Hostel / Good People Design Hostel", area: "多瑙河船屋/市中心", priceHint: "约¥150–320", note: "体验住多瑙河船屋或高颜值设计师青旅" },
        { tier: "口碑精品", name: "Hotel Moskva / Mama Shelter Belgrade", area: "老城核心", priceHint: "约¥750–1,250", note: "莫斯科酒店是百年新艺术地标，楼下甜点咖啡极赞" },
        { tier: "传奇奢华", name: "Square Nine Hotel Belgrade", area: "学生广场", priceHint: "约¥2,400+", note: "巴尔干公认设计水准最高的顶级奢华酒店" }
      ]
    },
    food: {
      budgetText: "烤肉/博雷克 ¥30–60 · 卡法纳酒馆正餐 ¥90–160",
      dishes: [
        { name: "巴尔干炭烤肉肠 (Ćevapi) & 巨型肉饼 (Pljeskavica)", price: "约¥35–55", note: "配卡伊马克奶酪酱 (Kajmak) 与现烤松软大饼，肉食者狂喜" },
        { name: "千层咸酥饼 (Burek)", price: "约¥15–22", note: "牛肉或芝士馅酥皮饼配无糖酸奶，地道巴尔干早餐" },
        { name: "塞式烤肉大拼盘 & 水果白兰地 (Rakija)", price: "约¥100–150", note: "份量惊人，通常一份烤肉够两个人吃" }
      ],
      spots: [
        { name: "Kafana ? (问号酒馆, 1823)", type: "贝城最古老传统卡法纳酒馆", price: "人均¥95–130", note: "两百年历史老屋，吃传统炖肉配手风琴民谣" },
        { name: "Tri Šešira (三顶帽子)", type: "斯卡达利亚波西米亚街百年老店", price: "人均¥120–170", note: "石板街现场民间乐队伴奏，巴尔干风情巅峰" }
      ],
      tip: "塞尔维亚烤肉分量极大（一份往往 400g+），点菜切记循序渐进别点多；部分老式 Kafana 仍允许室内吸烟。"
    }
  },
  zurich: {
    stay: {
      districts: [
        { name: "老城区 (第1区 Altstadt / 利马特河畔)", tag: "首推 · 典雅便利", why: "中央火车站、ETH 苏黎世联邦理工与老城教堂全在步行 15 分钟圈。" },
        { name: "苏黎世西区 (第5区 Zürich-West)", tag: "工业潮区性价比", why: "老造船厂与高架桥改造的现代设计区，房价较老城低 25%。" }
      ],
      avoid: "瑞士物价全欧最高，普通超市 Coop/Migros 熟食区与学生食堂是极好的省钱法宝。",
      priceTiers: { budget: "¥550–950/晚", mid: "¥1,600–2,600/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zurich Youth Hostel / Motel One Zürich", area: "湖畔/老城边缘", priceHint: "约¥420–1,100", note: "瑞士高标准极净青旅与高性价比商务酒店" },
        { tier: "口碑精品", name: "25hours Hotel Langstrasse / Marktgasse Hotel", area: "西区/老城", priceHint: "约¥1,700–2,500", note: "设计极富巧思，细节质感极高" },
        { tier: "传奇奢华", name: "Baur au Lac / The Dolder Grand", area: "苏黎世湖畔/半山", priceHint: "约¥7,000+", note: "全球顶级银行家与艺术家云集的百年传奇" }
      ]
    },
    food: {
      budgetText: "超市/简餐 ¥110–180 · 传统正餐 ¥280–480",
      dishes: [
        { name: "苏黎世奶油小牛肉配土豆饼 (Zürcher Geschnetzeltes & Rösti)", price: "CHF 38–48", note: "白葡萄酒蘑菇奶油嫩牛肉配焦香土豆丝饼，本城第一名菜" },
        { name: "瑞士奶酪火锅 (Cheese Fondue)", price: "CHF 30–38/人", note: "格吕耶尔与艾门塔尔奶酪融化配白葡萄酒蘸面包块" }
      ],
      spots: [
        { name: "Zeughauskeller (1487年军械库餐厅)", type: "中世纪兵器库改建名馆", price: "人均CHF 35–48", note: "性价比在苏黎世算良心，必点奶油小牛肉与烤香肠" },
        { name: "ETH 联邦理工露台食堂 / Sprüngli", type: "学霸食堂 & 百年马卡龙老店", price: "CHF 12 / CHF 18", note: "ETH Polyterrasse 露台免费俯瞰全城，Sprüngli 的 Luxemburgerli 迷你马卡龙必尝" }
      ],
      tip: "苏黎世全城有 1,200+ 座街头历史饮水喷泉，只要没写「Kein Trinkwasser」都是可直接装瓶的阿尔卑斯冰川山泉水！"
    }
  },
  // ==================== 日本 & 韩国 ====================
  tokyo: {
    stay: {
      districts: [
        { name: "新宿 / 涩谷", tag: "交通与夜游之王", why: "JR 山手线、机场快线与私铁核心枢纽，吃喝购物到深夜无压力。" },
        { name: "上野 / 浅草", tag: "高性价比 · 成田直达", why: "京成 Skyliner 41 分钟直达上野，房价较新宿/银座低 25–35%，紧邻国立博物馆与阿美横丁。" },
        { name: "银座 / 东京站周边", tag: "精致安静 · 新干线直连", why: "街道整洁高级，去京都/大阪乘新干线极其方便，商务精品酒店云集。" }
      ],
      avoid: "歌舞伎町核心极小巷夜间拉客多，住新宿建议选西新宿或新宿三丁目侧；日本酒店多按“人头”而非按“间”计费，预订时务必填准入住人数。",
      priceTiers: { budget: "¥280–550/晚", mid: "¥750–1,450/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Nine Hours (胶囊美学) / Dormy Inn 上野", area: "新宿/上野", priceHint: "约¥240–750", note: "Dormy Inn 带免费天然温泉大浴场+免费宵夜酱油拉面，神级体验" },
        { tier: "口碑精品", name: "Mitsui Garden Hotel (三井花园) / TRUNK(HOTEL)", area: "银座/涩谷", priceHint: "约¥1,050–1,800", note: "日式精致设计、房间干湿分离与早餐极佳" },
        { tier: "传奇奢华", name: "Aman Tokyo / Park Hyatt Tokyo", area: "大手町/西新宿", priceHint: "约¥6,500+", note: "前者高空日式禅意巅峰，后者《迷失东京》取景传奇" }
      ]
    },
    food: {
      budgetText: "拉面/定食 ¥50–90 · 烤肉/寿司正餐 ¥180–450",
      dishes: [
        { name: "江户前寿司 & 筑地海鲜丼", price: "¥1,500–6,000日元", note: "清晨筑地场外市场或高性价比立食寿司体验极佳" },
        { name: "东京酱油/柚子盐/蘸面 (Ramen / Tsukemen)", price: "¥950–1,400日元(约¥50–70)", note: "门口食券机点单，汤头流派极丰富" },
        { name: "炸猪排定食 (Tonkatsu) & 炭火烧鸟", price: "¥1,600–4,000日元", note: "低温慢炸里脊配高丽菜丝，夜晚钻进有乐町铁道桥下吃烧鸟" },
        { name: "寿喜烧 / 和牛烤肉", price: "¥3,500–9,000日元", note: "浅草百年寿喜烧老铺或午市特惠和牛套餐性价比翻倍" }
      ],
      spots: [
        { name: "筑地场外市场 (Tsukiji Outer Market)", type: "东京海鲜厨房", price: "人均¥100–200", note: "玉子烧、金枪鱼手卷与海胆饭，建议早 9 点前到" },
        { name: "AFURI 柚子盐拉面 / 六厘舍蘸面", type: "东京口碑拉面代表", price: "人均¥55–75", note: "前者清爽柚子香气，后者东京站拉面一番街鱼介猪骨浓汤王者" },
        { name: "今半 (Imahan) / 思出横丁", type: "百年寿喜烧 & 昭和烧鸟巷", price: "¥350 / ¥120", note: "今半午市套餐最划算，思出横丁感受赛博霓虹下的昭和夜色" }
      ],
      tip: "日本完全没有小费文化（给小费反而会被礼貌退回）；很多米其林/高分名店午市套餐价格仅为晚市的一半，强烈推荐中午去吃。"
    }
  },
  kyoto: {
    stay: {
      districts: [
        { name: "四条河原町 / 乌丸", tag: "首推 · 吃逛交通全能", why: "公交与地铁最密集，步行可达锦市场、鸭川与祇园，晚间餐厅选择最多。" },
        { name: "京都站周边", tag: "拖箱中转最省心", why: "去宇治、奈良、岚山、伏见稻荷与大阪新干线/JR 零换乘。" },
        { name: "东山 / 祇园町屋", tag: "千年古都沉浸感", why: "清晨 6 点独享无人清水寺与二年坂，夜晚听木屐声踏过花见小路。" }
      ],
      avoid: "京都公交旺季极拥挤且不欢迎大行李箱上车，跨区优先乘地铁/JR/京阪电车；樱花季与红叶季须提前 3–5 个月订房。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥700–1,400/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Piece Hostel Sanjo / The Millennials Kyoto", area: "三条/河原町", priceHint: "约¥220–480", note: "全日本设计感天花板青旅，免费早餐极赞" },
        { tier: "口碑精品", name: "Ace Hotel Kyoto / Mitsui Garden Kyoto Shijo", area: "乌丸御池/四条", priceHint: "约¥1,100–1,950", note: "隈研吾改造历史红砖电话局，庭院美学封神" },
        { tier: "传奇奢华", name: "Hoshinoya Kyoto (虹夕诺雅京都) / 俵屋旅馆", area: "岚山大堰川/中京区", priceHint: "约¥6,000+", note: "乘私家木舟溯溪入峡谷的顶级隐世旅宿" }
      ]
    },
    food: {
      budgetText: "抹茶/拉面 ¥50–90 · 怀石/豆腐料理 ¥220–550",
      dishes: [
        { name: "京都汤豆腐 & 精进料理", price: "¥2,500–4,500日元", note: "南禅寺与岚山百年老铺，软水清煮出的极致清雅豆香" },
        { name: "宇治抹茶甜品 & 焙茶", price: "¥800–1,600日元", note: "浓茶芭菲、现点抹茶配和果子" },
        { name: "鸭川纳凉床料理 / 京怀石", price: "¥5,000–15,000日元", note: "5–9 月在鸭川木质露台吹晚风吃京都时令料理" }
      ],
      spots: [
        { name: "锦市场 (Nishiki Market)", type: "四百年京都厨房", price: "人均¥60–110", note: "豆乳甜甜圈、玉子烧与京渍物（注意不可边走边吃，须在店前吃完）" },
        { name: "中村藤吉本店 / 伊藤久右卫门", type: "宇治百年茶商老铺", price: "人均¥65–95", note: "京都站分店也可吃到竹筒抹茶芭菲" },
        { name: "先斗町 (Pontocho) 鸭川小巷", type: "红灯笼美食夜巷", price: "人均¥150–300", note: "夜晚漫步石板窄巷挑一家和牛或炭火串烧店" }
      ],
      tip: "京都老铺与锦市场严禁「边走边吃」，买完小吃请站在店家指定区域吃完并归还垃圾；祇园部分私巷禁止拍照。"
    }
  },
  osaka: {
    stay: {
      districts: [
        { name: "难波 / 心斋桥 (Namba)", tag: "首推 · 美食夜游核心", why: "南海电铁直达关西机场，出门就是道顿堀、黑门市场与药妆街。" },
        { name: "梅田 / 大阪站 (Umeda)", tag: "关西大枢纽", why: "JR 辐射京都/神户/奈良/环球影城最方便，商业摩天大楼林立。" }
      ],
      avoid: "新今宫 / 动物园前南侧（西成区边缘）虽极便宜但街区较老旧杂乱，首次游建议选难波北或梅田。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥600–1,150/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Dormy Inn Premium Namba", area: "难波/日本桥", priceHint: "约¥450–780", note: "自带温泉大浴场+免费夜鸣拉面，步行 3 分钟到道顿堀" },
        { tier: "口碑精品", name: "Cross Hotel Osaka / Zentis Osaka", area: "心斋桥/梅田", priceHint: "约¥950–1,550", note: "格力高广告牌旁超高人气现代设计馆" },
        { tier: "传奇奢华", name: "Conrad Osaka / The Ritz-Carlton Osaka", area: "中之岛/梅田", priceHint: "约¥3,600+", note: "38–40层高空俯瞰大阪城与运河夜景" }
      ]
    },
    food: {
      budgetText: "小吃串炸 ¥45–80 · 烤肉/蟹料理 ¥160–350（天下厨房！）",
      dishes: [
        { name: "章鱼烧 & 大阪烧 (Takoyaki / Okonomiyaki)", price: "¥600–1,400日元", note: "外微焦内爆浆木鱼花飞舞，大阪街头灵魂" },
        { name: "新世界炸串 (Kushikatsu)", price: "¥150–250日元/串", note: "切记「酱汁禁止二次蘸取」的大阪铁律！" },
        { name: "河豚料理 / 炭火烤和牛内脏", price: "¥3,000–7,000日元", note: "冬日吃河豚火锅，夜宵去法善寺横丁或鹤桥烤肉" }
      ],
      spots: [
        { name: "道顿堀 & 法善寺横丁", type: "霓虹美食核心与石板老巷", price: "人均¥80–200", note: "美津之大阪烧、法善寺横丁炭火串烧与夫妇善哉红豆汤" },
        { name: "黑门市场 / 木津卸売市场", type: "海鲜早市", price: "人均¥100–200", note: "黑门游客偏多价格涨了，想吃本地高性价比海鲜去木津市场" }
      ],
      tip: "大阪人性格豪爽直率、讲究「吃到破产 (Kuidaore)」，不必拘泥一家排队网红店，钻进天满 (Tenma) 铁道下立吞小巷满街都是惊喜。"
    }
  },
  seoul: {
    stay: {
      districts: [
        { name: "弘大 / 延南洞 (Hongdae)", tag: "首推 · 年轻潮玩与机场直达", why: "机场铁路 AREX 直达免换乘，独立音乐、夜市、咖啡馆与烤肉彻夜热闹。" },
        { name: "明洞 / 乙支路 (Myeongdong)", tag: "地标中心", why: "紧邻景福宫、北村韩屋与南山塔，老字号餐馆与乙支路复古酒吧密集。" },
        { name: "圣水洞 / 益善洞周边", tag: "设计咖啡天花板", why: "当下首尔最火的红砖厂房买手店与独立餐饮聚集区。" }
      ],
      avoid: "部分老式低价 Motel 隔音差且无电梯，订房认准正规 Boutique Hotel 或知名连锁。",
      priceTiers: { budget: "¥260–500/晚", mid: "¥680–1,300/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "L7 Hongdae / Nine Tree Premier", area: "弘大/明洞", priceHint: "约¥550–900", note: "乐天旗下潮牌平价设计酒店，位置与颜值双高" },
        { tier: "口碑精品", name: "RYSE, Autograph Collection / Rakkojae 传统韩屋", area: "弘大/北村", priceHint: "约¥1,200–2,000", note: "前者工业潮流设计，后者沉浸式百年韩屋地暖体验" },
        { tier: "传奇奢华", name: "The Shilla Seoul (新罗酒店) / Signiel Seoul", area: "南山/乐天世界塔", priceHint: "约¥3,500+", note: "韩国国宾级传奇或 100 层云端天际线体验" }
      ]
    },
    food: {
      budgetText: "市集/汤饭 ¥50–85 · 韩牛/酱蟹正餐 ¥160–350",
      dishes: [
        { name: "酱油生腌花蟹 (Ganjang Gejang)", price: "约¥160–240/人", note: "韩国人公认的“米饭小偷”，蟹膏拌海苔米饭鲜甜爆表" },
        { name: "炭烤厚切五花肉 / 韩牛", price: "约¥100–280", note: "紫苏叶裹蒜片青椒泡菜一口炫" },
        { name: "参鸡汤 & 广藏市场绿豆煎饼/生拌牛肉", price: "约¥70–110", note: "整只童子鸡填糯米人参慢炖，滋补暖胃" }
      ],
      spots: [
        { name: "广藏市场 (Gwangjang Market)", type: "百年传统小吃市场", price: "人均¥55–85", note: "现磨绿豆煎饼、麻药紫菜包饭与生拌牛肉活章鱼" },
        { name: "土俗村参鸡汤 / 乌达里家酱蟹", type: "景福宫与明洞老牌名店", price: "人均¥100–200", note: "逛完景福宫步行 8 分钟即达土俗村" }
      ],
      tip: "韩国烤肉店大多要求「2人份起点」，独行侠想吃正餐建议选汤饭、冷面、部队锅或去市场食摊。"
    }
  },
  // ==================== 中国核心城市 ====================
  nanjing: {
    stay: {
      districts: [
        { name: "新街口 / 总统府（大行宫）", tag: "首推 · 双地铁黄金十字", why: "1/2/3号线交汇，去南博、中山陵、明孝陵与夫子庙均 15 分钟内直达。" },
        { name: "颐和路 / 鼓楼", tag: "民国梧桐静谧美学", why: "民国公馆洋房与先锋书店片区，秋日梧桐氛围感拉满。" },
        { name: "老门东 / 夫子庙", tag: "秦淮夜色", why: "青砖黛瓦古城烟火，夜晚散步秦淮河与打卡小吃最顺脚。" }
      ],
      avoid: "节假日夫子庙内街打车极堵，尽量靠近地铁 1/2/3 号线站点入住。",
      priceTiers: { budget: "¥160–320/晚", mid: "¥420–780/晚", luxury: "¥1,200+/晚" },
      hotels: [
        { tier: "经济/连锁", name: "全季/亚朵（新街口/大行宫店）", area: "新街口/1912", priceHint: "约¥280–480", note: "交通无敌、稳定干净的南京出行稳妥之选" },
        { tier: "口碑精品", name: "南京金陵饭店 / 颐和公馆", area: "新街口/颐和路", priceHint: "约¥780–1,800", note: "前者中国改革开放第一代传奇高楼地标，后者罗莱夏朵民国历史别墅群" },
        { tier: "传奇奢华", name: "南京丽思卡尔顿 / 紫金山庄", area: "德基广场/钟山", priceHint: "约¥1,800+", note: "云端俯瞰紫金山玄武湖或隐居钟山山水间" }
      ]
    },
    food: {
      budgetText: "鸭血粉丝/面馆 ¥25–45 · 淮扬金陵菜 ¥85–160",
      dishes: [
        { name: "南京盐水鸭 & 烤鸭（配卤汁）", price: "¥35–55/半只", note: "“没有一只鸭子能活着游出南京”，红卤烤鸭皮酥肉嫩更胜北京烤鸭另一种流派" },
        { name: "牛肉锅贴 & 鸭血粉丝汤", price: "¥20–35", note: "焦脆多汁甜口微辣，清晨绝配" },
        { name: "皮肚面 & 美龄粥 / 糖芋苗", price: "¥22–38", note: "六鲜大碗呛面配豆浆山药熬煮的温润甜粥" }
      ],
      spots: [
        { name: "金宏兴鸭子店 / 章云板鸭", type: "南京人私藏排队斩鸭老店", price: "人均¥35–50", note: "新街口明瓦廊现斩烤鸭与盐水鸭，记得把卤汁打包" },
        { name: "李记清真馆 / 芳婆糕团店", type: "评事街牛肉锅贴 & 王府大街早点", price: "人均¥20–30", note: "牛肉锅贴配牛肉馄饨、乌饭团加老油条咸蛋黄" },
        { name: "南京大牌档 / 科巷美食街", type: "金陵小吃集大成 & 烟火老街", price: "人均¥70–100", note: "外地朋友一站式打卡烤鸭包、天王烤鸭包与陶记德州扒鸡藕饼" }
      ],
      tip: "买烤鸭一定要让师傅“带卤子”，回家拌米饭或者淋在鸭肉上才是南京本地吃法；明瓦廊、科巷、南湖东路是三大本地觅食圣地。"
    }
  },
  guangzhou: {
    stay: {
      districts: [
        { name: "东山口 / 越秀老城", tag: "首推 · 民国红砖与美食中心", why: "骑楼洋房与独立咖啡买手店云集，去陈家祠、西华路、北京路与珠江新城都近。" },
        { name: "沙面 / 上下九（荔湾）", tag: "西关早茶与欧陆建筑", why: "清晨推窗就是珠江榕树与欧式建筑群，步行即达最地道老西关小吃。" },
        { name: "珠江新城 / 猎德（天河）", tag: "现代摩天与小蛮腰", why: "俯瞰广州塔珠江夜景、紧邻广东省博与大剧院。" }
      ],
      avoid: "老西关部分骑楼改造民宿无电梯且潮湿，选房留意评论区采光与隔音。",
      priceTiers: { budget: "¥180–340/晚", mid: "¥450–850/晚", luxury: "¥1,500+/晚" },
      hotels: [
        { tier: "经济/连锁", name: "东山口/公园前地铁旁亚朵/全季", area: "越秀核心", priceHint: "约¥320–520", note: "去西关吃早茶与珠江夜游双向折中最佳" },
        { tier: "口碑精品", name: "白天鹅宾馆", area: "沙面岛珠江畔", priceHint: "约¥1,100–1,650", note: "中国第一家中外合作五星传奇，“故乡水”中庭与玉堂春暖早茶必体验" },
        { tier: "传奇奢华", name: "广州瑰丽酒店 (Rosewood) / 四季酒店", area: "珠江新城东塔/西塔", priceHint: "约¥2,400+", note: "95层以上全球最高奢华酒店之一，平视广州塔塔尖" }
      ]
    },
    food: {
      budgetText: "老街粉面糖水 ¥20–45 · 广式早茶/粤菜 ¥90–220（食在广州！）",
      dishes: [
        { name: "一盅两件广式早茶（虾饺/红米肠/艇仔粥）", price: "人均¥70–130", note: "慢叹普洱配现蒸虾饺烧卖凤爪，岭南生活哲学" },
        { name: "布拉肠粉 & 竹升云吞面", price: "¥15–28", note: "大地鱼虾子清汤配爽弹鸭蛋竹升面，加几滴浙醋绝了" },
        { name: "广式烧腊（深井烧鹅/蜜汁叉烧）& 煲仔饭", price: "¥35–90", note: "脆皮爆汁蘸酸梅酱，焦香锅巴淋甜酱油" },
        { name: "广式糖水（双皮奶/姜撞奶/芝麻糊）", price: "¥15–25", note: "夜宵来一碗老字号水牛奶甜品收尾" }
      ],
      spots: [
        { name: "白天鹅·玉堂春暖 / 陶陶居第十甫总店 / 泮溪酒家", type: "老字号园林与米其林早茶", price: "人均¥95–260", note: "泮溪临湖园林、玉堂春暖白切葵花鸡与沙琪玛封神" },
        { name: "西华路 / 宝华路老西关小吃带", type: "本地人觅食天花板", price: "人均¥30–60", note: "珍珍小食店牛腩粉、腾元生煎、陈添记鱼皮、南信双皮奶一条龙" },
        { name: "惠食佳 (啫啫煲)", type: "米其林啫啫煲传奇", price: "人均¥150–220", note: "高温瓦煲上桌滋滋作响，黄鳝煲与椒盐富贵虾极香" }
      ],
      tip: "喝早茶别忘了开餐前用热水烫洗碗筷（广州人“洗杯”仪式）；长辈或朋友给你斟茶时，用食指和中指轻敲桌面两下行「叩指礼」致谢。"
    }
  },
  beijing: {
    stay: {
      districts: [
        { name: "王府井 / 东四 / 灯市口", tag: "首推 · 皇城中轴核心", why: "步行或骑车直达故宫、国博与景山，胡同四合院与大商场兼具。" },
        { name: "前门 / 崇文门", tag: "南城烟火与地铁枢纽", why: "紧邻天安门、天坛与北京站，老字号小吃扎堆且房价较东城略友好。" },
        { name: "什刹海 / 鼓楼", tag: "胡同京味慢生活", why: "傍晚绕后海散步听民谣，胡同精品四合院体验极佳。" }
      ],
      avoid: "北京体量极大且早晚高峰极堵，千万别为便宜住五环外，务必锁死 2/5/6/8 号线地铁站步行 600 米内。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥550–1,050/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "北平国际青年旅舍 / 东四地铁旁全季", area: "南锣鼓巷/东四", priceHint: "约¥240–520", note: "胡同氛围感与地铁效率兼得" },
        { tier: "口碑精品", name: "北京诺金酒店 / 什刹海皮影主题酒店", area: "什刹海/鼓楼", priceHint: "约¥850–1,500", note: "四合院京韵文化与现代舒适度平衡极佳" },
        { tier: "传奇奢华", name: "北京王府半岛 / 颐和安缦", area: "王府井/颐和园东门", priceHint: "约¥3,500+", note: "颐和安缦甚至拥有直通颐和园的私人通道" }
      ]
    },
    food: {
      budgetText: "卤煮/炸酱面 ¥30–55 · 烤鸭/铜锅涮肉 ¥130–260",
      dishes: [
        { name: "北京果木烤鸭", price: "¥220–320/只", note: "酥不腻鸭皮蘸白糖、荷叶饼卷甜面酱葱丝黄瓜条" },
        { name: "老北京铜锅涮肉（手切鲜羊肉）", price: "人均¥110–160", note: "清水加葱姜枸杞见真章，蘸二八麻酱配糖蒜烧饼" },
        { name: "老北京炸酱面 & 门钉肉饼 / 豆汁焦圈", price: "¥25–45", note: "豆汁儿乃终极文化勇气测试，建议点一碗大家分着浅尝一口" }
      ],
      spots: [
        { name: "四季民福烤鸭店（故宫店） / 便宜坊", type: "景观看故宫护城河烤鸭 & 焖炉老字号", price: "人均¥160–220", note: "四季民福提前手机取号，窗边位直望故宫东华门角楼" },
        { name: "南门涮肉 / 聚宝源（牛街总店）", type: "铜锅涮肉顶流", price: "人均¥120–150", note: "牛街清真鲜切羊肉+白记年糕+洪记炸糕一条龙" },
        { name: "尹三豆汁 / 护国寺小吃", type: "地道京味早点", price: "人均¥20–35", note: "天坛北门旁尹三豆汁配焦圈咸菜，最正宗南城清晨" }
      ],
      tip: "景区门口包装精美的「真空袋装北京烤鸭」千万别买！想吃好烤鸭一定要去现烤现片的正规鸭店。"
    }
  },
  shanghai: {
    stay: {
      districts: [
        { name: "静安寺 / 衡复风貌区（法租界）", tag: "首推 · 梧桐洋房咖啡海", why: "武康路、安福路与巨富长步行即达，最具摩登海派腔调与居住质感。" },
        { name: "人民广场 / 南京东路", tag: "全城地铁心脏", why: "步行可达外滩、上海博物馆与豫园，2 号线直通虹桥与浦东双机场。" },
        { name: "北外滩 / 陆家嘴", tag: "天际线大片视角", why: "直面外滩万国建筑群与三件套江景。" }
      ],
      avoid: "避开南京东路内部极老无窗小旅馆，同样预算在静安/陕西南路周边住得舒服得多。",
      priceTiers: { budget: "¥240–450/晚", mid: "¥600–1,200/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/连锁", name: "陕西南路/静安寺周边亚朵/橘子水晶", area: "淮海中路/静安", priceHint: "约¥380–650", note: "出门即梧桐树影与地铁 1/10/12 号线" },
        { tier: "口碑精品", name: "上海和平饭店 / 建业里嘉佩乐", area: "外滩/徐汇老洋房", priceHint: "约¥2,200–4,500", note: "《繁花》原型 Art Deco 传奇与石库门独栋联排" },
        { tier: "传奇奢华", name: "上海宝格丽 / 外滩华尔道夫", area: "苏州河口/外滩", priceHint: "约¥4,000+", note: "百年上海总会廊吧与外滩绝佳江景视角" }
      ]
    },
    food: {
      budgetText: "生煎/葱油拌面 ¥25–50 · 本帮菜 ¥120–240",
      dishes: [
        { name: "鲜肉生煎馒头 & 南翔蟹粉小笼", price: "¥18–48", note: "底脆汁烫，先开小窗吸汤再吃肉" },
        { name: "浓油赤酱本帮菜（响油鳝糊/红烧肉/油爆虾）", price: "¥68–128/道", note: "甜鲜醇厚，秋天必加一道秃黄油拌饭" },
        { name: "大排葱油拌面 & 蝴蝶酥 / 精品手冲", price: "¥25–45", note: "上海拥有全球最多独立咖啡馆，永康路/武康路随手进一家都不错" }
      ],
      spots: [
        { name: "大壶春生煎 / 莱莱小笼（乔艾）", type: "老上海清水派生煎 & 米其林蟹粉小笼", price: "人均¥35–75", note: "大壶春发面生煎配咖喱牛肉粉丝汤，莱莱现拆蟹粉极鲜" },
        { name: "兰心餐厅（进贤路老店） / 老吉士", type: "经典海派本帮菜馆", price: "人均¥130–200", note: "进贤路小馆家常红烧肉与腌笃鲜地道极了" },
        { name: "国际饭店帆声西饼屋", type: "外滩传奇现烤蝴蝶酥", price: "¥32/袋", note: "黄河路旁半条街飘满黄油焦糖香" }
      ],
      tip: "南京东路步行街与城隍庙核心区小吃偏贵且游客化，真正老上海风味藏在云南南路、黄河路、进贤路与愚园路。"
    }
  },
  xian: {
    stay: {
      districts: [
        { name: "永宁门（南门）/ 钟楼片区", tag: "首推 · 古城墙与地铁中轴", why: "2 号线直通西安北高铁站与大雁塔，夜晚登南门城墙、逛湘子庙与书院门极爽。" },
        { name: "大雁塔 / 曲江片区", tag: "盛唐夜游核心", why: "紧邻陕西历史博物馆与大唐不夜城，街道宽阔现代酒店极多。" }
      ],
      avoid: "回民街正街内部临街房极其喧闹且打车进不去，建议住钟楼南/西大街外侧。",
      priceTiers: { budget: "¥150–280/晚", mid: "¥380–680/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "湘子门国际青年旅舍 / 永宁门亚朵", area: "南门城墙内", priceHint: "约¥150–420", note: "湘子门是明清古建筑改造的西安青旅传奇" },
        { tier: "口碑精品", name: "西安索菲特传奇 / 曲江 W 酒店", area: "人民大厦/曲江", priceHint: "约¥1,100–1,800", note: "前者 1953 年中苏建筑史诗，后者赛博盛唐设计标杆" },
        { tier: "传奇奢华", name: "西安丽思卡尔顿", area: "高新区", priceHint: "约¥1,600+", note: "全城硬件与服务天花板" }
      ]
    },
    food: {
      budgetText: "碳水小吃 ¥20–40 · 陕菜/泡馍 ¥65–120（碳水之都！）",
      dishes: [
        { name: "腊汁肉夹馍 & 凉皮配冰峰", price: "¥22–30", note: "“三秦套餐”标配：白吉馍酥脆掉渣、腊汁肥瘦相间" },
        { name: "牛羊肉泡馍 & 水盆羊肉", price: "¥35–48", note: "自己手掰黄豆大小馍粒才入味，配糖蒜辣子香迷糊了" },
        { name: "油泼 Biangbiang 面 & 甑糕 / 肉丸胡辣汤", price: "¥18–28", note: "热油激香秦椒蒜末，洒南坊早市碳水天堂" }
      ],
      spots: [
        { name: "洒金桥 & 大皮院（避开北院门主街）", type: "西安本地人私藏美食巷", price: "人均¥25–50", note: "刘信牛羊肉泡馍小炒、马二酸汤水饺、胖子甑糕、定家小酥肉全在里面" },
        { name: "子午路张记肉夹馍 / 秦豫肉夹馍", type: "老牌腊汁肉夹馍王者", price: "人均¥25", note: "肉量扎实、馍现打酥脆" },
        { name: "长安大牌档 / 醉长安", type: "氛围感陕菜", price: "人均¥85–110", note: "葫芦鸡外酥里嫩、妃子笑造型惊艳" }
      ],
      tip: "回民街别只在主街北院门吃游客高价摊，拐进旁边的「大皮院、洒金桥、西羊市」才是真正的西安味觉宝库！"
    }
  },
  chengdu: {
    stay: {
      districts: [
        { name: "春熙路 / 太古里", tag: "首推 · 潮流与专线枢纽", why: "大熊猫基地/三星堆景区直通车发车点，地铁 2/3 号线核心。" },
        { name: "玉林 / 芳草街", tag: "地道烟火慢生活", why: "小酒馆、社区老火锅、菜市场与独立咖啡馆密度全城第一。" }
      ],
      avoid: "宽窄巷子景区内民宿溢价高且白天游客摩肩接踵，住地铁 1–2 站外的玉林或奎星楼更香。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥400–750/晚", luxury: "¥1,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "成都瓦当瓦舍 / 玉林周边亚朵", area: "太古里/玉林", priceHint: "约¥180–450", note: "设计年轻、下楼即苍蝇馆子与夜宵摊" },
        { tier: "口碑精品", name: "博舍 (The Temple House)", area: "太古里大慈寺旁", priceHint: "约¥2,200–3,200", note: "百年笔帖式清代院落与现代极简竹影完美融合" },
        { tier: "传奇奢华", name: "成都钓鱼台精品 / 华尔道夫", area: "宽窄巷子/金融城", priceHint: "约¥2,000+", note: "法式与川西院落美学结合" }
      ]
    },
    food: {
      budgetText: "苍蝇馆子/面食 ¥25–45 · 老火锅/川菜 ¥90–160（世界美食之都！）",
      dishes: [
        { name: "成都老火锅 & 串串香 / 冒烤鸭", price: "人均¥85–130", note: "牛油红锅配蒜泥香油碟，毛肚黄喉鸭肠七上八下" },
        { name: "甜水面 / 钟水饺 / 担担面 / 钵钵鸡", price: "¥12–35", note: "成都小吃的灵魂在于复合麻辣甜咸香，而非单纯死辣" },
        { name: "自贡冷吃兔 / 宫保鸡丁 / 麻婆豆腐", price: "人均¥65–110", note: "去老川菜馆尝尝正宗荔枝味宫保鸡丁与鱼香肉丝" }
      ],
      spots: [
        { name: "玉林综合市场 & 奎星楼街 / 建设路", type: "本地烟火与川味小吃带", price: "人均¥35–75", note: "冒椒火辣串串、蛋烘糕、兔头与王妈手撕烤兔" },
        { name: "陈麻婆豆腐总店 / 盘飧市 / 饕林餐厅", type: "百年川菜老字号与口碑川菜", price: "人均¥70–100", note: "盘飧市卤味配传统川菜极稳" },
        { name: "人民公园鹤鸣茶社", type: "百年竹椅盖碗茶体验", price: "茶位¥20–35", note: "点一碗碧潭飘雪晒太阳采耳，读懂成都的松弛哲学" }
      ],
      tip: "外地游客吃成都火锅建议先从「微辣」或「鸳鸯锅」试起，成都的微辣往往已相当于外省中辣以上。"
    }
  },
  chongqing: {
    stay: {
      districts: [
        { name: "解放碑 / 较场口", tag: "首推 · 魔幻 8D 核心", why: "步行可达洪崖洞、长江索道、十八梯与八一好吃街，轻轨 1/2 号线直通李子坝。" },
        { name: "南滨路 / 弹子石", tag: "对岸无遮挡两江夜景", why: "避开渝中半岛拥堵，推窗正对渝中半岛与来福士赛博天际线。" }
      ],
      avoid: "重庆高楼民宿常一栋楼藏十几家店、高峰期等电梯极久，选房注意看评价里的「电梯等待时间」。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥380–720/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "经济/连锁", name: "解放碑/大坪周边亚朵/全季", area: "渝中区", priceHint: "约¥260–460", note: "电梯独立不拥挤，出行效率最高" },
        { tier: "口碑精品", name: "重庆来福士洲际 / 丽晶酒店", area: "朝天门/江北嘴", priceHint: "约¥1,300–2,200", note: "前者 250 米高空水晶连廊，后者两江交汇无敌江景浴缸" },
        { tier: "传奇奢华", name: "重庆尼依格罗酒店", area: "江北嘴国金中心", priceHint: "约¥1,600+", note: "云端 62 层俯瞰千厮门大桥与洪崖洞亮灯" }
      ]
    },
    food: {
      budgetText: "重庆小面 ¥12–20 · 社区老火锅 ¥80–130",
      dishes: [
        { name: "居民楼老火锅（九宫格牛油锅）", price: "人均¥80–120", note: "越是藏在防空洞或老小区楼下的越香，必点屠场毛肚与耙鸡爪" },
        { name: "重庆豌杂面 / 牛肉小面", price: "¥12–22", note: "红油海椒配软糯豌豆肉臊，一早一碗灵魂苏醒" },
        { name: "江湖菜（尖椒鸡/来凤鱼/烤脑花）", price: "人均¥65–100", note: "大盆热辣豪放，配冰唯怡豆奶解辣" }
      ],
      spots: [
        { name: "观音桥好吃街 & 紫薇路 / 戴家巷", type: "夜宵狂欢与崖壁步道", price: "人均¥35–70", note: "戴家巷崖壁咖啡馆避开洪崖洞人挤人，下楼顺路拍千厮门夜景" },
        { name: "花市豌杂面 / 梯坎小面", type: "板凳小面传奇", price: "¥16", note: "塑料高凳当桌子蹲在路边吃才叫地道重庆" }
      ],
      tip: "在重庆别迷信导航距离（显示直线 200 米可能隔着 15 层楼高差！），多问当地热心嬢嬢怎么坐轻轨和电梯省一半体力。"
    }
  },
  hangzhou: {
    stay: {
      districts: [
        { name: "湖滨 / 凤起路", tag: "首推 · 西湖步行 5 分钟", why: "地铁 1/2 号线交汇，看西湖日出、断桥残雪与音乐喷泉零压力。" },
        { name: "满觉陇 / 四眼井 / 灵隐", tag: "茶山桂花慢度假", why: "深秋满山桂花香与龙井茶园，避开城市喧嚣。" }
      ],
      avoid: "周末西湖景区单双号限行且环湖极其堵车，出行一律优先地铁 + 共享单车。",
      priceTiers: { budget: "¥200–380/晚", mid: "¥500–950/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/连锁", name: "龙翔桥/凤起路周边全季/亚朵", area: "西湖东岸", priceHint: "约¥320–550", note: "步行 8 分钟达湖滨，逛吃方便" },
        { tier: "口碑精品", name: "杭州西湖国宾馆 / 杭州君悦", area: "杨公堤私家湖岸/湖滨", priceHint: "约¥1,400–2,400", note: "西湖国宾馆独享两公里私密西湖水岸，苏堤雷峰塔尽收眼底" },
        { tier: "传奇奢华", name: "法云安缦 / 西子湖四季酒店", area: "灵隐古村/杨公堤", priceHint: "约¥4,500+", note: "古村落禅意隐居与江南园林水榭天花板" }
      ]
    },
    food: {
      budgetText: "片儿川/葱包桧 ¥25–45 · 杭帮菜 ¥95–180",
      dishes: [
        { name: "片儿川 & 虾爆鳝面", price: "¥28–58", note: "雪菜笋片瘦肉滚汤鲜掉眉毛，杭州早餐/午间头牌" },
        { name: "龙井虾仁 / 东坡肉 / 宋嫂鱼羹", price: "¥68–128/道", note: "清鲜雅致，讲究当季笋菇与明前茶香" },
        { name: "葱包桧 & 定胜糕 / 龙井奶茶", price: "¥10–25", note: "河坊街与大马弄老街里的南宋市井记忆" }
      ],
      spots: [
        { name: "菊英面馆 / 奎元馆", type: "老底子片儿川与百年面馆", price: "人均¥35–55", note: "加一份油渣与荷包蛋，老杭州排队标配" },
        { name: "大马弄 & 中山南路美食街", type: "城隍山脚老杭州烟火集", price: "人均¥30–60", note: "酥鱼、春卷、游埠豆浆，比纯游客化河坊街地道十倍" },
        { name: "金沙厅 / 杭帮口碑馆（福缘居/新白鹿）", type: "高端黑珍珠 & 平价脆皮大肠", price: "¥95 / ¥500+", note: "福缘居脆皮大肠配油淋鸡性价比极高" }
      ],
      tip: "西湖醋鱼对鲜鱼处理和火候要求极高，普通景区平价店极易踩雷发腥，想吃正宗版建议去西湖国宾馆紫薇厅或楼外楼老店现杀笋壳鱼。"
    }
  },
  chaozhou: {
    stay: {
      districts: [
        { name: "牌坊街 / 开元寺周边", tag: "首推 · 步行扫街美食核心", why: "推门即牌坊街、广济桥与西马路，所有牛肉火锅、生腌与工夫茶全在步行 15 分钟内。" },
        { name: "韩江东岸（笔架山侧）", tag: "清幽望江看灯光秀", why: "避开古城吵闹，夜晚隔江欣赏广济桥灯光秀绝佳。" }
      ],
      avoid: "潮州古城道路狭窄汽车难进，进城优先打车到南门/西门外再步行或坐电瓶观光车。",
      priceTiers: { budget: "¥160–300/晚", mid: "¥420–800/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "经济/精品民宿", name: "牌坊街老宅改建精品客栈", area: "古城核心", priceHint: "约¥260–520", note: "体验潮汕驷马拖车四合院天井喝工夫茶" },
        { tier: "口碑精品", name: "潮州御酒店 / 载阳客栈", area: "古城/韩江畔", priceHint: "约¥650–1,200", note: "潮州木雕非遗美学空间，步行即广济桥" }
      ]
    },
    food: {
      budgetText: "小吃/粿条 ¥20–40 · 牛肉火锅/生腌 ¥85–160（联合国世界美食之都！）",
      dishes: [
        { name: "潮汕鲜切牛肉火锅（吊龙/匙仁/五花趾）", price: "人均¥85–110", note: "从屠宰场到餐桌不过数小时，清汤涮 8 秒蘸沙茶酱封神" },
        { name: "潮汕生腌“毒药”（膏蟹/血蛤/虾菇）", price: "人均¥70–130", note: "蒜蓉辣椒香菜鱼露腌制如冰淇淋般绵密鲜甜" },
        { name: "狮头卤鹅（鹅肝/鹅头）& 牛肉粿条 / 咸水粿 / 甘草水果", price: "¥15–80", note: "老卤鹅肝入口即化，西马路一路扶墙吃" },
        { name: "凤凰单丛工夫茶", price: "¥30–80/泡", note: "饭后必配鸭屎香/蜜兰香解腻消食" }
      ],
      spots: [
        { name: "官塘兄弟牛肉火锅 / 镇记牛杂粿条", type: "潮州牛肉标杆", price: "人均¥85 / ¥28", note: "肉质鲜嫩立盘不倒，手打生牛肉丸弹牙爆汁" },
        { name: "西马路小吃街 & 溪口刘卜鹅肉店", type: "千年古城味觉走廊", price: "人均¥35–70", note: "十八曲鱼饺、肠粉、腐乳饼、鸭母捻与卤狮头鹅全集齐" }
      ],
      tip: "潮汕生腌极度讲究生鲜度且性寒，肠胃偏弱者首次浅尝几口并务必配热白粥和老姜热茶，不要配冰饮。"
    }
  },
  hongkong: {
    stay: {
      districts: [
        { name: "尖沙咀 / 油麻地 / 佐敦（九龙）", tag: "首推 · 美食交通双核心", why: "高铁西九龙站与天星小轮近在咫尺，庙街、茶餐厅与维港星光大道全步行。" },
        { name: "中环 / 上环 / 湾仔（港岛）", tag: "摩登港片感", why: "坐叮叮车穿行港岛、逛大馆与太平山缆车最方便。" }
      ],
      avoid: "重庆大厦内部分极低价宾馆空间逼仄且环境复杂，预算允许尽量选佐敦/旺角/湾仔正规酒店。",
      priceTiers: { budget: "¥450–800/晚", mid: "¥1,050–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/精品", name: "YHA 美荷楼青年旅舍 / 登台酒店 (Hotel Stage)", area: "深水埗/佐敦", priceHint: "约¥380–950", note: "美荷楼是香港第一代公屋历史活化石，登台酒店极具书香设计感" },
        { tier: "口碑精品", name: "香港逸东酒店 (Eaton HK) / 奕居", area: "佐敦/金钟", priceHint: "约¥1,100–3,500", note: "逸东自带地道美食广场与黑胶酒吧" },
        { tier: "传奇奢华", name: "香港半岛酒店 / 瑰丽酒店", area: "尖沙咀维港", priceHint: "约¥4,500+", note: "远东贵妇百年大堂下午茶与维港绝美视角" }
      ]
    },
    food: {
      budgetText: "茶餐厅/烧味 ¥55–95 · 海鲜/点心 ¥160–350",
      dishes: [
        { name: "丝袜奶茶 + 菠萝油 + 干炒牛河 / 滑蛋叉烧饭", price: "HK$55–85", note: "香港茶餐厅的效率与镬气巅峰" },
        { name: "炭火烧鹅 & 鲜虾云吞面", price: "HK$60–140", note: "脆皮爆汁配细爽竹升碱水面" },
        { name: "大排档避风塘炒蟹 & 港式早茶点心", price: "人均HK$150–300", note: "深水埗/中环铁皮大排档体验电影级港味" }
      ],
      spots: [
        { name: "兰芳园 / 华嫂冰室 / 澳洲牛奶公司", type: "港式奶茶与炒蛋鼻祖", price: "人均HK$65–85", note: "澳牛光速上菜的炖奶炒蛋多士堪称行为艺术" },
        { name: "甘牌烧鹅 / 麦文记面家 / 深水埗合益泰肠粉", type: "米其林必比登平价王者", price: "人均HK$40–130", note: "几十港币就能吃到的殿堂级广味" }
      ],
      tip: "许多传统老字号茶餐厅和面店仍只收现金或八达通，务必随身备几百港币现金；拼桌（搭台）在香港是日常礼节。"
    }
  },
  // ==================== 东南亚 & 中东 & 美洲 & 大洋洲 ====================
  bangkok: {
    stay: {
      districts: [
        { name: "暹罗 / 素坤逸 (Siam / Asok BTS沿线)", tag: "首推 · 防堵车轻轨王", why: "曼谷极度堵车，住 BTS/MRT 换乘站旁 5 分钟内可省掉每天 2 小时路怒。" },
        { name: "湄南河畔 (Riverside)", tag: "渡轮赏古寺度假", why: "坐水上公交直达大皇宫、郑王庙与 ICONSIAM，河景夕阳绝美。" }
      ],
      avoid: "千万别住远离 BTS/MRT 的郊区低价房，晚高峰打车 3 公里可能堵 1 小时。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥450–950/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/设计", name: "The Yard Hostel / Ibis Styles Siam", area: "阿里区/暹罗", priceHint: "约¥180–450", note: "阿里区 (Ari) 是曼谷最文艺的本地咖啡与美食绿洲" },
        { tier: "口碑精品", name: "Sala Rattanakosin / Riva Arun", area: "湄南河畔正对郑王庙", priceHint: "约¥950–1,600", note: "推窗与顶楼餐吧零遮挡正对金色郑王庙日落" },
        { tier: "传奇奢华", name: "Mandarin Oriental Bangkok / Capella Bangkok", area: "湄南河岸", priceHint: "约¥4,500+", note: "东方文华 1876 年传奇作家翼，东南亚奢华酒店教科书" }
      ]
    },
    food: {
      budgetText: "街头/夜市 ¥25–55 · 泰菜正餐 ¥100–220",
      dishes: [
        { name: "船面 (Boat Noodles) & 泰式炒河粉 (Pad Thai)", price: "20–120泰铢(约¥5–25)", note: "胜利纪念碑 20 铢一小碗的浓郁船面叠满一桌超爽" },
        { name: "冬阴功汤 / 绿咖喱 / 火山排骨 / 芒果糯米饭", price: "80–350泰铢", note: "酸辣咸甜平衡，椰浆淋糯米配熟透水仙芒封神" }
      ],
      spots: [
        { name: "朱拉隆功大学美食街 (Banthat Thong)", type: "当下曼谷最火本地美食长街", price: "人均¥55–100", note: "Jeh O Chula 妈妈面、烤吐司、海鲜炒饭比纯游客夜市地道太多" },
        { name: "唐人街耀华力路 (Yaowarat) / 鬼门炒河粉", type: "百年街头米其林夜宵", price: "人均¥45–90", note: "入夜霓虹闪烁，炭烤海鲜、胡椒猪杂汤与爆浆烤面包" }
      ],
      tip: "打车用 Grab 或 Bolt（比拦路边 Tuk-Tuk 透明便宜一半）；点泰菜怕太辣记得说「Mai Phet（不辣）」或「Phet Nit Noi（微辣）」。"
    }
  },
  singapore: {
    stay: {
      districts: [
        { name: "牛车水 / 武吉士 / 克拉码头", tag: "首推 · 地铁交汇性价比", why: "多元文化交融，步行可达熟食中心与滨海湾，价格比乌节路友好。" },
        { name: "滨海湾 / 市政区 (Marina Bay)", tag: "地标奢华视野", why: "直望鱼尾狮、金沙与滨海湾花园超级树灯光秀。" }
      ],
      avoid: "芽笼 (Geylang) 虽宵夜极香但部分巷道属红灯区，带长辈或独行女生建议选武吉士/牛车水。",
      priceTiers: { budget: "¥450–800/晚", mid: "¥1,100–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/胶囊", name: "KINN Capsule / Hotel Mono", area: "克拉码头/牛车水", priceHint: "约¥380–850", note: "南洋骑楼改造的高颜值极简精品馆" },
        { tier: "口碑精品", name: "PARKROYAL COLLECTION Pickering", area: "牛车水旁", priceHint: "约¥1,600–2,300", note: "立体垂直热带雨林建筑本身就是新加坡建筑地标" },
        { tier: "传奇奢华", name: "Raffles Singapore (莱佛士) / 滨海湾金沙", area: "市政区/滨海湾", priceHint: "约¥4,500+", note: "新加坡司令鸡尾酒诞生地与 57 层世界最高无边泳池" }
      ]
    },
    food: {
      budgetText: "小贩中心 ¥35–65 · 辣椒螃蟹正餐 ¥220–400",
      dishes: [
        { name: "海南鸡饭 & 肉骨茶 (Bak Kut Teh)", price: "S$6–15(约¥32–80)", note: "白胡椒蒜香浓郁潮州派肉骨茶，可无限续热汤" },
        { name: "叻沙 (Laksa) & 咖椰吐司配半熟蛋", price: "S$6–10", note: "亚坤清晨标配，南洋椰香辣汤米线" },
        { name: "黑胡椒/辣椒螃蟹配炸馒头", price: "人均S$50–80", note: "珍宝海鲜招牌，红辣蛋花酱蘸金黄炸馒头绝了" }
      ],
      spots: [
        { name: "麦士威熟食中心 (Maxwell) / 老巴刹", type: "联合国非遗小贩中心", price: "人均¥40–65", note: "天天海南鸡饭、老伴豆花，傍晚去老巴刹沙爹街吃炭烤沙爹串" },
        { name: "松发肉骨茶 / 亚坤咖椰吐司总店", type: "百年南洋老字号", price: "人均¥35–80", note: "稳定美味，全城多家分店" }
      ],
      tip: "在新加坡小贩中心看到桌上放着一包纸巾/雨伞千万别坐，那是当地人用纸巾「霸位 (Chope)」的潜规则！吃完请主动把餐盘放到回收架（不收会罚款）。"
    }
  },
  newyork: {
    stay: {
      districts: [
        { name: "中城 / 切尔西 / 格林威治村 (Manhattan)", tag: "首推 · 博物馆与地铁核心", why: "步行串完时代广场、MoMA、高线公园与百老汇，深夜返程地铁灯光明亮。" },
        { name: "长岛市 (Long Island City, Queens)", tag: "高性价比绝佳替代", why: "隔东河一站地铁 10 分钟到曼哈顿中城，同价位房间面积比曼哈顿大一倍且全新！" }
      ],
      avoid: "警惕纽约酒店常见的「Destination / Resort Fee ($30–45/晚)」隐藏附加费，比价时一定看含税总价。",
      priceTiers: { budget: "¥700–1,200/晚", mid: "¥1,600–2,800/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI New York City Hostel / Pod 51 / LIC 连锁", area: "上西区/中城/长岛市", priceHint: "约¥550–1,200", note: "上西区百年历史建筑青旅或长岛市新酒店最划算" },
        { tier: "口碑精品", name: "Arlo NoMad / The Ludlow Hotel", area: "中城/下东区", priceHint: "约¥1,800–2,800", note: "落地窗正对帝国大厦或下东区工业复古风情" },
        { tier: "传奇奢华", name: "The Plaza / Aman New York", area: "中央公园南口", priceHint: "约¥7,500+", note: "无数好莱坞电影里的纽约百年地标" }
      ]
    },
    food: {
      budgetText: "披萨/贝果/餐车 ¥70–130 · 餐厅正餐 ¥260–500（含税小费）",
      dishes: [
        { name: "纽约薄底大片披萨 & 烟熏三文鱼贝果 (Bagel)", price: "$4–16", note: "对折手拿边走边吃，纽约打工人灵魂燃料" },
        { name: "烟熏牛肉三明治 (Pastrami on Rye)", price: "$25–29", note: "厚叠十几层热腾腾手切熏牛腩，一份够两人吃" },
        { name: "干式熟成战斧牛排 & 纽约芝士蛋糕", price: "$60–110", note: "彼得卢格或基恩牛排馆感受百年美式华尔街豪气" }
      ],
      spots: [
        { name: "Katz's Delicatessen (1888)", type: "下东区百年犹太熟食传奇", price: "人均$28", note: "进门领纸票切勿弄丢，手切熏牛肉三明治全美第一" },
        { name: "Joe's Pizza / Russ & Daughters / Chelsea Market", type: "格林威治村披萨 & 切尔西美食大厅", price: "人均$10–28", note: "蜘蛛侠同款披萨与鲜美龙虾卷一网打尽" }
      ],
      tip: "美国坐堂餐厅有强制小费文化，税前账单基础上通常需另加 18%–22% 小费（外带柜台/快餐无需给高额小费）。"
    }
  },
  cairo: {
    stay: {
      districts: [
        { name: "扎马雷克岛 (Zamalek)", tag: "首推 · 尼罗河使馆绿洲", why: "尼罗河江心岛，安静安全整洁、精品咖啡馆与书店云集，距埃及博物馆仅 10 分钟车程。" },
        { name: "吉萨金字塔北门景观点", tag: "住一晚看金字塔日出", why: "建议拆出 1 晚住金字塔景观露台酒店，清晨在屋顶吃早餐直面胡夫金字塔。" }
      ],
      avoid: "吉萨景区外围拉客极猛且沙尘多，全程住吉萨去市区逛极堵，推荐「扎马雷克为主 + 吉萨 1 晚」。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥500–1,050/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/景观", name: "Pyramids View Inn / Dahab Hostel", area: "吉萨门前/解放广场", priceHint: "约¥240–550", note: "露台直面狮身人面像灯光秀的平价神位" },
        { tier: "口碑精品", name: "Sofitel Cairo Nile El Gezirah", area: "扎马雷克岛南端", priceHint: "约¥1,200–1,900", note: "三面环尼罗河无边泳池" },
        { tier: "传奇奢华", name: "Marriott Mena House, Cairo", area: "吉萨金字塔脚下", priceHint: "约¥2,800+", note: "1869年开罗会议旧址，花园草坪与大金字塔零距离同框" }
      ]
    },
    food: {
      budgetText: "国民小吃 ¥15–35 · 尼罗河正餐 ¥80–160",
      dishes: [
        { name: "库沙里 (Koshary)", price: "约¥12–20", note: "埃及国民碳水王：米饭、通心粉、扁豆、鹰嘴豆浇番茄蒜醋辣酱与酥脆炸洋葱" },
        { name: "烤乳鸽填香料米饭 (Hamam Mahshi)", price: "约¥45–75", note: "法老流传至今的埃及特色大菜，皮脆肉香" },
        { name: "炭烤羊肉串 (Kofta) & 鲜榨甘蔗汁/芒果汁", price: "约¥10–60", note: "埃及鲜榨浓稠芒果汁只需几块钱人民币，喝到爽！" }
      ],
      spots: [
        { name: "Abou Tarek", type: "开罗四层楼库沙里圣殿", price: "人均¥20", note: "全城最火国民老店，一碗管饱半天" },
        { name: "Naguib Mahfouz Café (汗哈利利)", type: "诺贝尔文学奖得主命名的百年茶馆", price: "人均¥90–130", note: "避开市集喧嚣，在阿拉伯古乐中喝薄荷茶吃烤肉" }
      ],
      tip: "开罗饮水务必全程买密封瓶装矿泉水（切忌喝自来水）；出行全程使用 Uber 叫车避免路边出租车漫天要价。"
    }
  },
  sydney: {
    stay: {
      districts: [
        { name: "环形码头 / 岩石区 (The Rocks / CBD)", tag: "首推 · 歌剧院与渡轮枢纽", why: "推窗即海港大桥与悉尼歌剧院，乘渡轮去曼利海滩与塔龙加动物园最省心。" },
        { name: "萨里山 / 达令港 (Surry Hills)", tag: "精品早午餐潮区", why: "悉尼最好的澳白咖啡馆与独立餐馆云集，房价低于海港一线。" }
      ],
      avoid: "跨年烟花季海港酒店需提前大半年预订，平季提前 1 个月性价比最佳。",
      priceTiers: { budget: "¥380–700/晚", mid: "¥1,100–1,900/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "YHA Sydney Harbour", area: "岩石区考古遗址上", priceHint: "约¥320–750", note: "全澳风景最逆天青旅，屋顶露台零遮挡正对歌剧院与大桥" },
        { tier: "口碑精品", name: "Ovolo Woolloomooloo / Ace Hotel Sydney", area: "老码头/萨里山", priceHint: "约¥1,400–2,200", note: "百年木质羊毛码头改造与南半球首家 Ace 潮牌酒店" },
        { tier: "传奇奢华", name: "Park Hyatt Sydney", area: "海港大桥正下方", priceHint: "约¥6,500+", note: "隔水正对悉尼歌剧院白帆的世界级机位" }
      ]
    },
    food: {
      budgetText: "早午餐/澳白 ¥100–150 · 海鲜正餐 ¥220–400",
      dishes: [
        { name: "澳式精品早午餐 (Brunch) & 澳白咖啡 (Flat White)", price: "AU$22–32", note: "悉尼清晨从一杯丝滑澳白和牛油果水波蛋开始" },
        { name: "悉尼岩蚝 & 鲜刺身海鲜拼盘", price: "AU$28–55", note: "悉尼鱼市场现开肥美生蚝配柠檬，海港微风下大快朵颐" },
        { name: "西瓜草莓蛋糕 & 肉派 (Meat Pie)", price: "AU$10–14", note: "Black Star Pastry 全球首创玫瑰西瓜蛋糕清新不腻" }
      ],
      spots: [
        { name: "Sydney Fish Market (悉尼鱼市场)", type: "南半球最大海鲜市场", price: "人均AU$35–55", note: "芝士焗龙虾、生蚝海胆与三文鱼刺身现买现吃（当心海鸥抢食！）" },
        { name: "Bills (萨里山) / Grounds of Alexandria", type: "澳式 Brunch 鼻祖与花园市集", price: "人均AU$30–40", note: "乳清干酪松饼与炒滑蛋风靡全球" }
      ],
      tip: "澳大利亚周日及公共假期部分餐厅会加收 10%–15% 假日附加费 (Sunday Surcharge)，菜单底部会有明示，属合法惯例；平时无需强制给小费。"
    }
  },
  // ==================== 补充全球热门与特色古城 ====================
  suzhou: {
    stay: {
      districts: [
        { name: "观前街 / 平江路周边", tag: "首推 · 园林步行圈", why: "步行 10 分钟内直达拙政园、狮子林、苏州博物馆与平江路摇橹船。" },
        { name: "金鸡湖东 / 东方之门", tag: "现代湖景大酒店", why: "地铁直连姑苏老城，夜晚看大秋裤与金鸡湖落日。" }
      ],
      avoid: "平江路深巷民宿车进不去，拖箱需走石板路，优先选临干将东路或临顿路地铁口外缘。",
      priceTiers: { budget: "¥160–320/晚", mid: "¥420–850/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "口碑精品", name: "苏州书香府邸·平江府 / 托尼洛·兰博基尼书苑", area: "平江路/金鸡湖", priceHint: "约¥750–1,400", note: "自带三百年清代私家园林“北半园”的苏式雅居" },
        { tier: "传奇奢华", name: "苏州柏悦酒店", area: "金鸡湖畔", priceHint: "约¥2,000+", note: "现代苏式宅邸海棠花窗与湖景典范" }
      ]
    },
    food: {
      budgetText: "苏式面 ¥25–55 · 苏帮菜 ¥110–220",
      dishes: [
        { name: "苏式头汤面（枫镇大肉面/三虾面/焖肉面）", price: "¥22–128", note: "讲究宽汤紧汤、硬面烂面，夏天限时三虾面鲜掉魂" },
        { name: "松鼠鳜鱼 / 响油鳝糊 / 清炒河虾仁", price: "¥78–188", note: "甜酸酥脆见刀工，江南不时不食精髓" },
        { name: "哑巴生煎 & 鸡头米糖水 / 肉月饼", price: "¥15–32", note: "现烤鲜肉月饼与手剥水八仙鸡头米软糯清甜" }
      ],
      spots: [
        { name: "同得兴 / 裕兴记 / 伟记奥灶馆", type: "老字号苏式汤面", price: "人均¥35–80", note: "清晨赶一碗头汤红白汤配现炒浇头" },
        { name: "哑巴生煎（临顿路老店） / 双塔市集", type: "排队王生煎 & 高颜值网红菜场", price: "人均¥25–50", note: "双塔市集集合蛋饼、大排面、海棠糕与独立咖啡" }
      ],
      tip: "苏帮菜与苏式汤面普遍偏甜鲜，怕甜可点单时提前告知少糖；许多老牌面馆只做到下午 13:30 便打烊。"
    }
  },
  foshan: {
    stay: {
      districts: [
        { name: "顺德大良（清晖园/华盖路）", tag: "首推 · 世界美食之都核心", why: "双皮奶、顺德鱼生、煲仔饭与早茶老店步行全覆盖，逛完清晖园一路吃。" },
        { name: "禅城祖庙 / 岭南天地", tag: "广佛地铁直通", why: "广佛线直达广州，岭南天地镬耳屋夜景与黄飞鸿醒狮演出就在门口。" }
      ],
      avoid: "顺德名店（如猪肉婆、杏坛公平靓正）周末等位动辄 2 小时，强烈建议工作日上午或 11 点刚开门就去。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥360–720/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "口碑精品", name: "佛山岭南天地马哥孛罗 / 顺德美的臻品之选", area: "祖庙/顺德大良", priceHint: "约¥550–950", note: "位置极佳，打车扫街顺德私房菜极方便" }
      ]
    },
    food: {
      budgetText: "双皮奶/牛杂 ¥15–35 · 顺德私房菜/粥底火锅 ¥80–160（厨出凤城！）",
      dishes: [
        { name: "顺德鱼生（捞起风生水起）& 毋米粥火锅", price: "人均¥85–130", note: "晶莹薄片配姜丝柠檬叶花生油，无米白粥涮鲜牛肉脆鲩鱼" },
        { name: "大良水牛奶双皮奶 & 炸牛奶 / 伦教糕", price: "¥15–25", note: "民信/仁信老铺双层厚奶皮，入口浓滑" },
        { name: "均安蒸猪 / 陈村粉 / 桑拿鸡", price: "人均¥70–110", note: "高温蒸汽瞬间锁住走地鸡鲜嫩原汁" }
      ],
      spots: [
        { name: "民信老铺 / 细妹五香牛杂 / 欢姐伦教糕", type: "华盖路清晖园小吃铁三角", price: "人均¥25–40", note: "顺德扫街第一站" },
        { name: "杏坛公平靓正 / 红星光发煲仔饭 / 猪肉婆私房菜", type: "本地口碑正餐标杆", price: "人均¥85–180", note: "粥底火锅、焦脆黄鳝煲仔饭与顶级顺德私房菜" }
      ],
      tip: "吃顺德鱼生请一定认准具备「顺德鱼生标准认证」的正规大店（专用养殖放血草鱼/虹鳟），安全卫生最重要。"
    }
  },
  taipei: {
    stay: {
      districts: [
        { name: "中山 / 西门町 / 台北车站", tag: "首推 · 捷运与机场线核心", why: "机捷直达、文创咖啡巷与宵夜全覆盖，去故宫、九份、淡水均最顺路。" },
        { name: "大安 / 永康街", tag: "人文书香与美食腹地", why: "鼎泰丰创始店、师大与独立书店聚集，街道安静高质感。" }
      ],
      avoid: "周末周五/周六台北房价普遍比平日贵 40%–60%，可把台北排在周中。",
      priceTiers: { budget: "¥260–500/晚", mid: "¥680–1,350/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/设计", name: "Meander Taipei / 夹脚拖的家 (Flip Flop Hostel)", area: "西门/台北当代艺术馆旁", priceHint: "约¥220–550", note: "极富人情味与设计感的台北高分青旅" },
        { tier: "口碑精品", name: "诚品行旅 (eslite hotel) / 金普顿大安酒店", area: "松山文创园/大安区", priceHint: "约¥1,400–2,200", note: "诚品书店打造的万册藏书大堂与绝佳 101 景致" }
      ]
    },
    food: {
      budgetText: "夜市/牛肉面 ¥35–70 · 台菜正餐 ¥120–240",
      dishes: [
        { name: "红烧/清炖牛肉面 & 卤肉饭配贡丸汤", price: "NT$120–280", note: "厚切牛腱软烂弹牙，手切肥瘦带胶质卤肉饭油润鲜香" },
        { name: "胡椒饼 / 蚵仔煎 / 润饼 / 芒果冰", price: "NT$60–180", note: "饶河街与宁夏夜市一路从头吃到尾" }
      ],
      spots: [
        { name: "宁夏夜市 / 饶河街观光夜市", type: "本地人最推美食夜市", price: "人均¥50–90", note: "比士林更集中纯粹：圆环边蚵仔煎、福州世祖胡椒饼、药炖排骨" },
        { name: "鼎泰丰（信义新生店） / 林东芳牛肉面 / 阜杭豆浆", type: "台湾味觉传奇", price: "人均¥40–150", note: "阜杭厚烧饼夹油条、永康牛肉面与 18 褶小笼包" }
      ],
      tip: "台北捷运站内（黄线闸机以内）严禁饮食、喝水甚至嚼口香糖，违者高额罚款；夜市吃摊多收现金。"
    }
  },
  edinburgh: {
    stay: {
      districts: [
        { name: "老城 / 皇家一英里 (Old Town)", tag: "首推 · 中世纪哥特氛围", why: "推窗即城堡与中世纪石巷，威士忌体验馆、苏格兰国家博物馆全步行。" },
        { name: "新城 / 斯托克布里奇 (New Town / Stockbridge)", tag: "乔治亚优雅街区", why: "宽阔新古典街道、周日农夫市集与独立书店咖啡馆极有调性。" }
      ],
      avoid: "八月爱丁堡艺术节 (Fringe) 期间房价飙升 3 倍且一房难求，务必提前半年锁定。",
      priceTiers: { budget: "¥380–700/晚", mid: "¥1,100–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Castle Rock Hostel / Code Pod Hostel", area: "城堡正下方/老城", priceHint: "约¥240–620", note: "历史老宅改建，抬头就是爱丁堡城堡悬崖" },
        { tier: "传奇奢华", name: "The Balmoral Hotel", area: "王子街钟楼地标", priceHint: "约¥4,500+", note: "J.K. 罗琳在此写完《哈利·波特》大结局的百年大钟酒店" }
      ]
    },
    food: {
      budgetText: "酒吧简餐 ¥110–170 · 苏格兰正餐 ¥240–420",
      dishes: [
        { name: "哈吉斯 (Haggis, Neeps & Tatties)", price: "£14–19", note: "苏格兰国菜：香料羊杂燕麦配芜菁泥与土豆泥，浇威士忌奶油汁意外很香！" },
        { name: "苏格兰烟熏黑线鳕鱼浓汤 (Cullen Skink) & 单一麦芽威士忌", price: "£8–18", note: "阴雨天喝一碗奶香浓郁热鱼汤配艾雷岛泥煤威士忌绝配" }
      ],
      spots: [
        { name: "Oink (手撕烤乳猪汉堡) / Makars Mash Bar", type: "老城排队烤猪 & 创意哈吉斯馆", price: "人均£10–26", note: "维多利亚街彩色弧形巷里吃热腾腾烤猪包" },
        { name: "The Witchery by the Castle", type: "哥特暗黑奢华烛光名馆", price: "人均£65+", note: "16世纪女巫审判旧址改建，气氛封神须提前数月订位" }
      ],
      tip: "苏格兰气候极善变、风大，带防风防水冲锋衣比打伞管用十倍。"
    }
  },
  milan: {
    stay: {
      districts: [
        { name: "布雷拉艺术区 (Brera)", tag: "首推 · 设计与美学心脏", why: "画廊、古董店与石板巷小餐馆最迷人，步行 10 分钟达大教堂。" },
        { name: "运河区 (Navigli)", tag: "黄昏开胃酒 Aperitivo 天堂", why: "达芬奇参与设计的水闸运河两岸，傍晚年轻人喝鸡尾酒吃自助小吃氛围拉满。" }
      ],
      avoid: "四月米兰设计周与九月时装周房价暴涨 2–4 倍，普通旅行尽量错开这两周。",
      priceTiers: { budget: "¥400–720/晚", mid: "¥1,150–2,000/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Bello Milano Centrale / Duomo", area: "大教堂/中央车站", priceHint: "约¥320–680", note: "意大利国民级超高分青旅，含免费欢迎酒水与晚餐" },
        { tier: "口碑精品", name: "Room Mate Giulia / Hotel Spadari al Duomo", area: "大教堂旁", priceHint: "约¥1,600–2,400", note: "意大利顶尖设计大师操刀的现代艺术精品酒店" }
      ]
    },
    food: {
      budgetText: "开胃酒 Aperitivo ¥90–140 · 伦巴第正餐 ¥220–380",
      dishes: [
        { name: "藏红花炖饭配炖牛膝 (Risotto alla Milanese & Ossobuco)", price: "€22–32", note: "金黄藏红花烩饭配软烂吸骨髓炖小牛膝，米兰第一正餐" },
        { name: "米兰炸小牛排 (Cotoletta alla Milanese) & 圣诞面包 Panettone", price: "€24–32", note: "带骨厚切黄油煎炸，外酥内嫩" }
      ],
      spots: [
        { name: "Luini Panzerotti / Pasticceria Marchesi 1824", type: "百年油炸披萨饺 & 普拉达旗下历史甜品店", price: "€4 / €15", note: "大教堂旁排长队吃热腾腾番茄拉丝炸角" },
        { name: "Navigli 运河两岸 Aperitivo 酒吧", type: "18:00–21:00 买酒送餐", price: "€12–16", note: "点一杯 Negroni Sbagliato 或 Spritz 畅享意式下酒小食" }
      ],
      tip: "米兰傍晚的「Aperitivo 餐前酒」文化是绝佳体验，花 €12–16 点一杯酒常附带丰富的火腿、芝士、佛卡夏与意面小吃。"
    }
  },
  seville: {
    stay: {
      districts: [
        { name: "圣克鲁斯老犹太区 (Santa Cruz)", tag: "首推 · 橘树香与王宫脚下", why: "白墙黄檐迷宫小巷，出门 3 分钟即塞维利亚王宫与大教堂。" },
        { name: "特里亚纳河岸 (Triana)", tag: "弗拉门戈发源地烟火", why: "跨过伊莎贝尔二世桥即达，本地人吃陶瓷夜市与原生态弗拉门戈酒馆。" }
      ],
      avoid: "7–8 月塞维利亚白天经常高达 42–45℃，务必选带强空调或屋顶泳池的酒店。",
      priceTiers: { budget: "¥260–500/晚", mid: "¥780–1,400/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "La Banda Rooftop Hostel", area: "大教堂旁", priceHint: "约¥200–480", note: "音乐氛围极佳、露台直望吉拉达塔夜景" },
        { tier: "传奇奢华", name: "Hotel Alfonso XIII", area: "王宫旁", priceHint: "约¥3,500+", note: "1929年拉美博览会所建穆德哈尔式皇室宫殿酒店" }
      ]
    },
    food: {
      budgetText: "Tapas 串店 ¥80–140（全西班牙 Tapas 最便宜最地道！）",
      dishes: [
        { name: "红酒慢炖牛尾 (Rabo de Toro) & 菠菜鹰嘴豆", price: "€5–14", note: "安达卢西亚传统炖菜，入口即化配雪莉酒" },
        { name: "冷番茄浓汤 (Salmorejo) & 炸小鱿鱼", price: "€4–9", note: "配伊比利亚火腿丁与水煮蛋，盛夏救命冰汤" }
      ],
      spots: [
        { name: "El Rinconcillo (1670)", type: "塞维利亚最古老 Tapas 酒馆", price: "人均€18–25", note: "服务员用粉笔直接把账记在百年木吧台上！" },
        { name: "La Brunilda / Mercado de Triana", type: "口碑创意 Tapas & 河岸市场", price: "人均€20–28", note: "伊比利亚猪颈肉与烤章鱼好评如潮" }
      ],
      tip: "在塞维利亚点小盘「Tapa」（€3.5–5）而不是大盘「Ración」，两个人点五六种不同 Tapas 边走边换两三家店吃最爽。"
    }
  },
  samarkand: {
    stay: {
      districts: [
        { name: "雷吉斯坦广场 / 古尔艾米尔陵步行圈", tag: "首推 · 推窗见千年蓝瓷穹顶", why: "清晨 6 点和夜晚灯光秀时步行 5 分钟即达雷吉斯坦广场，中亚庭院民宿极美。" }
      ],
      avoid: "撒马尔罕高铁站离老城约 7 公里，用 Yandex Go 软件打车只需约 ¥10–15 透明不宰客。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥400–800/晚", luxury: "¥1,500+/晚" },
      hotels: [
        { tier: "口碑精品", name: "Bibikhanum Hotel / Dilshoda Boutique", area: "雷吉斯坦/比比哈努姆旁", priceHint: "约¥420–780", note: "雕花木廊庭院早餐，露台直望巨型青金石色穹顶" }
      ]
    },
    food: {
      budgetText: "手抓饭/烤包子 ¥20–45 · 丝路正餐 ¥65–120（极高性价比！）",
      dishes: [
        { name: "撒马尔罕大锅手抓饭 (Samarkand Plov)", price: "约¥20–30", note: "分层铺放黄胡萝卜、鹰嘴豆、葡萄干与亚麻籽油焖羊肉，只做午市趁早去！" },
        { name: "馕坑烤羊肉包子 (Samsa) & 炭烤羊肉串 (Shashlik)", price: "约¥8–35", note: "酥皮掉渣爆羊肉洋葱汁，配撒马尔罕标志圆厚馕" }
      ],
      spots: [
        { name: "Osh Markazi / Central Plov Center", type: "巨型铁锅现炒手抓饭中心", price: "人均¥28", note: "11:30–13:30 大锅出锅香气冲天，卖完即止" },
        { name: "Siab Bazaar (西亚布百年巴扎)", type: "比比哈努姆旁丝路市场", price: "人均¥20–40", note: "买现烤印花圆馕、甜到齁的哈密瓜、无花果干与石榴汁" }
      ],
      tip: "中亚正宗大锅手抓饭 (Plov) 是「中午限定」主食，下午 2 点后往往卖光；吃抓饭一定要配一盘清爽洋葱番茄沙拉 (Achichuk) 解腻。"
    }
  },
  chiangmai: {
    stay: {
      districts: [
        { name: "清迈古城内 (塔佩门/帕辛寺)", tag: "首推 · 佛寺与夜市慢生活", why: "红砖古城墙内遍布精品花园酒店、按摩店与周日夜市。" },
        { name: "宁曼路 (Nimman)", tag: "咖啡与数字游民大本营", why: "独立手冲咖啡密度惊人，现代设计精品公寓极多。" }
      ],
      avoid: "宁曼路紧挨清迈机场航道正下方，浅眠者注意选双层隔音玻璃房或住古城南/东侧。",
      priceTiers: { budget: "¥120–240/晚", mid: "¥350–750/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "口碑精品", name: "Tamarind Village / Rachamankha", area: "古城核心", priceHint: "约¥900–1,600", note: "兰纳古寺建筑美学庭院，闹中取静典范" },
        { tier: "传奇奢华", name: "Four Seasons Resort Chiang Mai", area: "湄林稻田山谷", priceHint: "约¥4,500+", note: "住在层层梯田水牛与兰纳柚木凉亭中" }
      ]
    },
    food: {
      budgetText: "泰北咖喱面/夜市 ¥20–45 · 泰北菜 ¥70–130",
      dishes: [
        { name: "泰北金面 / 咖喱鸡蛋面 (Khao Soi)", price: "60–100泰铢(约¥14–22)", note: "浓郁椰浆红咖喱煮嫩鸡腿，顶上盖一把酥脆炸面条，配酸菜红葱头柠檬绝了！" },
        { name: "清迈烤香肠 (Sai Ua) & 凤飞飞猪脚饭", price: "50–120泰铢", note: "香茅柠檬叶炭烤肉肠配糯米饭" }
      ],
      spots: [
        { name: "Khao Soi Khun Yai / Khao Soi Mae Sai", type: "米其林必比登泰北金面传奇", price: "人均¥20", note: "只开午市，售罄打烊" },
        { name: "昌卜克北门夜市 & 周日塔佩门夜市", type: "清迈夜宵圣地", price: "人均¥35–60", note: "凤飞飞猪脚饭、炭烤罗非鱼与鲜榨冰沙" }
      ],
      tip: "每年 2–4 月为泰北「烧山季」，空气 PM2.5 极差，去清迈务必优先选 11 月–次年 1 月（含水灯节）。"
    }
  }
};

// 国家/区域级真实菜系与物价参考库（用于未进入 CURATED_STAY_FOOD 的其余 ~395 座城市，绝不编造虚假店名）
const COUNTRY_CUISINE_PROFILES = [
  [/中国/, "地方特色菜系与市井早点", "简餐 ¥20–45 · 正餐 ¥65–130", [
    { name: "本地招牌面点/粉面早点", price: "¥12–28", note: "钻进老城居民区早市或老牌菜市场，味道远胜景区步行街" },
    { name: "当季时令地方菜与特色小吃", price: "人均¥65–110", note: "优先挑本地食客占八成以上的老馆子或社区苍蝇馆" },
    { name: "夜市炭烤/糖水/茶馆体验", price: "¥20–50", note: "入夜感受在地烟火气与慢生活" }
  ], "尽量避开景区核心主街的“全国统一网红小吃摊”，步行拐出 300–500 米到居民区主街往往味道更好、价格减半。"],
  [/日本/, "日式定食、乡土料理与拉面", "拉面/定食 ¥50–85 · 居酒屋正餐 ¥150–300", [
    { name: "当地特色拉面 / 乌冬 / 荞麦面", price: "¥850–1,300日元", note: "日本每个县都有独门汤底与面条流派" },
    { name: "地方乡土海鲜丼 / 炭火烤物定食", price: "¥1,500–3,000日元", note: "午市定食性价比通常远高于晚市" },
    { name: "温泉旅馆怀石 / 站前居酒屋", price: "¥3,000–6,000日元", note: "搭配当地清酒 (地酒) 体验最地道" }
  ], "日本无小费文化；传统老店与市场多偏好现金，部分名店午市套票/定食只需晚市半价。"],
  [/韩国/, "韩式烤肉、汤饭与传统市场小吃", "简餐 ¥45–75 · 烤肉正餐 ¥130–240", [
    { name: "当地特色汤饭 (Gukbap) / 冷面", price: "约¥45–70", note: "单人出行最友好的热乎地道正餐" },
    { name: "炭烤黑猪/五花肉配小菜 (Banchan)", price: "约¥110–180", note: "免费续添的泡菜与配菜是韩餐精髓" },
    { name: "传统市场煎饼、米肠与海鲜", price: "约¥35–65", note: "去当地传统市场大婶摊位最地道" }
  ], "韩国烤肉与锅物多要求 2 人份起点，独行游客优先选汤饭、面馆或传统市场摊位。"],
  [/法国/, "法式小酒馆 (Bistro) 与手工烘焙", "面包简餐 ¥60–100 · 正餐 ¥190–350", [
    { name: "每日主厨套餐 (Plat du Jour)", price: "€15–22", note: "午市小黑板菜单性价比最高、食材最新鲜" },
    { name: "产区奶酪拼盘、油封鸭/炖肉与红酒", price: "€18–30", note: "法国各省均有鲜明风土名菜与地方葡萄酒" },
    { name: "手工牛角包、法棍与法式甜点", price: "€3–8", note: "认准现烤手工面包房 (Boulangerie Artisanale)" }
  ], "账单已含服务费 (Service Compris) 无需强制给高额小费；免费凉白开说「Une carafe d'eau」。"],
  [/意大利/, "传统家庭小馆 (Trattoria/Osteria)", "简餐 ¥55–95 · 正餐 ¥170–310", [
    { name: "本大区手工意面与特色酱汁", price: "€11–17", note: "意大利“一城一面”，优先点本大区独有传统做法" },
    { name: "窑烤披萨 / 当季烤肉海鲜主菜", price: "€12–24", note: "配本地餐酒与橄榄油最地道" },
    { name: "手工意式冰激凌 (Gelato) & 浓缩咖啡", price: "€3–5", note: "避开堆成夸张彩虹山的高色素冰激凌，选盖着不锈钢盖子的天然 Gelato" }
  ], "正餐通常收桌位费 (Coperto €1.5–3/人) 属正常惯例；远离景点门口拉客+带食物照片菜单的游客店。"],
  [/西班牙/, "Tapas 酒馆与午间套餐", "Tapas 简餐 ¥75–125 · 正餐 ¥160–280", [
    { name: "地区风味 Tapas 小碟串吧", price: "€3.5–7/碟", note: "多点几样小碟分食，边喝边聊最地道" },
    { name: "工作日午间三道式套餐 (Menú del Día)", price: "€13–18", note: "含前菜、主菜、甜点与酒水，性价比之王" },
    { name: "伊比利亚火腿、海鲜烤饭或炖肉", price: "€16–28", note: "各地风味差异鲜明" }
  ], "西班牙午晚餐均较晚（午餐 13:30 起、晚餐 20:30 起），下午 16–19 点多数正餐厨房休息。"],
  [/葡萄牙/, "大西洋海鲜与葡式烤肉甜点", "简餐 ¥50–85 · 正餐 ¥130–230", [
    { name: "盐渍鳕鱼 (Bacalhau) & 炭烤沙丁鱼/章鱼", price: "€12–20", note: "葡萄牙海鲜品质极高且物价在西欧极其亲民" },
    { name: "葡式蛋挞与浓咖啡 (Bica)", price: "€2.5–4", note: "随处可见的老式点心铺 (Pastelaria) 水准极稳" },
    { name: "绿酒 (Vinho Verde) / 波特甜酒", price: "€4–8/杯", note: "微气泡果香清爽解腻" }
  ], "落座端上的面包奶酪 (Couvert) 如不想吃可直接礼貌退回，不会计费。"],
  [/希腊/, "地中海炭烤与传统 Taverna 酒馆", "烤肉卷 ¥35–60 · 正餐 ¥120–210", [
    { name: "现烤肉卷 (Souvlaki / Gyros Pita)", price: "€3.5–4.5", note: "全希腊最香最便宜的国民简餐" },
    { name: "希腊沙拉、慕萨卡与炭烤海鲜/羊排", price: "€10–20", note: "海岛必吃现捕炭烤章鱼配柠檬橄榄油" },
    { name: "希腊浓稠酸奶配百里香蜂蜜核桃", price: "€4–6", note: "早餐与餐后甜点一绝" }
  ], "海岛与历史古城尽量往离海滨主街退后一两条小巷找本地老人坐满的 Taverna，往往更鲜更实惠。"],
  [/德国|奥地利|瑞士/, "中欧啤酒屋、香肠与传统炖肉", "简餐 ¥75–130 · 正餐 ¥170–340", [
    { name: "脆皮烤猪肘 / 维也纳炸牛排 / 特色香肠", price: "€15–28", note: "配酸菜、土豆沙拉与现打鲜啤大口吃肉" },
    { name: "碱水扭结面包 (Brezel) 与咖啡馆蛋糕", price: "€3–12", note: "午后钻进老城百年咖啡馆歇脚最惬意" }
  ], "德奥瑞用餐结账通常给 5%–10% 凑整小费即可（直接告知服务员含小费的总金额）；周日多数超市关门。"],
  [/英国|爱尔兰/, "英伦历史酒馆 (Pub) 与多元市集", "简餐 ¥95–150 · 正餐 ¥200–360", [
    { name: "炸鱼薯条 (Fish & Chips) & 肉派", price: "£13–18", note: "老牌海滨或历史 Pub 现炸酥脆" },
    { name: "周日烤肉 (Sunday Roast) & 英式早茶/司康", price: "£18–28", note: "周日午后必体验传统大餐" }
  ], "历史酒馆 (Pub) 往往需要自己去吧台点单付款报桌号，无需等服务员来桌边点单。"],
  [/塞尔维亚|波黑|克罗地亚|黑山|阿尔巴尼亚|保加利亚|罗马尼亚|斯洛文尼亚|马其顿|匈牙利|波兰|捷克|斯洛伐克/, "中东欧与巴尔干炭烤、炖肉与烘焙", "简餐 ¥30–65 · 正餐 ¥90–180", [
    { name: "巴尔干炭烤肉肠 (Ćevapi) / 炖牛肉汤", price: "约¥35–75", note: "肉量扎实豪爽、性价比在欧洲无敌" },
    { name: "现烤千层咸酥饼 (Burek) / 当地饺子 (Pierogi)", price: "约¥15–45", note: "配本地酸奶或精酿鲜啤超满足" }
  ], "东欧与巴尔干分量普遍偏大且物价亲民，部分非欧元区国家刷卡优先选择「当地货币结算 (Local Currency)」避免动态汇率陷阱。"],
  [/土耳其|格鲁吉亚|亚美尼亚|乌兹别克斯坦|吉尔吉斯斯坦|哈萨克斯坦|阿塞拜疆|伊朗|摩洛哥|约旦|埃及|突尼斯/, "丝路炭烤、香料炖锅与百年茶馆", "简餐 ¥25–55 · 正餐 ¥80–165", [
    { name: "炭火烤肉 (Kebab/Shashlik) 与现烤窑炉面饼", price: "约¥35–75", note: "香料层次丰富、刚出窑的热馕极其香软" },
    { name: "特色炖肉/手抓饭/塔吉锅 & 鲜榨果汁/红茶", price: "约¥30–80", note: "配本地石榴汁、薄荷茶或格鲁吉亚陶罐红酒" }
  ], "进入集市与传统餐厅点菜前确认标价；饮用水优先选购密封瓶装矿泉水。"],
  [/泰国|越南|柬埔寨|老挝|马来西亚|新加坡|印度尼西亚|菲律宾|印度|斯里兰卡|尼泊尔/, "南洋香料料理、米粉与热带夜市", "街头/市场 ¥20–50 · 正餐 ¥70–150", [
    { name: "现煮特色粉面/咖喱/炒饭", price: "约¥15–40", note: "酸辣鲜香与丰富香草，物美价廉" },
    { name: "炭烤海鲜与热带现切水果（芒果/榴莲/山竹）", price: "约¥30–90", note: "傍晚逛本地夜市一路吃到扶墙" }
  ], "热带地区选翻台率高、现炒现煮的旺铺最保鲜；怕辣提前说明微辣。"],
  [/美国|加拿大|澳大利亚|新西兰/, "多元移民美食、早午餐与牛排海鲜", "简餐 ¥90–150 · 正餐 ¥220–420", [
    { name: "精品早午餐 (Brunch) / 汉堡 / 特色咖啡", price: "约¥95–160", note: "分量大且咖啡品质普遍在线" },
    { name: "本地牧场牛排 / 海鲜拼盘 / 精酿啤酒", price: "约¥200–380", note: "结合当地多元移民社区（唐人街/墨裔/意裔区）选择极丰富" }
  ], "美加堂食需在税前账单基础上加给 15%–20% 小费；澳新无强制小费文化但周日/节假日可能收 10%–15% 附加费。"],
  [/墨西哥|秘鲁|巴西|阿根廷|智利|哥伦比亚|玻利维亚|厄瓜多尔|古巴/, "拉美炭烤、酸橘汁腌鱼与玉米卷", "街头 ¥25–60 · 正餐 ¥100–220", [
    { name: "玉米卷 (Tacos) / 酸橘汁腌鱼 (Ceviche) / 阿根廷炭烤牛排", price: "约¥30–140", note: "拉美拥有全球最具爆发力的食材与香料体系" },
    { name: "特色咖啡、可可与鲜榨热带果汁", price: "约¥15–35", note: "在原产地品尝高海拔精品咖啡豆" }
  ], "选人气旺的本地老店和正规市集食摊；饮用瓶装密封水更稳妥。"]
];

const ALL_TIER_A_STAY_FOOD = {
  ...STAY_FOOD_A_B1,
  ...STAY_FOOD_A_B2,
  ...STAY_FOOD_A_B3,
  ...STAY_FOOD_A_B4,
  ...STAY_FOOD_A_B5,
  ...STAY_FOOD_A_R1,
  ...STAY_FOOD_A_R2,
  ...STAY_FOOD_A_R3
};

function _applyVerifiedCoords(city, kindChar, list) {
  return (list || []).map((item) => {
    const key = `${city.id}||${kindChar}||${item.name}`;
    const verified = STAY_FOOD_COORDS[key];
    if (Array.isArray(verified) && verified.length === 2) {
      return { ...item, lat: verified[0], lng: verified[1], coordVerified: true };
    }
    const lat = Number.isFinite(item.lat) && item.lat !== 0 ? item.lat : city.lat;
    const lng = Number.isFinite(item.lng) && item.lng !== 0 ? item.lng : city.lng;
    return { ...item, lat, lng, coordVerified: false };
  });
}

export function buildCityStayFood(city) {
  const baseCurated = CURATED_STAY_FOOD[city.id];
  const baseExp = STAY_FOOD_BASE_EXPANDED[city.id];
  if (baseCurated) {
    const hotels = _applyVerifiedCoords(city, "H", baseExp?.hotels?.length ? baseExp.hotels : baseCurated.stay.hotels);
    const spots = _applyVerifiedCoords(city, "F", baseExp?.spots?.length ? baseExp.spots : baseCurated.food.spots);
    return {
      isCurated: true,
      stay: { ...baseCurated.stay, hotels, isCurated: true },
      food: { ...baseCurated.food, spots, isCurated: true }
    };
  }

  const tierACurated = ALL_TIER_A_STAY_FOOD[city.id];
  if (tierACurated) {
    const hotels = _applyVerifiedCoords(city, "H", tierACurated.stay?.hotels);
    const spots = _applyVerifiedCoords(city, "F", tierACurated.food?.spots);
    return {
      isCurated: true,
      stay: { ...tierACurated.stay, hotels, isCurated: true },
      food: { ...tierACurated.food, spots, isCurated: true }
    };
  }

  // 非精选旗舰城市：基于真实预算档位、核心地标片区与所属国家真实菜系生成诚实参考（绝不虚构酒店名/餐厅名）
  const low = city.budgetDaily?.low || 400;
  const mid = city.budgetDaily?.mid || 900;
  const bMin = Math.max(110, Math.round((low * 0.42) / 10) * 10);
  const bMax = Math.max(bMin + 120, Math.round((low * 0.72) / 10) * 10);
  const mMin = Math.max(bMax + 80, Math.round((mid * 0.62) / 10) * 10);
  const mMax = Math.max(mMin + 260, Math.round((mid * 1.1) / 10) * 10);
  const lMin = Math.max(mMax + 500, Math.round((mid * 2.1) / 100) * 100);

  const topAttr1 = city.attractions?.[0]?.name?.replace(/[（(][^）)]*[）)]/g, "") || `${city.name}历史核心`;
  const topAttr2 = city.attractions?.[1]?.name?.replace(/[（(][^）)]*[）)]/g, "") || "";
  const transitGood = (city.scores?.transit ?? 8.0) >= 8.4;

  const country = city.country || "";
  const matchedProfile =
    COUNTRY_CUISINE_PROFILES.find(([rx]) => rx.test(country)) || [
      null,
      `${country || city.name}传统在地风味`,
      `简餐参考 ¥${Math.round(low * 0.14)}–${Math.round(low * 0.24)} · 正餐参考 ¥${Math.round(mid * 0.2)}–${Math.round(mid * 0.38)}`,
      [
        { name: `${city.name}本地传统主菜与炖煮料理`, price: `参考约 ¥${Math.round(mid * 0.22)}`, note: "优先选择老城非主干道、本地食客密集的家庭小馆" },
        { name: "本地市集/街头招牌风味小吃", price: `参考约 ¥${Math.round(low * 0.14)}`, note: "逛中央市场或老城广场周边是体验日常饮食的最短路径" },
        { name: "特色饮品、甜点与夜宵小酒馆", price: `参考约 ¥${Math.round(low * 0.12)}`, note: `搭配当地声景（${city.musicVibe || "老城夜色"}）更有味道` }
      ],
      "建议避开核心景点门口无明码标价的拉客餐馆，打开地图按本地高分评价筛查老城社区小馆。"
    ];

  return {
    isCurated: false,
    stay: {
      isCurated: false,
      districts: [
        {
          name: `${topAttr1} / 历史核心步行圈`,
          tag: "首推 · 核心少折腾",
          why: `围绕「${topAttr1}${topAttr2 ? ` / ${topAttr2}` : ""}」半径 1.5 km 内选址，早晚错峰看地标与夜晚散步最省心。`
        },
        {
          name: transitGood ? "主火车站 / 地铁轨道换乘圈" : "老城外缘现代商区",
          tag: transitGood ? "高性价比枢纽" : "安静设施新",
          why: transitGood
            ? `${city.name}公共交通便利（交通分 ${(city.scores?.transit ?? 8.5).toFixed(1)}），住主站/地铁口可兼顾机场进出与跨城衔接。`
            : "房间普遍比古城老宅更新、带电梯且拖大箱方便，打车进核心区也只需 10 分钟内。"
        }
      ],
      avoid: "预订前在地图核对酒店步行到最近车站/核心景区的真实坡度与距离，并留意是否含城市税/旅游税。",
      priceTiers: {
        budget: `参考约 ¥${bMin}–${bMax}/晚`,
        mid: `参考约 ¥${mMin}–${mMax}/晚`,
        luxury: `参考约 ¥${lMin}+/晚`
      },
      hotels: []
    },
    food: {
      isCurated: false,
      cuisineLabel: matchedProfile[1],
      budgetText: `${matchedProfile[2]}（区域参考）`,
      dishes: matchedProfile[3],
      spots: [],
      tip: matchedProfile[4]
    }
  };
}


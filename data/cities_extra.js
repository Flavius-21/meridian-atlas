// Meridian Atlas · 扩展全球精选城市知识库（+52 座，合计 88 座全球代表性城市）

export const EXTRA_CITIES = [
  // ================= 中国与东亚扩展 =================
  {
    id: "shanghai", name: "上海", enName: "Shanghai", country: "中国", region: "east_asia",
    lat: 31.2304, lng: 121.4737, iata: "SHA", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 9.2, scores: { history: 8.6, nature: 7.4, food: 9.3, value: 8.0, transit: 9.9 },
    era: ["modern"], visa: "国内直达", budgetDaily: { low: 420, mid: 1050 }, bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "外滩爵士俱乐部 · 爵士乐与独立电子的魔都夜色",
    summary: "远东金融枢纽与 Art Deco 建筑博物馆，海派精致与陆家嘴赛博天际线交汇。",
    historyNote: "1843年开埠后迅速崛起为远东第一金融与贸易都会，外滩万国建筑博览群与法租界梧桐洋房记录了近代中国最早的现代工商业、报业与电影工业脉络。",
    tags: ["万国建筑", "咖啡密度全球第一", "陆家嘴", "海派文化"], daysSuggested: 3,
    attractions: [
      { name: "外滩与浦东美术馆", lat: 31.2397, lng: 121.4906, score: 9.6, desc: "黄浦江两岸百年金融建筑与现代摩天楼群的隔江对话。" },
      { name: "上海博物馆（东馆/人民广场馆）", lat: 31.2286, lng: 121.4755, score: 9.5, desc: "青铜器、陶瓷与书画收藏稳居全国第一梯队。" }
    ]
  },
  {
    id: "hangzhou", name: "杭州", enName: "Hangzhou", country: "中国", region: "east_asia",
    lat: 30.2741, lng: 120.1551, iata: "HGH", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 9.0, scores: { history: 9.2, nature: 9.3, food: 8.4, value: 8.6, transit: 9.5 },
    era: ["medieval", "modern"], visa: "国内直达", budgetDaily: { low: 320, mid: 760 }, bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "江南丝竹与宋韵古琴 · 西湖烟雨",
    summary: "南宋临安古都，三面云山一面城的东方园林城市范本与数字经济重镇。",
    historyNote: "吴越国奠定西湖水利格局，南宋定都临安后成就了马可·波罗笔下“世界最华贵天城”。白居易、苏轼疏浚修堤的公共工程塑造了千年不衰的山水诗意。",
    tags: ["南宋临安", "西湖十景", "龙井茶山", "江南山水"], daysSuggested: 3,
    attractions: [
      { name: "西湖与苏堤春晓", lat: 30.2429, lng: 120.1387, score: 9.6, desc: "中国山水美学与古代城市生态水利的巅峰遗产。" },
      { name: "良渚博物院与遗址公园", lat: 30.3910, lng: 119.9910, score: 9.4, desc: "实证中华五千年文明与史前大型水利工程的玉器王国。" }
    ]
  },
  {
    id: "suzhou", name: "苏州", enName: "Suzhou", country: "中国", region: "east_asia",
    lat: 31.2989, lng: 120.5853, iata: "SHA", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 9.1, scores: { history: 9.5, nature: 8.9, food: 9.0, value: 8.8, transit: 9.5 },
    era: ["ancient", "medieval", "renaissance"], visa: "国内直达", budgetDaily: { low: 300, mid: 720 }, bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "昆曲水磨腔与苏州评弹 · 小桥流水软语",
    summary: "两千五百年城址未移的水城，中国古典私家园林空间几何与文人美学的极致。",
    historyNote: "公元前514年伍子胥相土尝水筑阖闾大城，平江图“水陆并行、河街相邻”的双棋盘格局延续至今。明清退隐官僚与文人在此将山水微缩进咫尺庭院。",
    tags: ["古典园林", "昆曲评弹", "贝聿铭苏博", "水城双棋盘"], daysSuggested: 2,
    attractions: [
      { name: "拙政园与苏州博物馆", lat: 31.3240, lng: 120.6290, score: 9.7, desc: "四大名园之首与贝聿铭几何极简粉墙黛瓦的跨时空对话。" }
    ]
  },
  {
    id: "chongqing", name: "重庆", enName: "Chongqing", country: "中国", region: "east_asia",
    lat: 29.5630, lng: 106.5516, iata: "CKG", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 9.1, scores: { history: 8.4, nature: 9.1, food: 9.7, value: 9.5, transit: 9.2 },
    era: ["modern"], visa: "国内直达", budgetDaily: { low: 220, mid: 520 }, bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "川渝硬核说唱与独立摇滚 · 嘉陵江雾夜汽笛",
    summary: "地球上独一无二的 8D 立体魔幻山城，轻轨穿楼与山地土木工程的极限奇迹。",
    historyNote: "两江交汇的险峻喀斯特半岛，抗战时期作为陪都承载了民族工业与高校西迁的铁血记忆。现代重庆用跨江大桥、皇冠大扶梯与单轨穿楼重写了三维城市空间想象。",
    tags: ["8D赛博山城", "桥梁之都", "九宫格火锅", "性价比极高"], daysSuggested: 3,
    attractions: [
      { name: "李子坝轻轨与鹅岭二厂", lat: 29.5517, lng: 106.5382, score: 9.3, desc: "单轨列车与居民楼同步设计的山地交通结构奇观。" },
      { name: "洪崖洞与来福士夜景", lat: 29.5621, lng: 106.5790, score: 9.2, desc: "巴渝吊脚楼依崖而建，夜幕下宛如千与千寻实景。" }
    ]
  },
  {
    id: "dunhuang", name: "敦煌", enName: "Dunhuang", country: "中国", region: "east_asia",
    lat: 40.1421, lng: 94.6619, iata: "DNH", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 9.6, scores: { history: 10.0, nature: 9.6, food: 8.3, value: 8.6, transit: 7.4 },
    era: ["ancient", "medieval"], visa: "国内直达", budgetDaily: { low: 280, mid: 680 }, bestMonths: [5, 6, 9, 10],
    musicVibe: "反弹琵琶古乐与大漠孤烟风声",
    summary: "河西走廊尽头的绿洲奇迹，莫高窟千年彩塑壁画见证了四大文明的唯一交汇点。",
    historyNote: "汉武帝设河西四郡以来，敦煌便是中原通往西域的咽喉。藏经洞出土的数万卷写本直接催生了世界级显学“敦煌学”，是丝绸之路文化交融的巅峰丰碑。",
    tags: ["莫高窟", "鸣沙山月牙泉", "河西走廊", "丝路咽喉"], daysSuggested: 3,
    attractions: [
      { name: "敦煌莫高窟", lat: 40.0360, lng: 94.8020, score: 10.0, desc: "跨越北凉至元代千年的735座洞窟，人类艺术史的璀璨绝唱。" },
      { name: "鸣沙山月牙泉与玉门关", lat: 40.0880, lng: 94.6680, score: 9.5, desc: "沙丘环抱千年不涸的沙漠奇泉，傍晚看大漠落日与银河。" }
    ]
  },
  {
    id: "kashgar", name: "喀什", enName: "Kashgar", country: "中国", region: "east_asia",
    lat: 39.4677, lng: 75.9897, iata: "KHG", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 9.3, scores: { history: 9.5, nature: 9.7, food: 9.4, value: 9.1, transit: 7.6 },
    era: ["ancient", "medieval"], visa: "国内直达", budgetDaily: { low: 240, mid: 560 }, bestMonths: [5, 6, 9, 10],
    musicVibe: "十二木卡姆与热瓦普 · 百年老茶馆琴声",
    summary: "中国最西端的丝路活化石，帕米尔高原雪山与生土高台民居的西域传奇。",
    historyNote: "古代疏勒国所在地，丝绸之路南北两道在此汇合翻越葱岭通往中亚与印度。喀什古城保留着全球规模最大的生土建筑群，帕米尔白沙湖与慕士塔格峰近在咫尺。",
    tags: ["帕米尔门户", "生土古城", "丝路十字路口", "西域美食"], daysSuggested: 4,
    attractions: [
      { name: "喀什古城与百年老茶馆", lat: 39.4730, lng: 75.9880, score: 9.6, desc: "迷宫般的土黄巷道与浓郁西域生活气息。" },
      { name: "白沙湖与慕士塔格峰（帕米尔）", lat: 38.7160, lng: 75.0450, score: 9.8, desc: "沿喀喇昆仑公路直抵冰山之父脚下。" }
    ]
  },
  {
    id: "dali", name: "大理", enName: "Dali", country: "中国", region: "east_asia",
    lat: 25.6065, lng: 100.2676, iata: "DLU", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 8.9, scores: { history: 8.7, nature: 9.5, food: 8.6, value: 9.2, transit: 8.3 },
    era: ["medieval"], visa: "国内直达", budgetDaily: { low: 220, mid: 550 }, bestMonths: [3, 4, 5, 10, 11, 12],
    musicVibe: "中国独立民谣大本营 · 苍山洱海日落吉他",
    summary: "苍山雪、洱海月，南诏大理古国遗韵与当代理想主义者、数字游民的乌托邦。",
    historyNote: "唐宋时期曾为独立于中原之外的南诏国与大理国都城，茶马古道与西南丝路枢纽。四季如春的气候与低廉生活成本使其成为中国最自由的创意社区之一。",
    tags: ["风花雪月", "数字游民", "崇圣寺三塔", "环洱海骑行"], daysSuggested: 3,
    attractions: [
      { name: "洱海生态廊道与喜洲古镇", lat: 25.8500, lng: 100.1320, score: 9.4, desc: "白族三坊一照壁民居、麦浪与苍山倒影。" }
    ]
  },
  {
    id: "xiamen", name: "厦门", enName: "Xiamen", country: "中国", region: "east_asia",
    lat: 24.4798, lng: 118.0894, iata: "XMN", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 8.7, scores: { history: 8.4, nature: 8.9, food: 9.0, value: 8.6, transit: 9.2 },
    era: ["modern"], visa: "国内直达", budgetDaily: { low: 280, mid: 650 }, bestMonths: [3, 4, 5, 10, 11, 12],
    musicVibe: "鼓浪屿钢琴之岛 · 闽南语摇滚与海浪",
    summary: "闽南红砖古厝与南洋华侨洋楼交织的海上花园，环岛路微风与沙茶面香气。",
    historyNote: "明清海禁与郑成功收复台湾的前哨，近代五口通商后成为闽南华侨下南洋与汇回资本的窗口，鼓浪屿上的百年领事馆与钢琴博物馆见证了独特的中西海商史。",
    tags: ["鼓浪屿", "闽南红砖", "海滨骑行", "沙茶面"], daysSuggested: 3,
    attractions: [
      { name: "鼓浪屿历史国际社区", lat: 24.4470, lng: 118.0670, score: 9.1, desc: "禁止机动车的步行海岛，万国建筑与钢琴声交织。" }
    ]
  },
  {
    id: "harbin", name: "哈尔滨", enName: "Harbin", country: "中国", region: "east_asia",
    lat: 45.8038, lng: 126.5349, iata: "HRB", tz: "Asia/Shanghai", railZone: "cn_mainland",
    rating: 8.8, scores: { history: 8.7, nature: 9.0, food: 8.9, value: 9.1, transit: 8.9 },
    era: ["modern"], visa: "国内直达", budgetDaily: { low: 260, mid: 620 }, bestMonths: [12, 1, 2, 7, 8],
    musicVibe: "中国最早的交响乐团发源地 · 松花江冬日手风琴",
    summary: "中东铁路催生的“东方莫斯科”，新艺术运动建筑群与零下二十度的冰雪奇观。",
    historyNote: "1898年随中东铁路兴建而崛起，一度汇聚30余国侨民，留下极高密度的巴洛克、拜占庭与新艺术运动建筑，也见证了东北重工业与航天科工（哈工大）的硬核历史。",
    tags: ["冰雪大世界", "中央大街", "圣索菲亚教堂", "俄式风情"], daysSuggested: 3,
    attractions: [
      { name: "中央大街与圣索菲亚教堂", lat: 45.7720, lng: 126.6200, score: 9.3, desc: "百年面包石步行街与红砖洋葱头教堂的冬日雪景。" }
    ]
  },
  {
    id: "sapporo", name: "札幌（北海道）", enName: "Sapporo", country: "日本", region: "east_asia",
    lat: 43.0618, lng: 141.3545, iata: "CTS", tz: "Asia/Tokyo", railZone: "japan",
    rating: 9.0, scores: { history: 7.4, nature: 9.6, food: 9.5, value: 7.8, transit: 9.1 },
    era: ["modern"], visa: "需日本签证", budgetDaily: { low: 580, mid: 1300 }, bestMonths: [1, 2, 7, 8, 10],
    musicVibe: "《情书》雪国钢琴配乐 · 深夜拉面馆热气",
    summary: "北国棋盘格雪都，世界级粉雪、小樽运河与富良野夏日花海的门户。",
    historyNote: "明治维新时期引入欧美农学与城市规划理念拓荒建城，呈现出与本州传统古城截然不同的开阔棋盘街道、红砖开拓使厅与精酿啤酒文化。",
    tags: ["世界顶级粉雪", "小樽运河", "海鲜与味噌拉面", "夏日花海"], daysSuggested: 4,
    attractions: [
      { name: "小樽运河与天狗山（近郊）", lat: 43.1995, lng: 141.0017, score: 9.3, desc: "百年石造仓库运河与电影《情书》取景雪坡。" }
    ]
  },
  {
    id: "busan", name: "釜山", enName: "Busan", country: "韩国", region: "east_asia",
    lat: 35.1796, lng: 129.0756, iata: "PUS", tz: "Asia/Seoul", railZone: "korea",
    rating: 8.6, scores: { history: 7.6, nature: 9.0, food: 9.0, value: 8.5, transit: 9.2 },
    era: ["modern"], visa: "需韩国签证", budgetDaily: { low: 460, mid: 1000 }, bestMonths: [4, 5, 9, 10],
    musicVibe: "海云台海浪与釜山独立电影原声",
    summary: "朝鲜半岛南端的山海电影港城，彩色阶梯村落、胶囊海景小火车与生猛海鲜市场。",
    historyNote: "近代开港与战时临时首都的历史造就了依山而建的甘川文化村阶梯格局，如今以亚洲顶级国际电影节和松弛的海滨气质区别于紧绷的首尔。",
    tags: ["海滨胶囊列车", "电影节之城", "甘川文化村", "广安大桥"], daysSuggested: 3,
    attractions: [
      { name: "海云台蓝线公园与甘川文化村", lat: 35.1587, lng: 129.1604, score: 9.1, desc: "沿海悬崖彩色胶囊列车与韩国“圣托里尼”山城。" }
    ]
  },

  // ================= 东南亚与南亚扩展 =================
  {
    id: "hochiminh", name: "胡志明市", enName: "Ho Chi Minh City", country: "越南", region: "se_asia",
    lat: 10.8231, lng: 106.6297, iata: "SGN", tz: "Asia/Ho_Chi_Minh", railZone: "none",
    rating: 8.5, scores: { history: 8.6, nature: 7.0, food: 9.2, value: 9.4, transit: 7.4 },
    era: ["modern"], visa: "电子签（在线办理便捷）", budgetDaily: { low: 210, mid: 520 }, bestMonths: [12, 1, 2, 3, 4],
    musicVibe: "西贡复古迷幻摇滚 · 摩托车海与法式咖啡馆",
    summary: "昔日“东方巴黎”西贡，法式红教堂、冷战历史现场与东南亚最蓬勃的年轻商业活力。",
    historyNote: "湄公河三角洲门户，百年法殖建筑与越战统一宫、战争遗迹博物馆共同构成极具冲击力的现代地缘历史教科书。",
    tags: ["西贡旧梦", "法式建筑", "越南咖啡", "超高性价比"], daysSuggested: 3,
    attractions: [
      { name: "统一宫与中央邮局", lat: 10.7770, lng: 106.6953, score: 9.0, desc: "1975年历史定格的总统府与埃菲尔设计的钢构百年邮局。" }
    ]
  },
  {
    id: "penang", name: "槟城", enName: "Penang", country: "马来西亚", region: "se_asia",
    lat: 5.4141, lng: 100.3288, iata: "PEN", tz: "Asia/Kuala_Lumpur", railZone: "malay",
    rating: 8.9, scores: { history: 9.0, nature: 8.2, food: 9.7, value: 9.4, transit: 8.0 },
    era: ["renaissance", "modern"], visa: "中国护照免签（30天）", budgetDaily: { low: 220, mid: 520 }, bestMonths: [12, 1, 2, 3, 7, 8],
    musicVibe: "南洋粤语老歌与闽南歌谣 · 乔治市骑楼微风",
    summary: "南洋华人史与娘惹文化的活态博物馆，被誉为东南亚街头美食的终极圣殿。",
    historyNote: "1786年成为英国在东南亚首个自由港，大批闽粤先民渡海聚居于乔治市姓氏桥与骑楼街区，孙中山曾在此筹划黄花岗起义，保留着最纯正的旧时代岭南与南洋混血烟火。",
    tags: ["免签直达", "东南亚美食天花板", "乔治市世遗", "岭南华侨史"], daysSuggested: 3,
    attractions: [
      { name: "乔治市壁画街与姓周桥", lat: 5.4149, lng: 100.3413, score: 9.3, desc: "水上高脚木屋华人聚落与世界遗产南洋骑楼。" }
    ]
  },
  {
    id: "luangprabang", name: "琅勃拉邦", enName: "Luang Prabang", country: "老挝", region: "se_asia",
    lat: 19.8833, lng: 102.1347, iata: "LPQ", tz: "Asia/Vientiane", railZone: "cn_mainland",
    rating: 8.9, scores: { history: 8.9, nature: 9.2, food: 8.2, value: 9.3, transit: 8.1 },
    era: ["medieval"], visa: "落地签/电子签（中老铁路昆明直达！）", budgetDaily: { low: 200, mid: 480 }, bestMonths: [11, 12, 1, 2],
    musicVibe: "清晨化缘钟声与湄公河慢船水声",
    summary: "中老铁路直通的湄公河世遗古都，清晨僧侣布施、法式长棍与光西蓝绿瀑布。",
    historyNote: "14世纪澜沧王国古都，湄公河与南康河交汇半岛上密布30余座金顶寺庙与法殖低矮洋楼，整座古城入选世界文化遗产，节奏慢得像时间凝固。",
    tags: ["中老铁路直达", "清晨布施", "光西瀑布", "世遗慢城"], daysSuggested: 3,
    attractions: [
      { name: "香通寺与光西瀑布", lat: 19.8975, lng: 102.1426, score: 9.4, desc: "老挝古典寺庙建筑巅峰与蒂芙尼蓝钙华多层瀑布。" }
    ]
  },
  {
    id: "kathmandu", name: "加德满都", enName: "Kathmandu", country: "尼泊尔", region: "se_asia",
    lat: 27.7172, lng: 85.3240, iata: "KTM", tz: "Asia/Kathmandu", railZone: "none",
    rating: 9.0, scores: { history: 9.4, nature: 9.7, food: 8.0, value: 9.6, transit: 6.5 },
    era: ["medieval"], visa: "中国护照免签证费落地签", budgetDaily: { low: 160, mid: 420 }, bestMonths: [10, 11, 3, 4],
    musicVibe: "喜马拉雅颂钵与萨朗吉琴 · 博达哈大佛塔梵音",
    summary: "喜马拉雅山南麓的众神之谷，三座中世纪杜巴广场与全球顶级雪山徒步（EBC/ABC）大本营。",
    historyNote: "历史上连接吐蕃与印度的商道枢纽，纽瓦丽工匠将印度教与藏传佛教木雕砖构推向极致。走出喧嚣谷地即可直面8000米级雪山群峰。",
    tags: ["免签证费", "雪山徒步圣地", "杜巴广场", "极低消费"], daysSuggested: 4,
    attractions: [
      { name: "巴德岗杜巴广场与博达哈大佛塔", lat: 27.6722, lng: 85.4281, score: 9.5, desc: "中世纪砖雕古城与世界最大圆形佛塔的震撼气场。" }
    ]
  },
  {
    id: "delhi_agra", name: "新德里", enName: "New Delhi", country: "印度", region: "se_asia",
    lat: 28.6139, lng: 77.2090, iata: "DEL", tz: "Asia/Kolkata", railZone: "india",
    rating: 8.8, scores: { history: 9.7, nature: 7.4, food: 9.0, value: 9.4, transit: 8.2 },
    era: ["ancient", "medieval", "renaissance", "modern"], visa: "印度电子签", budgetDaily: { low: 200, mid: 560 }, bestMonths: [11, 12, 1, 2, 3],
    musicVibe: "拉维·香卡西塔琴 (Sitar) 与塔布拉手鼓",
    summary: "八座帝国古都层叠的南亚政治心脏，从德里苏丹国顾特卜高塔、莫卧儿红堡胡马雍陵到英属卢琴斯轴线。",
    historyNote: "三千年间八座古都在亚穆纳河西岸反复兴衰，胡马雍陵直接开创了波斯四分花园陵墓范式并启发了百年后的泰姬陵。",
    tags: ["八朝古都", "胡马雍陵", "顾特卜塔", "印度枢纽"], daysSuggested: 3,
    attractions: [
      { name: "胡马雍陵 (Humayun's Tomb)", lat: 28.5933, lng: 77.2507, score: 9.6, desc: "1570年红砂岩与白玉建成，印度首座波斯四分花园陵墓，泰姬陵的直接建筑原型！" },
      { name: "顾特卜塔与千年不锈铁柱 (Qutb Minar)", lat: 28.5245, lng: 77.1855, score: 9.5, desc: "72.5米世界最高砖石宣礼塔，旁立公元4世纪露天屹立1600年不生锈的6吨古印度高磷铁柱！" },
      { name: "德里红堡与贾玛清真寺", lat: 28.6562, lng: 77.2410, score: 9.3, desc: "沙贾汗迁都德里打造的莫卧儿红砂岩皇城与可容2.5万人的印度最大古清真寺。" },
      { name: "莲花寺与阿克萨达姆神庙", lat: 28.5535, lng: 77.2588, score: 9.1, desc: "27片纯白大理石花瓣巴哈伊建筑奇观与极尽繁复的现代石雕神庙。" }
    ]
  },
  {
    id: "jaipur", name: "斋浦尔", enName: "Jaipur", country: "印度", region: "se_asia",
    lat: 26.9124, lng: 75.7873, iata: "JAI", tz: "Asia/Kolkata", railZone: "india",
    rating: 8.8, scores: { history: 9.4, nature: 8.0, food: 8.6, value: 9.3, transit: 7.4 },
    era: ["renaissance"], visa: "印度电子签", budgetDaily: { low: 190, mid: 520 }, bestMonths: [11, 12, 1, 2],
    musicVibe: "拉贾斯坦沙漠民谣 · 粉红之城黄昏",
    summary: "拉贾斯坦“粉红之城”，坐拥世界最大石造巨型日晷天文台（简塔·曼塔）与琥珀堡。",
    historyNote: "1727年由酷爱天文学与数学的杰伊·辛格二世按古代吠陀网格精确规划建城，其简塔·曼塔天文台内的27米石造日晷计时精度高达2秒！",
    tags: ["粉红之城", "巨型石造天文台", "风之宫殿", "琥珀堡"], daysSuggested: 3,
    attractions: [
      { name: "简塔·曼塔天文台与风之宫殿", lat: 26.9247, lng: 75.8246, score: 9.5, desc: "18世纪大型砌筑天文观测仪器群，机械与天文迷必看。" }
    ]
  },
  {
    id: "colombo", name: "科伦坡 / 康提（斯里兰卡）", enName: "Colombo", country: "斯里兰卡", region: "se_asia",
    lat: 6.9271, lng: 79.8612, iata: "CMB", tz: "Asia/Colombo", railZone: "none",
    rating: 8.8, scores: { history: 8.8, nature: 9.5, food: 8.4, value: 9.3, transit: 7.3 },
    era: ["ancient", "medieval"], visa: "中国护照免签证费/电子签便捷", budgetDaily: { low: 220, mid: 560 }, bestMonths: [12, 1, 2, 3, 4],
    musicVibe: "印度洋海浪与高山茶园火车轰鸣",
    summary: "印度洋上的锡兰明珠，海上小火车、高山红茶、狮子岩空中宫殿与野生蓝鲸。",
    historyNote: "郑和下西洋多次驻跸的锡兰古国，历经葡萄牙、荷兰与英国殖民，留下加勒海防古堡与纵贯热带雨林茶山的百年窄轨铁路。",
    tags: ["高山茶园火车", "狮子岩", "加勒古堡", "性价比极高"], daysSuggested: 5,
    attractions: [
      { name: "锡吉里耶狮子岩", lat: 7.9570, lng: 80.7603, score: 9.6, desc: "拔地而起200米巨岩之巅的公元5世纪空中王宫与水利园林。" }
    ]
  },

  // ================= 欧洲深度扩展 =================
  {
    id: "madrid", name: "马德里", enName: "Madrid", country: "西班牙", region: "europe",
    lat: 40.4168, lng: -3.7038, iata: "MAD", tz: "Europe/Madrid", railZone: "europe_west",
    rating: 9.2, scores: { history: 9.3, nature: 7.6, food: 9.4, value: 8.2, transit: 9.5 },
    era: ["renaissance", "modern"], visa: "需申根签证", budgetDaily: { low: 680, mid: 1450 }, bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "弗拉门戈吉他与深夜广场人群欢笑",
    summary: "西班牙黄金时代帝国首都，普拉多与索菲亚王后美术馆构成世界级艺术金三角。",
    historyNote: "1561年腓力二世定都伊比利亚高原中心，汇聚了委拉斯开兹、戈雅与毕加索《格尔尼卡》真迹，也是欧洲夜生活最晚、活力最盛的首都。",
    tags: ["普拉多美术馆", "格尔尼卡", "火腿与Tapas", "伯纳乌"], daysSuggested: 3,
    attractions: [
      { name: "普拉多博物馆与索菲亚艺术中心", lat: 40.4138, lng: -3.6921, score: 9.8, desc: "《宫娥》《格尔尼卡》与博斯《人间乐园》真迹殿堂。" }
    ]
  },
  {
    id: "granada", name: "格拉纳达 / 塞维利亚", enName: "Granada", country: "西班牙", region: "europe",
    lat: 37.1773, lng: -3.5986, iata: "GRX", tz: "Europe/Madrid", railZone: "europe_west",
    rating: 9.4, scores: { history: 9.8, nature: 8.8, food: 9.2, value: 8.6, transit: 8.4 },
    era: ["medieval", "renaissance"], visa: "需申根签证", budgetDaily: { low: 560, mid: 1200 }, bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "塔雷加古典吉他名曲《阿尔罕布拉宫的回忆》",
    summary: "摩尔人在欧洲大陆留下的最后绝唱，阿尔罕布拉宫的水利与几何纹饰美到令人窒息。",
    historyNote: "1492年收复失地运动的终点，摩尔伊斯兰文明与西班牙天主教文明在此激烈碰撞又奇迹融合，雪山脚下的红堡宫殿藏着全部17种平面晶体对称群纹样！",
    tags: ["阿尔罕布拉宫", "几何对称奇迹", "弗拉门戈", "免费Tapas"], daysSuggested: 3,
    attractions: [
      { name: "阿尔罕布拉宫 (Alhambra)", lat: 37.1761, lng: -3.5881, score: 9.9, desc: "中世纪伊斯兰建筑与光影水利美学的巅峰之作。" }
    ]
  },
  {
    id: "milan", name: "米兰", enName: "Milan", country: "意大利", region: "europe",
    lat: 45.4642, lng: 9.1900, iata: "MIL", tz: "Europe/Rome", railZone: "europe_west",
    rating: 8.9, scores: { history: 8.9, nature: 7.4, food: 9.1, value: 7.2, transit: 9.5 },
    era: ["renaissance", "modern"], visa: "需申根签证", budgetDaily: { low: 780, mid: 1750 }, bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "斯卡拉歌剧院美声与意大利工业设计节奏",
    summary: "全球工业设计与时尚之都，藏着达·芬奇《最后的晚餐》与历时六百年完工的哥特大教堂。",
    historyNote: "意大利经济与工业设计引擎，斯福尔扎公爵曾长期资助达·芬奇在此研究机械装置与军事工程，达·芬奇国家科技博物馆珍藏大量按其手稿复原的机械模型。",
    tags: ["达芬奇科技馆", "最后的晚餐", "工业设计之都", "斯卡拉歌剧院"], daysSuggested: 2,
    attractions: [
      { name: "米兰大教堂与达芬奇科技博物馆", lat: 45.4641, lng: 9.1919, score: 9.5, desc: "135座哥特大理石尖塔与达·芬奇机械手稿实体化殿堂。" }
    ]
  },
  {
    id: "naples", name: "那不勒斯（庞贝）", enName: "Naples", country: "意大利", region: "europe",
    lat: 40.8518, lng: 14.2681, iata: "NAP", tz: "Europe/Rome", railZone: "europe_west",
    rating: 9.1, scores: { history: 9.6, nature: 9.4, food: 9.7, value: 8.6, transit: 8.3 },
    era: ["ancient", "renaissance"], visa: "需申根签证", budgetDaily: { low: 580, mid: 1250 }, bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "《我的太阳》那不勒斯民歌 · 维苏威火山海风",
    summary: "披萨诞生地、庞贝火山时间胶囊与阿马尔菲绝壁海岸的南意狂野灵魂。",
    historyNote: "公元79年维苏威火山爆发将整座罗马古城庞贝瞬间封存，使今人得以一窥两千年前罗马人的面包房、浴场、壁画与选举标语。",
    tags: ["庞贝古城", "阿马尔菲海岸", "正宗披萨发源地", "维苏威火山"], daysSuggested: 3,
    attractions: [
      { name: "庞贝考古公园", lat: 40.7462, lng: 14.4989, score: 9.8, desc: "被火山灰完整封存的古罗马城市时间胶囊。" }
    ]
  },
  {
    id: "berlin", name: "柏林", enName: "Berlin", country: "德国", region: "europe",
    lat: 52.5200, lng: 13.4050, iata: "BER", tz: "Europe/Berlin", railZone: "europe_west",
    rating: 9.3, scores: { history: 9.8, nature: 7.9, food: 8.5, value: 8.2, transit: 9.6 },
    era: ["modern"], visa: "需申根签证", budgetDaily: { low: 680, mid: 1480 }, bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "柏林爱乐乐团 × Berghain 工业 Techno 电子圣地",
    summary: "20世纪地缘政治与冷战史的震中，博物馆岛与全球最自由的先锋电音、当代艺术之都。",
    historyNote: "从普鲁士军事王国、魏玛共和国、二战废墟到柏林墙东西对峙与统一，柏林几乎把整部20世纪人类政治悲喜剧刻在了每一条街道与混凝土残垣上。",
    tags: ["冷战与20世纪史", "博物馆岛", "柏林爱乐", "先锋电音"], daysSuggested: 4,
    attractions: [
      { name: "博物馆岛与佩加蒙/新博物馆", lat: 52.5169, lng: 13.4019, score: 9.7, desc: "古巴比伦伊什塔尔城门与埃及娜芙蒂蒂王后半身像所在地。" },
      { name: "东边画廊与勃兰登堡门", lat: 52.5050, lng: 13.4397, score: 9.3, desc: "1.3公里柏林墙涂鸦遗迹，触摸冷战终结的历史温度。" }
    ]
  },
  {
    id: "copenhagen", name: "哥本哈根", enName: "Copenhagen", country: "丹麦", region: "europe",
    lat: 55.6761, lng: 12.5683, iata: "CPH", tz: "Europe/Copenhagen", railZone: "europe_west",
    rating: 9.1, scores: { history: 8.4, nature: 8.5, food: 9.2, value: 6.0, transit: 9.8 },
    era: ["renaissance", "modern"], visa: "需申根签证", budgetDaily: { low: 1050, mid: 2300 }, bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "北欧极简爵士与电子 · 运河单车风声",
    summary: "量子力学“哥本哈根学派”诞生地，北欧人本设计、单车高速公路与新北欧料理之都。",
    historyNote: "尼尔斯·玻尔研究所曾在此引发20世纪最伟大的物理学革命（玻尔与爱因斯坦论战）。极致的城市慢行系统与 Hygge 生活哲学使其屡居全球宜居榜首。",
    tags: ["量子力学圣地", "北欧设计", "新港运河", "单车之都"], daysSuggested: 3,
    attractions: [
      { name: "新港 (Nyhavn) 与路易斯安那现代美术馆", lat: 55.6798, lng: 12.5914, score: 9.3, desc: "安徒生旧居彩色运河与面朝海峡的世界最美现代美术馆。" }
    ]
  },
  {
    id: "stockholm", name: "斯德哥尔摩", enName: "Stockholm", country: "瑞典", region: "europe",
    lat: 59.3293, lng: 18.0686, iata: "STO", tz: "Europe/Stockholm", railZone: "europe_west",
    rating: 9.2, scores: { history: 8.9, nature: 9.1, food: 8.5, value: 6.2, transit: 9.6 },
    era: ["renaissance", "modern"], visa: "需申根签证", budgetDaily: { low: 980, mid: 2150 }, bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "ABBA、瑞典独立流行与地铁洞穴回响",
    summary: "建于14座岛屿之上的诺贝尔奖之都，完整打捞的17世纪瓦萨沉船与全球最长地下艺术画廊地铁。",
    historyNote: "1628年因重心设计失误首航沉没的瓦萨号战舰在333年后完整打捞出水，堪称造船流体力学与工程失误复盘的教科书；市政厅蓝厅每年举行诺贝尔奖晚宴。",
    tags: ["诺贝尔奖之都", "瓦萨沉船", "艺术地铁", "群岛之城"], daysSuggested: 3,
    attractions: [
      { name: "瓦萨沉船博物馆与斯德哥尔摩市政厅", lat: 59.3280, lng: 18.0914, score: 9.7, desc: "98%原木保存的17世纪巨型战舰，工程与历史双重震撼。" }
    ]
  },
  {
    id: "oslo", name: "奥斯陆 / 挪威峡湾", enName: "Oslo", country: "挪威", region: "europe",
    lat: 59.9139, lng: 10.7522, iata: "OSL", tz: "Europe/Oslo", railZone: "europe_west",
    rating: 9.0, scores: { history: 8.1, nature: 9.8, food: 8.0, value: 5.8, transit: 9.4 },
    era: ["medieval", "modern"], visa: "需申根签证", budgetDaily: { low: 1150, mid: 2500 }, bestMonths: [6, 7, 8, 9],
    musicVibe: "格里格《培尔·金特》与北欧黑金属/极简民谣",
    summary: "蒙克《呐喊》的故乡，通往冰川峡湾与大西洋公路的北欧纯净门户。",
    historyNote: "坐拥主权财富基金的北欧能源奇迹之国，奥斯陆歌剧院如冰山浮出水面可供市民漫步屋顶，西行即入松恩峡湾与布道石地质奇观。",
    tags: ["挪威峡湾门户", "蒙克呐喊", "冰山歌剧院", "极光路线"], daysSuggested: 4,
    attractions: [
      { name: "奥斯陆歌剧院与蒙克美术馆", lat: 59.9075, lng: 10.7531, score: 9.3, desc: "斜坡白色大理石屋顶直入峡湾，收藏多个版本《呐喊》。" }
    ]
  },
  {
    id: "dubrovnik", name: "杜布罗夫尼克", enName: "Dubrovnik", country: "克罗地亚", region: "europe",
    lat: 42.6507, lng: 18.0944, iata: "DBV", tz: "Europe/Zagreb", railZone: "none",
    rating: 9.2, scores: { history: 9.2, nature: 9.6, food: 8.6, value: 7.4, transit: 7.8 },
    era: ["medieval", "renaissance"], visa: "需申根签证", budgetDaily: { low: 720, mid: 1550 }, bestMonths: [5, 6, 9, 10],
    musicVibe: "亚得里亚海拍岸与《权力的游戏》史诗大提琴",
    summary: "亚得里亚海明珠，《权力的游戏》君临城实景，白石城墙与橙红屋顶直插蓝海。",
    historyNote: "中世纪曾为独立航海贸易共和国拉古萨，凭高超外交术在威尼斯与奥斯曼帝国夹缝中保持数百年独立，也是世界上最早废除奴隶贸易的政体之一。",
    tags: ["君临城实景", "亚得里亚海", "完整海防城墙", "绝美日落"], daysSuggested: 3,
    attractions: [
      { name: "杜布罗夫尼克古城墙与缆车山顶", lat: 42.6412, lng: 18.1077, score: 9.6, desc: "绕城2公里俯瞰翡翠海湾与红瓦屋顶。" }
    ]
  },
  {
    id: "santorini", name: "圣托里尼", enName: "Santorini", country: "希腊", region: "europe",
    lat: 36.3932, lng: 25.4615, iata: "JTR", tz: "Europe/Athens", railZone: "none",
    rating: 9.1, scores: { history: 8.6, nature: 9.8, food: 8.7, value: 6.6, transit: 7.4 },
    era: ["ancient"], visa: "需申根签证", budgetDaily: { low: 820, mid: 1950 }, bestMonths: [5, 6, 9, 10],
    musicVibe: "爱琴海落日轻电子与海风",
    summary: "三千六百年前超级火山喷发炸出的月牙形火山口断崖，柏拉图亚特兰蒂斯传说的现实原型。",
    historyNote: "公元前1600年锡拉火山大爆发引发海啸重创米诺斯文明，遗留的阿克罗蒂里遗址保存着欧洲最早的室内排水系统与精美壁画。",
    tags: ["蓝白悬崖", "火山口日落", "亚特兰蒂斯猜想", "爱琴海"], daysSuggested: 3,
    attractions: [
      { name: "伊亚 (Oia) 悬崖与费拉步道", lat: 36.4618, lng: 25.3753, score: 9.6, desc: "沿火山口边缘徒步10公里，收割世界最负盛名的爱琴海日落。" }
    ]
  },
  {
    id: "krakow", name: "克拉科夫", enName: "Krakow", country: "波兰", region: "europe",
    lat: 50.0647, lng: 19.9450, iata: "KRK", tz: "Europe/Warsaw", railZone: "europe_west",
    rating: 9.0, scores: { history: 9.6, nature: 7.8, food: 8.6, value: 9.0, transit: 9.0 },
    era: ["medieval", "modern"], visa: "需申根签证", budgetDaily: { low: 420, mid: 920 }, bestMonths: [5, 6, 9, 10],
    musicVibe: "肖邦夜曲与整点圣母教堂小号报时",
    summary: "波兰千年古都，哥白尼求学之地、地下百米盐矿教堂与沉重的二战历史反思现场。",
    historyNote: "1364年创立的雅盖隆大学培养了日心说提出者哥白尼；近郊维利奇卡地下盐矿开凿达七百年，奥斯威辛纪念馆则是现代人类不可忘却的历史警示碑。",
    tags: ["哥白尼母校", "地下盐矿教堂", "中欧超高性价比", "二战历史"], daysSuggested: 3,
    attractions: [
      { name: "维利奇卡盐矿与老城集市广场", lat: 49.9830, lng: 20.0558, score: 9.5, desc: "深入地下135米全盐雕圣金加教堂与欧洲最大中世纪广场。" }
    ]
  },
  {
    id: "moscow", name: "莫斯科", enName: "Moscow", country: "俄罗斯", region: "europe",
    lat: 55.7558, lng: 37.6173, iata: "MOW", tz: "Europe/Moscow", railZone: "russia",
    rating: 9.1, scores: { history: 9.6, nature: 7.6, food: 8.4, value: 8.5, transit: 9.6 },
    era: ["medieval", "modern"], visa: "俄罗斯电子签（在线便捷）", budgetDaily: { low: 480, mid: 1100 }, bestMonths: [5, 6, 7, 8, 9, 12],
    musicVibe: "拉赫玛尼诺夫钢琴协奏曲 · 莫斯科大剧院",
    summary: "克里姆林宫红墙、斯大林七姐妹巨构与全宇航天科技博物馆的宏大帝国美学。",
    historyNote: "从莫斯科大公国崛起统一罗斯，到苏联太空竞赛（加加林、暴风雪号航天飞机）的宏伟遗产，莫斯科地下宫殿般的地铁系统与航天博物馆极契合工科与历史爱好者。",
    tags: ["克里姆林宫", "全俄航天博物馆", "地下宫殿地铁", "俄罗斯电子签"], daysSuggested: 4,
    attractions: [
      { name: "红场与圣瓦西里大教堂", lat: 55.7525, lng: 37.6231, score: 9.8, desc: "彩色洋葱头穹顶与克里姆林宫建筑群。" },
      { name: "全俄展览中心与航天博物馆", lat: 55.8227, lng: 37.6397, score: 9.5, desc: "东方号飞船、和平号空间站核心舱实物近距离观摩！" }
    ]
  },
  {
    id: "dublin", name: "都柏林", enName: "Dublin", country: "爱尔兰", region: "europe",
    lat: 53.3498, lng: -6.2603, iata: "DUB", tz: "Europe/Dublin", railZone: "none",
    rating: 8.8, scores: { history: 9.0, nature: 8.7, food: 8.2, value: 6.9, transit: 8.6 },
    era: ["medieval", "modern"], visa: "需爱尔兰签证（部分英签可免签）", budgetDaily: { low: 820, mid: 1750 }, bestMonths: [5, 6, 7, 8, 9],
    musicVibe: "凯尔特小提琴民谣 · 圣殿酒吧黑啤合唱",
    summary: "乔伊斯、叶芝与王尔德的文学之城，圣三一学院长厅图书馆与莫赫悬崖门户。",
    historyNote: "凯尔特文化与英语现代主义文学的丰饶沃土，如今也因低企业税政策成为欧洲科技巨头总部聚集地。",
    tags: ["圣三一图书馆", "凯尔特民谣", "文学之都", "莫赫悬崖门户"], daysSuggested: 3,
    attractions: [
      { name: "圣三一学院老图书馆 (Long Room)", lat: 53.3438, lng: -6.2546, score: 9.6, desc: "65米拱顶橡木书廊与公元800年《凯尔经》手抄本。" }
    ]
  },

  // ================= 中东、中亚与非洲扩展 =================
  {
    id: "cappadocia", name: "卡帕多奇亚", enName: "Cappadocia", country: "土耳其", region: "mena",
    lat: 38.6431, lng: 34.8289, iata: "ASR", tz: "Europe/Istanbul", railZone: "none",
    rating: 9.4, scores: { history: 9.2, nature: 9.9, food: 8.6, value: 8.6, transit: 7.4 },
    era: ["ancient", "medieval"], visa: "电子签（在线秒出）", budgetDaily: { low: 420, mid: 1050 }, bestMonths: [4, 5, 6, 9, 10],
    musicVibe: "安纳托利亚高原晨风与百只热气球喷火声",
    summary: "火山凝灰岩风蚀成的月球地貌、地下八层隐秘石城与日出百只热气球齐飞奇观。",
    historyNote: "早期基督徒为躲避罗马与阿拉伯骑兵追击，在松软火山岩中开凿出深达85米、配通风井与巨石防盗门的代林库尤地下城，可同时容纳两万人生活数月。",
    tags: ["日出热气球", "月球地貌", "八层地下城", "洞穴酒店"], daysSuggested: 3,
    attractions: [
      { name: "格雷梅露天博物馆与代林库尤地下城", lat: 38.6406, lng: 34.8444, score: 9.7, desc: "岩壁湿壁画教堂与古代地下防御工程奇迹。" }
    ]
  },
  {
    id: "jerusalem", name: "耶路撒冷", enName: "Jerusalem", country: "以色列/巴勒斯坦", region: "mena",
    lat: 31.7683, lng: 35.2137, iata: "TLV", tz: "Asia/Jerusalem", railZone: "none",
    rating: 9.5, scores: { history: 10.0, nature: 7.8, food: 8.9, value: 6.5, transit: 8.0 },
    era: ["ancient", "medieval"], visa: "需签证（出行前务必核查实时安全局势）", budgetDaily: { low: 780, mid: 1750 }, bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "古老希伯来吟诵、教堂钟声与宣礼塔交响",
    summary: "一平方公里老城承载犹太教、基督教、伊斯兰教三教圣地，世界信仰与地缘政治的终极焦点。",
    historyNote: "三千年间历经四十余次围攻、摧毁与重建，哭墙、圣墓教堂与圆顶清真寺近在咫尺。注：出发前务必查阅外交部实时领事安全提醒。",
    tags: ["三教圣城", "世界史震中", "苦路与哭墙", "需关注安全局势"], daysSuggested: 3,
    attractions: [
      { name: "耶路撒冷老城与橄榄山", lat: 31.7767, lng: 35.2345, score: 9.9, desc: "人类文明信仰密度最高的1平方公里石砌古城。" }
    ]
  },
  {
    id: "luxor", name: "卢克索", enName: "Luxor", country: "埃及", region: "mena",
    lat: 25.6872, lng: 32.6396, iata: "LXR", tz: "Africa/Cairo", railZone: "none",
    rating: 9.4, scores: { history: 10.0, nature: 8.6, food: 8.0, value: 9.3, transit: 7.4 },
    era: ["ancient"], visa: "落地签（25美元）", budgetDaily: { low: 220, mid: 580 }, bestMonths: [10, 11, 12, 1, 2, 3],
    musicVibe: "尼罗河三角帆船水声 · 帝王谷热气球晨光",
    summary: "古埃及新王国首都底比斯，世界最大露天神庙群与图坦卡蒙帝王谷所在地。",
    historyNote: "尼罗河东岸为生者之城（卡尔纳克与卢克索神庙），西岸为太阳落下的亡者之城（帝王谷与哈特谢普苏特神庙），134根巨型石柱大厅震撼力不输金字塔。",
    tags: ["帝王谷", "卡尔纳克巨柱厅", "尼罗河热气球", "高性价比"], daysSuggested: 3,
    attractions: [
      { name: "卡尔纳克神庙与帝王谷", lat: 25.7188, lng: 32.6573, score: 9.9, desc: "历经两千年扩建的巨型石柱森林与色彩如新的法老地下墓室。" }
    ]
  },
  {
    id: "bukhara", name: "布哈拉 / 塔什干", enName: "Bukhara", country: "乌兹别克斯坦", region: "mena",
    lat: 39.7747, lng: 64.4286, iata: "BHK", tz: "Asia/Samarkand", railZone: "uzbek",
    rating: 9.1, scores: { history: 9.7, nature: 7.4, food: 8.7, value: 9.6, transit: 8.4 },
    era: ["ancient", "medieval"], visa: "中国护照免签", budgetDaily: { low: 180, mid: 450 }, bestMonths: [4, 5, 9, 10],
    musicVibe: "中亚丝路手鼓与古城茶肆细语",
    summary: "与撒马尔罕高铁仅1.5小时相连的2500年丝路驿站，阿维森纳故乡与成吉思汗唯一留存的宣礼塔。",
    historyNote: "中世纪伊斯兰世界学术中心，医学与哲学巨匠伊本·西那（阿维森纳）成长于此；卡扬宣礼塔高达47米，当年成吉思汗破城时仰望此塔下令不得摧毁。",
    tags: ["免签丝路", "中亚高铁直连", "阿维森纳故乡", "极低消费"], daysSuggested: 2,
    attractions: [
      { name: "波伊卡扬建筑群与雅克城堡", lat: 39.7757, lng: 64.4150, score: 9.6, desc: "八百年屹立不倒的卡扬宣礼塔与丝路穹顶集市。" }
    ]
  },
  {
    id: "almaty", name: "阿拉木图", enName: "Almaty", country: "哈萨克斯坦", region: "mena",
    lat: 43.2220, lng: 76.8512, iata: "ALA", tz: "Asia/Almaty", railZone: "none",
    rating: 8.8, scores: { history: 7.8, nature: 9.5, food: 8.5, value: 9.0, transit: 8.3 },
    era: ["modern"], visa: "中国护照永久互免签证（30天）", budgetDaily: { low: 280, mid: 650 }, bestMonths: [5, 6, 7, 8, 9, 10],
    musicVibe: "中亚独立摇滚与草原冬不拉 · 天山雪峰下咖啡馆",
    summary: "免签直飞的天山雪山之城，苏联美学建筑、世界苹果发源地与大阿拉木图高山湖泊。",
    historyNote: "背倚雄伟外伊犁阿拉套雪山，城市抬头即见雪峰；近郊恰伦大峡谷与科尔赛湖宛如瑞士与美国西部的平替混合体，消费仅西欧三分之一。",
    tags: ["永久免签", "抬头见雪山", "苏联美学", "中亚小瑞士"], daysSuggested: 4,
    attractions: [
      { name: "琼布拉克雪山与升天大教堂", lat: 43.1282, lng: 77.0810, score: 9.2, desc: "不用一根铁钉的全木结构彩绘教堂与缆车直达3200米雪峰。" }
    ]
  },
  {
    id: "doha", name: "多哈", enName: "Doha", country: "卡塔尔", region: "mena",
    lat: 25.2854, lng: 51.5310, iata: "DOH", tz: "Asia/Qatar", railZone: "none",
    rating: 8.7, scores: { history: 7.9, nature: 7.5, food: 8.6, value: 7.4, transit: 9.7 },
    era: ["modern"], visa: "中国护照免签（30天）", budgetDaily: { low: 620, mid: 1550 }, bestMonths: [11, 12, 1, 2, 3],
    musicVibe: "波斯湾微风与现代建筑光影交响",
    summary: "免签五星中转圣地，贝聿铭封山之作伊斯兰艺术博物馆与让·努维尔沙漠玫瑰博物馆。",
    historyNote: "卡塔尔用庞大天然气财富打造出中东最具文化品味的现代博物馆群，乘卡航中转欧非时顺路停留2天极划算。",
    tags: ["免签中转", "贝聿铭封山之作", "沙漠玫瑰博物馆", "五星航空枢纽"], daysSuggested: 2,
    attractions: [
      { name: "伊斯兰艺术博物馆 (MIA)", lat: 25.2952, lng: 51.5393, score: 9.6, desc: "贝聿铭91岁设计的几何光影圣殿，馆藏跨越1400年伊斯兰艺术。" }
    ]
  },
  {
    id: "capetown", name: "开普敦", enName: "Cape Town", country: "南非", region: "mena",
    lat: -33.9249, lng: 18.4241, iata: "CPT", tz: "Africa/Johannesburg", railZone: "none",
    rating: 9.4, scores: { history: 8.4, nature: 10.0, food: 9.1, value: 8.5, transit: 7.4 },
    era: ["renaissance", "modern"], visa: "需南非电子签", budgetDaily: { low: 450, mid: 1100 }, bestMonths: [11, 12, 1, 2, 3, 4],
    musicVibe: "南非开普爵士 (Cape Jazz) · 好望角两大洋怒涛",
    summary: "桌山云瀑、好望角两大洋交汇、沙滩野生企鹅与顶级葡萄酒庄园的非洲之冠。",
    historyNote: "1652年荷属东印度公司建补给站，成为大航海时代绕行非洲最南端的咽喉；罗本岛则见证了曼德拉与现代民主和解史。",
    tags: ["桌山云瀑", "好望角", "野生企鹅海滩", "顶级性价比酒庄"], daysSuggested: 5,
    attractions: [
      { name: "桌山与好望角自然保护区", lat: -33.9628, lng: 18.4098, score: 9.8, desc: "俯瞰大西洋与印度洋交汇的壮丽半岛悬崖。" }
    ]
  },
  {
    id: "nairobi", name: "内罗毕（马赛马拉）", enName: "Nairobi", country: "肯尼亚", region: "mena",
    lat: -1.2921, lng: 36.8219, iata: "NBO", tz: "Africa/Nairobi", railZone: "none",
    rating: 9.2, scores: { history: 7.8, nature: 10.0, food: 7.8, value: 7.6, transit: 7.0 },
    era: ["ancient", "modern"], visa: "肯尼亚 eTA 电子旅行授权（在线便捷）", budgetDaily: { low: 580, mid: 1600 }, bestMonths: [7, 8, 9, 10, 1, 2],
    musicVibe: "东非草原部落鼓点与狮子王史诗合唱",
    summary: "东非大裂谷与动物大迁徙（马赛马拉）的起点，地球上最原始野性的生命剧场。",
    historyNote: "东非大裂谷是人类起源的摇篮，每年7-9月百万角马与斑马横渡马拉河的壮观迁徙被誉为“地球上最伟大的自然演出”。",
    tags: ["动物大迁徙", "东非大裂谷", "乞力马扎罗远眺", "原始荒野"], daysSuggested: 5,
    attractions: [
      { name: "马赛马拉国家保护区（延伸）", lat: -1.4061, lng: 35.0168, score: 10.0, desc: "近距离直面非洲五霸与百万生灵大迁徙。" }
    ]
  },
  {
    id: "casablanca", name: "菲斯 / 舍夫沙万", enName: "Fez", country: "摩洛哥", region: "mena",
    lat: 34.0181, lng: -5.0078, iata: "FEZ", tz: "Africa/Casablanca", railZone: "morocco",
    rating: 9.0, scores: { history: 9.5, nature: 8.6, food: 8.6, value: 8.9, transit: 7.6 },
    era: ["medieval"], visa: "中国护照免签（90天）", budgetDaily: { low: 320, mid: 780 }, bestMonths: [3, 4, 5, 10, 11],
    musicVibe: "安达卢西亚阿拉伯古典乐 · 9000条古巷回声",
    summary: "免签北非，拥有世界最古老持续运作大学（卡鲁因大学）的九千条巷道中世纪活城。",
    historyNote: "公元859年由女性法蒂玛·菲赫里创立的卡鲁因大学曾培养出伊本·赫勒敦与迈蒙尼德，老城至今仍靠毛驴运输货物；北上即抵梦幻蓝色山城舍夫沙万。",
    tags: ["免签北非", "世界最古大学", "蓝色山城舍夫沙万", "千年皮革染坊"], daysSuggested: 3,
    attractions: [
      { name: "菲斯老城麦地那与卡鲁因大学", lat: 34.0649, lng: -4.9735, score: 9.5, desc: "全球最大无机动车中世纪迷宫与千年学术殿堂。" }
    ]
  },

  // ================= 美洲与大洋洲扩展 =================
  {
    id: "boston", name: "波士顿", enName: "Boston", country: "美国", region: "americas",
    lat: 42.3601, lng: -71.0589, iata: "BOS", tz: "America/New_York", railZone: "usa_ne",
    rating: 9.1, scores: { history: 9.2, nature: 8.2, food: 8.6, value: 6.2, transit: 9.0 },
    era: ["renaissance", "modern"], visa: "需美国签证", budgetDaily: { low: 1150, mid: 2500 }, bestMonths: [5, 6, 9, 10],
    musicVibe: "伯克利音乐学院爵士与波士顿交响乐团",
    summary: "MIT、哈佛与伯克利音乐学院云集的全球最高智识密度红砖学院之城。",
    historyNote: "美国独立战争导火索（波士顿倾茶事件）发生地，查尔斯河两岸的 MIT 机器人/工程实验室、哈佛书店与新英格兰秋日枫叶构成了独一无二的学术气场。",
    tags: ["MIT与哈佛", "伯克利音乐学院", "自由之路", "新英格兰红叶"], daysSuggested: 3,
    attractions: [
      { name: "MIT 校园与哈佛广场", lat: 42.3601, lng: -71.0942, score: 9.5, desc: "盖里设计的 Stata 中心、MIT 机器人博物馆与哈佛自然历史馆。" }
    ]
  },
  {
    id: "washingtondc", name: "华盛顿特区", enName: "Washington D.C.", country: "美国", region: "americas",
    lat: 38.9072, lng: -77.0369, iata: "WAS", tz: "America/New_York", railZone: "usa_ne",
    rating: 9.1, scores: { history: 9.3, nature: 8.3, food: 8.4, value: 6.8, transit: 9.1 },
    era: ["modern"], visa: "需美国签证", budgetDaily: { low: 1100, mid: 2300 }, bestMonths: [3, 4, 5, 9, 10],
    musicVibe: "国家广场管弦乐与特区独立朋克 (Fugazi)",
    summary: "南航工科生必朝圣的史密森尼航空航天博物馆所在地，全球最慷慨的免费顶级博物馆群！",
    historyNote: "由法国工程师朗方按启蒙几何轴线规划的新古典主义首都，国家广场两侧17座史密森尼博物馆全部免费，收藏莱特兄弟原机、阿波罗11号返回舱与黑鸟侦察机！",
    tags: ["航空航天博物馆", "全部免费顶级馆", "三权分立轴线", "樱花季"], daysSuggested: 3,
    attractions: [
      { name: "国家航空航天博物馆 (NASM & Udvar-Hazy)", lat: 38.8882, lng: -77.0199, score: 10.0, desc: "莱特飞行者号、阿波罗11号、SR-71黑鸟与发现号航天飞机真机！" }
    ]
  },
  {
    id: "chicago", name: "芝加哥", enName: "Chicago", country: "美国", region: "americas",
    lat: 41.8781, lng: -87.6298, iata: "CHI", tz: "America/Chicago", railZone: "none",
    rating: 9.0, scores: { history: 8.8, nature: 8.4, food: 9.1, value: 6.8, transit: 9.0 },
    era: ["modern"], visa: "需美国签证", budgetDaily: { low: 1050, mid: 2250 }, bestMonths: [5, 6, 7, 8, 9, 10],
    musicVibe: "芝加哥电声蓝调 (Chicago Blues) 与 House 舞曲发源地",
    summary: "现代钢结构摩天大楼诞生地，芝加哥经济学派、密歇根湖风与顶级建筑游船。",
    historyNote: "1871年大火后浴火重生，沙利文与密斯·凡·德·罗在此发明钢框架摩天楼体系；芝加哥大学孕育了费米第一座核反应堆与芝加哥经济学派。",
    tags: ["摩天楼建筑学圣地", "蓝调与House发源地", "芝加哥艺术学院", "云门"], daysSuggested: 3,
    attractions: [
      { name: "芝加哥河建筑游船与艺术学院", lat: 41.8796, lng: -87.6237, score: 9.6, desc: "一部流动的现代钢结构建筑史，馆藏《大碗岛的星期天下午》与《夜鹰》。" }
    ]
  },
  {
    id: "losangeles", name: "洛杉矶", enName: "Los Angeles", country: "美国", region: "americas",
    lat: 34.0522, lng: -118.2437, iata: "LAX", tz: "America/Los_Angeles", railZone: "none",
    rating: 8.8, scores: { history: 7.8, nature: 8.9, food: 9.2, value: 6.0, transit: 6.8 },
    era: ["modern"], visa: "需美国签证", budgetDaily: { low: 1200, mid: 2600 }, bestMonths: [4, 5, 6, 9, 10, 11],
    musicVibe: "加州阳光摇滚、西海岸 Hip-Hop 与《爱乐之城》爵士",
    summary: "好莱坞梦工厂、NASA JPL 喷气推进实验室、盖蒂艺术中心与太平洋日落海滩。",
    historyNote: "以汽车高速公路网摊开摊大的20世纪消费文化首都，也是美国航空航天工业与全球电影叙事机器的核心引擎。",
    tags: ["好莱坞与爱乐之城", "格里菲斯天文台", "盖蒂中心", "加州日落"], daysSuggested: 4,
    attractions: [
      { name: "格里菲斯天文台与盖蒂中心", lat: 34.1184, lng: -118.3004, score: 9.5, desc: "俯瞰天使之城万家灯火与山顶免费世界级艺术圣殿。" }
    ]
  },
  {
    id: "seattle", name: "西雅图", enName: "Seattle", country: "美国", region: "americas",
    lat: 47.6062, lng: -122.3321, iata: "SEA", tz: "America/Los_Angeles", railZone: "none",
    rating: 8.9, scores: { history: 7.6, nature: 9.5, food: 8.8, value: 6.4, transit: 8.2 },
    era: ["modern"], visa: "需美国签证", budgetDaily: { low: 1100, mid: 2350 }, bestMonths: [6, 7, 8, 9],
    musicVibe: "Nirvana 垃圾摇滚 (Grunge) · 细雨与星巴克烘焙香",
    summary: "波音航空总装厂、微软与亚马逊总部、雷尼尔雪山与垃圾摇滚发源地。",
    historyNote: "从伐木与淘金补给港蜕变为航空（波音747/787总装）与云计算双霸主，波音艾弗雷特工厂与飞行博物馆堪称航空工程迷的梦幻乐园。",
    tags: ["波音总装厂", "飞行博物馆", "雷尼尔雪山", "Grunge摇滚"], daysSuggested: 3,
    attractions: [
      { name: "波音飞行博物馆 (Museum of Flight)", lat: 47.5180, lng: -122.2966, score: 9.7, desc: "西海岸最大航空航天馆，含协和客机、空军一号与波音初创红谷仓。" }
    ]
  },
  {
    id: "montreal", name: "蒙特利尔 / 魁北克城", enName: "Montreal", country: "加拿大", region: "americas",
    lat: 45.5017, lng: -73.5673, iata: "YMQ", tz: "America/Toronto", railZone: "none",
    rating: 9.0, scores: { history: 8.8, nature: 8.8, food: 9.1, value: 7.4, transit: 9.0 },
    era: ["renaissance", "modern"], visa: "需加拿大签证", budgetDaily: { low: 780, mid: 1650 }, bestMonths: [6, 7, 8, 9, 10],
    musicVibe: "莱昂纳德·科恩、Arcade Fire 与全球最大爵士音乐节",
    summary: "北美小巴黎，深度学习先驱 MILA 实验室、法语石砌古城与秋日枫叶大道。",
    historyNote: "法兰西在新大陆留下的浪漫火种，既保留着魁北克北美唯一古城墙，又汇聚了世界顶级 AI 研究中心与先锋独立音乐场景。",
    tags: ["北美法语区", "枫叶大道", "世界最大爵士节", "AI重镇"], daysSuggested: 4,
    attractions: [
      { name: "蒙特利尔老港与皇家山", lat: 45.5075, lng: -73.5544, score: 9.2, desc: "法式石板街、圣母大教堂光影秀与秋日金色枫叶。" }
    ]
  },
  {
    id: "havana", name: "哈瓦那", enName: "Havana", country: "古巴", region: "americas",
    lat: 23.1136, lng: -82.3666, iata: "HAV", tz: "America/Havana", railZone: "none",
    rating: 8.9, scores: { history: 9.3, nature: 8.6, food: 7.9, value: 8.8, transit: 6.5 },
    era: ["renaissance", "modern"], visa: "中国护照免签（持普通护照免签入境）", budgetDaily: { low: 320, mid: 780 }, bestMonths: [11, 12, 1, 2, 3, 4],
    musicVibe: "《乐满哈瓦那》古巴颂乐与萨尔萨铜管",
    summary: "时间停摆在1959年的加勒比复古画卷，满街老爷车、海明威酒馆与西班牙殖民广场。",
    historyNote: "西班牙白银舰队大西洋集结港，冷战导弹危机与半个多世纪禁运意外将整座城市的50年代建筑与美式老爷车完整冻存至今。",
    tags: ["免签加勒比", "50年代老爷车", "海明威旧居", "复古音乐"], daysSuggested: 4,
    attractions: [
      { name: "哈瓦那老城与海滨大道 (Malecón)", lat: 23.1367, lng: -82.3589, score: 9.4, desc: "黄昏海浪拍打防波堤，彩色老爷车与萨尔萨乐声穿行。" }
    ]
  },
  {
    id: "santiago", name: "圣地亚哥（智利）", enName: "Santiago", country: "智利", region: "americas",
    lat: -33.4489, lng: -70.6693, iata: "SCL", tz: "America/Santiago", railZone: "none",
    rating: 9.0, scores: { history: 8.1, nature: 9.9, food: 8.8, value: 7.8, transit: 8.7 },
    era: ["modern"], visa: "持有效美签/加签免签入境", budgetDaily: { low: 520, mid: 1200 }, bestMonths: [10, 11, 12, 2, 3, 4],
    musicVibe: "拉美新歌运动与阿塔卡马沙漠银河静谧",
    summary: "安第斯雪墙脚下的南美最稳健之都，北通全球最干星空沙漠阿塔卡马、南抵百内雪峰与复活节岛。",
    historyNote: "地理跨度横跨38个纬度的狭长国度，北部的阿塔卡马高原坐落着 ALMA 射电望远镜阵等全球顶级天文台，是天文与极致地质爱好者的终极梦乡。",
    tags: ["阿塔卡马观星门户", "百内国家公园", "复活节岛跳板", "智利红酒"], daysSuggested: 4,
    attractions: [
      { name: "圣克里斯托瓦尔山与阿塔卡马延伸", lat: -33.4254, lng: -70.6334, score: 9.4, desc: "雪山背景下的南美都会与通往地球最纯净暗夜星空的门户。" }
    ]
  },
  {
    id: "melbourne", name: "墨尔本", enName: "Melbourne", country: "澳大利亚", region: "oceania",
    lat: -37.8136, lng: 144.9631, iata: "MEL", tz: "Australia/Melbourne", railZone: "none",
    rating: 9.1, scores: { history: 8.1, nature: 9.4, food: 9.3, value: 6.8, transit: 9.2 },
    era: ["modern"], visa: "需澳大利亚电子签证", budgetDaily: { low: 880, mid: 1950 }, bestMonths: [10, 11, 12, 2, 3, 4],
    musicVibe: "全球人均 Livehouse 密度最高城市 · 涂鸦巷咖啡香",
    summary: "南半球咖啡与文艺天花板，大洋路十二门徒绝壁与维多利亚复古电车之城。",
    historyNote: "19世纪淘金热使其一度成为大英帝国最富有的城市之一，保留着华丽的维多利亚拱廊与全球最大有轨电车网络。",
    tags: ["大洋路十二门徒", "世界咖啡之都", "文艺涂鸦巷", "免费城中电车"], daysSuggested: 4,
    attractions: [
      { name: "维多利亚州立图书馆与大洋路", lat: -37.8098, lng: 144.9652, score: 9.5, desc: "八角形穹顶阅览室与南大洋惊涛拍岸的十二门徒海蚀柱。" }
    ]
  },
  {
    id: "auckland", name: "奥克兰", enName: "Auckland", country: "新西兰", region: "oceania",
    lat: -36.8485, lng: 174.7633, iata: "AKL", tz: "Pacific/Auckland", railZone: "none",
    rating: 8.8, scores: { history: 7.4, nature: 9.4, food: 8.6, value: 6.8, transit: 8.0 },
    era: ["modern"], visa: "需新西兰电子签证", budgetDaily: { low: 860, mid: 1900 }, bestMonths: [11, 12, 1, 2, 3, 4],
    musicVibe: "波利尼西亚海岛鼓点与南太平洋帆船风声",
    summary: "建于50余座休眠火山丘之上的“千帆之都”，通往霍比屯与罗托鲁瓦地热奇观的门户。",
    historyNote: "毛利人与欧洲殖民者在双海港地峡交汇，城市内即可徒步登顶伊甸山火山口，南下即达《指环王》霍比屯与怀托摩萤火虫洞。",
    tags: ["千帆之都", "火山口公园", "霍比屯门户", "萤火虫洞"], daysSuggested: 3,
    attractions: [
      { name: "伊甸山火山口与激流岛", lat: -36.8770, lng: 174.7645, score: 9.2, desc: "市区内完美的草坪死火山碗口，360度俯瞰双海港。" }
    ]
  },
  {
    id: "fiji", name: "楠迪（斐济群岛）", enName: "Nadi", country: "斐济", region: "oceania",
    lat: -17.7765, lng: 177.4356, iata: "NAN", tz: "Pacific/Fiji", railZone: "none",
    rating: 8.9, scores: { history: 7.0, nature: 9.9, food: 8.1, value: 7.6, transit: 7.2 },
    era: ["modern"], visa: "中国护照免签（30天）", budgetDaily: { low: 620, mid: 1650 }, bestMonths: [5, 6, 7, 8, 9, 10],
    musicVibe: "斐济尤克里里合唱 Bula · 国际日期变更线海浪",
    summary: "免签直达的南太平洋珊瑚礁天堂，穿越180度经线看全球第一缕阳光。",
    historyNote: "180度国际日期变更线穿过塔韦乌尼岛，你可以一脚踩在“今天”、一脚踩在“昨天”，同时体验世界顶级的软珊瑚潜水生态。",
    tags: ["免签海岛", "国际日期变更线", "软珊瑚潜水", "南太平洋"], daysSuggested: 5,
    attractions: [
      { name: "马马努卡外岛珊瑚礁", lat: -17.6700, lng: 177.0800, score: 9.7, desc: "玻璃海与世界级浮潜珊瑚花园。" }
    ]
  }
];

// 旅行知识库 · Tier A+ 城市酒店选址、原子化口碑旅宿与地道美食攻略（Batch 5 · 59城）
// 原则：全部为真实可核验的独立酒店与食肆/市集（零合并名称），附真实地理坐标与地名检索词

export const STAY_FOOD_A_B5 = {
  rila: {
    stay: {
      districts: [
        { name: "里拉修道院河谷区", tag: "首推 · 晨雾朝圣", why: "距修道院 500 米至 5 公里沿溪分布，清晨旅游团未至前可独享静谧雪山修道院。" },
        { name: "里拉镇 (Rila Town)", tag: "高性价比落脚", why: "距修道院约 20 分钟车程，民居改建家庭旅馆实惠安静，方便次日串联七湖徒步。" }
      ],
      avoid: "修道院山谷内银行和大型超市极少且多数家庭旅馆偏爱现金，进山前务必在索非亚或杜普尼察备足保加利亚列弗。",
      priceTiers: { budget: "¥180–340/晚", mid: "¥420–780/晚", luxury: "¥950–1,600/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Rila Monastery Pilgrim Rooms", query: "Rila Monastery, Rila, Bulgaria", area: "修道院院内", priceCny: 220, priceHint: "约¥180–280", note: "修道院官方朝圣者简朴客房，清晨钟声中醒来体验独一无二", lat: 42.1334, lng: 23.3402 },
        { tier: "舒适/连锁", name: "Family Hotel Centaur", query: "Family Hotel Centaur, Rila, Bulgaria", area: "里拉镇中心", priceCny: 360, priceHint: "约¥300–450", note: "两百年复兴风格老宅改建，阳台直望里拉山谷与红瓦屋顶", lat: 42.1292, lng: 23.1288 },
        { tier: "口碑精品", name: "Family Hotel Gorski Kut", query: "Family Hotel Gorski Kut, Rila, Bulgaria", area: "里拉河谷林间", priceCny: 480, priceHint: "约¥400–580", note: "距修道院 7 分钟车程的溪畔家庭旅馆，木质露台临水静谧", lat: 42.1275, lng: 23.2896 },
        { tier: "传奇奢华", name: "Rilets Resort & Spa", query: "Rilets Resort & Spa, Rila, Bulgaria", area: "修道院东侧 600 米", priceCny: 1080, priceHint: "约¥900–1,450", note: "山谷内最高规格水疗度假村，含室内恒温泳池与桑拿", lat: 42.1361, lng: 23.3474 }
      ]
    },
    food: {
      budgetText: "修道院炸面饼简餐 ¥30–55 · 河谷烤鳟鱼正餐 ¥80–160",
      dishes: [
        { name: "现炸里拉面饼 (Mekitsi)", price: "BGN 2–4", note: "修道院北门外窗口现炸，撒糖霜或配当地山野蜂蜜与酸奶" },
        { name: "炭烤里拉溪鳟鱼 (Pusturva)", price: "BGN 16–24", note: "山涧冰水养殖虹鳟鱼，炭火直烤配柠檬与蒜香土豆" },
        { name: "保加利亚瓦罐炖肉 (Kavarma)", price: "BGN 15–22", note: "陶罐慢炖猪肉或鸡肉配洋葱、青椒与蘑菇，寒凉山区最暖胃" }
      ],
      spots: [
        { name: "Rila Monastery Bakery", query: "Rila Monastery Bakery, Rila, Bulgaria", type: "修道院百年手作窗口", price: "人均BGN 4–8", priceCny: 25, note: "北门外必排传奇小窗，现炸 Mekitsi 与传统大圆面包香气四溢", lat: 42.1338, lng: 23.3414 },
        { name: "Restaurant Gorski Kut", query: "Family Hotel Gorski Kut, Rila, Bulgaria", type: "溪畔传统保加利亚餐馆", price: "人均BGN 25–40", priceCny: 130, note: "悬于里拉河上的木质露台，烤山鳟鱼与自制酸奶极佳", lat: 42.1275, lng: 23.2896 },
        { name: "Rilets Resort Restaurant", query: "Rilets Resort & Spa, Rila, Bulgaria", type: "山谷景观主餐厅", price: "人均BGN 35–55", priceCny: 180, note: "菜品稳定卫生，瓦罐炖肉、野菌汤与保加利亚红酒俱全", lat: 42.1361, lng: 23.3474 },
        { name: "Mehana Centaur", query: "Family Hotel Centaur, Rila, Bulgaria", type: "里拉镇石砌炉火酒馆", price: "人均BGN 20–35", priceCny: 110, note: "里拉镇老宅壁炉餐馆，地道 Shopska 沙拉与炭烤肉丸", lat: 42.1292, lng: 23.1288 }
      ],
      tip: "修道院周边餐饮选择不多，下午四点后许多小摊收摊，建议中午前先买现炸 Mekitsi，晚餐安排在河谷酒店餐厅。"
    }
  },
  delos: {
    stay: {
      districts: [
        { name: "米科诺斯老港与乔拉 (Mykonos Chora)", tag: "首推 · 登岛码头", why: "提洛岛为无人考古保护岛禁止过夜，住老港步行 5 分钟即达早班赴提洛岛渡轮码头。" },
        { name: "奥尔诺斯海湾 (Ornos Bay)", tag: "安静海滩基地", why: "距米科诺斯镇车程 10 分钟，既有直达提洛岛的早班游船又有静谧沙滩与亲民房价。" }
      ],
      avoid: "提洛岛全岛严禁留宿且无旅馆，切勿误订下午才出发的船票（遗址通常 15:00 左右闭园，务必搭 09:00 或 10:00 早船）。",
      priceTiers: { budget: "¥750–1,350/晚", mid: "¥1,800–3,200/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Mycocoon Hostel Mykonos", query: "Mycocoon Hostel, Mykonos, Greece", area: "米科诺斯镇北口", priceCny: 680, priceHint: "约¥520–900", note: "极简白色工业风高分设计青旅，步行 6 分钟到旧港提洛岛码头", lat: 37.4486, lng: 25.3282 },
        { tier: "舒适/连锁", name: "Poseidon Hotel Suites", query: "Poseidon Hotel Suites, Mykonos, Greece", area: "乔拉风车旁", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "紧邻小威尼斯与风车群，海景泳池直望提洛岛方向日落", lat: 37.4414, lng: 25.3266 },
        { tier: "口碑精品", name: "Semeli Hotel Mykonos", query: "Semeli Hotel, Mykonos, Greece", area: "乔拉中心", priceCny: 2950, priceHint: "约¥2,400–3,800", note: "基克拉泽斯美学精品馆，步行可达旧港渡轮却闹中取静", lat: 37.4437, lng: 25.3303 },
        { tier: "传奇奢华", name: "Belvedere Hotel Mykonos", query: "Belvedere Hotel, Mykonos, Greece", area: "乔拉山坡", priceCny: 5800, priceHint: "约¥4,800–8,200", note: "立鼎世成员传奇酒店，俯瞰爱琴海与松久信幸海景餐厅", lat: 37.4432, lng: 25.3292 }
      ]
    },
    food: {
      budgetText: "提洛岛简餐/烤肉卷 ¥65–120 · 米科诺斯海鲜小馆 ¥240–480",
      dishes: [
        { name: "米科诺斯辣味奶酪 (Kopanisti)", price: "€7–11", note: "基克拉泽斯群岛独有发酵胡椒羊奶酪，抹现烤脆面包极香" },
        { name: "炭烤爱琴海章鱼 (Htapodi)", price: "€16–24", note: "海风晾干后炭火微烤，浇特级橄榄油与牛至叶" },
        { name: "海鲜番茄烩小洋葱 (Louza & Kritharoto)", price: "€18–28", note: "风干香草里脊肉片配海鲜米粒面，地道岛屿风味" }
      ],
      spots: [
        { name: "Delos Archaeological Museum Cafe", query: "Archaeological Museum of Delos, Delos, Greece", type: "提洛遗址唯一补给咖啡站", price: "人均€8–15", priceCny: 90, note: "提洛岛内唯一冷饮与三明治补给点，暴晒徒步后救命据点", lat: 37.4008, lng: 25.2683 },
        { name: "Kiki's Tavern", query: "Kiki's Tavern, Agios Sostis, Mykonos, Greece", type: "无电炭烤传奇海滩小馆", price: "人均€30–45", priceCny: 290, note: "不接受预约、无电力全靠炭火，烤猪排与章鱼冠绝全岛", lat: 37.4822, lng: 25.3578 },
        { name: "Nikos Taverna", query: "Nikos Taverna, Mykonos, Greece", type: "旧港老字号家庭餐馆", price: "人均€24–38", priceCny: 240, note: "从提洛岛返航下船步行即达，1976 年开业的地道希腊海鲜与穆萨卡", lat: 37.4461, lng: 25.3274 },
        { name: "Sakis Grill House", query: "Sakis Grill House, Mykonos, Greece", type: "乔拉平价烤肉卷名店", price: "人均€7–12", priceCny: 75, note: "天价米科诺斯的平价良心，现烤猪肉鸡肉 Pita Gyros 排队王", lat: 37.4453, lng: 25.3278 }
      ],
      tip: "提洛岛几乎没有树荫且仅博物馆旁有一处咖啡亭，登船前务必自带 1.5L 以上饮用水、防晒帽与少量干粮。"
    }
  },
  azores: {
    stay: {
      districts: [
        { name: "蓬塔德尔加达旧城海滨 (Ponta Delgada)", tag: "首推 · 全岛枢纽", why: "圣米格尔岛首府，出海观鲸码头、餐馆和租车行集中，开车 45 分钟可达双色湖。" },
        { name: "富尔纳斯火山温泉谷 (Furnas)", tag: "温泉疗愈首选", why: "地热蒸汽缭绕的植物园山谷，住 1–2 晚可在夜晚独享铁质火山温泉池。" }
      ],
      avoid: "亚速尔公共交通班次稀疏且景点分散在火山口与海岸，非自驾务必住蓬塔德尔加达中心方便参加一日团。",
      priceTiers: { budget: "¥380–650/晚", mid: "¥950–1,650/晚", luxury: "¥2,200–3,800/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Out of the Blue Azores", query: "Out of the Blue, Ponta Delgada, Portugal", area: "蓬塔德尔加达市中心", priceCny: 420, priceHint: "约¥320–560", note: "网红花园设计青旅与独立套房，带庭院泳池与丰盛早午餐", lat: 37.7429, lng: -25.6634 },
        { tier: "舒适/连锁", name: "Hotel Marina Atlântico", query: "Hotel Marina Atlantico, Ponta Delgada, Portugal", area: "旧城游艇码头", priceCny: 980, priceHint: "约¥820–1,250", note: "面朝大西洋港口的经典四星，观鲸集合点步行两分钟即达", lat: 37.7418, lng: -25.6626 },
        { tier: "口碑精品", name: "Octant Ponta Delgada", query: "Octant Ponta Delgada, Ponta Delgada, Portugal", area: "海滨大道", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "全海景阳台设计精品酒店，屋顶无边泳池直面大西洋日落", lat: 37.7421, lng: -25.6579 },
        { tier: "传奇奢华", name: "Terra Nostra Garden Hotel", query: "Terra Nostra Garden Hotel, Furnas, Portugal", area: "富尔纳斯植物园内", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "装饰艺术风格百年名宿，住客享 24 小时专属进入百年火山温泉池特权", lat: 37.7726, lng: -25.3145 }
      ]
    },
    food: {
      budgetText: "海鲜小酒馆 ¥110–180 · 火山地热炖菜正餐 ¥180–300",
      dishes: [
        { name: "富尔纳斯地热火山炖菜 (Cozido das Furnas)", price: "€18–24", note: "多种肉类与根茎装锅埋入火山喷气孔慢焖 6 小时，风味绝无仅有" },
        { name: "蒜香黄油烤笠贝 (Lapas Grelhadas)", price: "€11–15", note: "大西洋礁石现采贝类铁板滋烤，挤青柠汁鲜掉眉毛" },
        { name: "亚速尔火山菠萝配黑血肠 (Morcela com Ananás)", price: "€8–12", note: "温室两年熟成的极甜本地小菠萝，解腻提香" }
      ],
      spots: [
        { name: "A Tasca", query: "A Tasca, Ponta Delgada, Portugal", type: "首府头号人气小酒馆", price: "人均€22–35", priceCny: 215, note: "烤笠贝、甜洋葱章鱼与本地金枪鱼排封神，务必提前数日预约", lat: 37.7405, lng: -25.6678 },
        { name: "Tony's Restaurant", query: "Tony's Restaurant, Furnas, Portugal", type: "火山炖菜老字号", price: "人均€20–30", priceCny: 195, note: "1984 年开业的地热 Cozido 代表名店，须提前一天电话预留炖锅", lat: 37.7736, lng: -25.3133 },
        { name: "Associação Agrícola de São Miguel", query: "Restaurante da Associacao Agricola, Rabo de Peixe, Portugal", type: "畜牧协会顶级牛排馆", price: "人均€24–36", priceCny: 230, note: "亚速尔草饲牛肉天花板，半熟大蒜黄油铁板牛排当地人疯狂推崇", lat: 37.8012, lng: -25.5818 },
        { name: "Mercado da Graça", query: "Mercado da Graca, Ponta Delgada, Portugal", type: "百年传统农贸市集", price: "人均€8–16", priceCny: 90, note: "一站买齐圣若热陈年奶酪、本地菠萝、百香果与现烤甜面包", lat: 37.7423, lng: -25.6656 }
      ],
      tip: "吃 Cozido das Furnas 必须提前一天预约订锅，且上午 11:30 可先去富尔纳斯湖畔火山口现场观看厨师将大锅从地热坑中吊起。"
    }
  },
  ninhbinh: {
    stay: {
      districts: [
        { name: "三谷碧洞稻田片区 (Tam Coc)", tag: "首推 · 喀斯特画卷", why: "推窗即喀斯特孤峰与水田，骑单车直达游船码头与卧龙山，餐馆酒吧最丰富。" },
        { name: "长安生态区 (Trang An)", tag: "极静野奢度假", why: "世界双遗产核心外围，几乎无商业喧嚣，适合沉浸式山谷独栋别墅度假。" }
      ],
      avoid: "宁平市区（Ninh Binh City）街道平庸且离三谷、长安风景核心均有 7–10 公里，除非仅赶早班火车否则别住市区。",
      priceTiers: { budget: "¥110–240/晚", mid: "¥380–750/晚", luxury: "¥1,100–2,400/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Banana Tree Hostel", query: "Banana Tree Hostel, Tam Coc, Ninh Binh, Vietnam", area: "三谷游船码头旁", priceCny: 130, priceHint: "约¥90–220", note: "带泳池与湖景露台的口碑青旅，免费借单车且社交氛围极好", lat: 20.2165, lng: 105.9369 },
        { tier: "舒适/连锁", name: "Tam Coc Rice Fields Resort", query: "Tam Coc Rice Fields Resort, Ninh Binh, Vietnam", area: "三谷稻田深处", priceCny: 420, priceHint: "约¥320–560", note: "竹木平房环抱山脚稻田，性价比极高的自然田园度假村", lat: 20.2192, lng: 105.9188 },
        { tier: "口碑精品", name: "Emeralda Resort Tam Coc", query: "Emeralda Resort Tam Coc, Ninh Binh, Vietnam", area: "三谷湖滨", priceCny: 880, priceHint: "约¥720–1,150", note: "越北传统宫廷府邸美学，步行即达三谷码头且自带水疗泳池", lat: 20.2156, lng: 105.9378 },
        { tier: "传奇奢华", name: "Tam Coc Garden Resort", query: "Tam Coc Garden Resort, Ninh Binh, Vietnam", area: "海宁村山谷", priceCny: 1750, priceHint: "约¥1,450–2,350", note: "陆龙湾公认顶奢生态精品村，石屋泳池隐匿于喀斯特群峰与稻海之间", lat: 20.2078, lng: 105.9217 }
      ]
    },
    food: {
      budgetText: "越式河粉简餐 ¥25–45 · 山羊肉锅巴正餐 ¥75–140",
      dishes: [
        { name: "宁平山羊肉配锅巴 (Thịt Dê Cơm Cháy)", price: "VND 160,000–240,000", note: "石灰岩山区放养山羊肉配酥脆金黄脆米锅巴，当地头号名菜" },
        { name: "香茅柠檬蒸山羊 (Dê Tái Chanh)", price: "VND 150,000–200,000", note: "嫩羊肉配柠檬叶、香茅、无花果叶卷米纸蘸豆酱" },
        { name: "越北烤肉米粉 (Bún Chả)", price: "VND 45,000–65,000", note: "炭烤五花肉浸酸甜鱼露汤配米粉与新鲜香草" }
      ],
      spots: [
        { name: "Chookie's Beer Garden", query: "Chookie's Beer Garden, Tam Coc, Ninh Binh, Vietnam", type: "三谷人气花园精酿餐吧", price: "人均VND 180,000–280,000", priceCny: 65, note: "手工汉堡、越式融合菜与冰镇精酿啤酒，骑行归来氛围极佳", lat: 20.2182, lng: 105.9355 },
        { name: "Trung Tuyet Restaurant", query: "Trung Tuyet Restaurant, Ninh Binh, Vietnam", type: "宁平市区家族口碑老馆", price: "人均VND 120,000–190,000", priceCny: 45, note: "份量实在、老板热情的本地老字号，脆米锅巴与炒山羊稳妥不踩雷", lat: 20.2512, lng: 105.9756 },
        { name: "Minh Toan Restaurant", query: "Minh Toan Restaurant, Tam Coc, Ninh Binh, Vietnam", type: "三谷地道山羊肉馆", price: "人均VND 150,000–250,000", priceCny: 58, note: "本地人聚餐常去的正宗山羊料理老店，锅巴蘸羊骨浓汁极香", lat: 20.2171, lng: 105.9362 },
        { name: "Brick Coffee Shop", query: "Brick Coffee Shop, Tam Coc, Ninh Binh, Vietnam", type: "红砖景观咖啡馆", price: "人均VND 55,000–90,000", priceCny: 22, note: "高颜值红砖建筑配越式鸡蛋咖啡与盐咖啡，看日落绝佳", lat: 20.2189, lng: 105.9371 }
      ],
      tip: "长安（Trang An）比三谷（Tam Coc）秩序更好、少有船夫索要小费问题，建议早上 07:30 赶头班船避开河内一日团。"
    }
  },
  zagori: {
    stay: {
      districts: [
        { name: "大/小帕皮戈村 (Megalo & Mikro Papigo)", tag: "首推 · 峡谷与雪峰", why: "坐落在阿斯特拉卡石灰岩巨塔正下方，石板古村极美，是徒步龙湖与维科斯峡谷的起点。" },
        { name: "阿里斯蒂与莫诺登德里 (Aristi / Monodendri)", tag: "自驾居中枢纽", why: "前者俯瞰清澈沃伊多马蒂斯河，后者贴近奥克西亚观景台与石桥群。" }
      ],
      avoid: "扎戈里 46 座石村盘山公路蜿蜒且无频繁公交，务必在约阿尼纳租车自驾；村内石板坡道禁止进车，勿带超大硬壳行李箱。",
      priceTiers: { budget: "¥450–780/晚", mid: "¥950–1,650/晚", luxury: "¥2,200–4,000/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Papaevangelou Hotel", query: "Papaevangelou Hotel, Megalo Papigo, Greece", area: "大帕皮戈村", priceCny: 620, priceHint: "约¥500–780", note: "家族经营的传统石砌客栈，露台早餐配自制派与山谷全景", lat: 39.9682, lng: 20.7186 },
        { tier: "舒适/连锁", name: "Astra Inn", query: "Astra Inn, Megalo Papigo, Greece", area: "大帕皮戈村中心", priceCny: 980, priceHint: "约¥800–1,250", note: "温暖质朴的石墙壁炉精品客栈，附设全村最受欢迎的农家餐馆", lat: 39.9668, lng: 20.7192 },
        { tier: "口碑精品", name: "Mikro Papigo 1700 Hotel & Spa", query: "Mikro Papigo 1700 Hotel & Spa, Mikro Papigo, Greece", area: "小帕皮戈村高处", priceCny: 1850, priceHint: "约¥1,450–2,400", note: "始建于 1700 年的古石屋群改建，坐拥阿斯特拉卡巨岩全景与生态水疗", lat: 39.9722, lng: 20.7315 },
        { tier: "传奇奢华", name: "Aristi Mountain Resort & Villas", query: "Aristi Mountain Resort, Aristi, Greece", area: "阿里斯蒂村最高点", priceCny: 2650, priceHint: "约¥2,100–3,800", note: "米其林星钥生态山地奢华度假村，恒温泳池直望维科斯峡谷", lat: 39.9349, lng: 20.6737 }
      ]
    },
    food: {
      budgetText: "古村手工馅饼简餐 ¥70–120 · 伊庇鲁斯山珍正餐 ¥170–320",
      dishes: [
        { name: "伊庇鲁斯手工馅饼 (Alevropita / Hortopita)", price: "€6–10", note: "薄脆玉米面或手工酥皮裹野生山菜、菲达羊奶酪烤制，扎戈里灵魂" },
        { name: "山谷野生菌菇烩菜 (Wild Mushrooms)", price: "€12–18", note: "品都斯山脉现采牛肝菌与鸡油菌配黑松露油或大蒜香草" },
        { name: "红酒慢炖野猪肉 (Agriogourouno)", price: "€16–22", note: "本地梅佐沃红酒与香料长时间慢炖，软烂浓香" }
      ],
      spots: [
        { name: "Kanela kai Garyfallo", query: "Kanela kai Garyfallo, Vitsa, Greece", type: "希腊传奇野菌山珍酒馆", price: "人均€28–42", priceCny: 265, note: "维察村封神级餐厅，专攻野生蘑菇料理、野猪炖肉与山谷葡萄酒", lat: 39.8732, lng: 20.7484 },
        { name: "Astra Inn Restaurant", query: "Astra Inn, Megalo Papigo, Greece", type: "大帕皮戈石屋家庭餐馆", price: "人均€20–30", priceCny: 195, note: "自家菜园时蔬、炉烤手工馅饼与暖心炖羊肉，壁炉氛围满格", lat: 39.9668, lng: 20.7192 },
        { name: "Salvia Restaurant", query: "Aristi Mountain Resort, Aristi, Greece", type: "峡谷景致精致主厨餐厅", price: "人均€38–55", priceCny: 360, note: "Aristi 度假村旗舰餐厅，以现代手法演绎品都斯山区风土食材", lat: 39.9349, lng: 20.6737 },
        { name: "Kikitsa Tavern", query: "Kikitsa Tavern, Monodendri, Greece", type: "百年广场手工派老馆", price: "人均€18–26", priceCny: 170, note: "莫诺登德里大梧桐树下老字号，传奇奶奶传下的现烤玉米奶酪派", lat: 39.8825, lng: 20.7469 }
      ],
      tip: "维察村的 Kanela kai Garyfallo 极受欢迎，哪怕淡季周末也强烈建议提前两天致电或邮件订位。"
    }
  },
  marrakech: {
    stay: {
      districts: [
        { name: "老城麦地那南侧 (Kasbah / Riad Zitoun)", tag: "首推 · 庭院美学", why: "紧邻巴希亚宫与萨阿迪王朝陵墓，比北侧集市安静整洁，沉浸体验百年摩洛哥庭院 Riad。" },
        { name: "新城区盖利兹 (Gueliz)", tag: "现代舒适便利", why: "法式林荫大道、精品咖啡与现代酒店林立，出租车直达大堂无需拖箱穿小巷。" }
      ],
      avoid: "麦地那最深处无名窄巷夜间路灯暗且易迷路被带路党索费，订 Riad 务必提前预约店方接机并让人在城门接应。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥750–1,550/晚", luxury: "¥3,800–9,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Equity Point Marrakech", query: "Equity Point Marrakech, Marrakech, Morocco", area: "麦地那中心", priceCny: 260, priceHint: "约¥160–380", note: "老城庭院改建的高分青旅，自带中庭泳池与大露台", lat: 31.6285, lng: -7.9912 },
        { tier: "舒适/连锁", name: "Riad BE Marrakech", query: "Riad BE Marrakech, Marrakech, Morocco", area: "Bab Doukkala", priceCny: 1180, priceHint: "约¥950–1,450", note: "红城最出片的摩洛哥绿瓷砖泳池精品庭院，瑜伽露台与薄荷茶满分", lat: 31.6326, lng: -7.9958 },
        { tier: "口碑精品", name: "El Fenn", query: "El Fenn, Marrakech, Morocco", area: "库图比亚清真寺旁", priceCny: 3650, priceHint: "约¥2,900–4,800", note: "十二座古庭院打通的艺术传奇精品酒店，屋顶酒吧俯瞰宣礼塔日落", lat: 31.6248, lng: -7.9922 },
        { tier: "传奇奢华", name: "La Mamounia", query: "La Mamounia, Marrakech, Morocco", area: "老城墙西南", priceCny: 7200, priceHint: "约¥5,800–11,000", note: "百年阿拉伯宫殿级传奇酒店，丘吉尔挚爱的八公顷皇家柑橘园林", lat: 31.6213, lng: -7.9972 },
        { tier: "传奇奢华", name: "Royal Mansour Marrakech", query: "Royal Mansour Marrakech, Marrakech, Morocco", area: "老城西缘", priceCny: 10500, priceHint: "约¥9,000+", note: "摩洛哥国王敕建的全独栋三层庭院宫殿，地下隐秘通道管家服务", lat: 31.6258, lng: -7.9985 }
      ]
    },
    food: {
      budgetText: "广场烤肉与鲜榨橙汁 ¥35–70 · 露台摩洛哥正餐 ¥140–280",
      dishes: [
        { name: "马拉喀什瓮焖羊肉 (Tanjia)", price: "MAD 90–150", note: "红城专属名菜：小牛或羊腱加藏红花与咸柠檬封陶罐，埋入浴室余烬慢焖 8 小时" },
        { name: "鸽肉杏仁千层酥 (Pastilla)", price: "MAD 85–130", note: "咸甜交织的酥皮肉派，撒肉桂粉与糖霜，摩洛哥皇家宴席名点" },
        { name: "柠檬橄榄炖鸡塔吉 (Chicken Tagine)", price: "MAD 70–120", note: "尖顶陶锅锁水慢炖，配热气腾腾本地圆面包蘸汤" }
      ],
      spots: [
        { name: "Nomad", query: "Nomad, Marrakech, Morocco", type: "香料广场高空露台新派摩餐", price: "人均MAD 220–320", priceCny: 190, note: "俯瞰 Rahba Kedima 香料集市日落，现代演绎塔吉与羊肉汉堡", lat: 31.6292, lng: -7.9866 },
        { name: "Al Fassia", query: "Al Fassia, Gueliz, Marrakech, Morocco", type: "全女性主厨传奇摩洛哥餐厅", price: "人均MAD 280–420", priceCny: 250, note: "马拉喀什公认最正宗的传统摩洛哥宴席，慢烤羊肩须提前预订", lat: 31.6352, lng: -8.0108 },
        { name: "Chez Lamine Hadj Mustapha", query: "Chez Lamine Hadj Mustapha, Marrakech, Morocco", type: "老城烤全羊与瓮焖肉名店", price: "人均MAD 90–150", priceCny: 85, note: "烤羊巷（Mechoui Alley）扛把子，嫩到脱骨的泥炉烤羊肉与 Tanjia", lat: 31.6272, lng: -7.9877 },
        { name: "Bacha Coffee Dar el Bacha", query: "Dar El Bacha, Marrakech, Morocco", type: "百年帕夏宫殿手冲咖啡馆", price: "人均MAD 120–200", priceCny: 115, note: "在华美雪松木雕宫殿内品两百种单品咖啡与现烤牛角包，开门前去排队", lat: 31.6317, lng: -7.9921 },
        { name: "Jemaa el-Fnaa Night Stalls", query: "Jemaa el-Fnaa, Marrakech, Morocco", type: "千年不夜露天大排档", price: "人均MAD 50–100", priceCny: 55, note: "日落后炊烟冲天，认准 4 迪拉姆鲜榨橙汁与本地人多的明码标价烤肉摊", lat: 31.6258, lng: -7.9891 }
      ],
      tip: "德吉玛广场夜市选摊认准先看带价格菜单且本地家庭落座多的摊位，避开主动端上未点面包橄榄却高价结账的拉客摊。"
    }
  },
  hanoi: {
    stay: {
      districts: [
        { name: "还剑湖老城区 (Hoan Kiem / Old Quarter)", tag: "首推 · 烟火核心", why: "三十六行街美食、咖啡馆与圣约瑟夫大教堂全步行可达，初次来河内必住。" },
        { name: "法式殖民区 (French Quarter)", tag: "宽阔静谧优雅", why: "紧邻歌剧院与还剑湖南侧，林荫大道宽敞少摩托轰鸣，集中河内顶级传奇酒店。" },
        { name: "西湖东岸 (Tay Ho)", tag: "湖景慢生活", why: "外籍与创意人士聚集区，咖啡馆、异国餐厅林立，避开老城拥挤。" }
      ],
      avoid: "老城部分窄街酒店房间极小且无窗（无窗房常在订房页用小字标注），预订时务必看清「有窗/阳台」并避开酒吧街 Ta Hien 紧邻房型。",
      priceTiers: { budget: "¥130–280/晚", mid: "¥450–950/晚", luxury: "¥1,800–4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hanoi Buffalo Hostel", query: "Hanoi Buffalo Hostel, Hanoi, Vietnam", area: "老城核心", priceCny: 140, priceHint: "约¥90–220", note: "老牌口碑青旅，干净现代且提供高性价比下龙湾与宁平拼团", lat: 21.0355, lng: 105.8504 },
        { tier: "舒适/连锁", name: "La Siesta Classic Ma May", query: "La Siesta Classic Ma May, Hanoi, Vietnam", area: "老城马梅街", priceCny: 680, priceHint: "约¥550–880", note: "河内口碑极高的本土精品连锁，服务细腻贴心且带天台酒吧", lat: 21.0356, lng: 105.8531 },
        { tier: "口碑精品", name: "Capella Hanoi", query: "Capella Hanoi, Hanoi, Vietnam", area: "法式区歌剧院旁", priceCny: 3100, priceHint: "约¥2,500–4,000", note: "Bill Bensley 打造的 1920 年代歌剧黄金时代主题艺术奢华酒店", lat: 21.0246, lng: 105.8559 },
        { tier: "传奇奢华", name: "Sofitel Legend Metropole Hanoi", query: "Sofitel Legend Metropole Hanoi, Hanoi, Vietnam", area: "法式区中心", priceCny: 2850, priceHint: "约¥2,300–3,800", note: "1901 年落成的东南亚传奇殖民地标，卓别林与格雷厄姆·格林曾下榻，保留战时防空洞", lat: 21.0255, lng: 105.8562 }
      ]
    },
    food: {
      budgetText: "街头河粉与鸡蛋咖啡 ¥25–50 · 地道越北正餐 ¥80–160",
      dishes: [
        { name: "河内炭烤猪肉米粉 (Bún Chả)", price: "VND 50,000–75,000", note: "炭火现烤五花肉片与肉丸泡温热鱼露酸甜汤，配米粉、炸春卷与山堆香草" },
        { name: "河内鸡蛋咖啡 (Cà Phê Trứng)", price: "VND 35,000–55,000", note: "蛋黄炼乳打发成丝绒奶盖覆于浓缩滴漏黑咖之上，甜苦平衡如提拉米苏" },
        { name: "炙烤鳢鱼锅 (Chả Cá Lã Vọng)", price: "VND 150,000–220,000", note: "姜黄腌制鱼块与满锅莳萝葱段现场煎香，配烤花生米线与虾酱" }
      ],
      spots: [
        { name: "Pho Gia Truyen Bat Dan", query: "Pho Gia Truyen Bat Dan, Hanoi, Vietnam", type: "百年清汤牛肉河粉老店", price: "人均VND 60,000–75,000", priceCny: 20, note: "只卖早晚两档的传奇排队老店，牛骨清汤醇厚无味精，自助端碗", lat: 21.0334, lng: 105.8466 },
        { name: "Bun Cha Huong Lien", query: "Bun Cha Huong Lien, Hanoi, Vietnam", type: "奥巴马同款烤肉米线名店", price: "人均VND 65,000–110,000", priceCny: 28, note: "奥巴马与安东尼·波登共进晚餐地，炭烤五花配海鲜炸春卷与河内啤酒", lat: 21.0181, lng: 105.8543 },
        { name: "Cafe Giang", query: "Cafe Giang, Hanoi, Vietnam", type: "1946年鸡蛋咖啡发源老馆", price: "人均VND 35,000–55,000", priceCny: 13, note: "藏在窄巷里的鸡蛋咖啡创始店，冷热皆宜且可点抹茶/可可蛋咖", lat: 21.0322, lng: 105.8535 },
        { name: "Cha Ca Thang Long", query: "Cha Ca Thang Long, Hanoi, Vietnam", type: "米其林必比登炙烤鱼锅老店", price: "人均VND 180,000–240,000", priceCny: 60, note: "比发源店更稳妥口碑更高的老字号，只卖一道姜黄莳萝烤鱼锅", lat: 21.0315, lng: 105.8453 },
        { name: "Banh Mi 25", query: "Banh Mi 25, Hanoi, Vietnam", type: "老城人气越式法棍", price: "人均VND 40,000–65,000", priceCny: 16, note: "酥脆烤法棍夹现炒牛肉或肝酱烤肉，干净快捷", lat: 21.0365, lng: 105.8492 }
      ],
      tip: "在河内老城喝咖啡或吃粉坐在塑料小板凳上是常态；打车优先用 Grab 绑定信用卡，切勿随意搭乘路边无表黑车。"
    }
  },
  xiamen: {
    stay: {
      districts: [
        { name: "思明区中山路 / 沙坡尾", tag: "首推 · 骑楼与文艺海湾", why: "老厦门烟火骑楼、八市海鲜、艺术西区与厦大白城串联一线，交通最顺手。" },
        { name: "鼓浪屿岛内 (Gulangyu)", tag: "独享清晨无车小岛", why: "傍晚一日游散去后百年洋楼与琴声才真正苏醒，值得住 1 晚慢享清晨海巷。" },
        { name: "环岛路黄厝 / 曾厝垵南侧", tag: "看日出海滨度假", why: "面朝大海视野开阔，适合海风骑行与放空看日出。" }
      ],
      avoid: "鼓浪屿全岛禁车且石阶坡道多，上岛务必轻装；节假日轮渡票需提前在「屿见厦门」小程序锁定，切勿在码头轻信高价黄牛票。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥500–1,050/晚", luxury: "¥1,600–3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "厦门国际青年旅舍（曾厝垵/中山路）", query: "Xiamen International Youth Hostel, Xiamen, China", area: "思明区", priceCny: 190, priceHint: "约¥120–280", note: "干净整洁的老牌青旅与经济房，交通便捷适合学生与独行客", lat: 24.4488, lng: 118.1205 },
        { tier: "舒适/连锁", name: "厦门康莱德酒店", query: "Conrad Xiamen, Xiamen, China", area: "沙坡尾世茂双子塔", priceCny: 1380, priceHint: "约¥1,150–1,800", note: "37 层以上云端海景直望鼓浪屿与演武大桥，楼下即沙坡尾", lat: 24.4375, lng: 118.0865 },
        { tier: "口碑精品", name: "厦门鼓浪屿林氏府公馆酒店", query: "Linshifu Mansion Hotel, Gulangyu, Xiamen, China", area: "鼓浪屿鹿礁路", priceCny: 1450, priceHint: "约¥1,100–2,100", note: "清末台湾板桥林家百年红砖洋楼改建，花园静谧极富民国南洋气韵", lat: 24.4452, lng: 118.0719 },
        { tier: "传奇奢华", name: "厦门七尚酒店", query: "Lohkah Hotel & Spa, Xiamen, China", area: "五缘湾私密半岛", priceCny: 2650, priceHint: "约¥2,200–3,800", note: "LHW 立鼎世成员，滨海极简东方美学、私人游艇码头与顶级水疗", lat: 24.5192, lng: 118.1768 }
      ]
    },
    food: {
      budgetText: "沙茶面与八市小吃 ¥35–70 · 闽南海鲜酒楼 ¥130–260",
      dishes: [
        { name: "厦门沙茶面", price: "¥22–45", note: "花生酱与虾米熬制浓郁微辣沙茶汤底，自选瘦肉、大肠、鱿鱼、豆腐泡与油条" },
        { name: "姜母鸭", price: "¥68–95/只", note: "老姜黑麻油砂锅焖熟番鸭，肉香酥软不柴且姜片焦香入味" },
        { name: "海蛎煎与土笋冻", price: "¥15–30", note: "地瓜粉煎珍珠小海蛎配甜辣酱，以及星虫熬凝的冰凉脆爽土笋冻" }
      ],
      spots: [
        { name: "第八菜市场（八市）", query: "Eighth Market, Xiamen, China", type: "百年烟火海鲜与古早味市集", price: "人均¥45–90", priceCny: 68, note: "老厦门味觉心脏，阿杰五香、钟丽君满煎糕、朱记手撕鸡与现挑海鲜加工云集", lat: 24.4555, lng: 118.0747 },
        { name: "四里沙茶面（湖滨四里老店）", query: "Sili Shacha Noodles, Xiamen, China", type: "本地人认证沙茶面老字号", price: "人均¥28–45", priceCny: 36, note: "汤底浓香微甜不腻、配料新鲜，饭点永远排长队的社区老店", lat: 24.4706, lng: 118.1066 },
        { name: "好德来姜母鸭", query: "Haodelai Ginger Duck, Xiamen, China", type: "三十余年姜母鸭口碑名店", price: "人均¥60–85", priceCny: 72, note: "砂锅现焖、麻油姜香四溢，也可真空打包带走", lat: 24.4581, lng: 118.0759 },
        { name: "莲欢海蛎煎", query: "Lianhuan Oyster Omelette, Xiamen, China", type: "中山路深巷古早小吃店", price: "人均¥25–45", priceCny: 35, note: "藏在局口街窄巷里，外焦里嫩的珠蚝煎配甜辣酱与猪脚汤", lat: 24.4526, lng: 118.0816 },
        { name: "临家闽南菜（环岛路店）", query: "Linjia Minnan Cuisine, Xiamen, China", type: "品质闽南正餐代表", price: "人均¥130–190", priceCny: 160, note: "本地宴客标杆，泉州卤面、干煎膏蟹与手工石磨老豆腐稳健出彩", lat: 24.4426, lng: 118.1636 }
      ],
      tip: "在八市买海鲜找排档加工，务必先问清是按「斤」还是按「两」计价，以及加工费标准，远离中山路主街拉客的海鲜大排档。"
    }
  },
  copenhagen: {
    stay: {
      districts: [
        { name: "老城核心与新港 (Indre By / Nyhavn)", tag: "首推 · 步行全覆盖", why: "国王广场、彩色运河与设计店尽在脚下，坐地铁 M2 线 15 分钟直达机场。" },
        { name: "韦斯特布罗肉类加工区 (Vesterbro)", tag: "潮牌与美食大本营", why: "紧邻中央火车站与蒂沃利公园，独立咖啡、精酿酒馆与设计师酒店扎堆。" },
        { name: "克里斯蒂安港 (Christianshavn)", tag: "运河静谧风情", why: "阿姆斯特丹式宁静水巷与历史仓库建筑，隔水即望新港。" }
      ],
      avoid: "中央火车站西侧 Istedgade 紧邻红灯街区一段夜间略杂，选 Vesterbro 尽量靠肉类加工区（Kødbyen）或 Frederiksberg 一侧。",
      priceTiers: { budget: "¥650–1,150/晚", mid: "¥1,650–2,800/晚", luxury: "¥4,500–8,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Steel House Copenhagen", query: "Steel House Copenhagen, Copenhagen, Denmark", area: "韦斯特布罗湖畔", priceCny: 620, priceHint: "约¥380–950", note: "纽约工业风设计青旅，竟然配备室内泳池、健身房与私人房", lat: 55.6776, lng: 12.5605 },
        { tier: "舒适/连锁", name: "CitizenM Copenhagen Radhuspladsen", query: "citizenM Copenhagen Radhuspladsen, Copenhagen, Denmark", area: "市政厅广场", priceCny: 1450, priceHint: "约¥1,150–1,850", note: "现代智能设计潮牌，七楼景观大堂直望市政厅塔楼", lat: 55.6754, lng: 12.5698 },
        { tier: "口碑精品", name: "Hotel Sanders", query: "Hotel Sanders, Copenhagen, Denmark", area: "皇家剧院旁", priceCny: 3950, priceHint: "约¥3,200–5,200", note: "前皇家芭蕾舞首席创立的北欧剧场复古精品馆，冬季花园露台迷人", lat: 55.6793, lng: 12.5877 },
        { tier: "传奇奢华", name: "Hotel d'Angleterre", query: "Hotel d'Angleterre, Copenhagen, Denmark", area: "国王新广场", priceCny: 6800, priceHint: "约¥5,500–9,500", note: "1755 年创立的北欧宫殿级传奇酒店，坐拥米其林一星 Marchal", lat: 55.6803, lng: 12.5844 }
      ]
    },
    food: {
      budgetText: "烘焙/市集简餐 ¥110–190 · 新北欧小酒馆 ¥320–620",
      dishes: [
        { name: "丹麦开放式三明治 (Smørrebrød)", price: "DKK 95–155/片", note: "黑麦酸种面包铺腌鲱鱼、炸比目鱼排或北极甜虾，配冰镇阿夸维特酒" },
        { name: "丹麦小豆蔻卷 (Kardemommesnurrer)", price: "DKK 38–52", note: "哥本哈根世界级精品烘焙代表，酥层浓郁小豆蔻与黄油香" },
        { name: "脆皮烤猪腩 (Flæskesteg)", price: "DKK 165–240", note: "丹麦国民硬菜，猪皮烤至嘎嘣脆配紫甘蓝与焦糖土豆" }
      ],
      spots: [
        { name: "TorvehallerneKBH", query: "TorvehallerneKBH, Copenhagen, Denmark", type: "玻璃美食市集双大厅", price: "人均DKK 140–240", priceCny: 200, note: "Hallernes 开放式三明治、Coffee Collective 手冲与北欧生蚝一站打卡", lat: 55.6838, lng: 12.5701 },
        { name: "Juno the Bakery", query: "Juno the Bakery, Copenhagen, Denmark", type: "前 Noma 糕点师神级面包房", price: "人均DKK 65–120", priceCny: 95, note: "全哥本哈根公认天花板小豆蔻卷与藏红花面包，值得专程前往东区", lat: 55.7024, lng: 12.5831 },
        { name: "Restaurant Schønnemann", query: "Restaurant Schonnemann, Copenhagen, Denmark", type: "1877年百年开放式三明治老店", price: "人均DKK 320–480", priceCny: 420, note: "仅做午餐的传统圣殿，超百款阿夸维特酒配经典黑麦三明治，须提前预约", lat: 55.6815, lng: 12.5764 },
        { name: "Gasoline Grill", query: "Gasoline Grill, Landgreven, Copenhagen, Denmark", type: "加油站传奇有机汉堡", price: "人均DKK 110–160", priceCny: 140, note: "开在旧加油站里的全球口碑顶流汉堡，土豆面包松软肉汁充沛", lat: 55.6836, lng: 12.5858 },
        { name: "Reffen Street Food", query: "Reffen, Copenhagen, Denmark", type: "北欧最大海港集装箱食集", price: "人均DKK 130–220", priceCny: 185, note: "旧造船厂海滨五十余家全球风味摊档，春夏落日吹海风极爽（冬季休市）", lat: 55.6937, lng: 12.6095 }
      ],
      tip: "哥本哈根餐厅与市集几乎 100% 支持非接触刷卡或 Apple Pay，无需换丹麦克朗现金；顶尖面包房下午常售罄，建议上午 10 点前到。"
    }
  },
  dublin: {
    stay: {
      districts: [
        { name: "圣史蒂芬绿地与格拉夫顿街 (Dublin 2)", tag: "首推 · 书香与安全核心", why: "圣三一学院、国家博物馆、乔治亚红砖街区与高端酒馆步行即达，安全优雅。" },
        { name: "圣殿酒吧区外缘 (Temple Bar Fringe)", tag: "音乐夜生活近邻", why: "住利菲河畔外围街道，步行 3 分钟可听爱尔兰传统现场民谣又避开半夜醉客喧闹。" }
      ],
      avoid: "切勿订正对 Temple Bar 主鹅卵石街的临街低楼层房间（凌晨 3 点仍人声鼎沸）；利菲河北岸 O'Connell 街北段边缘夜间略杂。",
      priceTiers: { budget: "¥580–1,050/晚", mid: "¥1,450–2,500/晚", luxury: "¥3,800–6,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Generator Dublin", query: "Generator Dublin, Dublin, Ireland", area: "史密斯菲尔德广场", priceCny: 540, priceHint: "约¥320–850", note: "紧邻尊美醇威士忌酒厂的潮流青旅，红砖工业风与酒吧氛围佳", lat: 53.3484, lng: -6.2782 },
        { tier: "舒适/连锁", name: "Maldron Hotel Pearse Street", query: "Maldron Hotel Pearse Street, Dublin, Ireland", area: "都柏林 2 区", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "步行 8 分钟达圣三一学院，干净稳妥的爱尔兰本土连锁", lat: 53.3435, lng: -6.2452 },
        { tier: "口碑精品", name: "The Dean Dublin", query: "The Dean Dublin, Dublin, Ireland", area: "哈考特街", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "都柏林最具设计感的摩登精品馆，房间配黑胶唱机，顶楼 Sophie's 餐厅观全城", lat: 53.3352, lng: -6.2633 },
        { tier: "传奇奢华", name: "The Shelbourne, Autograph Collection", query: "The Shelbourne, Dublin, Ireland", area: "圣史蒂芬绿地北侧", priceCny: 4300, priceHint: "约¥3,500–6,200", note: "1824 年落成的爱尔兰宪法起草地，传奇红砖宫殿与马蹄铁酒吧地标", lat: 53.3391, lng: -6.2562 }
      ]
    },
    food: {
      budgetText: "酒馆炖肉与黑啤 ¥130–220 · 现代爱尔兰正餐 ¥300–520",
      dishes: [
        { name: "健力士黑啤炖牛肉 (Guinness Beef Stew)", price: "€18–24", note: "爱尔兰黑啤慢炖草饲牛肉配土豆泥与全麦苏打面包" },
        { name: "爱尔兰海鲜奶油浓汤 (Seafood Chowder)", price: "€10–14", note: "三文鱼、熏鳕鱼与青口贝熬制，配热烘烘黄油棕色苏打面包" },
        { name: "都柏林鲜生蚝配健力士黑啤", price: "€18–26", note: "高威湾与卡灵福德现开生蚝，配绵密黑啤泡沫堪称绝配" }
      ],
      spots: [
        { name: "The Brazen Head", query: "The Brazen Head, Dublin, Ireland", type: "1198年爱尔兰最古老酒馆", price: "人均€22–35", priceCny: 220, note: "乔伊斯笔下常客，每晚有爱尔兰传统现场民谣，炖牛肉配黑啤极地道", lat: 53.3449, lng: -6.2763 },
        { name: "Leo Burdock", query: "Leo Burdock, Werburgh Street, Dublin, Ireland", type: "1913年百年炸鱼薯条老店", price: "人均€12–18", priceCny: 120, note: "基督教会座堂旁传奇外带窗，现炸酥脆鳕鱼配麦芽醋与脆屑", lat: 53.3431, lng: -6.2704 },
        { name: "The Winding Stair", query: "The Winding Stair, Dublin, Ireland", type: "半便士桥畔独立书店餐厅", price: "人均€42–60", priceCny: 390, note: "楼下是老牌书店、楼上望利菲河，主打顶级爱尔兰本土海鲜与农场食材", lat: 53.3468, lng: -6.2634 },
        { name: "The Cobblestone", query: "The Cobblestone, Smithfield, Dublin, Ireland", type: "本地人最推崇的纯正民谣酒馆", price: "人均€10–18", priceCny: 105, note: "避开游客扎堆的 Temple Bar，真正乐手每日围桌即兴合奏传统凯尔特音乐", lat: 53.3497, lng: -6.2785 },
        { name: "Bewley's Grafton Street", query: "Bewley's Grafton Street, Dublin, Ireland", type: "百年彩绘玻璃文学咖啡馆", price: "人均€12–22", priceCny: 130, note: "始于 1927 年的都柏林文化客厅，哈里·克拉克彩窗下吃司康配红茶", lat: 53.3422, lng: -6.2597 }
      ],
      tip: "在都柏林酒馆点酒通常直接去吧台点单并现付，健力士黑啤需分两段静置倒满（约两分钟），耐心等酒保端上再喝。"
    }
  },
  boston: {
    stay: {
      districts: [
        { name: "后湾区 (Back Bay)", tag: "首推 · 维多利亚红砖美学", why: "纽伯里街、波士顿公共图书馆与科普利广场核心，绿线直通老城与芬威球场。" },
        { name: "市中心与灯塔山 (Downtown / Beacon Hill)", tag: "自由之路步行核心", why: "波士顿公园、昆西市场与老北教堂全步行串连，历史氛围最浓。" },
        { name: "剑桥哈佛广场 (Cambridge / Harvard Square)", tag: "常春藤书香氛围", why: "红线地铁 12 分钟进市区，步行浸润哈佛与 MIT 校园文化。" }
      ],
      avoid: "波士顿 5 月毕业季、10 月红叶季与马拉松周房价暴涨 2–3 倍，至少提前 2 个月锁定；尽量避开 South End 偏南 Mass & Cass 一带。",
      priceTiers: { budget: "¥850–1,450/晚", mid: "¥1,850–3,200/晚", luxury: "¥4,500–8,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI Boston Hostel", query: "HI Boston Hostel, Boston, USA", area: "剧院区/中国城旁", priceCny: 620, priceHint: "约¥420–900", note: "全美标杆级干净国际青旅，步行 5 分钟即达波士顿公园", lat: 42.3508, lng: -71.0631 },
        { tier: "舒适/连锁", name: "CitizenM Boston North Station", query: "citizenM Boston North Station, Boston, USA", area: "北站/TD花园上方", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "地铁橙绿双线枢纽上盖，步行即达北端意大利区与自由之路", lat: 42.3662, lng: -71.0621 },
        { tier: "口碑精品", name: "The Liberty, a Luxury Collection Hotel", query: "The Liberty Hotel, Boston, USA", area: "灯塔山麓", priceCny: 3100, priceHint: "约¥2,400–4,200", note: "1851 年花岗岩历史老监狱华丽蜕变，中庭挑高酒吧震撼全城", lat: 42.3621, lng: -71.0706 },
        { tier: "传奇奢华", name: "The Langham, Boston", query: "The Langham, Boston, USA", area: "金融区老城", priceCny: 4400, priceHint: "约¥3,500–6,500", note: "1922 年前联邦储备银行大楼改建，复古英伦奢华与壁画穹顶餐厅 Grana", lat: 42.3563, lng: -71.0546 }
      ]
    },
    food: {
      budgetText: "龙虾卷与奶油蛤蜊汤 ¥150–240 · 生蚝海鲜正餐 ¥320–580",
      dishes: [
        { name: "新英格兰龙虾卷 (Lobster Roll)", price: "$28–38", note: "温热黄油拌（康州风）或冷蛋黄酱拌（缅因风）饱满大块缅因龙虾肉夹烤热狗包" },
        { name: "新英格兰奶油蛤蜊浓汤 (Clam Chowder)", price: "$10–15", note: "鲜甜厚重、配小苏打饼干，波士顿海风里的灵魂暖汤" },
        { name: "北端意式奶油卷 (Cannoli)", price: "$5–7", note: "现挤瑞可塔奶酪馅酥脆蛋卷，北端小意大利百年甜品之争" }
      ],
      spots: [
        { name: "Neptune Oyster", query: "Neptune Oyster, Boston, USA", type: "北端神级生蚝与热黄油龙虾卷", price: "人均$55–85", priceCny: 500, note: "不接受预约但全波士顿公认第一名热黄油龙虾卷，建议 11:00 前去登记候位", lat: 42.3636, lng: -71.0561 },
        { name: "Union Oyster House", query: "Union Oyster House, Boston, USA", type: "1826年全美最古老持续营业餐厅", price: "人均$35–55", priceCny: 320, note: "肯尼迪常坐的 18 号卡座犹在，蛤蜊浓汤与吧台现开生蚝体验历史", lat: 42.3612, lng: -71.0569 },
        { name: "Quincy Market", query: "Quincy Market, Boston, USA", type: "1826年历史穹顶美食大厅", price: "人均$18–32", priceCny: 180, note: "Boston Chowda Co. 面包碗蛤蜊汤与各色龙虾卷一站扫荡", lat: 42.3601, lng: -71.0549 },
        { name: "Mike's Pastry", query: "Mike's Pastry, Hanover Street, Boston, USA", type: "北端传奇意式甜品老店", price: "人均$6–15", priceCny: 75, note: "标志性蓝绳白纸盒 Cannoli，开心果与佛罗伦萨款极受欢迎（仅收现金）", lat: 42.3642, lng: -71.0542 },
        { name: "Row 34", query: "Row 34, Seaport, Boston, USA", type: "海港区工业风生蚝与精酿名馆", price: "人均$48–75", priceCny: 440, note: "本地人最爱的现代海鲜馆，每日超十款东海岸现开生蚝与脆皮鱼汉堡", lat: 42.3496, lng: -71.0476 }
      ],
      tip: "Mike's Pastry 至今坚持只收现金，门口备有 ATM；波士顿堂食消费税约 7%，另加 18–20% 小费。"
    }
  },
  chicago: {
    stay: {
      districts: [
        { name: "河北区与华丽一英里 (River North / Magnificent Mile)", tag: "首推 · 建筑与美食核心", why: "密歇根大道、芝加哥河建筑游船码头、艺廊与名厨餐厅林立，白天夜晚均热闹安全。" },
        { name: "环路区千禧公园旁 (The Loop)", tag: "博物馆与高架地铁核心", why: "芝加哥艺术学院、云门大豆子步行即达，往返奥黑尔机场蓝线直达。" }
      ],
      avoid: "避开芝加哥南区（South Side，芝加哥大学海德公园外围以南）与西区偏远居民街区，夜间活动尽量保持在河北区、环路区、林肯公园与西环路（West Loop）。",
      priceTiers: { budget: "¥720–1,250/晚", mid: "¥1,600–2,800/晚", luxury: "¥3,800–7,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI Chicago Hostel", query: "HI Chicago Hostel, Chicago, USA", area: "环路区南段", priceCny: 480, priceHint: "约¥320–750", note: "步行 8 分钟达芝加哥艺术学院，历史建筑改建且管理极佳", lat: 41.8758, lng: -87.6272 },
        { tier: "舒适/连锁", name: "Freehand Chicago", query: "Freehand Chicago, Chicago, USA", area: "河北区核心", priceCny: 1050, priceHint: "约¥780–1,450", note: "复古艺术精品潮牌（兼有单间与床位），大堂 Broken Shaker 酒吧曾获全美大奖", lat: 41.8925, lng: -87.6269 },
        { tier: "口碑精品", name: "Chicago Athletic Association Hotel", query: "Chicago Athletic Association, Chicago, USA", area: "密歇根大道千禧公园对面", priceCny: 2450, priceHint: "约¥1,900–3,400", note: "1893 年威尼斯哥特风格历史俱乐部改建，顶楼 Cindy's 露台俯瞰云门与密歇根湖", lat: 41.8819, lng: -87.6246 },
        { tier: "传奇奢华", name: "The Langham, Chicago", query: "The Langham, Chicago, USA", area: "芝加哥河畔", priceCny: 4200, priceHint: "约¥3,400–6,000", note: "建筑大师密斯·凡·德·罗遗作摩天楼内，全美口碑第一梯队河景奢华馆", lat: 41.8888, lng: -87.6273 }
      ]
    },
    food: {
      budgetText: "热狗与意大利牛肉三明治 ¥90–150 · 深盘披萨与牛排 ¥240–520",
      dishes: [
        { name: "芝加哥深盘披萨 (Deep Dish Pizza)", price: "$24–36/份", note: "黄油酥脆高边饼底，底层铺满马苏里拉芝士与意式香肠、顶层浇浓番茄碎，2–3 人分食" },
        { name: "芝加哥意大利牛肉三明治 (Italian Beef)", price: "$11–15", note: "薄切炖牛肉浸满肉汁（可点 Dipped 全浸湿）配辣腌杂菜 Giardiniera" },
        { name: "芝加哥式热狗 (Chicago-Style Hot Dog)", price: "$6–9", note: "全牛肉香肠配罂粟籽面包、黄芥末、霓虹绿酸黄瓜酱与整根腌黄瓜，本地铁律绝不加番茄酱" }
      ],
      spots: [
        { name: "Lou Malnati's Pizzeria", query: "Lou Malnati's Pizzeria, River North, Chicago, USA", type: "芝加哥深盘披萨头号老字号", price: "人均$22–34", priceCny: 200, note: "标志性黄油脆皮（Buttercrust）与整片香肠披萨，烘焙需约 40 分钟", lat: 41.8903, lng: -87.6337 },
        { name: "Portillo's & Barnelli's Chicago", query: "Portillo's, Ontario Street, Chicago, USA", type: "风城国民热狗与牛肉三明治殿堂", price: "人均$14–22", priceCny: 130, note: "一站打卡热狗、全浸意大利牛肉三明治与浓郁巧克力奶昔", lat: 41.8933, lng: -87.6317 },
        { name: "Au Cheval", query: "Au Cheval, West Loop, Chicago, USA", type: "全美口碑天花板双层芝士汉堡", price: "人均$35–55", priceCny: 320, note: "西环路排队神店，厚切培根加溏心煎蛋双层汉堡油香封神", lat: 41.8846, lng: -87.6476 },
        { name: "Frontera Grill", query: "Frontera Grill, Chicago, USA", type: "瑞克·贝勒斯传奇墨西哥名厨餐厅", price: "人均$45–70", priceCny: 410, note: "改变美国对正宗墨西哥料理认知的里程碑，现捣鳄梨酱与黑莫雷鸭肉必点", lat: 41.8906, lng: -87.6309 },
        { name: "Garrett Popcorn Shops", query: "Garrett Popcorn Shops, Michigan Avenue, Chicago, USA", type: "1949年芝加哥双拼爆米花名店", price: "人均$8–16", priceCny: 85, note: "必点 Garrett Mix（焦糖脆皮配浓郁切达芝士咸甜双拼），华丽一英里满街飘香", lat: 41.8937, lng: -87.6241 }
      ],
      tip: "深盘披萨现烤至少需 35–45 分钟，排位时就可提前先点披萨；在风城吃热狗切忌开口要 Ketchup（番茄酱）。"
    }
  },
  seattle: {
    stay: {
      districts: [
        { name: "市中心派克市场与贝尔敦 (Downtown / Belltown)", tag: "首推 · 海湾地标步行", why: "派克市场、海滨摩天轮、太空针塔与轻轨站全可步行串连，初访西雅图最省心。" },
        { name: "国会山 (Capitol Hill)", tag: "咖啡与亚文化心脏", why: "星巴克臻选烘焙工坊、独立书店与夜生活云集，轻轨一站直达市中心。" }
      ],
      avoid: "避开先锋广场（Pioneer Square）夜间部分街角以及 3rd Ave（第三大道）Pine 至 Pike 街口夜间滞留，回酒店尽量走 1st/2nd 或 4th/5th 大道。",
      priceTiers: { budget: "¥750–1,350/晚", mid: "¥1,650–2,900/晚", luxury: "¥3,800–7,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Green Tortoise Hostel Seattle", query: "Green Tortoise Hostel, Seattle, USA", area: "派克市场正对面", priceCny: 540, priceHint: "约¥360–820", note: "位置无敌的传奇背包客旅舍，推门即达派克市场抛鱼摊", lat: 47.6095, lng: -122.3401 },
        { tier: "舒适/连锁", name: "CitizenM Seattle South Lake Union", query: "citizenM Seattle South Lake Union, Seattle, USA", area: "南联合湖区", priceCny: 1380, priceHint: "约¥1,100–1,850", note: "紧邻亚马逊总部与太空针塔，街区极新且安全整洁", lat: 47.6213, lng: -122.3387 },
        { tier: "口碑精品", name: "The Edgewater Hotel", query: "The Edgewater Hotel, Seattle, USA", area: "67号码头水上", priceCny: 2650, priceHint: "约¥2,100–3,600", note: "西雅图唯一建在普吉特海湾水面上的传奇摇滚酒店，披头士曾从窗台钓鱼", lat: 47.6122, lng: -122.3521 },
        { tier: "传奇奢华", name: "Fairmont Olympic Hotel", query: "Fairmont Olympic Hotel, Seattle, USA", area: "市中心核心", priceCny: 3650, priceHint: "约¥2,900–5,200", note: "1924 年意大利文艺复兴风格历史地标，拱顶大堂与生蚝吧格调拉满", lat: 47.6081, lng: -122.3341 }
      ]
    },
    food: {
      budgetText: "市场海鲜浓汤与咖啡 ¥110–190 · 太平洋海鲜正餐 ¥280–520",
      dishes: [
        { name: "太平洋西北现开生蚝 (Puget Sound Oysters)", price: "$24–38/半打", note: "冷水养殖熊本蚝与奥林匹亚蚝，清甜带瓜果尾韵" },
        { name: "雪松木板烤野生王鲑 (Cedar Plank Wild Salmon)", price: "$32–46", note: "太平洋野生三文鱼置雪松木板上熏烤，木香与鱼脂交融" },
        { name: "珍宝蟹肉卷与蛤蜊浓汤 (Dungeness Crab & Chowder)", price: "$14–28", note: "派克市场招牌海鲜小吃，鲜甜饱满" }
      ],
      spots: [
        { name: "Pike Place Chowder", query: "Pike Place Chowder, Seattle, USA", type: "全美获奖无数蛤蜊浓汤名店", price: "人均$14–24", priceCny: 140, note: "派克市场必排小店，烟熏三文鱼浓汤与新英格兰蛤蜊汤可点四拼试味", lat: 47.6088, lng: -122.3404 },
        { name: "Starbucks Reserve Roastery Seattle", query: "Starbucks Reserve Roastery, Capitol Hill, Seattle, USA", type: "全球首家星巴克臻选烘焙工坊", price: "人均$12–25", priceCny: 130, note: "比第一家老店更值得逛的咖啡圣殿，现场铜管烘焙配威士忌桶陈冷萃", lat: 47.6141, lng: -122.3281 },
        { name: "The Walrus and the Carpenter", query: "The Walrus and the Carpenter, Ballard, Seattle, USA", type: "西雅图传奇生蚝小酒馆", price: "人均$55–85", priceCny: 500, note: "巴拉德区詹姆斯比尔德奖名店，本地现撬生蚝、熏鳟鱼与烟熏鸡肝酱封神", lat: 47.6644, lng: -122.3826 },
        { name: "Piroshky Piroshky", query: "Piroshky Piroshky, Pike Place Market, Seattle, USA", type: "派克市场俄式手工烘焙排队长龙", price: "人均$8–14", priceCny: 80, note: "现烤烟熏三文鱼派与牛肉洋葱俄式肉馅饼，边走边吃绝佳", lat: 47.6099, lng: -122.3422 },
        { name: "Dick's Drive-In", query: "Dick's Drive-In, Broadway, Seattle, USA", type: "1954年本地深夜汉堡图腾", price: "人均$9–14", priceCny: 80, note: "比尔·盖茨也排队的复古平价汉堡与手切薯条，宵夜情怀满格", lat: 47.6194, lng: -122.3212 }
      ],
      tip: "机场往返市中心坐 Link Light Rail 轻轨仅需 $3 且约 38 分钟直达，比打车（常超 $65）省钱得多。"
    }
  },
  havana: {
    stay: {
      districts: [
        { name: "哈瓦那老城 (Habana Vieja)", tag: "首推 · 殖民广场步行", why: "大教堂广场、旧广场与海明威足迹全步行覆盖，修复后的殖民老宅民宿韵味极佳。" },
        { name: "韦达多区 (Vedado)", tag: "现代优雅与音乐夜生活", why: "绿树成荫、老爷车宽街与传奇国家饭店所在，爵士俱乐部和艺术工厂集中。" }
      ],
      avoid: "古巴停电与网络波动常见，预订民宿（Casa Particular）务必确认配「独立发电机/备用电源」与空调；美资信用卡在古巴无法刷卡，务必带足欧元现金。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥650–1,350/晚", luxury: "¥2,200–4,800/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Casa Vitrales", query: "Casa Vitrales, Old Havana, Cuba", area: "哈瓦那老城", priceCny: 360, priceHint: "约¥280–480", note: "百岁殖民彩绘玻璃高挑空老宅，天台早餐眺望老城红瓦屋顶", lat: 23.1362, lng: -82.3526 },
        { tier: "舒适/连锁", name: "Hotel Ambos Mundos", query: "Hotel Ambos Mundos, Old Havana, Cuba", area: "奥比斯波步行街", priceCny: 850, priceHint: "约¥680–1,150", note: "海明威曾长住并写下《丧钟为谁而鸣》的粉红历史酒店，511 房保留为博物馆", lat: 23.1394, lng: -82.3502 },
        { tier: "口碑精品", name: "La Reserva Vedado", query: "La Reserva Vedado, Havana, Cuba", area: "韦达多区", priceCny: 1350, priceHint: "约¥1,050–1,750", note: "殖民庄园改建的先锋艺术精品馆，花园餐厅与手工设计感冠绝哈瓦那", lat: 23.1404, lng: -82.3914 },
        { tier: "传奇奢华", name: "Hotel Nacional de Cuba", query: "Hotel Nacional de Cuba, Havana, Cuba", area: "海滨大道马雷贡高坡", priceCny: 1650, priceHint: "约¥1,300–2,400", note: "1930 年落成的古巴国宝级海景地标，花园里坐看加勒比落日喝莫吉托", lat: 23.1429, lng: -82.3806 },
        { tier: "传奇奢华", name: "Gran Hotel Manzana Kempinski La Habana", query: "Gran Hotel Manzana Kempinski, Havana, Cuba", area: "中央公园对面", priceCny: 3200, priceHint: "约¥2,600–4,500", note: "古巴首家现代欧式五星奢华酒店，屋顶无边泳池直望国会大厦穹顶", lat: 23.1381, lng: -82.3574 }
      ]
    },
    food: {
      budgetText: "私营小馆简餐 ¥70–130 · 传奇私房菜 Paladar ¥180–350",
      dishes: [
        { name: "古巴手撕炖牛肉 (Ropa Vieja)", price: "€12–18", note: "番茄灯笼椒慢炖至丝状牛肉，配黑豆焖米饭（Moros y Cristianos）与炸芭蕉片" },
        { name: "烤加勒比龙虾 (Langosta a la Plancha)", price: "€18–28", note: "黄油蒜香炭烤整只龙虾，古巴性价比极高的硬菜" },
        { name: "古巴经典朗姆调酒 (Mojito & Daiquiri)", price: "€5–8", note: "薄荷甘蔗汁配哈瓦那俱乐部朗姆酒，烈日下最解暑" }
      ],
      spots: [
        { name: "La Guarida", query: "La Guarida, Centro Habana, Cuba", type: "古巴最传奇百年废墟宫殿私房菜", price: "人均€30–48", priceCny: 295, note: "电影《草莓与巧克力》取景地，经由沧桑大理石楼梯步入顶级新派古巴料理与屋顶吧，务必提前预约", lat: 23.1369, lng: -82.3662 },
        { name: "El Floridita", query: "El Floridita, Old Havana, Cuba", type: "海明威达伊基里鸡尾酒圣殿", price: "人均€10–18", priceCny: 105, note: "1817 年开业，吧台端坐海明威铜像，必点一杯 Papa Doble 碎冰朗姆鸡尾酒", lat: 23.1386, lng: -82.3568 },
        { name: "La Bodeguita del Medio", query: "La Bodeguita del Medio, Old Havana, Cuba", type: "莫吉托发源地老酒馆", price: "人均€10–22", priceCny: 120, note: "满墙名人签名的窄巷酒馆，海明威题词「我的莫吉托在五分钱小酒馆」", lat: 23.1407, lng: -82.3526 },
        { name: "San Cristobal Paladar", query: "San Cristobal Paladar, Centro Habana, Cuba", type: "奥巴马访古晚宴古董私房菜", price: "人均€24–38", priceCny: 240, note: "满屋古董钟表与老照片的家族庄园，烤龙虾与炖羊肉风味浓郁", lat: 23.1376, lng: -82.3698 },
        { name: "El del Frente", query: "El del Frente, Old Havana, Cuba", type: "老城人气屋顶露台海鲜吧", price: "人均€18–30", priceCny: 185, note: "O'Reilly 街上的时尚天台餐吧，酸橘汁腌鱼、龙虾塔可与精调朗姆酒口碑极佳", lat: 23.1396, lng: -82.3543 }
      ],
      tip: "在古巴吃饭务必优先选择私营家族餐馆（Paladar），出品与食材新鲜度远胜国营餐厅；提前备好离线地图 Maps.me。"
    }
  },
  fiji: {
    stay: {
      districts: [
        { name: "丹娜努岛 (Denarau Island)", tag: "首推 · 国际度假村与外岛码头", why: "距楠迪机场 20 分钟，五大国际海滨度假村齐聚，步行或班车直达去玛玛努卡群岛的游艇码头。" },
        { name: "维洛阿洛阿海滩 (Wailoaloa Beach)", tag: "背包客与日落性价比", why: "距机场仅 12 分钟，海滩青旅与平价酒店集中，适合跳岛前后的中转过夜。" }
      ],
      avoid: "楠迪主岛（Viti Levu）海滩偏浅滩泥沙、水色不如外岛清澈，想看玻璃海珊瑚礁务必从丹娜努码头乘船前往玛玛努卡（Mamanuca）或亚萨瓦（Yasawa）外岛住 2–3 晚。",
      priceTiers: { budget: "¥280–580/晚", mid: "¥1,150–2,300/晚", luxury: "¥3,200–7,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Smugglers Cove Beach Resort", query: "Smugglers Cove Beach Resort, Nadi, Fiji", area: "维洛阿洛阿海滩", priceCny: 360, priceHint: "约¥180–650", note: "海滨口碑青旅兼海景房，每晚有免费火舞表演与外岛接驳班车", lat: -17.7751, lng: 177.4192 },
        { tier: "舒适/连锁", name: "Hilton Fiji Beach Resort and Spa", query: "Hilton Fiji Beach Resort and Spa, Denarau Island, Fiji", area: "丹娜努岛海滩", priceCny: 1850, priceHint: "约¥1,450–2,600", note: "2.5 公里私家海岸线配九座泳池与成人静谧区，家庭与情侣皆宜", lat: -17.7712, lng: 177.3694 },
        { tier: "口碑精品", name: "Sofitel Fiji Resort & Spa", query: "Sofitel Fiji Resort and Spa, Denarau Island, Fiji", area: "丹娜努岛核心", priceCny: 2450, priceHint: "约¥1,950–3,400", note: "全新翻修的法式南太平洋风情度假村，拥有全岛最火的 Waitui 成人海滩俱乐部", lat: -17.7755, lng: 177.3728 },
        { tier: "传奇奢华", name: "Six Senses Fiji", query: "Six Senses Fiji, Malolo Island, Fiji", area: "玛洛洛外岛（丹娜努快艇直达）", priceCny: 7200, priceHint: "约¥5,800–11,000", note: "全太阳能驱动的南太顶奢独栋泳池别墅，坐拥绝美珊瑚礁玻璃海", lat: -17.7429, lng: 177.1528 }
      ]
    },
    food: {
      budgetText: "楠迪镇印斐咖喱 ¥60–110 · 港口海鲜正餐 ¥220–420",
      dishes: [
        { name: "斐济椰奶酸柠生鱼 (Kokoda)", price: "FJD 26–38", note: "新鲜马鲛鱼或金枪鱼块用青柠汁腌熟，浸浓郁鲜榨椰浆配辣椒洋葱，南太灵魂凉菜" },
        { name: "斐济地炉烤宴 (Lovo)", price: "FJD 45–85", note: "香蕉叶包裹鸡肉、猪肉、鱼与木薯埋入滚烫火山石地炉慢焖，带独特烟熏香" },
        { name: "斐济印式羊肉咖喱 (Fiji Indian Curry)", price: "FJD 18–28", note: "受大量印度裔居民影响，现烙 Roti 卷香辣羊肉或鸭肉咖喱极地道" }
      ],
      spots: [
        { name: "Nadina Authentic Fijian Restaurant", query: "Nadina Authentic Fijian Restaurant, Port Denarau, Fiji", type: "丹娜努港最正宗本土斐济菜", price: "人均FJD 55–85", priceCny: 225, note: "本地名厨主理，椰奶 Kokoda、烤泥蟹与木薯甜点口味公认全岛前二", lat: -17.7718, lng: 177.3812 },
        { name: "Bonefish Seafood Restaurant", query: "Bonefish Seafood Restaurant, Port Denarau, Fiji", type: "海港口碑现捕海鲜馆", price: "人均FJD 65–100", priceCny: 265, note: "每日渔船直供深海石斑与斐济龙虾，椰子咖喱虾与烤珊瑚鳟鱼稳妥", lat: -17.7721, lng: 177.3815 },
        { name: "Tu's Place", query: "Tu's Place, Martintar, Nadi, Fiji", type: "楠迪镇本地平价海鲜老店", price: "人均FJD 30–50", priceCny: 130, note: "离机场 10 分钟的接地气老馆，份量豪爽的生鱼沙拉、烤猪排与海鲜拼盘", lat: -17.7773, lng: 177.4342 },
        { name: "Nadi Municipal Market", query: "Nadi Municipal Market, Nadi, Fiji", type: "彩色热带瓜果与卡瓦市集", price: "人均FJD 8–20", priceCny: 45, note: "体验楠迪烟火气，买现剥菠萝、木瓜、山竹与卡瓦根粉（Kava）", lat: -17.8016, lng: 177.4163 }
      ],
      tip: "在斐济喝传统卡瓦（Kava）饮品前先拍一次手说「Bula!」，喝完再拍三下手；外岛饮食选择有限，建议订含早晚餐（Half Board）套餐。"
    }
  },
  bruges: {
    stay: {
      districts: [
        { name: "市集广场与玫瑰码头核心 (Markt / Rozenhoedkaai)", tag: "首推 · 中世纪运河核心", why: "钟楼、圣血圣殿与运河游船近在咫尺，清晨与黄昏一日团散去后童话水城最迷人。" },
        { name: "圣安娜与运河东畔 (Sint-Anna Quarter)", tag: "静谧原住民巷弄", why: "步行 8 分钟达中心广场却极安静，中世纪红砖山墙与老酒馆保留完好。" }
      ],
      avoid: "老城外围火车站周边步行进核心需 20 分钟且氛围偏现代，住运河环线内才能真正感受布鲁日夜晚的静谧。",
      priceTiers: { budget: "¥450–780/晚", mid: "¥1,150–2,000/晚", luxury: "¥2,800–5,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "St Christopher's Inn Bruges Bauhaus", query: "Bauhaus Hostel, Bruges, Belgium", area: "圣安娜区", priceCny: 360, priceHint: "约¥240–550", note: "17 世纪老建筑内的传奇啤酒吧青旅，氛围热烈且性价比高", lat: 51.2121, lng: 3.2351 },
        { tier: "舒适/连锁", name: "Martin's Brugge", query: "Martin's Brugge, Bruges, Belgium", area: "钟楼正后方", priceCny: 1180, priceHint: "约¥950–1,550", note: "距市集广场仅 50 米的比利时经典四星，位置无敌且隔音好", lat: 51.2076, lng: 3.2255 },
        { tier: "口碑精品", name: "Hotel Van Cleef", query: "Hotel Van Cleef, Bruges, Belgium", area: "格罗宁格运河畔", priceCny: 2650, priceHint: "约¥2,100–3,500", note: "前范克里夫公爵府邸改建，仅 16 间套房配临水私家露台", lat: 51.2099, lng: 3.2292 },
        { tier: "传奇奢华", name: "Hotel Dukes' Palace Bruges", query: "Hotel Dukes' Palace, Bruges, Belgium", area: "老城核心花园", priceCny: 3250, priceHint: "约¥2,600–4,800", note: "15 世纪勃艮第公爵行宫改建，佛兰德斯唯一五星级历史宫殿酒店", lat: 51.2089, lng: 3.2202 }
      ]
    },
    food: {
      budgetText: "华夫饼与炸薯条 ¥65–120 · 啤酒炖牛肉正餐 ¥220–400",
      dishes: [
        { name: "佛兰德斯啤酒炖牛肉 (Stoofvlees)", price: "€22–28", note: "比利时修道院黑啤与姜饼慢炖牛腩，配双炸牛油薯条与蛋黄酱" },
        { name: "白酒青口锅 (Mosselen met Friet)", price: "€24–32", note: "北海肥美青口贝配芹菜白葡萄酒蒸煮，一锅一人份量极足" },
        { name: "布鲁日手工松露巧克力与华夫饼", price: "€5–14", note: "认准布鲁日巧克力公会认证（Handmade in Bruges）工坊" }
      ],
      spots: [
        { name: "Brouwerij De Halve Maan", query: "Brouwerij De Halve Maan, Bruges, Belgium", type: "1856年地下输酒管百年酒厂餐厅", price: "人均€24–38", priceCny: 245, note: "布鲁日唯一仍在城中酿酒的老酒厂，喝现打 Brugse Zot 配啤酒炖牛肉", lat: 51.2024, lng: 3.2242 },
        { name: "The Chocolate Line", query: "The Chocolate Line, Bruges, Belgium", type: "米其林指南收录先锋巧克力名店", price: "人均€12–28", priceCny: 155, note: "传奇大师 Dominique Persoone 创立，培根、芥末与顶级可可产地夹心惊艳", lat: 51.2059, lng: 3.2226 },
        { name: "Chez Albert", query: "Chez Albert, Breidelstraat, Bruges, Belgium", type: "钟楼旁头号现烤列日华夫饼", price: "人均€6–10", priceCny: 62, note: "焦糖珍珠糖脆边现烤，浇热比利时黑巧酱与新鲜草莓", lat: 51.2084, lng: 3.2261 },
        { name: "De Vlaamsche Pot", query: "De Vlaamsche Pot, Bruges, Belgium", type: "地道佛兰德斯家常老馆", price: "人均€32–48", priceCny: 315, note: "隐藏在主街旁的口碑家庭老店，炖牛肉、白汁烩鸡 Waterzooi 极其正宗", lat: 51.2063, lng: 3.2206 },
        { name: "'t Brugs Beertje", query: "t Brugs Beertje, Bruges, Belgium", type: "三百款精酿传奇比利时啤酒吧", price: "人均€12–24", priceCny: 140, note: "1983 年开业的啤酒朝圣地，木质复古酒馆内尝遍全球稀有修道院啤酒", lat: 51.2067, lng: 3.2219 }
      ],
      tip: "远离市集广场（Markt）正对面专门招呼一日游团的露天高价餐厅，拐进两条巷子即可吃到更便宜且更正宗的炖牛肉。"
    }
  },
  tromso: {
    stay: {
      districts: [
        { name: "特罗姆瑟岛港口市中心 (Sentrum / Prostneset)", tag: "首推 · 极光团集合核心", why: "所有极光大巴、观鲸船与狗拉雪橇都在 Prostneset 港与主街发车，步行 5 分钟可达。" },
        { name: "特罗姆斯达伦海湾对岸 (Tromsdalen)", tag: "直望跨海大桥与大教堂", why: "紧邻北极大教堂与 Fjellheisen 缆车站，房价相对柔和且看港湾夜景绝美。" }
      ],
      avoid: "11 月至次年 3 月极光旺季全城一房难求，务必提前 3–5 个月订房；冬季冰面极滑，切勿选远离公交干线的半山腰民宿。",
      priceTiers: { budget: "¥850–1,450/晚", mid: "¥1,850–3,200/晚", luxury: "¥3,800–6,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Smarthotel Tromsø", query: "Smarthotel Tromso, Tromso, Norway", area: "市中心", priceCny: 980, priceHint: "约¥750–1,350", note: "紧凑极简的北欧高性价比智慧酒店，步行 3 分钟达主街 Storgata", lat: 69.6499, lng: 18.9533 },
        { tier: "舒适/连锁", name: "Radisson Blu Hotel Tromsø", query: "Radisson Blu Hotel, Tromso, Norway", area: "海港第一排", priceCny: 2100, priceHint: "约¥1,650–2,800", note: "几乎所有极光团与观鲸团的默认上车地标，顶楼桑拿房直望北极大教堂", lat: 69.6479, lng: 18.9592 },
        { tier: "口碑精品", name: "Clarion Hotel The Edge", query: "Clarion Hotel The Edge, Tromso, Norway", area: "南港口水面", priceCny: 2450, priceHint: "约¥1,950–3,400", note: "特罗姆瑟现代地标设计酒店，11 楼 Skybar 空中酒吧俯瞰冰海与峡湾", lat: 69.6462, lng: 18.9585 },
        { tier: "传奇奢华", name: "Home Hotel With", query: "Clarion Collection Hotel With, Tromso, Norway", area: "木质老码头", priceCny: 2850, priceHint: "约¥2,300–3,900", note: "直接立于北冰洋海港木栈上，含免费丰盛自助晚餐与下午华夫饼，高冷极地暖心之选", lat: 69.6484, lng: 18.9602 }
      ]
    },
    food: {
      budgetText: "驯鹿热狗与鱼饼 ¥110–180 · 北极海鲜正餐 ¥340–620",
      dishes: [
        { name: "北极驯鹿肉排 (Reindeer Steak)", price: "NOK 340–460", note: "低脂嫩滑的北极野生驯鹿肉，配越橘果酱、杜松子汁与根茎泥" },
        { name: "帝王蟹腿与北极鳕鱼 (King Crab & Skrei)", price: "NOK 320–580", note: "巴伦支海鲜活帝王蟹或冬季洄游野生北极鳕鱼，鲜甜弹牙" },
        { name: "挪威奶油海鲜浓汤 (Fiskesuppe)", price: "NOK 195–265", note: "三文鱼、白鱼与北极甜虾熬制，零下十度进门一碗瞬间回血" }
      ],
      spots: [
        { name: "Fiskekompaniet", query: "Fiskekompaniet, Tromso, Norway", type: "海港顶级北极海鲜殿堂", price: "人均NOK 550–850", priceCny: 460, note: "码头边米其林水准海鲜馆，冰镇生蚝拼盘、帝王蟹与挪威海鳌虾必尝", lat: 69.6474, lng: 18.9587 },
        { name: "Raketten Bar & Pølse", query: "Raketten Bar & Polse, Tromso, Norway", type: "1911年世界最小传奇热狗亭", price: "人均NOK 95–150", priceCny: 85, note: "主街广场百年木亭，围着篝火吃现烤驯鹿热狗配热红酒 Gløgg 氛围满分", lat: 69.6494, lng: 18.9562 },
        { name: "Full Steam Tromsø", query: "Full Steam, Tromso, Norway", type: "百年红色鱼厂改建海鲜博物馆餐厅", price: "人均NOK 350–520", priceCny: 295, note: "满墙渔业文物，招牌北极海鲜浓汤、腌鲸鱼肉与烟熏三文鱼极地道", lat: 69.6502, lng: 18.9616 },
        { name: "Ølhallen", query: "Olhallen, Tromso, Norway", type: "1928年全球最北精酿啤酒大厅", price: "人均NOK 130–220", priceCny: 115, note: "Mack 极地酒厂附属老酒馆，72 个拉杆现打挪威精酿，内有北极熊标本", lat: 69.6458, lng: 18.9537 },
        { name: "Bardus Bistro", query: "Bardus Bistro, Tromso, Norway", type: "北欧风味小酒馆与鸡尾酒吧", price: "人均NOK 420–650", priceCny: 360, note: "本地人最爱的温暖小酒馆，干鱼炖菜 Bacalao 与驯鹿心颇具巧思", lat: 69.6493, lng: 18.9529 }
      ],
      tip: "挪威物价高昂，若预算有限可订含免费自助晚餐的 Home Hotel（原 Clarion Collection）或去 Rema 1000 超市买北极甜虾与三文鱼自炊。"
    }
  },
  danang: {
    stay: {
      districts: [
        { name: "美溪海滩与安尚区 (My Khe Beach / An Thuong)", tag: "首推 · 漫长细沙与餐吧", why: "紧邻《福布斯》盛赞的绵长白沙滩，咖啡馆、海鲜排档与高颜值海景酒店云集。" },
        { name: "山茶半岛 (Son Tra Peninsula)", tag: "绝世私密野奢", why: "三面环海的热带雨林悬崖，拥有世界顶级建筑设计度假村，远离市区喧闹。" },
        { name: "汉江市区龙桥西岸 (Hai Chau)", tag: "市区美食与机场近邻", why: "距国际机场仅 10 分钟，汉市场、粉色大教堂与地道小吃步行即达。" }
      ],
      avoid: "非海滩第一排的新建工地周边偶尔有施工噪音，订美溪海滩酒店优先看近三个月住客评价确认周边无工地。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥450–980/晚", luxury: "¥2,200–6,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Rom Casa Hostel Da Nang", query: "Rom Casa Hostel, Da Nang, Vietnam", area: "美溪海滩安尚区", priceCny: 130, priceHint: "约¥85–220", note: "酷炫彩色集装箱叠搭泳池青旅，步行 5 分钟下海踏浪", lat: 16.0497, lng: 108.2458 },
        { tier: "舒适/连锁", name: "Sala Danang Beach Hotel", query: "Sala Danang Beach Hotel, Da Nang, Vietnam", area: "美溪海滩一线", priceCny: 540, priceHint: "约¥420–720", note: "极高性价比网红海景四星，25 层屋顶无边泳池直面美溪白沙与山茶半岛", lat: 16.0617, lng: 108.2454 },
        { tier: "口碑精品", name: "TIA Wellness Resort", query: "TIA Wellness Resort, Da Nang, Vietnam", area: "武元甲海滨大道", priceCny: 3450, priceHint: "约¥2,800–4,500", note: "全独栋私人泳池别墅且房价内含每日两次免费顶级水疗，身心疗愈标杆", lat: 16.0369, lng: 108.2528 },
        { tier: "传奇奢华", name: "InterContinental Danang Sun Peninsula Resort", query: "InterContinental Danang Sun Peninsula Resort, Da Nang, Vietnam", area: "山茶半岛私密海湾", priceCny: 4850, priceHint: "约¥3,800–7,500", note: "Bill Bensley 封神之作，黑白越式宫廷美学、悬空斗笠餐亭与私家白沙滩", lat: 16.1206, lng: 108.3052 }
      ]
    },
    food: {
      budgetText: "广南面与街头小吃 ¥25–45 · 现捞海鲜大餐 ¥120–240",
      dishes: [
        { name: "广南姜黄鸡肉虾面 (Mì Quảng)", price: "VND 40,000–60,000", note: "中越灵魂主食：姜黄宽米粉配大虾、鹌鹑蛋、烤芝麻米饼与少量浓郁高汤" },
        { name: "烤脆饼卷猪五花 (Bánh Tráng Cuốn Thịt Heo)", price: "VND 90,000–130,000", note: "两头肥中间瘦的白切五花肉卷米纸、生菜蘸发酵鳀鱼酱 Mắm Nêm" },
        { name: "炭烤海鲜与罗望子炒蟹", price: "VND 250,000–450,000", note: "美溪沿海大排档现挑活海鲜，蒜蓉烤生蚝、葱油扇贝极平价" }
      ],
      spots: [
        { name: "Be Man Seafood", query: "Hai San Be Man, Da Nang, Vietnam", type: "美溪海滩头号人气海鲜大排档", price: "人均VND 350,000–550,000", priceCny: 130, note: "十余年排队老牌海鲜场，明码标价池边现捞现秤，烤龙虾与椒盐皮皮虾鲜活", lat: 16.0772, lng: 108.2454 },
        { name: "Mi Quang Ba Mua", query: "Mi Quang Ba Mua, Da Nang, Vietnam", type: "岘港国民广南面老字号", price: "人均VND 55,000–85,000", priceCny: 22, note: "本地妇孺皆知的老品牌，虾肉蛙肉鸡肉广南面与新鲜香草盆极其地道", lat: 16.0706, lng: 108.2219 },
        { name: "Banh Xeo Ba Duong", query: "Banh Xeo Ba Duong, Da Nang, Vietnam", type: "深巷四十年越式煎饼名店", price: "人均VND 80,000–130,000", priceCny: 32, note: "藏在窄巷尽头的脆皮大虾煎饼与炭烤香茅肉串（Nem Lụi），花生肝酱秘汁封神", lat: 16.0537, lng: 108.2165 },
        { name: "Madame Lan Restaurant", query: "Madame Lan Restaurant, Da Nang, Vietnam", type: "汉江畔米其林必比登花园餐厅", price: "人均VND 250,000–380,000", priceCny: 92, note: "灯笼庭院环境优雅，一站品尝中越与全越经典菜肴，宴客家庭皆宜", lat: 16.0764, lng: 108.2233 },
        { name: "Con Market", query: "Con Market, Da Nang, Vietnam", type: "本地人最爱的烟火美食市场", price: "人均VND 40,000–80,000", priceCny: 18, note: "比汉市场更接地气，牛油果冰淇淋（Kem Bơ）、鱼饼米粉与甘蔗汁超便宜", lat: 16.0686, lng: 108.2145 }
      ],
      tip: "在美溪海鲜排档点活海鲜前，务必盯紧过秤单价与公斤数并在点菜单签字确认；每周六、周日晚 21:00 龙桥有喷火喷水表演。"
    }
  },
  male: {
    stay: {
      districts: [
        { name: "马累主岛与呼鲁马累 (Malé / Hulhumalé)", tag: "首推 · 过夜中转与市井体验", why: "晚班机抵达后次日再上水飞/快艇的理想中转站，呼鲁马累人工岛沙滩洁净新酒店多。" },
        { name: "马累环礁奢华一岛一酒店 (North / South Malé Atoll)", tag: "终极水上屋度假", why: "距马累机场仅 15–45 分钟快艇直达，免去漫长水飞转机即可独享果冻海与珊瑚礁。" },
        { name: "马富士居民岛 (Maafushi)", tag: "穷游跳岛天花板", why: "距马累 35 分钟快艇，平价出海看鲸鲨、魔鬼鱼与护士鲨，预算仅度假岛五分之一。" }
      ],
      avoid: "马累主岛极度拥挤且居民岛严格禁酒与限制比基尼（仅指定 Bikini Beach 可穿）；预订外岛酒店务必算上往返水飞/快艇费（常达 $250–$900/人）及 27.6% 税费。",
      priceTiers: { budget: "¥450–850/晚(居民岛)", mid: "¥1,600–3,200/晚(中转/四星)", luxury: "¥6,500–25,000+/晚(度假岛)" },
      hotels: [
        { tier: "经济/青旅", name: "Kaani Palm Beach", query: "Kaani Palm Beach, Maafushi, Maldives", area: "马富士居民岛海滩", priceCny: 680, priceHint: "约¥520–950", note: "居民岛最高楼海景酒店，配无边泳池与高性价比出海浮潜船队", lat: 3.9442, lng: 73.4905 },
        { tier: "舒适/连锁", name: "JEN Maldives Malé by Shangri-La", query: "JEN Maldives Male by Shangri-La, Male, Maldives", area: "马累码头核心", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "香格里拉旗下马累最佳中转酒店，机场快艇 7 分钟直达，顶楼泳池眺望印度洋", lat: 4.1786, lng: 73.5113 },
        { tier: "口碑精品", name: "Baros Maldives", query: "Baros Maldives, North Male Atoll, Maldives", area: "北马累环礁（快艇25分钟）", priceCny: 6800, priceHint: "约¥5,500–9,500", note: "马尔代夫经典顶级浮潜蜜月岛，拥有标志性灯塔水上餐厅与绝佳环岛珊瑚屋礁", lat: 4.2845, lng: 73.4272 },
        { tier: "传奇奢华", name: "Waldorf Astoria Maldives Ithaafushi", query: "Waldorf Astoria Maldives Ithaafushi, South Male Atoll, Maldives", area: "南马累环礁（游艇45分钟）", priceCny: 16500, priceHint: "约¥13,500–28,000", note: "印度洋顶奢标杆，全超大泳池水上别墅配鸟巢树屋餐厅 Terra 与私人游艇接送", lat: 3.9882, lng: 73.3761 }
      ]
    },
    food: {
      budgetText: "马累茶馆与短食 ¥40–80 · 度假岛正餐 ¥450–1,200",
      dishes: [
        { name: "马尔代夫金枪鱼椰蓉早餐 (Mas Huni)", price: "MVR 55–95", note: "熏金枪鱼丝拌鲜椰蓉、红洋葱与青柠辣椒，配现烙薄饼 Roshi，国民灵魂早餐" },
        { name: "清汤金枪鱼鱼汤 (Garudhiya)", price: "MVR 80–130", note: "印度洋鲜金枪鱼清炖，配米饭、青柠、干辣椒与脆洋葱" },
        { name: "本地茶馆短食拼盘 (Hedhikaa)", price: "MVR 25–50", note: "金枪鱼咖喱炸球（Bajiya / Gulha）配浓甜红茶，傍晚茶馆文化核心" }
      ],
      spots: [
        { name: "Seagull Cafe House", query: "Seagull Cafe House, Male, Maldives", type: "马累最受欢迎花园老牌餐厅", price: "人均MVR 180–300", priceCny: 115, note: "树荫庭院清凉舒适，自制热带手工冰淇淋、金枪鱼意面与地道 Mas Huni 必试", lat: 4.1753, lng: 73.5122 },
        { name: "Sala Thai Restaurant", query: "Sala Thai Restaurant, Male, Maldives", type: "马累口碑泰式与海鲜老馆", price: "人均MVR 280–450", priceCny: 175, note: "马累少有的优雅正餐庭院，酸辣海鲜冬阴功与咖喱蟹出品极稳", lat: 4.1769, lng: 73.5142 },
        { name: "Malé Fish Market", query: "Male Fish Market, Male, Maldives", type: "印度洋金枪鱼拍卖鱼市", price: "免费参观/周边小吃¥30", priceCny: 30, note: "下午 15:00 渔船归港最为壮观，满地巨型黄鳍金枪鱼与鲣鱼现切，旁有果蔬市场", lat: 4.1783, lng: 73.5071 },
        { name: "The Lighthouse Restaurant at Baros", query: "The Lighthouse Restaurant, Baros Maldives, Maldives", type: "标志性帆篷水上高端餐厅", price: "人均$130–200", priceCny: 1150, note: "马尔代夫最具代表性的海上地标餐厅，夜观鳐鱼与幼鲨游弋栈桥下吃龙虾", lat: 4.2852, lng: 73.4281 }
      ],
      tip: "马尔代夫严禁携带任何含酒精饮品或猪肉制品入境（机场海关开箱全检）；上度假岛建议根据酒水消费习惯提前比价「一价全包 AI」与「早晚餐 HB」。"
    }
  },
  abudhabi: {
    stay: {
      districts: [
        { name: "萨迪亚特岛 (Saadiyat Island)", tag: "首推 · 卢浮宫与白沙滩", why: "阿布扎比卢浮宫与绝美天然白沙滩（野生海豚与玳瑁栖息）所在，海滨度假质感碾压迪拜。" },
        { name: "海滨大道西段 (Corniche West)", tag: "酋长皇宫与城市天际线", why: "紧邻酋长皇宫、总统府 Qasr Al Watan 与波斯湾长廊，经典城市地标尽收眼底。" },
        { name: "亚斯岛 (Yas Island)", tag: "乐园与 F1 赛车核心", why: "法拉利世界、海洋世界与华纳兄弟乐园齐聚，亲子与车迷首选。" }
      ],
      avoid: "夏季（5–9 月）白天气温常破 45℃，选酒店务必看室内冷气泳池或直连商场/室内景点接驳车；打车比公交通勤效率高得多。",
      priceTiers: { budget: "¥450–800/晚", mid: "¥1,150–2,200/晚", luxury: "¥3,200–7,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Premier Inn Abu Dhabi Capital Centre", query: "Premier Inn Abu Dhabi Capital Centre, Abu Dhabi, UAE", area: "会展中心/近大清真寺", priceCny: 460, priceHint: "约¥350–620", note: "车程 10 分钟即达谢赫扎耶德大清真寺，干净稳妥带屋顶泳池", lat: 24.4216, lng: 54.4382 },
        { tier: "舒适/连锁", name: "Southern Sun Abu Dhabi", query: "Southern Sun Abu Dhabi, Abu Dhabi, UAE", area: "市中心游客俱乐部区", priceCny: 780, priceHint: "约¥620–1,050", note: "高口碑商务四星，配屋顶泳池与老牌牛排馆 The Foundry", lat: 24.4979, lng: 54.3746 },
        { tier: "口碑精品", name: "Saadiyat Rotana Resort & Villas", query: "Saadiyat Rotana Resort & Villas, Abu Dhabi, UAE", area: "萨迪亚特天然白沙滩", priceCny: 2450, priceHint: "约¥1,950–3,500", note: "9 公里原始细沙海滩、距阿布扎比卢浮宫仅 10 分钟车程的度假首选", lat: 24.5446, lng: 54.4423 },
        { tier: "传奇奢华", name: "Emirates Palace Mandarin Oriental", query: "Emirates Palace Mandarin Oriental, Abu Dhabi, UAE", area: "海滨大道西端", priceCny: 4650, priceHint: "约¥3,600–7,200", note: "造价 30 亿美元的金箔穹顶酋长皇宫酒店，现由文华东方运营，私家海湾与金箔卡布奇诺传奇", lat: 24.4616, lng: 54.3173 }
      ]
    },
    food: {
      budgetText: "沙威玛与黎巴嫩小吃 ¥55–110 · 阿联酋传统正餐 ¥180–360",
      dishes: [
        { name: "阿联酋香料焖羊饭 (Lamb Machboos)", price: "AED 65–110", note: "黑柠檬、豆蔻与藏红花慢焖羊肉与印度香米，酋长国灵魂国菜" },
        { name: "阿拉伯椰枣蜂蜜脆球 (Luqaimat)", price: "AED 28–45", note: "外酥内软炸面球淋浓稠椰枣糖浆（Dibs）与白芝麻，配阿拉伯豆蔻咖啡" },
        { name: "骆驼奶拿铁与金箔卡布奇诺", price: "AED 45–95", note: "酋长皇宫大堂与本土茶馆特色，仪式感十足" }
      ],
      spots: [
        { name: "Al Mrzab Traditional Restaurant", query: "Al Mrzab Restaurant, Abu Dhabi, UAE", type: "本地人认可的地道阿联酋老馆", price: "人均AED 80–130", priceCny: 210, note: "机场路上的传统菜标杆，香料焖羊、海鲜焖饭与现烤脆饼份量扎实", lat: 24.4586, lng: 54.3822 },
        { name: "Erth Restaurant", query: "Erth Restaurant, Qasr Al Hosn, Abu Dhabi, UAE", type: "米其林一星现代阿联酋料理", price: "人均AED 220–360", priceCny: 560, note: "位于古堡 Qasr Al Hosn 旁，以极简沙漠美学重塑贝都因与波斯湾古法佳肴", lat: 24.4822, lng: 54.3547 },
        { name: "Beirut Sur Mer", query: "Beirut Sur Mer, Saadiyat Island, Abu Dhabi, UAE", type: "萨迪亚特海滩米其林必比登黎巴嫩菜", price: "人均AED 150–230", priceCny: 370, note: "马姆沙海滨绝美粉彩露台，鹰嘴豆泥、炭烤羊肉串与开心果棉花糖冰糕极赞", lat: 24.5356, lng: 54.4052 },
        { name: "Episodes at Emirates Palace", query: "Emirates Palace Mandarin Oriental, Abu Dhabi, UAE", type: "酋长皇宫24K金箔咖啡与甜品沙龙", price: "人均AED 110–190", priceCny: 290, note: "无需入住也能打卡皇宫金穹顶，品标志性 24K 金箔卡布奇诺与骆驼奶冰淇淋", lat: 24.4616, lng: 54.3173 },
        { name: "Mina Fish Market", query: "Mina Fish Market, Abu Dhabi, UAE", type: "扎耶德港全新海鲜鱼市与现加工区", price: "人均AED 75–130", priceCny: 200, note: "一楼亲选波斯湾大虾、石斑与海蟹，旁边烧烤摊现场香料炭烤", lat: 24.5198, lng: 54.3796 }
      ],
      tip: "参观谢赫扎耶德大清真寺需提前官网免费预约入场二维码，男女皆须长袖长裤且女性包头（现场严查不可露脚踝或穿紧身衣）。"
    }
  },
  tashkent: {
    stay: {
      districts: [
        { name: "阿米尔帖木儿广场与百老汇街区 (Amir Timur Square)", tag: "首推 · 地铁与树荫核心", why: "乌兹别克斯坦饭店、地铁交汇站与现代咖啡餐馆集中，去高铁站与各苏联美学地铁站最顺。" },
        { name: "米拉巴德与塔什干城 (Mirobod / Tashkent City)", tag: "高端酒店与高铁便利", why: "近北火车站（往返撒马尔罕高铁始发站），街区宽敞整洁。" }
      ],
      avoid: "在乌兹别克斯坦每次退房务必向酒店索取并妥善保管「官方住宿登记条（Registration Slip）」，出境边检偶尔抽查；打车下载 Yandex Go 避免路边乱叫价。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥520–1,050/晚", luxury: "¥1,450–2,800/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Topchan Hostel", query: "Topchan Hostel, Tashkent, Uzbekistan", area: "米拉巴德区", priceCny: 160, priceHint: "约¥100–280", note: "中亚背包客界传奇青旅，院落配传统乌兹别克凉榻 Topchan 与免费早餐", lat: 41.2856, lng: 69.2869 },
        { tier: "舒适/连锁", name: "Hotel Uzbekistan", query: "Hotel Uzbekistan, Tashkent, Uzbekistan", area: "阿米尔帖木儿广场正东", priceCny: 540, priceHint: "约¥420–720", note: "1974 年落成的苏联现代主义建筑图腾，镂空蜂巢外立面极具时代史诗感", lat: 41.3118, lng: 69.2831 },
        { tier: "口碑精品", name: "Lotte City Hotel Tashkent Palace", query: "Lotte City Hotel Tashkent Palace, Tashkent, Uzbekistan", area: "纳沃伊歌剧院正对面", priceCny: 1280, priceHint: "约¥1,000–1,650", note: "1958 年新古典历史建筑，中庭泳池花园与顶楼露台直面大剧院喷泉", lat: 41.3094, lng: 69.2699 },
        { tier: "传奇奢华", name: "Hyatt Regency Tashkent", query: "Hyatt Regency Tashkent, Tashkent, Uzbekistan", area: "纳沃伊国家图书馆旁", priceCny: 1950, priceHint: "约¥1,550–2,600", note: "塔什干国际奢华标杆，房间宽敞、服务极稳且配恒温泳池与高空酒廊", lat: 41.3177, lng: 69.2772 }
      ]
    },
    food: {
      budgetText: "手抓饭与烤包子 ¥30–55 · 中亚正餐宴席 ¥90–180",
      dishes: [
        { name: "塔什干婚礼大锅抓饭 (Toy Oshi / Plov)", price: "UZS 45,000–65,000", note: "黄红胡萝卜、鹰嘴豆、葡萄干、马肠与嫩牛肉巨锅柴火焖制，中午开锅最香" },
        { name: "馕坑现烤羊肉包子 (Samsa)", price: "UZS 12,000–22,000", note: "酥皮包手切肥瘦羊丁与洋葱，贴泥炉壁烤至焦香爆汁" },
        { name: "红烧手拉面与炭烤羊肉串 (Lagman & Shashlik)", price: "UZS 35,000–65,000", note: "筋道手工粗面配番茄羊肉浇头，配孜然焦香炭烤肉串与醋腌洋葱" }
      ],
      spots: [
        { name: "Besh Qozon Central Asian Plov Center", query: "Besh Qozon, Tashkent, Uzbekistan", type: "中亚抓饭终极圣殿", price: "人均UZS 65,000–100,000", priceCny: 48, note: "塔什干电视塔旁，五口直径两米巨锅同时柴火现焖，每日卖出数千份，务必 11:30–14:00 间赶早去", lat: 41.3478, lng: 69.2862 },
        { name: "Chorsu Bazaar", query: "Chorsu Bazaar, Tashkent, Uzbekistan", type: "千年蓝顶丝路大巴扎与美食棚", price: "人均UZS 40,000–75,000", priceCny: 32, note: "绿松石巨型穹顶下买甜瓜干果，外侧炭烟缭绕的美食区现吃烤串、烤包子与马肠", lat: 41.3267, lng: 69.2351 },
        { name: "Afsona", query: "Afsona Restaurant, Tashkent, Uzbekistan", type: "新派乌兹别克美学餐厅", price: "人均UZS 180,000–280,000", priceCny: 130, note: "精致现代演绎中亚经典菜肴，石榴沙拉、烤羊排与传统甜点环境服务俱佳", lat: 41.3025, lng: 69.2725 },
        { name: "Caravan", query: "Caravan Restaurant, Tashkent, Uzbekistan", type: "传统陶艺庭院人气老馆", price: "人均UZS 170,000–260,000", priceCny: 120, note: "满墙丝路彩盘与葡萄架庭院，手工饺子、烤肉拼盘与格鲁吉亚红酒口碑极稳", lat: 41.2981, lng: 69.2591 }
      ],
      tip: "Besh Qozon 抓饭中心中午 12 点是高潮，下午 3 点后常售罄；塔什干地铁如今允许拍照，单程票仅约 1 元人民币，务必留出两小时专门刷苏联艺术站点。"
    }
  },
  guanajuato: {
    stay: {
      districts: [
        { name: "联合花园老城核心 (Jardín de la Unión / Centro)", tag: "首推 · 彩色山城与夜巡乐队", why: "华雷斯剧院、圣母大教堂、接吻巷与地下隧道入口步行全覆盖，夜晚听街头流浪乐队最方便。" },
        { name: "皮皮拉山坡观景带 (Cerro de San Miguel)", tag: "俯瞰彩色积木全景", why: "推窗即是《寻梦环游记》原型般的满山彩屋灯火，清幽出片但上下坡需乘缆车或打车。" }
      ],
      avoid: "老城几乎全是陡峭石阶与单行地下隧道，自驾切勿硬开进老城中心（停外围停车场）；预订半山民宿务必问清拖行李需要爬多少级台阶。",
      priceTiers: { budget: "¥200–380/晚", mid: "¥580–1,200/晚", luxury: "¥1,600–3,200/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Casa de Dante", query: "Casa de Dante, Guanajuato, Mexico", area: "圣帕斯托拉山坡", priceCny: 260, priceHint: "约¥180–380", note: "色彩明快的艺术山坡客栈，露台可俯瞰整座彩色老城黄昏", lat: 21.0156, lng: -101.2512 },
        { tier: "舒适/连锁", name: "Hotel Boutique 1850", query: "Hotel Boutique 1850, Guanajuato, Mexico", area: "联合花园正对面", priceCny: 1180, priceHint: "约¥920–1,550", note: "黄金 C 位历史建筑，法式摩登客房配直望圣母大教堂穹顶的屋顶酒吧", lat: 21.0161, lng: -101.2528 },
        { tier: "口碑精品", name: "Edelmira Hotel Boutique", query: "Edelmira Hotel Boutique, Guanajuato, Mexico", area: "联合花园旁", priceCny: 1350, priceHint: "约¥1,050–1,800", note: "两百年老宅改建，保留古老地下砖拱温水泳池与雅致露台", lat: 21.0168, lng: -101.2523 },
        { tier: "传奇奢华", name: "Villa María Cristina", query: "Villa Maria Cristina, Guanajuato, Mexico", area: "帕塞奥德拉普雷萨林荫道", priceCny: 2850, priceHint: "约¥2,200–4,200", note: "罗莱夏朵成员，19 世纪法国新古典庄园、静谧泳池与顶级水疗殿堂", lat: 21.0087, lng: -101.2421 }
      ]
    },
    food: {
      budgetText: "市场玉米卷与矿工卷 ¥35–65 · 露台墨西哥正餐 ¥120–240",
      dishes: [
        { name: "瓜纳华托矿工卷 (Enchiladas Mineras)", price: "MXN 120–170", note: "瓜州第一名菜：瓜希约红椒酱炸玉米饼裹新鲜白奶酪，配煎土豆丁、胡萝卜与烤鸡腿" },
        { name: "酸辣脆猪皮与酸橙冷汤 (Guacamaya)", price: "MXN 45–65", note: "硬面包夹炸酥脆猪皮（Chicharrón）、鳄梨与现熬番茄辣椒碎，本地街头魂" },
        { name: "手工龙舌兰梅斯卡尔配莫雷酱鸡", price: "MXN 180–260", note: "数十种香料与可可慢熬醇厚酱汁配鸡肉或鸭肉" }
      ],
      spots: [
        { name: "Mercado Hidalgo", query: "Mercado Hidalgo, Guanajuato, Mexico", type: "1910年法国铸铁穹顶中央市场", price: "人均MXN 80–140", priceCny: 42, note: "埃菲尔铁塔风格铁艺市场，一楼吃现摊 Enchiladas Mineras、炖牛肚汤与鲜榨汁", lat: 21.0181, lng: -101.2564 },
        { name: "Casa Mercedes", query: "Casa Mercedes, Guanajuato, Mexico", type: "山城传奇传统墨西哥名厨私房菜", price: "人均MXN 380–580", priceCny: 180, note: "隐于半山庭院的家族名馆，手工酿椒（Chiles en Nogada）与鸭肉莫雷酱公认全城最佳", lat: 21.0112, lng: -101.2468 },
        { name: "Mestizo", query: "Mestizo Restaurant, Guanajuato, Mexico", type: "帕塞奥林荫道精致新派墨餐", price: "人均MXN 320–480", priceCny: 150, note: "本地食客高分推崇，炭烤章鱼、牛骨髓塔可与酸橙龙舌兰特调极稳", lat: 21.0102, lng: -101.2454 },
        { name: "Café Tal", query: "Cafe Tal, Guanajuato, Mexico", type: "本地独立烘焙精品咖啡馆", price: "人均MXN 70–130", priceCny: 38, note: "墨西哥本土单品手冲豆与肉桂陶罐咖啡（Café de Olla），露台坐看老城发呆", lat: 21.0109, lng: -101.2462 },
        { name: "Truco 7", query: "Truco 7, Guanajuato, Mexico", type: "市中心平价文艺家常老馆", price: "人均MXN 150–230", priceCny: 72, note: "满墙艺术海报，平价丰盛的矿工卷、仙人掌汤与每日特价午市套餐", lat: 21.0169, lng: -101.2537 }
      ],
      tip: "日落前 40 分钟乘皮皮拉纪念碑缆车（Funicular）上山看日落与全城彩屋亮灯，晚上 20:00 回到华雷斯剧院前可参加穿中世纪袍服的大学生街头吟游乐队夜游（Callejoneada）。"
    }
  },
  bogota: {
    stay: {
      districts: [
        { name: "查皮内罗与美食区 (Zona G / Zona T / Parque 93)", tag: "首推 · 安全时髦与美食高地", why: "波哥大最安全绿树成荫的红砖富人区，南美五十佳餐厅、精品咖啡与设计酒店全聚于此。" },
        { name: "坎德拉里亚殖民老城 (La Candelaria)", tag: "博物馆与街头涂鸦核心", why: "黄金博物馆、博特罗博物馆与玻利瓦尔广场步行即达，但夜间冷清建议天黑后打车出入。" }
      ],
      avoid: "坎德拉里亚老城与圣菲区天黑后人烟稀少易生抢劫，务必遵守哥伦比亚铁律「No dar papaya（不显财不低头在街角滑手机）」，夜间长距离全用 Uber。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥580–1,250/晚", luxury: "¥1,650–3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina La Candelaria Bogota", query: "Selina La Candelaria, Bogota, Colombia", area: "坎德拉里亚老城", priceCny: 240, priceHint: "约¥140–420", note: "历史殖民庭院改建的潮流青旅兼私人套房，共享办公与庭院社交极佳", lat: 4.5968, lng: -74.0736 },
        { tier: "舒适/连锁", name: "Click Clack Hotel Bogotá", query: "Click Clack Hotel, Bogota, Colombia", area: "93号公园旁", priceCny: 880, priceHint: "约¥680–1,180", note: "波哥大最具先锋玩味的本土设计酒店，顶楼酒吧俯瞰安第斯山麓", lat: 4.6778, lng: -74.0488 },
        { tier: "口碑精品", name: "Hotel de la Opera", query: "Hotel de la Opera, Bogota, Colombia", area: "老城科隆剧院旁", priceCny: 980, priceHint: "约¥780–1,350", note: "老城最高规格历史殖民精品馆，顶楼露台餐厅直望蒙塞拉特圣山", lat: 4.5969, lng: -74.0748 },
        { tier: "传奇奢华", name: "Four Seasons Hotel Casa Medina Bogotá", query: "Four Seasons Hotel Casa Medina, Bogota, Colombia", area: "Zona G 美食区核心", priceCny: 2850, priceHint: "约¥2,200–4,200", note: "1946 年西班牙殖民砖木历史宅邸，壁炉客房配中庭玻璃餐厅，波哥大绝对顶奢", lat: 4.6541, lng: -74.0558 }
      ]
    },
    food: {
      budgetText: "市场热带水果与烤玉米饼 ¥35–65 · 顶级南美餐厅 ¥160–420",
      dishes: [
        { name: "波哥大三薯鸡肉浓汤 (Ajiaco Santafereño)", price: "COP 32,000–48,000", note: "三种安第斯本土土豆、嫩鸡丝、甜玉米与古阿斯卡香草熬制，配牛油果、酸奶油与酸豆" },
        { name: "热可可泡鲜奶酪 (Chocolate Santafereño)", price: "COP 14,000–22,000", note: "波哥大传统早餐奇观：把整块软白奶酪丢进滚烫可可里融化拉丝配甜面包" },
        { name: "安第斯高海拔精品手冲咖啡", price: "COP 12,000–20,000", note: "世界顶级阿拉比卡原产地，现烘现冲花果调性惊艳" }
      ],
      spots: [
        { name: "La Puerta Falsa", query: "La Puerta Falsa, Bogota, Colombia", type: "1816年两百年传奇老店", price: "人均COP 28,000–45,000", priceCny: 65, note: "玻利瓦尔广场旁窄门老铺，必点热可可泡奶酪、玉米叶蒸肉粽 Tamal 与 Ajiaco 鸡汤", lat: 4.5985, lng: -74.0751 },
        { name: "Leo", query: "Restaurante Leo, Bogota, Colombia", type: "拉美五十佳顶级生态主厨餐厅", price: "人均COP 480,000–650,000", priceCny: 950, note: "名厨 Leonor Espinosa 以亚马逊与安第斯野生食材谱写哥伦比亚生物多样性品鉴宴", lat: 4.6499, lng: -74.0566 },
        { name: "El Chato", query: "El Chato, Bogota, Colombia", type: "拉美五十佳前列新派小酒馆", price: "人均COP 180,000–320,000", priceCny: 420, note: "Chapinero 区超级人气名店，鸡心脆饼、蟹肉玉米饼与时令本土发酵风味惊艳", lat: 4.6496, lng: -74.0609 },
        { name: "Plaza de Mercado de Paloquemao", query: "Plaza de Mercado de Paloquemao, Bogota, Colombia", type: "波哥大最大花果与烟火市场", price: "人均COP 25,000–50,000", priceCny: 65, note: "一次尝遍释迦、树番茄、火参果等几十种哥伦比亚奇珍水果与现烤芝士球 Pandebono", lat: 4.6164, lng: -74.0853 },
        { name: "Andrés D.C.", query: "Andres DC, Zona T, Bogota, Colombia", type: "四层魔幻现实主义烤肉狂欢餐厅", price: "人均COP 110,000–180,000", priceCny: 240, note: "按天堂人间地狱分层的视觉奇观餐厅，炭烤牛排配拉丁现场乐队气氛炸裂", lat: 4.6669, lng: -74.0545 }
      ],
      tip: "波哥大海拔高达 2,640 米且常年微凉多阵雨，第一天避免剧烈运动并随身带轻薄外套与雨伞。"
    }
  },
  tahiti: {
    stay: {
      districts: [
        { name: "帕皮提西海岸法阿与普纳奥亚 (Faa'a / Punaauia)", tag: "首推 · 泻湖日落望茉莉雅岛", why: "大溪地主岛最优美的泻湖海岸线，傍晚直望茉莉雅岛火山剪影，去机场与渡轮仅 15 分钟。" },
        { name: "帕皮提市区海滨 (Papeete Waterfront)", tag: "转机与外岛渡轮枢纽", why: "距大溪地集市、Vaiete 美食餐车广场与赴茉莉雅岛快船码头步行即达。" }
      ],
      avoid: "帕皮提主岛并非传统意义上的白沙水上屋天堂（多黑沙滩），仅建议住 1–2 晚过渡，将主要预算留给 30 分钟船程的茉莉雅岛（Moorea）或波拉波拉岛（Bora Bora）。",
      priceTiers: { budget: "¥750–1,300/晚", mid: "¥1,850–3,200/晚", luxury: "¥3,800–7,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Mahana Lodge Hostel & Backpacker", query: "Mahana Lodge Hostel, Papeete, Tahiti, French Polynesia", area: "帕皮提市中心", priceCny: 480, priceHint: "约¥320–720", note: "干净整洁的平价旅舍，步行 5 分钟可达茉莉雅岛渡轮码头与中央市场", lat: -17.5396, lng: -149.5698 },
        { tier: "舒适/连锁", name: "Hotel Tahiti Nui", query: "Hotel Tahiti Nui, Papeete, Tahiti, French Polynesia", area: "帕皮提老城核心", priceCny: 1650, priceHint: "约¥1,350–2,150", note: "转机或商务过渡极佳，步行 5 分钟逛帕皮提市场与傍晚餐车夜市", lat: -17.5378, lng: -149.5665 },
        { tier: "口碑精品", name: "Te Moana Tahiti Resort", query: "Te Moana Tahiti Resort, Punaauia, Tahiti, French Polynesia", area: "普纳奥亚泻湖边", priceCny: 2650, priceHint: "约¥2,150–3,400", note: "全套房带厨房配置，无边泳池直面绝美茉莉雅岛日落与珊瑚礁浮潜点", lat: -17.5844, lng: -149.6152 },
        { tier: "传奇奢华", name: "InterContinental Tahiti Resort & Spa", query: "InterContinental Tahiti Resort & Spa, Faaa, Tahiti, French Polynesia", area: "法阿泻湖半岛", priceCny: 4100, priceHint: "约¥3,300–6,200", note: "主岛最具传奇色彩的奢华泻湖度假村，拥有主岛罕见的水上屋、天然珊瑚鱼塘与草裙舞晚宴", lat: -17.5686, lng: -149.6184 }
      ]
    },
    food: {
      budgetText: "夜市餐车 Roulottes ¥120–200 · 泻湖法式海鲜正餐 ¥360–650",
      dishes: [
        { name: "大溪地椰奶酸柠生金枪鱼 (Poisson Cru)", price: "XPF 1,800–2,800", note: "法属波利尼西亚国菜：现捕蓝鳍或黄鳍金枪鱼生切配鲜椰浆、青柠、黄瓜与番茄" },
        { name: "焦糖烤鲯鳅鱼排配香草酱 (Mahi-Mahi à la Vanille)", price: "XPF 2,800–3,900", note: "大溪地顶级黑香草荚慢熬奶油酱浇香煎白身海鱼，南太法餐巅峰" },
        { name: "大溪地中式炒面与烤牛排餐车菜 (Chao Men)", price: "XPF 1,500–2,200", note: "受百年客家人移民文化影响，份量巨足的镬气炒面配生鱼色拉是当地国民晚餐" }
      ],
      spots: [
        { name: "Place Vaiete Roulottes", query: "Place Vaiete, Papeete, Tahiti, French Polynesia", type: "帕皮提海滨传奇美食餐车夜市", price: "人均XPF 1,800–3,000", priceCny: 165, note: "每晚 18:00 后开张，十余辆彩色餐车现做生金枪鱼、法式可丽饼与铁板牛排，最接地气又省钱", lat: -17.5376, lng: -149.5706 },
        { name: "Marché de Papeete", query: "Marche de Papeete, Papeete, Tahiti, French Polynesia", type: "百年中央市场与大溪地黑珍珠集市", price: "人均XPF 1,000–2,000", priceCny: 100, note: "清晨 5 点起最热闹，一楼现吃生鱼便当、热带果切与法棍，二楼买手工椰子油与香草荚", lat: -17.5393, lng: -149.5685 },
        { name: "Le Lotus Restaurant", query: "Le Lotus Restaurant, InterContinental Tahiti, French Polynesia", type: "水上栈桥顶奢法式波利尼西亚餐厅", price: "人均XPF 7,500–11,000", priceCny: 610, note: "建在泻湖白沙之上，三星名厨顾问菜单，香草煎鹅肝配大溪地蓝虾浪漫极致", lat: -17.5675, lng: -149.6194 },
        { name: "L'O à la Bouche", query: "L'O a la Bouche, Papeete, Tahiti, French Polynesia", type: "帕皮提口碑第一法式小酒馆", price: "人均XPF 5,500–8,500", priceCny: 460, note: "本地法籍食客私藏名店，鸭胸配大溪地菠萝与鲜金枪鱼鞑靼出品极其细腻", lat: -17.5425, lng: -149.5714 }
      ],
      tip: "大溪地法棍在法属领地受补贴仅需约 60 XPF（不足 4 元人民币），超市买法棍、奶酪加一盒新鲜 Poisson Cru 就是超棒的泻湖野餐。"
    }
  },
  baku: {
    stay: {
      districts: [
        { name: "巴库内城与喷泉广场 (Icherisheher / Nizami St)", tag: "首推 · 丝路古城与步行街", why: "少女塔、希尔万沙宫与里海大道全步行可达，欧亚交汇的巴黎风石砌街区夜间灯光迷人。" },
        { name: "火焰塔高地与里海滨海大道 (Baku Boulevard)", tag: "全景天际线奢华带", why: "俯瞰里海海湾与流光溢彩的火焰塔夜景，顶级国际五星集中。" }
      ],
      avoid: "机场打车务必使用 Bolt 软件（进城仅约 15–20 AZN），避开接机大厅主动拉客的紫红色高价黑车。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥680–1,350/晚", luxury: "¥1,800–4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Sahil Hostel & Hotel", query: "Sahil Hostel & Hotel, Baku, Azerbaijan", area: "里海滨海大道旁", priceCny: 210, priceHint: "约¥120–340", note: "巴库人气最高设计青旅与经济房，步行 3 分钟达海滨公园与地铁站", lat: 40.3717, lng: 49.8453 },
        { tier: "舒适/连锁", name: "Merchant Baku", query: "Merchant Baku, Baku, Azerbaijan", area: "内城外缘核心", priceCny: 980, priceHint: "约¥780–1,350", note: "1858 年里海航运公司旧址改建，复古黄铜与艺术装饰风格极具格调", lat: 40.3694, lng: 49.8396 },
        { tier: "口碑精品", name: "Dinamo Hotel Baku", query: "Dinamo Hotel Baku, Baku, Azerbaijan", area: "市中心林荫街", priceCny: 1650, priceHint: "约¥1,300–2,200", note: "1930 年代构成主义运动俱乐部蜕变的奢华精品馆，复古罗马式泳池惊艳", lat: 40.3736, lng: 49.8492 },
        { tier: "传奇奢华", name: "Four Seasons Hotel Baku", query: "Four Seasons Hotel Baku, Baku, Azerbaijan", area: "内城正对里海大道", priceCny: 3450, priceHint: "约¥2,800–5,200", note: "法式美术学院风格海滨宫殿，高挑空泳池与绝佳内城景观冠绝高加索", lat: 40.3636, lng: 49.8364 },
        { tier: "传奇奢华", name: "Fairmont Baku, Flame Towers", query: "Fairmont Baku Flame Towers, Baku, Azerbaijan", area: "火焰塔地标内", priceCny: 2350, priceHint: "约¥1,850–3,200", note: "直接住进阿塞拜疆国家地标火焰塔，落地窗俯瞰全城与里海全景", lat: 40.3594, lng: 49.8266 }
      ]
    },
    food: {
      budgetText: "烤肉卷与薄饼 ¥45–80 · 高加索石榴炖肉正餐 ¥130–250",
      dishes: [
        { name: "阿塞拜疆皇冠酥皮抓饭 (Shah Plov)", price: "AZN 28–45", note: "藏红花香米、羊肉、板栗与杏干裹酥脆薄饼烤成皇冠造型，上桌当面切开仪式感爆棚" },
        { name: "里海香草烤薄饼 (Qutab)", price: "AZN 2.5–4/张", note: "现烙半月形薄饼包新鲜香草、羊肉碎或南瓜，撒漆树粉卷着吃" },
        { name: "石榴焖羊排 (Nar Qovurma)", price: "AZN 18–26", note: "阿塞拜疆特产红石榴汁与洋葱慢煎嫩羊肉，酸甜解腻极具波斯遗风" }
      ],
      spots: [
        { name: "Firuze Restaurant", query: "Firuze Restaurant, Baku, Azerbaijan", type: "喷泉广场地下宝藏地毯老馆", price: "人均AZN 25–42", priceCny: 140, note: "满屋手工丝绸地毯与彩绘铜器，皇冠抓饭、葡萄叶包肉 Dolma 与薄饼高性价比必吃", lat: 40.3702, lng: 49.8378 },
        { name: "Nergiz Restaurant", query: "Nergiz Restaurant, Baku, Azerbaijan", type: "地道本地口碑传统餐馆", price: "人均AZN 22–38", priceCny: 125, note: "喷泉广场旁本地家庭爱去的经典馆，焦糖茄子沙拉、炭烤羊排与石榴汁极稳", lat: 40.3711, lng: 49.8379 },
        { name: "Shirvanshah Museum Restaurant", query: "Shirvanshah Museum Restaurant, Baku, Azerbaijan", type: "百年浴室改建博物馆级宴会餐厅", price: "人均AZN 40–65", priceCny: 220, note: "19 世纪古建筑内陈列数千件民俗古董，伴随传统木卡姆现场演奏享阿塞拜疆国宴", lat: 40.3765, lng: 49.8295 },
        { name: "Qaynana Restaurant", query: "Qaynana Restaurant, Icherisheher, Baku, Azerbaijan", type: "内城古城人气早午餐与正餐", price: "人均AZN 20–35", priceCny: 115, note: "名字意为「婆婆」，内城石巷中吃丰盛传统阿塞拜疆早餐与手工羊肉小馄饨 Dushbara", lat: 40.3679, lng: 49.8351 },
        { name: "Yasil Bazar (Green Bazaar)", query: "Yasil Bazar, Baku, Azerbaijan", type: "里海鱼子酱、藏红花与石榴大市场", price: "人均AZN 15–30", priceCny: 95, note: "巴库最干净有序的本地农产市场，现买白樱桃酱、红茶、坚果与石榴汁伴手礼", lat: 40.3827, lng: 49.8582 }
      ],
      tip: "红茶（Çay）配白色果酱（樱桃或核桃酱）是阿塞拜疆待客精髓；品尝 Shah Plov 需 2 人以上点单更划算。"
    }
  },
  victoriafalls: {
    stay: {
      districts: [
        { name: "津巴布韦维多利亚瀑布镇中心 (Victoria Falls Town)", tag: "首推 · 步行看三分之二主瀑", why: "津巴布韦一侧占据瀑布正对主景 75% 视角且全年不断流，镇中心步行 15 分钟即达瀑布国家公园大门。" },
        { name: "赞比西河上游河畔野奢带 (Zambezi Riverfront)", tag: "河马与日落船游野奢", why: "距瀑布车程 15 分钟，独享赞比西河静谧河岸，常有大象与疣猪漫步草坪。" }
      ],
      avoid: "津巴布韦与赞比亚边境两侧均可看瀑布，强烈建议在口岸办理 KAZA Univisa（$50，含两国多次往返及博茨瓦纳乔贝一日游）；切勿在镇上暗处夜晚独行（除治安外还常有野生大象、狒狒和河马出没）。",
      priceTiers: { budget: "¥380–720/晚", mid: "¥1,350–2,600/晚", luxury: "¥3,800–8,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Shoestrings Backpackers Lodge", query: "Shoestrings Backpackers Lodge, Victoria Falls, Zimbabwe", area: "瀑布镇中心", priceCny: 360, priceHint: "约¥180–580", note: "南部非洲传奇背包客据点，带泳池花园与热闹非洲鼓夜生活", lat: -17.9324, lng: 25.8331 },
        { tier: "舒适/连锁", name: "Ilala Lodge Hotel", query: "Ilala Lodge Hotel, Victoria Falls, Zimbabwe", area: "距瀑布大门步行8分钟", priceCny: 2350, priceHint: "约¥1,900–3,200", note: "距离维多利亚瀑布最近的精品酒店，清晨在房间就能听见「雷鸣之烟」水声", lat: -17.9296, lng: 25.8404 },
        { tier: "口碑精品", name: "Victoria Falls Safari Lodge", query: "Victoria Falls Safari Lodge, Victoria Falls, Zimbabwe", area: "国家公园高坡", priceCny: 2850, priceHint: "约¥2,300–3,900", note: "全木质高台直面天然野生动物饮水塘，坐阳台喝酒即可观赏象群、水牛与秃鹫", lat: -17.9212, lng: 25.8058 },
        { tier: "传奇奢华", name: "The Victoria Falls Hotel", query: "The Victoria Falls Hotel, Victoria Falls, Zimbabwe", area: "瀑布大桥正对面高地", priceCny: 4200, priceHint: "约¥3,400–6,200", note: "1904 年爱德华时代非洲百年传奇贵族酒店，草坪正望维多利亚瀑布铁桥与水雾", lat: -17.9301, lng: 25.8452 }
      ]
    },
    food: {
      budgetText: "非洲烤肉与玉米糊 ¥90–160 · 瀑布悬崖景观正餐 ¥240–450",
      dishes: [
        { name: "南部非洲炭烤野味与牛排 (Kudu / Warthog / Braai)", price: "$18–32", note: "合法生态牧场产大捻角羚或疣猪排炭烤，肉质精瘦鲜嫩" },
        { name: "赞比西河烤鲷鱼配萨扎玉米糊 (Zambezi Bream & Sadza)", price: "$16–24", note: "赞比西河现捕清甜河鱼配津巴布韦国民白玉米糊与番茄洋葱酱" },
        { name: "非洲鼓宴烧烤自助 (The Boma Feast)", price: "$50–55", note: "四道式炭火烧烤、炖野味配互动非洲手鼓与歌舞体验" }
      ],
      spots: [
        { name: "The Lookout Café", query: "The Lookout Cafe, Victoria Falls, Zimbabwe", type: "百米巴托卡峡谷悬崖景观餐厅", price: "人均$22–38", priceCny: 215, note: "悬空立于赞比西河峡谷与瀑布铁桥正上方 120 米，边吃烤鱼汉堡边看高空蹦极", lat: -17.9277, lng: 25.8532 },
        { name: "The Boma – Dinner & Drum Show", query: "The Boma Dinner & Drum Show, Victoria Falls, Zimbabwe", type: "南部非洲必体验鼓乐烤肉晚宴", price: "人均$50–60", priceCny: 395, note: "围坐星空篝火品野味烤肉、敢试可挑战炸毛毛虫（Mopane Worm）并获证书，尾声全场打鼓超燃", lat: -17.9214, lng: 25.8051 },
        { name: "The Three Monkeys Restaurant", query: "The Three Monkeys Restaurant, Victoria Falls, Zimbabwe", type: "老火车站旁高口碑木火餐吧", price: "人均$18–32", priceCny: 180, note: "本地人与游客共同最爱，窑烤披萨、赞比西牛排与精酿啤酒出品稳健", lat: -17.9316, lng: 25.8384 },
        { name: "The Palm Restaurant at Ilala Lodge", query: "Ilala Lodge, Victoria Falls, Zimbabwe", type: "望瀑布水雾的精致庭院餐厅", price: "人均$32–52", priceCny: 300, note: "露天烛光直望远处腾起的水雾，精致演绎津巴布韦鳄鱼尾春卷与羚羊排", lat: -17.9296, lng: 25.8404 }
      ],
      tip: "在津巴布韦维多利亚瀑布镇直接流通美元现金（务必带 2013 年后新版无破损纸币及大量 $1/$5/$10 小面额，找零困难）；3–6 月丰水期进公园看瀑布必租雨衣并套防水手机袋。"
    }
  },
  nashville: {
    stay: {
      districts: [
        { name: "市中心百老汇与南区 (Downtown / SoBro)", tag: "首推 · 乡村音乐现场核心", why: "莱曼礼堂、乡村音乐名人堂与百老汇霓虹 Honky Tonk 酒吧群全步行可达。" },
        { name: "峡谷区与音乐街 (The Gulch / Midtown)", tag: "时髦设计酒店与早午餐", why: "步行 15 分钟到百老汇却免受彻夜吵闹，独立精品店、壁画与美食扎堆。" },
        { name: "东纳什维尔 (East Nashville)", tag: "独立乐手与黑胶雅痞区", why: "过坎伯兰河即达，真实本地音乐人、复古唱片店与口碑餐馆云集。" }
      ],
      avoid: "周五至周日百老汇临街酒店房价飙升且凌晨 2 点仍震耳欲聋，喜静首选 The Gulch 或 SoBro 偏南街区。",
      priceTiers: { budget: "¥720–1,250/晚", mid: "¥1,650–2,900/晚", luxury: "¥3,800–6,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Nashville Downtown", query: "Hostel Nashville Downtown, Nashville, USA", area: "市中心北缘", priceCny: 520, priceHint: "约¥340–800", note: "步行 8 分钟到百老汇霓虹酒吧街，音乐城高分干净背包客基地", lat: 36.1665, lng: -86.7798 },
        { tier: "舒适/连锁", name: "Moxy Nashville Downtown", query: "Moxy Nashville Downtown, Nashville, USA", area: "百老汇旁第三大道", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "万豪潮牌位置核心，大堂酒吧自带现场演出与免费迎宾特调", lat: 36.1606, lng: -86.7764 },
        { tier: "口碑精品", name: "The Russell", query: "The Russell Nashville, Nashville, USA", area: "东纳什维尔", priceCny: 1850, priceHint: "约¥1,450–2,500", note: "115 年历史老教堂改造的缤纷彩窗精品酒店，无前台自助入住极酷", lat: 36.1763, lng: -86.7591 },
        { tier: "传奇奢华", name: "The Hermitage Hotel", query: "The Hermitage Hotel, Nashville, USA", area: "州议会旁历史核心", priceCny: 3950, priceHint: "约¥3,100–5,800", note: "1910 年布杂艺术风格百年历史地标，女性投票权运动总部，大厅彩绘玻璃惊艳", lat: 36.1645, lng: -86.7824 }
      ]
    },
    food: {
      budgetText: "纳什维尔辣炸鸡与烤肉 ¥100–180 · 南方精致正餐 ¥260–480",
      dishes: [
        { name: "纳什维尔火辣炸鸡 (Nashville Hot Chicken)", price: "$14–22", note: "凯宴辣椒红油裹脆皮炸鸡，垫白吐司配酸黄瓜，本地辣度极猛建议从 Medium 试起" },
        { name: "田纳西慢熏烤肋排与手撕猪 (Tennessee BBQ)", price: "$18–30", note: "山核桃木熏烤 12 小时以上，配奶酪通心粉、凉拌卷心菜与玉米面包" },
        { name: "一肉三配菜南方家常餐 (Meat and Three)", price: "$14–19", note: "自选炸鸡排或烤火鸡配羽衣甘蓝、炸秋葵与黄油土豆泥，纯正美国南方魂" }
      ],
      spots: [
        { name: "Prince's Hot Chicken", query: "Prince's Hot Chicken, Assembly Food Hall, Nashville, USA", type: "1945年纳什维尔辣炸鸡正宗鼻祖", price: "人均$16–24", priceCny: 145, note: "辣炸鸡发源传奇家族店，市中心 Assembly 美食广场亦有直营摊，皮脆香辣过瘾", lat: 36.1613, lng: -86.7797 },
        { name: "Hattie B's Hot Chicken", query: "Hattie B's Hot Chicken, Midtown, Nashville, USA", type: "全城最火辣炸鸡排队名店", price: "人均$16–25", priceCny: 150, note: "比 Prince's 更易入口且配菜香蕉布丁与粗薯条极佳，支持网上下单免排长队", lat: 36.1514, lng: -86.7966 },
        { name: "Robert's Western World", query: "Robert's Western World, Broadway, Nashville, USA", type: "百老汇最纯正传统乡村音乐酒吧", price: "人均$14–25", priceCny: 140, note: "无入场费、每日全天候顶级复古乡村乐队演出，招牌 $6 煎大香肠三明治配冰啤传奇", lat: 36.1605, lng: -86.7782 },
        { name: "Biscuit Love Gulch", query: "Biscuit Love, The Gulch, Nashville, USA", type: "南方松饼早午餐排队长龙", price: "人均$18–28", priceCny: 165, note: "必点炸松饼甜甜圈 Bonuts 与「East Nasty」辣炸鸡奶酪酱热松饼堡", lat: 36.1531, lng: -86.7832 },
        { name: "Martin's Bar-B-Que Joint", query: "Martin's Bar-B-Que Joint, Downtown, Nashville, USA", type: "西田纳西整猪炭火慢烤殿堂", price: "人均$22–36", priceCny: 210, note: "坚持 24 小时现烤整头猪，啤酒花园自带现场音乐，烟熏鸡翅与排骨必点", lat: 36.1566, lng: -86.7745 }
      ],
      tip: "百老汇所有 Honky Tonk 酒吧全免门票，但乐手主要靠小费维生，喜欢演出请往小费桶放 $5–$20（支持现金或扫码点歌）。"
    }
  },
  sanjose_cr: {
    stay: {
      districts: [
        { name: "埃斯卡兰特社区 (Barrio Escalante)", tag: "首推 · 精酿与精品美食街", why: "圣何塞最时髦安全的可步行社区，独立咖啡馆、自然酒餐吧与艺术空间密布。" },
        { name: "阿蒙历史老区 (Barrio Amón)", tag: "咖啡大亨百年维多利亚洋楼", why: "紧邻国家剧院与黄金博物馆，红木雕花殖民洋楼改建的精品酒店韵味十足。" }
      ],
      avoid: "圣何塞旧城中央大道周边夜间（尤其是巴士总站附近）治安偏杂，天黑后切忌徒步穿过无名街区，全程使用 Uber。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥580–1,250/晚", luxury: "¥1,650–3,200/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina San Jose", query: "Selina San Jose, Barrio Otoya, San Jose, Costa Rica", area: "奥托亚老区", priceCny: 260, priceHint: "约¥150–450", note: "优雅绿树老街区的潮流设计青旅与独立房，咖啡吧与雨林拼团对接方便", lat: 9.9372, lng: -84.0725 },
        { tier: "舒适/连锁", name: "Hotel Presidente San Jose", query: "Hotel Presidente, San Jose, Costa Rica", area: "中央步行街核心", priceCny: 720, priceHint: "约¥560–980", note: "本地家族运营的现代艺术设计四星，步行 3 分钟达国家剧院与黄金博物馆", lat: 9.9334, lng: -84.0751 },
        { tier: "口碑精品", name: "Hotel Grano de Oro", query: "Hotel Grano de Oro, San Jose, Costa Rica", area: "帕塞奥科隆静街", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "维多利亚热带庄园改建的传奇精品酒店，拥有圣何塞最著名的高端法哥融合餐厅", lat: 9.9347, lng: -84.0933 },
        { tier: "传奇奢华", name: "Costa Rica Marriott Hotel Hacienda Belen", query: "Costa Rica Marriott Hotel Hacienda Belen, San Jose, Costa Rica", area: "咖啡庄园高地（近机场）", priceCny: 2150, priceHint: "约¥1,700–3,000", note: "30 英亩百年咖啡庄园内的西班牙殖民宫殿，落地或返程前的顶级度假体验", lat: 9.9742, lng: -84.1782 }
      ]
    },
    food: {
      budgetText: "市场国民套餐 Soda ¥45–75 · 精品咖啡与现代正餐 ¥140–320",
      dishes: [
        { name: "哥斯达黎加国民简餐 (Casado)", price: "CRC 4,000–6,500", note: "黑豆饭、焦糖煎甜芭蕉、卷心菜沙拉配烤鱼或炖牛肉，实惠管饱" },
        { name: "斑点公鸡黑豆炒饭 (Gallo Pinto)", price: "CRC 3,000–5,000", note: "加本地特色 Lizano 酸甜蔬菜酱炒制的黑豆饭配煎蛋、鲜奶酪与玉米饼，早餐必吃" },
        { name: "蜜处理高海拔哥斯达黎加咖啡", price: "CRC 2,000–3,500", note: "塔拉珠（Tarrazú）与中央谷地顶级单品，传统布袋漏斗 Chorreador 手冲清甜顺滑" }
      ],
      spots: [
        { name: "Mercado Central de San José", query: "Mercado Central, San Jose, Costa Rica", type: "1880年百年迷宫烟火市场", price: "人均CRC 4,500–7,500", priceCny: 80, note: "必打卡 Soda Tala 国民午餐与 1901 年老字号 Lolo Mora 肉桂牛奶冰淇淋（Helado de Sorbetera）", lat: 9.9336, lng: -84.0825 },
        { name: "Sikwa Restaurante", query: "Sikwa Restaurante, Barrio Escalante, San Jose, Costa Rica", type: "拉美五十佳原住民美食复兴餐厅", price: "人均CRC 28,000–45,000", priceCny: 490, note: "名厨 Pablo Bonilla 深入雨林部落复原百年原住民食材与香蕉叶炭烤古法，极富文化深度", lat: 9.9369, lng: -84.0631 },
        { name: "Restaurante Grano de Oro", query: "Hotel Grano de Oro, San Jose, Costa Rica", type: "圣何塞最经典殖民庭院正餐", price: "人均CRC 24,000–38,000", priceCny: 420, note: "热带海鲈鱼配百香果酱与巧克力甜点 Pie de Oro，三十余年零失手", lat: 9.9347, lng: -84.0933 },
        { name: "Café Otoya", query: "Cafe Otoya, San Jose, Costa Rica", type: "老区高口碑精品手冲咖啡馆", price: "人均CRC 5,000–9,000", priceCny: 95, note: "精选本地小型庄园微批次咖啡豆，手冲与早午餐品质出众", lat: 9.9365, lng: -84.0728 },
        { name: "Café Rojo", query: "Cafe Rojo, Barrio Amon, San Jose, Costa Rica", type: "阿蒙区老宅花园人气早午餐", price: "人均CRC 8,000–13,000", priceCny: 140, note: "百年红砖宅邸内的温馨花园，手冲咖啡、鲜榨热带果汁与融合三明治口碑极高", lat: 9.9383, lng: -84.0762 }
      ],
      tip: "哥斯达黎加餐厅账单已自动计入 13% 增值税和 10% 法定服务费，无需额外强给高额小费；「Pura Vida（纯粹生活）」是最万用的问候与感谢语。"
    }
  },
  rotorua: {
    stay: {
      districts: [
        { name: "罗托鲁瓦湖滨与市中心 (Lakefront / Eat Streat)", tag: "首推 · 温泉与美食步行", why: "波利尼西亚温泉、政府花园、美食街 Eat Streat 与湖畔步道步行全覆盖。" },
        { name: "红杉林与瓦卡雷瓦雷瓦南侧 (Whakarewarewa / Redwoods)", tag: "地热奇观与山地骑行", why: "紧邻蒂普亚毛利地热村与千年红木森林步道，空气清新硫磺味相对更淡。" }
      ],
      avoid: "部分紧邻硫磺湾（Sulphur Point）的低层老汽车旅馆室内硫磺味偏重且金属首饰易氧化变黑，泡温泉前务必摘下纯银饰品。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥950–1,750/晚", luxury: "¥2,200–5,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Rock Solid Backpackers Rotorua", query: "Rock Solid Backpackers, Rotorua, New Zealand", area: "市中心核心", priceCny: 290, priceHint: "约¥180–480", note: "紧邻室内攀岩馆的干净大空间青旅，步行 5 分钟达湖滨与美食街", lat: -38.1365, lng: 176.2508 },
        { tier: "舒适/连锁", name: "Novotel Rotorua Lakeside", query: "Novotel Rotorua Lakeside, Rotorua, New Zealand", area: "罗托鲁瓦湖畔一线", priceCny: 1050, priceHint: "约¥820–1,400", note: "紧贴湖岸与美食街，地下自带天然地热温泉矿物池与毛利文化晚宴", lat: -38.1322, lng: 176.2535 },
        { tier: "口碑精品", name: "Prince's Gate Hotel", query: "Prince's Gate Hotel, Rotorua, New Zealand", area: "政府花园正对面", priceCny: 1380, priceHint: "约¥1,080–1,850", note: "1897 年维多利亚木质古董精品酒店，庭院配双温天然地热矿泉泳池", lat: -38.1356, lng: 176.2554 },
        { tier: "传奇奢华", name: "Solitaire Lodge", query: "Solitaire Lodge, Lake Tarawera, Rotorua, New Zealand", area: "塔拉威拉火山湖私密半岛", priceCny: 5600, priceHint: "约¥4,500–8,500", note: "新西兰顶级隐奢湖畔庄园，独享火山湖景、私人快艇探索热泉秘滩与主厨晚宴", lat: -38.2091, lng: 176.3865 }
      ]
    },
    food: {
      budgetText: "咖啡馆派与汉堡 ¥90–150 · 湖滨正餐与毛利地坑宴 ¥220–450",
      dishes: [
        { name: "毛利传统地热土坑烤宴 (Hāngī)", price: "NZD 110–145（含歌舞体验）", note: "滚烫火山石深埋地下慢焖羊肉、鸡肉、红薯与南瓜，带有泥土与草木烟熏清香" },
        { name: "新西兰青口贝与地热蒸汽布丁", price: "NZD 24–38", note: "马尔堡巨型绿唇青口配白酒蒜香汁，以及蒂普亚地热口现蒸玉米" },
        { name: "地道新西兰鹿肉排与手工肉派 (Venison & Kiwi Pie)", price: "NZD 8–42", note: "嫩滑草饲鹿里脊配野莓酱，早餐则必试金黄酥脆的牛肉奶酪派" }
      ],
      spots: [
        { name: "Atticus Finch", query: "Atticus Finch, Eat Streat, Rotorua, New Zealand", type: "美食街口碑第一创意分享小馆", price: "人均NZD 50–75", priceCny: 270, note: "Eat Streat 地热采暖步行街王牌，脆皮五花、香煎鸭胸与本地精酿口碑爆棚", lat: -38.1333, lng: 176.2532 },
        { name: "Capers Cafe + Store", query: "Capers Cafe, Rotorua, New Zealand", type: "罗托鲁瓦人气第一早午餐咖啡馆", price: "人均NZD 25–38", priceCny: 135, note: "长条玻璃柜摆满现烤司康、咸派与手工蛋糕，馥芮白（Flat White）极香醇", lat: -38.1369, lng: 176.2538 },
        { name: "Patrick's Pies Gold Star Bakery", query: "Patrick's Pies, Rotorua, New Zealand", type: "全纽烘焙大赛多届金奖肉派神店", price: "人均NZD 10–18", priceCny: 60, note: "拿奖拿到手软的国民手工派店，牛腩奶酪派、培根蛋派与鹿肉派外酥爆汁", lat: -38.1355, lng: 176.2478 },
        { name: "Te Pā Tū (Tamaki Māori Village)", query: "Te Pa Tu, Rotorua, New Zealand", type: "森林火把毛利文化与 Hāngī 晚宴", price: "人均NZD 145–165", priceCny: 670, note: "新西兰获奖最多的毛利沉浸式体验，看战舞 Haka 后品地道四道式地坑烤宴", lat: -38.2389, lng: 176.2712 },
        { name: "Scope Rotorua", query: "Scope Rotorua, Rotorua, New Zealand", type: "现代精品早午餐与手冲名店", price: "人均NZD 26–40", priceCny: 140, note: "市中心高颜值咖啡餐馆，松露菌菇吐司、熏三文鱼与班尼迪克蛋深受当地人喜爱", lat: -38.1363, lng: 176.2528 }
      ],
      tip: "波利尼西亚温泉（Polynesian Spa）选「Deluxe Lake Spa」或「Pavilion Pools」湖景成人池体验远胜家庭池，日落前 1 小时入池最美。"
    }
  },
  berat: {
    stay: {
      districts: [
        { name: "曼加莱姆老区 (Mangalem Quarter)", tag: "首推 · 千窗之城核心", why: "奥斯曼白墙千窗层叠而起，步行上城堡仅 15 分钟，餐馆与石板古巷气氛最浓。" },
        { name: "戈里察对岸区 (Gorica Quarter)", tag: "直望千窗倒影明信片视角", why: "跨过 18 世纪七孔石桥即达，夜晚推窗正对被暖灯点亮的整片曼加莱姆白墙山坡。" },
        { name: "培拉特古堡院内 (Kalaja / Castle)", tag: "睡在两千年活态古城里", why: "清晨和黄昏独享无游客的古堡教堂与悬崖峡谷落日，极致静谧。" }
      ],
      avoid: "老城与古堡全是打滑的大块鹅卵石陡坡，强烈建议带轻量背包或让客栈主人帮忙接驳行李，穿防滑鞋。",
      priceTiers: { budget: "¥160–320/晚", mid: "¥420–780/晚", luxury: "¥950–1,650/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Berat Backpackers Hostel", query: "Berat Backpackers Hostel, Berat, Albania", area: "戈里察老区", priceCny: 165, priceHint: "约¥110–260", note: "百年石屋改建的阿尔巴尼亚头号口碑青旅，庭院葡萄藤下望对岸千窗山城", lat: 40.7034, lng: 19.9472 },
        { tier: "舒适/连锁", name: "Hotel Mangalemi", query: "Hotel Mangalemi, Berat, Albania", area: "曼加莱姆古道脚下", priceCny: 540, priceHint: "约¥420–720", note: "1991 年开业的培拉特第一家私营历史酒店，奥斯曼雕刻木屋配绝美露台餐馆", lat: 40.7061, lng: 19.9511 },
        { tier: "口碑精品", name: "Hotel Rezidenca Desaret", query: "Hotel Rezidenca Desaret, Berat, Albania", area: "曼加莱姆高坡", priceCny: 680, priceHint: "约¥520–880", note: "传统石木老宅配全景大露台，清晨眺望托莫里雪山与奥苏姆河谷", lat: 40.7069, lng: 19.9502 },
        { tier: "传奇奢华", name: "Hotel Colombo Berat", query: "Hotel Colombo, Berat, Albania", area: "河畔新城门户", priceCny: 1080, priceHint: "约¥850–1,450", note: "培拉特最高规格五星新古典酒店，配室外大泳池与现代水疗，适合自驾追求舒适者", lat: 40.7016, lng: 19.9577 }
      ]
    },
    food: {
      budgetText: "烤肉卷与奶酪馅饼 ¥25–45 · 传统陶锅慢炖正餐 ¥80–150",
      dishes: [
        { name: "培拉特酿馅烤茄子与酸奶烤羊 (Fergesë & Tavë Kosi)", price: "ALL 700–1,200", note: "番茄红椒奶酪陶罐烤菜，以及阿尔巴尼亚国菜酸奶蛋液烤嫩羊肉" },
        { name: "培拉特风味奶酪夹肉排 (Pula me Përshesh / Berati Steak)", price: "ALL 900–1,400", note: "当地招牌软芝士酿烤猪肉或小牛排，配自酿 Puls 白葡萄酒" },
        { name: "千层酥皮肉菜馅饼 (Byrek)", price: "ALL 100–200", note: "街头老铺现烤菠菜奶酪或洋葱肉馅酥饼，配冷饮酸奶 Dhallë 最巴尔干" }
      ],
      spots: [
        { name: "Homemade Food Lili", query: "Homemade Food Lili, Berat, Albania", type: "全巴尔干口碑传奇后院私房菜", price: "人均ALL 1,800–2,800", priceCny: 175, note: "曼加莱姆深巷里仅五张木桌，店主 Lili 热情如家人、酿椒炖牛与自酿果酒封神，务必提前数日预约", lat: 40.7065, lng: 19.9507 },
        { name: "Antigoni Restaurant", query: "Antigoni Restaurant, Berat, Albania", type: "戈里察河岸千窗景观老馆", price: "人均ALL 1,500–2,500", priceCny: 150, note: "露天阳台正对七孔古桥与整座灯火璀璨的曼加莱姆白屋山坡，烤羊与本地红酒俱佳", lat: 40.7037, lng: 19.9469 },
        { name: "Mangalemi Restaurant", query: "Hotel Mangalemi, Berat, Albania", type: "奥斯曼宅邸经典传统餐馆", price: "人均ALL 1,400–2,200", priceCny: 135, note: "传承三十余年的地道培拉特料理，无花果炖肉与砂锅奶酪口碑极稳", lat: 40.7061, lng: 19.9511 },
        { name: "Temi Albanian Food", query: "Temi Albanian Food, Berat, Albania", type: "古堡内温馨家庭农家小馆", price: "人均ALL 1,200–1,900", priceCny: 115, note: "逛完培拉特城堡直接落座，家常炖小牛肉、酿葡萄叶与热脆手工面包真材实料", lat: 40.7086, lng: 19.9453 }
      ],
      tip: "培拉特多数小型餐馆与家庭客栈优先收现金（阿尔巴尼亚列克 ALL 或欧元），建议提前在镇上 ATM 取现；想去 Lili 吃晚饭一定要一抵城就提前两天找店主现场或 WhatsApp 留位。"
    }
  }
};

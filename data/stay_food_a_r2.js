// Tier A+ 城市住宿与美食精选库 · Batch R2 (47 城)
// 每城包含 4–5 家独立真实酒店与 4–5 家独立真实食肆/市集，含参考坐标与地理编码 query

export const STAY_FOOD_A_R2 = {
  valdorcia: {
    stay: {
      districts: [
        { name: "皮恩扎古城内 (Pienza Centro)", tag: "首推 · 文艺复兴理想城", why: "步行可至皮奥二世广场与全景城墙，早晚避开一日游团客，餐厅酒馆密集。" },
        { name: "瓦尔多尔恰田园农庄 (Agriturismo)", tag: "丝柏丘陵日出", why: "分布在皮恩扎与圣奎里科之间的乡间小路旁，推窗即见起伏麦田与丝柏大道，适合自驾。" },
        { name: "巴尼奥维尼奥尼温泉村 (Bagno Vignoni)", tag: "古罗马温泉", why: "距皮恩扎 15 分钟车程，村中心即为热气腾腾的温泉水池，夜晚氛围极佳。" }
      ],
      avoid: "非自驾游客切忌住进远离巴士线的偏僻农庄，晚间几乎无出租车，往返皮恩扎与蒙特普齐亚诺极不方便。",
      priceTiers: { budget: "¥550–950/晚", mid: "¥1,200–2,200/晚", luxury: "¥4,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Camere La Vite", query: "Camere La Vite, Pienza, Italy", area: "皮恩扎古城西门", priceCny: 680, priceHint: "约¥580–850", note: "紧邻主街的家庭式旅馆，房间整洁温馨，性价比在古镇内数一数二", lat: 43.0764, lng: 11.6772 },
        { tier: "舒适/连锁", name: "Hotel Corsignano", query: "Hotel Corsignano, Pienza, Italy", area: "皮恩扎城墙外侧", priceCny: 1350, priceHint: "约¥1,100–1,700", note: "距古城门仅步行 2 分钟，自带免费停车位与露台餐厅，自驾极省心", lat: 43.0778, lng: 11.6761 },
        { tier: "口碑精品", name: "Relais Il Chiostro di Pienza", query: "Relais Il Chiostro di Pienza, Pienza, Italy", area: "皮恩扎古城核心", priceCny: 2150, priceHint: "约¥1,800–2,700", note: "15 世纪修道院改建的精品酒店，花园露台与泳池直面奥尔恰谷日落", lat: 43.0761, lng: 11.6788 },
        { tier: "传奇奢华", name: "Rosewood Castiglion del Bosco", query: "Rosewood Castiglion del Bosco, Montalcino, Italy", area: "蒙塔尔奇诺庄园区", priceCny: 9800, priceHint: "约¥8,500+", note: "菲拉格慕家族打造的 5000 英亩托斯卡纳酒庄瑰丽酒店，私享布鲁奈罗葡萄园", lat: 43.0956, lng: 11.4412 }
      ]
    },
    food: {
      budgetText: "奶酪三明治与手工意面 ¥80–160 · 托斯卡纳酒馆正餐 ¥260–480",
      dishes: [
        { name: "皮恩扎羊奶酪 (Pecorino di Pienza)", price: "€8–18/份", note: "分鲜嫩、半熟到黑皮陈年多档，蘸栗子蜂蜜或无花果酱最地道" },
        { name: "手工粗条意面 (Pici all'Aglione)", price: "€14–19", note: "锡耶纳地区传统手搓粗面，配大蒜番茄酱或野猪肉慢炖肉酱" },
        { name: "布鲁奈罗红酒炖牛肉 (Peposo)", price: "€22–28", note: "用当地蒙塔尔奇诺红酒与黑胡椒小火焖至酥烂的托斯卡纳古法名菜" }
      ],
      spots: [
        { name: "Sette di Vino", query: "Sette di Vino, Pienza, Italy", type: "百年广场传统酒馆", price: "人均¥240–360", priceCny: 300, note: "坐落于斯帕尼亚广场，烤羊奶酪与野猪面口碑极高，务必提前订位", lat: 43.0767, lng: 11.6795 },
        { name: "Trattoria La Buca delle Fate", query: "Trattoria La Buca delle Fate, Pienza, Italy", type: "老城地窖托斯卡纳菜", price: "人均¥220–340", priceCny: 280, note: "本地人常去的家庭餐厅，手工 Pici 意面与牛排火候扎实", lat: 43.0769, lng: 11.6781 },
        { name: "Podere Il Casale", query: "Podere Il Casale, Pienza, Italy", type: "山丘有机奶酪农场", price: "人均¥260–400", priceCny: 330, note: "距皮恩扎 10 分钟车程，露台正对山谷与皮恩扎剪影，现做自产羊奶酪", lat: 43.0631, lng: 11.6914 },
        { name: "Buon Gusto Gelateria", query: "Buon Gusto Gelateria, Pienza, Italy", type: "创意手工冰淇淋", price: "人均¥35–55", priceCny: 45, note: "藏在主街旁，以羊奶酪蜂蜜、藏红花与红酒口味 Gelato 闻名托斯卡纳", lat: 43.0766, lng: 11.6786 }
      ],
      tip: "瓦尔多尔恰的优质农庄与酒馆大多在周一或周二公休，且晚餐多从 19:30 开始；拍丝柏大道与小教堂日出前，建议提前一天在古城买好面包与咖啡。"
    }
  },

  reykjavik: {
    stay: {
      districts: [
        { name: "101 市中心主街区 (Laugavegur & Skólavörðustígur)", tag: "首推 · 吃喝逛全覆盖", why: "彩虹街、哈尔格林姆斯教堂、精品买手店与各大跟团接送巴士站均在步行 10 分钟内。" },
        { name: "旧港与哈帕音乐厅区 (Old Harbour)", tag: "出海观鲸便捷", why: "紧邻观鲸码头、海事博物馆与海鲜餐厅，建筑现代且视野开阔。" },
        { name: "西城住宅区 (Vesturbær)", tag: "安静本地生活", why: "靠近冰岛大学与当地人最爱的地热泳池，步行至市中心约 12 分钟，性价比略高。" }
      ],
      avoid: "凯夫拉维克机场距市区 50 公里，除次日极早航班外切勿住机场周边；自驾住 101 核心区需注意高昂街边停车费。",
      priceTiers: { budget: "¥650–1,200/晚", mid: "¥1,600–2,800/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Kex Hostel", query: "Kex Hostel, Reykjavik, Iceland", area: "旧饼干厂海滨路", priceCny: 720, priceHint: "约¥550–950", note: "老饼干厂改造的传奇设计青旅，自带人气爵士酒吧与海湾视野", lat: 64.1476, lng: -21.9255 },
        { tier: "舒适/连锁", name: "Center Hotels Plaza", query: "Center Hotels Plaza, Reykjavik, Iceland", area: "英戈尔夫广场", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "地处老城广场核心，步行 3 分钟即达 1 号观光巴士站与旧港", lat: 64.1479, lng: -21.9422 },
        { tier: "口碑精品", name: "Sand Hotel by Keahotels", query: "Sand Hotel by Keahotels, Reykjavik, Iceland", area: "Laugavegur 主街", priceCny: 2650, priceHint: "约¥2,200–3,300", note: "与冰岛最老烘焙坊 Sandholt 连通，北欧极简设计质感极佳", lat: 64.1456, lng: -21.9296 },
        { tier: "传奇奢华", name: "The Reykjavik EDITION", query: "The Reykjavik EDITION, Reykjavik, Iceland", area: "哈帕音乐厅旁旧港", priceCny: 5400, priceHint: "约¥4,600+", note: "冰岛首家五星级奢华潮牌酒店，直面海港与雪山，水疗与屋顶吧一流", lat: 64.1503, lng: -21.9347 }
      ]
    },
    food: {
      budgetText: "热狗与羊肉汤 ¥80–160 · 北欧海鲜正餐 ¥350–650",
      dishes: [
        { name: "冰岛羊肉热狗 (Pylsur)", price: "700–850 ISK", note: "含羊肉的国民热狗，必点全加 (Eina með öllu)：炸洋葱、生洋葱、甜芥末与雷莫拉酱" },
        { name: "传统冰岛羊肉汤 (Kjötsúpa)", price: "2,400–3,200 ISK", note: "放养草饲羊肉配芜菁、胡萝卜与土豆慢炖，风雪天后一碗回魂" },
        { name: "香煎北极红点鲑 (Arctic Char)", price: "4,500–5,800 ISK", note: "冰岛冷水养殖名鱼，鱼皮酥脆、油脂细腻，常配莳萝奶油与小土豆" }
      ],
      spots: [
        { name: "Bæjarins Beztu Pylsur", query: "Baejarins Beztu Pylsur, Reykjavik, Iceland", type: "国民热狗传奇小摊", price: "人均¥45–75", priceCny: 60, note: "1937 年开业至今，克林顿打卡过的全城最平价美味地标", lat: 64.1483, lng: -21.9381 },
        { name: "Brauð & Co", query: "Braud and Co, Reykjavik, Iceland", type: "涂鸦墙网红烘焙坊", price: "人均¥60–110", priceCny: 85, note: "肉桂卷与豆蔻卷香气飘满整条街，清晨刚出炉时口感松软湿润", lat: 64.1451, lng: -21.9293 },
        { name: "Café Loki", query: "Cafe Loki, Reykjavik, Iceland", type: "教堂对面冰岛家常菜", price: "人均¥180–280", priceCny: 230, note: "哈尔格林姆斯教堂正对面，可尝羊肉汤、黑麦面包冰淇淋与发酵鲨鱼肉", lat: 64.1422, lng: -21.9278 },
        { name: "Fiskmarkaðurinn", query: "Fiskmarkadurinn, Reykjavik, Iceland", type: "北欧融合海鲜名店", price: "人均¥480–750", priceCny: 600, note: "冰岛顶级鱼市餐厅，将冰岛野生鱼类与日式炭烤技法结合，需提前订座", lat: 64.1487, lng: -21.9412 },
        { name: "Hlemmur Mathöll", query: "Hlemmur Matholl, Reykjavik, Iceland", type: "旧公交总站美食广场", price: "人均¥150–260", priceCny: 200, note: "汇集冰岛海鲜汤、手工意面与精酿啤酒，适合多人分食且无服务费压力", lat: 64.1432, lng: -21.9144 }
      ],
      tip: "冰岛物价高昂，超市（如 Bónus 小猪超市与 Krónan）采购自炊能省一半餐饮费；餐厅免费提供冰川自来水，无需额外花钱点瓶装水。"
    }
  },

  harbin: {
    stay: {
      districts: [
        { name: "中央大街与防洪纪念塔区", tag: "首推 · 欧陆步行核心", why: "出酒店即踩百年面包石，步行可达索菲亚教堂与松花江面，冬季御寒回房最方便。" },
        { name: "松北区冰雪大世界片区", tag: "赏冰玩雪省时", why: "毗邻冰雪大世界、太阳岛与极地公园，旺季闭园后无需在零下 25 度苦等打车。" },
        { name: "红博广场与果戈里大街", tag: "俄式建筑与地铁枢纽", why: "南岗区老牌中心，地铁 1/2 号线换乘便利，本地老字号餐馆与巴洛克建筑多。" }
      ],
      avoid: "冰雪季（12 月下旬至 2 月上旬）中央大街高价无暖气老旧民宿踩雷多，务必确认独立供暖与电梯；勿住远离地铁口的远郊。",
      priceTiers: { budget: "¥180–380/晚", mid: "¥450–950/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "全季酒店（哈尔滨中央大街索菲亚教堂店）", query: "全季酒店 哈尔滨中央大街 哈尔滨", area: "道里区经纬街", priceCny: 360, priceHint: "约¥280–520", note: "步行至索菲亚教堂与中央大街均在 8 分钟内，冬季暖气足且品质稳定", lat: 45.7712, lng: 126.6184 },
        { tier: "舒适/连锁", name: "哈尔滨中央大街大公馆1903酒店", query: "哈尔滨大公馆1903酒店 哈尔滨", area: "中央大街西五道街", priceCny: 720, priceHint: "约¥580–980", note: "百年俄式历史建筑改造，保留老电梯与复古木质楼梯，出门口即主街", lat: 45.7751, lng: 126.6202 },
        { tier: "口碑精品", name: "哈尔滨马迭尔宾馆", query: "马迭尔宾馆 哈尔滨", area: "中央大街中段", priceCny: 980, priceHint: "约¥780–1,450", note: "1906 年开业的新艺术运动传奇地标，下楼即是马迭尔冰棍与西餐厅", lat: 45.7759, lng: 126.6205 },
        { tier: "传奇奢华", name: "哈尔滨丽思卡尔顿酒店", query: "哈尔滨丽思卡尔顿酒店 哈尔滨", area: "道里区富力中心", priceCny: 1850, priceHint: "约¥1,500–2,600", note: "松花江畔高空云端奢华酒店，俯瞰冰封江景与冰雪大世界灯光秀", lat: 45.7646, lng: 126.5978 }
      ]
    },
    food: {
      budgetText: "早市小吃与烧烤 ¥35–75 · 东北菜/俄式西餐 ¥90–180",
      dishes: [
        { name: "老式锅包肉", price: "¥58–78", note: "哈尔滨发源的糖醋琥珀汁做法，里脊挂糊炸至金黄酥脆、酸甜不呛鼻" },
        { name: "俄式罐焖牛肉", price: "¥68–95", note: "番茄红酒炖牛腩配酥皮烤制，蘸大列巴面包吃极具百年俄侨风味" },
        { name: "杀猪菜与铁锅炖大鹅", price: "¥120–198/锅", note: "东北酸菜、血肠与五花肉同炖，或柴火铁锅焖大鹅贴玉米饼子" }
      ],
      spots: [
        { name: "老厨家（道台府店）", query: "老厨家 中央大街 哈尔滨", type: "锅包肉发源百年老店", price: "人均¥95–135", priceCny: 115, note: "锅包肉创始人郑兴文后人经营，老式锅包肉与油炸冰棍必点", lat: 45.7743, lng: 126.6219 },
        { name: "华梅西餐厅", query: "华梅西餐厅 哈尔滨", type: "百年俄式西餐传奇", price: "人均¥110–160", priceCny: 135, note: "1925 年开业，二楼大厅颇具老派俄式排场，罐焖牛肉与红菜汤经典", lat: 45.7767, lng: 126.6207 },
        { name: "红专街早市", query: "红专街早市 哈尔滨", type: "烟火气冬季早市", price: "人均¥25–45", priceCny: 35, note: "每日 6:00–9:30 开市，油炸糕、排骨包子、豆腐脑与现烤蛋堡一站吃遍", lat: 45.7798, lng: 126.6176 },
        { name: "张包铺（中华巴洛克店）", query: "张包铺 老道外 哈尔滨", type: "老道外百年包子铺", price: "人均¥45–70", priceCny: 55, note: "招牌排骨包子咬开整块带骨嫩肉，配熏酱凉菜与小米粥极地道", lat: 45.7885, lng: 126.6431 },
        { name: "山河屯铁锅炖", query: "山河屯铁锅炖 哈尔滨", type: "口碑东北铁锅炖", price: "人均¥85–120", priceCny: 100, note: "鹅肉或排骨炖土豆粉条，锅边贴满玉米面大饼子，冷天围炉最爽", lat: 45.7709, lng: 126.6152 }
      ],
      tip: "东北菜分量极大，两人点两菜一主食即可，切忌眼大肚小；冰雪季热门餐厅排队普遍超 1 小时，建议错峰在 16:30 前取号。"
    }
  },

  ceskykrumlov: {
    stay: {
      districts: [
        { name: "老城半岛内城 (Vnitřní Město)", tag: "首推 · 伏尔塔瓦河湾", why: "被 U 形河湾环抱的红瓦古镇核心，清晨 7 点和黄昏团客散去后宛如中世纪童话。" },
        { name: "拉特朗城堡山脚 (Latrán)", tag: "紧邻彩绘塔", why: "城堡正下方的主街区，中世纪酒馆与老宅民宿林立，去观景台只需几分钟。" },
        { name: "东岸坡地与河畔 (Plešivec)", tag: "静谧城堡全景", why: "隔河仰望城堡与彩绘塔，比内城清静且停车方便，步行进城仅 5–8 分钟。" }
      ],
      avoid: "老城内石板路崎岖且禁止私家车驶入，拉大件行李箱极为折腾；若自驾建议选外围自带车位或提供接驳的酒店。",
      priceTiers: { budget: "¥350–620/晚", mid: "¥750–1,350/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Postel", query: "Hostel Postel, Cesky Krumlov, Czech Republic", area: "老城内城南侧", priceCny: 340, priceHint: "约¥260–460", note: "极受背包客好评的温馨青旅，房间带有复古木质装饰，步行至广场 3 分钟", lat: 48.8099, lng: 14.3168 },
        { tier: "舒适/连锁", name: "Hotel Oldinn", query: "Hotel Oldinn, Cesky Krumlov, Czech Republic", area: "斯沃诺斯特主广场", priceCny: 980, priceHint: "约¥820–1,350", note: "坐落于老城中心广场的哥特式历史建筑，出门口即古镇地标", lat: 48.8108, lng: 14.3154 },
        { tier: "口碑精品", name: "Hotel Dvořák Český Krumlov", query: "Hotel Dvorak Cesky Krumlov, Cesky Krumlov, Czech Republic", area: "伏尔塔瓦河畔桥头", priceCny: 1380, priceHint: "约¥1,150–1,800", note: "河畔 C 位景观，窗外直面彩绘塔与老桥，早餐丰盛", lat: 48.8118, lng: 14.3159 },
        { tier: "传奇奢华", name: "Hotel Růže", query: "Hotel Ruze, Cesky Krumlov, Czech Republic", area: "老城东侧高地", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "16 世纪耶稣会修道院改建的五星级传奇酒店，文艺复兴拱顶与河湾观景露台绝美", lat: 48.8101, lng: 14.3176 }
      ]
    },
    food: {
      budgetText: "捷克啤酒馆简餐 ¥90–150 · 地窖烤肉正餐 ¥180–320",
      dishes: [
        { name: "炭烤猪肘 (Pečené vepřové koleno)", price: "360–490 CZK", note: "外皮焦脆、肉质多汁，配酸菜、辣根与黑面包，一只足够两人分食" },
        { name: "奶油炖牛肉配面包饺 (Svíčková)", price: "260–340 CZK", note: "捷克国菜，根茎蔬菜奶油酱炖牛里脊，佐蔓越莓酱与切片面团饺" },
        { name: "南波希米亚大蒜汤 (Česnečka)", price: "95–135 CZK", note: "热气腾腾的蒜香清汤配烤面包丁与融化芝士，微凉傍晚极其开胃" }
      ],
      spots: [
        { name: "Krčma Šatlava", query: "Krcma Satlava, Cesky Krumlov, Czech Republic", type: "中世纪地窖炭烤酒馆", price: "人均¥180–260", priceCny: 220, note: "人气最高的中世纪石砌地窖餐厅，明火烤猪肘与牛排烟火气十足，须提前预约", lat: 48.8106, lng: 14.3163 },
        { name: "Papa's Living Restaurant", query: "Papa's Living Restaurant, Cesky Krumlov, Czech Republic", type: "伏尔塔瓦河畔露台", price: "人均¥170–260", priceCny: 215, note: "紧邻河道，既有捷克烤肋排也有出色意面，夏季河边露台极难抢", lat: 48.8124, lng: 14.3168 },
        { name: "Depo Pub", query: "Depo Pub, Cesky Krumlov, Czech Republic", type: "本地人爱去的啤酒馆", price: "人均¥110–170", priceCny: 140, note: "避开高价游客区，鲜酿比尔森生啤与传统捷克炖牛肉价格实在", lat: 48.8132, lng: 14.3179 },
        { name: "Kolektiv Café", query: "Kolektiv Cafe, Cesky Krumlov, Czech Republic", type: "河畔精品咖啡早午餐", price: "人均¥75–120", priceCny: 95, note: "老城内品质最稳的第三波咖啡馆，酸种吐司与手冲咖啡水准极佳", lat: 48.8095, lng: 14.3156 }
      ],
      tip: "CK 小镇务必住上一晚，早上 9 点前和下午 5 点后才是真正属于行者的童话时刻；地窖餐厅 Krčma Šatlava 旺季建议提前 3 天发邮件订位。"
    }
  },

  corfu: {
    stay: {
      districts: [
        { name: "科孚老城 (Corfu Old Town / Kerkyra)", tag: "首推 · 威尼斯世界遗产", why: "法式拱廊 Liston、威尼斯双堡与迷宫般石巷集中于此，公交总站可辐射全岛。" },
        { name: "帕莱奥卡斯特里察 (Paleokastritsa)", tag: "翡翠海湾悬崖", why: "西岸最美三叶草海湾，悬崖修道院与蓝洞浮潜绝佳，适合度假自驾。" },
        { name: "东北岸海湾 (Kassiopi / Kalami)", tag: "静谧贵族海岸", why: "杜雷尔家族《希腊三部曲》故事发生地，鹅卵石海湾清澈见底，私密别墅云集。" }
      ],
      avoid: "南端 Kavos 属于廉价派对镇，喧闹杂乱且远离主要人文景观与精华海滩，强烈不推荐。",
      priceTiers: { budget: "¥420–780/晚", mid: "¥950–1,800/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Pink Palace", query: "The Pink Palace, Agios Gordios, Corfu, Greece", area: "西岸阿吉奥斯戈尔迪奥斯", priceCny: 420, priceHint: "约¥320–560", note: "爱奥尼亚海崖边的知名青旅，含早晚餐与私人海滩，适合年轻背包客", lat: 39.5469, lng: 19.8528 },
        { tier: "舒适/连锁", name: "Cavalieri Hotel", query: "Cavalieri Hotel, Corfu, Greece", area: "老城斯皮阿纳达广场", priceCny: 1250, priceHint: "约¥1,000–1,650", note: "17 世纪威尼斯贵族宅邸，屋顶酒吧俯瞰老堡与阿尔巴尼亚海岸线", lat: 39.6223, lng: 19.9242 },
        { tier: "口碑精品", name: "Bella Venezia", query: "Bella Venezia, Corfu, Greece", area: "老城边缘安静街区", priceCny: 1380, priceHint: "约¥1,100–1,750", note: "新古典主义粉红老宅，带热带花园早餐，步行 5 分钟至 Liston 拱廊", lat: 39.6211, lng: 19.9225 },
        { tier: "传奇奢华", name: "Corfu Imperial, A Grecotel Resort to Live", query: "Corfu Imperial Grecotel, Kommeno, Corfu, Greece", area: "科梅诺私人半岛", priceCny: 3600, priceHint: "约¥3,000+", note: "独享丝柏覆满的私人半岛与四处沙滩，水岸套房尽显爱奥尼亚贵族气派", lat: 39.6626, lng: 19.8539 }
      ]
    },
    food: {
      budgetText: "烤肉卷与咖啡 ¥55–110 · 威尼斯风味希腊正餐 ¥180–340",
      dishes: [
        { name: "科孚香料炖肉面 (Pastitsada)", price: "€14–20", note: "威尼斯统治遗风名菜，公鸡或小牛肉加肉桂、丁香、红酒与番茄慢炖拌粗管面" },
        { name: "白葡萄酒蒜香炖小牛肉 (Sofrito)", price: "€15–22", note: "薄切小牛肉以大量大蒜、欧芹与白醋慢煨，酸香柔和配土豆泥" },
        { name: "金橘甜酒与蜜饯 (Kumquat)", price: "€5–12", note: "19 世纪引入科孚的特色柑橘，酿成亮橙色利口酒或糖渍果脯" }
      ],
      spots: [
        { name: "Taverna Ninos", query: "Taverna Ninos, Corfu, Greece", type: "老城巷弄家庭老馆", price: "人均¥160–240", priceCny: 200, note: "本地食客与老饕力荐的传统小馆，Pastitsada 与 Sofrito 地道不宰客", lat: 39.6248, lng: 19.9222 },
        { name: "Rex Restaurant", query: "Rex Restaurant, Corfu, Greece", type: "百年拱廊旁老牌名店", price: "人均¥220–330", priceCny: 275, note: "1932 年开业至今，菜品融合威尼斯与爱奥尼亚海鲜风味，服务优雅", lat: 39.6237, lng: 19.9235 },
        { name: "Pomo d'Oro", query: "Pomo d'Oro, Corfu, Greece", type: "老城广场创意地中海菜", price: "人均¥280–420", priceCny: 350, note: "隐于静谧小广场的高分现代希腊料理，善用科孚本土时令食材", lat: 39.6231, lng: 19.9204 },
        { name: "Papagiorgis Patisserie", query: "Papagiorgis Patisserie, Corfu, Greece", type: "百年手工冰淇淋甜品店", price: "人均¥35–60", priceCny: 48, note: "1924 年创立，必点科孚金橘、无花果与黑巧克力手工冰淇淋", lat: 39.6241, lng: 19.9218 }
      ],
      tip: "科孚老城 Liston 拱廊正对广场的咖啡馆适合喝杯冰咖啡 Frappé 看板球赛，但正餐建议往内巷走两步，味道更好且价格便宜三成。"
    }
  },

  faroe: {
    stay: {
      districts: [
        { name: "托尔斯港旧城与港口 (Tórshavn Centre & Tinganes)", tag: "首推 · 草皮木屋核心", why: "紧邻世界上最古老的议会半岛与码头，餐馆、租车行、渡轮与巴士总站全部集中于此。" },
        { name: "托尔斯港高地观景区 (Oyggjarvegur / Gundadalur)", tag: "俯瞰北大西洋", why: "驾车 5 分钟即可进城，拥有开阔海峡视野与充裕免费停车位。" },
        { name: "沃格岛机场周边 (Vágar / Sørvágur)", tag: "米基内斯与海上悬湖近邻", why: "方便一早登船去海鹦岛或徒步海上悬湖，适合首尾两晚衔接航班。" }
      ],
      avoid: "群岛餐馆极少且多在 21 点前打烊，无自驾千万不要住在没有餐饮配套的外岛小村，否则连晚饭都难以解决。",
      priceTiers: { budget: "¥750–1,250/晚", mid: "¥1,600–2,600/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "62°N Guesthouse", query: "62N Guesthouse, Torshavn, Faroe Islands", area: "托尔斯港市中心", priceCny: 880, priceHint: "约¥720–1,150", note: "位置绝佳的高性价比旅馆，步行 2 分钟到旧港与主街，提供共用厨房", lat: 62.0112, lng: -6.7718 },
        { tier: "舒适/连锁", name: "Hotel Brandan", query: "Hotel Brandan, Torshavn, Faroe Islands", area: "冈达达卢尔公园旁", priceCny: 1850, priceHint: "约¥1,550–2,350", note: "四星级环保设计酒店，带免费停车场、桑拿与户外热水浴缸", lat: 62.0189, lng: -6.7798 },
        { tier: "口碑精品", name: "Hotel Havgrím Seaside Hotel 1948", query: "Hotel Havgrim Seaside Hotel 1948, Torshavn, Faroe Islands", area: "海滨石滩旁", priceCny: 2450, priceHint: "约¥2,000–3,100", note: "1948 年老别墅改建的北欧海滨精品酒店，直面诺尔索伊岛日出", lat: 62.0056, lng: -6.7681 },
        { tier: "高端度假", name: "Hotel Føroyar", query: "Hotel Foroyar, Torshavn, Faroe Islands", area: "托尔斯港山坡高地", priceCny: 2850, priceHint: "约¥2,300–3,600", note: "法罗地标草皮屋顶建筑，全海景落地窗俯瞰整座港口，配顶级北欧水疗", lat: 62.0203, lng: -6.7946 }
      ]
    },
    food: {
      budgetText: "港口轻食与鱼汤 ¥140–240 · 北欧海鲜/发酵料理 ¥450–1,200",
      dishes: [
        { name: "风干发酵羊肉 (Ræst / Skerpikjøt)", price: "220–380 DKK", note: "法罗群岛千年传统风干技艺，海风自然发酵出浓郁奶酪般的鲜香" },
        { name: "北大西洋法罗三文鱼 (Faroese Salmon)", price: "240–350 DKK", note: "冰冷急流峡湾养殖，肉质紧实甘甜，刺身与低温慢煎皆为世界顶级" },
        { name: "法罗海螯虾配酸奶酱 (Langoustine)", price: "280–420 DKK", note: "现捕深海海螯虾肉质弹甜，是托尔斯港海鲜餐厅的招牌前菜" }
      ],
      spots: [
        { name: "Barbara Fish House", query: "Barbara Fish House, Torshavn, Faroe Islands", type: "草皮屋顶海鲜名馆", price: "人均¥450–680", priceCny: 560, note: "藏在老城黑木草皮老宅内，西班牙 Tapas 风格呈现法罗海螯虾、青口与鳕鱼", lat: 62.0091, lng: -6.7704 },
        { name: "Áarstova", query: "Aarstova, Torshavn, Faroe Islands", type: "法罗慢炖羊肉名店", price: "人均¥520–780", priceCny: 650, note: "17 世纪木屋餐厅，以低温慢炖法罗本地羊肉和浓郁肉汁闻名全岛", lat: 62.0093, lng: -6.7707 },
        { name: "Ræst", query: "Raest, Torshavn, Faroe Islands", type: "发酵料理米其林推荐", price: "人均¥950–1,400", priceCny: 1180, note: "专攻法罗古老发酵食材的先锋餐厅，风味独特且座位极少，须提早订位", lat: 62.0092, lng: -6.7709 },
        { name: "Paname Café", query: "Paname Cafe, Torshavn, Faroe Islands", type: "市中心人气早午餐咖啡", price: "人均¥130–210", priceCny: 170, note: "紧邻老书店，热汤、开放式三明治与手工蛋糕在风雨天极其治愈", lat: 62.0101, lng: -6.7726 }
      ],
      tip: "法罗群岛使用丹麦克朗（DKK），刷卡几乎全覆盖；优质餐厅座位极少，旺季务必提前 2–4 周在线预订，超市自购三文鱼性价比极高。"
    }
  },

  baalbek: {
    stay: {
      districts: [
        { name: "杰迈泽与马尔米哈伊尔 (Gemmayzeh & Mar Mikhael)", tag: "首推 · 艺术夜生活", why: "法式殖民老宅、独立画廊、咖啡馆与夜酒吧最密集的街区，年轻活力十足。" },
        { name: "哈姆拉区 (Hamra)", tag: "知识分子与美食", why: "紧邻贝鲁特美国大学 (AUB)，老派咖啡馆、书店与地道黎巴嫩小馆林立，价格亲民。" },
        { name: "宰图纳湾与市中心 (Zaitunay Bay & Downtown)", tag: "地中海滨奢华", why: "游艇码头与五星酒店聚集，滨海大道 Corniche 散步看鸽子岩日落极佳。" }
      ],
      avoid: "出发前务必核实黎巴嫩最新安全局势与领事提醒；南郊达希耶及部分边界敏感区切勿贸然前往，前往巴勒贝克神庙建议聘用正规当地司机包车当日往返。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥750–1,450/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Grand Meshmosh Hotel", query: "The Grand Meshmosh Hotel, Beirut, Lebanon", area: "杰迈泽圣尼古拉斯阶梯", priceCny: 360, priceHint: "约¥260–500", note: "人气极高的文艺青旅与精品旅馆，带阳光花园酒吧，氛围松弛友好", lat: 33.8952, lng: 35.5128 },
        { tier: "舒适/连锁", name: "Crowne Plaza Beirut", query: "Crowne Plaza Beirut, Beirut, Lebanon", area: "哈姆拉主街", priceCny: 980, priceHint: "约¥800–1,300", note: "哈姆拉核心地标，设施稳妥且电力网络保障完善，步行即达 AUB 校园", lat: 33.8965, lng: 35.4819 },
        { tier: "口碑精品", name: "Albergo Hotel", query: "Albergo Hotel, Beirut, Lebanon", area: "阿什拉菲耶区", priceCny: 1950, priceHint: "约¥1,600–2,500", note: "罗莱夏朵成员，1930 年代黎巴嫩奥斯曼古宅，屋顶花园与古董家具极尽风华", lat: 33.8891, lng: 35.5123 },
        { tier: "传奇奢华", name: "Phoenicia Beirut", query: "Phoenicia Beirut, Beirut, Lebanon", area: "宰图纳湾海滨", priceCny: 2800, priceHint: "约¥2,300+", note: "中东黄金时代传奇地标酒店，俯瞰地中海游艇港，泳池与服务堪称贝鲁特名片", lat: 33.9006, lng: 35.4979 }
      ]
    },
    food: {
      budgetText: "街头卷饼与烤饼 ¥25–55 · 黎巴嫩冷热前菜正餐 ¥140–280",
      dishes: [
        { name: "黎巴嫩前菜拼盘 (Mezze)", price: "$12–25", note: "鹰嘴豆泥、烤茄子泥、塔布勒欧芹沙拉与炸鹰嘴豆丸，黎巴嫩餐桌灵魂" },
        { name: "百里香芝麻烤饼 (Manakish)", price: "$2–4", note: "现烤薄饼刷橄榄油撒百里香芝麻粉 (Za'atar) 或融化阿卡维奶酪，国民早餐" },
        { name: "生牛肉碎麦饼 (Kibbeh Nayyeh)", price: "$12–18", note: "新鲜嫩羊肉或牛肉与细麦碎捶打成泥，淋初榨橄榄油配洋葱薄荷生食" }
      ],
      spots: [
        { name: "Barbar", query: "Barbar Restaurant, Hamra, Beirut, Lebanon", type: "24 小时街头传奇小吃", price: "人均¥35–65", priceCny: 50, note: "哈姆拉无人不知的国民档口，沙威玛烤肉卷、现榨石榴汁与烤饼极地道", lat: 33.8954, lng: 35.4847 },
        { name: "Em Sherif Café", query: "Em Sherif Cafe, Beirut, Lebanon", type: "黎巴嫩精致国民菜", price: "人均¥220–360", priceCny: 290, note: "黎巴嫩最负盛名的精致本土餐饮品牌，Mezze 前菜与烤肉水准无可挑剔", lat: 33.9012, lng: 35.4988 },
        { name: "Tawlet", query: "Tawlet, Mar Mikhael, Beirut, Lebanon", type: "农夫市集妈妈厨房", price: "人均¥180–260", priceCny: 220, note: "每天邀请不同黎巴嫩乡村母亲掌勺，自助形式一次尝遍各地绝版家常菜", lat: 33.8993, lng: 35.5249 },
        { name: "Al Falamanki", query: "Al Falamanki, Beirut, Lebanon", type: "老庭院水烟与早餐", price: "人均¥130–210", priceCny: 170, note: "充满怀旧贝鲁特氛围的露天花园，全天供应丰盛黎巴嫩早午餐与烤肉", lat: 33.8886, lng: 35.5059 }
      ],
      tip: "贝鲁特因金融波动多使用美元现金结算，建议随身携带小额崭新美元钞票；在巴勒贝克遗址游览后，别忘了在贝卡谷地品尝一盘当地特有的 Sfiha 羊肉馅饼。"
    }
  },

  cologne: {
    stay: {
      districts: [
        { name: "老城与大教堂核心 (Altstadt-Nord)", tag: "首推 · 出站即达大教堂", why: "科隆中央火车站与科隆大教堂咫尺之遥，莱茵河畔与百年啤酒馆步行全覆盖。" },
        { name: "比利时区 (Belgisches Viertel)", tag: "独立设计与咖啡馆", why: "科隆最时髦的文青街区，布鲁塞尔广场周边满是设计师买手店、精酿吧与创意餐厅。" },
        { name: "埃伦费尔德 (Ehrenfeld)", tag: "街头艺术与夜生活", why: "工业风涂鸦与 Livehouse 聚集地，乘坐 U-Bahn 10 分钟直达市中心，住宿更具性价比。" }
      ],
      avoid: "科隆展会期间（如科隆游戏展 Gamescom、家具展）酒店房价可暴涨 3–4 倍，务必避开或提前数月预订；火车站北侧深夜略杂乱。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥900–1,600/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Motel One Köln-Neumarkt", query: "Motel One Koln-Neumarkt, Cologne, Germany", area: "新市场广场", priceCny: 720, priceHint: "约¥600–920", note: "德系高颜值平价设计连锁标杆，步行 10 分钟到大教堂，交通枢纽极便利", lat: 50.9356, lng: 6.9478 },
        { tier: "舒适/连锁", name: "25hours Hotel The Circle", query: "25hours Hotel The Circle, Cologne, Germany", area: "老城西侧圆形地标", priceCny: 1280, priceHint: "约¥1,050–1,750", note: "1960 年代复古太空主题设计酒店，顶层 Monkey Bar 俯瞰科隆大教堂双塔", lat: 50.9421, lng: 6.9429 },
        { tier: "口碑精品", name: "Hotel im Wasserturm", query: "Hotel im Wasserturm, Cologne, Germany", area: "老城南侧水塔地标", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "19 世纪欧洲最大砖砌水塔改造，高空 360 度全景露台俯瞰莱茵城景", lat: 50.9317, lng: 6.9499 },
        { tier: "传奇奢华", name: "Excelsior Hotel Ernst", query: "Excelsior Hotel Ernst, Cologne, Germany", area: "科隆大教堂正对面", priceCny: 2950, priceHint: "约¥2,400+", note: "1863 年开业的立鼎世传奇大酒店，推窗即触哥特尖塔，内设米其林星级餐厅", lat: 50.9412, lng: 6.9562 }
      ]
    },
    food: {
      budgetText: "科隆啤酒馆简餐 ¥110–180 · 莱茵风味正餐 ¥220–380",
      dishes: [
        { name: "科隆上发酵鲜啤 (Kölsch)", price: "€2.2–2.6/杯", note: "仅在科隆酿造，盛于 200ml 细长玻璃杯，喝完前若不盖杯垫侍者会自动续杯" },
        { name: "莱茵酸焖牛肉 (Rheinischer Sauerbraten)", price: "€19–26", note: "牛肉以红酒醋与香料腌制数日后慢焖，配葡萄干甜酸酱与土豆球" },
        { name: "半只公鸡奶酪包 (Halve Hahn)", price: "€6–9", note: "名字叫“半只鸡”实则是厚切陈年高达奶酪配黑麦面包、黄油与洋葱芥末" }
      ],
      spots: [
        { name: "Früh am Dom", query: "Fruh am Dom, Cologne, Germany", type: "百年大教堂啤酒屋", price: "人均¥160–240", priceCny: 200, note: "1904 年开业，距大教堂仅百米，多层地窖大厅喝鲜啤啃烤猪肘氛围拉满", lat: 50.9403, lng: 6.9569 },
        { name: "Brauhaus Päffgen", query: "Brauhaus Paffgen, Cologne, Germany", type: "本地老饕私藏酒坊", price: "人均¥150–230", priceCny: 190, note: "坚持只在自家酒馆供应的 Päffgen Kölsch 鲜啤，烤猪肘与血肠口碑极佳", lat: 50.9429, lng: 6.9455 },
        { name: "Lommerzheim", query: "Lommerzheim, Cologne, Germany", type: "莱茵东岸传奇猪排馆", price: "人均¥140–210", priceCny: 175, note: "老派蓝领酒馆，超厚炭烤猪排配洋葱与鲜啤，科隆人心中的城市图腾", lat: 50.9351, lng: 6.9708 },
        { name: "Café Reichard", query: "Cafe Reichard, Cologne, Germany", type: "1855 年大教堂咖啡馆", price: "人均¥85–140", priceCny: 110, note: "直面科隆大教堂正立面，黑森林蛋糕与热巧克力下午茶极为经典", lat: 50.9406, lng: 6.9566 }
      ],
      tip: "在科隆啤酒屋 (Brauhaus) 穿蓝围裙的侍者 (Köbes) 说话直接甚至带点幽默毒舌，属于当地文化特色；不想再续杯 Kölsch 时，务必把纸杯垫盖在杯口。"
    }
  },

  kunming: {
    stay: {
      districts: [
        { name: "翠湖与文林街片区", tag: "首推 · 春城文脉核心", why: "冬季看红嘴鸥、漫步云南大学老校区与陆军讲武堂，独立咖啡馆与老茶馆密度全城最高。" },
        { name: "南屏街与昆明老街", tag: "商业美食枢纽", why: "地铁 2/3 号线交汇，老街骑楼、过桥米线老字号与夜市步行即达，初访最省心。" },
        { name: "滇池海埂大坝周边", tag: "湖光观鸥度假", why: "面朝西山睡美人与滇池水面，远离市区喧嚣，适合亲子与休闲度假。" }
      ],
      avoid: "昆明站周边拉客多且环境老旧，长水机场距市区 25 公里，除非早晚红眼航班，均不建议住这两个区域。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥400–850/晚", luxury: "¥1,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "全季酒店（昆明翠湖店）", query: "全季酒店 翠湖 昆明", area: "翠湖东路", priceCny: 310, priceHint: "约¥240–420", note: "步行 3 分钟即到翠湖公园与省图，位置清幽且出入极方便", lat: 25.0491, lng: 102.7072 },
        { tier: "舒适/连锁", name: "昆明翠湖宾馆", query: "昆明翠湖宾馆 昆明", area: "翠湖南路", priceCny: 760, priceHint: "约¥620–1,050", note: "1956 年开业的老牌国宾馆，正对翠湖，老派质感与园林服务备受好评", lat: 25.0459, lng: 102.7034 },
        { tier: "口碑精品", name: "昆明君悦酒店", query: "昆明君悦酒店 昆明", area: "恒隆广场核心", priceCny: 1380, priceHint: "约¥1,150–1,800", note: "春城现代奢华新标杆，融入铜艺与滇西美学，餐厅与水疗水准极高", lat: 25.0398, lng: 102.7248 },
        { tier: "高端度假", name: "昆明洲际酒店", query: "昆明洲际酒店 昆明", area: "滇池国家旅游度假区", priceCny: 1250, priceHint: "约¥1,000–1,650", note: "园林式蝶舞主题度假酒店，步行可达海埂大坝，观鸥与散步极惬意", lat: 24.9708, lng: 102.6625 }
      ]
    },
    food: {
      budgetText: "米线与菜市场小吃 ¥20–45 · 野生菌火锅/滇菜 ¥90–180",
      dishes: [
        { name: "小锅米线与豆花米线", price: "¥14–22", note: "铜锅现煮鲜肉酸腌菜小锅米线，或拌入嫩豆花、甜酱油与冬菜的干拌米线" },
        { name: "汽锅鸡", price: "¥88–138", note: "建水紫陶汽锅不加一滴水，全靠蒸汽凝结出金黄醇厚的土鸡原汤" },
        { name: "野生菌土鸡火锅", price: "¥140–220/位", note: "6–9 月雨季必吃，鸡枞、干巴菌、见手青与松茸同锅慢炖，鲜掉眉毛" }
      ],
      spots: [
        { name: "篆新农贸市场", query: "大观篆新农贸市场 昆明", type: "春城碳水水果天堂", price: "人均¥30–60", priceCny: 45, note: "辣辣小吃豆花米线、木姜子鸡脚、鲜奶米布与稀奇热带水果一站打卡", lat: 25.0346, lng: 102.6957 },
        { name: "福照楼汽锅鸡（胜利堂店）", query: "福照楼 胜利堂 昆明", type: "老牌滇菜名馆", price: "人均¥95–140", priceCny: 115, note: "老洋房里的昆明老字号，汽锅鸡、凉米线与宣威火腿口碑常年在线", lat: 25.0411, lng: 102.7115 },
        { name: "菌故·野生菌火锅", query: "菌故 昆明", type: "高分野生菌专门店", price: "人均¥140–190", priceCny: 165, note: "菌类品种齐全且服务员严格计时防中毒，汤底鲜甜醇厚", lat: 25.0422, lng: 102.7186 },
        { name: "端仕小锅", query: "端仕小锅 昆明", type: "百年小锅米线老店", price: "人均¥25–45", priceCny: 35, note: "招牌小锅卤饵丝与小锅米线锅气足，加一勺油辣椒与脆哨极过瘾", lat: 25.0439, lng: 102.7141 },
        { name: "铁朋小锅米线", query: "铁朋小锅米线 昆明", type: "本地人排队长龙店", price: "人均¥20–35", priceCny: 28, note: "老城区烟火小店，鲜肉量大、酸腌菜提味极佳，清晨至午市人气极旺", lat: 25.0394, lng: 102.7289 }
      ],
      tip: "吃野生菌火锅务必等服务员取走计时器、彻底煮沸够时间再动筷；篆新农贸市场建议上午 9:00–11:30 逛，种类最全且不至于卖空。"
    }
  },

  shaoxing: {
    stay: {
      districts: [
        { name: "仓桥直街与书圣故里片区", tag: "首推 · 原生态水乡老城", why: "青石板、乌篷船与台门老宅保存完整，清晨听摇橹声、傍晚逛老街酒肆最有绍兴韵味。" },
        { name: "鲁迅故里与沈园周边", tag: "初访交通最便捷", why: "毗邻地铁鲁迅故里站，步行可达百草园、三味书屋与沈园夜景，餐饮配套成熟。" },
        { name: "会稽山阳明故里/兰亭度假区", tag: "山水隐逸", why: "距市区 15–20 分钟车程，竹林山景与禅意温泉酒店适合纯放空。" }
      ],
      avoid: "绍兴北站（高铁站）位于镜湖新区以北，距老城区较远，不建议住高铁站旁；仓桥直街部分临河老木屋隔音较差，选精品民宿时留意评价。",
      priceTiers: { budget: "¥160–320/晚", mid: "¥420–880/晚", luxury: "¥1,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "全季酒店（绍兴鲁迅故里店）", query: "全季酒店 鲁迅故里 绍兴", area: "中兴中路", priceCny: 290, priceHint: "约¥220–390", note: "步行 5 分钟至鲁迅故里与地铁站，干净稳妥的出行落脚点", lat: 29.9974, lng: 120.5858 },
        { tier: "舒适/连锁", name: "绍兴咸亨酒店", query: "绍兴咸亨酒店 绍兴", area: "鲁迅中路", priceCny: 620, priceHint: "约¥480–850", note: "百年老字号改建的五星级文化酒店，一楼即是孔乙己堂吃茴香豆与太雕酒", lat: 29.9949, lng: 120.5831 },
        { tier: "口碑精品", name: "绍兴饭店", query: "绍兴饭店 绍兴", area: "府山脚下环山路", priceCny: 880, priceHint: "约¥720–1,250", note: "白墙黛瓦的中式园林国宾馆，推窗见府山越王台，步行至仓桥直街 5 分钟", lat: 30.0012, lng: 120.5736 },
        { tier: "高端度假", name: "绍兴兰亭安麓", query: "绍兴兰亭安麓 绍兴", area: "会稽山阳明路", priceCny: 2680, priceHint: "约¥2,200–3,600", note: "明清徽派古建筑异地复建与大师设计结合，坐拥会稽山竹海秘境", lat: 29.9478, lng: 120.6184 }
      ]
    },
    food: {
      budgetText: "老街小吃与黄酒奶茶 ¥25–55 · 绍兴菜馆正餐 ¥80–150",
      dishes: [
        { name: "绍兴醉鸡与醉蟹", price: "¥58–128", note: "以十年陈花雕酒、糟卤浸渍，酒香入骨、肉质滑嫩微甜" },
        { name: "梅干菜扣肉与绍三鲜", price: "¥55–88", note: "晒足阳光的乌干菜吸饱五花肉油脂；绍三鲜则汇集肉丸、鱼丸、蛋饺与河虾" },
        { name: "茴香豆配温太雕酒", price: "¥28–48", note: "鲁迅笔下的地道风物，冬季温一壶琥珀色太雕黄酒，微醺暖身" }
      ],
      spots: [
        { name: "寻宝记绍兴菜（仓桥直街店）", query: "寻宝记绍兴菜 仓桥直街 绍兴", type: "口碑人气绍兴菜", price: "人均¥95–135", priceCny: 115, note: "最受外地游客欢迎的精致绍兴菜，花雕醉鸡、臭豆腐双拼与黄酒布丁水准稳", lat: 29.9985, lng: 120.5764 },
        { name: "孔乙己酒家（仓桥直街店）", query: "孔乙己酒家 仓桥直街 绍兴", type: "老牌地道越菜馆", price: "人均¥90–130", priceCny: 110, note: "临河老宅用餐，霉千张蒸肉、油炸臭豆腐与手工现打黄酒风味醇厚", lat: 29.9994, lng: 120.5767 },
        { name: "同心楼", query: "同心楼 绍兴", type: "本地人早餐面馆老字号", price: "人均¥20–35", priceCny: 28, note: "生煎包底脆汁多，配一碗笋干肉丝次坞打面或榨面，烟火气十足", lat: 30.0029, lng: 120.5808 },
        { name: "绘璟轩（黄酒奶茶）", query: "绘璟轩 仓桥直街 绍兴", type: "网红黄酒甜品铺", price: "人均¥25–40", priceCny: 32, note: "首创黄酒奶茶与黄酒棒冰，淡淡糯米酒香融合茶奶，逛街解腻必尝", lat: 29.9978, lng: 120.5762 },
        { name: "高老太奶油小攀", query: "高老太奶油小攀 绍兴", type: "非遗街头小点", price: "人均¥10–20", priceCny: 15, note: "仓桥直街现烤蛋清泡芙塔，外皮微脆、顶层蛋白霜入口即化", lat: 30.0002, lng: 120.5769 }
      ],
      tip: "绍兴黄酒后劲较足，初次尝试切勿贪杯；书圣故里的墨池与题扇桥附近藏着不少无名老面馆和酒作坊，值得放慢脚步边走边喝。"
    }
  },

  nikko: {
    stay: {
      districts: [
        { name: "日光站至东照宫山脚 (Nikko Town)", tag: "首推 · 遗产步行便捷", why: "靠近东武/JR 日光站与神桥，餐饮便利，次日清晨可抢在团客前步行入东照宫。" },
        { name: "中禅寺湖畔 (Lake Chuzenji)", tag: "红叶湖景奢华度假", why: "海拔 1269 米的火山堰塞湖，秋枫与冬雪绝美，聚集百年外交官别墅与顶奢酒店。" },
        { name: "鬼怒川温泉或奥日光汤元", tag: "硫磺秘汤温泉", why: "奥日光汤元拥有乳白色天然硫磺泉，适合走完战场之原湿地后泡汤解乏。" }
      ],
      avoid: "10 月下旬至 11 月上旬红叶季伊吕波山道极易严重堵车，此时建议直接住中禅寺湖畔并错峰早出，避免在路上耗掉半天。",
      priceTiers: { budget: "¥450–800/晚", mid: "¥1,100–2,200/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Nikko Park Lodge Tobu Station", query: "Nikko Park Lodge Tobu Station, Nikko, Japan", area: "东武日光站步行 3 分钟", priceCny: 520, priceHint: "约¥420–720", note: "干净舒适的西洋民宿风格旅店，交通无敌便利，适合轻装游览", lat: 36.7478, lng: 139.6212 },
        { tier: "舒适/连锁", name: "Nikko Kanaya Hotel", query: "Nikko Kanaya Hotel, Nikko, Japan", area: "神桥旁高地", priceCny: 1950, priceHint: "约¥1,600–2,600", note: "1873 年开业的日本现存最古老西洋度假酒店，爱因斯坦曾下榻，历史底蕴深厚", lat: 36.7525, lng: 139.6056 },
        { tier: "口碑精品", name: "Fufu Nikko", query: "Fufu Nikko, Nikko, Japan", area: "田母泽御用邸旁", priceCny: 4200, priceHint: "约¥3,500–5,500", note: "隐于皇室旧邸松林中的顶级温泉旅馆，每间均带私汤，一泊二食铁板烧极佳", lat: 36.7511, lng: 139.5912 },
        { tier: "传奇奢华", name: "The Ritz-Carlton, Nikko", query: "The Ritz-Carlton Nikko, Nikko, Japan", area: "中禅寺湖东岸", priceCny: 5800, priceHint: "约¥4,800+", note: "全球首家自带天然硫磺温泉大浴场的丽思卡尔顿，直面中禅寺湖与男体山", lat: 36.7376, lng: 139.4938 }
      ]
    },
    food: {
      budgetText: "汤波荞麦面 ¥70–130 · 怀石/百年洋食 ¥220–480",
      dishes: [
        { name: "日光汤波料理 (Nikko Yuba)", price: "1,500–3,500 JPY", note: "比京都汤叶更厚实的双层豆皮，生食蘸芥末酱油或炖煮皆豆香浓郁" },
        { name: "百年金谷咖喱派 (Kanaya Curry)", price: "2,200–2,800 JPY", note: "金谷酒店传承百年的昭和洋食，椰奶香气柔和，常配鸭肉或日光虹鳟" },
        { name: "炸汤波馒头 (Age-Yuba Manju)", price: "250–300 JPY", note: "东武日光站前的街头名物，酥脆咸香外皮包着微甜红豆馅，现炸烫口" }
      ],
      spots: [
        { name: "Sakaeya", query: "Sakaeya Age Yuba Manju, Nikko, Japan", type: "车站前炸汤波馒头", price: "人均¥20–35", priceCny: 28, note: "东武日光站正对面，撒上粗粒海盐的炸汤波红豆馒头咸甜交织，必买伴手", lat: 36.7471, lng: 139.6224 },
        { name: "Yuba Tei Masudaya", query: "Yuba Tei Masudaya, Nikko, Japan", type: "老街人气汤波定食", price: "人均¥140–220", priceCny: 180, note: "主打全套汤波怀石午餐，从刺身汤波、煮汤波到豆浆锅一次满足", lat: 36.7498, lng: 139.6122 },
        { name: "Meiji no Yakata", query: "Meiji no Yakata, Nikko, Japan", type: "明治石造洋馆西餐", price: "人均¥220–340", priceCny: 280, note: "坐落于东照宫林间百年石屋，蛋包饭与传奇起司蛋糕 Nirvana 闻名全日本", lat: 36.7556, lng: 139.6015 },
        { name: "Tonkatsu Asai", query: "Tonkatsu Asai, Nikko, Japan", type: "中禅寺湖超厚炸猪排", price: "人均¥110–170", priceCny: 140, note: "湖畔仅六席的排队神店，酱汁炸猪排盖饭分量惊人且肉质多汁", lat: 36.7396, lng: 139.4959 }
      ],
      tip: "日光大部分老店在 17:00–18:00 即打烊，若未预订温泉旅馆的一泊二食，务必提前查好晚间营业的餐厅或在车站周边解决晚餐。"
    }
  },

  salamanca: {
    stay: {
      districts: [
        { name: "马约尔广场周边 (Plaza Mayor & Centro)", tag: "首推 · 黄金砂岩心脏", why: "坐拥全西班牙最美巴洛克广场，步行 5 分钟覆盖萨拉曼卡大学、贝壳之家与双主教堂。" },
        { name: "大学与老教堂片区 (Zona Universitaria)", tag: "书香静谧老城", why: "紧邻 1218 年建校的古老大学与罗马古桥，比广场旁更安静，夜景极其迷人。" }
      ],
      avoid: "河对岸或火车站周边的现代住宅区缺乏黄金古城氛围，且古城本就很小，完全没必要为了省几十元住到城外。",
      priceTiers: { budget: "¥300–520/晚", mid: "¥680–1,200/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Recondo Hostel", query: "Recondo Hostel, Salamanca, Spain", area: "马约尔广场北侧", priceCny: 320, priceHint: "约¥240–440", note: "干净现代的市中心旅馆，步行 4 分钟即到马约尔广场与 Tapas 街", lat: 40.9675, lng: -5.6631 },
        { tier: "舒适/连锁", name: "NH Collection Salamanca Palacio de Castellanos", query: "NH Collection Salamanca Palacio de Castellanos, Salamanca, Spain", area: "圣埃斯特万修道院对面", priceCny: 980, priceHint: "约¥820–1,350", note: "16 世纪宫殿改建，哥特式回廊中庭极美，步行至大教堂仅 3 分钟", lat: 40.9614, lng: -5.6634 },
        { tier: "口碑精品", name: "Grand Hotel Don Gregorio", query: "Grand Hotel Don Gregorio, Salamanca, Spain", area: "老城核心", priceCny: 1480, priceHint: "约¥1,200–1,950", note: "15 世纪贵族宅邸精品酒店，典雅私密且附设水疗中心", lat: 40.9616, lng: -5.6641 },
        { tier: "传奇奢华", name: "Hospes Palacio de San Esteban", query: "Hospes Palacio de San Esteban, Salamanca, Spain", area: "老城南缘高地", priceCny: 1950, priceHint: "约¥1,600–2,600", note: "多明我会古修道院改建的五星传奇，花园泳池直面双主教堂金色剪影", lat: 40.9603, lng: -5.6626 }
      ]
    },
    food: {
      budgetText: "Tapas 串吧 ¥80–140 · 卡斯蒂利亚烤乳猪正餐 ¥200–350",
      dishes: [
        { name: "吉胡埃洛伊比利亚火腿 (Jamón Ibérico de Guijuelo)", price: "€16–26/盘", note: "萨拉曼卡省特产顶级橡果黑毛猪火腿，油脂晶莹、咸香回甘" },
        { name: "卡斯蒂利亚肉派 (Hornazo)", price: "€4–7/块", note: "金黄酥皮内塞满腊肠、火腿、猪里脊与水煮蛋，当地人野餐与小吃最爱" },
        { name: "烤乳猪与脆猪耳 (Cochinillo & Jeta)", price: "€18–26", note: "外皮酥脆到能用盘子切开的烤乳猪，以及酒吧下酒神器炭烤脆猪脸肉" }
      ],
      spots: [
        { name: "Mesón Cervantes", query: "Meson Cervantes, Salamanca, Spain", type: "广场二楼百年 Tapas 名店", price: "人均¥140–210", priceCny: 175, note: "俯瞰马约尔广场的传奇酒馆，现切伊比利亚火腿与奶油炸丸子水准极高", lat: 40.9652, lng: -5.6642 },
        { name: "Tapas 3.0", query: "Tapas 3.0, Salamanca, Spain", type: "现代创意 Tapas 人气馆", price: "人均¥150–230", priceCny: 190, note: "把传统卡斯蒂利亚食材玩出花样，低温慢煮伊比利亚猪颈肉与松露蛋极赞", lat: 40.9668, lng: -5.6664 },
        { name: "Café Novelty", query: "Cafe Novelty, Salamanca, Spain", type: "1905 年文人咖啡馆", price: "人均¥60–110", priceCny: 85, note: "萨拉曼卡最古老的咖啡馆，曾是乌纳穆诺等作家据点，手工冰淇淋也极出色", lat: 40.9649, lng: -5.6638 },
        { name: "La Hoja 21", query: "La Hoja 21, Salamanca, Spain", type: "高分现代西班牙料理", price: "人均¥280–420", priceCny: 350, note: "米其林指南推荐，将萨拉曼卡橡果猪与时令野味做成精致尝味菜单", lat: 40.9642, lng: -5.6615 }
      ],
      tip: "萨拉曼卡是著名大学城，Calle Van Dyck 一带聚集了全城最平价、分量最足的学生 Tapas 酒吧；傍晚 19 点后夕阳照在砂岩建筑上泛起金光，最适合坐在广场喝一杯 Ribera del Duero 红酒。"
    }
  },

  coimbra: {
    stay: {
      districts: [
        { name: "下城步行核心 (Baixa de Coimbra)", tag: "首推 · 吃住交通最省力", why: "地势平坦、紧邻蒙德古河与火车站，法朵酒馆、百年糕点铺与商业街云集，不必拖行李爬陡坡。" },
        { name: "上城大学山丘 (Alta & Universidade)", tag: "百年学府与法朵夜景", why: "紧邻乔安娜图书馆与旧主教堂，中世纪石巷充满学院气息，推窗即见山城红瓦。" },
        { name: "蒙德古河西岸 (Santa Clara)", tag: "静谧河景与庄园", why: "隔河回望科英布拉大学天际线，拥有历史庄园酒店与修道院遗址，环境清幽。" }
      ],
      avoid: "上城巷道坡度极大且石阶密集，带大箱子慎选无电梯的老宅民宿；建议住下城再步行或乘电梯上大学山顶。",
      priceTiers: { budget: "¥260–460/晚", mid: "¥600–1,150/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Change The World Hostels Coimbra", query: "Change The World Hostels Coimbra, Coimbra, Portugal", area: "上城阿尔梅迪纳门附近", priceCny: 280, priceHint: "约¥210–380", note: "极具设计感的温馨青旅，天台视野极佳，步行至大学与老教堂 5 分钟", lat: 40.2089, lng: -8.4278 },
        { tier: "舒适/连锁", name: "Hotel Oslo", query: "Hotel Oslo, Coimbra, Portugal", area: "下城新火车站旁", priceCny: 720, priceHint: "约¥580–950", note: "位置极佳的现代四星酒店，顶层露台酒吧可 360 度俯瞰大学钟楼与河景", lat: 40.2102, lng: -8.4326 },
        { tier: "口碑精品", name: "Sapientia Boutique Hotel", query: "Sapientia Boutique Hotel, Coimbra, Portugal", area: "科英布拉大学正门旁", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "三栋 18 世纪书香老宅改造，以葡萄牙文学命名房间，顶楼俯瞰大学广场", lat: 40.2079, lng: -8.4264 },
        { tier: "传奇奢华", name: "Quinta das Lágrimas", query: "Quinta das Lagrimas, Coimbra, Portugal", area: "蒙德古河西岸", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "因佩德罗与伊内斯传奇爱情闻名的 18 世纪贵族庄园，坐拥植物园与水疗", lat: 40.1972, lng: -8.4337 }
      ]
    },
    food: {
      budgetText: "学生酒馆与炖菜 ¥70–130 · 烤乳猪与河鲜正餐 ¥160–300",
      dishes: [
        { name: "拜拉达炭烤乳猪 (Leitão à Bairrada)", price: "€16–24", note: "科英布拉周边拜拉达地区名菜，胡椒蒜泥腌制烤至金红焦脆，配当地气泡红酒" },
        { name: "红酒慢炖山羊肉 (Chanfana)", price: "€14–20", note: "黑陶锅以浓烈红酒、大蒜与月桂叶在柴火炉中慢煨数小时，酥烂入味" },
        { name: "修道院蛋黄甜点 (Pastel de Santa Clara)", price: "€2–3/个", note: "半月形脆皮包裹蛋黄杏仁甜馅，配一杯浓醇 Bica 浓缩咖啡绝配" }
      ],
      spots: [
        { name: "Zé Manel dos Ossos", query: "Ze Manel dos Ossos, Coimbra, Portugal", type: "排队传奇小酒馆", price: "人均¥120–180", priceCny: 150, note: "藏在窄巷里的袖珍名馆，招牌炖猪骨、豆子野猪饭与贴满墙的食客便签极有特色", lat: 40.2116, lng: -8.4293 },
        { name: "Solar do Bacalhau", query: "Solar do Bacalhau, Coimbra, Portugal", type: "下城鳕鱼专门名店", price: "人均¥160–240", priceCny: 200, note: "提供十余种经典葡式腌鳕鱼做法，老石墙环境优雅且分量扎实", lat: 40.2084, lng: -8.4299 },
        { name: "Café Santa Cruz", query: "Cafe Santa Cruz, Coimbra, Portugal", type: "1923 年教堂改造咖啡馆", price: "人均¥55–100", priceCny: 75, note: "由 16 世纪修道院礼拜堂改建，彩绘玻璃与拱顶下喝咖啡听法朵极具氛围", lat: 40.2108, lng: -8.4288 },
        { name: "Loggia", query: "Loggia Restaurante, Coimbra, Portugal", type: "博物馆观景露台餐厅", price: "人均¥150–230", priceCny: 190, note: "坐落于卡斯特罗博物馆内，露台正对旧主教堂与河谷，早午餐与红酒极惬意", lat: 40.2087, lng: -8.4253 }
      ],
      tip: "科英布拉的法朵 (Fado de Coimbra) 仅由身穿黑披风的男大学生演唱，曲风哀婉深情；听完法朵切忌鼓掌，传统礼仪是轻咳清嗓表示赞赏。"
    }
  },

  carcassonne: {
    stay: {
      districts: [
        { name: "中世纪城堡内城 (La Cité)", tag: "首推 · 住进双城墙童话", why: "清晨与入夜一日游散去后独享空无一人的石板街与城堡夜景，沉浸感无可替代。" },
        { name: "奥德河桥头老区 (La Barbacane / Pont Vieux)", tag: "仰望城堡全景", why: "位于城堡山脚与老桥之间，步行上城仅 5 分钟，停车与用餐比城内实惠得多。" },
        { name: "下城巴士底区 (Bastide Saint-Louis)", tag: "法式市集与火车站", why: "紧邻火车站与米迪运河，周六农贸市集与本地平价法餐林立，适合轻装中转。" }
      ],
      avoid: "城堡内城白天人潮极密且停车位稀缺，自驾务必提前与酒店确认车位通行证；切勿在城门主街正对广场的拉客店盲目吃正餐。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥850–1,600/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Auberge de Jeunesse HI Carcassonne", query: "Auberge de Jeunesse HI Carcassonne, Carcassonne, France", area: "中世纪城堡内城", priceCny: 360, priceHint: "约¥280–480", note: "罕见的开在世界遗产城堡城墙内的官方青旅，清晨推门即是中世纪城垛", lat: 43.2063, lng: 2.3649 },
        { tier: "舒适/连锁", name: "Hôtel du Château & Spa", query: "Hotel du Chateau Carcassonne, Carcassonne, France", area: "纳博讷城门正下方", priceCny: 1350, priceHint: "约¥1,050–1,800", note: "紧邻主城门，带室外泳池、水疗与直面城墙的全景酒吧，位置与设施俱佳", lat: 43.2077, lng: 2.3669 },
        { tier: "口碑精品", name: "Hôtel de la Cité Carcassonne - MGallery", query: "Hotel de la Cite Carcassonne, Carcassonne, France", area: "城堡内城圣纳泽尔教堂旁", priceCny: 2850, priceHint: "约¥2,300–3,900", note: "1909 年开业的新哥特传奇奢华酒店，独享城墙花园泳池与米其林星级餐厅", lat: 43.2054, lng: 2.3635 },
        { tier: "传奇奢华", name: "Hôtel Le Parc Franck Putelat", query: "Hotel Le Parc Franck Putelat, Carcassonne, France", area: "城堡山脚园林", priceCny: 2450, priceHint: "约¥2,000–3,300", note: "由米其林二星名厨打造的精品设计酒店，美食与静谧度假体验一流", lat: 43.2036, lng: 2.3688 }
      ]
    },
    food: {
      budgetText: "法式薄饼与集市简餐 ¥90–160 · 卡苏莱砂锅正餐 ¥220–420",
      dishes: [
        { name: "卡尔卡松卡苏莱砂锅 (Cassoulet de Carcassonne)", price: "€20–32", note: "朗格多克国宝名菜，油封鸭腿、图卢兹香肠与白芸豆在陶锅中烤出金黄酥壳" },
        { name: "朗格多克油封鸭腿 (Confit de Canard)", price: "€18–26", note: "鸭油低温慢浸至脱骨软嫩，煎至表皮焦脆，配鸭油煎土豆香气逼人" },
        { name: "米内瓦与科比埃尔红酒 (Minervois & Corbières)", price: "€6–9/杯", note: "奥德河谷本土阳光产区红酒，果香浓郁单宁厚实，最解卡苏莱之腻" }
      ],
      spots: [
        { name: "Comte Roger", query: "Comte Roger, Carcassonne, France", type: "内城口碑法餐名店", price: "人均¥280–420", priceCny: 350, note: "打破景区无好菜魔咒，传统卡苏莱与朗格多克创意法餐皆水准极高", lat: 43.2066, lng: 2.3644 },
        { name: "La Table de Franck Putelat", query: "La Table de Franck Putelat, Carcassonne, France", type: "米其林二星殿堂", price: "人均¥1,100–1,600", priceCny: 1350, note: "奥德省餐饮标杆，将西南法乡土食材化作精致现代法餐，需提前数周预订", lat: 43.2035, lng: 2.3687 },
        { name: "Brasserie À 4 Temps", query: "Brasserie A 4 Temps, Carcassonne, France", type: "下城本地人小酒馆", price: "人均¥160–240", priceCny: 200, note: "位于下城卡尔诺广场周边，午市套餐实惠地道，牛肉塔塔与鸭胸极赞", lat: 43.2133, lng: 2.3519 },
        { name: "La Marquière", query: "La Marquiere, Carcassonne, France", type: "内城静谧庭院餐厅", price: "人均¥240–360", priceCny: 300, note: "藏在城堡石巷深处的优雅小院，传统砂锅卡苏莱火候扎实不敷衍", lat: 43.2059, lng: 2.3638 }
      ],
      tip: "城堡内城本身免费进入，只有伯爵堡与城墙步道需要购票；日落时分走到奥德河老桥 (Pont Vieux) 拍双层城墙倒影，比站在城内更有震撼力。"
    }
  },

  bamberg: {
    stay: {
      districts: [
        { name: "老城岛区与小威尼斯 (Inselstadt & Klein-Venedig)", tag: "首推 · 水上市政厅步行圈", why: "雷格尼茨河环抱的世界遗产老城中心，老市政厅、烟熏啤酒坊与巴洛克广场举步即达。" },
        { name: "主教山丘区 (Bergstadt / Domberg)", tag: "教堂钟声与酒窖花园", why: "紧邻班贝格大教堂、玫瑰园与山坡啤酒花园，居高俯瞰红瓦屋顶，夜晚极为清静。" }
      ],
      avoid: "火车站东侧工业与住宅区远离老城核心且缺乏历史氛围；班贝格老城极适合步行，住进老城岛区体验最佳。",
      priceTiers: { budget: "¥380–650/晚", mid: "¥800–1,400/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ibis Styles Bamberg", query: "Ibis Styles Bamberg, Bamberg, Germany", area: "老城北侧河畔", priceCny: 620, priceHint: "约¥500–820", note: "距老市政厅步行 6 分钟，明快简洁的设计风连锁，含丰富自助早餐", lat: 49.8959, lng: 10.8891 },
        { tier: "舒适/连锁", name: "Welcome Hotel Residenzschloss Bamberg", query: "Welcome Hotel Residenzschloss Bamberg, Bamberg, Germany", area: "主教山脚雷格尼茨河畔", priceCny: 1050, priceHint: "约¥850–1,400", note: "18 世纪巴洛克宫殿建筑群改建，紧邻河道与小威尼斯，典雅大气", lat: 49.8886, lng: 10.8895 },
        { tier: "口碑精品", name: "Hotel Nepomuk", query: "Hotel Nepomuk, Bamberg, Germany", area: "河心老市政厅正对面", priceCny: 1480, priceHint: "约¥1,200–1,950", note: "临水而建的明星精品酒店，窗外与水岸露台直面标志性老市政厅壁画桥", lat: 49.8919, lng: 10.8861 },
        { tier: "传奇奢华", name: "Villa Geyerswörth", query: "Villa Geyersworth, Bamberg, Germany", area: "盖尔斯沃特岛", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "隐于运河与老树间的静谧四星上等设计酒店，配精致水疗与花园早餐", lat: 49.8902, lng: 10.8886 }
      ]
    },
    food: {
      budgetText: "啤酒坊鲜啤与香肠 ¥80–140 · 弗兰肯脆皮烤猪肩 ¥160–260",
      dishes: [
        { name: "班贝格烟熏啤酒 (Rauchbier)", price: "€4.2–5.2/500ml", note: "用山毛榉木明火烘烤麦芽酿成的黑啤，自带培根与木柴烟熏香气，举世独有" },
        { name: "弗兰肯脆皮烤猪肩 (Schäufela)", price: "€16–22", note: "带皮带骨猪肩肉慢烤至猪皮如玻璃般酥脆，配黑啤肉汁与马铃薯团子" },
        { name: "班贝格酿洋葱 (Bamberger Zwiebel)", price: "€14–19", note: "整颗大洋葱挖空塞满香料猪肉馅，淋烟熏啤酒酱汁烘烤并缀炸培根" }
      ],
      spots: [
        { name: "Schlenkerla", query: "Schlenkerla, Bamberg, Germany", type: "1405 年烟熏啤酒传奇", price: "人均¥130–200", priceCny: 165, note: "世界最著名的烟熏啤酒坊，木桶直打 Märzen 烟熏啤配烤猪肩与酿洋葱必体验", lat: 49.8916, lng: 10.8849 },
        { name: "Brauerei Spezial", query: "Brauerei Spezial, Bamberg, Germany", type: "本地人最爱柔顺烟熏啤", price: "人均¥120–185", priceCny: 150, note: "比 Schlenkerla 烟熏味更柔和细腻，老派木桌与弗兰肯下酒冷盘极具风味", lat: 49.8975, lng: 10.8926 },
        { name: "Spezial-Keller", query: "Spezial-Keller, Bamberg, Germany", type: "山顶全景啤酒花园", price: "人均¥100–160", priceCny: 130, note: "坐落于山坡树荫下，俯瞰班贝格红瓦老城与教堂双塔喝鲜啤的绝佳去处", lat: 49.8861, lng: 10.8832 },
        { name: "Café Müller", query: "Cafe Muller, Bamberg, Germany", type: "百年传统烘焙咖啡馆", price: "人均¥60–100", priceCny: 80, note: "老城主街旁的老字号，弗兰肯李子派与巴伐利亚奶油蛋糕口碑极佳", lat: 49.8944, lng: 10.8888 }
      ],
      tip: "班贝格烟熏啤酒第一口可能像在喝液体培根，当地名言是“第三口才会爱上它”；夏季傍晚一定要去山坡上的啤酒窖 (Bierkeller) 吹风看日落。"
    }
  },

  graz: {
    stay: {
      districts: [
        { name: "内城世界遗产老城 (Innere Stadt)", tag: "首推 · 城堡山与钟楼脚下", why: "主广场、红瓦中庭与城堡山缆车/阶梯举步即达，电车免费区覆盖全老城。" },
        { name: "伦德艺术区 (Lend)", tag: "外星美术馆与潮人街区", why: "位于穆尔河西岸、紧邻外星人造型美术馆 Kunsthaus，设计咖啡馆、农夫市集与独立小店密集。" }
      ],
      avoid: "格拉茨火车总站以西与南郊商业区较为单调，老城不大且电车极便利，建议直接住穆尔河两岸老城或伦德区。",
      priceTiers: { budget: "¥380–650/晚", mid: "¥850–1,450/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "a&o Graz Hauptbahnhof", query: "a&o Graz Hauptbahnhof, Graz, Austria", area: "火车总站旁", priceCny: 360, priceHint: "约¥260–500", note: "干净平价且带屋顶吧的连锁青旅酒店，乘电车 6 分钟直达老城主广场", lat: 47.0715, lng: 15.4176 },
        { tier: "舒适/连锁", name: "Hotel Wiesler", query: "Hotel Wiesler, Graz, Austria", area: "穆尔河西岸美术馆旁", priceCny: 1120, priceHint: "约¥920–1,500", note: "百年老酒店注入摩登波西米亚风，楼下即理发店与网红早午餐，直望城堡山", lat: 47.0725, lng: 15.4347 },
        { tier: "口碑精品", name: "Augarten Art Hotel", query: "Augarten Art Hotel, Graz, Austria", area: "奥花园公园旁", priceCny: 1280, priceHint: "约¥1,050–1,700", note: "馆藏逾 200 件当代艺术品的建筑大师作品，带室内泳池与桑拿，格调出众", lat: 47.0631, lng: 15.4368 },
        { tier: "传奇奢华", name: "Schlossberghotel", query: "Schlossberghotel, Graz, Austria", area: "城堡山脚老城", priceCny: 1750, priceHint: "约¥1,450–2,350", note: "坐落于城堡山麓的艺术精品名宿，屋顶泳池直面格拉茨标志性大钟楼", lat: 47.0746, lng: 15.4359 }
      ]
    },
    food: {
      budgetText: "农夫市集小吃 ¥70–130 · 施蒂利亚传统菜正餐 ¥180–340",
      dishes: [
        { name: "施蒂利亚脆皮炸鸡配南瓜籽油沙拉 (Steirischer Backhendlsalat)", price: "€15–21", note: "格拉茨国民菜，酥脆炸鸡排搭配淋满深绿色烤南瓜籽油 (Kürbiskernöl) 的土豆嫩叶沙拉" },
        { name: "南瓜籽油香草冰淇淋 (Vanilleeis mit Kürbiskernöl)", price: "€6–9", note: "令人惊艳的施蒂利亚奇绝甜品，浓郁坚果焦香与冰凉香草完美融合" },
        { name: "南施蒂利亚长相思白葡萄酒 (Südsteiermark Sauvignon Blanc)", price: "€5.5–8/杯", note: "奥地利最顶级白葡萄产区之一，清爽草本与柑橘酸度极配炸鸡" }
      ],
      spots: [
        { name: "Der Steirer", query: "Der Steirer, Graz, Austria", type: "施蒂利亚酒馆标杆", price: "人均¥200–310", priceCny: 255, note: "将传统奥地利大菜做成小份分享拼盘 (Steirische Tapas)，自带顶级本地酒窖", lat: 47.0706, lng: 15.4351 },
        { name: "Kaiser-Josef-Platz Bauernmarkt", query: "Kaiser-Josef-Platz Bauernmarkt, Graz, Austria", type: "百年露天农夫市集", price: "人均¥55–100", priceCny: 75, note: "周一至周六早间开放，现烤香肠、热苹果卷、鲜榨苹果汁与南瓜籽油一站淘尽", lat: 47.0695, lng: 15.4461 },
        { name: "Landhauskeller", query: "Landhauskeller, Graz, Austria", type: "文艺复兴中庭百年老馆", price: "人均¥220–340", priceCny: 280, note: "藏于施蒂利亚议会厅拱廊内，经典维也纳炸牛排与施蒂利亚烤鸡水准极稳", lat: 47.0704, lng: 15.4394 },
        { name: "Tribeka", query: "Tribeka Coffee, Grieskai, Graz, Austria", type: "本土人气精品咖啡", price: "人均¥45–80", priceCny: 60, note: "格拉茨最具代表性的本地独立咖啡品牌，河岸店落地窗外即穆尔岛", lat: 47.0717, lng: 15.4342 }
      ],
      tip: "格拉茨老城中心电车区间（Jakominiplatz 至 Hauptplatz 一带）可免费乘坐；伴手礼强烈推荐在农夫市集买一瓶小农直榨的施蒂利亚 PGI 认证深绿南瓜籽油。"
    }
  },

  ayutthaya: {
    stay: {
      districts: [
        { name: "古城岛中心与历史公园周边 (Ayutthaya Island)", tag: "首推 · 骑行逛遗迹最顺路", why: "玛哈泰寺、帕司山碧寺与夜市均在岛内，清晨骑单车穿行红砖佛塔最惬意。" },
        { name: "昭披耶河畔景观带 (Chao Phraya Riverfront)", tag: "隔河望柴瓦塔那兰寺", why: "河岸分布着泰国顶流设计酒店，傍晚在河畔露台看千年佛塔亮灯倒影极其浪漫。" }
      ],
      avoid: "大城火车站位于河东岸，若住站前小巷夜间餐饮稀少且看遗迹需过河；古城岛内部分廉价旅社临近主干道夜里机车较吵。",
      priceTiers: { budget: "¥120–260/晚", mid: "¥450–950/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Early Bird Hostel Ayutthaya", query: "Early Bird Hostel Ayutthaya, Ayutthaya, Thailand", area: "古城岛玛哈泰寺旁", priceCny: 130, priceHint: "约¥95–180", note: "步行 3 分钟即到树抱佛头玛哈泰寺，清爽北欧风且口碑极佳", lat: 14.3568, lng: 100.5698 },
        { tier: "舒适/连锁", name: "Krungsri River Hotel", query: "Krungsri River Hotel, Ayutthaya, Thailand", area: "帕萨克河东岸桥头", priceCny: 420, priceHint: "约¥320–560", note: "大城老牌河景四星酒店，近火车站，泳池宽敞且房间维护良好", lat: 14.3551, lng: 100.5831 },
        { tier: "口碑精品", name: "Baan Tye Wang", query: "Baan Tye Wang, Ayutthaya, Thailand", area: "古城岛西南静谧区", priceCny: 780, priceHint: "约¥620–1,050", note: "泰式柚木庭院与热带水景结合的隐世精品客栈，免费提供复古单车", lat: 14.3496, lng: 100.5561 },
        { tier: "传奇奢华", name: "sala ayutthaya", query: "sala ayutthaya, Ayutthaya, Thailand", area: "昭披耶河畔正对菩泰沙旺寺", priceCny: 1650, priceHint: "约¥1,350–2,400", note: "网红红砖曲墙建筑杰作，推窗与河畔餐厅直面千年高棉佛塔夜景", lat: 14.3442, lng: 100.5568 }
      ]
    },
    food: {
      budgetText: "船面与夜市大头虾 ¥30–70 · 河畔泰餐正餐 ¥100–220",
      dishes: [
        { name: "炭烤大城河大头虾 (Kung Mae Nam Phao)", price: "400–850 THB/只", note: "昭披耶河野生巨型河虾剖半炭烤，金黄虾膏流油，蘸青柠蒜蓉海鲜辣酱极鲜" },
        { name: "大城船面 (Kuay Tiao Ruea)", price: "20–50 THB/碗", note: "浓香暗黑药材猪血汤底配嫩肉丸与空心菜，小碗一次炫两三碗最地道" },
        { name: "糖丝春卷 (Roti Sai Mai)", price: "40–60 THB/袋", note: "大城标志性非遗甜点，斑斓叶薄饼裹住彩色龙须糖丝，清甜不腻" }
      ],
      spots: [
        { name: "Baan Mai Rim Nam", query: "Baan Mai Rim Nam, Ayutthaya, Thailand", type: "老牌河畔烤大头虾名馆", price: "人均¥130–220", priceCny: 175, note: "昭披耶河畔木屋餐厅，野生烤河虾与冬阴功汤口碑常年居首", lat: 14.3469, lng: 100.5559 },
        { name: "Pa Lek Boat Noodle", query: "Pa Lek Boat Noodle, Ayutthaya, Thailand", type: "米其林必比登船面", price: "人均¥20–40", priceCny: 30, note: "玛哈泰寺旁的五十年老摊，汤头醇厚辛香，炸猪皮配船面一绝", lat: 14.3574, lng: 100.5681 },
        { name: "Roti Sai Mai Mae Pom", query: "Roti Sai Mai Mae Pom, Ayutthaya, Thailand", type: "大城传奇糖丝春卷", price: "人均¥15–25", priceCny: 20, note: "米其林推荐老铺，斑斓饼皮现烙温热柔软，糖丝入口即化", lat: 14.3468, lng: 100.5621 },
        { name: "sala ayutthaya eatery and bar", query: "sala ayutthaya eatery and bar, Ayutthaya, Thailand", type: "佛塔夜景河畔餐厅", price: "人均¥180–300", priceCny: 240, note: "即便不住店也强烈建议预订日落晚餐，隔河赏灯火佛塔氛围拉满", lat: 14.3442, lng: 100.5567 }
      ],
      tip: "大城白天酷热暴晒，建议住一晚：清晨 7 点骑车逛遗址，中午回酒店吹空调午休，傍晚去柴瓦塔那兰寺看日落再去河畔吃烤大头虾。"
    }
  },

  sukhothai: {
    stay: {
      districts: [
        { name: "素可泰旧城历史公园门口 (Old Sukhothai)", tag: "首推 · 推门即见古佛塔", why: "距素可泰历史公园入口步行 5–10 分钟，清晨 6:30 抢第一波看玛哈泰寺莲池日出最方便。" },
        { name: "素可泰新城与永河畔 (New Sukhothai)", tag: "夜市与巴士枢纽", why: "距旧城 12 公里，汽车站、夜市与本地平价餐馆集中，适合次日一早转车去清迈或彭世洛。" }
      ],
      avoid: "切勿混淆新城与旧城——如果把酒店订在新城，清晨看旧城遗址日出需要早起等双条车或包车，体验大打折扣。",
      priceTiers: { budget: "¥110–240/晚", mid: "¥350–750/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Old City Boutique House", query: "Old City Boutique House, Sukhothai, Thailand", area: "旧城公园东门步行 3 分钟", priceCny: 180, priceHint: "约¥140–240", note: "紧邻历史公园正门的高分民宿，整洁安静且门口即可租单车", lat: 17.0185, lng: 99.7118 },
        { tier: "舒适/连锁", name: "Legendha Sukhothai Hotel", query: "Legendha Sukhothai Hotel, Sukhothai, Thailand", area: "旧城昌隆寺旁", priceCny: 540, priceHint: "约¥420–720", note: "泰北兰纳木屋风格度假村，后院直通古佛塔遗址，泳池清幽", lat: 17.0229, lng: 99.7161 },
        { tier: "口碑精品", name: "Sriwilai Sukhothai Resort & Spa", query: "Sriwilai Sukhothai Resort and Spa, Sukhothai, Thailand", area: "旧城稻田景观带", priceCny: 880, priceHint: "约¥720–1,200", note: "无边泳池直面无垠稻田与夕阳佛塔剪影，素可泰最具美学的度假村", lat: 17.0149, lng: 99.7176 },
        { tier: "高端度假", name: "Sukhothai Heritage Resort", query: "Sukhothai Heritage Resort, Sukhothai, Thailand", area: "素可泰机场有机农场区", priceCny: 720, priceHint: "约¥580–960", note: "曼谷航空打造的莲池园林精品酒店，距机场 5 分钟，适合搭早班机", lat: 17.2261, lng: 99.8242 }
      ]
    },
    food: {
      budgetText: "素可泰米粉与夜市 ¥20–45 · 园林泰餐正餐 ¥70–140",
      dishes: [
        { name: "素可泰酸甜米粉 (Kuay Tiao Sukhothai)", price: "45–70 THB", note: "素可泰灵魂美食，细米粉配脆炸猪皮、叉烧、四季豆、花生碎、青柠与棕榈糖" },
        { name: "泰北酸辣烤猪颈肉 (Kor Moo Yang)", price: "100–150 THB", note: "炭烤肥瘦相间猪颈肉，蘸罗望子炒米辣椒酱配竹筒糯米饭" },
        { name: "香茅炸河鱼 (Pla Thod Samunprai)", price: "180–260 THB", note: "整条河鱼炸至酥松，铺满香茅、柠檬叶、腰果与青芒果酸辣碎" }
      ],
      spots: [
        { name: "Ta Puy Noodles", query: "Ta Puy Noodles, Old Sukhothai, Thailand", type: "旧城口碑素可泰米粉", price: "人均¥18–30", priceCny: 24, note: "紧邻历史公园，干拌与带汤素可泰米粉酸甜平衡极佳，加颗溏心蛋绝配", lat: 17.0182, lng: 99.7109 },
        { name: "Jay Hae Sukhothai Noodles", query: "Jay Hae Sukhothai Noodles, Sukhothai, Thailand", type: "新城传奇老字号米粉", price: "人均¥18–30", priceCny: 24, note: "经营逾半世纪的国民名店，秘制叉烧与鲜挤青柠风味让无数本地人驱车打卡", lat: 17.0074, lng: 99.8224 },
        { name: "Poo Restaurant", query: "Poo Restaurant, Sukhothai, Thailand", type: "新城老牌口碑泰菜", price: "人均¥65–110", priceCny: 85, note: "菜单丰富且无踩雷，绿咖喱鸡、芒果糯米饭与冰沙深受各国旅行者喜爱", lat: 17.0068, lng: 99.8239 },
        { name: "Coffee House", query: "Coffee House Old Sukhothai, Sukhothai, Thailand", type: "旧城门口泰餐与咖啡", price: "人均¥55–95", priceCny: 75, note: "骑车逛完遗址后的绝佳歇脚点，冰泰奶、菠萝炒饭与家常咖喱水准稳", lat: 17.0189, lng: 99.7115 }
      ],
      tip: "素可泰旧城范围很大（分中、北、西三区），务必在酒店或公园门口租一辆带车篮的自行车（约 50 泰铢/天）；每周五、六傍晚历史公园湖畔有古风夜市，非常值得留宿一晚。"
    }
  },

  hue: {
    stay: {
      districts: [
        { name: "香江南岸市中心 (South Bank / Pham Ngu Lao)", tag: "首推 · 美食酒吧便利", why: "背包客街、口碑顺化菜馆、咖啡馆与钱场桥夜景步行全覆盖，过桥即入大内皇城。" },
        { name: "香江沿岸景观带 (Perfume Riverfront)", tag: "法式殖民奢华江景", why: "坐拥开阔香江视野与林荫大道，百年传奇殖民酒店与慢节奏散步道集中于此。" }
      ],
      avoid: "皇城北侧外围区域晚间路灯较暗、餐饮选择极少，建议住香江南岸核心区，白天打车或骑车去皇城与皇陵极便宜。",
      priceTiers: { budget: "¥110–240/晚", mid: "¥380–850/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hue Sweethouse 1 Homestay", query: "Hue Sweethouse 1 Homestay, Hue, Vietnam", area: "香江南岸老巷", priceCny: 160, priceHint: "约¥120–220", note: "极高口碑的家庭民宿，老板热情提供顺化美食地图与皇陵包车建议", lat: 16.4694, lng: 107.5948 },
        { tier: "舒适/连锁", name: "Eldora Hotel", query: "Eldora Hotel, Hue, Vietnam", area: "香江南岸中心", priceCny: 460, priceHint: "约¥360–620", note: "法式新古典风格高性价比四星，顶层玻璃泳池俯瞰顺化城景", lat: 16.4648, lng: 107.5906 },
        { tier: "口碑精品", name: "Pilgrimage Village Boutique Resort & Spa", query: "Pilgrimage Village Boutique Resort and Spa, Hue, Vietnam", area: "城南皇陵山水带", priceCny: 1150, priceHint: "约¥900–1,550", note: "隐于翠竹花园中的法越传统工艺度假村，水疗与静谧泳池极受赞誉", lat: 16.4368, lng: 107.5714 },
        { tier: "传奇奢华", name: "Azerai La Residence, Hue", query: "Azerai La Residence Hue, Hue, Vietnam", area: "香江南岸正对旗台", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "1930 年代法属总督官邸改建的装饰艺术传奇，无边盐水泳池直望香江与皇城", lat: 16.4616, lng: 107.5812 }
      ]
    },
    food: {
      budgetText: "牛肉粉与顺化小饼 ¥20–45 · 阮朝宫廷菜正餐 ¥90–180",
      dishes: [
        { name: "顺化香茅牛肉粉 (Bún Bò Huế)", price: "40,000–65,000 VND", note: "全越南最重口醇厚的米粉，牛骨虾酱香茅慢熬红汤，配猪蹄、牛腱与火腿" },
        { name: "顺化米糕拼盘 (Bánh Bèo / Nậm / Lọc)", price: "35,000–60,000 VND", note: "小碟蒸米糕撒干虾松、芭蕉叶蒸木薯水晶虾饺，蘸微辣鱼露一口一个" },
        { name: "顺化咸咖啡 (Cà Phê Muối)", price: "20,000–35,000 VND", note: "诞生于顺化的国民特调，浓郁滴漏冰咖啡顶上覆一层绵密咸奶油奶盖" }
      ],
      spots: [
        { name: "Quán Bún Bò Huế Bà Tuyết", query: "Bun Bo Hue Ba Tuyet, Hue, Vietnam", type: "本地人排队牛肉粉", price: "人均¥18–30", priceCny: 24, note: "香江南岸人气老店，汤头香茅虾酱层次鲜明，一碗料足到满溢", lat: 16.4673, lng: 107.5934 },
        { name: "Quán Hạnh", query: "Quan Hanh, Hue, Vietnam", type: "顺化米糕与烤肉卷名店", price: "人均¥35–55", priceCny: 45, note: "一次点齐 Banh Beo、Banh Khoai 脆煎饼与 Nem Lui 香茅烤肉串，游客本地人都爱", lat: 16.4659, lng: 107.5919 },
        { name: "Cà Phê Muối 142 Đặng Thái Thân", query: "Ca Phe Muoi 142 Dang Thai Than, Hue, Vietnam", type: "咸咖啡发源老店", price: "人均¥10–18", priceCny: 14, note: "皇城内藏于树荫老宅的咸咖啡鼻祖，逛完大内来一杯瞬间满血复活", lat: 16.4735, lng: 107.5762 },
        { name: "Les Jardins de la Carambole", query: "Les Jardins de la Carambole, Hue, Vietnam", type: "皇城旁法式老宅餐厅", price: "人均¥130–210", priceCny: 170, note: "法越殖民老别墅庭院，融合顺化宫廷菜与经典法餐，环境优雅极适合晚餐", lat: 16.4721, lng: 107.5756 }
      ],
      tip: "顺化被公认为越南美食之都，份量普遍精巧，非常适合一天吃 4–5 顿街头小吃；游览明命陵、启定陵与嗣德陵建议用 Grab 包半天车，省时又凉快。"
    }
  },

  galle: {
    stay: {
      districts: [
        { name: "加勒古堡内城 (Galle Fort)", tag: "首推 · 400 年荷兰海堡", why: "世界遗产石墙内满是殖民老宅、独立画廊与海风城垛，清晨和黄昏在灯塔旁散步极美。" },
        { name: "乌纳瓦图纳与塔尔佩海滩 (Unawatuna & Talpe)", tag: "印度洋私人沙滩", why: "距古堡 15–25 分钟车程，坐拥椰林海滩、高跷渔夫海岸与印度洋设计师别墅。" }
      ],
      avoid: "加勒新城（古堡城墙外北侧）交通拥堵嘈杂且缺乏美感；若预算允许，强烈建议至少在古堡城墙内住 1–2 晚。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥700–1,450/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Pedlar's Inn Hostel", query: "Pedlar's Inn Hostel, Galle Fort, Sri Lanka", area: "古堡佩德拉主街", priceCny: 240, priceHint: "约¥180–340", note: "古堡内最受欢迎的高分青旅，殖民老屋改造，出门即最美商业街", lat: 6.0268, lng: 80.2179 },
        { tier: "舒适/连锁", name: "Fort Printers", query: "Fort Printers, Galle Fort, Sri Lanka", area: "古堡中心安静巷", priceCny: 1250, priceHint: "约¥980–1,650", note: "18 世纪印刷厂老宅改建的精品酒店，带庭院泳池与极佳口碑餐厅", lat: 6.0264, lng: 80.2175 },
        { tier: "口碑精品", name: "Fort Bazaar", query: "Fort Bazaar, Galle Fort, Sri Lanka", area: "古堡教堂街", priceCny: 1680, priceHint: "约¥1,350–2,300", note: "17 世纪商人宅邸焕新，中东摩洛哥与锡兰殖民风交融，下午茶闻名", lat: 6.0273, lng: 80.2169 },
        { tier: "传奇奢华", name: "Amangalla", query: "Amangalla, Galle Fort, Sri Lanka", area: "古堡教堂街地标", priceCny: 6800, priceHint: "约¥5,800+", note: "1684 年荷兰总督府与新东方大酒店蜕变而成的安缦传奇，全城建筑与历史巅峰", lat: 6.0276, lng: 80.2172 }
      ]
    },
    food: {
      budgetText: "锡兰咖喱与碗形薄饼 ¥35–75 · 古堡殖民庭院正餐 ¥150–280",
      dishes: [
        { name: "斯里兰卡黑胡椒蟹与海鲜咖喱 (Ceylon Crab Curry)", price: "4,500–8,500 LKR", note: "印度洋现捕泥蟹配烤咖喱粉、咖喱叶与浓椰浆慢煮，配蒜香烤饼绝佳" },
        { name: "碗形脆边米饼 (Egg Hopper)", price: "350–650 LKR", note: "椰浆米浆在圆锅中烙成脆碗、中间卧一颗流心蛋，配辣椰蓉洋葱酱 (Pol Sambol)" },
        { name: "铁板切碎烤饼 (Kottu Roti)", price: "1,200–2,000 LKR", note: "双铁铲在铁板上敲出节奏感，将薄饼、鸡蛋、蔬菜与咖喱鸡肉炒出浓烈锅气" }
      ],
      spots: [
        { name: "Lucky Fort Restaurant", query: "Lucky Fort Restaurant, Galle Fort, Sri Lanka", type: "古堡传奇十味咖喱饭", price: "人均¥55–85", priceCny: 70, note: "家庭经营的口碑名店，一份拼盘包含十种不同风味时令锡兰咖喱，性价比逆天", lat: 6.0278, lng: 80.2163 },
        { name: "Pedlar's Inn Cafe", query: "Pedlar's Inn Cafe, Galle Fort, Sri Lanka", type: "古堡人气转角咖啡馆", price: "人均¥85–140", priceCny: 110, note: "前身为古邮局，锡兰红茶、海鲜意面与椰子甜品水准稳定，适合午后纳凉", lat: 6.0267, lng: 80.2179 },
        { name: "Church Street Social", query: "Church Street Social, Galle Fort, Sri Lanka", type: "庭院中东与锡兰融合菜", price: "人均¥160–250", priceCny: 205, note: "位于 Fort Bazaar 酒店内的热门餐厅，炭烤海鲜、鹰嘴豆泥与精调鸡尾酒极佳", lat: 6.0273, lng: 80.2169 },
        { name: "Isle of Gelato", query: "Isle of Gelato, Galle Fort, Sri Lanka", type: "古堡必吃热带冰淇淋", price: "人均¥25–45", priceCny: 35, note: "佩德拉街排队长龙，锡兰肉桂、热情果与海盐焦糖口味在酷暑中极其解救", lat: 6.0266, lng: 80.2177 }
      ],
      tip: "每天傍晚 17:30 去旗岩 (Flag Rock) 与灯塔城墙看印度洋日落和当地青年跳水；古堡外打突突车务必用 PickMe App 计价，避免口头漫天要价。"
    }
  },

  jaisalmer: {
    stay: {
      districts: [
        { name: "黄金堡城墙脚下 (Outside Jaisalmer Fort / Gandhi Chowk)", tag: "首推 · 仰望金色城堡且护遗", why: "步行 3–5 分钟即可登堡，视野直面黄金堡日落，且避免加重古堡内部脆弱排水系统的负担。" },
        { name: "塔尔沙漠豪华帐篷营地 (Sam / Khuri Sand Dunes)", tag: "大漠星空篝火", why: "距市区约 45 分钟车程，适合安排 1 晚住进沙漠营地骑骆驼看落日与银河。" }
      ],
      avoid: "文物保护组织强烈呼吁不要住进黄金堡城墙内部（酒店排污正导致这座 12 世纪砂岩古堡地基下陷）；同时警惕火车站主动搭讪拉去高价沙漠团的掮客。",
      priceTiers: { budget: "¥110–250/晚", mid: "¥420–950/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Jaisalmer", query: "Zostel Jaisalmer, Jaisalmer, India", area: "城墙外北侧步行圈", priceCny: 130, priceHint: "约¥90–190", note: "印度最靠谱的连锁设计青旅，天台咖啡吧直面黄金堡全貌，沙漠团透明正规", lat: 26.9159, lng: 70.9102 },
        { tier: "舒适/连锁", name: "Hotel Fifu", query: "Hotel Fifu, Jaisalmer, India", area: "甘地广场附近", priceCny: 420, priceHint: "约¥320–580", note: "传统黄色砂岩雕花精品小酒店，天台日落餐厅视野极佳，服务口碑极高", lat: 26.9163, lng: 70.9168 },
        { tier: "口碑精品", name: "Suryagarh Jaisalmer", query: "Suryagarh Jaisalmer, Jaisalmer, India", area: "沙漠门户庄园", priceCny: 2850, priceHint: "约¥2,200–3,900", note: "现代砂岩宫殿城堡酒店，拉贾斯坦王室礼遇与沙漠晚宴体验堪称传奇", lat: 26.8851, lng: 70.7931 },
        { tier: "传奇奢华", name: "SUJÁN The Serai", query: "SUJAN The Serai, Jaisalmer, India", area: "塔尔沙漠私人荒野", priceCny: 5600, priceHint: "约¥4,800+", note: "罗莱夏朵顶级奢华沙漠帐篷营地，坐拥百英亩荒漠绿洲，带私人温水泳池", lat: 26.8242, lng: 70.7289 }
      ]
    },
    food: {
      budgetText: "街头甜酸奶与素食塔利 ¥25–55 · 砂岩天台正餐 ¥90–180",
      dishes: [
        { name: "拉贾斯坦烤面球配扁豆汤 (Dal Baati Churma)", price: "250–450 INR", note: "酥烤小麦球蘸足量澄清黄油 (Ghee)，配香料扁豆汤与甜碎麦糕，沙漠区传统硬菜" },
        { name: "酸奶鹰嘴豆粉咖喱 (Gatte ki Sabzi)", price: "220–380 INR", note: "沙漠缺新鲜蔬菜孕育出的名菜，蒸鹰嘴豆丸子烩入微酸香料酸奶浓汁" },
        { name: "马卡尼亚藏红花酸奶 (Makhaniya Lassi)", price: "80–150 INR", note: "浓郁如慕斯的藏红花豆蔻甜酸奶，撒满开心果与玫瑰花瓣，酷暑降温神器" }
      ],
      spots: [
        { name: "Trio", query: "Trio Restaurant, Jaisalmer, India", type: "老牌拉贾斯坦宫廷菜", price: "人均¥110–170", priceCny: 140, note: "甘地广场旁老字号，砂岩阳台可望城堡，Laal Maas 红咖喱羊肉与沙漠素食极稳", lat: 26.9147, lng: 70.9154 },
        { name: "The Lal Garh", query: "The Lal Garh Restaurant, Jaisalmer, India", type: "城堡全景露台餐厅", price: "人均¥95–150", priceCny: 120, note: "正对黄金堡灯火夜景的露天座，印度烤饼、烤鸡与本地菜卫生可靠", lat: 26.9152, lng: 70.9122 },
        { name: "Kanchan Shree Sweets", query: "Kanchan Shree Sweets, Jaisalmer, India", type: "百年国民酸奶甜品店", price: "人均¥15–30", priceCny: 22, note: "本地人排队的传奇老铺，藏红花 Makhaniya Lassi 与现炸热拉比甜圈不可错过", lat: 26.9144, lng: 70.9148 },
        { name: "Killa Bhawan Rooftop", query: "Killa Bhawan, Jaisalmer, India", type: "堡内高空日落咖啡", price: "人均¥80–130", priceCny: 105, note: "坐落于古堡城墙高处，俯瞰整座黄金色沙漠城市落日的绝佳饮茶点", lat: 26.9125, lng: 70.9129 }
      ],
      tip: "在印度饮食务必坚持瓶装密封水与热食；杰伊瑟尔梅尔部分店铺兜售含大麻成分的 Bhang Lassi，如无意愿务必看清菜单并明确点普通甜酸奶。"
    }
  },

  bled: {
    stay: {
      districts: [
        { name: "布莱德湖东岸核心 (Bled Town / East Shore)", tag: "首推 · 餐饮巴士枢纽", why: "靠近长途巴士站、城堡山脚与奶油蛋糕发源酒店，步行环湖散步与租船都最方便。" },
        { name: "布莱德湖西南岸 (Mlino & Velika Zaka)", tag: "静谧湖心岛正视图", why: "正对湖心圣母教堂岛与阿尔卑斯雪峰，远离主街车流，靠近 Ojstrica 日出观景点。" }
      ],
      avoid: "夏季 7–8 月湖东岸主干道极易堵车且停车费高昂，自驾建议选自带免费车位的湖畔或坡地酒店。",
      priceTiers: { budget: "¥420–750/晚", mid: "¥1,100–2,100/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Bled Hostel", query: "Bled Hostel, Bled, Slovenia", area: "东岸巴士站旁", priceCny: 420, priceHint: "约¥320–560", note: "步行 3 分钟到湖畔，氛围友好的干净青旅，提供皮划艇与徒步拼团", lat: 46.3698, lng: 14.1112 },
        { tier: "舒适/连锁", name: "Hotel Park - Sava Hotels & Resorts", query: "Hotel Park Bled, Bled, Slovenia", area: "布莱德湖东岸一线", priceCny: 1480, priceHint: "约¥1,200–2,000", note: "传奇布莱德奶油蛋糕发源地，高层温水泳池直面湖心岛与悬崖城堡", lat: 46.3676, lng: 14.1091 },
        { tier: "口碑精品", name: "Adora Luxury Hotel", query: "Adora Luxury Hotel, Bled, Slovenia", area: "湖西南岸一线", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "仅数间套房的私密湖岸别墅，推窗即是零遮挡的湖心岛明信片构图", lat: 46.3602, lng: 14.0958 },
        { tier: "传奇奢华", name: "Grand Hotel Toplice", query: "Grand Hotel Toplice, Bled, Slovenia", area: "湖东岸私家栈桥", priceCny: 3400, priceHint: "约¥2,700+", note: "1931 年开业的 SLH 百年湖畔宫殿，自带天然温泉泳池与私人游船码头", lat: 46.3662, lng: 14.1082 }
      ]
    },
    food: {
      budgetText: "奶油蛋糕与轻食 ¥60–120 · 湖畔斯洛文尼亚正餐 ¥220–420",
      dishes: [
        { name: "布莱德奶油蛋糕 (Kremna Rezina / Kremšnita)", price: "€5.5–7", note: "1953 年创制的镇湖名点：金黄酥皮夹厚层香草蛋奶冻与打发鲜奶油，入口即化" },
        { name: "卡尼奥拉烟熏香肠 (Kranjska Klobasa)", price: "€12–16", note: "斯洛文尼亚地理标志美食，猪肉烟熏脆肠配新鲜磨碎辣根、芥末与酸菜" },
        { name: "湖鳟与斯洛文尼亚干白 (Alpine Trout & Rebula)", price: "€20–28", note: "朱利安阿尔卑斯冰冷溪水养殖的鲜嫩虹鳟，黄油杏仁香煎配本土白葡萄酒" }
      ],
      spots: [
        { name: "Kavarna Park", query: "Kavarna Park, Bled, Slovenia", type: "布莱德奶油蛋糕鼻祖", price: "人均¥70–110", priceCny: 90, note: "Hotel Park 临湖咖啡露台，迄今售出逾 1600 万块原版奶油蛋糕，配咖啡赏湖必打卡", lat: 46.3674, lng: 14.1088 },
        { name: "Oštarija Peglez'n", query: "Ostarija Peglezn, Bled, Slovenia", type: "湖畔高分海鲜与家常菜", price: "人均¥200–310", priceCny: 255, note: "布莱德人气最旺的平实好馆，烤鳟鱼、墨鱼汁烩饭与意面分量足味道好", lat: 46.3667, lng: 14.1084 },
        { name: "Restavracija Sova Bled", query: "Restavracija Sova Bled, Bled, Slovenia", type: "湖岸精致现代斯洛文尼亚菜", price: "人均¥280–420", priceCny: 350, note: "位于西南岸 Mlino，露台直望湖景，鹿肉、松露面与本地酒单口碑极佳", lat: 46.3609, lng: 14.1003 },
        { name: "Bled Castle Restaurant", query: "Bled Castle Restaurant, Bled, Slovenia", type: "悬崖古堡云端餐厅", price: "人均¥340–520", priceCny: 430, note: "坐落于 130 米高悬崖城堡露台，预订午餐或晚餐可免城堡门票，俯瞰全湖无敌", lat: 46.3702, lng: 14.1008 }
      ],
      tip: "拍摄布莱德湖心岛全景最佳机位在西南岸的 Ojstrica 或 Mala Osojnica 山头（徒步 20–30 分钟）；早上 7 点前登顶不仅能避开人流，还能遇见梦幻晨雾。"
    }
  },

  miyajima: {
    stay: {
      districts: [
        { name: "表参道至严岛神社周边 (Omotesando & Shrine Area)", tag: "首推 · 独享涨退潮大鸟居", why: "傍晚 18 点最后几班渡轮离岛后，整座神岛归于寂静，散步看亮灯海上鸟居与悠闲梅花鹿极其震撼。" },
        { name: "红叶谷公园山麓 (Momijidani Park)", tag: "温泉秘境与赏枫", why: "藏在千年古枫林深处，老牌怀石温泉旅馆集中，秋季红叶掩映如画，提供码头免费接驳。" }
      ],
      avoid: "宫岛上绝大多数餐厅在 17:30–18:00 即打烊，若选择留宿岛上，强烈建议预订含一泊二食的日式旅馆，否则夜晚极难觅食。",
      priceTiers: { budget: "¥450–850/晚", mid: "¥1,400–2,600/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Guest House Kikugawa", query: "Guest House Kikugawa, Miyajima, Japan", area: "码头步行 5 分钟", priceCny: 460, priceHint: "约¥350–620", note: "干净温馨的日式背包客栈，适合想拍清晨空镜大鸟居的轻装旅人", lat: 34.2981, lng: 132.3238 },
        { tier: "舒适/连锁", name: "Miyajima Grand Hotel Arimoto", query: "Miyajima Grand Hotel Arimoto, Miyajima, Japan", area: "严岛神社步行 3 分钟", priceCny: 1950, priceHint: "约¥1,600–2,800", note: "400 年历史名宿，露天风吕与严岛神社近在咫尺，濑户内会席料理出色", lat: 34.2952, lng: 132.3216 },
        { tier: "口碑精品", name: "Kinsuikan", query: "Kinsuikan, Miyajima, Japan", area: "海岸步行道一线", priceCny: 2450, priceHint: "约¥2,000–3,400", note: "拥有岛上罕见的天然潮汐温泉，客房海景露台可眺望濑户内海与鸟居", lat: 34.2986, lng: 132.3214 },
        { tier: "传奇奢华", name: "Iwaso", query: "Iwaso Ryokan, Miyajima, Japan", area: "红叶谷公园深处", priceCny: 4200, priceHint: "约¥3,500+", note: "1854 年创立的皇室御用国宝级旅馆，大正木造离屋掩映枫林溪畔，一泊二食巅峰", lat: 34.2929, lng: 132.3249 }
      ]
    },
    food: {
      budgetText: "炭烤牡蛎与枫叶馒头 ¥45–90 · 星鳗饭正餐 ¥130–240",
      dishes: [
        { name: "炭烤广岛牡蛎 (Yaki-Gaki)", price: "500–700 JPY/2只", note: "濑户内海肥美生蚝现撬炭烤，挤几滴广岛柠檬汁，满口鲜甜爆汁" },
        { name: "炭烤星鳗饭 (Anagomeshi)", price: "2,200–3,200 JPY", note: "宫岛代表性正餐，秘制酱汁炭烤海鳗铺满高汤焖米饭，焦香松软" },
        { name: "现炸枫叶馒头 (Age-Momiji)", price: "200–250 JPY/个", note: "经典枫叶形红豆/芝士/奶油小蛋糕裹面糊现炸，外酥里烫如甜品天妇罗" }
      ],
      spots: [
        { name: "Yakigaki no Hayashi", query: "Yakigaki no Hayashi, Miyajima, Japan", type: "烤牡蛎鼻祖老店", price: "人均¥110–180", priceCny: 145, note: "1948 年开业，严选三年熟成“地御前牡蛎”，炭烤与生食皆肥美无腥", lat: 34.2981, lng: 132.3219 },
        { name: "Anagomeshi Ueno", query: "Anagomeshi Ueno, Miyajimaguchi, Hatsukaichi, Japan", type: "百年传奇星鳗饭", price: "人均¥130–190", priceCny: 160, note: "位于宫岛口渡轮码头旁，1901 年创立至今，炭烤星鳗饭与木盒便当堪称一绝", lat: 34.3119, lng: 132.3029 },
        { name: "Fujitaya", query: "Fujitaya, Miyajima, Japan", type: "米其林推荐岛内星鳗饭", price: "人均¥130–180", priceCny: 155, note: "隐于大圣院参道坡上，仅卖炭烤星鳗饭一道菜，酱香与焦脆度极佳", lat: 34.2932, lng: 132.3186 },
        { name: "Momijido", query: "Momijido, Miyajima, Japan", type: "现炸枫叶馒头元祖", price: "人均¥15–30", priceCny: 22, note: "表参道商店街人气排队长龙，现炸芝士与红豆枫叶馒头逛街必吃", lat: 34.2989, lng: 132.3222 }
      ],
      tip: "出行前务必查询“宫岛潮汐表”：满潮时大鸟居浮于碧波之上，干潮时可直接步行走到鸟居木柱正下方，住一晚即可把两种奇观尽收眼底。"
    }
  },

  avignon: {
    stay: {
      districts: [
        { name: "古城墙内核心 (Intra-Muros)", tag: "首推 · 教皇宫步行全覆盖", why: "被中世纪完整石城墙环抱，教皇宫、断桥、钟楼广场与市集全在 10 分钟步行半径内。" },
        { name: "染色街与水车巷 (Rue des Teinturiers)", tag: "文艺静谧老运河", why: "城墙内东南角青苔水车林立的鹅卵石小街，远离主干道喧闹，戏剧节氛围最浓。" },
        { name: "巴特拉斯岛与河对岸 (Île de la Barthelasse / Villeneuve-lès-Avignon)", tag: "田园庄园望断桥", why: "隔罗讷河遥望教皇宫与圣贝内泽断桥，适合自驾探索普罗旺斯薰衣草与卢贝隆山村。" }
      ],
      avoid: "7 月阿维尼翁戏剧节期间全城房价暴涨且一房难求，需提前半年预订；阿维尼翁 TGV 高铁站位于城外，勿将它与紧邻城门的 Centre 火车站混淆。",
      priceTiers: { budget: "¥420–720/晚", mid: "¥950–1,750/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hôtel Central", query: "Hotel Central, Avignon, France", area: "老城核心共和国街旁", priceCny: 580, priceHint: "约¥450–780", note: "17 世纪老宅改造的高分平价酒店，带静谧小花园，步行 5 分钟至教皇宫", lat: 43.9472, lng: 4.8051 },
        { tier: "舒适/连锁", name: "Avignon Grand Hotel", query: "Avignon Grand Hotel, Avignon, France", area: "城墙外正对主城门", priceCny: 1120, priceHint: "约¥900–1,500", note: "出中央火车站步行 2 分钟即达，带屋顶泳池与地下车库，自驾和乘车皆省心", lat: 43.9428, lng: 4.8065 },
        { tier: "口碑精品", name: "Hôtel d'Europe", query: "Hotel d'Europe, Avignon, France", area: "克里永广场老城西侧", priceCny: 2350, priceHint: "约¥1,900–3,200", note: "1799 年开业的全法最古老奢华酒店之一，拿破仑与雨果曾下榻，庭院优雅绝伦", lat: 43.9498, lng: 4.8029 },
        { tier: "传奇奢华", name: "La Mirande", query: "La Mirande, Avignon, France", area: "教皇宫正脚下", priceCny: 4200, priceHint: "约¥3,500+", note: "14 世纪枢机主教府邸改建的顶奢传奇，古董壁纸、米其林星级餐厅与地窖厨艺课无出其右", lat: 43.9504, lng: 4.8082 }
      ]
    },
    food: {
      budgetText: "室内市集小吃 ¥85–150 · 普罗旺斯法餐正餐 ¥240–450",
      dishes: [
        { name: "教皇新堡红酒炖牛肉 (Daube Provençale)", price: "€20–28", note: "以当地罗讷河谷红酒、橄榄、橙皮与普罗旺斯香草慢煨牛肩肉，酒香醇厚" },
        { name: "普罗旺斯蔬菜杂烩 (Ratatouille)", price: "€14–19", note: "茄子、西葫芦、彩椒与番茄以初榨橄榄油慢炖，浓缩南法盛夏阳光风味" },
        { name: "教皇新堡红葡萄酒 (Châteauneuf-du-Pape)", price: "€9–15/杯", note: "阿维尼翁北郊世界顶级产区，歌海娜混酿饱满辛香，搭配南法羊肉绝佳" }
      ],
      spots: [
        { name: "Les Halles d'Avignon", query: "Les Halles d'Avignon, Avignon, France", type: "垂直绿墙百年室内市集", price: "人均¥80–140", priceCny: 110, note: "周二至周日上午开放，现开生蚝、山羊奶酪、黑橄榄酱与可颂法棍的美食圣殿", lat: 43.9481, lng: 4.8096 },
        { name: "La Fourchette", query: "La Fourchette, Avignon, France", type: "老城口碑经典小酒馆", price: "人均¥240–350", priceCny: 295, note: "本地人最爱的传统法式 Bistro，油封鸭、炖牛肉与焦糖布丁水准常年稳健", lat: 43.9489, lng: 4.8034 },
        { name: "L'Agape", query: "L'Agape, Avignon, France", type: "广场露台现代普罗旺斯菜", price: "人均¥280–420", priceCny: 350, note: "坐落于梧桐树影下的 Corps-Saints 广场，创意时令套餐精致且性价比高", lat: 43.9447, lng: 4.8075 },
        { name: "Restaurant Christian Étienne", query: "Restaurant Christian Etienne, Avignon, France", type: "教皇宫旁传奇法餐", price: "人均¥650–980", priceCny: 800, note: "俯瞰教皇宫外墙的百年石屋名店，以普罗旺斯番茄全宴与精致南法料理享誉欧洲", lat: 43.9514, lng: 4.8071 }
      ],
      tip: "阿维尼翁是探索普罗旺斯（石头城、红土城、瓦朗索勒薰衣草田与加尔桥）的绝佳大本营；若逛 Les Halles 市集，建议上午 10:30 前抵达，中午 13 点半即陆续收摊。"
    }
  },

  durmitor: {
    stay: {
      districts: [
        { name: "扎布利亚克镇中心 (Žabljak Centre)", tag: "首推 · 补给与出发枢纽", why: "海拔 1456 米的巴尔干最高山城，超市、户外装备店、烤肉餐馆与包车点集中，步行至黑湖约 35 分钟。" },
        { name: "黑湖沿线松林木屋带 (Crno Jezero Road)", tag: "推窗见冰川湖与雪峰", why: "位于镇中心通往黑湖的森林道路两侧，独栋尖顶阿尔卑斯木屋林立，徒步起点就在门前。" }
      ],
      avoid: "杜米托尔国家公园冬季积雪封路极深，非滑雪季节（尤其 11 月与 4 月初）山间偏僻木屋易停水停电且餐馆闭门，淡季务必住镇中心。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥550–1,050/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Hiker's Den", query: "Hostel Hiker's Den, Zabljak, Montenegro", area: "扎布利亚克镇中心", priceCny: 210, priceHint: "约¥150–290", note: "徒步者传奇大本营，老板对杜米托尔所有山峰路线了如指掌，免费提供徒步地图", lat: 43.1534, lng: 19.1208 },
        { tier: "舒适/连锁", name: "Hotel Soa", query: "Hotel Soa, Zabljak, Montenegro", area: "通往黑湖林荫路", priceCny: 880, priceHint: "约¥700–1,250", note: "镇上口碑极佳的现代四星山居酒店，距黑湖仅 1.5 公里，配桑拿与高分餐厅", lat: 43.1516, lng: 19.1101 },
        { tier: "口碑精品", name: "Hotel Polar Star", query: "Hotel Polar Star, Zabljak, Montenegro", area: "镇北高原草甸", priceCny: 760, priceHint: "约¥600–1,050", note: "经典巴尔干木石山庄，面向杜米托尔群峰草甸，自带壁炉酒廊与家庭套房", lat: 43.1759, lng: 19.1274 },
        { tier: "高端度假", name: "Hotel Casa di Pino Eco Lodge", query: "Hotel Casa di Pino Eco Lodge, Zabljak, Montenegro", area: "扎布利亚克镇西侧", priceCny: 1050, priceHint: "约¥850–1,450", note: "温馨松木环保精品度假酒店，设计现代精致且配私密水疗，冬夏皆宜", lat: 43.1566, lng: 19.1189 }
      ]
    },
    food: {
      budgetText: "高原芝士玉米糊与烤肉 ¥70–130 · 山城炖羊肉正餐 ¥140–240",
      dishes: [
        { name: "黑山芝士玉米糊 (Kačamak)", price: "€8–12", note: "杜米托尔高原牧民灵魂主食，土豆与玉米面反复捶打融入大量奶油奶酪 (Kajmak)，热量爆棚" },
        { name: "铁锅炭火慢焖小羊肉 (Jagnjetina ispod sača)", price: "€18–26", note: "铁盖埋入炽热木炭下慢焖数小时，带骨羊肉鲜嫩脱骨配吸满肉汁的土豆" },
        { name: "烟熏山鳟鱼配酸奶 (Dimljena Pastrmka)", price: "€14–19", note: "塔拉河冷泉野生鳟鱼炭烤或烟熏，肉质紧实鲜甜，配当地蓝莓果酱茶" }
      ],
      spots: [
        { name: "Restoran Or'O", query: "Restoran Or'O, Zabljak, Montenegro", type: "镇中心高分山城餐馆", price: "人均¥130–200", priceCny: 165, note: "扎布利亚克人气最旺的木屋餐厅，炭焖羊肉、芝士玉米糊与牛排分量惊人", lat: 43.1558, lng: 19.1228 },
        { name: "Konoba Luna", query: "Konoba Luna, Zabljak, Montenegro", type: "传统巴尔干柴火酒馆", price: "人均¥120–185", priceCny: 150, note: "本地人极推的温暖小馆，小牛肉浓汤与手工烤肉串在徒步归来后极治愈", lat: 43.1542, lng: 19.1219 },
        { name: "Nacionalni Restoran Crno Jezero", query: "Restoran Crno Jezero, Zabljak, Montenegro", type: "黑湖岸边景观餐厅", price: "人均¥140–210", priceCny: 175, note: "紧邻黑湖水岸，坐在松树露台喝热蓝莓茶、吃烤鳟鱼直面梅杰德雪峰", lat: 43.1449, lng: 19.0938 },
        { name: "Podgora", query: "Restaurant Podgora, Zabljak, Montenegro", type: "草甸全景有机农家菜", price: "人均¥110–170", priceCny: 140, note: "位于镇北悬崖村落，供应自制高原奶酪、现挤酸奶与传统铁锅炖肉", lat: 43.1829, lng: 19.1526 }
      ],
      tip: "杜米托尔最经典的自驾环线“杜米托尔环路 (Durmitor Ring)”全长 85 公里，沿途无加油站与商店，务必在扎布利亚克加满油带足干粮；别忘了顺路打卡塔拉河谷大桥。"
    }
  },

  taormina: {
    stay: {
      districts: [
        { name: "翁贝托大道古城核心 (Corso Umberto / Historic Centre)", tag: "首推 · 古希腊剧场步行圈", why: "建在悬崖上的中世纪山城核心，古希腊剧场、四月九日广场与精品餐厅步行即达。" },
        { name: "马扎罗与贝拉岛海湾 (Mazzarò & Isola Bella)", tag: "悬崖缆车直通海滩", why: "位于山脚碧蓝海湾边，自带私家沙滩，乘 3 分钟缆车即可直上山顶古城。" }
      ],
      avoid: "陶尔米纳山城内部几乎全为限行区 (ZTL) 且停车费昂贵，自驾车辆建议停在 Porta Catania 或 Lumbi 公共多层车库再乘免费接驳巴士进城。",
      priceTiers: { budget: "¥550–950/晚", mid: "¥1,500–2,800/晚", luxury: "¥6,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Taormina - Homstel", query: "Hostel Taormina Homstel, Taormina, Italy", area: "古城中心步行街旁", priceCny: 420, priceHint: "约¥320–580", note: "陶尔米纳少有的高颜值设计青旅，露台可望海，步行至主街仅 2 分钟", lat: 37.8529, lng: 15.2867 },
        { tier: "舒适/连锁", name: "Hotel Villa Schuler", query: "Hotel Villa Schuler, Taormina, Italy", area: "古城南崖花园", priceCny: 1850, priceHint: "约¥1,450–2,500", note: "1905 年家族经营至今的西西里传奇四星，坐拥热带植物园与埃特纳火山海景", lat: 37.8511, lng: 15.2869 },
        { tier: "口碑精品", name: "Grand Hotel Timeo, A Belmond Hotel", query: "Grand Hotel Timeo Belmond, Taormina, Italy", area: "古希腊剧场正门旁", priceCny: 7800, priceHint: "约¥6,500+", note: "1873 年开业的首家陶尔米纳大酒店，文学露台直面埃特纳火山与爱奥尼亚海", lat: 37.8527, lng: 15.2914 },
        { tier: "传奇奢华", name: "San Domenico Palace, Taormina, A Four Seasons Hotel", query: "San Domenico Palace Four Seasons, Taormina, Italy", area: "古城南端悬崖", priceCny: 9500, priceHint: "约¥8,000+", note: "14 世纪修道院改建、美剧《白莲花度假村》第二季取景地，悬崖无边泳池堪称梦幻", lat: 37.8492, lng: 15.2842 }
      ]
    },
    food: {
      budgetText: "西西里冰沙与炸饭团 ¥50–100 · 海鲜意面正餐 ¥240–450",
      dishes: [
        { name: "诺玛茄子意面 (Pasta alla Norma)", price: "€15–22", note: "西西里东岸灵魂意面，炸茄子块、鲜番茄罗勒酱撒上满满咸香干乳清奶酪 (Ricotta Salata)" },
        { name: "西西里冰沙配奶油圆面包 (Granita con Brioche)", price: "€5–8", note: "开心果、杏仁或桑葚绵密水果冰沙，撕一块温热松软的布里欧修面包蘸着吃" },
        { name: "西西里炸饭团与奶酪卷 (Arancini & Cannoli)", price: "€3.5–6/个", note: "金黄酥脆肉酱拉丝炸饭团，以及现挤绵密羊奶酪的香脆甜筒卷" }
      ],
      spots: [
        { name: "Bam Bar", query: "Bam Bar, Taormina, Italy", type: "全城最火西西里冰沙", price: "人均¥45–75", priceCny: 60, note: "陶瓷彩绘门头的人气名店，杏仁、开心果与草莓 Granita 配热面包早餐必打卡", lat: 37.8529, lng: 15.2882 },
        { name: "Osteria da Rita", query: "Osteria da Rita, Taormina, Italy", type: "老城巷弄排队家常馆", price: "人均¥180–280", priceCny: 230, note: "性价比极高的西西里家庭小馆，诺玛意面、沙丁鱼意面与剑鱼卷地道扎实", lat: 37.8531, lng: 15.2863 },
        { name: "Tischi Toschi", query: "Tischi Toschi, Taormina, Italy", type: "慢食协会推荐创意西西里菜", price: "人均¥280–420", priceCny: 350, note: "主厨严选埃特纳火山产区小农食材与红酒，黑猪料理与海鲜前菜口碑极高", lat: 37.8525, lng: 15.2848 },
        { name: "Pasticceria Minotauro", query: "Pasticceria Minotauro, Taormina, Italy", type: "现挤奶酪卷百年甜品铺", price: "人均¥35–60", priceCny: 48, note: "隐藏在主街旁的宝藏甜品店，现填羊奶酪 Cannoli 与杏仁饼干酥脆不甜腻", lat: 37.8518, lng: 15.2856 }
      ],
      tip: "拍摄陶尔米纳古希腊剧场与埃特纳火山同框的最佳光线在上午 9 点刚开园时；强烈建议顺道花半天乘巴士上山顶的卡斯泰尔莫拉 (Castelmola) 喝杯杏仁酒俯瞰海岸。"
    }
  },

  mani: {
    stay: {
      districts: [
        { name: "阿雷奥波利斯石城中心 (Areopoli)", tag: "首推 · 马尼半岛历史枢纽", why: "1821 年希腊独立战争起义地，石砌塔楼、酒馆与精品石屋酒店最集中，自驾南北探索最顺路。" },
        { name: "利梅尼渔村海湾 (Limeni)", tag: "蓝宝石海湾与海龟", why: "距阿雷奥波利斯仅 5 分钟车程，石塔直接建在玻璃海水中，清晨在露台即可看野生海龟游过。" },
        { name: "卡尔达米利与瓦西亚 (Kardamyli / Vathia)", tag: "橄榄林与鬼城石塔", why: "北端卡尔达米利文艺清幽，南端瓦西亚则是极具史诗感的废墟石塔群落。" }
      ],
      avoid: "马尼半岛公共交通极少，不自驾几乎寸步难行；旺季（7–8 月）石塔精品酒店房量极少，务必提前预订。",
      priceTiers: { budget: "¥420–750/晚", mid: "¥950–1,800/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Kouris Tower", query: "Kouris Tower, Areopoli, Greece", area: "阿雷奥波利斯老城", priceCny: 540, priceHint: "约¥420–720", note: "传统马尼石砌塔楼改造的家庭旅馆，石拱门与露台极具伯罗奔尼撒风情", lat: 36.6659, lng: 22.3821 },
        { tier: "舒适/连锁", name: "Limeni Village", query: "Limeni Village, Limeni, Greece", area: "利梅尼海湾悬崖", priceCny: 1120, priceHint: "约¥880–1,500", note: "依山面海的石屋群度假酒店，泳池直面蔚蓝利梅尼湾，停车方便", lat: 36.6788, lng: 22.3782 },
        { tier: "口碑精品", name: "Kyrimai Hotel", query: "Kyrimai Hotel, Gerolimenas, Greece", area: "耶罗利梅纳斯渔港", priceCny: 1950, priceHint: "约¥1,600–2,700", note: "1870 年海港贸易商栈改造的传奇精品酒店，临水餐厅与海崖视野无与伦比", lat: 36.4828, lng: 22.4021 },
        { tier: "传奇奢华", name: "Tainaron Blue Retreat", query: "Tainaron Blue Retreat, Vathia, Greece", area: "瓦西亚南端悬崖", priceCny: 2950, priceHint: "约¥2,400+", note: "19 世纪防御古石塔蜕变的仅三间房顶奢秘境，无边泳池悬于南希腊天涯海角", lat: 36.4534, lng: 22.4631 }
      ]
    },
    food: {
      budgetText: "石巷烤肉与派 ¥70–130 · 海湾鲜鱼与马尼传统菜 ¥180–340",
      dishes: [
        { name: "马尼烟熏橙香猪肉 (Syglino)", price: "€10–15", note: "鼠尾草与柏木烟熏猪肉再以橙皮与橄榄油慢煮封存，配煎蛋或沙拉香气扑鼻" },
        { name: "手工拉皮咸派 (Travichti)", price: "€5–8", note: "马尼传统薄面团热油煎至酥脆，淋当地百里香蜂蜜配羊奶酪，咸甜绝妙" },
        { name: "利梅尼炭烤鲜龙虾与海鱼 (Fresh Catch)", price: "€25–55", note: "每日清晨拉科尼亚湾现捕红鲷鱼与龙虾，仅淋卡拉马塔特级橄榄油与柠檬汁炭烤" }
      ],
      spots: [
        { name: "To Takis", query: "O Takis Fish Tavern, Limeni, Greece", type: "利梅尼传奇水岸海鲜馆", price: "人均¥240–380", priceCny: 310, note: "全伯罗奔尼撒最具声望的海鲜酒馆，露台就搭在清澈海水之上，烤章鱼与鲜鱼一绝", lat: 36.6776, lng: 22.3768 },
        { name: "Barba Petros", query: "Barba Petros, Areopoli, Greece", type: "阿雷奥波利斯石巷老馆", price: "人均¥140–210", priceCny: 175, note: "百年老石墙下的家庭酒馆，烟熏猪肉 Syglino、炖公鸡与橙汁猪排地道无比", lat: 36.6654, lng: 22.3818 },
        { name: "To Steki tou Kourkouta", query: "O Kourmas, Limeni, Greece", type: "海湾悬崖日落酒馆", price: "人均¥180–280", priceCny: 230, note: "位于利梅尼高处，海鲜意面与希腊烤肉出色，坐看太阳沉入梅西尼亚湾", lat: 36.6781, lng: 22.3775 },
        { name: "Fournos tis Milias", query: "Fournos tis Milias, Areopoli, Greece", type: "百年柴火石窑面包房", price: "人均¥25–50", priceCny: 38, note: "阿雷奥波利斯老城深处的古法柴火炉，现烤橄榄面包、菠菜派与蜂蜜甜点极香", lat: 36.6657, lng: 22.3812 }
      ],
      tip: "马尼半岛必去南端的迪罗斯海蚀溶洞 (Diros Caves) 乘船穿行地下钟乳石河，以及徒步至欧洲大陆第二南端泰纳伦角灯塔 (Cape Tenaro) 探访古希腊冥界入口。"
    }
  },

  nafplio: {
    stay: {
      districts: [
        { name: "威尼斯老城核心 (Old Town / Syntagma Square)", tag: "首推 · 三角梅石巷漫步", why: "粉彩新古典主义建筑、宪法广场、帕拉米蒂堡阶梯入口与海滨步道步行全覆盖。" },
        { name: "阿克罗纳夫普利亚海滨 (Akronafplia / Harbourfront)", tag: "直面海中布尔齐堡", why: "面朝阿尔戈利斯湾与威尼斯水上城堡，推窗即见落日海风，离老城仅 3 分钟步程。" }
      ],
      avoid: "周末雅典本地人大量驱车前来度假，老城周五周六晚房价飙升且极难停车，建议工作日造访并把车停在港口大型免费停车场。",
      priceTiers: { budget: "¥420–720/晚", mid: "¥950–1,750/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Pension Omorfi Poli", query: "Pension Omorfi Poli, Nafplio, Greece", area: "老城静谧步行街", priceCny: 540, priceHint: "约¥420–720", note: "新古典老宅改造的高分小旅馆，阳台花团锦簇，步行 2 分钟至宪法广场", lat: 37.5656, lng: 22.7978 },
        { tier: "舒适/连锁", name: "Grand Sarai Nafplio", query: "Grand Sarai Nafplio, Nafplio, Greece", area: "老城阿克罗纳夫普利亚山脚", priceCny: 1080, priceHint: "约¥850–1,450", note: "18 世纪奥斯曼古宅改建，挑高木梁与古堡景观兼得，早餐丰盛", lat: 37.5646, lng: 22.7966 },
        { tier: "口碑精品", name: "3Sixty Hotel & Suites", query: "3Sixty Hotel and Suites, Nafplio, Greece", area: "老城核心", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "19 世纪典雅洋房改造的顶级精品套房，楼下酒廊与餐厅是全城潮人据点", lat: 37.5665, lng: 22.7975 },
        { tier: "传奇奢华", name: "Amphitryon Hotel", query: "Amphitryon Hotel, Nafplio, Greece", area: "海滨一线正对布尔齐堡", priceCny: 2350, priceHint: "约¥1,900–3,200", note: "老城唯一的五星级海景传奇，每间客房阳台直面海中堡垒与落日余晖", lat: 37.5654, lng: 22.7949 }
      ]
    },
    food: {
      budgetText: "手工冰淇淋与烤肉卷 ¥55–110 · 威尼斯老城希腊正餐 ¥180–340",
      dishes: [
        { name: "伯罗奔尼撒手工意面 (Goges)", price: "€11–16", note: "阿戈利达地区传统贝壳形手工面，淋焦化黄油与咸香羊奶酪碎，简单却迷人" },
        { name: "内梅亚红酒炖牛肉与茄子千层 (Moussaka)", price: "€13–19", note: "用邻近著名产区 Nemea 干红慢炖或烤制的经典希腊家常菜，奶香浓郁" },
        { name: "纳夫普利翁意式手工冰淇淋 (Gelato)", price: "€3–5", note: "因威尼斯渊源拥有全希腊最高水准的意式手工冰激凌，开心果与黑巧必点" }
      ],
      spots: [
        { name: "Antica Gelateria di Roma", query: "Antica Gelateria di Roma, Nafplio, Greece", type: "全希腊顶流意式冰激凌", price: "人均¥30–50", priceCny: 40, note: "意大利师傅每日鲜做，黑巧克力、无花果与柠檬雪芭口感丝滑惊艳", lat: 37.5661, lng: 22.7988 },
        { name: "Aiolos Tavern", query: "Aiolos Tavern, Nafplio, Greece", type: "老城石巷人气家庭酒馆", price: "人均¥150–230", priceCny: 190, note: "三角梅掩映的露天餐桌，慢烤羊肩、烤茄子与本地白葡萄酒口碑极佳", lat: 37.5659, lng: 22.7995 },
        { name: "Wild Duck", query: "Wild Duck Restaurant, Nafplio, Greece", type: "现代创意希腊料理", price: "人均¥220–340", priceCny: 280, note: "精致而不做作的当代伯罗奔尼撒菜，鸭肉料理与时令海鲜水准出众", lat: 37.5668, lng: 22.8012 },
        { name: "3Sixty Grill Dining", query: "3Sixty Grill Dining, Nafplio, Greece", type: "历史酒窖牛排与红酒馆", price: "人均¥260–400", priceCny: 330, note: "老城最优雅的晚餐去处，炭烤干式熟成牛排配希腊名庄酒单，氛围绝佳", lat: 37.5665, lng: 22.7975 }
      ],
      tip: "纳夫普利翁是希腊第一任首都，也是探索迈锡尼古文明遗址与埃皮达鲁斯古剧场的绝佳大本营；攀登帕拉米蒂城堡 999 级石阶建议趁清晨凉爽时，也可直接开车上山顶后门。"
    }
  },

  bali: {
    stay: {
      districts: [
        { name: "乌布雨林梯田核心 (Ubud)", tag: "首推 · 艺术人文与稻田泳池", why: "圣猴森林、德格拉朗梯田、瑜伽馆与全球顶奢雨林悬崖酒店聚集，巴厘岛灵魂所在。" },
        { name: "水明漾与仓古海岸 (Seminyak & Canggu)", tag: "冲浪日落与美食潮区", why: "全岛最密布的精品买手店、海滩俱乐部、冲浪点与澳洲水准早午餐咖啡馆。" },
        { name: "乌鲁瓦图断崖区 (Uluwatu)", tag: "印度洋悬崖顶奢度假", why: "南端百米石灰岩绝壁直落印度洋，聚集世界级冲浪点与私密悬崖泳池别墅。" }
      ],
      avoid: "库塔 (Kuta) 过于喧闹拥挤且海滩水质一般；巴厘岛南部与乌布之间堵车极其严重，切勿频繁跨区当日往返，建议“乌布 + 海边”分段住。",
      priceTiers: { budget: "¥180–420/晚", mid: "¥750–1,800/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Farm Hostel", query: "The Farm Hostel, Canggu, Bali, Indonesia", area: "仓古核心冲浪区", priceCny: 220, priceHint: "约¥160–300", note: "热带泳池庭院设计青旅，社交氛围极好，骑摩托 5 分钟到海滩", lat: -8.6518, lng: 115.1342 },
        { tier: "舒适/连锁", name: "Potato Head Suites & Studios", query: "Potato Head Suites and Studios, Seminyak, Bali, Indonesia", area: "水明漾海滩一线", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "大都会建筑事务所 (OMA) 操刀的环保先锋设计酒店，直通传奇海滩俱乐部", lat: -8.6796, lng: 115.1496 },
        { tier: "口碑精品", name: "Capella Ubud, Bali", query: "Capella Ubud, Ubud, Bali, Indonesia", area: "乌布北侧格利基雨林", priceCny: 7200, priceHint: "约¥6,000+", note: "比尔·本斯利设计的奢华野奢帐篷营地，不砍一棵树悬于峡谷雨林之上", lat: -8.4316, lng: 115.2768 },
        { tier: "传奇奢华", name: "Amandari", query: "Amandari, Ubud, Bali, Indonesia", area: "乌布阿勇河谷梯田", priceCny: 7800, priceHint: "约¥6,500+", note: "定义全球热带度假美学的安缦传奇，以传统巴厘村落为蓝本俯瞰翠绿河谷", lat: -8.4979, lng: 115.2449 },
        { tier: "高端度假", name: "Alila Villas Uluwatu", query: "Alila Villas Uluwatu, Uluwatu, Bali, Indonesia", area: "乌鲁瓦图断崖", priceCny: 6400, priceHint: "约¥5,200+", note: "标志性悬崖鸟笼凉亭与 50 米无边泳池，现代极简建筑与印度洋绝壁完美融合", lat: -8.8476, lng: 115.1159 }
      ]
    },
    food: {
      budgetText: "街边烤乳猪饭与 Warung 小馆 ¥30–70 · 乌布/水明漾网红正餐 ¥180–450",
      dishes: [
        { name: "巴厘烤乳猪饭 (Babi Guling)", price: "50,000–90,000 IDR", note: "姜黄香料塞腹炭烤至焦脆玻璃皮，配香辣猪肉碎、血肠、炸猪皮与青菜拌饭" },
        { name: "烟熏脏鸭餐 (Bebek Betutu)", price: "120,000–220,000 IDR", note: "稻田鸭填满巴厘香料裹芭蕉叶慢熏或炸至酥脆，配三种生辣酱 (Sambal Matah)" },
        { name: "印尼炒饭与炭烤猪肋排 (Nasi Goreng & Pork Ribs)", price: "90,000–240,000 IDR", note: "甜酱油猛火炒饭配沙爹串，以及乌布名物炭火蜜汁烤猪肋排" }
      ],
      spots: [
        { name: "Warung Babi Guling Ibu Oka 3", query: "Warung Babi Guling Ibu Oka 3, Ubud, Bali, Indonesia", type: "乌布皇宫旁烤乳猪传奇", price: "人均¥45–75", priceCny: 60, note: "乌布最负盛名的烤乳猪饭老店，上午 11 点开档脆皮最香，卖完即止", lat: -8.5063, lng: 115.2618 },
        { name: "Naughty Nuri's Ubud", query: "Naughty Nuri's Ubud, Ubud, Bali, Indonesia", type: "烟火炭烤猪肋排神店", price: "人均¥130–210", priceCny: 170, note: "路边明火炭烤的巨无霸蜜汁猪肋排与马天尼鸡尾酒，肉香焦甜极过瘾", lat: -8.4969, lng: 115.2528 },
        { name: "Locavore NXT", query: "Locavore NXT, Ubud, Bali, Indonesia", type: "亚洲五十佳先锋生态餐厅", price: "人均¥950–1,400", priceCny: 1180, note: "100% 印尼本土与自有农场食材的顶流 Fine Dining，须提前数月抢订", lat: -8.5326, lng: 115.2611 },
        { name: "Crate Cafe", query: "Crate Cafe, Canggu, Bali, Indonesia", type: "仓古传奇澳式早午餐", price: "人均¥85–140", priceCny: 110, note: "冲浪客聚集的半露天稻田早午餐圣地，牛油果吐司、巴西莓碗与冰拿铁极稳", lat: -8.6512, lng: 115.1349 },
        { name: "Merah Putih", query: "Merah Putih, Seminyak, Bali, Indonesia", type: "玻璃穹顶现代印尼菜", price: "人均¥280–450", priceCny: 365, note: "高挑雨林柱廊玻璃殿堂，将爪哇与巴厘经典菜肴升华至精致宴客水准", lat: -8.6789, lng: 115.1544 }
      ],
      tip: "在巴厘岛刷牙与饮水均建议用瓶装水以防“巴厘肚”；短途出行下载 Grab 或 Gojek 叫车/摩的，去远途景点直接包一天正规中文或英文司机（约 ¥300–400/天）最省心。"
    }
  },

  buenosaires: {
    stay: {
      districts: [
        { name: "巴勒莫苏荷与好莱坞区 (Palermo Soho & Hollywood)", tag: "首推 · 潮流烤肉与咖啡馆", why: "林荫石板街布满独立设计师店、顶流牛排馆、壁画与精酿吧，治安良好、年轻活力最强。" },
        { name: "雷科莱塔区 (Recoleta)", tag: "南美小巴黎优雅富人区", why: "法式奥斯曼宫殿、雅典人书店与雷科莱塔公墓云集，街道宽阔安全，老派奢华酒店集中。" },
        { name: "圣特尔莫老城 (San Telmo)", tag: "探戈发源地与古董市集", why: "殖民石板街、周日古董跳蚤市集与百年老咖啡馆林立，充满怀旧布宜诺斯艾利斯灵魂。" }
      ],
      avoid: "拉博卡 (La Boca) 仅白天逛彩色街 Caminito 区域即可，切勿越过警戒线或夜间逗留；微中心 (Microcentro) 周末晚间人少偏冷清，安全感不如巴勒莫与雷科莱塔。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥750–1,600/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina Palermo", query: "Selina Palermo, Buenos Aires, Argentina", area: "巴勒莫苏荷核心", priceCny: 280, priceHint: "约¥200–400", note: "数字游民与年轻旅人挚爱的设计青旅，带屋顶酒吧与共享办公空间", lat: -34.5882, lng: -58.4265 },
        { tier: "舒适/连锁", name: "Mine Hotel Boutique", query: "Mine Hotel Boutique, Buenos Aires, Argentina", area: "巴勒莫苏荷花园街", priceCny: 1180, priceHint: "约¥950–1,600", note: "隐于林荫老街的庭院泳池精品酒店，步行 3 分钟即达 Don Julio 等名店", lat: -34.5903, lng: -58.4272 },
        { tier: "口碑精品", name: "Fierro Hotel Buenos Aires", query: "Fierro Hotel Buenos Aires, Buenos Aires, Argentina", area: "巴勒莫好莱坞", priceCny: 1550, priceHint: "约¥1,250–2,100", note: "以顶级早午餐与屋顶小泳池闻名的口碑精品酒店，周边高分餐厅云集", lat: -34.5829, lng: -58.4368 },
        { tier: "传奇奢华", name: "Alvear Palace Hotel", query: "Alvear Palace Hotel, Buenos Aires, Argentina", area: "雷科莱塔阿尔维亚尔大道", priceCny: 4200, priceHint: "约¥3,500+", note: "1932 年开业的美好年代传奇宫殿，法式水晶吊灯、白手套管家与经典下午茶冠绝南美", lat: -34.5881, lng: -58.3889 }
      ]
    },
    food: {
      budgetText: "烤肉饺子与咖啡 ¥60–120 · 顶级炭火牛排馆 ¥240–550",
      dishes: [
        { name: "阿根廷炭烤眼肉与肋眼 (Bife de Chorizo / Ojo de Bife)", price: "$18–45", note: "潘帕斯草原草饲牛肉明火炭烤，仅撒粗海盐配青酱 (Chimichurri)，汁水丰沛" },
        { name: "酥皮烤肉馅饺 (Empanadas)", price: "$2–4/个", note: "国民街头美味，手切牛肉洋葱橄榄馅 (Carne Cortada a Cuchillo) 最经典" },
        { name: "牛奶焦糖可颂与意式冰淇淋 (Medialunas & Helado de Dulce de Leche)", price: "$4–8", note: "意大利移民留下的世界顶级手工冰淇淋文化，焦糖牛奶味浓郁丝滑" }
      ],
      spots: [
        { name: "Don Julio", query: "Don Julio Parrilla, Buenos Aires, Argentina", type: "世界第一牛排馆", price: "人均¥450–750", priceCny: 600, note: "拉美五十佳榜首与米其林一星烤肉圣殿，草饲熟成牛排配马尔贝克红酒，须提前数月订位", lat: -34.5862, lng: -58.4243 },
        { name: "La Cabrera", query: "La Cabrera, Buenos Aires, Argentina", type: "巴勒莫人气炭烤名店", price: "人均¥280–450", priceCny: 365, note: "极具仪式感的传统 Parrilla，牛排搭配十余碟小菜佐料，早场 18:30 享快乐时光折扣", lat: -34.5889, lng: -58.4321 },
        { name: "Café Tortoni", query: "Cafe Tortoni, Buenos Aires, Argentina", type: "1858 年探戈文人咖啡馆", price: "人均¥70–130", priceCny: 100, note: "博尔赫斯曾常坐的百年传奇，热巧克力配吉事果 (Churros) 与地下室探戈秀不可错过", lat: -34.6082, lng: -58.3788 },
        { name: "El Preferido de Palermo", query: "El Preferido de Palermo, Buenos Aires, Argentina", type: "粉色老宅米其林推荐酒馆", price: "人均¥240–380", priceCny: 310, note: "Don Julio 姐妹店，主打酥脆阿根廷炸牛排 (Milanesa)、自制风干肉与经典意式冰淇淋", lat: -34.5861, lng: -58.4269 },
        { name: "Rapanui", query: "Rapanui Heladeria, Palermo, Buenos Aires, Argentina", type: "巴塔哥尼亚巧克力与冰淇淋", price: "人均¥40–75", priceCny: 55, note: "风靡全城的甜品圣殿，焦糖牛奶冰淇淋与巧克力裹覆盆子 Fra-Nui 必买", lat: -34.5886, lng: -58.4234 }
      ],
      tip: "阿根廷人晚餐极晚，餐厅通常 20:00 才开门、21:30 达到高峰；刷境外 Visa/Mastercard 卡已基本接近优惠汇率，也可用 Western Union 取比索现金。"
    }
  },

  queenstown: {
    stay: {
      districts: [
        { name: "皇后镇中心湖畔 (Queenstown CBD)", tag: "首推 · 缆车游船步行全覆盖", why: "天空缆车、TSS 蒸汽船码头、大汉堡与所有极限运动集合点都在 10 分钟步行圈内。" },
        { name: "弗兰克顿路湖景坡地 (Frankton Road)", tag: "无敌瓦卡蒂普湖景", why: "沿湖通往机场的绝美坡道，五星湖景酒店与公寓林立，俯瞰卓越山脉 (The Remarkables) 落日。" },
        { name: "箭镇 (Arrowtown)", tag: "秋叶淘金古镇", why: "距皇后镇 20 分钟车程，4–5 月南半球金秋绝美，静谧文艺适合自驾慢游。" }
      ],
      avoid: "皇后镇市中心停车位极少且收费极高，若全程自驾且不执着夜生活，住弗兰克顿路带免费车位的湖景酒店再乘公交或水上的士进城更省心。",
      priceTiers: { budget: "¥480–850/晚", mid: "¥1,400–2,600/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Absoloot Hostel Queenstown", query: "Absoloot Hostel Queenstown, Queenstown, New Zealand", area: "湖滨核心沙滩旁", priceCny: 360, priceHint: "约¥260–520", note: "直面瓦卡蒂普湖的五星级视野青旅，公区厨房落地窗堪称全镇最美", lat: -45.0329, lng: 168.6591 },
        { tier: "舒适/连锁", name: "Novotel Queenstown Lakeside", query: "Novotel Queenstown Lakeside, Queenstown, New Zealand", area: "皇后镇湖畔花园", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "紧邻瓦卡蒂普湖岸与市中心商业街，出门即湖畔公园与游船码头", lat: -45.0332, lng: 168.6615 },
        { tier: "口碑精品", name: "QT Queenstown", query: "QT Queenstown, Queenstown, New Zealand", area: "市中心西侧坡地", priceCny: 2350, priceHint: "约¥1,900–3,200", note: "时髦复古设计潮牌酒店，居高俯瞰湖光山色，内设人气自助餐厅 Bazaar", lat: -45.0331, lng: 168.6524 },
        { tier: "传奇奢华", name: "Eichardt's Private Hotel", query: "Eichardt's Private Hotel, Queenstown, New Zealand", area: "市中心湖畔 C 位", priceCny: 6800, priceHint: "约¥5,800+", note: "1867 年淘金时代传奇地标，私密全套房与标志性壁炉酒吧尽显南岛老钱格调", lat: -45.0326, lng: 168.6593 },
        { tier: "高端度假", name: "Matakauri Lodge", query: "Matakauri Lodge, Queenstown, New Zealand", area: "格林诺奇方向湖畔", priceCny: 8500, priceHint: "约¥7,200+", note: "罗莱夏朵顶级奢华湖畔庄园，独享瓦卡蒂普湖与卓越山脉零死角雪山倒影", lat: -45.0568, lng: 168.5879 }
      ]
    },
    food: {
      budgetText: "国民大汉堡与肉派 ¥85–160 · 湖畔牛排与海鲜正餐 ¥280–550",
      dishes: [
        { name: "弗格现烤大汉堡 (Fergburger)", price: "16–24 NZD", note: "脸盘大小的新西兰草饲牛肉汉堡，配自制烘烤松软面包与秘制蒜蓉蛋黄酱" },
        { name: "南岛冰川三文鱼与蓝鳕鱼 (Glacier Salmon & Blue Cod)", price: "34–48 NZD", note: "库克山雪水养殖的高山帝王鲑刺身，以及南岛特产鲜甜弹嫩的香煎蓝鳕鱼" },
        { name: "中奥塔哥黑皮诺配烤羊排 (Central Otago Pinot Noir & Lamb)", price: "42–58 NZD", note: "世界最南端葡萄酒产区的优雅黑皮诺，配炭烤新西兰高地小羊排绝佳" }
      ],
      spots: [
        { name: "Fergburger", query: "Fergburger, Queenstown, New Zealand", type: "全球闻名传奇汉堡", price: "人均¥95–140", priceCny: 115, note: "市中心永不停歇的排队长龙，招牌 The Fergburger 与鹿肉汉堡 Sweet Bambi 必尝", lat: -45.0318, lng: 168.6595 },
        { name: "Flame Bar & Grill", query: "Flame Bar and Grill, Queenstown, New Zealand", type: "湖畔炭烤猪肋排名店", price: "人均¥240–360", priceCny: 300, note: "南非风味明火烤肉，招牌慢烤猪肋排软嫩脱骨、分量惊人，务必提前订位", lat: -45.0324, lng: 168.6587 },
        { name: "Rata", query: "Rata Dining, Queenstown, New Zealand", type: "米其林主厨现代新西兰菜", price: "人均¥380–580", priceCny: 480, note: "名厨 Josh Emett 打造，以南岛高地羊肉、斯图尔特岛生蚝与野味闻名", lat: -45.0309, lng: 168.6606 },
        { name: "Patagonia Chocolates", query: "Patagonia Chocolates, Queenstown, New Zealand", type: "湖畔手工巧克力与冰淇淋", price: "人均¥45–80", priceCny: 60, note: "阿根廷夫妇创立的人气甜品店，二楼落地窗喝热巧、吃手工冰淇淋赏湖景", lat: -45.0325, lng: 168.6598 },
        { name: "Amisfield Bistro", query: "Amisfield Bistro, Lake Hayes, Queenstown, New Zealand", type: "箭镇石屋酒庄顶流餐厅", price: "人均¥750–1,100", priceCny: 920, note: "南岛餐饮巅峰，石砌酒庄俯瞰海斯湖，以“Trust the Chef”多道式野味海鲜配酒著称", lat: -44.9718, lng: 168.7959 }
      ],
      tip: "Fergburger 可直接拨打官网电话提前下单自取，或先买隔壁姐妹店 Fergbaker 的鹿肉派 (Venison Pie) 同样惊艳；天空缆车自助餐务必提前两周抢窗边座。"
    }
  },

  vancouver: {
    stay: {
      districts: [
        { name: "市中心高豪港与罗布森街 (Coal Harbour & Robson St)", tag: "首推 · 海港雪山步行圈", why: "紧邻加拿大广场、斯坦利公园海堤与天车站，推窗即见北岸雪山与水上飞机起降。" },
        { name: "耶鲁镇 (Yaletown)", tag: "红砖仓库时髦美食区", why: "旧铁路仓库改造的精品社区，遍布高分餐厅、独立咖啡馆与福溪海滨步道，安全精致。" },
        { name: "列治文中心 (Richmond)", tag: "北美最强粤菜亚洲美食", why: "紧邻温哥华机场与天车加拿大线，早茶、港式烧腊与火锅水准堪称海外天花板。" }
      ],
      avoid: "东黑斯廷斯街 (Downtown Eastside / East Hastings St) 及煤气镇东侧边缘游民聚集、治安较差，切勿贪便宜订此片区住宿，晚间尽量绕行。",
      priceTiers: { budget: "¥680–1,150/晚", mid: "¥1,600–2,800/晚", luxury: "¥4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI Vancouver Downtown", query: "HI Vancouver Downtown, Vancouver, Canada", area: "西端安静住宅区", priceCny: 420, priceHint: "约¥320–580", note: "干净安全的口碑国际青旅，步行 5 分钟可达英吉利湾海滩与戴维街", lat: 49.2804, lng: -123.1332 },
        { tier: "舒适/连锁", name: "Pan Pacific Vancouver", query: "Pan Pacific Vancouver, Vancouver, Canada", area: "加拿大广场五帆地标", priceCny: 2250, priceHint: "约¥1,800–3,200", note: "雄踞温哥华地标五帆码头之上，泳池与客房直面北岸雪山与邮轮港", lat: 49.2882, lng: -123.1128 },
        { tier: "口碑精品", name: "OPUS Vancouver", query: "OPUS Vancouver, Vancouver, Canada", area: "耶鲁镇核心", priceCny: 2350, priceHint: "约¥1,900–3,100", note: "色彩明快的时髦精品酒店，天车站出门即达，免费提供单车骑行海堤", lat: 49.2752, lng: -123.1221 },
        { tier: "传奇奢华", name: "Fairmont Pacific Rim", query: "Fairmont Pacific Rim, Vancouver, Canada", area: "高豪港水岸一线", priceCny: 3950, priceHint: "约¥3,200+", note: "温哥华现代奢华标杆，屋顶温水泳池、大堂现场音乐酒廊与水疗皆属顶流", lat: 49.2883, lng: -123.1165 }
      ]
    },
    food: {
      budgetText: "早茶/拉面与市场小吃 ¥100–180 · 太平洋海鲜与日料正餐 ¥280–580",
      dishes: [
        { name: "卑诗省野生帝王鲑与斑点虾 (Wild BC Salmon & Spot Prawns)", price: "28–55 CAD", note: "5–6 月必吃现捕甜脆太平洋斑点虾刺身；全年皆可享红肉肥美的野生红鲑" },
        { name: "炙烤压寿司 (Aburi Oshi Sushi)", price: "18–24 CAD", note: "温哥华发扬光大的日式传奇，火焰喷枪炙烤三文鱼与秘制酱汁，入口即化" },
        { name: "北美顶级港式早茶 (Dim Sum)", price: "35–60 CAD/人", note: "列治文与市中心汇集香港老派名厨，虾饺、流沙包与皇帝蟹三吃冠绝北美" }
      ],
      spots: [
        { name: "Miku Vancouver", query: "Miku Vancouver, Vancouver, Canada", type: "炙烤寿司发源水岸名店", price: "人均¥320–500", priceCny: 410, note: "加拿大广场海景位，招牌火焰炙烤三文鱼压寿司 (Salmon Oshi) 堪称一绝", lat: 49.2869, lng: -123.1129 },
        { name: "Granville Island Public Market", query: "Granville Island Public Market, Vancouver, Canada", type: "海湾艺术岛美食市集", price: "人均¥90–160", priceCny: 125, note: "现烤蜂蜜甜甜圈 Lee's Donuts、酥皮海鲜巧达汤与手工烟熏三文鱼一站吃遍", lat: 49.2725, lng: -123.1351 },
        { name: "Blue Water Cafe", query: "Blue Water Cafe, Vancouver, Canada", type: "耶鲁镇顶级太平洋海鲜", price: "人均¥450–720", priceCny: 580, note: "温哥华最负盛名的海鲜殿堂，生蚝塔、西海岸黑鳕鱼与斑点虾季菜单无懈可击", lat: 49.2762, lng: -123.1209 },
        { name: "Japadog", query: "Japadog Robson Street, Vancouver, Canada", type: "温哥华原创日式热狗", price: "人均¥55–85", priceCny: 70, note: "街头餐车起家的城市传奇，照烧酱、海苔丝与木鱼花神仙搭配和牛热狗", lat: 49.2816, lng: -123.1246 },
        { name: "Kirin Seafood Restaurant", query: "Kirin Seafood Restaurant, Richmond, Canada", type: "北美顶流粤菜早茶", price: "人均¥180–300", priceCny: 240, note: "温哥华老牌粤菜标杆，早茶点心精细考究，晚市蒜蓉蒸温哥华蟹极鲜", lat: 49.1681, lng: -123.1364 }
      ],
      tip: "温哥华餐厅税前小费通常为 15%–20%；从市中心去格兰维尔岛推荐搭乘可爱的彩虹小渡轮 False Creek Ferries，只需几分钟还能看福溪海景。"
    }
  },

  sapporo: {
    stay: {
      districts: [
        { name: "札幌站周边 (Sapporo Station)", tag: "首推 · JR 与雪天地下通道枢纽", why: "无缝衔接新千岁机场快线及小樽、富良野、登别 JR 列车，地下步行街直通大通与薄野，暴雪天不湿鞋。" },
        { name: "大通公园与狸小路 (Odori & Tanukikoji)", tag: "雪祭主会场与购物核心", why: "冬季札幌雪祭与夏季啤酒节就在楼下，药妆店、汤咖喱与甜品名店步行全覆盖。" },
        { name: "薄野娱乐美食区 (Susukino)", tag: "深夜拉面与成吉思汗烤肉", why: "北海道最大不夜城，成吉思汗烤肉、拉面横丁与居酒屋密布，适合爱逛夜市的吃货。" }
      ],
      avoid: "冬季大雪封路频繁，切忌选距离地铁站或地下通道步行超过 10 分钟的酒店，拖行李箱在冰雪路面行走极为吃力。",
      priceTiers: { budget: "¥350–650/晚", mid: "¥850–1,600/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Stay Sapporo", query: "The Stay Sapporo, Sapporo, Japan", area: "薄野与狸小路西侧", priceCny: 280, priceHint: "约¥200–420", note: "北海道口碑极佳的设计感青旅，公区宽敞干净，适合滑雪与独行旅人", lat: 43.0558, lng: 141.3468 },
        { tier: "舒适/连锁", name: "Cross Hotel Sapporo", query: "Cross Hotel Sapporo, Sapporo, Japan", area: "时计台与札幌站之间", priceCny: 980, priceHint: "约¥750–1,450", note: "极具设计感的人气四星，顶层 18 楼露天展望大浴场可边泡汤边看札幌雪景", lat: 43.0641, lng: 141.3536 },
        { tier: "口碑精品", name: "Sapporo Grand Hotel", query: "Sapporo Grand Hotel, Sapporo, Japan", area: "地下通道直连大通核心", priceCny: 1180, priceHint: "约¥920–1,700", note: "1934 年开业的北海道首家西式大酒店，历史底蕴深厚，自助早餐海鲜盖饭封神", lat: 43.0623, lng: 141.3519 },
        { tier: "传奇奢华", name: "JR Tower Hotel Nikko Sapporo", query: "JR Tower Hotel Nikko Sapporo, Sapporo, Japan", area: "JR 札幌站正上方", priceCny: 1950, priceHint: "约¥1,550–2,800", note: "36 层高空俯瞰全城雪景与藻岩山，下楼即 JR 站与大丸百货，顶配天然温泉水疗", lat: 43.0681, lng: 141.3526 }
      ]
    },
    food: {
      budgetText: "汤咖喱与味噌拉面 ¥70–120 · 成吉思汗烤肉/海鲜 ¥180–420",
      dishes: [
        { name: "北海道汤咖喱 (Soup Curry)", price: "1,300–1,800 JPY", note: "札幌灵魂美食，十余种香料熬制清澈辛香汤底，配酥炸北海道甜蔬菜与嫩鸡腿" },
        { name: "成吉思汗炭烤羊肉 (Genghis Khan)", price: "2,500–4,200 JPY", note: "穹顶铁锅炭烤毫无膻味的鲜嫩小羊肉，肉汁流下润熟锅边洋葱与豆芽" },
        { name: "札幌浓厚味噌拉面与海鲜丼 (Miso Ramen & Kaisendon)", price: "1,000–3,500 JPY", note: "猛火炒香味噌配猪油黄卷面驱寒；清晨二条市场铺满海胆、甜虾与鲑鱼籽的盖饭" }
      ],
      spots: [
        { name: "Soup Curry Garaku", query: "Soup Curry Garaku, Sapporo, Japan", type: "狸小路排队汤咖喱王者", price: "人均¥80–115", priceCny: 98, note: "融合日式和风高汤的浓醇汤咖喱，招牌嫩鸡腿配焦香西兰花百吃不厌", lat: 43.0581, lng: 141.3534 },
        { name: "Jingisukan Daruma Honten", query: "Jingisukan Daruma Honten, Sapporo, Japan", type: "1954 年成吉思汗烤肉传奇", price: "人均¥160–240", priceCny: 200, note: "薄野排队名店，仅设吧台炭炉，现切鲜羊肉蘸蒜蓉辣酱配冰镇札幌生啤绝顶享受", lat: 43.0539, lng: 141.3536 },
        { name: "Nemuro Hanamaru JR Tower Stellar Place", query: "Nemuro Hanamaru JR Tower Stellar Place, Sapporo, Japan", type: "全道顶流平价回转寿司", price: "人均¥130–210", priceCny: 170, note: "来自根室渔港的传奇寿司店，双层厚切干贝、红蟹脚与当季海鲜性价比逆天", lat: 43.0682, lng: 141.3511 },
        { name: "Nijo Market", query: "Nijo Market, Sapporo, Japan", type: "百年海鲜早市", price: "人均¥150–260", priceCny: 205, note: "现剖马粪海胆、帝王蟹脚、哈密瓜与海鲜盖饭集中地，上午 8–10 点最鲜活", lat: 43.0587, lng: 141.3588 },
        { name: "Ramen Shingen Minami 6-jo", query: "Ramen Shingen Minami 6-jo, Sapporo, Japan", type: "薄野深夜排队长龙拉面", price: "人均¥60–90", priceCny: 75, note: "招牌“信州白味噌拉面”醇厚回甘、丝毫不咸腻，搭配焦香蛋炒饭一绝", lat: 43.0518, lng: 141.3474 }
      ],
      tip: "札幌有独特的“收尾圣代 (Shime Parfait)”文化——吃完烤肉喝酒后深夜去甜品酒吧吃一杯精致冰激凌圣代；根室花丸寿司建议上午 10:30 去门口拿整理券错峰。"
    }
  },

  alula: {
    stay: {
      districts: [
        { name: "阿沙尔峡谷顶奢度假带 (Ashar Valley)", tag: "首推 · 火星红岩与镜面音乐厅", why: "毗邻世界最大镜面建筑马拉亚 (Maraya)，悦榕庄与哈比塔斯独享赭红色砂岩峡谷秘境。" },
        { name: "埃尔奥拉老城与绿洲区 (AlUla Old Town & Oasis)", tag: "泥砖古城与椰枣林", why: "靠近 12 世纪泥砖古城与大象岩，特色精品客栈、咖啡馆与画廊步行可达，餐饮最集中。" }
      ],
      avoid: "埃尔奥拉各景点（黑格拉、大象岩、马拉亚、老城）相距 15–30 公里且几乎无公共交通，不自驾的话务必提前安排酒店接驳或包车；6–8 月白天气温超 45°C 极不适合户外徒步。",
      priceTiers: { budget: "¥850–1,400/晚", mid: "¥2,200–3,800/晚", luxury: "¥6,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Shaden Resort", query: "Shaden Resort, AlUla, Saudi Arabia", area: "大象岩附近沙漠谷地", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "埃尔奥拉性价比较高的砂岩峡谷度假村，带泳池与宽敞露台，自驾去各景点顺路", lat: 26.6789, lng: 37.9896 },
        { tier: "舒适/连锁", name: "Cloud7 Residence AlUla", query: "Cloud7 Residence AlUla, AlUla, Saudi Arabia", area: "沙漠谷地东侧", priceCny: 1380, priceHint: "约¥1,100–1,900", note: "现代明快风格的模块化度假平房，配泳池与共享休息区，受年轻旅人青睐", lat: 26.6485, lng: 37.9622 },
        { tier: "口碑精品", name: "Our Habitas AlUla", query: "Our Habitas AlUla, AlUla, Saudi Arabia", area: "阿沙尔峡谷核心", priceCny: 5400, priceHint: "约¥4,500–7,500", note: "标志性悬崖红岩无边泳池与沙漠蹦床艺术装置所在地，可持续发展野奢标杆", lat: 26.7591, lng: 37.9218 },
        { tier: "传奇奢华", name: "Banyan Tree AlUla", query: "Banyan Tree AlUla, AlUla, Saudi Arabia", area: "阿沙尔峡谷马拉亚旁", priceCny: 7800, priceHint: "约¥6,500+", note: "全账篷式沙漠泳池别墅紧邻镜面音乐厅，岩缝无边泳池堪称中东建筑奇迹", lat: 26.7486, lng: 37.9344 },
        { tier: "高端度假", name: "Dar Tantora The House Hotel", query: "Dar Tantora The House Hotel, AlUla, Saudi Arabia", area: "埃尔奥拉老城泥砖区", priceCny: 4200, priceHint: "约¥3,500+", note: "由 800 年历史古泥砖屋原址修缮而成的零电灯烛光生态酒店，沉浸感独步天下", lat: 26.6152, lng: 37.9165 }
      ]
    },
    food: {
      budgetText: "阿拉伯烤饼与椰枣咖啡 ¥90–180 · 峡谷与老城精致餐厅 ¥320–700",
      dishes: [
        { name: "沙特香料手抓饭 (Kabsa)", price: "75–130 SAR", note: "沙特国菜，黑柠檬、豆蔻与藏红花焖煮长粒巴斯马蒂米，配慢烤羔羊肉与烤杏仁" },
        { name: "埃尔奥拉红椰枣配阿拉伯咖啡 (Gahwa & Dates)", price: "30–60 SAR", note: "绿洲自产甜糯红椰枣，佐浅烘豆蔻藏红花阿拉伯咖啡，沙特最高待客礼仪" },
        { name: "阿拉伯烤羊肉卷与鹰嘴豆泥 (Shawarma & Mezze)", price: "45–95 SAR", note: "老城炭火烤肉配松软烤饼、烤茄子泥与石榴糖浆沙拉" }
      ],
      spots: [
        { name: "Maraya Social", query: "Maraya Social, AlUla, Saudi Arabia", type: "镜面音乐厅屋顶米其林主厨餐厅", price: "人均¥550–850", priceCny: 700, note: "名厨 Jason Atherton 坐镇马拉亚屋顶，黄昏直面红色峡谷享用现代地中海阿拉伯菜", lat: 26.7518, lng: 37.9301 },
        { name: "Suhail Old Town", query: "Suhail Old Town, AlUla, Saudi Arabia", type: "老城高端传统沙特菜", price: "人均¥320–480", priceCny: 400, note: "埃尔奥拉老城最正宗的精致沙特料理，慢烤羊肩、Kabsa 与椰枣甜品水准极佳", lat: 26.6164, lng: 37.9178 },
        { name: "Tama", query: "Tama Restaurant Our Habitas, AlUla, Saudi Arabia", type: "阿沙尔峡谷野奢景观餐厅", price: "人均¥380–580", priceCny: 480, note: "位于 Our Habitas 内，融合中东与全球风味，坐拥震撼红岩峡谷视野", lat: 26.7591, lng: 37.9219 },
        { name: "Pink Camel Pastry Boutique", query: "Pink Camel Pastry Boutique, AlUla, Saudi Arabia", type: "绿洲椰枣林下午茶", price: "人均¥110–180", priceCny: 145, note: "藏在繁茂椰枣农场中的梦幻花园咖啡馆，手工马卡龙与柑橘特调极适合午后休憩", lat: 26.6251, lng: 37.9195 }
      ],
      tip: "参观纳巴泰世界遗产黑格拉 (Hegra) 与进入马拉亚镜面音乐厅均须在 Experience AlUla 官网提前预约时段；沙特全国禁酒，餐厅提供极有创意的无酒精植物特调 (Mocktails)。"
    }
  },

  elcalafate: {
    stay: {
      districts: [
        { name: "解放者大道主街核心 (Avenida del Libertador)", tag: "首推 · 冰川团接送与烤肉街", why: "所有前往莫雷诺冰川与百内国家公园的巴士、户外店、超市与巴塔哥尼亚烤羊名店全在这条街上。" },
        { name: "阿根廷湖畔与西侧高地 (Lago Argentino / West Hills)", tag: "俯瞰牛奶蓝冰川湖", why: "驾车 5 分钟即达主街，视野直面湛蓝阿根廷湖与安第斯雪峰，静谧且多精品山庄。" }
      ],
      avoid: "埃尔卡拉法特夏季（12–2 月）旺季房源极度紧张，切勿临时到店找房；不自驾尽量别住离主街步行超 20 分钟的陡坡郊外。",
      priceTiers: { budget: "¥260–520/晚", mid: "¥950–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "America del Sur Calafate Hostel", query: "America del Sur Calafate Hostel, El Calafate, Argentina", area: "镇南高地观景坡", priceCny: 280, priceHint: "约¥200–400", note: "南美公认顶流背包客栈，落地玻璃大厅俯瞰阿根廷湖，每晚有烤羊聚餐", lat: -50.3446, lng: -72.2621 },
        { tier: "舒适/连锁", name: "Design Suites Calafate", query: "Design Suites Calafate, El Calafate, Argentina", area: "西侧湖景高地", priceCny: 1280, priceHint: "约¥1,000–1,750", note: "现代极简玻璃木屋酒店，全景窗直望阿根廷湖，带室内恒温泳池与水疗", lat: -50.3342, lng: -72.3018 },
        { tier: "口碑精品", name: "Xelena Hotel & Suites", query: "Xelena Hotel and Suites, El Calafate, Argentina", area: "阿根廷湖畔一线", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "湖岸线上的五星级水疗酒店，室内外连通无边温水泳池面朝冰川湖与雪山", lat: -50.3316, lng: -72.2994 },
        { tier: "传奇奢华", name: "EOLO - Patagonia's Spirit", query: "EOLO Patagonia's Spirit, El Calafate, Argentina", area: "通往冰川的拉安尼塔山谷", priceCny: 6800, priceHint: "约¥5,800+", note: "罗莱夏朵孤绝荒原庄园，独享 4000 公顷巴塔哥尼亚草原与安第斯群峰全景", lat: -50.3951, lng: -72.4638 }
      ]
    },
    food: {
      budgetText: "烤肉派与精酿 ¥80–150 · 巴塔哥尼亚烤全羊正餐 ¥220–420",
      dishes: [
        { name: "巴塔哥尼亚十字架炭烤全羊 (Cordero Patagónico al Asador)", price: "$22–38", note: "整只小羊绑在铁十字架上慢火烘烤 4–5 小时，外皮焦脆、肉质毫无膻味且鲜嫩多汁" },
        { name: "巴塔哥尼亚蓝莓酱与冰淇淋 (Calafate Berry)", price: "$5–9", note: "以小镇命名的本地野生浆果，传说吃过卡拉法特莓的人一定会重返巴塔哥尼亚" },
        { name: "关古羊排或冰川湖鳟鱼 (Guanaco / Trucha)", price: "$20–32", note: "当地特色低脂野生原驼肉排，或安第斯冰水现捕鲜嫩虹鳟鱼" }
      ],
      spots: [
        { name: "La Tablita", query: "La Tablita, El Calafate, Argentina", type: "1968 年烤全羊传奇老店", price: "人均¥240–380", priceCny: 310, note: "全镇最著名的传统烤肉圣殿，十字架炭烤巴塔哥尼亚小羊配马尔贝克红酒，须提前订位", lat: -50.3364, lng: -72.2738 },
        { name: "Casimiro Biguá", query: "Casimiro Bigua, El Calafate, Argentina", type: "主街木屋烤肉与红酒馆", price: "人均¥220–360", priceCny: 290, note: "氛围温暖优雅，除了招牌烤羊肉与牛排，自制意面与甜品水准同样在线", lat: -50.3382, lng: -72.2649 },
        { name: "Mi Viejo", query: "Mi Viejo Parrilla, El Calafate, Argentina", type: "明火玻璃橱窗烤羊馆", price: "人均¥200–320", priceCny: 260, note: "路过就能看到窗内炽热木炭慢烤整羊的震撼画面，份量极大、性价比高", lat: -50.3381, lng: -72.2662 },
        { name: "Heladería Acuarela", query: "Heladeria Acuarela, El Calafate, Argentina", type: "卡拉法特莓手工冰淇淋", price: "人均¥35–60", priceCny: 48, note: "主街人气冰淇淋店，必点酸甜浓郁的本地卡拉法特野生浆果味与焦糖牛奶味", lat: -50.3384, lng: -72.2635 }
      ],
      tip: "莫雷诺冰川冰上徒步 (Mini Trekking / Big Ice) 由 Hielo & Aventura 独家运营，旺季必须提前 1–2 个月官网抢票；冰川公园内餐饮贵且选择少，建议在镇上买好三明治与热水带入。"
    }
  },

  perth: {
    stay: {
      districts: [
        { name: "珀斯市中心与伊丽莎白码头 (Perth CBD & Elizabeth Quay)", tag: "首推 · 国王公园与游船枢纽", why: "免费红黄蓝猫巴士 (CAT) 穿行全区，步行可达天鹅河码头、国王公园与北桥唐人街。" },
        { name: "弗里曼特尔历史海港 (Fremantle)", tag: "百年海洋遗产与周末市集", why: "距市区 30 分钟火车，维多利亚式港口建筑、卡布奇诺咖啡街、精酿酒厂与罗特尼斯岛渡轮码头云集。" },
        { name: "科茨洛海滩 (Cottesloe Beach)", tag: "印度洋绝美日落海滩", why: "白沙与诺福克松林相映，西澳最具代表性的海滨度假区，日落时分金光万丈。" }
      ],
      avoid: "前往西澳粉红湖 (Hutt Lagoon) 需北上驱车约 5.5 小时（515 公里），切勿低估路程企图当天往返，建议在卡尔巴里 (Kalbarri) 或杰拉尔顿 (Geraldton) 留宿一晚。",
      priceTiers: { budget: "¥480–820/晚", mid: "¥1,200–2,200/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Emperor's Crown Hostel", query: "The Emperor's Crown Hostel, Perth, Australia", area: "北桥艺术与美食区", priceCny: 320, priceHint: "约¥240–450", note: "干净舒适的口碑背包客栈，步行至珀斯火车站与州立美术馆仅 5 分钟", lat: -31.9482, lng: 115.8626 },
        { tier: "舒适/连锁", name: "QT Perth", query: "QT Perth, Perth, Australia", area: "市中心默里街", priceCny: 1650, priceHint: "约¥1,350–2,300", note: "暗黑华丽风西澳设计潮牌酒店，顶层 Rooftop at QT 酒吧是全城日落微醺名所", lat: -31.9539, lng: 115.8618 },
        { tier: "口碑精品", name: "COMO The Treasury", query: "COMO The Treasury, Perth, Australia", area: "市中心州立历史建筑群", priceCny: 4200, priceHint: "约¥3,500+", note: "19 世纪维多利亚财政部大楼蜕变的顶奢传奇，极简奢华客房与 Wildflower 餐厅誉满全澳", lat: -31.9554, lng: 115.8602 },
        { tier: "传奇奢华", name: "The Ritz-Carlton, Perth", query: "The Ritz-Carlton Perth, Perth, Australia", area: "伊丽莎白码头水岸", priceCny: 3600, priceHint: "约¥2,900+", note: "天鹅河畔现代地标，无边泳池直面河景与国王公园，步行即达罗特尼斯岛渡轮码头", lat: -31.9581, lng: 115.8568 }
      ]
    },
    food: {
      budgetText: "澳式早午餐与炸鱼薯条 ¥95–170 · 西澳海鲜与玛格丽特河酒餐 ¥280–580",
      dishes: [
        { name: "西澳岩龙虾 (Western Rock Lobster)", price: "45–95 AUD", note: "印度洋冷水野生红岩龙虾，肉质紧实弹甜，蒜蓉黄油炭烤或刺身皆为西澳骄傲" },
        { name: "弗里曼特尔炸鱼薯条 (Fish & Chips)", price: "22–32 AUD", note: "钓鱼港刚上岸的西澳红鲷或本地海鱼裹啤酒面糊现炸，坐在码头吹海风吃最地道" },
        { name: "澳式精品早午餐配小白咖啡 (Brunch & Flat White)", price: "25–38 AUD", note: "珀斯咖啡文化极盛，酸种水波蛋吐司配当地烘培浓醇 Flat White 开启一天" }
      ],
      spots: [
        { name: "Wildflower", query: "Wildflower Restaurant, Perth, Australia", type: "屋顶西澳原住民六季料理", price: "人均¥650–980", priceCny: 820, note: "位于 COMO The Treasury 顶层，以原住民六个季节更迭为灵感的殿堂级现代澳餐", lat: -31.9554, lng: 115.8602 },
        { name: "Cicerello's Fremantle", query: "Cicerello's Fremantle, Fremantle, Australia", type: "1903 年渔港炸鱼薯条传奇", price: "人均¥120–190", priceCny: 155, note: "弗里曼特尔百年港口名店，现炸海鲜拼盘配海风与夕阳，内设免费海洋水族箱", lat: -32.0598, lng: 115.7441 },
        { name: "Little Creatures Brewery", query: "Little Creatures Brewery, Fremantle, Australia", type: "港口精酿啤酒与柴火披萨", price: "人均¥160–250", priceCny: 205, note: "旧鳄鱼农场改造的工业风精酿圣殿，现打 Pale Ale 配窑烤披萨与薯条氛围绝佳", lat: -32.0604, lng: 115.7438 },
        { name: "Mary Street Bakery", query: "Mary Street Bakery, Highgate, Perth, Australia", type: "全城最火手工甜甜圈早午餐", price: "人均¥95–150", priceCny: 120, note: "咸焦糖甜甜圈、炸鸡松饼与精品手冲咖啡常年排队，西澳早午餐必打卡", lat: -31.9396, lng: 115.8708 },
        { name: "Balthazar", query: "Balthazar Restaurant, Perth, Australia", type: "装饰艺术风精致澳餐", price: "人均¥360–550", priceCny: 455, note: "市中心隐秘口碑名店，酒窖珍藏顶级玛格丽特河佳酿，西澳龙虾与和牛火候一流", lat: -31.9569, lng: 115.8587 }
      ],
      tip: "珀斯市中心所有 CAT 巴士全部免费乘坐；去罗特尼斯岛 (Rottnest Island) 拍“世界最快乐动物”短尾矮袋鼠 (Quokka) 记得提前预订渡轮与单车，切勿触摸或投喂野生动物。"
    }
  },

  christchurch: {
    stay: {
      districts: [
        { name: "市中心雅芳河畔与哈格利公园旁 (Christchurch CBD & Hagley Park)", tag: "首推 · 植物园与复古电车圈", why: "步行可达基督城植物园、纸板教堂、河畔市集 (Riverside Market) 与复古叮当电车，餐饮与租车都最方便。" },
        { name: "里卡顿与机场沿线 (Riccarton & Airport)", tag: "自驾首尾中转便利", why: "紧邻大型超市、中餐馆与南岛自驾提还车点，适合刚落地或次日清晨离境。" }
      ],
      avoid: "基督城东郊工业与海岸部分区域距市中心较远且震后仍在更新；若仅作南岛自驾首尾 1–2 晚停留，住 CBD 雅芳河畔步行体验最佳。",
      priceTiers: { budget: "¥420–750/晚", mid: "¥1,050–1,950/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Urbanz", query: "Urbanz, Christchurch, New Zealand", area: "市中心纸板教堂旁", priceCny: 310, priceHint: "约¥220–430", note: "干净明快的现代设计青旅，步行 3 分钟到新摄政街与河畔市集", lat: -43.5326, lng: 172.6416 },
        { tier: "舒适/连锁", name: "Sudima Christchurch City", query: "Sudima Christchurch City, Christchurch, New Zealand", area: "维多利亚街美食带", priceCny: 1280, priceHint: "约¥1,000–1,750", note: "五星标准现代精品酒店，紧邻哈格利公园与人气酒吧餐厅，服务体贴", lat: -43.5249, lng: 172.6311 },
        { tier: "口碑精品", name: "The Observatory Hotel Christchurch", query: "The Observatory Hotel Christchurch, Christchurch, New Zealand", area: "艺术中心哥特老建筑群", priceCny: 1850, priceHint: "约¥1,500–2,500", note: "坐落于百年哥特复兴式艺术中心内，每间客房设计独一无二，推窗即植物园", lat: -43.5313, lng: 172.6281 },
        { tier: "传奇奢华", name: "The George Christchurch", query: "The George Christchurch, Christchurch, New Zealand", area: "哈格利公园与雅芳河畔", priceCny: 2850, priceHint: "约¥2,300+", note: "SLH 顶级奢华精品酒店，1:1 管家级服务与直面植物园的静谧庭院久负盛名", lat: -43.5259, lng: 172.6289 }
      ]
    },
    food: {
      budgetText: "河畔市集小吃与肉派 ¥75–140 · 坎特伯雷羊肉与海鲜正餐 ¥240–450",
      dishes: [
        { name: "坎特伯雷牧场烤羊排 (Canterbury Lamb)", price: "38–52 NZD", note: "基督城所在坎特伯雷平原以全球顶级草饲羊肉闻名，香草嫩煎肉质细嫩无膻" },
        { name: "新西兰青口贝与白鱼饼 (Green-Lipped Mussels & Whitebait)", price: "24–38 NZD", note: "马尔堡直送肥美翡翠贻贝白酒蒜蓉焖煮，或南岛西岸时令小银鱼煎蛋饼" },
        { name: "复古市集手工肉派与澳白 (Artisan Pie & Flat White)", price: "12–18 NZD", note: "酥脆千层派皮包裹红酒炖鹿肉或黑椒牛肉，配基督城本土烘培浓香咖啡" }
      ],
      spots: [
        { name: "Riverside Market", query: "Riverside Market, Christchurch, New Zealand", type: "雅芳河畔全天候美食市集", price: "人均¥85–150", priceCny: 115, note: "基督城震后重生的活力心脏，聚集生蚝吧、手工烘焙、越式粉与精酿啤酒摊", lat: -43.5327, lng: 172.6344 },
        { name: "27 Steps", query: "27 Steps, Christchurch, New Zealand", type: "新摄政街彩色老屋餐酒馆", price: "人均¥280–420", priceCny: 350, note: "步行 27 级阶梯登上的口碑名店，慢烤坎特伯雷羊肉与本地红酒配搭极佳", lat: -43.5287, lng: 172.6386 },
        { name: "Inati", query: "Inati, Christchurch, New Zealand", type: "开放式厨房现代新西兰菜", price: "人均¥420–650", priceCny: 530, note: "南岛最具创意的共享式精致餐厅，坐在吧台看主厨现场烹制鹿肉与海鲜", lat: -43.5322, lng: 172.6352 },
        { name: "C1 Espresso", query: "C1 Espresso, Christchurch, New Zealand", type: "气动管道送餐网红咖啡馆", price: "人均¥85–140", priceCny: 110, note: "旧邮局改造的奇趣早午餐名店，迷你汉堡与薯条通过头顶高速气动管道直达餐桌", lat: -43.5338, lng: 172.6396 }
      ],
      tip: "基督城是南岛自驾与搭乘阿尔卑斯观景火车 (TranzAlpine) 的核心门户；出发环岛前务必在本地大型超市 Pak'nSave 一次采购好路上补给，比皇后镇便宜三成以上。"
    }
  },

  bratislava: {
    stay: {
      districts: [
        { name: "老城步行核心 (Staré Mesto)", tag: "首推 · 中世纪广场与城堡脚下", why: "圣米歇尔门、工作中的男人铜像、蓝教堂与多瑙河步道全部步行 5–10 分钟即达。" },
        { name: "多瑙河北岸河滨区 (River Park / Eurovea)", tag: "现代河景与购物", why: "紧邻多瑙河长廊，视野直面 UFO 悬索桥与对岸绿地，适合偏爱宽敞现代设施的住客。" }
      ],
      avoid: "多瑙河南岸佩特扎尔卡 (Petržalka) 是大片前社会主义时期灰白预制板住宅区，虽安全但毫无老城风情且过河不便，不建议入住。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥720–1,350/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Folks", query: "Hostel Folks, Bratislava, Slovakia", area: "老城边缘步行 3 分钟", priceCny: 260, priceHint: "约¥190–360", note: "极简干净的北欧风高分青旅，床位私密性强且地理位置无可挑剔", lat: 48.1462, lng: 17.1074 },
        { tier: "舒适/连锁", name: "Radisson Blu Carlton Hotel, Bratislava", query: "Radisson Blu Carlton Hotel, Bratislava, Slovakia", area: "赫维兹多斯拉夫广场", priceCny: 1180, priceHint: "约¥950–1,600", note: "13 世纪老址上的百年传奇大酒店，出门即国家剧院与老城中心林荫道", lat: 48.1422, lng: 17.1091 },
        { tier: "口碑精品", name: "Marrol's Boutique Hotel", query: "Marrol's Boutique Hotel, Bratislava, Slovakia", area: "老城东侧安静街", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "斯洛伐克口碑常年第一的五星级典雅精品酒店，步行 3 分钟即达蓝教堂", lat: 48.1417, lng: 17.1156 },
        { tier: "传奇奢华", name: "Grand Hotel River Park, a Luxury Collection Hotel", query: "Grand Hotel River Park, Bratislava, Slovakia", area: "多瑙河北岸一线", priceCny: 2450, priceHint: "约¥2,000+", note: "全城最奢华河景地标，11 层全景水疗中心与无边按摩池直面多瑙河与城堡山", lat: 48.1404, lng: 17.0908 }
      ]
    },
    food: {
      budgetText: "斯洛伐克啤酒屋简餐 ¥70–130 · 多瑙河畔正餐 ¥160–320",
      dishes: [
        { name: "羊奶酪培根土豆面疙瘩 (Bryndzové Halušky)", price: "€9–13", note: "斯洛伐克国菜，软糯手搓土豆面疙瘩裹满浓郁绵羊奶酪 (Bryndza) 与酥脆烟熏培根碎" },
        { name: "面包碗大蒜浓汤 (Cesnaková Polievka)", price: "€5.5–8", note: "掏空烤脆的圆形黑麦面包盛满浓郁芝士大蒜汤，边喝汤边撕吸满汤汁的面包吃" },
        { name: "斯洛伐克酸菜熏肉汤 (Kapustnica)", price: "€6–9", note: "酸菜、烟熏香肠、干牛肝菌与红椒粉慢炖，微酸浓香极具中欧冬日暖意" }
      ],
      spots: [
        { name: "Bratislavský Meštiansky Pivovar", query: "Bratislavsky Mestiansky Pivovar, Bratislava, Slovakia", type: "老城人气精酿啤酒屋", price: "人均¥120–185", priceCny: 150, note: "本地人与游客皆爱的传统酒馆，鲜酿黑啤配烤猪肋排、羊奶酪面疙瘩分量极足", lat: 48.1456, lng: 17.1128 },
        { name: "Slovak Pub", query: "Slovak Pub, Bratislava, Slovakia", type: "11 个历史主题大厅老馆", price: "人均¥95–150", priceCny: 120, note: "老城最大的传统斯洛伐克菜馆，自有有机牧场直供羊奶酪，面包碗蒜汤必点", lat: 48.1476, lng: 17.1101 },
        { name: "Konditorei Kormuth", query: "Konditorei Kormuth, Bratislava, Slovakia", type: "文艺复兴壁画古董咖啡馆", price: "人均¥110–160", priceCny: 135, note: "仿佛穿越回 16 世纪宫廷的华丽咖啡厅，瓷器皆为古董，奥匈帝国风味蛋糕极精致", lat: 48.1436, lng: 17.1072 },
        { name: "UFO watch.taste.groove.", query: "UFO Restaurant Bratislava, Bratislava, Slovakia", type: "95 米高飞碟桥顶餐厅", price: "人均¥380–600", priceCny: 490, note: "悬于多瑙河 SNP 大桥顶端的标志性飞碟餐厅，俯瞰全城日落与维也纳方向地平线", lat: 48.1369, lng: 17.1045 }
      ],
      tip: "布拉迪斯拉发距维也纳仅 1 小时火车或 75 分钟多瑙河快船 (Twin City Liner)，非常适合串联双城；消费物价仅为维也纳的六折左右，喝小喀尔巴阡山葡萄酒性价比极高。"
    }
  },

  mykonos: {
    stay: {
      districts: [
        { name: "米科诺斯镇核心 (Mykonos Town / Chora)", tag: "首推 · 白色风车与小威尼斯", why: "标志性五座风车、小威尼斯落日酒吧与蓝白迷宫石巷步行全覆盖，餐饮夜生活最集中。" },
        { name: "奥诺斯与普萨鲁海湾 (Ornos & Psarou)", tag: "避风静谧奢华沙滩", why: "距主镇仅 10 分钟车程，避开爱琴海强北风，汇聚全球名流偏爱的顶奢海滩度假村。" },
        { name: "普拉蒂亚洛斯 (Platis Gialos)", tag: "水上巴士跳滩枢纽", why: "乘传统木船水上巴士可直达天堂海滩、超级天堂与伊利亚沙滩，家庭与度假客优选。" }
      ],
      avoid: "7–8 月超级旺季房价与海滩躺椅价格极其夸张（部分网红海滩俱乐部前排躺椅消费可达数百欧元），若非狂热电音派对客，5–6 月或 9 月造访体验与性价比远胜盛夏。",
      priceTiers: { budget: "¥750–1,400/晚", mid: "¥2,200–4,200/晚", luxury: "¥7,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Mycocoon Hostel", query: "Mycocoon Hostel, Mykonos, Greece", area: "老港步行 2 分钟", priceCny: 680, priceHint: "约¥480–950", note: "基克拉泽斯极简白洞穴风设计青旅，在天价米科诺斯堪称高颜值性价比奇迹", lat: 37.4486, lng: 25.3279 },
        { tier: "舒适/连锁", name: "Semeli Hotel Mykonos", query: "Semeli Hotel Mykonos, Mykonos, Greece", area: "米科诺斯镇高地", priceCny: 2850, priceHint: "约¥2,200–4,000", note: "步行 5 分钟即入主镇核心，带全景泳池与高分餐厅，闹中取静", lat: 37.4439, lng: 25.3292 },
        { tier: "口碑精品", name: "Bill & Coo Suites and Lounge", query: "Bill and Coo Suites and Lounge, Mykonos, Greece", area: "梅加利阿莫斯海崖", priceCny: 6800, priceHint: "约¥5,500+", note: "立鼎世明星精品酒店，标志性星空光纤无边泳池直面爱琴海落日，步入镇中心 10 分钟", lat: 37.4401, lng: 25.3264 },
        { tier: "传奇奢华", name: "Cavo Tagoo Mykonos", query: "Cavo Tagoo Mykonos, Mykonos, Greece", area: "主镇北侧悬崖", priceCny: 8800, priceHint: "约¥7,200+", note: "全球网红洞穴泳池鼻祖，纯白极简悬崖建筑配水上浮床酒吧，米科诺斯顶奢名片", lat: 37.4549, lng: 25.3282 }
      ]
    },
    food: {
      budgetText: "老城烤肉卷与咖啡 ¥80–150 · 爱琴海海鲜正餐 ¥350–750",
      dishes: [
        { name: "米科诺斯辣椒发酵羊奶酪 (Kopanisti)", price: "€9–14", note: "岛上独有传统风味，辛香微辣的发酵软奶酪涂抹在烤脆大麦面包干 (Mostra) 上极开胃" },
        { name: "炭烤爱琴海章鱼须与龙虾意面 (Grilled Octopus & Astakomakaronada)", price: "€24–85", note: "日晒风干后炭烤的弹嫩章鱼，以及整只爱琴海龙虾番茄罗勒手工意面" },
        { name: "米科诺斯猪肉香肠 (Louza & Loukaniko)", price: "€12–18", note: "牛至、多香果与红酒风干的岛屿腊肉和炭烤香肠，配冰镇茴香酒绝佳" }
      ],
      spots: [
        { name: "Sakis Grill House", query: "Sakis Grill House, Mykonos, Greece", type: "老城平价传奇烤肉卷", price: "人均¥55–90", priceCny: 72, note: "高物价米科诺斯里的良心救星，现削猪肉烤肉卷 (Gyros) 配酸奶黄瓜酱只要几欧元", lat: 37.4461, lng: 25.3288 },
        { name: "Kiki's Tavern", query: "Kiki's Tavern, Agios Sostis, Mykonos, Greece", type: "无电无预约悬崖炭烤传奇", price: "人均¥280–450", priceCny: 365, note: "隐于北海滩树荫下，完全不接电、仅靠木炭明火烤猪排章鱼，排队喝免费桃红酒极惬意", lat: 37.4841, lng: 25.3578 },
        { name: "M-Eating", query: "M-Eating, Mykonos, Greece", type: "百年老宅精致现代希腊菜", price: "人均¥450–700", priceCny: 580, note: "主镇口碑极高的当代爱琴海料理，摆盘如艺术品，服务远胜网红陷阱店", lat: 37.4455, lng: 25.3284 },
        { name: "Kastro's Restaurant", query: "Kastro's Restaurant, Mykonos, Greece", type: "小威尼斯最窄海巷网红机位", price: "人均¥380–620", priceCny: 500, note: "拥有全岛最著名的临海窗框座位，日落时分海浪近在咫尺，务必提前数周订座", lat: 37.4468, lng: 25.3257 }
      ],
      tip: "米科诺斯海滨部分无标价网红海鲜店（尤其 Platis Gialos 个别店）曾有天价宰客恶名，点海鲜与饮品前务必核对清晰标价的纸质菜单；切勿错过乘船 30 分钟探访神圣无人岛提洛岛 (Delos) 遗址。"
    }
  },

  zakynthos: {
    stay: {
      districts: [
        { name: "扎金索斯镇与博哈利山丘 (Zakynthos Town & Bochali)", tag: "首推 · 餐饮交通枢纽", why: "紧邻港口、圣马可广场与机场，餐馆选择最丰富，夜登博哈利山丘俯瞰全港灯火极美。" },
        { name: "蒂西利维与瓦西利科斯半岛 (Tsilivi & Vassilikos)", tag: "清澈海滩与精品度假", why: "东岸与东南半岛拥有全岛最温柔的沙滩与绿海龟栖息海湾，氛围安静高级。" },
        { name: "北岸阿吉奥斯尼古拉斯 (Agios Nikolaos / Volimes)", tag: "最近沉船湾与蓝洞", why: "发船前往沉船湾 (Navagio) 观景台与蓝洞最近，悬崖私密泳池别墅绝佳。" }
      ],
      avoid: "拉加纳斯 (Laganas) 是欧洲年轻人的廉价通宵派对镇，吵闹且海滩水质杂乱，强烈不推荐；此外沉船湾沙滩本身近年出于落石安全常限制登滩，行前务必确认最新开放状态（悬崖观景台与乘船近观仍极震撼）。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥950–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Strada Marina Hotel", query: "Strada Marina Hotel, Zakynthos, Greece", area: "扎金索斯镇港口大道", priceCny: 580, priceHint: "约¥450–780", note: "步行 2 分钟即到主广场与游船码头，顶层泳池可望海港，性价比稳健", lat: 37.7839, lng: 20.8996 },
        { tier: "舒适/连锁", name: "Lesante Classic Luxury Hotel & Spa", query: "Lesante Classic Luxury Hotel, Tsilivi, Zakynthos, Greece", area: "蒂西利维海滩", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "家庭与情侣皆宜的五星度假酒店，距沙滩仅 80 米，泳池与水疗设施一流", lat: 37.8136, lng: 20.8698 },
        { tier: "口碑精品", name: "Olea All Suite Hotel", query: "Olea All Suite Hotel, Tsilivi, Zakynthos, Greece", area: "蒂西利维橄榄林山丘", priceCny: 3600, priceHint: "约¥2,900–5,200", note: "4000 平米环绕式泻湖泳池与热带极简设计，全岛颜值天花板成人度假村", lat: 37.8168, lng: 20.8632 },
        { tier: "传奇奢华", name: "Porto Zante Villas & Spa", query: "Porto Zante Villas and Spa, Tragaki, Zakynthos, Greece", area: "东岸私人海湾", priceCny: 9800, priceHint: "约¥8,500+", note: "全岛唯一隐世顶奢私家海滩别墅群，全球名流与皇室私藏，配私人游艇服务", lat: 37.8266, lng: 20.8482 }
      ]
    },
    food: {
      budgetText: "烤肉卷与海滩简餐 ¥60–120 · 爱奥尼亚海鲜与炖兔肉正餐 ¥180–340",
      dishes: [
        { name: "扎金索斯香料炖兔肉 (Kouneli Gemisto)", price: "€14–20", note: "塞入本土羊奶酪、蒜片与大米慢焖的岛屿传统节庆硬菜，肉质酥烂醇香" },
        { name: "拉多蒂里橄榄油陈年奶酪 (Ladotyri)", price: "€7–11", note: "浸泡在初榨橄榄油中熟成的硬质绵羊奶酪，微辣咸香，炸至金黄 (Saganaki) 极赞" },
        { name: "杏仁牛轧糖 (Mandolato)", price: "€5–10/盒", note: "威尼斯统治遗风特产，蛋清、百里香蜂蜜与烤杏仁制成的软糯白色甜点" }
      ],
      spots: [
        { name: "Prosilio", query: "Prosilio Restaurant, Zakynthos, Greece", type: "主镇花园创意希腊菜", price: "人均¥280–420", priceCny: 350, note: "全岛公认最高水准的现代希腊料理，优雅庭院中呈现爱奥尼亚海鲜与本土佳酿", lat: 37.7868, lng: 20.8967 },
        { name: "Yard of Taste", query: "Yard of Taste, Zakynthos, Greece", type: "高口碑庭院家常酒馆", price: "人均¥160–240", priceCny: 200, note: "本地人常去的口碑小馆，慢炖羊膝、烤奶酪与海鲜意面分量足且价格实在", lat: 37.7848, lng: 20.8942 },
        { name: "Nobelos Seaside Restaurant", query: "Nobelos Seaside Restaurant, Agios Nikolaos, Zakynthos, Greece", type: "北岸石屋私家海湾餐厅", price: "人均¥240–380", priceCny: 310, note: "去完蓝洞与沉船湾后的必停绝美海景餐厅，自产有机蔬菜与柴火烤海鱼一绝", lat: 37.9056, lng: 20.7082 },
        { name: "Varkarola", query: "Varkarola, Zakynthos, Greece", type: "老城港口海鲜与民谣", price: "人均¥180–280", priceCny: 230, note: "海滨大道老牌名馆，晚间常有扎金索斯传统吉他小夜曲 (Kantades) 现场伴奏", lat: 37.7852, lng: 20.9001 }
      ],
      tip: "在沉船湾悬崖观景台拍牛奶蓝海水的最佳时间是上午 11:00–14:00（阳光直射海湾最显蓝）；自驾探索全岛是最自由的方式，租车时选动力稍强的车型以应对北部盘山公路。"
    }
  },

  dolomites: {
    stay: {
      districts: [
        { name: "科尔蒂纳丹佩佐镇中心 (Cortina d'Ampezzo Centro)", tag: "首推 · 意式滑雪皇后", why: "2026 冬奥会主场，步行街 Corso Italia 满是奢侈品店、木屋酒店与米其林餐馆，巴士直通三尖峰与密苏里纳湖。" },
        { name: "奥蒂塞伊 (Ortisei / Val Gardena)", tag: "刀背山与休斯高原门户", why: "多洛米蒂西线颜值最高童话小镇，镇内三条缆车直上刀背山 (Seceda) 与休斯高原，德意双语氛围浓郁。" },
        { name: "多比亚科与圣坎迪多 (Dobbiaco / San Candido)", tag: "布莱埃斯湖近邻", why: "紧邻翡翠湖布莱埃斯湖 (Lago di Braies) 与三尖峰北坡，适合清晨 7 点抢拍无风倒影。" }
      ],
      avoid: "多洛米蒂 5 月与 11 月为缆车检修淡季，大量高山缆车、山屋 (Rifugio) 与餐厅关闭；7–8 月与圣诞滑雪季房价暴涨，务必提前 3–6 个月订房。",
      priceTiers: { budget: "¥750–1,350/晚", mid: "¥1,800–3,500/晚", luxury: "¥6,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Villa Alpina", query: "Hotel Villa Alpina, Cortina d'Ampezzo, Italy", area: "科尔蒂纳镇中心安静巷", priceCny: 1150, priceHint: "约¥900–1,550", note: "温馨传统阿尔卑斯木屋三星酒店，步行 3 分钟至主街，在奢华的科尔蒂纳极具性价比", lat: 46.5396, lng: 12.1388 },
        { tier: "舒适/连锁", name: "Hotel de la Poste", query: "Hotel de la Poste, Cortina d'Ampezzo, Italy", area: "主街威尼斯广场 C 位", priceCny: 2650, priceHint: "约¥2,100–3,600", note: "1835 年家族传承的传奇历史酒店，海明威曾常住，大堂酒吧是名流社交中心", lat: 46.5405, lng: 12.1356 },
        { tier: "口碑精品", name: "Rosapetra Spa Resort", query: "Rosapetra Spa Resort, Cortina d'Ampezzo, Italy", area: "镇北托法纳雪峰脚下", priceCny: 4200, priceHint: "约¥3,500–5,800", note: "SLH 成员全松木现代奢华水疗山庄，直面粉红落日阿尔卑斯群峰 (Enrosadira)", lat: 46.5579, lng: 12.1264 },
        { tier: "传奇奢华", name: "Cristallo, a Luxury Collection Resort & Spa", query: "Cristallo Resort, Cortina d'Ampezzo, Italy", area: "科尔蒂纳东侧全景山坡", priceCny: 6800, priceHint: "约¥5,500+", note: "1901 年开业的多洛米蒂宫殿级传奇，居高临下俯瞰整座山谷与白云岩绝壁", lat: 46.5432, lng: 12.1422 }
      ]
    },
    food: {
      budgetText: "高山木屋午餐 ¥140–240 · 拉丁-蒂罗尔山珍正餐 ¥320–650",
      dishes: [
        { name: "科尔蒂纳红菜头半月饺 (Casunziei all'Ampezzana)", price: "€16–22", note: "多洛米蒂拉丁族灵魂名菜，手工饺皮包甜菜根或菠菜馅，淋融化高山黄油与罂粟籽" },
        { name: "南蒂罗尔烟熏火腿配奶酪拼盘 (Speck & Almkäse)", price: "€16–24", note: "冷熏高山火腿配黑麦脆饼 (Schüttelbrot) 与腌黄瓜，徒步登顶山屋必点" },
        { name: "鹿肉炖玉米糊与苹果卷 (Cervo con Polenta & Apfelstrudel)", price: "€22–32", note: "红酒杜松子慢炖阿尔卑斯鹿肉配金黄玉米糊，饭后来份温热肉桂苹果卷配香草酱" }
      ],
      spots: [
        { name: "Ristorante Tivoli", query: "Ristorante Tivoli, Cortina d'Ampezzo, Italy", type: "米其林一星多洛米蒂名店", price: "人均¥950–1,400", priceCny: 1180, note: "主厨 Graziano Prest 执掌，以优雅现代手法演绎高山野味与松露菌菇，视野绝佳", lat: 46.5378, lng: 12.1149 },
        { name: "Baita Piè Tofana", query: "Baita Pie Tofana, Cortina d'Ampezzo, Italy", type: "滑雪道旁松林传奇木屋", price: "人均¥420–650", priceCny: 530, note: "隐于托法纳山脚森林中，炭火鹿排、手工松露意面与顶级酒窖备受意大利老饕追捧", lat: 46.5364, lng: 12.1042 },
        { name: "Ristorante Al Camin", query: "Ristorante Al Camin, Cortina d'Ampezzo, Italy", type: "百年壁炉传统拉丁菜", price: "人均¥320–480", priceCny: 400, note: "以炭火壁炉烧烤、地道红菜头饺 Casunziei 与野蘑菇玉米糊闻名的温暖老馆", lat: 46.5518, lng: 12.1319 },
        { name: "Pasticceria Embassy", query: "Pasticceria Embassy, Cortina d'Ampezzo, Italy", type: "主街老牌高山甜品咖啡", price: "人均¥60–110", priceCny: 85, note: "滑雪或徒步归来喝热巧克力、吃现烤松子苹果卷与杏仁酥的最佳落脚点", lat: 46.5401, lng: 12.1362 }
      ],
      tip: "多洛米蒂日落时分白云岩峭壁会泛起梦幻粉红色（当地称为 Enrosadira），千万别错过；夏季自驾前往布莱埃斯湖与三尖峰 (Tre Cime) 需提前在官网预约通行时段或乘早班巴士。"
    }
  },

  cyprus: {
    stay: {
      districts: [
        { name: "尼科西亚威尼斯星形古城南侧 (Old Nicosia / Ledra Street)", tag: "首推 · 世界最后分裂首都", why: "步行可至莱德拉街步行区、塞浦路斯博物馆与南北步行口岸，石巷咖啡馆与传统酒馆密集。" },
        { name: "埃莱夫塞里亚广场外新城区 (Central Nicosia)", tag: "扎哈设计广场与商务便利", why: "紧邻扎哈·哈迪德设计的现代广场，高端精品酒店、精品购物与公交总站集中。" }
      ],
      avoid: "若计划当日往返北塞浦路斯（凯里尼亚城堡或法马古斯塔），切记随身携带护照原件从莱德拉街步行口岸过境，且租用的南塞车辆通常需在口岸另购北塞车险。",
      priceTiers: { budget: "¥350–620/晚", mid: "¥850–1,550/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Urban Habitat Executive Suites", query: "Urban Habitat Executive Suites, Nicosia, Cyprus", area: "老城外步行 5 分钟", priceCny: 540, priceHint: "约¥420–720", note: "极简清爽的高分现代公寓酒店，步行轻松覆盖老城与新城", lat: 35.1669, lng: 33.3642 },
        { tier: "舒适/连锁", name: "Centrum Hotel", query: "Centrum Hotel, Nicosia, Cyprus", area: "埃莱夫塞里亚广场旁", priceCny: 880, priceHint: "约¥700–1,200", note: "紧邻老城入口与扎哈广场，早餐口碑极佳，初访尼科西亚最省心选择", lat: 35.1704, lng: 33.3614 },
        { tier: "口碑精品", name: "MAP Boutique Hotel", query: "MAP Boutique Hotel, Nicosia, Cyprus", area: "威尼斯城墙外绿带", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "智能现代设计五星级精品酒店，正对老城护城河公园，楼下全天候餐厅人气极旺", lat: 35.1687, lng: 33.3635 },
        { tier: "传奇奢华", name: "The Landmark Nicosia", query: "The Landmark Nicosia, Nicosia, Cyprus", area: "外交使馆与新城区", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "塞浦路斯最具历史声望的五星级传奇酒店，配热带泳池花园与顶级水疗中心", lat: 35.1604, lng: 33.3749 }
      ]
    },
    food: {
      budgetText: "烤奶酪卷饼与咖啡 ¥65–120 · 塞浦路斯二十道 Mezze 盛宴 ¥180–320",
      dishes: [
        { name: "炭烤哈罗米奶酪 (Grilled Halloumi)", price: "€7–11", note: "塞浦路斯国宝级绵羊山羊混合奶酪，高熔点炭烤不化，外焦里弹配西瓜或蜂蜜一绝" },
        { name: "土窑慢焖羊肉 (Kleftiko)", price: "€16–22", note: "密封泥炉以橄榄木火慢烤 6 小时，带骨羊肉配柠檬牛至与土豆嫩到一碰即碎" },
        { name: "塞浦路斯全套前菜拼盘 (Cypriot Mezze)", price: "€22–30/人", note: "一次上桌 15–20 道冷热菜，含塞浦路斯香肠 Sheftalia、烤肉串、芝麻酱与腌橄榄" }
      ],
      spots: [
        { name: "Piatsa Gourounaki", query: "Piatsa Gourounaki, Nicosia, Cyprus", type: "老城人气炭烤酒馆", price: "人均¥130–200", priceCny: 165, note: "莱德拉街周边最火的平实烤肉馆，猪排、Sheftalia 烤肉肠与烤哈罗米香气四溢", lat: 35.1729, lng: 33.3621 },
        { name: "To Anamma", query: "To Anamma, Nicosia, Cyprus", type: "老城木炭传统 Mezze 名店", price: "人均¥170–260", priceCny: 215, note: "紧邻莱德拉街却毫无游客敷衍感，现烤塞浦路斯拼盘与本土葡萄酒水准极稳", lat: 35.1712, lng: 33.3612 },
        { name: "Zanettos Taverna", query: "Zanettos Taverna, Nicosia, Cyprus", type: "1938 年百年老字号酒馆", price: "人均¥190–280", priceCny: 235, note: "尼科西亚历史最悠久的家庭酒馆，只供应诚意满满的全套传统塞浦路斯 Mezze 盛宴", lat: 35.1721, lng: 33.3589 },
        { name: "Büyük Han Cafe", query: "Buyuk Han, Nicosia, Cyprus", type: "1572 年奥斯曼驿站庭院", price: "人均¥45–85", priceCny: 65, note: "步行过境至北尼科西亚必访，在百年双层石拱驿站中庭喝土耳其沙煮咖啡配果仁蜜饼", lat: 35.1763, lng: 33.3624 }
      ],
      tip: "别忘了在尼科西亚老城步行跨越联合国缓冲区 (Green Line) 去北侧逛塞利米耶清真寺（原哥特大教堂）与大驿站 Büyük Han，体验一城两国两宗教的奇观。"
    }
  },

  bromo: {
    stay: {
      districts: [
        { name: "塞莫罗拉旺火山口边缘村 (Cemoro Lawang)", tag: "首推 · 推窗见布罗莫火山口", why: "海拔 2200 米的火山边缘小村，步行即可下沙海登布罗莫火山口，清晨乘吉普车看日出省去 2 小时颠簸。" },
        { name: "托萨里与沃诺基特里 (Tosari / Wonokitri)", tag: "西线静谧山居", why: "从玛琅 (Malang) 方向进山的首选门户，分布着视野极佳的新派野奢观景度假村。" }
      ],
      avoid: "切勿为了省钱住在山脚酷热的庞越 (Probolinggo) 市区——凌晨 1 点半就要起床颠簸进山，极其消耗体力；火山村夜晚气温可降至 5–10°C，务必带抓绒或轻羽绒。",
      priceTiers: { budget: "¥160–350/晚", mid: "¥550–1,250/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Cemara Indah Hotel", query: "Cemara Indah Hotel, Cemoro Lawang, Indonesia", area: "火山口边缘悬崖一线", priceCny: 360, priceHint: "约¥260–500", note: "位置无敌的老牌火山客栈，虽然设施朴素，但餐厅露台零遮挡直面布罗莫火山群", lat: -7.9195, lng: 112.9631 },
        { tier: "舒适/连锁", name: "Lava View Lodge", query: "Lava View Lodge, Cemoro Lawang, Indonesia", area: "沙海边缘悬崖端头", priceCny: 720, priceHint: "约¥560–980", note: "塞莫罗拉旺视野最震撼的独栋木屋酒店，走出房门就是俯瞰火山与巴托克峰的绝佳机位", lat: -7.9218, lng: 112.9602 },
        { tier: "口碑精品", name: "Jiwa Jawa Resort Bromo", query: "Jiwa Jawa Resort Bromo, Sukapura, Indonesia", area: "旺诺托罗艺术山谷", priceCny: 1180, priceHint: "约¥920–1,650", note: "距火山口 20 分钟车程的爪哇艺术画廊度假村，设施舒适温暖，餐饮水准全区第一", lat: -7.8936, lng: 112.9896 },
        { tier: "高端度假", name: "Plataran Bromo", query: "Plataran Bromo, Tosari, Indonesia", area: "托萨里云海山脊", priceCny: 2250, priceHint: "约¥1,800–3,200", note: "布罗莫地区唯一的顶奢山居度假村，俯瞰东爪哇梯田与云海，含精品水疗与马厩", lat: -7.8824, lng: 112.9125 }
      ]
    },
    food: {
      budgetText: "山村热汤面与炒饭 ¥20–45 · 度假村东爪哇正餐 ¥100–200",
      dishes: [
        { name: "东爪哇黑坚果炖牛肉汤 (Rawon)", price: "45,000–85,000 IDR", note: "东爪哇灵魂名菜，用黑果 (Kluwek) 慢炖出浓郁深色牛肉汤，配咸鸭蛋与豆芽极其暖身" },
        { name: "爪哇香料炖牛尾汤 (Sop Buntut)", price: "65,000–120,000 IDR", note: "看完零下低温火山日出后最治愈的热汤，牛尾酥烂脱骨、肉汤清澈鲜美" },
        { name: "炭烤玉米与姜茶 (Jagung Bakar & Wedang Jahe)", price: "15,000–30,000 IDR", note: "凌晨 4 点在佩南贾坎观景台吹冷风等日出时，路边小摊现烤黄油玉米配滚烫黑糖姜茶" }
      ],
      spots: [
        { name: "Java Banana Bromo Cafe & Gallery", query: "Java Banana Bromo Cafe, Sukapura, Indonesia", type: "火山区最高水准餐厅", price: "人均¥100–160", priceCny: 130, note: "位于 Jiwa Jawa 度假村内，东爪哇牛尾汤、Rawon 黑汤牛肉与现烤炸香蕉水准一流", lat: -7.8936, lng: 112.9896 },
        { name: "Lava View Lodge Restaurant", query: "Lava View Lodge, Cemoro Lawang, Indonesia", type: "火山口悬崖全景餐厅", price: "人均¥65–110", priceCny: 85, note: "拥有全村最壮观的火山早餐视野，边喝热爪哇咖啡边看晨雾漫过沙海", lat: -7.9218, lng: 112.9602 },
        { name: "Bromo Terrace Resto", query: "Plataran Bromo, Tosari, Indonesia", type: "云端梯田精致印尼菜", price: "人均¥140–220", priceCny: 180, note: "Plataran 旗下全景餐厅，供应精致东爪哇传统套餐与西式热食，暖气充足", lat: -7.8824, lng: 112.9125 },
        { name: "Warung Pak Budi", query: "Cemoro Lawang, Probolinggo, Indonesia", type: "村口平价地道炒饭面摊", price: "人均¥20–38", priceCny: 28, note: "徒步归来本地向导常去的朴实小馆，热腾腾的印尼炒饭、鸡肉沙爹与姜茶实在管饱", lat: -7.9206, lng: 112.9639 }
      ],
      tip: "看布罗莫日出（Penanjakan 或 King Kong Hill）凌晨 3 点就要出发，务必带防风外套、口罩/魔术头巾（防沙海与火山灰尘）与头灯；沙海骑马到火山口阶梯脚下切记先谈好往返总价。"
    }
  },

  amman: {
    stay: {
      districts: [
        { name: "杰贝勒韦卜德与彩虹街 (Jabal Al-Weibdeh & Rainbow Street)", tag: "首推 · 文艺山丘与咖啡馆", why: "安曼最具灵魂的老石屋文艺社区，独立画廊、巴黎广场咖啡馆与俯瞰城堡山的露台酒吧密布。" },
        { name: "阿卜杜利与第五环岛区 (Abdali & 5th Circle)", tag: "现代五星奢华与购物", why: "安曼现代化高地，瑞吉、四季与丽思卡尔顿云集，安静整洁且去杰拉什或机场高速畅通。" },
        { name: "老城谷底市中心 (Downtown / Al-Balad)", tag: "古罗马剧场与烟火老集市", why: "紧邻古罗马剧场、城堡山脚与百年甜品老店，适合喜欢沉浸在中东市井喧嚣中的背包客。" }
      ],
      avoid: "安曼建在七座陡峭山丘上且缺乏地铁，老城与各山头间步行极其费腿，建议善用 Uber 或 Careem 打车（便宜正规且免去议价烦恼）。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥750–1,450/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Nomads Hotel Amman", query: "Nomads Hotel Amman, Amman, Jordan", area: "彩虹街核心", priceCny: 260, priceHint: "约¥190–360", note: "安曼口碑极高的现代设计青旅与精品房，步行即达彩虹街与老城阶梯", lat: 31.9504, lng: 35.9278 },
        { tier: "舒适/连锁", name: "The House Boutique Suites", query: "The House Boutique Suites, Amman, Jordan", area: "第二环岛彩虹街旁", priceCny: 1080, priceHint: "约¥850–1,450", note: "宽敞全套房精品酒店，自带温水泳池与极佳口碑，步行可达文艺区", lat: 31.9522, lng: 35.9154 },
        { tier: "口碑精品", name: "W Amman", query: "W Amman, Amman, Jordan", area: "阿卜杜利现代新区", priceCny: 1950, priceHint: "约¥1,550–2,600", note: "以佩特拉玫瑰峡谷为灵感的先锋潮流五星酒店，高空视野与夜生活极出彩", lat: 31.9658, lng: 35.9041 },
        { tier: "传奇奢华", name: "Four Seasons Hotel Amman", query: "Four Seasons Hotel Amman, Amman, Jordan", area: "第五环岛最高山顶", priceCny: 3100, priceHint: "约¥2,500+", note: "雄踞安曼制高点的白石传奇奢华酒店，服务、水疗与黎凡特餐饮水准全约旦之冠", lat: 31.9589, lng: 35.8819 }
      ]
    },
    food: {
      budgetText: "街头鹰嘴豆泥与甜品 ¥25–60 · 约旦国菜曼萨夫正餐 ¥140–280",
      dishes: [
        { name: "约旦酸奶焖羊肉手抓饭 (Mansaf)", price: "9–16 JOD", note: "约旦国菜，发酵山羊奶干 (Jameed) 熬成微酸浓汁慢炖羔羊肉，铺于藏红花米饭与烤杏仁上" },
        { name: "热拉丝奶酪库纳法甜品 (Knafeh)", price: "1.5–3 JOD", note: "金黄酥脆细面丝包裹融化软奶酪，淋玫瑰橙花糖浆撒开心果碎，老城排队长龙必吃" },
        { name: "现炸鹰嘴豆丸与热鹰嘴豆泥 (Falafel & Hummus)", price: "2–5 JOD", note: "外酥内绿的香料炸豆丸配浇满初榨橄榄油的丝滑热豆泥与现烤大饼" }
      ],
      spots: [
        { name: "Hashem Restaurant Down Town", query: "Hashem Restaurant Downtown, Amman, Jordan", type: "皇室打卡百年豆泥传奇", price: "人均¥30–55", priceCny: 42, note: "1952 年开业、24 小时不打烊的国民巷弄老店，连约旦国王都来吃鹰嘴豆泥与炸豆丸", lat: 31.9518, lng: 35.9324 },
        { name: "Habibah Sweets", query: "Habibah Sweets Downtown, Amman, Jordan", type: "安曼第一库纳法甜品铺", price: "人均¥18–35", priceCny: 26, note: "隐于老城窄巷的百年甜品图腾，滚烫拉丝奶酪 Knafeh 甜咸交织，买完站着吃最地道", lat: 31.9516, lng: 35.9316 },
        { name: "Sufra Restaurant", query: "Sufra Restaurant, Rainbow Street, Amman, Jordan", type: "彩虹街石宅庭院约旦菜", price: "人均¥180–280", priceCny: 230, note: "1940 年代传统白石别墅花园，品尝精致约旦国菜 Mansaf 与陶罐炖羊肉的绝佳名店", lat: 31.9507, lng: 35.9255 },
        { name: "Fakhr El-Din Restaurant", query: "Fakhr El-Din Restaurant, Amman, Jordan", type: "首相故居顶级黎凡特菜", price: "人均¥260–400", priceCny: 330, note: "约旦前首相老宅改建的殿堂级餐厅，冷热前菜 Mezze 与炭烤肉类水准冠绝安曼", lat: 31.9527, lng: 35.9209 }
      ],
      tip: "约旦第纳尔 (JOD) 汇率高（1 JOD 约合 ¥10），换汇与消费时注意单位；强烈建议入境前购买 Jordan Pass（含旅游签证费、佩特拉门票及杰拉什/城堡山等 40 余处景点），能省一大笔费用。"
    }
  },

  antananarivo: {
    stay: {
      districts: [
        { name: "诺西克拉海滩半岛 (Nosy Kely, Morondava)", tag: "首推 · 莫桑比克海峡日落", why: "穆龙达瓦最安全、最成熟的海滨度假带，几乎所有口碑精品海滩酒店、海鲜餐馆与四驱包车行都集中于此。" },
        { name: "金巴莱与市中心主街 (Kimony / Morondava Centre)", tag: "距猴面包树大道更近", why: "北侧金巴莱靠近猴面包树大道与红树林湿地，驾车 25 分钟即达落日机位。" }
      ],
      avoid: "切勿单独在天黑后步行走穆龙达瓦偏僻背街或无人海滩；前往猴面包树大道 (Avenue of the Baobabs) 及贝马拉哈石林 (Tsingy) 必须聘用可靠正规四驱越野车与本地向导。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥600–1,250/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Chez Maggie Hotel", query: "Chez Maggie Hotel, Morondava, Madagascar", area: "诺西克拉海滩一线", priceCny: 360, priceHint: "约¥280–480", note: "深受摄影师与背包客喜爱的热带花园木屋客栈，海滩日落与餐食口碑极佳", lat: -20.2968, lng: 44.2738 },
        { tier: "舒适/连锁", name: "Hôtel Select", query: "Hotel Select, Morondava, Madagascar", area: "诺西克拉主街旁", priceCny: 540, priceHint: "约¥420–720", note: "干净可靠带泳池的法式管理酒店，冷气与热水供应稳定，在西海岸极难得", lat: -20.2926, lng: 44.2755 },
        { tier: "口碑精品", name: "Palissandre Côte Ouest Resort & Spa", query: "Palissandre Cote Ouest Resort, Morondava, Madagascar", area: "诺西克拉海滩最南端", priceCny: 1380, priceHint: "约¥1,100–1,850", note: "穆龙达瓦最具格调的红木茅草屋海滩度假村，无边泳池直面莫桑比克海峡晚霞", lat: -20.3039, lng: 44.2699 },
        { tier: "高端度假", name: "Kimony Resort Hotel", query: "Kimony Resort Hotel, Morondava, Madagascar", area: "金巴莱林间与海滩", priceCny: 980, priceHint: "约¥780–1,350", note: "被热带森林环绕的宽敞别墅度假村，自带小型狐猴保护区，距猴面包树大道极近", lat: -20.2448, lng: 44.3164 }
      ]
    },
    food: {
      budgetText: "法马融合简餐 ¥50–100 · 海滨炭烤瘤牛排与海鲜正餐 ¥130–260",
      dishes: [
        { name: "炭烤马达加斯加瘤牛排配绿胡椒酱 (Zébu Grillé)", price: "35,000–65,000 MGA", note: "国民硬菜，放养瘤牛里脊炭烤配马达加斯加特产新鲜青胡椒奶油酱，嫩滑浓香" },
        { name: "莫桑比克海峡蒜蓉烤巨虾与泥蟹 (Camarons & Crabe)", price: "45,000–90,000 MGA", note: "穆龙达瓦西海岸盛产肥美大对虾与红树林泥蟹，法式黄油蒜蓉或椰浆咖喱烹制" },
        { name: "波旁香草朗姆酒与椰奶炖鸡 (Rhum Arrangé & Akoho sy Voanio)", price: "25,000–45,000 MGA", note: "世界顶级马达加斯加香草豆荚浸泡的果味朗姆酒，以及鲜椰浆生姜慢炖土鸡" }
      ],
      spots: [
        { name: "Le Corail", query: "Le Corail Restaurant, Morondava, Madagascar", type: "诺西克拉人气海鲜名馆", price: "人均¥130–210", priceCny: 170, note: "海风吹拂的茅草亭餐厅，现烤大对虾、红树林炒蟹与绿胡椒瘤牛排水准极稳", lat: -20.2962, lng: 44.2741 },
        { name: "Chez Maggie Restaurant", query: "Chez Maggie Hotel, Morondava, Madagascar", type: "海滩日落口碑餐吧", price: "人均¥110–180", priceCny: 145, note: "紧邻沙滩，烤鱼、椰香咖喱与冰镇 Three Horses Beer (THB) 本地啤酒绝配", lat: -20.2968, lng: 44.2738 },
        { name: "La Table du Palissandre", query: "Palissandre Cote Ouest, Morondava, Madagascar", type: "全城最高水准法马料理", price: "人均¥200–320", priceCny: 260, note: "精致法式烹饪结合西海岸当日鲜捕龙虾与香草甜点，环境与卫生全城最优", lat: -20.3039, lng: 44.2699 },
        { name: "Le Renala au Sable d'Or", query: "Le Renala au Sable d'Or, Morondava, Madagascar", type: "法式海景平实小馆", price: "人均¥110–170", priceCny: 140, note: "海滩大道上的温馨老牌法餐，海鲜拼盘、手工披萨与焦糖布丁性价比出色", lat: -20.2995, lng: 44.2719 }
      ],
      tip: "拍摄猴面包树大道最震撼的是日落逆光剪影（建议 16:30 前到达抢机位）与清晨日出金色雾气（几乎无游客）；马达加斯加国内航班延误或取消频繁，行程切记留出至少 1–2 天缓冲余量。"
    }
  },

  lencois: {
    stay: {
      districts: [
        { name: "巴雷里尼亚斯河畔镇 (Barreirinhas)", tag: "首推 · 千湖沙漠核心门户", why: "紧邻普雷吉萨斯河，90% 前往大蓝湖 (Lagoa Azul) 与美湖 (Lagoa Bonita) 的四驱车、小飞机观光与游船均从此发车。" },
        { name: "阿廷斯沙地渔村 (Atins)", tag: "隐世野奢沙丘冲浪村", why: "位于大河入海口与沙丘边缘，全村无柏油路皆为细沙，风筝冲浪与顶级野奢设计民宿云集，步行可入沙丘。" },
        { name: "圣路易斯历史老城 (São Luís Centro Histórico)", tag: "世界遗产瓷砖古城门户", why: "飞抵马拉尼昂州的机场门户，拥有 17 世纪葡萄牙彩绘瓷砖老建筑群，适合行程首尾住 1 晚。" }
      ],
      avoid: "观赏“千湖沙漠”必须选对季节：每年 6 月至 9 月初雨季刚过时白色沙丘间蓄满翠蓝雨水泻湖最震撼；11 月至次年 2 月大部分湖泊会完全干涸。",
      priceTiers: { budget: "¥260–500/晚", mid: "¥750–1,650/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Pousada do Rio", query: "Pousada do Rio, Barreirinhas, Brazil", area: "巴雷里尼亚斯河畔大道", priceCny: 420, priceHint: "约¥320–580", note: "出门即河滨餐饮街与游船码头，清爽整洁含丰盛巴西热带水果早餐", lat: -2.7489, lng: -42.8254 },
        { tier: "舒适/连锁", name: "Porto Preguiças Resort", query: "Porto Preguicas Resort, Barreirinhas, Brazil", area: "巴雷里尼亚斯静谧河湾", priceCny: 1280, priceHint: "约¥980–1,750", note: "绿树成荫的河畔花园度假村，配大泳池与私家码头，去大蓝湖接驳极方便", lat: -2.7402, lng: -42.8388 },
        { tier: "口碑精品", name: "La Ferme de Georges", query: "La Ferme de Georges, Atins, Brazil", area: "阿廷斯沙地村落", priceCny: 3400, priceHint: "约¥2,700–4,800", note: "千湖沙漠颜值天花板野奢设计客栈，茅草极简风木屋配全有机农场餐厅", lat: -2.5678, lng: -42.7462 },
        { tier: "传奇奢华", name: "Hotel Luzeiros São Luís", query: "Hotel Luzeiros Sao Luis, Sao Luis, Brazil", area: "圣路易斯蓬塔达雷亚海滨", priceCny: 980, priceHint: "约¥780–1,350", note: "圣路易斯口碑最稳的现代海滨五星级酒店，衔接航班与休息的舒适据点", lat: -2.4959, lng: -44.3036 }
      ]
    },
    food: {
      budgetText: "巴西烤肉与阿萨伊碗 ¥45–90 · 河畔炭烤对虾与海鲜正餐 ¥140–280",
      dishes: [
        { name: "阿廷斯炭烤巨虾 (Camarão Grelhado de Atins)", price: "90–160 BRL", note: "千湖沙漠必吃传奇美食，海捕大对虾刷秘制黄油香草酱明火炭烤，配椰香米饭" },
        { name: "马拉尼昂绿叶虾米饭 (Arroz de Cuxá)", price: "45–75 BRL", note: "圣路易斯与马拉尼昂州代表名菜，用当地酸味木槿叶 (Vinagreira)、芝麻与干虾仁焖煮" },
        { name: "巴西海鲜椰奶砂锅 (Peixada / Moqueca)", price: "85–140 BRL", note: "大西洋鲜鱼块配椰浆、棕榈油、甜椒与番茄在陶锅中炖煮，配木薯粉极下饭" }
      ],
      spots: [
        { name: "Restaurante da Luzia", query: "Restaurante da Luzia, Canto do Atins, Brazil", type: "沙漠绿洲炭烤大虾传奇", price: "人均¥140–220", priceCny: 180, note: "藏在阿廷斯沙丘深处、全巴西老饕跨城打卡的茅草棚名店，秘制烤对虾举世闻名", lat: -2.5482, lng: -42.7712 },
        { name: "O Bambu", query: "Restaurante O Bambu, Barreirinhas, Brazil", type: "巴雷里尼亚斯人气海鲜馆", price: "人均¥110–180", priceCny: 145, note: "主街口碑最稳的传统巴西餐厅，海鲜陶锅、烤鱼与冰镇巴西国民鸡尾酒 Caipirinha 一绝", lat: -2.7495, lng: -42.8266 },
        { name: "A Canoa", query: "A Canoa, Barreirinhas, Brazil", type: "普雷吉萨斯河畔观景餐厅", price: "人均¥120–195", priceCny: 155, note: "坐落于河岸木栈道上，夕阳下吹河风吃烤虾与马拉尼昂风味鱼排极其惬意", lat: -2.7484, lng: -42.8249 },
        { name: "Cafofinho da Tia Dica", query: "Cafofinho da Tia Dica, Sao Luis, Brazil", type: "圣路易斯老城百年地道菜", price: "人均¥85–140", priceCny: 110, note: "藏在世界遗产老城窄巷内的传奇家常馆，品尝最正宗的 Arroz de Cuxá 与炸蟹肉丸", lat: -2.5295, lng: -44.3061 }
      ],
      tip: "千湖沙漠最震撼的视觉体验是搭乘 30 分钟轻型观光飞机从高空俯瞰万千翡翠泻湖（需提前预订窗位）；进入沙丘务必带防水袋保护手机相机、防晒霜与泳衣。"
    }
  },

  corinth: {
    stay: {
      districts: [
        { name: "卢特拉基海滨温泉镇 (Loutraki)", tag: "首推 · 运河与温泉海滩度假", why: "距科林斯运河仅 10 分钟车程，坐拥开阔科林斯湾鹅卵石海滩、天然温泉水疗与密集海滨餐厅，比科林斯新城美得多。" },
        { name: "古科林斯遗址村 (Ancient Corinth / Archaia Korinthos)", tag: "阿波罗神庙与城堡脚下", why: "步行 3 分钟即达阿波罗神庙遗迹与雅典卫城之外最壮观的阿克罗科林斯山顶古堡，清晨极清幽。" }
      ],
      avoid: "现代科林斯市区 (New Corinth) 为地震后重建的普通商业市镇，缺乏历史美感与海滨度假感，除非中转赶车，强烈建议住卢特拉基海滨或古科林斯遗址村。",
      priceTiers: { budget: "¥350–620/晚", mid: "¥750–1,450/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Acrocorinthos Apartments", query: "Acrocorinthos Apartments, Ancient Corinth, Greece", area: "古科林斯遗址村", priceCny: 420, priceHint: "约¥320–560", note: "紧邻阿波罗神庙的高口碑家庭公寓，阳台仰望阿克罗科林斯古堡绝壁", lat: 37.9068, lng: 22.8794 },
        { tier: "舒适/连锁", name: "Hotel King Saron", query: "Hotel King Saron, Isthmia, Corinth, Greece", area: "萨罗尼克湾科林斯运河东口", priceCny: 980, priceHint: "约¥780–1,350", note: "海滨全海景四星度假酒店，自带私家海滩与泳池，距科林斯运河仅 5 分钟车程", lat: 37.9056, lng: 23.0124 },
        { tier: "口碑精品", name: "Pegasus Rooms", query: "Pegasus Rooms, Ancient Corinth, Greece", area: "古科林斯主广场旁", priceCny: 680, priceHint: "约¥520–920", note: "步行 2 分钟即达考古博物馆与神庙，石砌庭院优雅温馨，老板极热心", lat: 37.9061, lng: 22.8789 },
        { tier: "传奇奢华", name: "Club Hotel Casino Loutraki", query: "Club Hotel Casino Loutraki, Loutraki, Greece", area: "卢特拉基海滨一线", priceCny: 1850, priceHint: "约¥1,450–2,600", note: "科林斯湾规模最大的五星级海滨温泉度假酒店，配大型热带泳池与私家海岸线", lat: 37.9631, lng: 22.9718 }
      ]
    },
    food: {
      budgetText: "烤肉卷与海滩咖啡 ¥55–100 · 海滨鲜鱼与烤羊肉正餐 ¥150–280",
      dishes: [
        { name: "科林斯黑葡萄干与内梅亚红酒料理 (Corinthian Currants & Nemea Wine)", price: "€12–18", note: "当地特产无核小黑葡萄干与邻近内梅亚名庄红酒入菜炖牛肉或烤猪肉，果香醇厚" },
        { name: "科林斯湾炭烤鲜鲷鱼与炸小鱿鱼 (Fresh Sea Bream & Calamari)", price: "€16–24", note: "卢特拉基海滨酒馆每日现捕海鱼，挤本地柠檬淋初榨橄榄油原味炭烤" },
        { name: "柴火慢烤乳猪 (Gourounopoula)", price: "€14–20", note: "伯罗奔尼撒半岛灵魂硬菜，焦脆玻璃猪皮配鲜嫩多汁的瘦肉，撒粗盐牛至手抓吃" }
      ],
      spots: [
        { name: "Marinos", query: "Marinos Restaurant, Ancient Corinth, Greece", type: "神庙旁口碑百年老馆", price: "人均¥130–200", priceCny: 165, note: "逛完古科林斯遗址的绝佳歇脚点，烤羊排、炖茄子与冰镇白葡萄酒地道实在", lat: 37.9066, lng: 22.8801 },
        { name: "To Kanoni", query: "To Kanoni, Loutraki, Greece", type: "卢特拉基海滨海鲜酒馆", price: "人均¥160–240", priceCny: 200, note: "海浪就在脚边拍打的露天海鲜名馆，烤章鱼、炸小鱼与希腊沙拉鲜美不贵", lat: 37.9739, lng: 22.9756 },
        { name: "Maistrali", query: "Maistrali, Loutraki, Greece", type: "落日海景传统希腊菜", price: "人均¥150–230", priceCny: 190, note: "卢特拉基人气极高的海滨餐厅，海鲜意面与碳烤拼盘口碑常年在线", lat: 37.9754, lng: 22.9762 },
        { name: "Diolkos", query: "Diolkos Restaurant, Corinth Canal, Greece", type: "科林斯运河口沉水桥旁", price: "人均¥140–220", priceCny: 180, note: "紧邻运河西口神奇的沉水桥，边吃海鲜边看大型货轮缓缓穿过绝壁水道", lat: 37.9499, lng: 22.9612 }
      ],
      tip: "科林斯运河最经典的打卡点是老公路桥（可俯瞰 80 米深笔直绝壁水道，夏季还可体验蹦极）以及西口的波塞冬沉水桥；游览古科林斯遗址时，务必开车登上山顶免费开放的阿克罗科林斯古堡俯瞰两片海湾。"
    }
  }
};

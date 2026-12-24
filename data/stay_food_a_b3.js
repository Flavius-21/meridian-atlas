// 旅行知识库 · Tier A+ 精选城市住宿与美食原子化数据（Batch 3 · 60城）
// 每城包含 4–5 家真实核验原子化酒店与 4–5 处真实地标食肆/市集/咖啡馆，含地理坐标与检索词

export const STAY_FOOD_A_B3 = {
  // 1. 槟城 (Penang, Malaysia)
  penang: {
    stay: {
      districts: [
        { name: "乔治市世界遗产核心 (George Town)", tag: "首推 · 步行漫游", why: "壁画街、娘惹建筑与茶室高度集中，清晨与黄昏漫步骑楼极富南洋韵味。" },
        { name: "新关仔角 (Gurney Drive)", tag: "海滨现代商圈", why: "海景酒店与大型商场林立，傍晚逛新关仔角夜市吃海鲜与炒粿条极为顺路。" },
        { name: "峇都丁宜 (Batu Ferringhi)", tag: "海滩度假", why: "槟岛北海岸绵长沙滩与度假村聚集，适合亲子海岛放空。" }
      ],
      avoid: "乔治市老城骑楼临主干道房间夜间摩托车噪音较大，浅眠者建议优先选内院房或离主路一条街的精品馆。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥420–850/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Frame Guesthouse", query: "The Frame Guesthouse, George Town, Penang, Malaysia", area: "牛干冬老街", priceCny: 160, priceHint: "约¥120–220", note: "百年南洋老屋改造的设计感青旅，床位与双人间均整洁舒适", lat: 5.4176, lng: 100.3372 },
        { tier: "舒适/连锁", name: "JEN Penang Georgetown by Shangri-La", query: "JEN Penang Georgetown by Shangri-La, George Town, Penang, Malaysia", area: "光大中心旁", priceCny: 540, priceHint: "约¥450–680", note: "香格里拉旗下现代商务酒店，步行可达遗产核心区与巴士枢纽", lat: 5.4139, lng: 100.3296 },
        { tier: "口碑精品", name: "Seven Terraces", query: "Seven Terraces, George Town, Penang, Malaysia", area: "观音亭后街", priceCny: 1350, priceHint: "约¥1,150–1,650", note: "七间19世纪中式排屋修缮而成的顶级娘惹古董精品酒店", lat: 5.4201, lng: 100.3389 },
        { tier: "口碑精品", name: "Cheong Fatt Tze The Blue Mansion", query: "Cheong Fatt Tze The Blue Mansion, George Town, Penang, Malaysia", area: "莲花河街", priceCny: 1180, priceHint: "约¥950–1,480", note: "张弼士故居“蓝屋”，联合国教科文组织亚太遗产修复大奖传奇府邸", lat: 5.4216, lng: 100.3347 },
        { tier: "传奇奢华", name: "Eastern & Oriental Hotel", query: "Eastern & Oriental Hotel, George Town, Penang, Malaysia", area: "莱特街海滨", priceCny: 1950, priceHint: "约¥1,600–2,600", note: "1885年创立的殖民传奇全套房海滨酒店，毛姆与卓别林曾下榻", lat: 5.4234, lng: 100.3359 }
      ]
    },
    food: {
      budgetText: "街头茶室小吃 ¥25–50 · 娘惹菜正餐 ¥100–200",
      dishes: [
        { name: "槟城炒粿条 (Char Kway Teow)", price: "RM10–16", note: "炭火猛炒宽河粉配鲜虾、血蚶、腊肠与鸭蛋，锅气十足" },
        { name: "亚参叻沙 (Assam Laksa)", price: "RM8–12", note: "鲭鱼熬制酸辣罗望子鱼汤配粗米粉，佐虾膏与薄荷叶" },
        { name: "槟城煎蕊 (Penang Cendol)", price: "RM5–7", note: "斑兰粉条配椰浆、马六甲椰糖与绵密刨冰，解暑神器" }
      ],
      spots: [
        { name: "Siam Road Charcoal Char Kuey Teow", query: "Siam Road Charcoal Char Kuey Teow, George Town, Penang, Malaysia", type: "炭火炒粿条神摊", price: "人均RM14–20", priceCny: 28, note: "米其林必比登常客，老爷子坚持纯炭火大火现炒，排队必吃", lat: 5.4152, lng: 100.3204 },
        { name: "Penang Road Famous Teochew Chendul", query: "Penang Road Famous Teochew Chendul, George Town, Penang, Malaysia", type: "八十年街头甜品档", price: "人均RM6–12", priceCny: 14, note: "1936年创立于景贵街口，槟城最具代表性的潮州煎蕊与红豆冰", lat: 5.4172, lng: 100.3306 },
        { name: "Tek Sen Restaurant", query: "Tek Sen Restaurant, George Town, Penang, Malaysia", type: "老字号中式煮炒", price: "人均RM45–70", priceCny: 90, note: "德成饭店，1965年开业，招牌双面脆火肉与亚参蒸鱼深受本地人追捧", lat: 5.4155, lng: 100.3347 },
        { name: "Auntie Gaik Lean's Old School Eatery", query: "Auntie Gaik Lean's Old School Eatery, George Town, Penang, Malaysia", type: "米其林一星娘惹菜", price: "人均RM90–140", priceCny: 180, note: "槟城娘惹料理标杆，小金杯、仁当牛肉与甲必丹咖喱鸡惊艳", lat: 5.4184, lng: 100.3413 },
        { name: "Chulia Street Night Hawker Stalls", query: "Chulia Street Night Hawker Stalls, George Town, Penang, Malaysia", type: "经典华人大排档", price: "人均RM15–30", priceCny: 36, note: "牛干冬夜市，云吞面、咖喱面、卤肉与沙爹一站式扫街", lat: 5.4175, lng: 100.3368 }
      ],
      tip: "在茶室（Kopitiam）坐下后按惯例需向水档点一杯饮料（如白咖啡或薏米水）；多数神级小摊周一或周二公休，出发前务必确认营业日。"
    }
  },

  // 2. 新德里 (New Delhi, India)
  delhi_agra: {
    stay: {
      districts: [
        { name: "康诺特广场 (Connaught Place)", tag: "首推 · 交通中枢", why: "英属时期白色柱廊环岛核心，地铁多线交汇，餐厅商店集中且治安较好。" },
        { name: "洛迪花园与汗市场周边 (Lodi Colony & Khan Market)", tag: "使馆绿荫区", why: "新德里最体面安静的高端住宅与精品商圈，远离旧德里拥堵喧嚣。" },
        { name: "南德里豪兹哈斯 (Hauz Khas)", tag: "文艺年轻态", why: "中世纪水库遗迹旁聚集独立咖啡馆、设计买手店与清静民宿。" }
      ],
      avoid: "新德里火车站西侧帕哈甘吉（Paharganj）虽是廉价背包客区，但巷道极其嘈杂且搭讪拉客频繁，初访者慎选。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥550–1,150/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Delhi", query: "Zostel Delhi, New Delhi, India", area: "新德里站对面", priceCny: 150, priceHint: "约¥100–220", note: "印度最靠谱的连锁品牌青旅，天台社交区与安全管理规范", lat: 28.6419, lng: 77.2166 },
        { tier: "舒适/连锁", name: "Bloomrooms at Janpath", query: "Bloomrooms at Janpath, New Delhi, India", area: "康诺特广场南", priceCny: 620, priceHint: "约¥500–780", note: "明黄色极简设计，干净度与隔音在德里中端酒店中口碑极佳", lat: 28.6227, lng: 77.2194 },
        { tier: "口碑精品", name: "Haveli Dharampura", query: "Haveli Dharampura, Old Delhi, New Delhi, India", area: "旧德里月光集市", priceCny: 1380, priceHint: "约¥1,100–1,700", note: "1887年莫卧儿庭院宅邸修复而成的文化精品馆，天台可望贾玛清真寺", lat: 28.6534, lng: 77.2329 },
        { tier: "传奇奢华", name: "The Imperial New Delhi", query: "The Imperial New Delhi, Janpath, New Delhi, India", area: "简帕斯大道", priceCny: 2850, priceHint: "约¥2,300–3,800", note: "1936年落成的殖民艺术装饰传奇酒店，馆内宛若英印历史博物馆", lat: 28.6256, lng: 77.2183 },
        { tier: "传奇奢华", name: "The Lodhi New Delhi", query: "The Lodhi New Delhi, Lodhi Road, New Delhi, India", area: "洛迪路使馆区", priceCny: 3400, priceHint: "约¥2,800–4,500", note: "安缦御用建筑师 Kerry Hill 设计的都市隐逸奢华杰作，带私密泳池阳台", lat: 28.5916, lng: 77.2377 }
      ]
    },
    food: {
      budgetText: "街头小吃/塔利套餐 ¥20–50 · 口碑餐厅 ¥120–280",
      dishes: [
        { name: "莫卧儿黄油鸡 (Butter Chicken)", price: "₹450–750", note: "德里发明的国民硬菜，炭烤坦都里鸡块浸入浓郁番茄奶油香料汁" },
        { name: "旧德里烤羊肉串与烤饼 (Seekh Kebab & Naan)", price: "₹250–450", note: "贾玛清真寺周边炭火现烤，肉香与小豆蔻风味极浓" },
        { name: "德里脆球恰特 (Chaat & Golgappa)", price: "₹80–150", note: "空心脆壳填土豆鹰嘴豆淋酸辣罗望子水，务必选干净老店" }
      ],
      spots: [
        { name: "Karim's", query: "Karim's, Jama Masjid, Old Delhi, India", type: "百年莫卧儿宫廷烤肉", price: "人均₹500–800", priceCny: 60, note: "1913年由末代莫卧儿御厨后人创办，羊腿咖喱与羊肉烤串传奇老店", lat: 28.6487, lng: 77.2335 },
        { name: "Indian Accent", query: "Indian Accent, The Lodhi, New Delhi, India", type: "亚洲五十佳现代印度菜", price: "人均₹4,500–6,500", priceCny: 460, note: "全印度最具国际声誉的精致料理殿堂，蓝纹芝士烤馕堪称一绝", lat: 28.5917, lng: 77.2379 },
        { name: "Saravana Bhavan", query: "Saravana Bhavan, Connaught Place, New Delhi, India", type: "南印度素食名店", price: "人均₹300–450", priceCny: 32, note: "康诺特广场人气王，酥脆玛莎拉多萨（Masala Dosa）与过滤咖啡必点", lat: 28.6295, lng: 77.2194 },
        { name: "Moti Mahal Delux", query: "Moti Mahal, Daryaganj, New Delhi, India", type: "黄油鸡与坦都里发源老号", price: "人均₹700–1,100", priceCny: 78, note: "1947年分治后在德里创立，缔造了风靡世界的坦都里烤鸡与黄油鸡", lat: 28.6442, lng: 77.2414 },
        { name: "Khan Chacha", query: "Khan Chacha, Khan Market, New Delhi, India", type: "汗市场传奇卷饼店", price: "人均₹400–650", priceCny: 46, note: "1972年创立，炭烤鸡肉与芝士卡蒂卷（Kathi Roll）德里无人不知", lat: 28.6001, lng: 77.2270 }
      ],
      tip: "切勿饮用自来水或路边加冰冷饮，全程认准瓶装水（Bisleri/Kinley）；品尝街头 Chaat 优先去卫生标准高的老店（如 Haldiram's 或 Nathu's）。"
    }
  },

  // 3. 圣托里尼 (Santorini, Greece)
  santorini: {
    stay: {
      districts: [
        { name: "伊莫洛维里 (Imerovigli)", tag: "首推 · 火山口阳台", why: "海拔最高、悬崖视野最开阔且远比伊亚清静，号称“爱琴海阳台”。" },
        { name: "伊亚 (Oia)", tag: "明信片日落核心", why: "蓝顶教堂与洞穴酒店最密集的标志性小镇，清晨空巷绝美但旺季最贵。" },
        { name: "费拉 (Fira)", tag: "交通与性价比枢纽", why: "全岛巴士总站所在，餐馆商店选择最全，且能兼顾火山口海景与合理预算。" }
      ],
      avoid: "带大件行李慎选伊亚或费拉悬崖最底层的洞穴房，上下百级石阶极其消耗体力；预订前确认酒店是否提供行李搬运服务。",
      priceTiers: { budget: "¥550–1,050/晚", mid: "¥1,600–3,200/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Caveland", query: "Caveland, Karterados, Santorini, Greece", area: "卡特拉多斯（近费拉）", priceCny: 480, priceHint: "约¥320–750", note: "18世纪旧酒庄改造的洞穴精品青旅，带泳池与粉色蓝白露台", lat: 36.4106, lng: 25.4426 },
        { tier: "舒适/连锁", name: "Aressana Spa Hotel and Suites", query: "Aressana Spa Hotel and Suites, Fira, Santorini, Greece", area: "费拉镇中心", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "紧邻火山口步道却闹中取静，含丰盛希腊式早餐与泳池", lat: 36.4178, lng: 25.4328 },
        { tier: "口碑精品", name: "Astra Suites", query: "Astra Suites, Imerovigli, Santorini, Greece", area: "伊莫洛维里悬崖", priceCny: 3600, priceHint: "约¥2,900–4,800", note: "无边泳池直面斯卡罗斯岩与日落，私密洞穴露台口碑常年霸榜", lat: 36.4337, lng: 25.4234 },
        { tier: "传奇奢华", name: "Katikies Santorini", query: "Katikies Santorini, Oia, Santorini, Greece", area: "伊亚悬崖核心", priceCny: 6800, priceHint: "约¥5,500–9,500", note: "圣托里尼悬崖白洞穴无边泳池美学的开山鼻祖，立鼎世成员", lat: 36.4611, lng: 25.3821 },
        { tier: "传奇奢华", name: "Grace Hotel Auberge Resorts Collection", query: "Grace Hotel, Imerovigli, Santorini, Greece", area: "伊莫洛维里悬崖", priceCny: 7200, priceHint: "约¥5,800–10,000", note: "拥有全岛最震撼的悬崖无边泳池之一，日落香槟时刻极富仪式感", lat: 36.4359, lng: 25.4220 }
      ]
    },
    food: {
      budgetText: "烤肉卷简餐 ¥70–130 · 海景餐厅正餐 ¥280–550",
      dishes: [
        { name: "圣托里尼番茄丸子 (Tomatokeftedes)", price: "€9–13", note: "火山灰土壤孕育的甜樱桃番茄配洋葱薄荷炸至外酥里嫩" },
        { name: "圣托里尼黄豌豆泥 (Fava)", price: "€8–12", note: "本地特有豆类慢炖成丝滑金黄泥，淋特级初榨橄榄油与焦糖洋葱" },
        { name: "炭烤章鱼配阿斯提可干白 (Grilled Octopus & Assyrtiko)", price: "€22–32", note: "火山岛风土矿物感白葡萄酒配炭烤海鲜，绝配爱琴海日落" }
      ],
      spots: [
        { name: "Lucky's Souvlakis", query: "Lucky's Souvlakis, Fira, Santorini, Greece", type: "费拉人气烤肉卷", price: "人均€6–12", priceCny: 72, note: "费拉镇中心常年排队的平价神店，现削猪肉或鸡肉 Gyros 份量扎实", lat: 36.4170, lng: 25.4322 },
        { name: "Metaxi Mas", query: "Metaxi Mas, Exo Gonia, Santorini, Greece", type: "本地人私藏第一小馆", price: "人均€30–45", priceCny: 295, note: "藏在非海景山村的克里特与圣岛融合菜殿堂，务必提前一周订位", lat: 36.3894, lng: 25.4590 },
        { name: "Ammoudi Fish Tavern", query: "Ammoudi Fish Tavern, Ammoudi Bay, Oia, Santorini, Greece", type: "伊亚悬崖下海鲜酒馆", price: "人均€45–70", priceCny: 450, note: "阿穆迪湾红岩碧水边，现捞龙虾意面与炭烤章鱼佐落日绝景", lat: 36.4601, lng: 25.3712 },
        { name: "Selene", query: "Selene, Fira, Santorini, Greece", type: "希腊精致料理传奇", price: "人均€95–140", priceCny: 920, note: "圣托里尼高端餐饮先驱，位于修道院古庭院，深度诠释基克拉泽斯风土", lat: 36.4198, lng: 25.4317 },
        { name: "Lolita's Gelato", query: "Lolita's Gelato, Oia, Santorini, Greece", type: "伊亚口碑手工冰淇淋", price: "人均€5–8", priceCny: 50, note: "开心果、无花果与圣岛酸奶口味天然浓郁，看日落前人手一支", lat: 36.4619, lng: 25.3792 }
      ],
      tip: "火山口一线景观餐厅的日落位需提前 2–4 周预约且常设最低消费；若想吃性价比最高的正宗希腊菜，建议去 Pyrgos 或 Exo Gonia 等内陆古村。"
    }
  },

  // 4. 尼斯（蔚蓝海岸） (Nice, France)
  nice: {
    stay: {
      districts: [
        { name: "尼斯老城与马塞纳广场 (Vieux Nice & Place Masséna)", tag: "首推 · 烟火步行圈", why: "意式暖色调巷道、萨莱亚花市与海滩近在咫尺，电车直达机场。" },
        { name: "英国人漫步大道与音乐家区 (Promenade des Anglais / Carré d'Or)", tag: "优雅海景核心", why: "法式奥斯曼建筑整洁安全，下楼即蔚蓝天使湾与精品百货。" },
        { name: "港口区 (Port Lympia)", tag: "文艺松弛感", why: "本地人最爱的古董店与海鲜酒馆聚集地，比老城清静且去摩纳哥顺路。" }
      ],
      avoid: "尼斯火车站（Nice-Ville）北侧及东侧偏外围街区夜间略显杂乱，如为方便乘火车建议选南侧音乐家区（Quartier des Musiciens）。",
      priceTiers: { budget: "¥480–850/晚", mid: "¥1,250–2,200/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Villa Saint Exupéry Beach Hostel", query: "Villa Saint Exupery Beach Hostel, Nice, France", area: "马塞纳广场旁", priceCny: 340, priceHint: "约¥240–520", note: "位置绝佳的口碑老牌青旅，步行三分钟即达海滩与老城", lat: 43.6975, lng: 7.2698 },
        { tier: "舒适/连锁", name: "Mercure Nice Promenade des Anglais", query: "Mercure Nice Promenade des Anglais, Nice, France", area: "英国人漫步大道", priceCny: 1380, priceHint: "约¥1,050–1,850", note: "正对天使湾海滨的经典中高端连锁，海景阳台性价比突出", lat: 43.6952, lng: 7.2673 },
        { tier: "口碑精品", name: "Hotel La Pérouse", query: "Hotel La Perouse, Nice, France", area: "城堡山脚海滨", priceCny: 2450, priceHint: "约¥1,900–3,200", note: "依城堡山峭壁而建的传奇精品馆，柠檬树庭院泳池俯瞰天使湾", lat: 43.6946, lng: 7.2788 },
        { tier: "传奇奢华", name: "Hôtel Le Negresco", query: "Hotel Le Negresco, Nice, France", area: "英国人漫步大道", priceCny: 4800, priceHint: "约¥3,800–6,800", note: "1913年落成的粉色穹顶国宝级宫殿酒店，馆藏逾六千件艺术珍品", lat: 43.6946, lng: 7.2581 },
        { tier: "传奇奢华", name: "Anantara Plaza Nice Hotel", query: "Anantara Plaza Nice Hotel, Nice, France", area: "阿尔贝一世花园旁", priceCny: 3650, priceHint: "约¥2,900–4,900", note: "19世纪美好年代地标焕新，屋顶露台酒吧 360 度坐拥天使湾与老城", lat: 43.6967, lng: 7.2683 }
      ]
    },
    food: {
      budgetText: "市集小吃 Socca ¥55–100 · 小酒馆正餐 ¥220–420",
      dishes: [
        { name: "鹰嘴豆煎饼 (Socca)", price: "€3.5–5", note: "尼斯老城灵魂街头小吃，木炭烤炉烤出焦脆边角，撒大量黑胡椒趁热吃" },
        { name: "尼斯沙拉 (Salade Niçoise)", price: "€15–20", note: "正宗做法必用生脆时蔬、尼斯黑橄榄、凤尾鱼、金枪鱼与水煮蛋，不放熟土豆" },
        { name: "普罗旺斯洋葱凤尾鱼派 (Pissaladière)", price: "€4–7", note: "慢炒焦糖洋葱铺满厚烤面饼，点缀黑橄榄与凤尾鱼，咸甜鲜香" }
      ],
      spots: [
        { name: "Chez Pipo", query: "Chez Pipo, Port Lympia, Nice, France", type: "百年 Socca 专门店", price: "人均€12–18", priceCny: 118, note: "1923年开业于港口区，柴火大铜盘现烤的鹰嘴豆煎饼公认全城第一", lat: 43.6989, lng: 7.2839 },
        { name: "Marché aux Fleurs Cours Saleya", query: "Cours Saleya Market, Nice, France", type: "老城萨莱亚露天市集", price: "人均€10–20", priceCny: 115, note: "周二至周日摆满鲜花、普罗旺斯蔬果、奶酪与 Chez Thérésa 现烤 Socca", lat: 43.6956, lng: 7.2756 },
        { name: "Chez Acchiardo", query: "Chez Acchiardo, Vieux Nice, Nice, France", type: "四代传承尼斯家常老馆", price: "人均€28–42", priceCny: 275, note: "1927年创立的家族小馆，普罗旺斯炖牛肉与酿蔬菜地道且价格良心", lat: 43.6974, lng: 7.2775 },
        { name: "Fenocchio", query: "Fenocchio, Place Rossetti, Nice, France", type: "老城百年手工冰淇淋", price: "人均€4–7", priceCny: 42, note: "罗塞蒂广场地标，提供近百种口味，薰衣草、迷迭香与仙人掌果风味独特", lat: 43.6970, lng: 7.2761 },
        { name: "Le Bistrot d'Antoine", query: "Le Bistrot d'Antoine, Nice, France", type: "米其林必比登法式小馆", price: "人均€38–55", priceCny: 365, note: "老城最难订的传统南法小酒馆，时令海鲜与小牛排出品极稳", lat: 43.6972, lng: 7.2747 }
      ],
      tip: "尼斯海滩为鹅卵石而非细沙，戏水建议穿涉水鞋；萨莱亚市集每周一会变身为大型古董跳蚤市场，吃农产小吃请挑周二至周日上午前往。"
    }
  },

  // 5. 波尔图 (Porto, Portugal)
  porto: {
    stay: {
      districts: [
        { name: "下城与自由广场 (Baixa & Aliados)", tag: "首推 · 交通中枢", why: "圣本笃火车站、莱罗书店与牧师塔近在步行圈，往返机场地铁直达。" },
        { name: "里贝拉河岸 (Ribeira)", tag: "世遗夜景核心", why: "正对路易一世大铁桥与杜罗河彩色老屋，夜景绝美但坡陡石阶多。" },
        { name: "塞多菲塔艺术区 (Cedofeita)", tag: "文艺清静", why: "独立咖啡、画廊与设计精品馆云集，地势相对平缓且远离大巴团。" }
      ],
      avoid: "波尔图老城上下坡极陡，切勿拖大箱子徒步从里贝拉河岸爬回上城，善用 Uber/Bolt 或路易一世桥上层地铁。",
      priceTiers: { budget: "¥320–580/晚", mid: "¥850–1,550/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Passenger Hostel", query: "The Passenger Hostel, Sao Bento Station, Porto, Portugal", area: "圣本笃火车站内", priceCny: 260, priceHint: "约¥190–420", note: "直接建在瓷砖壁画闻名的圣本笃百年火车站楼上，设计极具巧思", lat: 41.1456, lng: -8.6107 },
        { tier: "舒适/连锁", name: "Mercure Porto Centro Santa Catarina", query: "Mercure Porto Centro Santa Catarina, Porto, Portugal", area: "巴塔利亚广场", priceCny: 980, priceHint: "约¥780–1,350", note: "步出大门即商业街与复古电车站，设施稳健且视野开阔", lat: 41.1457, lng: -8.6066 },
        { tier: "口碑精品", name: "Torel Avantgarde", query: "Torel Avantgarde, Porto, Portugal", area: "杜罗河畔高地", priceCny: 1950, priceHint: "约¥1,500–2,600", note: "向全球艺术家致敬的五星设计精品馆，无边泳池俯瞰杜罗河谷", lat: 41.1452, lng: -8.6223 },
        { tier: "传奇奢华", name: "The Yeatman", query: "The Yeatman, Vila Nova de Gaia, Porto, Portugal", area: "加亚新城酒窖山坡", priceCny: 3600, priceHint: "约¥2,800–5,000", note: "全球顶级葡萄酒主题奢华酒店，酒瓶形泳池直望波尔图老城全景", lat: 41.1338, lng: -8.6132 },
        { tier: "传奇奢华", name: "Maison Albar Le Monumental Palace", query: "Maison Albar Le Monumental Palace, Porto, Portugal", area: "盟军大道", priceCny: 3100, priceHint: "约¥2,500–4,200", note: "1923年新古典主义宏伟建筑改建，坐拥米其林一星餐厅与恒温泳池", lat: 41.1489, lng: -8.6114 }
      ]
    },
    food: {
      budgetText: "蛋挞咖啡/简餐 ¥55–95 · 葡式小馆正餐 ¥180–320",
      dishes: [
        { name: "波尔图湿三明治 (Francesinha)", price: "€12–16", note: "烤吐司夹牛排火腿香肠，覆融化芝士与秘制啤酒番茄辣酱，热量炸弹" },
        { name: "炭烤鳕鱼与章鱼 (Bacalhau & Polvo à Lagareiro)", price: "€18–26", note: "厚切鳕鱼或整条章鱼浸初榨橄榄油蒜香烘烤，外脆内嫩" },
        { name: "波尔图猪扒包 (Bifana)", price: "€3.5–5", note: "慢炖微辣汁薄切猪肉夹脆皮小圆包，配冰镇 Super Bock 啤酒绝佳" }
      ],
      spots: [
        { name: "Café Santiago", query: "Cafe Santiago, Porto, Portugal", type: "湿三明治殿堂老店", price: "人均€15–22", priceCny: 145, note: "1959年开业，波尔图公认最正宗的 Francesinha 酱汁秘方", lat: 41.1464, lng: -8.6048 },
        { name: "Mercado do Bolhão", query: "Mercado do Bolhao, Porto, Portugal", type: "百年铁艺农贸食集", price: "人均€10–20", priceCny: 118, note: "2022年修缮重开的波尔图心脏，现开生蚝、伊比利亚火腿与波特酒边逛边喝", lat: 41.1492, lng: -8.6068 },
        { name: "Conga Casa das Bifanas", query: "Conga Casa das Bifanas, Porto, Portugal", type: "平民猪扒包神店", price: "人均€6–10", priceCny: 62, note: "1976年创立，红辣卤汁现捞猪扒包香气四溢，本地工薪族天天排队", lat: 41.1476, lng: -8.6085 },
        { name: "Majestic Café", query: "Majestic Cafe, Rua Santa Catarina, Porto, Portugal", type: "世界最美新艺术咖啡馆", price: "人均€12–20", priceCny: 125, note: "1921年开业，雕花镜墙与皮椅极具黄金年代奢华感，点法式吐司配咖啡", lat: 41.1472, lng: -8.6066 },
        { name: "Taberna dos Mercadores", query: "Taberna dos Mercadores, Ribeira, Porto, Portugal", type: "里贝拉预约制海鲜小馆", price: "人均€35–50", priceCny: 335, note: "仅十余张桌子的传奇小馆，盐壳火焰烤海鲈鱼与海鲜饭惊艳全场", lat: 41.1414, lng: -8.6134 }
      ],
      tip: "餐桌开胃菜（Couvert：面包、橄榄、奶酪）不是免费赠送的，若不想付每项 €2–5 可礼貌婉拒；喝波特酒过桥去加亚新城 Taylor's 或 Graham's 酒窖品鉴最地道。"
    }
  },

  // 6. 德累斯顿 (Dresden, Germany)
  dresden: {
    stay: {
      districts: [
        { name: "老城核心 (Altstadt / Neumarkt)", tag: "首推 · 巴洛克步行圈", why: "圣母教堂、茨温格宫与森帕歌剧院举步即达，夜晚易北河岸光影迷人。" },
        { name: "新城艺术街区 (Äußere Neustadt)", tag: "潮流夜生活", why: "易北河北岸未受战火重创的19世纪街区，涂鸦庭院、精酿酒吧与独立小馆密布。" }
      ],
      avoid: "老城南部主火车站（Hauptbahnhof）外围偏工业与商业单调，不如往北走 10 分钟住新市场（Neumarkt）或跨河住新城。",
      priceTiers: { budget: "¥340–600/晚", mid: "¥780–1,350/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Lollis Homestay Dresden", query: "Lollis Homestay, Neustadt, Dresden, Germany", area: "新城艺术区", priceCny: 260, priceHint: "约¥190–380", note: "充满涂鸦与手作复古风的传奇背包客青旅，氛围极其友善", lat: 51.0672, lng: 13.7524 },
        { tier: "舒适/连锁", name: "Motel One Dresden am Zwinger", query: "Motel One Dresden am Zwinger, Dresden, Germany", area: "茨温格宫旁", priceCny: 720, priceHint: "约¥580–950", note: "德国设计平价连锁典范，步行两分钟即达茨温格宫与邮局广场", lat: 51.0518, lng: 13.7330 },
        { tier: "口碑精品", name: "Townhouse Dresden", query: "Townhouse Dresden, Neumarkt, Dresden, Germany", area: "圣母教堂广场", priceCny: 1320, priceHint: "约¥1,050–1,700", note: "推窗直面圣母教堂巴洛克穹顶的高雅现代精品酒店", lat: 51.0516, lng: 13.7405 },
        { tier: "传奇奢华", name: "Hotel Taschenbergpalais Kempinski Dresden", query: "Hotel Taschenbergpalais Kempinski, Dresden, Germany", area: "老城王宫对面", priceCny: 2450, priceHint: "约¥1,950–3,400", note: "18世纪萨克森选帝侯奥古斯特二世为其挚爱建造的巴洛克宫殿酒店", lat: 51.0522, lng: 13.7358 },
        { tier: "传奇奢华", name: "Gewandhaus Dresden Autograph Collection", query: "Gewandhaus Dresden, Dresden, Germany", area: "老城东侧广场", priceCny: 1780, priceHint: "约¥1,400–2,350", note: "1768年古老布匹行会历史建筑改建，兼具厚重底蕴与现代舒适", lat: 51.0493, lng: 13.7429 }
      ]
    },
    food: {
      budgetText: "烤肠咖啡简餐 ¥65–110 · 萨克森酒馆正餐 ¥180–320",
      dishes: [
        { name: "萨克森酸焖牛肉 (Sächsischer Sauerbraten)", price: "€19–25", note: "红酒醋与香料腌制数日后慢炖，配马铃薯团子与紫甘蓝" },
        { name: "德累斯顿三层芝士蛋糕 (Dresdner Eierschecke)", price: "€4.5–6.5", note: "酥底、夸克奶酪中层与香草蛋奶顶层，全德独此一家的经典甜点" },
        { name: "圣诞果脯面包 (Dresdner Christstollen)", price: "€8–18", note: "15世纪起载入史册的黄油朗姆酒果干面包，冬季圣诞市场必买" }
      ],
      spots: [
        { name: "Pulverturm an der Frauenkirche", query: "Pulverturm an der Frauenkirche, Dresden, Germany", type: "中世纪拱顶地窖酒馆", price: "人均€25–38", priceCny: 245, note: "16世纪历史火药塔地下酒馆，主打正宗萨克森炖牛肉、烤猪肘与黑啤", lat: 51.0525, lng: 13.7424 },
        { name: "Café Kreutzkamm", query: "Cafe Kreutzkamm, Altmarkt, Dresden, Germany", type: "两百年宫廷烘焙老号", price: "人均€10–18", priceCny: 108, note: "1825年创立，德累斯顿正宗果脯面包与三层芝士蛋糕的权威标杆", lat: 51.0500, lng: 13.7386 },
        { name: "Pfunds Molkerei", query: "Pfunds Molkerei, Bautzner Strasse, Dresden, Germany", type: "世界最美手绘瓷砖乳品店", price: "人均€8–15", priceCny: 90, note: "1892年满墙维勒博赫手绘釉面瓷砖，必试一杯鲜酪乳与手工奶酪", lat: 51.0638, lng: 13.7586 },
        { name: "Watzke Brauereiausschank am Goldenen Reiter", query: "Watzke am Goldenen Reiter, Dresden, Germany", type: "百年自酿啤酒馆", price: "人均€20–32", priceCny: 205, note: "1898年德累斯顿本土精酿，金色骑士像旁大口喝未过滤生啤配猪肘", lat: 51.0579, lng: 13.7418 },
        { name: "Kastenmeiers", query: "Kastenmeiers, Taschenbergpalais, Dresden, Germany", type: "易北河畔高端海鲜与德餐", price: "人均€55–85", priceCny: 540, note: "德累斯顿公认的精致餐桌标杆，藏于老城宫殿内，服务与酒单俱佳", lat: 51.0524, lng: 13.7362 }
      ],
      tip: "许多传统德式面包房与地窖小馆仅收现金或 EC 卡，随身常备 €30–50 现金；冬季 11 月底至圣诞节的 Striezelmarkt 是德国最古老的圣诞集市。"
    }
  },

  // 7. 采尔马特（马特洪峰） (Zermatt, Switzerland)
  zermatt: {
    stay: {
      districts: [
        { name: "班霍夫大街与火车站周边 (Bahnhofstrasse)", tag: "首推 · 零拖箱便利", why: "无燃油车小镇的交通枢纽，出门即戈尔内格拉特登山火车与超市餐馆。" },
        { name: "维克尔马腾与南侧山坡 (Winkelmatten & Steinmatte)", tag: "马特洪峰直面景", why: "避开主街喧闹，木屋阳台无遮挡正对马特洪峰日照金山，紧邻冰川天堂缆车站。" }
      ],
      avoid: "采尔马特全面禁行燃油私家车，自驾必须停在山下 Täsch 换乘 12 分钟接驳火车；山腰无电梯木屋旺季拖滑雪装备上下坡吃力，选带电瓶车免费接站的酒店最省心。",
      priceTiers: { budget: "¥850–1,450/晚", mid: "¥2,100–3,800/晚", luxury: "¥6,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zermatt Youth Hostel", query: "Zermatt Youth Hostel, Zermatt, Switzerland", area: "小镇南侧山坡", priceCny: 680, priceHint: "约¥480–950", note: "瑞士性价比天花板青旅，餐厅大玻璃窗直接框住马特洪峰", lat: 46.0176, lng: 7.7495 },
        { tier: "舒适/连锁", name: "Hotel Butterfly BW Signature Collection", query: "Hotel Butterfly, Zermatt, Switzerland", area: "火车站步行3分钟", priceCny: 2250, priceHint: "约¥1,750–2,900", note: "位置极佳的温馨阿尔卑斯木质四星酒店，含丰盛早餐与桑拿区", lat: 46.0232, lng: 7.7478 },
        { tier: "口碑精品", name: "CERVO Mountain Resort", query: "CERVO Mountain Resort, Zermatt, Switzerland", area: "苏内加缆车站上方", priceCny: 4200, priceHint: "约¥3,400–5,800", note: "瑞士最潮阿尔卑斯设计度假村，户外热泉池与滑雪后露台派对闻名", lat: 46.0239, lng: 7.7524 },
        { tier: "传奇奢华", name: "Mont Cervin Palace", query: "Mont Cervin Palace, Zermatt, Switzerland", area: "班霍夫大街核心", priceCny: 6800, priceHint: "约¥5,500–9,500", note: "1851年创立的采尔马特红色屋顶传奇地标，红马车接站极具仪式感", lat: 46.0221, lng: 7.7474 },
        { tier: "传奇奢华", name: "The Omnia", query: "The Omnia, Zermatt, Switzerland", area: "镇中心高耸岩崖", priceCny: 6400, priceHint: "约¥5,200–8,800", note: "乘岩体隧道电梯直达峭壁之巅的现代山居艺术殿堂，俯瞰全镇与雪峰", lat: 46.0213, lng: 7.7458 }
      ]
    },
    food: {
      budgetText: "超市熟食/简餐 ¥140–220 · 瑞士芝士火锅正餐 ¥420–750",
      dishes: [
        { name: "瓦莱州拉可雷特烤芝士 (Raclette)", price: "CHF 28–38", note: "半圆瓦莱高山奶酪火烤刮下淋在带皮小土豆、酸黄瓜与腌洋葱上" },
        { name: "瑞士芝士火锅 (Cheese Fondue)", price: "CHF 32–42", note: "格吕耶尔与瓦舍兰芝士融白葡萄酒与樱桃烈酒，法棍蘸食暖身绝佳" },
        { name: "瓦莱风干牛肉配黑麦面包 (Walliser Teller)", price: "CHF 26–36", note: "阿尔卑斯冷风自然风干牛肉片配高山奶酪，徒步后补充盐分必点" }
      ],
      spots: [
        { name: "Chez Vrony", query: "Chez Vrony, Findeln, Zermatt, Switzerland", type: "雪山木屋传奇餐厅", price: "人均CHF 55–85", priceCny: 575, note: "海拔2100米百年家族高山牧场餐厅，坐拥马特洪峰绝景吃高山牛肉汉堡", lat: 46.0170, lng: 7.7759 },
        { name: "Whymper-Stube", query: "Whymper-Stube, Zermatt, Switzerland", type: "最经典芝士火锅木屋", price: "人均CHF 45–65", priceCny: 450, note: "以首登马特洪峰探险家命名的镇中心老木屋，传统芝士火锅与烤芝士必吃", lat: 46.0217, lng: 7.7476 },
        { name: "Restaurant Schäferstube", query: "Restaurant Schaferstube, Zermatt, Switzerland", type: "瓦莱烤黑鼻羊专门馆", price: "人均CHF 65–95", priceCny: 650, note: "木炭壁炉慢烤采尔马特特有黑鼻羊排与传统奶酪火锅，冬季须提早订座", lat: 46.0196, lng: 7.7463 },
        { name: "Fuchs Bakery", query: "Fuchs Bakery, Bahnhofstrasse, Zermatt, Switzerland", type: "本土人气面包咖啡房", price: "人均CHF 12–22", priceCny: 140, note: "徒步滑雪前补给宝地，必买马特洪峰造型巧克力、杏仁派与现做三明治", lat: 46.0235, lng: 7.7484 },
        { name: "Findlerhof", query: "Findlerhof, Findeln, Zermatt, Switzerland", type: "海拔两千米阳光露台馆", price: "人均CHF 55–80", priceCny: 550, note: "芬德恩山坡上与 Chez Vrony 齐名的瑞士名店，手工土豆饼（Rösti）惊艳", lat: 46.0168, lng: 7.7745 }
      ],
      tip: "采尔马特餐厅极其抢手，雪季与夏季旺季晚餐务必提前 1–2 周预约；预算有限可在火车站对面的 Coop 或 Migros 大超市买烤鸡与三明治。"
    }
  },

  // 8. 埃里温 (Yerevan, Armenia)
  yerevan: {
    stay: {
      districts: [
        { name: "市中心肯特龙与共和国广场 (Kentron & Republic Square)", tag: "首推 · 粉色之城核心", why: "粉红火山凝灰岩建筑群环绕，步行串起歌剧院、阶梯广场与餐酒街。" },
        { name: "阶梯广场与萨良红酒街 (Cascade & Saryan Street)", tag: "文艺慢生活", why: "雕塑公园脚下咖啡馆与亚美尼亚精品红酒吧密布，远眺亚拉拉特雪山视角佳。" }
      ],
      avoid: "避开远离中心地铁沿线的外围苏联筒子楼社区，往返打车虽便宜但夜间灯光与步行体验远不及肯特龙核心区。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥480–950/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Envoy Hostel Yerevan", query: "Envoy Hostel, Yerevan, Armenia", area: "市中心歌剧院旁", priceCny: 140, priceHint: "约¥100–210", note: "高加索口碑极高的背包客大本营，提供一日游拼团与高颜值庭院", lat: 40.1816, lng: 44.5067 },
        { tier: "舒适/连锁", name: "ibis Yerevan Center", query: "ibis Yerevan Center, Northern Avenue, Yerevan, Armenia", area: "北方步行大道", priceCny: 560, priceHint: "约¥450–720", note: "正处歌剧院与共和国广场正中间，现代干净且出行极度省心", lat: 40.1812, lng: 44.5145 },
        { tier: "口碑精品", name: "Tufenkian Historic Yerevan Hotel", query: "Tufenkian Historic Yerevan Hotel, Yerevan, Armenia", area: "维尔尼萨日市集旁", priceCny: 980, priceHint: "约¥800–1,250", note: "融合亚美尼亚玄武岩、凝灰岩雕刻与手工地毯的本土美学精品馆", lat: 40.1753, lng: 44.5179 },
        { tier: "传奇奢华", name: "The Alexander A Luxury Collection Hotel Yerevan", query: "The Alexander A Luxury Collection Hotel, Yerevan, Armenia", area: "阿博维扬老街", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "保留19世纪立面的埃里温顶级奢华地标，顶层意餐厅与泳池格调极高", lat: 40.1806, lng: 44.5162 },
        { tier: "传奇奢华", name: "Armenia Marriott Hotel Yerevan", query: "Armenia Marriott Hotel Yerevan, Republic Square, Yerevan, Armenia", area: "共和国广场正中心", priceCny: 1680, priceHint: "约¥1,350–2,200", note: "1958年落成的标志性粉石弧形历史建筑，推窗即音乐喷泉广场", lat: 40.1782, lng: 44.5122 }
      ]
    },
    food: {
      budgetText: "烤饼小吃 ¥25–50 · 传统高加索餐馆 ¥100–200",
      dishes: [
        { name: "亚美尼亚果木炭烤肉 (Khorovats)", price: "AMD 3,500–5,500", note: "带骨猪颈肉或羊排大块炭烤，配石榴籽、洋葱香草与拉瓦什薄饼" },
        { name: "葡萄叶肉卷 (Tolma)", price: "AMD 2,800–4,200", note: "嫩葡萄叶或卷心菜包裹香料碎肉与米粒慢炖，蘸蒜香酸奶酱" },
        { name: "拉瓦什薄饼与草本烤饼 (Lavash & Jingyalov Hats)", price: "AMD 1,200–2,000", note: "列入非遗的土窑拉瓦什薄饼，以及包入十余种山野香草的煎饼" }
      ],
      spots: [
        { name: "Lavash Restaurant", query: "Lavash Restaurant, Tumanyan Street, Yerevan, Armenia", type: "非遗土窑现代亚美尼亚菜", price: "人均AMD 8,000–12,000", priceCny: 185, note: "可现场观看妇人用传统土窑烘烤拉瓦什薄饼，炖羊肩与酸奶汤极佳", lat: 40.1829, lng: 44.5152 },
        { name: "Tavern Yerevan", query: "Tavern Yerevan, Amiryan Street, Yerevan, Armenia", type: "地标民俗炭烤酒馆", price: "人均AMD 7,000–11,000", priceCny: 165, note: "埃里温最受欢迎的传统酒馆，炭烤肉、葡萄叶卷与现场嘟嘟克笛演奏", lat: 40.1788, lng: 44.5097 },
        { name: "Sherep Restaurant", query: "Sherep Restaurant, Amiryan Street, Yerevan, Armenia", type: "开放式厨房口碑大馆", price: "人均AMD 8,500–13,000", priceCny: 195, note: "共和国广场旁超人气食府，融合亚美尼亚与格鲁吉亚硬菜，氛围极佳", lat: 40.1786, lng: 44.5105 },
        { name: "In Vino", query: "In Vino, Saryan Street, Yerevan, Armenia", type: "亚美尼亚第一红酒吧", price: "人均AMD 6,000–10,000", priceCny: 145, note: "开启萨良街红酒文化的传奇小馆，600余款本土阿雷尼葡萄酒配奶酪盘", lat: 40.1835, lng: 44.5078 },
        { name: "GUM Market", query: "GUM Market, Movses Khorenatsi Street, Yerevan, Armenia", type: "传统干果香料市集", price: "人均AMD 2,000–5,000", priceCny: 62, note: "满眼核桃杏干、石榴糖浆与拉瓦什薄饼，摊主热情大方随便试吃", lat: 40.1707, lng: 44.5169 }
      ],
      tip: "亚美尼亚是世界上最古老的酿酒地之一，千万别错过本土红葡萄品种 Areni Noir 与 Ararat 干邑白兰地；市区打车用 Yandex Go 透明又便宜。"
    }
  },

  // 9. 金泽 (Kanazawa, Japan)
  kanazawa: {
    stay: {
      districts: [
        { name: "香林坊与片町 (Korinbo & Katamachi)", tag: "首推 · 景点美食中枢", why: "步行即达兼六园、21世纪美术馆与长町武家屋敷，夜间居酒屋选择最多。" },
        { name: "金泽站东口鼓门周边 (Kanazawa Station)", tag: "交通极致省心", why: "北陆新干线与去白川乡巴士起点，大型商业体与高性价比商务酒店林立。" },
        { name: "近江町市场与尾山神社周边", tag: "晨逛海鲜便捷", why: "夹在火车站与兼六园之间，早上步行吃海鲜丼绝不绕路。" }
      ],
      avoid: "金泽无地铁，景点靠周游巴士与步行衔接；若拖大行李不建议住东茶屋街深处石板巷，步行至车站较远。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥720–1,400/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Kumu Kanazawa by The Share Hotels", query: "Kumu Kanazawa by The Share Hotels, Kanazawa, Japan", area: "近江町市场南", priceCny: 360, priceHint: "约¥240–550", note: "极简禅意茶室风设计青旅与精品房，一楼抹茶咖啡空间极具金泽美学", lat: 36.5701, lng: 136.6552 },
        { tier: "舒适/连锁", name: "Dormy Inn Kanazawa", query: "Dormy Inn Kanazawa, Kanazawa, Japan", area: "金泽站东口步行2分钟", priceCny: 680, priceHint: "约¥520–880", note: "自带天然温泉大浴场、免费冰棒与宵夜拉面的日本国民口碑神店", lat: 36.5784, lng: 136.6498 },
        { tier: "口碑精品", name: "Hyatt Centric Kanazawa", query: "Hyatt Centric Kanazawa, Kanazawa, Japan", area: "金泽站西口", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "满屋九谷烧与金泽工艺元素的现代高阶设计酒店，客房宽敞舒适", lat: 36.5787, lng: 136.6458 },
        { tier: "口碑精品", name: "Uan Kanazawa", query: "Uan Kanazawa, Kanazawa, Japan", area: "尾山神社与近江町旁", priceCny: 980, priceHint: "约¥780–1,350", note: "以“金泽雨意”为灵感的精品和风酒店，晚间免费供应荞麦面与加贺棒茶", lat: 36.5697, lng: 136.6565 },
        { tier: "传奇奢华", name: "Asadaya Ryokan", query: "Asadaya Ryokan, Kanazawa, Japan", area: "近江町市场旁", priceCny: 6200, priceHint: "约¥5,000–8,500", note: "1867年创立的罗莱夏朵顶级料亭旅馆，仅数间客房配极致加贺怀石", lat: 36.5718, lng: 136.6562 }
      ]
    },
    food: {
      budgetText: "市场海鲜丼/咖喱 ¥60–120 · 回转寿司/加贺料理 ¥180–400",
      dishes: [
        { name: "黑喉鱼与北陆海鲜丼 (Nodoguro & Kaisendon)", price: "¥2,200–4,200", note: "被誉为“白身鱼之王”的炙烤黑喉鱼配甜虾、加能蟹，油脂丰盈入口即化" },
        { name: "金泽关东煮 (Kanazawa Oden)", price: "¥1,500–2,800", note: "高汤清甜，必吃金泽特有的车麸、赤卷鱼板与冬季限定香箱蟹面" },
        { name: "金箔冰淇淋与加贺棒茶甜点", price: "¥900–1,300", note: "整张金泽食用金箔覆盖浓郁牛奶霜淇淋，华丽打卡与味觉兼得" }
      ],
      spots: [
        { name: "Omicho Market", query: "Omicho Market, Kanazawa, Japan", type: "三百年“金泽厨房”海鲜市场", price: "人均¥2,000–3,800", priceCny: 138, note: "1721年延续至今的室内海鲜大市场，海鲜丼名店与现剥岩牡蛎摊位云集", lat: 36.5715, lng: 136.6567 },
        { name: "Mori Mori Sushi Omicho", query: "Mori Mori Sushi Omicho, Kanazawa, Japan", type: "北陆天花板回转寿司", price: "人均¥3,000–5,000", priceCny: 190, note: "金泽三大回转寿司之首，黑喉鱼、白虾与寒鰤鲜度吊打大城市高价寿司店", lat: 36.5717, lng: 136.6569 },
        { name: "Kuroyuri", query: "Kuroyuri, Kanazawa Station, Kanazawa, Japan", type: "七十年金泽关东煮老铺", price: "人均¥2,200–3,500", priceCny: 135, note: "1953年创业，坐落金泽站百番街，牛筋、车麸关东煮配石川地酒绝佳", lat: 36.5782, lng: 136.6479 },
        { name: "Hakuichi Higashiyama", query: "Hakuichi Higashiyama, Higashi Chaya District, Kanazawa, Japan", type: "金箔冰淇淋始祖老店", price: "人均¥950–1,400", priceCny: 55, note: "东茶屋街必打卡金箔工艺老字号，现场覆上整片24K食用金箔", lat: 36.5724, lng: 136.6663 },
        { name: "Curio Espresso and Vintage Design", query: "Curio Espresso and Vintage Design, Kanazawa, Japan", type: "人气精品手冲咖啡馆", price: "人均¥700–1,400", priceCny: 50, note: "西雅图烘焙师与金泽妻子主理，全城好评最高的精品拿铁与早餐华夫饼", lat: 36.5709, lng: 136.6524 }
      ],
      tip: "近江町市场里的热门寿司与海鲜丼店（如 Mori Mori、いきいき亭）常在上午 10 点前即排长队，建议一开门即取号；冬季（11–3月）是加能蟹与寒鰤最肥美季节。"
    }
  },

  // 10. 那霸（冲绳群岛） (Okinawa, Japan)
  okinawa: {
    stay: {
      districts: [
        { name: "国际通与县厅前 (Kokusai-dori & Kencho-mae)", tag: "首推 · 单轨步行核", why: "那霸最繁华商业美食轴线，单轨电车直达机场，去泊港坐船跳岛方便。" },
        { name: "牧志与壶屋陶器街 (Makishi & Tsuboya)", tag: "市井烟火气", why: "紧邻第一牧志公设市场与传统窑烧巷弄，本地居酒屋和咖啡小店扎堆。" },
        { name: "恩纳村西海岸 (Onna Village)", tag: "海岛度假延伸", why: "距那霸约一小时车程，翡翠珊瑚海与奢华海景度假村集中，适合后半程躺平。" }
      ],
      avoid: "若无自驾计划，住那霸一定要紧贴单轨电车（Yui Rail）沿线（县厅前、美荣桥、牧志站），远离单轨区域靠公交衔接较耗时。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥680–1,350/晚", luxury: "¥2,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "ESTINATE HOTEL Naha", query: "ESTINATE HOTEL Naha, Naha, Okinawa, Japan", area: "美荣桥站旁", priceCny: 420, priceHint: "约¥300–600", note: "冲绳潮流设计生活酒店，一楼琉球风早午餐与夜间精酿酒吧极受欢迎", lat: 26.2206, lng: 127.6826 },
        { tier: "舒适/连锁", name: "Hotel JAL City Naha", query: "Hotel JAL City Naha, Kokusai-dori, Naha, Okinawa, Japan", area: "国际通正中央", priceCny: 720, priceHint: "约¥560–980", note: "步出大堂即国际通核心，日航系服务稳定，自助早餐冲绳特色菜极全", lat: 26.2151, lng: 127.6852 },
        { tier: "口碑精品", name: "Hotel Collective", query: "Hotel Collective, Kokusai-dori, Naha, Okinawa, Japan", area: "国际通中段", priceCny: 1380, priceHint: "约¥1,050–1,850", note: "那霸市区少有的带户外恒温泳池与宽敞大客房的高颜值五星新馆", lat: 26.2156, lng: 127.6865 },
        { tier: "口碑精品", name: "Southwest Grand Hotel", query: "Southwest Grand Hotel, Naha, Okinawa, Japan", area: "国际通县厅前", priceCny: 1850, priceHint: "约¥1,450–2,400", note: "中世纪现代美学设计，顶楼恒温无边泳池与落地窗桑拿俯瞰那霸天际线", lat: 26.2143, lng: 127.6834 },
        { tier: "传奇奢华", name: "The Naha Terrace", query: "The Naha Terrace, Naha, Okinawa, Japan", area: "新都心绿荫高地", priceCny: 2450, priceHint: "约¥1,950–3,300", note: "冲绳本土传奇奢华品牌旗舰，闹中取静的南国热带花园都市隐逸酒店", lat: 26.2225, lng: 127.6946 }
      ]
    },
    food: {
      budgetText: "冲绳面/简餐 ¥50–90 · 阿古猪火锅/烧肉 ¥220–420",
      dishes: [
        { name: "阿古猪涮涮锅 (Agu Pork Shabu-Shabu)", price: "¥4,500–7,000", note: "冲绳固有黑毛猪种，脂肪甘甜不腻、胆固醇低，蘸酸橘醋绝配" },
        { name: "冲绳软骨排骨面 (Soki Soba)", price: "¥850–1,200", note: "鲣鱼豚骨清高汤配弹牙小麦面与炖至化口的软骨五花肉，滴泡盛辣椒油" },
        { name: "苦瓜炒蛋豆腐与海葡萄 (Goya Champuru & Umibudo)", price: "¥750–1,200", note: "冲绳长寿家常代表菜与“绿色鱼子酱”爆浆海葡萄，配 Orion 生啤" }
      ],
      spots: [
        { name: "First Makishi Public Market", query: "First Makishi Public Market, Naha, Okinawa, Japan", type: "冲绳海鲜大厨房", price: "人均¥2,000–3,500", priceCny: 130, note: "2023年全新重建开业，一楼现选夜光贝、龙虾与石垣牛，二楼即刻代加工", lat: 26.2144, lng: 127.6884 },
        { name: "Matsumoto Shabu-Shabu", query: "Matsumoto Shabu-Shabu, Matsuyama, Naha, Okinawa, Japan", type: "全岛最难订阿古猪火锅", price: "人均¥5,500–7,500", priceCny: 310, note: "冲绳阿古猪涮锅王者，仅卖单一套餐，薄切五花如花朵盛放，须提前预约", lat: 26.2189, lng: 127.6776 },
        { name: "Shuri Soba", query: "Shuri Soba, Shuri, Naha, Okinawa, Japan", type: "米其林级手打冲绳面", price: "人均¥900–1,300", priceCny: 52, note: "首里城旁老宅，每天手打限量售完即止，清澈高汤与扎实面体冠绝全岛", lat: 26.2182, lng: 127.7176 },
        { name: "Pork Tamago Onigiri Makishi Market", query: "Pork Tamago Onigiri Makishi Market, Naha, Okinawa, Japan", type: "国民排队午餐肉蛋饭团", price: "人均¥600–1,000", priceCny: 38, note: "现炸苦瓜天妇罗或炸虾夹厚煎玉子与午餐肉，牧志市场本店清晨起排长龙", lat: 26.2145, lng: 127.6881 },
        { name: "Yunangi", query: "Yunangi, Kumoji, Naha, Okinawa, Japan", type: "老字号地道琉球居酒屋", price: "人均¥3,000–4,500", priceCny: 180, note: "国际通巷内人气冲绳家庭料理，苦瓜炒蛋、墨鱼汁汤与炖猪蹄水准极高", lat: 26.2140, lng: 127.6815 }
      ],
      tip: "冲绳人气烧肉（如琉球の牛）与阿古猪名店（まつもと）提前 2–4 周预约才稳妥；那霸市区虽可用单轨，但去中部海滩与美丽海水族馆建议包车或自驾。"
    }
  },

  // 11. 孟买 (Mumbai, India)
  mumbai: {
    stay: {
      districts: [
        { name: "科拉巴与堡垒区 (Colaba & Fort)", tag: "首推 · 维多利亚遗产核心", why: "印度门、维多利亚火车站与海滨大道皆在步行圈，历史建筑与咖啡馆密集。" },
        { name: "班德拉西区 (Bandra West)", tag: "宝莱坞潮流生活区", why: "孟买最时髦的海滨文艺区，精品烘焙、潮牌买手店与独立餐吧遍地。" }
      ],
      avoid: "孟买南北交通极其拥堵，观光主轴在南孟买（Colaba/Fort），切勿贪便宜住机场周边或北郊，高峰期单程进城动辄 90 分钟以上。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥750–1,450/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Abode Bombay", query: "Abode Bombay, Colaba, Mumbai, India", area: "科拉巴核心", priceCny: 480, priceHint: "约¥380–680", note: "藏在百年历史建筑内的孟买第一家艺术精品民宿，复古瓷砖与服务极赞", lat: 18.9225, lng: 72.8322 },
        { tier: "舒适/连锁", name: "Fariyas Hotel Mumbai", query: "Fariyas Hotel, Colaba, Mumbai, India", area: "科拉巴步行圈", priceCny: 920, priceHint: "约¥750–1,180", note: "紧邻印度门与利奥波德咖啡馆，房间规整干净且带室外泳池", lat: 18.9188, lng: 72.8301 },
        { tier: "口碑精品", name: "Taj Lands End Mumbai", query: "Taj Lands End, Bandra West, Mumbai, India", area: "班德拉海角", priceCny: 2150, priceHint: "约¥1,750–2,800", note: "直面阿拉伯海与班德拉-沃利跨海大桥壮丽日落的高端海景地标", lat: 19.0437, lng: 72.8194 },
        { tier: "传奇奢华", name: "The Taj Mahal Palace Mumbai", query: "The Taj Mahal Palace, Colaba, Mumbai, India", area: "印度门正对面", priceCny: 3600, priceHint: "约¥2,800–5,200", note: "1903年落成的印度头号传奇宫殿酒店，红穹顶与海景长廊举世闻名", lat: 18.9217, lng: 72.8332 },
        { tier: "传奇奢华", name: "The Oberoi Mumbai", query: "The Oberoi, Nariman Point, Mumbai, India", area: "海滨大道南端", priceCny: 2950, priceHint: "约¥2,400–4,000", note: "坐拥“女王项链”海滨大道全景与顶级现代印度餐饮体验", lat: 18.9272, lng: 72.8206 }
      ]
    },
    food: {
      budgetText: "伊朗茶室/街头小吃 ¥25–55 · 海鲜与帕西正餐 ¥130–280",
      dishes: [
        { name: "孟买土豆汉堡 (Vada Pav)", price: "₹30–60", note: "孟买工人阶层国民汉堡：香料炸土豆饼夹软面包配蒜辣干粉与炸青椒" },
        { name: "奶油蒜香辣椒蟹 (Butter Pepper Garlic Crab)", price: "₹1,400–2,200", note: "孟买沿海门格洛尔海鲜招牌，肥美泥蟹裹满蒜香黑胡椒奶油酱" },
        { name: "帕西莓果焖饭 (Berry Pulao)", price: "₹650–900", note: "孟买独有琐罗亚斯德教帕西社群名菜，伊朗酸小檗果配香料羊肉或鸡肉饭" }
      ],
      spots: [
        { name: "Britannia & Co. Restaurant", query: "Britannia & Co. Restaurant, Ballard Estate, Mumbai, India", type: "百年帕西传奇老馆", price: "人均₹900–1,400", priceCny: 100, note: "1923年开业，红白格桌布与老吊扇间品尝全孟买最正宗的伊朗莓果焖饭", lat: 18.9367, lng: 72.8398 },
        { name: "Trishna", query: "Trishna, Kala Ghoda, Fort, Mumbai, India", type: "殿堂级蒜香螃蟹海鲜馆", price: "人均₹1,800–2,800", priceCny: 195, note: "卡拉戈达艺术区传奇，奶油黑椒蒜香泥蟹与黄油烤鲳鱼名扬国际", lat: 18.9288, lng: 72.8325 },
        { name: "Leopold Cafe", query: "Leopold Cafe, Colaba Causeway, Mumbai, India", type: "1871年历史伊朗咖啡酒吧", price: "人均₹800–1,300", priceCny: 90, note: "小说《项塔兰》故事核心地标，热闹喧腾的百年背包客与市民会客厅", lat: 18.9228, lng: 72.8316 },
        { name: "Kyani & Co.", query: "Kyani & Co., Marine Lines, Mumbai, India", type: "1904年伊朗茶室早餐老号", price: "人均₹150–300", priceCny: 20, note: "大理石圆桌配黄油软包（Bun Maska）、香料羊肉末与热拉茶，时光停驻", lat: 18.9438, lng: 72.8286 },
        { name: "The Bombay Canteen", query: "The Bombay Canteen, Lower Parel, Mumbai, India", type: "新派印度创意菜王牌", price: "人均₹1,800–2,600", priceCny: 190, note: "孟买最火现代小酒馆，将印度各邦古法乡土食材化为时髦下酒创意菜", lat: 19.0005, lng: 72.8284 }
      ],
      tip: "孟买最具城市辨识度的餐饮文化是百年“伊朗茶室（Irani Café）”与帕西菜，清晨去喝杯拉茶配烤吐司最能感受老孟买灵魂。"
    }
  },

  // 12. 突尼斯城（迦太基） (Tunis, Tunisia)
  tunis: {
    stay: {
      districts: [
        { name: "西迪布赛义德 (Sidi Bou Said)", tag: "首推 · 蓝白悬崖小镇", why: "距市中心 20 分钟车程的地中海蓝白童话村，紧邻迦太基遗址且最浪漫安全。" },
        { name: "麦地那老城 (Medina of Tunis)", tag: "世遗庭院风情", why: "奥斯曼风格宫殿改建的 Dar 传统庭院精品旅馆极具阿拉伯美学。" },
        { name: "布吉巴大道新城 (Avenue Habib Bourguiba)", tag: "法式林荫交通核", why: "殖民时期法式大道，餐馆咖啡馆密集，乘 TGM 轻轨去迦太基与蓝白小镇直达。" }
      ],
      avoid: "麦地那老城小巷天黑后店铺全关且光线昏暗，夜间独行不便；住老城内庭院酒店建议天黑前返回或请酒店前台叫车接送至门口。",
      priceTiers: { budget: "¥200–380/晚", mid: "¥580–1,150/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Dar Ya", query: "Dar Ya, Medina, Tunis, Tunisia", area: "麦地那老城内", priceCny: 220, priceHint: "约¥150–320", note: "17世纪奥斯曼老宅改造的口碑设计青旅与民宿，彩绘瓷砖中庭绝美", lat: 36.7989, lng: 10.1712 },
        { tier: "舒适/连锁", name: "Mövenpick Hotel du Lac Tunis", query: "Movenpick Hotel du Lac Tunis, Tunis, Tunisia", area: "突尼斯湖畔新区", priceCny: 1080, priceHint: "约¥880–1,450", note: "离机场与迦太基均仅15分钟车程的现代湖景五星，商务度假兼宜", lat: 36.8351, lng: 10.2330 },
        { tier: "口碑精品", name: "Dar El Jeld Hotel and Spa", query: "Dar El Jeld Hotel and Spa, Medina, Tunis, Tunisia", area: "麦地那卡斯巴旁", priceCny: 1850, priceHint: "约¥1,450–2,450", note: "突尼斯老城最顶级的柠檬树中庭精品酒店，配屋顶全景餐厅与土耳其浴", lat: 36.7986, lng: 10.1687 },
        { tier: "口碑精品", name: "La Villa Bleue", query: "La Villa Bleue, Sidi Bou Said, Tunisia", area: "西迪布赛义德悬崖", priceCny: 1950, priceHint: "约¥1,500–2,600", note: "坐拥突尼斯湾无敌蔚蓝海景的蓝白崖边精品馆，双层露台泳池绝赞", lat: 36.8705, lng: 10.3489 },
        { tier: "传奇奢华", name: "The Residence Tunis", query: "The Residence Tunis, Gammarth, Tunisia", area: "加马特地中海海滩", priceCny: 2400, priceHint: "约¥1,850–3,400", note: "立鼎世成员海滨宫殿度假村，阿拉伯安达卢西亚风格与海水疗养中心闻名", lat: 36.9219, lng: 10.2890 }
      ]
    },
    food: {
      budgetText: "街头三明治/脆皮饺 ¥20–45 · 传统突尼斯正餐 ¥110–240",
      dishes: [
        { name: "突尼斯脆皮蛋饺 (Brik à l'Œuf)", price: "TND 6–12", note: "极薄面皮包裹金枪鱼、欧芹、刺山柑与整颗流心鸡蛋炸至金黄酥脆" },
        { name: "地中海鱼肉古斯米 (Couscous au Poisson)", price: "TND 25–45", note: "突尼斯国菜，细麦粉蒸熟浸海鲜番茄红酱配整条地中海石斑鱼" },
        { name: "辣味炖蛋与哈里萨辣酱 (Ojja & Harissa)", price: "TND 14–22", note: "小砂锅番茄辣椒炖海鲜或辣香肠打入鲜蛋，配法棍蘸汁极开胃" }
      ],
      spots: [
        { name: "Dar El Jeld", query: "Dar El Jeld Restaurant, Medina, Tunis, Tunisia", type: "老城宫殿级传统菜殿堂", price: "人均TND 90–140", priceCny: 265, note: "藏在麦地那雕花木门后的百年华丽中庭，全突尼斯公认的最高水准国菜", lat: 36.7985, lng: 10.1689 },
        { name: "Fondouk El Attarine", query: "Fondouk El Attarine, Medina, Tunis, Tunisia", type: "百年香料商队驿站餐厅", price: "人均TND 45–70", priceCny: 130, note: "隐于麦地那香料市集的古老庭院，午间必点脆皮 Brik 与羊腿古斯米", lat: 36.7976, lng: 10.1715 },
        { name: "Café des Délices", query: "Cafe des Delices, Sidi Bou Said, Tunisia", type: "悬崖阶梯松子薄荷茶馆", price: "人均TND 15–25", priceCny: 46, note: "西迪布赛义德明信片机位，蓝白阶梯露台俯瞰地中海喝热松子薄荷茶", lat: 36.8696, lng: 10.3497 },
        { name: "Café des Nattes", query: "Cafe des Nattes, Sidi Bou Said, Tunisia", type: "两百年历史草席老茶馆", price: "人均TND 10–18", priceCny: 32, note: "保罗·克利与西蒙娜·德·波伏娃曾流连的古老阶梯茶室，烟火浓郁", lat: 36.8706, lng: 10.3468 },
        { name: "Le Golfe", query: "Le Golfe Restaurant, La Marsa, Tunis, Tunisia", type: "海滩悬崖海鲜名馆", price: "人均TND 80–130", priceCny: 245, note: "拉马尔萨海湾一线露台，现烤地中海鲷鱼、海鲜古斯米配突尼斯桃红酒", lat: 36.8856, lng: 10.3304 }
      ],
      tip: "突尼斯美食极爱用哈里萨辣酱（Harissa），虽香但不算爆辣；从市区去迦太基遗址与西迪布赛义德可乘便宜的 TGM 海滨轻轨或 Bolt 打车。"
    }
  },

  // 13. 亚历山大 (Alexandria, Egypt)
  alexandria: {
    stay: {
      districts: [
        { name: "拉姆勒站与海滨大道 (Raml Station & Corniche)", tag: "首推 · 百年海港核心", why: "亚历山大最具欧陆黄金年代遗韵的老城中心，海景老酒店与百年咖啡馆集中。" },
        { name: "斯坦利湾与圣斯特凡诺 (Stanley Bay & San Stefano)", tag: "现代优雅海湾", why: "紧邻标志性斯坦利桥与高级商场，环境比老城整洁现代，看地中海日落极佳。" }
      ],
      avoid: "海滨大道（Corniche）车流密集且鸣笛声重，预订老城海景酒店时建议选高层海景房以避开路面噪音。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥520–1,050/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ithaka Hostel", query: "Ithaka Hostel, Raml Station, Alexandria, Egypt", area: "拉姆勒站海滨", priceCny: 165, priceHint: "约¥110–240", note: "推窗即地中海的复古阳台青旅，亚历山大背包客口碑第一", lat: 31.2016, lng: 29.8994 },
        { tier: "舒适/连锁", name: "Steigenberger Cecil Hotel Alexandria", query: "Steigenberger Cecil Hotel, Alexandria, Egypt", area: "萨阿德扎格卢勒广场", priceCny: 880, priceHint: "约¥680–1,180", note: "1929年落成的传奇殖民老馆，丘吉尔、阿加莎·克里斯蒂与蒙哥马利曾下榻", lat: 31.2010, lng: 29.9001 },
        { tier: "口碑精品", name: "Paradise Inn Le Metropole Hotel", query: "Le Metropole Hotel, Alexandria, Egypt", area: "拉姆勒海滨", priceCny: 720, priceHint: "约¥560–950", note: "1902年法式新古典建筑，雕花电梯与顶层海景早餐厅宛若民国电影", lat: 31.2013, lng: 29.9012 },
        { tier: "传奇奢华", name: "Four Seasons Hotel Alexandria at San Stefano", query: "Four Seasons Hotel Alexandria at San Stefano, Alexandria, Egypt", area: "圣斯特凡诺海滨", priceCny: 2850, priceHint: "约¥2,200–3,900", note: "亚历山大无可争议的顶级奢华标杆，带私人地中海沙滩与无边海景泳池", lat: 31.2456, lng: 29.9665 },
        { tier: "传奇奢华", name: "Helnan Royal Hotel Palestine", query: "Helnan Royal Hotel Palestine, Montaza, Alexandria, Egypt", area: "蒙塔扎皇宫花园内", priceCny: 1450, priceHint: "约¥1,100–1,950", note: "坐落埃及末代国王蒙塔扎宫私家海湾公园内，独享清静海岸线", lat: 31.2886, lng: 30.0175 }
      ]
    },
    food: {
      budgetText: "国民豆饼/肝三明治 ¥15–35 · 地中海海鲜正餐 ¥100–220",
      dishes: [
        { name: "亚历山大风味炒牛肝三明治 (Kebda Eskandarani)", price: "EGP 40–80", note: "全埃及闻名的亚历山大发明：孜然大蒜青椒爆炒嫩牛肝夹热酥软包" },
        { name: "地中海现挑炭烤海鲜 (Grilled Sea Bass & Shrimp)", price: "EGP 450–800", note: "按公斤现选地中海红鲻鱼、大虾与鱿鱼，蒜香柠檬炭烤或奶油焗" },
        { name: "埃及焦糖牛奶布丁 (Om Ali)", price: "EGP 80–140", note: "酥皮浸热牛奶、开心果与葡萄干烤至微焦，地中海晚风下极治愈" }
      ],
      spots: [
        { name: "Mohamed Ahmed", query: "Mohamed Ahmed Restaurant, Raml Station, Alexandria, Egypt", type: "1957年埃及国民早餐传奇", price: "人均EGP 120–220", priceCny: 25, note: "西班牙王后都曾光顾的平民殿堂，蚕豆泥、炸豆饼与现炸茄子配热大饼", lat: 31.2000, lng: 29.9022 },
        { name: "Fish Market Restaurant", query: "Fish Market Restaurant, Bahary, Alexandria, Egypt", type: "海湾一线人气海鲜馆", price: "人均EGP 650–1,000", priceCny: 120, note: "正对东港与凯特贝城堡，冰台现选海鲜配海鲜浓汤，视野极佳", lat: 31.2089, lng: 29.8842 },
        { name: "Délices Patisserie", query: "Delices Patisserie, Raml Station, Alexandria, Egypt", type: "1922年希腊裔百年甜品茶室", price: "人均EGP 150–280", priceCny: 32, note: "见证亚历山大黄金时代的欧式糕点老店，法式拿破仑与希腊蜜糖酥绝佳", lat: 31.2007, lng: 29.9010 },
        { name: "Greek Club White and Blue", query: "Greek Club White and Blue, Bahary, Alexandria, Egypt", type: "百年希腊航海俱乐部海景馆", price: "人均EGP 750–1,200", priceCny: 140, note: "坐拥东港全景的经典蓝白露台餐厅，地中海炸鱿鱼与烤鱼水准稳定", lat: 31.2116, lng: 29.8850 },
        { name: "Kebda El Fallah", query: "Kebda El Fallah, Mahatet El Raml, Alexandria, Egypt", type: "亚历山大炒肝三明治鼻祖", price: "人均EGP 80–150", priceCny: 16, note: "本地人夜宵排队圣地，小份软包香辣嫩滑，一口气能吃三四个", lat: 31.1992, lng: 29.9016 }
      ],
      tip: "开罗乘高速列车或巴士仅需 2.5–3 小时即达亚历山大；在海鲜馆点菜务必先确认是“按公斤报价”且问清是否含税与服务费（通常另加 14% 税 + 12% 服务费）。"
    }
  },

  // 14. 桑给巴尔岛 (Zanzibar, Tanzania)
  zanzibar: {
    stay: {
      districts: [
        { name: "石头城 (Stone Town)", tag: "首推 · 世遗历史核心", why: "斯瓦希里雕花木门迷宫、香料市场与日落海滨，适合安排前 1–2 晚人文探索。" },
        { name: "农圭与肯杜瓦 (Nungwi & Kendwa)", tag: "北海岸绝美果冻海", why: "受潮汐影响极小、全天可下水游泳的白沙滩，看印度洋落日与出海浮潜极赞。" },
        { name: "帕杰与江比阿尼 (Paje & Jambiani)", tag: "东海岸松弛冲浪村", why: "退潮时露出绵延千米的镜面浅滩，风筝冲浪、独立海滩精品屋云集。" }
      ],
      avoid: "东海岸（帕杰/马腾韦）退潮时海水可退去数百米，若执着全天深水畅游请优先住西北部的肯杜瓦或农圭；石头城巷子极窄，晚间勿独闯偏僻无灯暗巷。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥850–1,800/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Lost & Found Zanzibar", query: "Lost and Found Zanzibar, Stone Town, Zanzibar, Tanzania", area: "石头城中心", priceCny: 210, priceHint: "约¥150–320", note: "干净有冷气的石头城高分设计青旅，步行可达福罗哈尼夜市", lat: -6.1628, lng: 39.1897 },
        { tier: "舒适/连锁", name: "Tembo House Hotel", query: "Tembo House Hotel, Stone Town, Zanzibar, Tanzania", area: "石头城海滨", priceCny: 980, priceHint: "约¥780–1,350", note: "1834年阿拉伯古宅改建，拥有石头城少见的直面沙滩与双泳池", lat: -6.1619, lng: 39.1872 },
        { tier: "口碑精品", name: "Emerson Spice", query: "Emerson Spice, Stone Town, Zanzibar, Tanzania", area: "石头城老巷核心", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "华丽斯瓦希里古董商人豪宅改建，屋顶茶室日落塔拉布音乐晚宴传奇", lat: -6.1623, lng: 39.1904 },
        { tier: "传奇奢华", name: "Park Hyatt Zanzibar", query: "Park Hyatt Zanzibar, Stone Town, Zanzibar, Tanzania", area: "石头城一线海滩", priceCny: 3650, priceHint: "约¥2,800–5,200", note: "17世纪皇家古宅与现代海滨翼完美融合，印度洋无边泳池堪称全城顶配", lat: -6.1636, lng: 39.1870 },
        { tier: "传奇奢华", name: "Zuri Zanzibar", query: "Zuri Zanzibar, Kendwa, Zanzibar, Tanzania", area: "肯杜瓦白沙滩", priceCny: 4800, priceHint: "约¥3,800–6,800", note: "设计酒店联盟成员，私享肯杜瓦无潮汐白沙滩与热带香料花园独栋茅草别墅", lat: -5.7445, lng: 39.2900 }
      ]
    },
    food: {
      budgetText: "夜市小吃 ¥35–70 · 斯瓦希里海鲜正餐 ¥150–320",
      dishes: [
        { name: "桑给巴尔街头烤饼 (Zanzibar Pizza)", price: "TZS 5,000–8,000", note: "铁板拉薄面皮包裹牛肉末、洋葱、蛋黄酱与芝士煎至酥脆，有甜咸两版" },
        { name: "椰汁香料章鱼咖喱 (Octopus Curry)", price: "TZS 25,000–40,000", note: "丁香、肉桂与鲜椰浆慢炖印度洋章鱼，配香料抓饭（Pilau）绝赞" },
        { name: "香料海鲜烧烤拼盘 (Swahili Seafood Platter)", price: "TZS 45,000–75,000", note: "现烤龙虾、虎虾、红鲷与鱿鱼，配甘蔗姜柠鲜榨汁" }
      ],
      spots: [
        { name: "Forodhani Gardens Night Market", query: "Forodhani Gardens Night Market, Stone Town, Zanzibar, Tanzania", type: "海滨日落露天夜市", price: "人均TZS 15,000–30,000", priceCny: 60, note: "黄昏准时开张，桑给巴尔烤饼、甘蔗姜汁与炭烤章鱼串烟火翻腾", lat: -6.1605, lng: 39.1876 },
        { name: "Lukmaan Restaurant", query: "Lukmaan Restaurant, Stone Town, Zanzibar, Tanzania", type: "本地人最爱斯瓦希里食堂", price: "人均TZS 18,000–32,000", priceCny: 68, note: "石头城高人气家常神店，椰汁章鱼咖喱、香料焖饭与鲜榨芒果汁必点", lat: -6.1645, lng: 39.1932 },
        { name: "The Rock Restaurant Zanzibar", query: "The Rock Restaurant, Michamvi Pingwe, Zanzibar, Tanzania", type: "印度洋孤礁地标餐厅", price: "人均USD 45–75", priceCny: 430, note: "矗立东南海岸礁石上的世界网红餐厅，退潮步行、涨潮坐船进店", lat: -6.1444, lng: 39.5159 },
        { name: "Emerson Spice Tea House", query: "Emerson Spice Tea House, Stone Town, Zanzibar, Tanzania", type: "屋顶日落五道式晚宴", price: "人均USD 40–50", priceCny: 325, note: "石头城制高点听着清真寺宣礼与海风享用创意斯瓦希里海鲜套宴，须预约", lat: -6.1623, lng: 39.1905 },
        { name: "Zanzibar Coffee House", query: "Zanzibar Coffee House, Stone Town, Zanzibar, Tanzania", type: "百年古宅香料咖啡馆", price: "人均TZS 10,000–20,000", priceCny: 42, note: "1885年建筑内烘焙东非精品豆，必试豆蔻肉桂香料拿铁与屋顶露台", lat: -6.1631, lng: 39.1912 }
      ],
      tip: "在福罗哈尼夜市点海鲜烧烤前务必先谈好总价并确认新鲜度（认准生意最火、现场现烤的摊位）；前往 The Rock 需提前官网订位。"
    }
  },

  // 15. 温得和克（纳米比亚） (Windhoek, Namibia)
  windhoek: {
    stay: {
      districts: [
        { name: "克莱因温得和克 (Klein Windhoek)", tag: "首推 · 安全绿荫使馆区", why: "高端精品馆、德国啤酒屋与精致餐厅云集，街道安静安全且适合自驾停车。" },
        { name: "市中心独立大道 (CBD & Independence Avenue)", tag: "地标步行便利", why: "紧邻基督教堂、独立纪念博物馆与租车取车点，补给换汇最省事。" }
      ],
      avoid: "切勿天黑后在市中心偏僻街巷或城北卡图图拉（Katutura）以外区域独自步行，晚间往返餐厅一律用正规出租车或让酒店叫车。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥750–1,450/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Chameleon Backpackers & Guesthouse", query: "Chameleon Backpackers, Windhoek, Namibia", area: "市中心西侧安静街", priceCny: 240, priceHint: "约¥160–380", note: "纳米比亚传奇背包客与自驾集结地，花园泳池与非洲陆路游拼团极靠谱", lat: -22.5673, lng: 17.0785 },
        { tier: "舒适/连锁", name: "Hilton Windhoek", query: "Hilton Windhoek, Windhoek, Namibia", area: "市中心核心", priceCny: 1180, priceHint: "约¥950–1,550", note: "市中心现代化地标五星，顶楼泳池酒吧俯瞰全城群山日落", lat: -22.5701, lng: 17.0837 },
        { tier: "口碑精品", name: "Hotel Heinitzburg", query: "Hotel Heinitzburg, Klein Windhoek, Windhoek, Namibia", area: "克莱因温得和克山顶", priceCny: 1950, priceHint: "约¥1,550–2,650", note: "1914年德国贵族修建的城堡酒店，罗莱夏朵成员，坐拥全城最佳夕阳露台", lat: -22.5708, lng: 17.0956 },
        { tier: "口碑精品", name: "The Weinberg Windhoek", query: "The Weinberg Windhoek, Klein Windhoek, Windhoek, Namibia", area: "阿曼斯庄园商圈", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "历史宅邸环绕现代庭院的高颜值精品馆，周边步行可达多家顶级餐厅", lat: -22.5764, lng: 17.1054 },
        { tier: "传奇奢华", name: "Zannier Hotels Omaanda", query: "Zannier Hotels Omaanda, Windhoek, Namibia", area: "城东私人野生动物保护区", priceCny: 5400, priceHint: "约¥4,500–7,500", note: "距机场仅半小时车程的极简泥屋奢华野奢营地，直面犀牛与草原日落", lat: -22.5210, lng: 17.2725 }
      ]
    },
    food: {
      budgetText: "德式简餐/肉干 ¥65–120 · 野味牛排正餐 ¥180–350",
      dishes: [
        { name: "烤大羚羊与剑羚牛排 (Kudu & Oryx Steak)", price: "NAD 220–340", note: "纳米比亚必尝招牌：肉质极嫩低脂无膻味，建议三分至五分熟配红酒汁" },
        { name: "纳米比亚风干野味肉条 (Biltong)", price: "NAD 80–150", note: "香菜籽与海盐风干的牛肉或羚羊肉，自驾荒漠公路最佳车内零食" },
        { name: "南部非洲烤猪肋排与德式肘子 (Eisbein & Braai)", price: "NAD 200–320", note: "德式啤酒文化与南非炭火烧烤完美结合，配本地 Windhoek Lager 生啤" }
      ],
      spots: [
        { name: "Joe's Beerhouse", query: "Joe's Beerhouse, Eros, Windhoek, Namibia", type: "全国第一传奇野味啤酒屋", price: "人均NAD 350–550", priceCny: 185, note: "温得和克必打卡图腾！满墙老物件的开放庭院，五拼野味烤串（斑马/剑羚/鳄鱼）必点", lat: -22.5492, lng: 17.0882 },
        { name: "Leo's at the Castle", query: "Leo's at the Castle, Hotel Heinitzburg, Windhoek, Namibia", type: "百年城堡景观精致餐", price: "人均NAD 550–850", priceCny: 280, note: "海尼茨堡酒店餐厅，坐拥全城最大葡萄酒窖与高地俯瞰全景", lat: -22.5709, lng: 17.0955 },
        { name: "Stellenbosch Wine Bar & Bistro", query: "Stellenbosch Wine Bar and Bistro, Klein Windhoek, Windhoek, Namibia", type: "优雅庭院牛排葡萄酒馆", price: "人均NAD 420–680", priceCny: 220, note: "南非斯泰伦博斯名庄酒单配顶级熟成牛排与剑羚肉，花园灯影浪漫", lat: -22.5742, lng: 17.1018 },
        { name: "The Stellenbosch Tasting Room", query: "The Stellenbosch Tasting Room, Am Weinberg, Windhoek, Namibia", type: "精品小食与品酒廊", price: "人均NAD 280–450", priceCny: 145, note: "精致欧非融合 Tapas 与本地精选葡萄酒，环境优雅安全", lat: -22.5762, lng: 17.1052 },
        { name: "Slowtown Coffee Roasters", query: "Slowtown Coffee Roasters, Windhoek, Namibia", type: "本土头部精品烘焙咖啡", price: "人均NAD 60–120", priceCny: 36, note: "源自斯瓦科普蒙德的纳米比亚最强咖啡烘焙商，出发自驾前必喝一杯", lat: -22.5646, lng: 17.0846 }
      ],
      tip: "Joe's Beerhouse 几乎每晚爆满，务必提前官网预订；纳米比亚元（NAD）与南非兰特（ZAR）1:1 等值通用，餐厅惯例给 10% 小费。"
    }
  },

  // 16. 路易港（毛里求斯） (Mauritius)
  mauritius: {
    stay: {
      districts: [
        { name: "路易港寇丹海滨 (Port Louis & Caudan Waterfront)", tag: "人文商业中枢", why: "毛里求斯首都核心，中央市场、蓝便士博物馆与海滨步道步行可达，适合首尾衔接。" },
        { name: "大湾与蒙舒瓦西 (Grand Baie & Mont Choisy)", tag: "北海岸活力海湾", why: "风平浪静、餐饮与出海跳岛（鹿岛/北三岛）最便利，日落极美。" },
        { name: "勒莫讷半岛 (Le Morne)", tag: "世界遗产绝美泻湖", why: "西南角震撼的世遗玄武岩山与“水下瀑布”奇观所在，全岛顶级奢华度假村云集。" }
      ],
      avoid: "路易港市区傍晚 6 点后多数店铺打烊且街区空旷，非商务需求不建议全程住首都，安排 1 晚游览后转去北海岸或西南部海滩更佳。",
      priceTiers: { budget: "¥350–650/晚", mid: "¥1,100–2,200/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Villa Anakao Mauritius", query: "Villa Anakao Mauritius, Pointe aux Sables, Port Louis, Mauritius", area: "路易港南郊海滨", priceCny: 460, priceHint: "约¥360–620", note: "法式克里奥尔风情海滨精品民宿，泳池直面印度洋落日且性价比极高", lat: -20.1656, lng: 57.4563 },
        { tier: "舒适/连锁", name: "Le Suffren Hotel & Marina", query: "Le Suffren Hotel and Marina, Port Louis, Mauritius", area: "寇丹海滨码头", priceCny: 1180, priceHint: "约¥950–1,550", note: "路易港商旅首选现代海港酒店，免费小艇摆渡直达寇丹商业区", lat: -20.1623, lng: 57.4950 },
        { tier: "口碑精品", name: "Labourdonnais Waterfront Hotel", query: "Labourdonnais Waterfront Hotel, Port Louis, Mauritius", area: "寇丹海滨正中心", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "路易港最具声望的五星地标酒店，紧邻海滨长廊与博物馆", lat: -20.1604, lng: 57.4981 },
        { tier: "传奇奢华", name: "The Oberoi Beach Resort Mauritius", query: "The Oberoi Beach Resort, Turtle Bay, Mauritius", area: "海龟湾西北岸", priceCny: 5400, priceHint: "约¥4,500–7,800", note: "占地20英亩热带花园的顶级隐逸度假村，甘蔗茅草别墅配私人泳池", lat: -20.0888, lng: 57.5150 },
        { tier: "传奇奢华", name: "LUX* Le Morne", query: "LUX Le Morne, Le Morne, Mauritius", area: "勒莫讷世遗山脚", priceCny: 4200, priceHint: "约¥3,400–5,800", note: "背倚壮阔勒莫讷山、面朝果冻泻湖的毛里求斯口碑度假天花板", lat: -20.4494, lng: 57.3145 }
      ]
    },
    food: {
      budgetText: "街头煎饼/炒面 ¥30–65 · 克里奥尔海鲜正餐 ¥180–380",
      dishes: [
        { name: "毛里求斯豆蓉薄饼 (Dholl Puri)", price: "MUR 25–45", note: "黄豌豆碎夹入软薄饼，卷入番茄辣椒酱、咖喱豆与酸泡菜，国民第一小吃" },
        { name: "克里奥尔番茄香料焖鱼 (Rougaille Poisson)", price: "MUR 450–750", note: "法、印、非风味交融的代表作，大蒜百里香番茄浓汁慢炖印度洋鲜鱼" },
        { name: "百万富翁沙拉 (Millionaire's Salad)", price: "MUR 400–650", note: "取生长七年棕榈树嫩心切脆片，配烟熏马林鱼与酸柠油醋，清甜爽脆" }
      ],
      spots: [
        { name: "Port Louis Central Market", query: "Central Market, Port Louis, Mauritius", type: "百年南洋印度融合食集", price: "人均MUR 150–300", priceCny: 36, note: "一楼热带水果与香料琳琅满目，二楼美食档必吃 Dholl Puri 与冰镇 Alouda 奶昔", lat: -20.1614, lng: 57.5034 },
        { name: "Escale Créole", query: "Escale Creole, Moka, Mauritius", type: "母女传承克里奥尔花园名馆", price: "人均MUR 1,200–1,800", priceCny: 235, note: "莫卡山麓热带庭院老屋，全岛公认最正宗的克里奥尔家宴与自酿朗姆酒", lat: -20.2191, lng: 57.5015 },
        { name: "Chez Tante Athalie", query: "Chez Tante Athalie, Pamplemousses, Mauritius", type: "古董老爷车主题传统菜馆", price: "人均MUR 800–1,300", priceCny: 165, note: "紧邻庞普勒穆斯皇家植物园，绿荫茅屋下吃咖喱野猪与棕榈心沙拉", lat: -20.1072, lng: 57.5815 },
        { name: "Le Fangourin", query: "Le Fangourin, L'Aventure du Sucre, Pamplemousses, Mauritius", type: "糖业博物馆精致殖民风餐厅", price: "人均MUR 1,000–1,600", priceCny: 205, note: "坐拥山景池塘，把毛里求斯蔗糖与朗姆风土融入现代法式克里奥尔料理", lat: -20.0972, lng: 57.5744 },
        { name: "First Restaurant", query: "First Restaurant, Chinatown, Port Louis, Mauritius", type: "唐人街老字号毛岛中餐", price: "人均MUR 500–900", priceCny: 110, note: "路易港百年客家唐人街传奇，魔术丸子汤（Boulettes）与姜葱龙虾极受好评", lat: -20.1583, lng: 57.5067 }
      ],
      tip: "毛里求斯路易港唐人街保留着极为地道的广府客家饮食基因（鱼丸汤、炒面称为 Mine Frite）；在海滩度假村外包车环岛可顺路打卡 Chamarel 朗姆酒庄品酒用午餐。"
    }
  },

  // 17. 坎昆 (Cancun, Mexico)
  cancun: {
    stay: {
      districts: [
        { name: "7字形酒店区 (Zona Hotelera)", tag: "首推 · 加勒比奶蓝海", why: "22公里狭长沙洲，东临加勒比海白沙滩、西靠尼楚普特泻湖，全包度假村集中。" },
        { name: "坎昆市中心 (Downtown / El Centro)", tag: "本土烟火与高性价比", why: "房价仅为酒店区三分之一，ADO 长途大巴站与地道塔可夜市都在此，去玛雅遗址顺路。" },
        { name: "女人岛 (Isla Mujeres)", tag: "离岛慢节奏白滩", why: "从坎昆码头乘渡轮 20 分钟即达，北滩（Playa Norte）海水如玻璃般清澈。" }
      ],
      avoid: "酒店区北段（Km 3–9）海浪平缓最适合下海游泳，东向长岸（Km 10–20）虽风景震撼但常年红旗巨浪与离岸流较强，下水务必看沙滩旗色。",
      priceTiers: { budget: "¥320–580/晚", mid: "¥1,100–2,200/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina Cancun Laguna Hotel Zone", query: "Selina Cancun Laguna Hotel Zone, Cancun, Mexico", area: "酒店区 Km 9 派对核", priceCny: 360, priceHint: "约¥240–520", note: "酒店区内难得的高颜值平价设计青旅与套房，泳池与共享办公氛围极佳", lat: 21.1328, lng: -86.7484 },
        { tier: "舒适/连锁", name: "Aloft Cancun", query: "Aloft Cancun, Zona Hotelera, Cancun, Mexico", area: "酒店区北端中心", priceCny: 980, priceHint: "约¥780–1,350", note: "万豪旗下年轻现代酒店，步行即达平静沙滩、超市与女人岛渡轮码头", lat: 21.1375, lng: -86.7495 },
        { tier: "口碑精品", name: "NIZUC Resort & Spa", query: "NIZUC Resort and Spa, Punta Nizuc, Cancun, Mexico", area: "尼祖克角私密海湾", priceCny: 4200, priceHint: "约¥3,400–6,000", note: "酒店区最南端红树林与两片私家白沙滩环抱的玛雅现代极简奢华杰作", lat: 21.0338, lng: -86.7797 },
        { tier: "传奇奢华", name: "Hyatt Ziva Cancun", query: "Hyatt Ziva Cancun, Punta Cancun, Cancun, Mexico", area: "7字拐角三面环海", priceCny: 3950, priceHint: "约¥3,200–5,500", note: "占据坎昆唯一三面环海岬角的全包度假王者，含海豚湾、灯塔与十余家餐厅", lat: 21.1397, lng: -86.7438 },
        { tier: "传奇奢华", name: "Le Blanc Spa Resort Cancun", query: "Le Blanc Spa Resort Cancun, Zona Hotelera, Cancun, Mexico", area: "酒店区中段白沙滩", priceCny: 5600, priceHint: "约¥4,600–7,800", note: "北美公认顶级纯成人全包奢华殿堂，私人管家、顶级法餐与水疗无懈可击", lat: 21.1243, lng: -86.7518 }
      ]
    },
    food: {
      budgetText: "市中心塔可夜市 ¥40–80 · 泻湖海鲜正餐 ¥220–450",
      dishes: [
        { name: "尤卡坦慢烤手撕猪肉塔可 (Cochinita Pibil)", price: "MXN 90–160", note: "胭脂树红酱与酸橙汁腌制猪肉裹芭蕉叶地炉慢烤，配紫洋葱哈瓦那辣椒" },
        { name: "加勒比青柠腌生鱼 (Ceviche Mixto)", price: "MXN 220–350", note: "鲜石斑鱼、章鱼与大虾浸鲜榨青柠汁配牛油果番茄，佐脆玉米片极爽口" },
        { name: "尤卡坦炭烤魔鬼鱼与酸橙汤 (Tikin Xic & Sopa de Lima)", price: "MXN 260–420", note: "玛雅传统红酱香蕉叶炭烤整鱼，配清爽解腻的尤卡坦鸡丝青柠汤" }
      ],
      spots: [
        { name: "Parque de las Palapas", query: "Parque de las Palapas, Downtown Cancun, Mexico", type: "本地人最爱露天美食广场", price: "人均MXN 120–220", priceCny: 65, note: "市中心灵魂夜市，现做脆芝士可丽饼（Marquesitas）、烤玉米与街头塔可云集", lat: 21.1610, lng: -86.8276 },
        { name: "El Fish Fritanga", query: "El Fish Fritanga, Zona Hotelera, Cancun, Mexico", type: "泻湖边平价海鲜塔可神店", price: "人均MXN 280–450", priceCny: 138, note: "酒店区难得不坑游客的口碑老店，木栈道上看日落吃炸鱼塔可与 Ceviche", lat: 21.0968, lng: -86.7669 },
        { name: "La Habichuela", query: "La Habichuela, Downtown Cancun, Mexico", type: "1977年玛雅花园传奇餐厅", price: "人均MXN 650–950", priceCny: 310, note: "坎昆最具历史底蕴的庭院餐厅，招牌椰奶咖喱大虾配米饭（Cocobichuela）驰名", lat: 21.1613, lng: -86.8261 },
        { name: "Navíos Mexican Fusion Seafood", query: "Navios Mexican Fusion Seafood, Zona Hotelera, Cancun, Mexico", type: "水上栈桥加勒比海鲜馆", price: "人均MXN 700–1,100", priceCny: 345, note: "架在尼楚普特泻湖水面上的浪漫木屋，炭烤章鱼与玛雅烤鱼品质极稳", lat: 21.0558, lng: -86.7810 },
        { name: "Tacos Rigo", query: "Tacos Rigo, Downtown Cancun, Mexico", type: "市中心深夜排队塔可老店", price: "人均MXN 120–200", priceCny: 60, note: "30余年本地口碑炭烤牛肉与旋转烤猪肉（Al Pastor）塔可，配自制辣酱绝佳", lat: 21.1642, lng: -86.8245 }
      ],
      tip: "酒店区 R1/R2 公交车 24 小时高频运行，仅需 MXN 12 即可往返市中心吃便宜十倍的地道美食；墨西哥餐厅习惯支付 10–15% 小费，结账前核对是否已含 Propina。"
    }
  },

  // 18. 乌斯怀亚（世界尽头） (Ushuaia, Argentina)
  ushuaia: {
    stay: {
      districts: [
        { name: "圣马丁大街与码头老城 (Av. San Martín)", tag: "首推 · 登船步行核心", why: "南极游轮码头、世界尽头博物馆与帝王蟹餐馆全在一条街，出行零接驳。" },
        { name: "马蒂亚尔山坡与阿莱尔塞自然保护区 (Cerro Alarkén / Martial)", tag: "雪山海峡全景", why: "高处森林俯瞰比格尔海峡与安第斯雪峰，静谧且极富世界尽头荒野感。" }
      ],
      avoid: "南半球夏季（11月–3月）是南极船季高峰，酒店与帝王蟹热门餐厅极早售罄，务必提前 2–3 个月锁房。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥1,100–2,200/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Antarctica Hostel", query: "Antarctica Hostel, Ushuaia, Argentina", area: "圣马丁大街北侧", priceCny: 320, priceHint: "约¥220–480", note: "极地探险者与背包客最爱的温暖木屋青旅，公共厨房与氛围极佳", lat: -54.8058, lng: -68.3065 },
        { tier: "舒适/连锁", name: "Albatros Hotel", query: "Albatros Hotel, Ushuaia, Argentina", area: "海港码头正对面", priceCny: 1350, priceHint: "约¥1,050–1,850", note: "距南极探险船码头步行3分钟的老牌四星，房间宽敞且位置无敌", lat: -54.8075, lng: -68.3037 },
        { tier: "口碑精品", name: "Los Cauquenes Resort & Spa", query: "Los Cauquenes Resort and Spa, Ushuaia, Argentina", area: "比格尔海峡私人海滩", priceCny: 2950, priceHint: "约¥2,300–4,200", note: "紧贴比格尔海峡水岸的奢华木石度假村，海景恒温户外按摩池直面雪山", lat: -54.8355, lng: -68.3536 },
        { tier: "传奇奢华", name: "Arakur Ushuaia Resort & Spa", query: "Arakur Ushuaia Resort and Spa, Ushuaia, Argentina", area: "阿莱尔塞自然保护区山顶", priceCny: 3650, priceHint: "约¥2,900–5,200", note: "立鼎世成员！悬于城市上方保护区之巅，无边恒温泳池俯瞰整条比格尔海峡", lat: -54.7878, lng: -68.2889 },
        { tier: "口碑精品", name: "Las Hayas Ushuaia Resort", query: "Las Hayas Ushuaia Resort, Ushuaia, Argentina", area: "马蒂亚尔冰川山脚", priceCny: 2150, priceHint: "约¥1,650–2,900", note: "被百年南极山毛榉林环绕的经典欧式森林度假馆，有免费班车往返市中心", lat: -54.7963, lng: -68.3324 }
      ]
    },
    food: {
      budgetText: "肉馅饼简餐 ¥65–120 · 帝王蟹/烤全羊正餐 ¥280–550",
      dishes: [
        { name: "火地岛活煮帝王蟹 (Centolla Fueguina)", price: "ARS 55,000–95,000", note: "比格尔海峡现捞南大洋帝王蟹，清蒸原味或芝士焗，肉质紧实鲜甜" },
        { name: "巴塔哥尼亚十字架炭烤羔羊 (Cordero Patagónico)", price: "ARS 28,000–45,000", note: "整只草原幼羊架于铁十字架上用山毛榉木慢烤数小时，外焦里嫩" },
        { name: "智利海鲈鱼与黑鳕 (Merluza Negra)", price: "ARS 32,000–52,000", note: "南大洋深海黑鳕鱼油脂如奶油般细腻，乌斯怀亚高端餐桌必点" }
      ],
      spots: [
        { name: "El Viejo Marino", query: "El Viejo Marino, Ushuaia, Argentina", type: "老船长传奇帝王蟹馆", price: "人均ARS 50,000–80,000", priceCny: 420, note: "乌斯怀亚最火的帝王蟹老店，水箱现挑活蟹称重现煮，开门前半小时排长队", lat: -54.8081, lng: -68.3082 },
        { name: "Kuar 1900", query: "Kuar 1900, Ushuaia, Argentina", type: "比格尔海峡海景牛排蟹馆", price: "人均ARS 45,000–70,000", priceCny: 360, note: "落地窗正对海峡灯影，主打烤羔羊、黑鳕鱼与高水准门多萨马尔贝克红酒", lat: -54.8017, lng: -68.2943 },
        { name: "La Estancia", query: "La Estancia, Av. San Martin, Ushuaia, Argentina", type: "火地岛炭烤全羊老字号", price: "人均ARS 35,000–55,000", priceCny: 280, note: "橱窗里熊熊炭火铁架烤全羊极其诱人，巴塔哥尼亚烤肉自助与单点俱佳", lat: -54.8068, lng: -68.3046 },
        { name: "Ramos Generales El Almacén", query: "Ramos Generales El Almacen, Ushuaia, Argentina", type: "百年杂货铺复古咖啡馆", price: "人均ARS 12,000–25,000", priceCny: 120, note: "1913年历史老建筑，满墙古董与极地文献，吃现烤肉馅饼与法式早午餐", lat: -54.8077, lng: -68.3042 },
        { name: "Kalma Restó", query: "Kalma Resto, Ushuaia, Argentina", type: "世界尽头精致创意料理", price: "人均ARS 65,000–95,000", priceCny: 520, note: "乌斯怀亚顶级品鉴菜单餐厅，将南极海藻、帝王蟹与当地浆果演绎出米其林水准", lat: -54.8059, lng: -68.3016 }
      ],
      tip: "乌斯怀亚气候一日四季，即便盛夏也需备防风冲锋衣；El Viejo Marino 拒绝预约且常年爆满，建议晚上 19:30 开门前 30 分钟提前去排队。"
    }
  },

  // 19. 霍巴特（塔斯马尼亚） (Hobart, Australia)
  hobart: {
    stay: {
      districts: [
        { name: "萨拉曼卡广场与炮台角 (Salamanca Place & Battery Point)", tag: "首推 · 砂岩海港风情", why: "1830年代砂岩老仓库、周六萨拉曼卡集市与维多利亚木屋巷弄全在步行圈。" },
        { name: "苏利文湾码头区 (Waterfront / Sullivans Cove)", tag: "海港极简奢华", why: "下楼即出海去 MONA 美术馆的渡轮码头、海鲜船档与顶流海港设计酒店。" }
      ],
      avoid: "塔斯马尼亚冬季（6–8月）及周六萨拉曼卡集市周末酒店紧俏，自驾游客注意市中心老区路边车位紧张，订房时确认是否含停车位。",
      priceTiers: { budget: "¥480–820/晚", mid: "¥1,250–2,200/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Montacute Boutique Bunkhouse", query: "Montacute Boutique Bunkhouse, Battery Point, Hobart, Australia", area: "炮台角历史街区", priceCny: 360, priceHint: "约¥240–520", note: "1888年维多利亚红砖洋房改建的精品青旅，被誉为全澳最美背包客栈之一", lat: -42.8886, lng: 147.3338 },
        { tier: "舒适/连锁", name: "Vibe Hotel Hobart", query: "Vibe Hotel Hobart, Hobart, Australia", area: "霍巴特市中心", priceCny: 1180, priceHint: "约¥920–1,550", note: "步行8分钟到码头的新锐现代设计四星，高楼层可望惠灵顿山与德文特河", lat: -42.8808, lng: 147.3292 },
        { tier: "口碑精品", name: "The Henry Jones Art Hotel", query: "The Henry Jones Art Hotel, Hobart, Australia", area: "霍巴特海滨码头", priceCny: 2250, priceHint: "约¥1,750–3,100", note: "1820年代果酱工厂砂岩遗址改建的澳洲第一家艺术酒店，馆藏400余件塔州艺术品", lat: -42.8819, lng: 147.3340 },
        { tier: "口碑精品", name: "MACq 01 Hotel", query: "MACq 01 Hotel, Macquarie Wharf, Hobart, Australia", area: "麦夸里海滨码头", priceCny: 2450, priceHint: "约¥1,950–3,400", note: "全球独特的“故事主题奢华酒店”，每间房对应一位塔斯马尼亚传奇人物", lat: -42.8825, lng: 147.3358 },
        { tier: "传奇奢华", name: "The Tasman A Luxury Collection Hotel Hobart", query: "The Tasman A Luxury Collection Hotel, Hobart, Australia", area: "国会广场与萨拉曼卡旁", priceCny: 3150, priceHint: "约¥2,500–4,500", note: "融合1840年代乔治亚式建筑、装饰艺术翼与现代玻璃楼的霍巴特奢华天花板", lat: -42.8854, lng: 147.3316 }
      ]
    },
    food: {
      budgetText: "扇贝派/炸鱼薯条 ¥75–130 · 塔州海鲜与现代澳餐 ¥260–520",
      dishes: [
        { name: "塔斯马尼亚咖喱扇贝派 (Curried Scallop Pie)", price: "AUD 10–14", note: "塔州国民烘焙名物：酥脆千层派皮包裹肥美鲜扇贝与温和微甜咖喱奶油酱" },
        { name: "布鲁尼岛生蚝与塔州岩龙虾 (Tasmanian Oysters & Crayfish)", price: "AUD 28–95", note: "南大洋冷水海域孕育的太平洋生蚝与红岩龙虾，海水咸鲜回甘极强" },
        { name: "塔斯马尼亚草饲和牛与三文鱼", price: "AUD 38–68", note: "零污染岛屿牧场出品，配塔州凉爽气候黑皮诺（Pinot Noir）绝配" }
      ],
      spots: [
        { name: "Mures Lower Deck", query: "Mures Lower Deck, Victoria Dock, Hobart, Australia", type: "维多利亚码头渔船海鲜食堂", price: "人均AUD 25–42", priceCny: 160, note: "家族渔业直营，现炸蓝眼鳕鱼薯条、海鲜浓汤与塔州鲜生蚝全城人气王", lat: -42.8828, lng: 147.3327 },
        { name: "Jackman & McRoss", query: "Jackman and McRoss, Battery Point, Hobart, Australia", type: "炮台角传奇手工烘焙坊", price: "人均AUD 15–25", priceCny: 95, note: "霍巴特最著名的社区面包房，咖喱扇贝派、羊排派与丹麦酥每天清晨热销", lat: -42.8891, lng: 147.3347 },
        { name: "Dier Makr", query: "Dier Makr, Collins Street, Hobart, Australia", type: "澳洲先锋风土自然酒餐厅", price: "人均AUD 130–180", priceCny: 730, note: "全澳最受推崇的小型品鉴餐厅之一，每日按塔州渔农直供食材现定菜单", lat: -42.8832, lng: 147.3268 },
        { name: "Aloft Restaurant", query: "Aloft Restaurant, Brooke Street Pier, Hobart, Australia", type: "浮桥顶层现代海港料理", price: "人均AUD 95–140", priceCny: 550, note: "坐落布鲁克街水上浮桥顶楼，俯瞰码头全景享用泛亚灵感塔州海鲜", lat: -42.8842, lng: 147.3333 },
        { name: "Salamanca Market", query: "Salamanca Market, Hobart, Australia", type: "澳洲第一周六户外大市集", price: "人均AUD 15–30", priceCny: 105, note: "每周六上午8:30–15:00盛大开市，300+摊位集齐熏衣草蜂蜜、生蚝与热扇贝派", lat: -42.8869, lng: 147.3324 }
      ],
      tip: "霍巴特拥有全澳密度最高的顶级凉爽气候葡萄酒庄与威士忌酒厂（如 Lark Distillery），周六留出半天逛 Salamanca Market，周日早晨则可去 Farm Gate Market。"
    }
  },

  // 20. 武汉 (Wuhan, China)
  wuhan: {
    stay: {
      districts: [
        { name: "江汉路与黎黄陂路 (汉口老租界)", tag: "首推 · 过早漫步核心", why: "百年欧陆老洋房、江汉关钟楼、咸安坊与最密地道过早老街全在步行圈。" },
        { name: "昙华林与粮道街 (武昌老城)", tag: "黄鹤楼文化圈", why: "步行即达黄鹤楼、湖北省博物馆顺路，清晨去粮道街与大成路过早超方便。" },
        { name: "东湖风景区与楚河汉街", tag: "绿道湖景舒适", why: "紧邻亚洲最大城中湖东湖绿道与省博，环境清幽且高端酒店集中。" }
      ],
      avoid: "武汉分汉口、武昌、汉阳三镇，早晚高峰跨江大桥极易堵车，住地铁 1/2/4/7 号线换乘站旁能省下大量跨江通勤时间。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥420–850/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "武汉晴川假日酒店", query: "Holiday Inn Riverside Wuhan, Hanyang, Wuhan, China", area: "汉阳晴川阁长江边", priceCny: 460, priceHint: "约¥380–620", note: "老牌性价比一线江景酒店，正对长江大桥与黄鹤楼夜景绝佳", lat: 30.5567, lng: 114.2856 },
        { tier: "舒适/连锁", name: "武汉江汉路步行街亚朵S酒店", query: "Atour S Hotel Jianghan Road, Wuhan, China", area: "江汉路历史街区", priceCny: 520, priceHint: "约¥420–680", note: "紧邻地铁与老汉口美食街，设计温润干净且夜宵过早选择无穷", lat: 30.5806, lng: 114.2886 },
        { tier: "口碑精品", name: "武汉风貌安坻酒店", query: "Anandi Hotel Wuhan, Jianghan Road, Wuhan, China", area: "江汉路历史建筑", priceCny: 880, priceHint: "约¥720–1,180", note: "1930年代汉口历史风貌老楼改造的艺术设计酒店，质感与美学出众", lat: 30.5791, lng: 114.2901 },
        { tier: "传奇奢华", name: "武汉费尔蒙酒店", query: "Fairmont Wuhan, Jianghan District, Wuhan, China", area: "汉口CBD泛海", priceCny: 1380, priceHint: "约¥1,150–1,850", note: "华中奢华酒店标杆，复古装饰艺术风大堂与高空泳池极具腔调", lat: 30.6012, lng: 114.2423 },
        { tier: "传奇奢华", name: "武汉东湖宾馆", query: "Wuhan East Lake Hotel, Wuchang, Wuhan, China", area: "东湖梅岭半岛", priceCny: 1150, priceHint: "约¥950–1,650", note: "“湖北中南海”国宾级园林传奇，独占东湖浩渺湖岸线与百年古木幽境", lat: 30.5522, lng: 114.3746 }
      ]
    },
    food: {
      budgetText: "过早碳水盛宴 ¥15–35 · 湖北菜/小龙虾正餐 ¥90–180",
      dishes: [
        { name: "武汉热干面配蛋酒", price: "¥6–12", note: "碱水面弹牙裹满香浓黑芝麻酱与萝卜丁，趁热拌开配一碗米酒蛋花" },
        { name: "三鲜豆皮与重油烧梅", price: "¥10–18", note: "绿豆米浆蛋皮煎脆包入糯米鲜肉香菇笋丁，武汉人过早的硬核王者" },
        { name: "排骨藕汤与油焖大虾", price: "¥68–168", note: "洪湖粉藕煨出拉丝粉糯奶白汤；春夏必吃潜江油焖与蒜蓉小龙虾" }
      ],
      spots: [
        { name: "山海关路过早一条街", query: "Shanhaiguan Road, Jiang'an District, Wuhan, China", type: "老汉口碳水过早圣地", price: "人均¥20–35", priceCny: 28, note: "李记鸡冠饺、汪记鲜鱼糊汤粉、毛氏汽水包与双黄牛肉面一站吃撑", lat: 30.6025, lng: 114.3065 },
        { name: "严老幺烧麦", query: "Yan Laoyao Shaomai, Qianjin 4th Road, Wuhan, China", type: "老汉口三鲜豆皮与重油烧梅", price: "人均¥18–30", priceCny: 24, note: "前进四路常年排长队的现象级老店，现煎金黄三鲜豆皮与胡椒重油烧麦一绝", lat: 30.5818, lng: 114.2839 },
        { name: "粮道街美食街", query: "Liangdao Street, Wuchang, Wuhan, China", type: "武昌人气过早与小吃街", price: "人均¥25–45", priceCny: 35, note: "赵师傅油饼包烧麦、天天红油赵师傅热干面与覃肥叔桂林米粉齐聚", lat: 30.5494, lng: 114.3046 },
        { name: "肥肥虾庄（江汉路总店）", query: "Feifei Xiazhuang, Jianghan Road, Wuhan, China", type: "武汉小龙虾地标大馆", price: "人均¥130–180", priceCny: 155, note: "武汉夜宵代表，招牌油焖大虾、蒸虾配凉面与毛豆，夏夜人气爆棚", lat: 30.5811, lng: 114.2896 },
        { name: "湖滨客舍", query: "Hubin Keshe, East Lake, Wuhan, China", type: "东湖畔黑珍珠精致楚菜", price: "人均¥220–350", priceCny: 280, note: "东湖听涛水岸园林，鱼头泡饭、铫子煨藕汤与清蒸武昌鱼诠释精致湖北菜", lat: 30.5628, lng: 114.3663 }
      ],
      tip: "武汉“过早”黄金时间是早上 7:00–10:30，许多传奇小店中午即收摊；避开过度商业化的户部巷，改去山海关路、大成路或水塔街才最地道。"
    }
  },

  // 21. 伊犁（伊宁） (Yili, China)
  yili: {
    stay: {
      districts: [
        { name: "六星街历史街区", tag: "首推 · 多民族蓝白慢生活", why: "1930年代六角形放射状老城，手风琴博物馆、手工冰淇淋与庭院民宿满街飘香。" },
        { name: "喀赞其民俗旅游区与汉人街", tag: "维吾尔蓝墙老城", why: "“伊犁蓝”雕花木门庭院与老字号手抓饭、烤包子最集中，极具西域烟火气。" },
        { name: "伊宁伊犁河畔与开发区", tag: "宽敞现代自驾便利", why: "马路宽阔停车免费方便，适合作为次日出发赛里木湖、喀拉峻或独库公路的大本营。" }
      ],
      avoid: "伊犁旺季（6–8月草原花海季）酒店与包车价格成倍上涨且一房难求，至少提前 3–4 周订房；注意新疆与内地有 2 小时时差，晚上 9 点天仍大亮。",
      priceTiers: { budget: "¥180–350/晚", mid: "¥500–980/晚", luxury: "¥1,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "伊宁丝路之光青年旅舍", query: "Silk Road Youth Hostel, Yining, Xinjiang, China", area: "六星街附近", priceCny: 160, priceHint: "约¥100–240", note: "拼车去赛里木湖与夏塔的独行侠集散地，院落干净氛围友善", lat: 43.9195, lng: 81.3342 },
        { tier: "舒适/连锁", name: "伊宁州宾馆", query: "Yili Prefecture Guesthouse, Yining, Xinjiang, China", area: "斯大林街绿荫中心", priceCny: 540, priceHint: "约¥420–720", note: "始建于1950年代的园林式老牌国宾馆，古树参天且位置居中", lat: 43.9142, lng: 81.3210 },
        { tier: "口碑精品", name: "伊宁六星街万森民宿", query: "Liuxing Street Boutique Homestay, Yining, Xinjiang, China", area: "六星街内院", priceCny: 720, priceHint: "约¥560–980", note: "保留传统俄式与维吾尔花院格局的高颜值花园民宿，步出即美食巷", lat: 43.9182, lng: 81.3358 },
        { tier: "口碑精品", name: "伊宁伊犁河酒店", query: "Yili River Hotel, Yining, Xinjiang, China", area: "伊犁河大桥北岸", priceCny: 880, priceHint: "约¥680–1,200", note: "直面伊犁河日落晚霞的舒适高端酒店，自驾停车与设施在伊宁名列前茅", lat: 43.8842, lng: 81.3198 },
        { tier: "传奇奢华", name: "伊宁洲际酒店", query: "InterContinental Yining, Yining, Xinjiang, China", area: "伊犁河新区滨河大道", priceCny: 1580, priceHint: "约¥1,250–2,300", note: "伊犁河谷国际顶级奢华地标，融合天山草原艺术美学与高标恒温泳池", lat: 43.8904, lng: 81.2985 }
      ]
    },
    food: {
      budgetText: "拉条子/烤包子 ¥25–50 · 铜锅手抓肉/熏马肠 ¥90–180",
      dishes: [
        { name: "伊犁手抓肉与熏马肠纳仁", price: "¥88–148/份", note: "天山优质羊羔肉清水慢煮蘸皮牙子盐水，以及哈萨克风干熏马肉拌宽面" },
        { name: "伊宁手工蓝莓奶渣冰淇淋", price: "¥15–28", note: "纯伊犁鲜牛奶手工现打，配黑加仑果酱、蜂蜜与核桃碎，奶香醇厚不腻" },
        { name: "炭火烤包子与缸子肉", price: "¥5–35", note: "馕坑现贴外酥爆汁羊肉洋葱包子，配搪瓷缸清炖羊腩胡萝卜汤" }
      ],
      spots: [
        { name: "古兰丹姆百年手工冰淇淋", query: "Gulandam Ice Cream, Liuxing Street, Yining, Xinjiang, China", type: "六星街现象级冰淇淋小院", price: "人均¥20–35", priceCny: 28, note: "六星街必打卡蓝白花园，纯鲜奶冰淇淋自助加十余种新疆干果与树莓酱", lat: 43.9189, lng: 81.3351 },
        { name: "汉人街美食巴扎", query: "Hanren Street Food Bazaar, Yining, Xinjiang, China", type: "老城烟火地道美食街", price: "人均¥35–65", priceCny: 48, note: "烤鹅蛋、面肺子、米肠子、玛仁糖与金黄抓饭，伊宁最鲜活的市井味蕾", lat: 43.9045, lng: 81.3248 },
        { name: "苏兰琪尔餐厅", query: "Sulanqier Restaurant, Yining, Xinjiang, China", type: "本地人最爱清真大馆", price: "人均¥75–120", priceCny: 95, note: "宫殿般精致维吾尔装潢，薄皮包子、烤羊排与木瓜奶疙瘩水准极高", lat: 43.9132, lng: 81.3186 },
        { name: "马有布烤肉王", query: "Ma Youbu Roast Meat, Yining, Xinjiang, China", type: "伊宁老牌红柳烤肉馆", price: "人均¥65–105", priceCny: 85, note: "选用伊犁本地嫩羊现切现穿，肥瘦相间炭火烤至焦香，配卡瓦斯大口畅饮", lat: 43.9163, lng: 81.3278 },
        { name: "艾孜木餐厅", query: "Aizimu Restaurant, Kazanqi, Yining, Xinjiang, China", type: "喀赞其手抓饭老字号", price: "人均¥45–75", priceCny: 58, note: "羊油黄萝卜焖出油亮甘甜的碎肉抓饭与羊腿抓饭，配爽口皮辣红绝佳", lat: 43.9019, lng: 81.3304 }
      ],
      tip: "伊宁餐饮分量极大，点菜循序渐进勿浪费；六星街傍晚 7–10 点气氛最迷人，吃完手抓肉顺路买杯自酿蜂蜜格瓦斯（Kvass）解腻。"
    }
  },

  // 22. 广岛 (Hiroshima, Japan)
  hiroshima: {
    stay: {
      districts: [
        { name: "纸屋町与八丁堀 (Kamiyacho & Hatchobori)", tag: "首推 · 和平公园步行圈", why: "广岛核心商业美食轴线，步行即达原爆圆顶、和平纪念公园与本通商店街。" },
        { name: "广岛站周边 (Hiroshima Station)", tag: "新干线与宫岛最省心", why: "山阳新干线及直达宫岛口 JR 列车起点，拖大行李最方便且酒店新而平价。" }
      ],
      avoid: "广岛路面电车极其便利但班次慢，若重点是当日往返宫岛与尾道，住广岛站附近能每天节省 30 分钟换乘。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥680–1,300/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Knot Hiroshima", query: "The Knot Hiroshima, Hiroshima, Japan", area: "和平大道核心", priceCny: 460, priceHint: "约¥340–650", note: "极简高颜值设计精品酒店，顶层露台酒吧直望和平公园与城市夜景", lat: 34.3894, lng: 132.4547 },
        { tier: "舒适/连锁", name: "Hotel Granvia Hiroshima", query: "Hotel Granvia Hiroshima, Hiroshima, Japan", area: "广岛站北口直连", priceCny: 820, priceHint: "约¥650–1,120", note: "JR西日本直营，与新干线闸口无缝相连，雨天零步行体验极佳", lat: 34.3982, lng: 132.4756 },
        { tier: "口碑精品", name: "Mitsui Garden Hotel Hiroshima", query: "Mitsui Garden Hotel Hiroshima, Hiroshima, Japan", area: "和平大道林荫旁", priceCny: 780, priceHint: "约¥600–1,080", note: "高层海港视野餐厅与优质睡眠寝具闻名，步行可达本通与和平公园", lat: 34.3892, lng: 132.4581 },
        { tier: "传奇奢华", name: "Sheraton Grand Hiroshima Hotel", query: "Sheraton Grand Hiroshima Hotel, Hiroshima, Japan", area: "广岛站东侧直通", priceCny: 1680, priceHint: "约¥1,350–2,350", note: "紧贴新干线站台的广岛高配五星，客房阔绰并带恒温室内泳池与行政酒廊", lat: 34.3985, lng: 132.4773 },
        { tier: "传奇奢华", name: "Hilton Hiroshima", query: "Hilton Hiroshima, Hiroshima, Japan", area: "富士见町核心", priceCny: 1550, priceHint: "约¥1,200–2,150", note: "2022年全新落成的广岛顶级现代五星，设施崭新且靠近餐饮繁华区", lat: 34.3869, lng: 132.4638 }
      ]
    },
    food: {
      budgetText: "广岛烧/沾面 ¥55–100 · 濑户内牡蛎海鲜料理 ¥180–360",
      dishes: [
        { name: "广岛烧 (Hiroshima Okonomiyaki)", price: "¥1,000–1,600", note: "与大阪烧完全不同：薄面皮层叠大量卷心菜、豆芽、五花肉、炒面与煎蛋" },
        { name: "濑户内现烤肥牡蛎 (Hiroshima Oysters)", price: "¥1,500–3,000", note: "日本最大牡蛎产地，肉质肥厚爆浆，生食、炭烤或酥炸皆鲜甜无腥" },
        { name: "广岛无汤担担面 (Shirunashi Tantanmen)", price: "¥750–1,050", note: "广岛人热爱的灵魂面食：浓郁花椒麻香肉末拌劲道细面，吃完加白饭拌酱" }
      ],
      spots: [
        { name: "Okonomimura", query: "Okonomimura, Shintenchi, Hiroshima, Japan", type: "四层楼广岛烧主题大厦", price: "人均¥1,200–1,800", priceCny: 72, note: "20余家铁板烧摊位云集一栋楼，坐吧台看师傅现场堆叠巨塔广岛烧", lat: 34.3917, lng: 132.4622 },
        { name: "Nagataya", query: "Nagataya, Otemachi, Hiroshima, Japan", type: "和平公园旁排队广岛烧名店", price: "人均¥1,300–2,000", priceCny: 78, note: "紧邻原爆圆顶，用特制 Otafuku 酱与饱满葱山著称，口感层次极佳", lat: 34.3944, lng: 132.4557 },
        { name: "Ekohiiki", query: "Ekohiiki, Hiroshima, Japan", type: "本地人气炭烤牡蛎居酒屋", price: "人均¥3,000–4,800", priceCny: 185, note: "专注广岛县产顶级生蚝、海胆烤牛肉与濑户内海刺身，清酒选择丰富", lat: 34.3905, lng: 132.4629 },
        { name: "Kunimax", query: "Kunimax, Hatchobori, Hiroshima, Japan", type: "广岛无汤担担面鼻祖", price: "人均¥850–1,200", priceCny: 48, note: "八丁堀口碑排队神店，四川青花椒麻香扑鼻，必点半熟温泉蛋拌饭", lat: 34.3951, lng: 132.4648 },
        { name: "Kanawa", query: "Kanawa Oyster Boat, Hiroshima, Japan", type: "1867年浮船牡蛎料理传奇", price: "人均¥6,000–10,000", priceCny: 380, note: "停泊在元安川平和公园旁的水上牡蛎船，百年名门品尝精致全牡蛎怀石", lat: 34.3906, lng: 132.4508 }
      ],
      tip: "广岛牡蛎每年 11 月至次年 3 月最为肥美；在广岛站二楼 ekie 美食街也有多家广岛烧名店（如丽ちゃん、みっちゃん），赶新干线也能轻松吃到。"
    }
  },

  // 23. 箱根 (Hakone, Japan)
  hakone: {
    stay: {
      districts: [
        { name: "强罗温泉 (Gora)", tag: "首推 · 山顶换乘核", why: "箱根登山电车与缆车换乘中枢，顶级温泉旅馆云集且泉质乳白硫磺最地道。" },
        { name: "箱根汤本 (Hakone-Yumoto)", tag: "交通门户便捷", why: "小田急浪漫特快直达终点，温泉老街食肆最多，拖大箱子无需再倒山路。" },
        { name: "仙石原与芦之湖畔 (Sengokuhara & Lake Ashi)", tag: "美术馆与富士山景", why: "芒草草原、玻璃之森与波拉美术馆环绕，私密隐逸且可远眺富士山。" }
      ],
      avoid: "箱根山路盘旋且 18:00 后多数餐饮店关门极早，强烈建议预订“一泊二食”（含怀石晚餐与日式早餐）的温泉旅馆，否则夜间很难觅食。",
      priceTiers: { budget: "¥520–950/晚", mid: "¥1,600–3,200/晚", luxury: "¥4,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Emblem Flow Hakone", query: "Emblem Flow Hakone, Gora, Hakone, Japan", area: "强罗站步行1分钟", priceCny: 620, priceHint: "约¥450–920", note: "时尚简约设计旅宿与青旅，直接引入大涌谷天然源泉挂流温泉", lat: 35.2509, lng: 139.0485 },
        { tier: "舒适/连锁", name: "Hakone Yutowa", query: "Hakone Yutowa, Gora, Hakone, Japan", area: "强罗核心", priceCny: 1750, priceHint: "约¥1,350–2,400", note: "含自助餐、饮品畅饮与绝美图书足汤中庭的高性价比现代温泉度假馆", lat: 35.2504, lng: 139.0457 },
        { tier: "口碑精品", name: "Hakone Ginyu", query: "Hakone Ginyu, Miyanoshita, Hakone, Japan", area: "宫之下溪谷悬崖", priceCny: 4200, priceHint: "约¥3,500–5,800", note: "全箱根最难订的传奇温泉旅馆，无边露天温泉阳台直面绝美早川溪谷", lat: 35.2431, lng: 139.0609 },
        { tier: "传奇奢华", name: "Gora Kadan", query: "Gora Kadan, Gora, Hakone, Japan", area: "强罗旧皇族别邸", priceCny: 7200, priceHint: "约¥5,800–10,500", note: "旧闲院宫别邸改建的罗莱夏朵日本顶奢温泉天花板，柱廊与怀石极尽风雅", lat: 35.2484, lng: 139.0510 },
        { tier: "传奇奢华", name: "Fujiya Hotel", query: "Fujiya Hotel, Miyanoshita, Hakone, Japan", area: "宫之下历史核心", priceCny: 3400, priceHint: "约¥2,600–4,800", note: "1878年创立的日本经典老牌西式皇室地标酒店，卓别林与列侬曾下榻", lat: 35.2448, lng: 139.0581 }
      ]
    },
    food: {
      budgetText: "荞麦面/温泉小吃 ¥70–130 · 怀石料理/炸猪排 ¥220–550",
      dishes: [
        { name: "大涌谷黑鸡蛋 (Kuro-Tamago)", price: "¥500/4枚", note: "火山地热温泉池煮熟，硫磺铁质令蛋壳漆黑，相传吃一颗延寿七年" },
        { name: "箱根山泉手工荞麦面 (Hakone Soba)", price: "¥1,300–2,200", note: "以箱根涌泉石磨现打，佐樱花虾天妇罗与自然薯山药泥清香爽滑" },
        { name: "强罗银豆腐炸猪排锅 (Tofu Katsuni)", price: "¥1,600–2,300", note: "强罗独创灵魂美食：嫩豆腐夹碎猪肉酥炸后入铁锅洋葱滑蛋甜酱油焖煮" }
      ],
      spots: [
        { name: "Tamura Ginkatsutei", query: "Tamura Ginkatsutei, Gora, Hakone, Japan", type: "强罗第一豆腐猪排老铺", price: "人均¥1,800–2,600", priceCny: 105, note: "田村银胜亭总店，箱根排队王，招牌豆腐炸猪排定食烫口鲜甜极度下饭", lat: 35.2506, lng: 139.0468 },
        { name: "Hatsuhana Soba", query: "Hatsuhana Soba, Hakone-Yumoto, Hakone, Japan", type: "1934年自然薯荞麦面传奇", price: "人均¥1,500–2,400", priceCny: 95, note: "不加一滴水、仅用天然山药泥与鸡蛋揉面的绝活，清溪水车旁品面超惬意", lat: 35.2317, lng: 139.1018 },
        { name: "Bakery & Table Hakone", query: "Bakery and Table Hakone, Moto-Hakone, Hakone, Japan", type: "芦之湖一线足汤烘焙馆", price: "人均¥1,200–2,000", priceCny: 76, note: "一楼泡着温泉足汤看海盗船游湖，必吃整颗温泉蛋咖喱面包", lat: 35.2028, lng: 139.0310 },
        { name: "Naraya Cafe", query: "Naraya Cafe, Miyanoshita, Hakone, Japan", type: "三百年旅馆旧址足汤咖啡", price: "人均¥900–1,600", priceCny: 60, note: "宫之下站旁极具文艺气息的旧木屋，边泡免费天然足汤边吃葫芦造型最中饼", lat: 35.2442, lng: 139.0604 },
        { name: "Owakudani Kurotamago Kan", query: "Owakudani Kurotamago Kan, Hakone, Japan", type: "火山口黑鸡蛋直营店", price: "人均¥500–1,200", priceCny: 42, note: "大涌谷硫磺烟雾缭绕间趁热剥开刚出锅的黑鸡蛋，配黑火山冰淇淋打卡", lat: 35.2423, lng: 139.0200 }
      ],
      tip: "购买 2 日或 3 日“箱根周游券（Hakone Freepass）”可无限次搭乘登山电车、缆车、海盗船与巴士；汤本与强罗站之间可利用“箱根行李寄送服务”直达酒店空手逛。"
    }
  },

  // 24. 庆州 (Gyeongju, South Korea)
  gyeongju: {
    stay: {
      districts: [
        { name: "皇理团路与大陵苑核心 (Hwangnidan-gil)", tag: "首推 · 古坟韩屋漫步", why: "新罗千年王陵、瞻星台与最潮韩屋咖啡美食街近在咫尺，夜间逛东宫月池极便。" },
        { name: "普门观光园区 (Bomun Lake Resort)", tag: "湖景高端度假", why: "距市区约 15 分钟车程，春季环湖樱花大道绝美，大型国际五星酒店集中。" }
      ],
      avoid: "KTX 庆州站（原新庆州站）位于城外 20 分钟车程处，周边荒凉无景点，务必进城住皇理团路或普门湖。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥620–1,250/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Blueboat Hostel Gyeongju", query: "Blueboat Hostel Gyeongju, Gyeongju, South Korea", area: "庆州老城中心", priceCny: 220, priceHint: "约¥150–320", note: "干净清新且极其贴心的口碑青旅，步行可达大陵苑与高速巴士站", lat: 35.8404, lng: 129.2124 },
        { tier: "舒适/连锁", name: "Lahan Select Gyeongju", query: "Lahan Select Gyeongju, Bomun Lake, Gyeongju, South Korea", area: "普门湖一线湖景", priceCny: 1080, priceHint: "约¥850–1,550", note: "坐拥普门湖绝佳视角的现代度假五星，馆内书店咖啡馆颜值极高", lat: 35.8473, lng: 129.2865 },
        { tier: "口碑精品", name: "Hwangnamguan Hanok Village", query: "Hwangnamguan Hanok Village, Gyeongju, South Korea", area: "皇理团路南端", priceCny: 720, priceHint: "约¥560–980", note: "传统瓦顶韩屋庭院客房，温润木构地暖与韩服拍照体验极佳", lat: 35.8342, lng: 129.2089 },
        { tier: "口碑精品", name: "Hilton Gyeongju", query: "Hilton Gyeongju, Bomun, Gyeongju, South Korea", area: "普门湖畔公园旁", priceCny: 1380, priceHint: "约¥1,080–1,950", note: "紧邻禹洋美术馆的老牌国际五星，春季推窗即漫天普门樱花", lat: 35.8403, lng: 129.2856 },
        { tier: "传奇奢华", name: "Ragung Hotel", query: "Ragung Hotel, Bomun, Gyeongju, South Korea", area: "新罗千年公园旁", priceCny: 1950, priceHint: "约¥1,550–2,800", note: "韩国首座独栋庭院传统宫廷韩屋酒店，每栋附设露天温泉泡池", lat: 35.8364, lng: 129.2974 }
      ]
    },
    food: {
      budgetText: "紫菜包饭/皇南饼 ¥35–70 · 韩式包饭定食/韩牛 ¥120–280",
      dishes: [
        { name: "庆州菜包饭定食 (Ssambap)", price: "₩15,000–22,000", note: "满桌二十余碟精致小菜配辣炒五花肉、大酱汤与鲜嫩有机包菜叶" },
        { name: "教洞蛋丝紫菜包饭 (Gyori Gimbap)", price: "₩11,000/2条", note: "庆州国民名物，馅料超过八成全是香嫩切丝鸡蛋皮，清爽上头" },
        { name: "皇南红豆饼与十元芝士饼", price: "₩1,200–3,000", note: "1939年传承手工薄皮满馅红豆饼，以及皇理团路爆火的拉丝十元硬币饼" }
      ],
      spots: [
        { name: "Gyori Gimbap", query: "Gyori Gimbap, Gyochon Village, Gyeongju, South Korea", type: "庆州第一蛋丝紫菜包饭", price: "人均₩10,000–14,000", priceCny: 62, note: "校村韩屋村总店，满口金黄蛋丝包饭配暖胃宴会面，早到免大排长龙", lat: 35.8292, lng: 129.2144 },
        { name: "Hwangnam Bread", query: "Hwangnam Bread, Gyeongju, South Korea", type: "1939年庆州红豆饼总本店", price: "人均₩12,000–24,000", priceCny: 85, note: "全韩唯一手工现烤老铺，精选韩国产红豆现熬不齁甜，必带手信", lat: 35.8422, lng: 129.2130 },
        { name: "Yoseokgung 1779", query: "Yoseokgung 1779, Gyochon Village, Gyeongju, South Korea", type: "崔氏富豪百年韩屋宫廷宴", price: "人均₩60,000–90,000", priceCny: 380, note: "庆州名门崔富人家古宅改建，全韩顶流传统韩定食怀石体验，须提前预约", lat: 35.8294, lng: 129.2156 },
        { name: "Byeolchaeban Gyodong Ssambap", query: "Byeolchaeban Gyodong Ssambap, Gyeongju, South Korea", type: "大陵苑旁口碑菜包饭大馆", price: "人均₩18,000–26,000", priceCny: 112, note: "韩牛包饭与鸭肉包饭满桌丰盛，古宅氛围与米饭香气极具庆州特色", lat: 35.8380, lng: 129.2117 },
        { name: "Hyanghwa Jeong", query: "Hyanghwa Jeong, Hwangnidan-gil, Gyeongju, South Korea", type: "皇理团路爆火泥蚶拌饭馆", price: "人均₩16,000–24,000", priceCny: 102, note: "满满铺满半盘鲜嫩泥蚶的韩式拌饭配酥脆海鲜葱饼，颜值味觉双在线", lat: 35.8369, lng: 129.2099 }
      ],
      tip: "庆州老城核心非常平缓，租一辆自行车或步行串联大陵苑、瞻星台、月精桥与东宫月池夜景最舒服；去郊区佛国寺与石窟庵可乘 10/11 路环线公交。"
    }
  },

  // 25. 乌代浦尔 (Udaipur, India)
  udaipur: {
    stay: {
      districts: [
        { name: "皮丘拉湖东岸老城 (Old City / Gangaur Ghat)", tag: "首推 · 宫殿湖景核心", why: "紧邻城市宫殿与甘高尔码头，大量百年拉贾斯坦 Haveli 庭院旅馆与屋顶餐厅云集。" },
        { name: "皮丘拉湖西岸阿姆布莱与哈努曼码头 (Ambavgarh & Hanuman Ghat)", tag: "对望宫殿全景", why: "隔湖正望城市宫殿与白色湖宫日落倒影，车可直达且比老城小巷清静。" }
      ],
      avoid: "老城核心窄巷机动车无法驶入，大件行李需乘突突车在巷口下车步行，预订 Haveli 酒店前可提前请店方安排行李员接应。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥520–1,150/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Udaipur", query: "Zostel Udaipur, Udaipur, Rajasthan, India", area: "皮丘拉湖西岸高地", priceCny: 140, priceHint: "约¥95–210", note: "拥有全乌代浦尔最惊艳平价天台的背包客青旅，直面湖面与城市宫殿", lat: 24.5812, lng: 73.6805 },
        { tier: "舒适/连锁", name: "Jagat Niwas Palace", query: "Jagat Niwas Palace, Lal Ghat, Udaipur, India", area: "拉尔码头水岸", priceCny: 880, priceHint: "约¥680–1,250", note: "17世纪拉贾斯坦贵族老宅改建，临水雕花拱窗（Jharokha）直望湖宫", lat: 24.5800, lng: 73.6819 },
        { tier: "口碑精品", name: "RAAS Devigarh", query: "RAAS Devigarh, Delwara, Udaipur, India", area: "德尔瓦拉古堡山谷", priceCny: 2950, priceHint: "约¥2,300–4,200", note: "距城40分钟的18世纪山巅宫殿改建，极简白色大理石与古堡美学震撼世界", lat: 24.7776, lng: 73.7393 },
        { tier: "传奇奢华", name: "Taj Lake Palace", query: "Taj Lake Palace, Pichola Lake, Udaipur, India", area: "皮丘拉湖湖心岛", priceCny: 5400, priceHint: "约¥4,200–8,200", note: "1746年修建的漂浮大理石王室夏宫，乘皇家木船登岛，全球最浪漫传奇酒店之一", lat: 24.5754, lng: 73.6808 },
        { tier: "传奇奢华", name: "The Oberoi Udaivilas", query: "The Oberoi Udaivilas, Haridasji Ki Magri, Udaipur, India", area: "皮丘拉湖西岸皇室猎场", priceCny: 6200, priceHint: "约¥4,800–9,500", note: "多次荣膺世界第一酒店称号的拉贾斯坦宫殿群，半私密泳池环绕拱顶回廊", lat: 24.5776, lng: 73.6725 }
      ]
    },
    food: {
      budgetText: "街头烤饼/塔利 ¥20–50 · 湖景宫殿晚餐 ¥120–320",
      dishes: [
        { name: "拉贾斯坦香料烤面球配扁豆汤 (Dal Baati Churma)", price: "₹280–450", note: "拉贾斯坦第一国菜：酥烤小麦团蘸大量澄清黄油配香料扁豆与甜碎饼" },
        { name: "火红辣椒炖羊肉 (Laal Maas)", price: "₹550–850", note: "梅瓦尔王室传统硬菜，玛塔尼亚红辣椒与酸奶慢炖羊肉，红亮香醇" },
        { name: "拉贾斯坦洋葱酥饼 (Pyaaz Kachori)", price: "₹40–80", note: "老城清晨现炸鼓胀酥壳包香料洋葱馅，配甜酸罗望子酱与薄荷辣酱" }
      ],
      spots: [
        { name: "Ambrai Restaurant", query: "Ambrai Restaurant, Amet Haveli, Udaipur, India", type: "皮丘拉湖畔夜景天花板", price: "人均₹1,200–1,800", priceCny: 128, note: "阿梅特古宅水岸露台，与灯光璀璨的城市宫殿和湖宫一水之隔，须提前订临水座", lat: 24.5798, lng: 73.6795 },
        { name: "Natraj Dining Hall", query: "Natraj Dining Hall, Bapu Bazar, Udaipur, India", type: "国民不限量拉贾斯坦塔利", price: "人均₹350–450", priceCny: 36, note: "全城最具烟火气的传统素食 Thali 大厅，铁盘续加十余道咖喱烤饼与甜品", lat: 24.5819, lng: 73.6939 },
        { name: "Upré by 1559 AD", query: "Upre by 1559 AD, Lake Pichola Hotel, Udaipur, India", type: "老城屋顶浪漫湖景餐吧", price: "人均₹1,400–2,200", priceCny: 150, note: "晚间点满烛光的绝佳屋顶餐桌，招牌 Laal Maas 羊肉与蒜香烤馕水平上乘", lat: 24.5784, lng: 73.6787 },
        { name: "Jheel's Ginger Coffee Bar & Bakery", query: "Jheel's Ginger Coffee Bar and Bakery, Gangaur Ghat, Udaipur, India", type: "码头边日落咖啡烘焙馆", price: "人均₹350–600", priceCny: 42, note: "甘高尔码头绝佳临水窗位，现磨意式咖啡、手工披萨与柠檬塔极受背包客欢迎", lat: 24.5799, lng: 73.6815 },
        { name: "Millets of Mewar", query: "Millets of Mewar, Hanuman Ghat, Udaipur, India", type: "健康有机谷物印度菜馆", price: "人均₹500–850", priceCny: 58, note: "口碑极佳的纯素/有机小馆，主打拉贾斯坦小米薄饼、椰汁咖喱与健康冰沙", lat: 24.5806, lng: 73.6793 }
      ],
      tip: "乌代浦尔最美瞬间在黄昏 17:30–19:00：先乘皮丘拉湖日落游船绕湖宫一圈，再步行去 Ambrai 餐厅边看城市宫殿亮灯边享用拉贾斯坦晚餐。"
    }
  },

  // 26. 都灵 (Turin, Italy)
  turin: {
    stay: {
      districts: [
        { name: "城堡广场与圣卡洛广场老城 (Centro Storico)", tag: "首推 · 巴洛克柱廊核心", why: "萨伏伊王宫、埃及博物馆与百年历史咖啡馆全在 18 公里雨晴无阻的优雅长廊下。" },
        { name: "罗马四角古城区 (Quadrilatero Romano)", tag: "中世纪夜生活食肆区", why: "古罗马城墙格局石板巷，皮埃蒙特小酒馆、手工冰淇淋与夜间 Aperitivo 最热闹。" },
        { name: "圣萨尔瓦里奥 (San Salvario)", tag: "文艺潮流高性价比", why: "紧邻新门火车站（Porta Nuova）与瓦伦蒂诺公园，年轻人喜爱的独立小店云集。" }
      ],
      avoid: "新门火车站南侧偏暗巷与波尔塔帕拉佐（Porta Palazzo）大型农贸市场天黑后周边治安略杂，夜间尽量沿主干道和柱廊步行。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥950–1,700/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Combo Torino", query: "Combo Torino, Porta Palazzo, Turin, Italy", area: "罗马四角北侧", priceCny: 360, priceHint: "约¥240–550", note: "前消防总署改造的意大利顶流潮牌设计青旅，集唱片电台、庭院酒吧于一体", lat: 45.0757, lng: 7.6844 },
        { tier: "舒适/连锁", name: "NH Collection Torino Piazza Carlina", query: "NH Collection Torino Piazza Carlina, Turin, Italy", area: "卡利纳广场核心", priceCny: 1380, priceHint: "约¥1,080–1,850", note: "17世纪历史宫殿改造的现代四星，步行即达埃及博物馆与安托内利尖塔", lat: 45.0680, lng: 7.6901 },
        { tier: "口碑精品", name: "Hotel Victoria Torino", query: "Hotel Victoria Torino, Turin, Italy", area: "老城安静街区", priceCny: 1280, priceHint: "约¥980–1,750", note: "浓郁英伦贵族古典风情的精品老馆，含静谧花院与地下罗马式水疗池", lat: 45.0663, lng: 7.6852 },
        { tier: "传奇奢华", name: "Grand Hotel Sitea", query: "Grand Hotel Sitea, Turin, Italy", area: "圣卡洛广场旁", priceCny: 2450, priceHint: "约¥1,950–3,400", note: "1925年创立的都灵名流传奇五星，馆内拥有米其林一星 Carignano 餐厅", lat: 45.0668, lng: 7.6840 },
        { tier: "传奇奢华", name: "Principi di Piemonte UNA Esperienze", query: "Principi di Piemonte, Turin, Italy", area: "老城核心", priceCny: 2750, priceHint: "约¥2,200–3,900", note: "1930年代装饰艺术摩天宫殿，马赛克舞厅与高空雪山阿尔卑斯全景无双", lat: 45.0649, lng: 7.6805 }
      ]
    },
    food: {
      budgetText: "百年咖啡/简餐 ¥60–110 · 皮埃蒙特正餐 ¥220–420",
      dishes: [
        { name: "皮埃蒙特金枪鱼酱冷小牛肉 (Vitello Tonnato)", price: "€13–18", note: "都灵经典前菜：低温慢煮粉嫩小牛肉薄片覆丝滑金枪鱼刺山柑酱" },
        { name: "比切林分层热巧克力咖啡 (Bicerin)", price: "€6–8", note: "18世纪都灵发明，透明玻璃杯分层注入浓Espresso、热巧克力与冷鲜奶油，切忌搅拌" },
        { name: "四十蛋黄手工细面与阿涅洛蒂饺 (Tajarin & Agnolotti)", price: "€15–24", note: "秋季刨上阿尔巴白松露或配巴罗洛红酒炖肉汁，意北餐饮巅峰" }
      ],
      spots: [
        { name: "Caffè Al Bicerin", query: "Caffe Al Bicerin, Piazza della Consolata, Turin, Italy", type: "1763年比切林发源咖啡馆", price: "人均€8–15", priceCny: 90, note: "大仲马、尼采与普契尼常坐的迷你百年咖啡馆，全城唯一公认原始配方", lat: 45.0764, lng: 7.6793 },
        { name: "Caffè Mulassano", query: "Caffe Mulassano, Piazza Castello, Turin, Italy", type: "1907年王室新艺术咖啡馆", price: "人均€10–18", priceCny: 110, note: "意大利“吐司三明治（Tramezzino）”发源地，木雕镜面装潢宛如珠宝盒", lat: 45.0706, lng: 7.6857 },
        { name: "Porto di Savona", query: "Porto di Savona, Piazza Vittorio Veneto, Turin, Italy", type: "1863年经典皮埃蒙特老馆", price: "人均€32–48", priceCny: 315, note: "维托里奥广场百年食府，手工 Agnolotti 肉饺、红酒炖牛颊与巴罗洛佳酿极正宗", lat: 45.0648, lng: 7.6948 },
        { name: "Consorzio", query: "Ristorante Consorzio, Turin, Italy", type: "新派皮埃蒙特慢食标杆", price: "人均€45–65", priceCny: 430, note: "老城必订名馆，专注皮埃蒙特小农食材、内脏料理与顶级自然酒单", lat: 45.0725, lng: 7.6820 },
        { name: "Guido Gobino", query: "Guido Gobino, Via Lagrange, Turin, Italy", type: "意大利殿堂级榛子巧克力", price: "人均€10–25", priceCny: 135, note: "都灵是榛子巧克力（Gianduiotto）故乡，现尝海盐橄榄油黑巧与丝滑榛子酱", lat: 45.0672, lng: 7.6838 }
      ],
      tip: "都灵也是开胃酒苦艾酒（Vermouth / Martini）与意式餐前酒（Aperitivo）的发源地，傍晚 18:30 在城堡广场或罗马四角花 €10–15 点一杯鸡尾酒即可享丰盛小食。"
    }
  },

  // 27. 卢塞恩 (Lucerne, Switzerland)
  lucerne: {
    stay: {
      districts: [
        { name: "老城与罗伊斯河岸 (Altstadt & Reuss)", tag: "首推 · 卡佩尔廊桥核", why: "壁画中世纪老街、水塔廊桥与火车站皆在步行 5–8 分钟内，晨昏湖光山色绝美。" },
        { name: "湖滨大道 (Haldenstrasse)", tag: "贵族湖景长廊", why: "卢塞恩湖北岸法式美好年代宏伟宫殿酒店林立，推窗直望瑞吉山与皮拉图斯峰。" }
      ],
      avoid: "老城内多为限车石板路，拖大箱子优先选离卢塞恩火车站（Bahnhof Luzern）步行 8 分钟内的河岸酒店；夏季酒店极贵且紧俏需早订。",
      priceTiers: { budget: "¥780–1,350/晚", mid: "¥1,850–3,200/晚", luxury: "¥5,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Backpackers Lucerne", query: "Backpackers Lucerne, Lucerne, Switzerland", area: "湖畔公园旁安静区", priceCny: 540, priceHint: "约¥380–780", note: "步行两分钟即达卢塞恩湖游泳草坪，干净明亮且厨房设施极全", lat: 47.0434, lng: 8.3168 },
        { tier: "舒适/连锁", name: "Ameron Luzern Hotel Flora", query: "Ameron Luzern Hotel Flora, Lucerne, Switzerland", area: "卡佩尔廊桥南侧", priceCny: 1950, priceHint: "约¥1,550–2,650", note: "距火车站与木廊桥均仅200米，交通零死角且现代温馨", lat: 47.0504, lng: 8.3086 },
        { tier: "口碑精品", name: "Hotel des Balances", query: "Hotel des Balances, Lucerne, Switzerland", area: "罗伊斯河老城水岸", priceCny: 2850, priceHint: "约¥2,250–3,900", note: "12世纪彩绘湿壁画历史外墙，露台与客房临河直望耶稣会教堂与廊桥", lat: 47.0520, lng: 8.3046 },
        { tier: "传奇奢华", name: "Mandarin Oriental Palace Luzern", query: "Mandarin Oriental Palace Luzern, Lucerne, Switzerland", area: "湖滨大道一线", priceCny: 5800, priceHint: "约¥4,600–8,500", note: "1906年美好年代宫殿经文华东方焕新重开，坐拥阿尔卑斯与卢塞恩湖殿堂级视野", lat: 47.0558, lng: 8.3161 },
        { tier: "传奇奢华", name: "Hotel Schweizerhof Luzern", query: "Hotel Schweizerhof Luzern, Lucerne, Switzerland", area: "湖滨核心", priceCny: 4200, priceHint: "约¥3,400–5,800", note: "1845年创立的音乐传奇五星，瓦格纳、马克·吐温与托尔斯泰曾在此创作居住", lat: 47.0554, lng: 8.3106 }
      ]
    },
    food: {
      budgetText: "面包房/超市简餐 ¥120–200 · 瑞士小馆正餐 ¥340–620",
      dishes: [
        { name: "卢塞恩酥皮肉派 (Lozärner Chügelipastete)", price: "CHF 34–45", note: "卢塞恩最具代表性的传统名菜：酥皮盒盛装白葡萄酒奶油炖小牛肉丸、蘑菇与葡萄干" },
        { name: "瑞士黄金土豆饼配奶油小牛肉 (Zürcher Geschnetzeltes & Rösti)", price: "CHF 36–48", note: "黄油煎至两面金黄香脆的土豆丝饼，配浓郁菌菇奶油小牛肉条" },
        { name: "阿尔卑斯芝士通心粉 (Älplermagronen)", price: "CHF 24–32", note: "土豆、通心粉、融化高山芝士与焦糖洋葱同烹，按瑞士吃法必配一碗甜苹果泥" }
      ],
      spots: [
        { name: "Wirtshaus Galliker", query: "Wirtshaus Galliker, Lucerne, Switzerland", type: "1856年四代家族传统酒馆", price: "人均CHF 48–72", priceCny: 485, note: "卢塞恩最难订的本土硬核名馆，酥皮肉派与经典炖牛肝深受瑞士人推崇", lat: 47.0509, lng: 8.3016 },
        { name: "Rathaus Brauerei Luzern", query: "Rathaus Brauerei, Lucerne, Switzerland", type: "罗伊斯河畔精酿酒馆", price: "人均CHF 35–55", priceCny: 365, note: "旧市政厅拱廊下临河畅饮自酿未过滤精酿啤酒，配香脆烤猪肘与土豆饼", lat: 47.0518, lng: 8.3064 },
        { name: "Old Swiss House", query: "Old Swiss House, Lucerne, Switzerland", type: "1858年古董木屋名店", price: "人均CHF 65–100", priceCny: 670, note: "紧邻垂死狮子像，侍者推车到桌旁现用大量黄油煎制传奇维也纳小牛排", lat: 47.0575, lng: 8.3105 },
        { name: "Mill'Feuille", query: "Mill'Feuille, Lucerne, Switzerland", type: "罗伊斯河畔高颜值早午餐", price: "人均CHF 26–42", priceCny: 280, note: "老城水岸人气现代餐吧，手工千层酥、班尼迪克蛋与临河阳光露台绝赞", lat: 47.0522, lng: 8.3037 },
        { name: "Confiserie Bachmann", query: "Confiserie Bachmann, Schwanenplatz, Lucerne, Switzerland", type: "百年瑞士巧克力烘焙旗舰", price: "人均CHF 12–25", priceCny: 150, note: "天鹅广场标志性流动巧克力墙，现做松露巧克力与高性价比三明治绝佳", lat: 47.0539, lng: 8.3086 }
      ],
      tip: "卢塞恩是瑞士游湖与登山最完美的枢纽，持有瑞士旅行通票（Swiss Travel Pass）可免费乘复古明轮蒸汽船游湖并免费登瑞吉山（Mt. Rigi）。"
    }
  },

  // 28. 因斯布鲁克 (Innsbruck, Austria)
  innsbruck: {
    stay: {
      districts: [
        { name: "老城与玛丽亚特蕾西亚大街 (Altstadt & Maria-Theresien-Straße)", tag: "首推 · 雪山街景核", why: "抬头即北链山垂直雪壁，黄金屋顶、皇宫与登山缆车站均在步行圈内。" },
        { name: "因河对岸圣尼古劳斯 (St. Nikolaus / Mariahilf)", tag: "明信片彩色河岸", why: "标志性彩色连排老屋倒映因河处，极静谧且过桥 3 分钟即进老城。" }
      ],
      avoid: "因斯布鲁克主火车站周边虽交通方便但偏现代商业，多走 8 分钟住进老城或因河两岸氛围感截然不同。",
      priceTiers: { budget: "¥420–720/晚", mid: "¥1,050–1,850/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Montagu Hostel", query: "Montagu Hostel, Innsbruck, Austria", area: "圣尼古劳斯河岸", priceCny: 360, priceHint: "约¥260–520", note: "因河畔超人气精品青旅与三明治酒吧，滑雪徒步同好聚集地", lat: 47.2699, lng: 11.3917 },
        { tier: "舒适/连锁", name: "Motel One Innsbruck", query: "Motel One Innsbruck, Innsbruck, Austria", area: "火车站旁高楼", priceCny: 860, priceHint: "约¥680–1,180", note: "13楼全景早餐休息室360度坐拥阿尔卑斯雪峰环绕，性价比无敌", lat: 47.2640, lng: 11.4017 },
        { tier: "口碑精品", name: "Stage 12 Hotel by Penz", query: "Stage 12 Hotel by Penz, Innsbruck, Austria", area: "玛丽亚特蕾西亚大街", priceCny: 1580, priceHint: "约¥1,250–2,150", note: "极简当代设计与历史外立面结合，酒吧视野直望雪山主街", lat: 47.2665, lng: 11.3935 },
        { tier: "传奇奢华", name: "Hotel Goldener Adler", query: "Hotel Goldener Adler, Altstadt, Innsbruck, Austria", area: "黄金屋顶步行1分钟", priceCny: 1950, priceHint: "约¥1,500–2,700", note: "1390年创立的欧洲最古老传奇旅馆之一，莫扎特、歌德与帕格尼尼曾下榻", lat: 47.2683, lng: 11.3927 },
        { tier: "传奇奢华", name: "The Penz Hotel", query: "The Penz Hotel, Innsbruck, Austria", area: "老城核心", priceCny: 2250, priceHint: "约¥1,800–3,100", note: "因斯布鲁克现代设计奢华代表，顶楼玻璃露台早餐俯瞰老城红瓦与北链雪山", lat: 47.2673, lng: 11.3921 }
      ]
    },
    food: {
      budgetText: "苹果卷咖啡/简餐 ¥70–120 · 蒂罗尔酒馆正餐 ¥200–360",
      dishes: [
        { name: "蒂罗尔芝士丸子汤 (Tiroler Kaspressknödelsuppe)", price: "€7–10", note: "高山奶酪揉面包煎至金黄浸入清澈牛肉清汤，滑雪登山后最治愈" },
        { name: "蒂罗尔铁锅煎土豆牛肉 (Tiroler Gröstl)", price: "€16–22", note: "铸铁平底锅用黄油洋葱炒香切片土豆与烤牛肉，顶覆一颗流心煎蛋" },
        { name: "皇家撕煎饼与苹果卷 (Kaiserschmarrn & Apfelstrudel)", price: "€11–16", note: "蓬松朗姆酒葡萄干松饼撕块撒糖粉配李子酱，奥地利甜点之王" }
      ],
      spots: [
        { name: "Ottoburg", query: "Restaurant Ottoburg, Altstadt, Innsbruck, Austria", type: "1494年中世纪塔楼名馆", price: "人均€30–48", priceCny: 305, note: "红白百叶窗老城地标，木质古厅享用蒂罗尔烤猪肘、芝士饺与鹿肉炖菜", lat: 47.2689, lng: 11.3925 },
        { name: "Stiftskeller Innsbruck", query: "Stiftskeller Innsbruck, Innsbruck, Austria", type: "老城最大奥古斯丁啤酒庭院", price: "人均€22–36", priceCny: 225, note: "拱顶大厅与热闹露天啤酒花园，直饮慕尼黑木桶鲜啤配炸小牛排与烤香肠", lat: 47.2688, lng: 11.3944 },
        { name: "Café Munding", query: "Cafe Munding, Kiebachgasse, Innsbruck, Austria", type: "1803年蒂罗尔最老甜品咖啡", price: "人均€10–18", priceCny: 108, note: "两百年家族手作烘焙坊，苹果卷、萨赫蛋糕与维也纳米朗琪咖啡堪称一绝", lat: 47.2681, lng: 11.3923 },
        { name: "Die Wilderin", query: "Die Wilderin, Seilergasse, Innsbruck, Austria", type: "蒂罗尔风土慢食口碑王", price: "人均€38–58", priceCny: 375, note: "只用周边30公里牧场有机食材的先锋小馆，从头到尾料理极其惊艳，务必预约", lat: 47.2676, lng: 11.3926 },
        { name: "Markthalle Innsbruck", query: "Markthalle Innsbruck, Innsbruck, Austria", type: "因河畔农贸与美食大厅", price: "人均€12–22", priceCny: 132, note: "本地人采买高山奶酪、熏火腿（Speck）与喝现冲咖啡吃午间简餐的宝藏地", lat: 47.2679, lng: 11.3902 }
      ],
      tip: "在因斯布鲁克连住 2 晚以上可向酒店免费申领 Welcome Card，含市区公交免费与多项登山缆车折扣；乘北链山缆车（Nordkettenbahnen）20 分钟即可从市中心直达海拔 2256 米雪峰喝咖啡。"
    }
  },

  // 29. 普罗夫迪夫 (Plovdiv, Bulgaria)
  plovdiv: {
    stay: {
      districts: [
        { name: "卡帕纳艺术区与步行主街 (Kapana & Main Street)", tag: "首推 · 潮流烟火核心", why: "2019欧洲文化之都灵魂街区，独立餐吧、设计店林立，步行 3 分钟即古罗马剧场。" },
        { name: "老城三山高地 (Old Town / Trimontium)", tag: "巴尔干民族复兴古宅", why: "鹅卵石古巷与19世纪彩绘木构豪宅聚集，清晨几乎无游客，氛围如露天博物馆。" }
      ],
      avoid: "老城石板路极不平整且多坡道，推大行李箱非常颠簸，建议住老城脚下卡帕纳边缘或主步行街两侧。",
      priceTiers: { budget: "¥150–280/晚", mid: "¥450–850/晚", luxury: "¥1,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Guest House Old Plovdiv", query: "Guest House Old Plovdiv, Plovdiv, Bulgaria", area: "老城核心", priceCny: 220, priceHint: "约¥150–320", note: "1868年保护级民族复兴古宅改建，雕花木天花板与温馨庭院性价比无敌", lat: 42.1489, lng: 24.7524 },
        { tier: "舒适/连锁", name: "DoubleTree by Hilton Plovdiv Center", query: "DoubleTree by Hilton Plovdiv Center, Plovdiv, Bulgaria", area: "老城东侧入口", priceCny: 680, priceHint: "约¥540–920", note: "步行3分钟即达老城与卡帕纳，现代宽敞且带高空景观健身房", lat: 42.1483, lng: 24.7554 },
        { tier: "口碑精品", name: "Gallery 37 Powered by ASTON", query: "Gallery 37, Old Town, Plovdiv, Bulgaria", area: "老城核心", priceCny: 880, priceHint: "约¥700–1,180", note: "与艺术画廊融为一体的当代精品酒店，露台早餐正望古巷瓦顶", lat: 42.1496, lng: 24.7518 },
        { tier: "传奇奢华", name: "The Emporium Plovdiv MGallery", query: "The Emporium Plovdiv MGallery, Plovdiv, Bulgaria", area: "罗马广场东侧", priceCny: 1380, priceHint: "约¥1,100–1,850", note: "1930年代传奇百货大楼重生的雅高美憬阁旗舰，全城最顶配设计与香槟吧", lat: 42.1425, lng: 24.7534 },
        { tier: "口碑精品", name: "Hotel Hebros", query: "Hotel Hebros, Old Town, Plovdiv, Bulgaria", area: "老城中心", priceCny: 950, priceHint: "约¥750–1,300", note: "200年商人府邸改建的传奇精品馆，以浓郁古董家具与全城顶级酒窖闻名", lat: 42.1502, lng: 24.7519 }
      ]
    },
    food: {
      budgetText: "芝士酥饼/简餐 ¥25–50 · 巴尔干正餐 ¥90–180",
      dishes: [
        { name: "保加利亚国民白奶酪沙拉 (Shopska Salad)", price: "BGN 9–14", note: "清甜番茄、黄瓜、烤甜椒刨满厚厚一层咸香 Sirene 羊奶白芝士" },
        { name: "瓦罐慢炖肉与烤肉卷 (Kavarma & Kebapche)", price: "BGN 16–26", note: "陶罐慢炖猪肉/鸡肉配洋葱蘑菇红酒，或香料炭烤长条牛肉猪肉卷" },
        { name: "酥皮白芝士烤饼配酸奶 (Banitsa & Ayran)", price: "BGN 4–8", note: "千层手擀脆皮夹咸白奶酪现烤，配保加利亚独有浓稠原味咸酸奶饮" }
      ],
      spots: [
        { name: "Pavaj", query: "Pavaj Restaurant, Kapana, Plovdiv, Bulgaria", type: "卡帕纳第一人气小酒馆", price: "人均BGN 30–48", priceCny: 155, note: "全普罗夫迪夫最火爆的现代巴尔干小馆，手工烤肉、鹰嘴豆泥与精酿啤酒必点，须订座", lat: 42.1505, lng: 24.7493 },
        { name: "Rahat Tepe", query: "Rahat Tepe, Old Town, Plovdiv, Bulgaria", type: "老城山顶树荫炭烤花园", price: "人均BGN 20–35", priceCny: 110, note: "坐落老城制高点树荫下，俯瞰整座古城大口吃木炭烤肉、烤椒与冰啤酒", lat: 42.1520, lng: 24.7523 },
        { name: "Hebros Restaurant", query: "Hebros Restaurant, Old Town, Plovdiv, Bulgaria", type: "两百年古宅精致巴尔干菜", price: "人均BGN 55–85", priceCny: 280, note: "保加利亚顶级名店，融合色雷斯古老食谱与精致法式摆盘，配本地 Mavrud 红酒", lat: 42.1502, lng: 24.7520 },
        { name: "Dukyan Djumaya", query: "Djumaya Bakery, Plovdiv, Bulgaria", type: "清真寺旁百年土耳其甜点咖啡", price: "人均BGN 8–15", priceCny: 45, note: "老城主街朱马亚清真寺脚下，热沙煮土耳其咖啡配开心果巴克拉瓦绝佳", lat: 42.1482, lng: 24.7484 },
        { name: "Aylyakria", query: "Aylyakria, Kapana, Plovdiv, Bulgaria", type: "卡帕纳新锐创意餐酒馆", price: "人均BGN 35–55", priceCny: 180, note: "以普罗夫迪夫独有“慢享生活（Aylyak）”哲学命名，时令炖羊膝与沙拉极出彩", lat: 42.1500, lng: 24.7488 }
      ],
      tip: "普罗夫迪夫是欧洲最古老的持续居住城市之一，消费仅为西欧三分之一；千万别错过色雷斯河谷本土红葡萄品种 Mavrud 与 Rubin。"
    }
  },

  // 30. 维尔纽斯 (Vilnius, Lithuania)
  vilnius: {
    stay: {
      districts: [
        { name: "维尔纽斯巴洛克老城 (Senamiestis)", tag: "首推 · 世遗步行核心", why: "东欧最大巴洛克老城，黎明之门、市政厅广场与古老大学庭院步步皆景。" },
        { name: "乌祖皮斯艺术家共和国 (Užupis)", tag: "波西米亚隐秘文艺", why: "一河之隔的独立艺术“共和国”，河畔独立咖啡馆、书店与画廊极具松弛感。" }
      ],
      avoid: "火车站与长途客运站紧邻南侧部分旧街区虽正改造变潮，但深夜偏静，若首次造访建议住老城市政厅（Rotušė）至大教堂广场（Katedros）之间。",
      priceTiers: { budget: "¥240–450/晚", mid: "¥680–1,250/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Jimmy Jumps House", query: "Jimmy Jumps House, Old Town, Vilnius, Lithuania", area: "老城市政厅旁", priceCny: 210, priceHint: "约¥140–320", note: "波罗的海口碑传奇青旅，免费现烤松饼早餐与极强社交氛围", lat: 54.6776, lng: 25.2886 },
        { tier: "舒适/连锁", name: "Artagonist Art Hotel", query: "Artagonist Art Hotel, Pilies Street, Vilnius, Lithuania", area: "老城城堡主街", priceCny: 880, priceHint: "约¥700–1,180", note: "15世纪老建筑内邀立陶宛当代艺术家打造每间独一无二的艺术客房", lat: 54.6820, lng: 25.2896 },
        { tier: "口碑精品", name: "Stikliai Hotel", query: "Stikliai Hotel, Old Town, Vilnius, Lithuania", area: "犹太玻璃匠古街", priceCny: 1650, priceHint: "约¥1,350–2,250", note: "罗莱夏朵成员，16世纪古宅改造的维尔纽斯古典贵族气派代表", lat: 54.6796, lng: 25.2856 },
        { tier: "传奇奢华", name: "Hotel Pacai", query: "Hotel Pacai, Didzioji Street, Vilnius, Lithuania", area: "老城大公府主街", priceCny: 2350, priceHint: "约¥1,850–3,200", note: "1677年巴洛克显赫贵族宫殿改建的波罗的海设计奢华天花板，设计酒店联盟成员", lat: 54.6792, lng: 25.2885 },
        { tier: "传奇奢华", name: "Grand Hotel Vilnius Curio Collection by Hilton", query: "Grand Hotel Vilnius, Cathedral Square, Vilnius, Lithuania", area: "大教堂广场正对面", priceCny: 2150, priceHint: "约¥1,700–2,900", note: "推窗直面维尔纽斯大教堂钟楼与格迪米纳斯塔楼的百年经典五星", lat: 54.6845, lng: 25.2884 }
      ]
    },
    food: {
      budgetText: "甜菜冷汤/大饺子 ¥60–105 · 现代立陶宛正餐 ¥180–340",
      dishes: [
        { name: "粉红甜菜冷汤 (Šaltibarščiai)", price: "€5–8", note: "立陶宛国汤：荧光粉红甜菜根配发酵酸乳、黄瓜莳萝与水煮蛋，佐热土豆绝配" },
        { name: "齐柏林土豆肉团 (Cepelinai)", price: "€9–13", note: "形似飞艇的巨大糯弹土豆团包裹碎肉馅，淋厚重培根洋葱碎与酸奶油" },
        { name: "蒜香黑麦炸面包条配芝士酱 (Kepta Duona)", price: "€5–8", note: "波罗的海第一下酒神物，现炸立陶宛浓香黑麦面包擦蒜蘸融化热奶酪酱" }
      ],
      spots: [
        { name: "Šnekutis", query: "Snekutis, Sv. Stepono, Vilnius, Lithuania", type: "本地传奇农家菜与精酿酒馆", price: "人均€15–24", priceCny: 150, note: "立陶宛最具灵魂的粗犷老酒馆，飞艇土豆团、炸黑麦面包与农家鲜啤便宜又地道", lat: 54.6754, lng: 25.2797 },
        { name: "Lokys", query: "Lokys Restaurant, Stikliu Street, Vilnius, Lithuania", type: "1972年中世纪酒窖野味馆", price: "人均€32–50", priceCny: 315, note: "15世纪商贾砖拱地窖，专做立陶宛大公国传统鹿肉、野猪肉与河狸肉风味", lat: 54.6798, lng: 25.2867 },
        { name: "Ertlio Namas", query: "Ertlio Namas, Sv. Jono Street, Vilnius, Lithuania", type: "立陶宛历史复兴品鉴名店", price: "人均€65–90", priceCny: 610, note: "米其林推荐，主厨从14–19世纪贵族古籍复原并现代演绎立陶宛宫廷料理", lat: 54.6819, lng: 25.2884 },
        { name: "Paupio Turgus", query: "Paupio Turgus, Vilnius, Lithuania", type: "河畔绿植潮流美食大厅", price: "人均€14–24", priceCny: 145, note: "乌祖皮斯南侧新生设计街区的玻璃温室食集，集结全城二十余家精品小吃与精酿", lat: 54.6766, lng: 25.2974 },
        { name: "StrangeLove Coffee Co.", query: "StrangeLove Coffee Co., Bernardinai Park, Vilnius, Lithuania", type: "伯纳丁公园旁顶级精品烘焙", price: "人均€6–12", priceCny: 68, note: "维尔纽斯精品咖啡领军品牌，坐在公园绿荫旁喝手冲配手工肉桂卷极治愈", lat: 54.6828, lng: 25.2943 }
      ],
      tip: "维尔纽斯是欧洲极少数允许热气球直接飞越老城上空的首都，夏秋晴朗傍晚在格迪米纳斯山看粉红晚霞与热气球非常震撼；立陶宛已加入欧元区，刷卡覆盖率极高。"
    }
  }
};

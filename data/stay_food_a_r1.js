// Tier A+ 城市住宿与美食精选库 · Batch R1 (47 城)
// 每城包含 4–5 家独立真实酒店与 4–5 家独立真实食肆/市集，含参考坐标与地理编码 query

export const STAY_FOOD_A_R1 = {
  palermo: {
    stay: {
      districts: [
        { name: "历史中心区 (Centro Storico / Kalsa)", tag: "首推 · 诺曼阿拉伯古迹圈", why: "步行覆盖大教堂、四首歌广场与巴拉罗市集，老宅精品酒店与街头美食密集。" },
        { name: "波利特亚马与自由大道 (Politeama / Libertà)", tag: "优雅安全 · 机场巴士直达", why: "19 世纪新艺术风格宽阔街区，治安与隔音优于老城小巷，购物与夜归更安心。" },
        { name: "蒙德罗海滩 (Mondello)", tag: "夏季海滨度假", why: "距市区约 25 分钟车程，白沙碧海配自由风格浴场，适合 6–9 月看海放空。" }
      ],
      avoid: "中央火车站 (Stazione Centrale) 紧邻的暗巷夜间人员较杂，建议往四首歌广场或波利特亚马方向住。",
      priceTiers: { budget: "¥260–520/晚", mid: "¥750–1,450/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Bello Palermo", query: "Ostello Bello Palermo, Palermo, Italy", area: "卡尔萨老城区", priceCny: 310, priceHint: "约¥240–420", note: "意大利高分连锁设计青旅，天台露台氛围好、步行可达老城核心", lat: 38.1169, lng: 13.3688 },
        { tier: "舒适/连锁", name: "NH Palermo", query: "NH Palermo, Palermo, Italy", area: "海滨大道 Foro Italico", priceCny: 980, priceHint: "约¥820–1,300", note: "面朝第勒尼安海与植物园，配室外泳池且交通进出老城顺畅", lat: 38.1162, lng: 13.3746 },
        { tier: "口碑精品", name: "Palazzo Natoli Boutique Hotel", query: "Palazzo Natoli Boutique Hotel, Palermo, Italy", area: "大教堂步行圈", priceCny: 1580, priceHint: "约¥1,300–2,000", note: "18 世纪巴洛克贵族宫殿改造，仅十余间套房、露台可望大教堂穹顶", lat: 38.1145, lng: 13.3596 },
        { tier: "传奇奢华", name: "Villa Igiea, a Rocco Forte Hotel", query: "Villa Igiea, Palermo, Italy", area: "阿夸桑塔海湾悬崖", priceCny: 5400, priceHint: "约¥4,600+", note: "西西里传奇新艺术海崖庄园，拥有百年壁画酒吧与面海阶梯花园", lat: 38.1449, lng: 13.3714 }
      ]
    },
    food: {
      budgetText: "市集街头小吃 ¥40–90 · 西西里小馆正餐 ¥180–320",
      dishes: [
        { name: "西西里炸饭团 (Arancina)", price: "€2.5–3.5", note: "巴勒莫惯用阴性词 Arancina，滚圆炸至金黄，经典为肉酱豌豆或火腿芝士馅" },
        { name: "牛脾三明治 (Pane ca Meusa)", price: "€3.5–5", note: "本地灵魂重口街头小吃：猪油慢炖小牛脾与肺片夹入芝麻软包，淋柠檬汁或奶酪" },
        { name: "沙丁鱼意面 (Pasta con le Sarde)", price: "€14–19", note: "野生茴香、新鲜沙丁鱼、松子、葡萄干与藏红花交织的阿拉伯-西西里风味" }
      ],
      spots: [
        { name: "Mercato di Ballaro", query: "Mercato di Ballaro, Palermo, Italy", type: "千年露天市集", price: "人均¥45–90", priceCny: 65, note: "巴勒莫最生猛的阿拉伯式早市，现炸鹰嘴豆饼与牛脾包摊位林立", lat: 38.1103, lng: 13.3612 },
        { name: "Antica Focacceria San Francesco", query: "Antica Focacceria San Francesco, Palermo, Italy", type: "1834年历史名店", price: "人均¥130–200", priceCny: 165, note: "近两百年历史的牛脾包与炸饭团圣地，大理石柜台极具年代感", lat: 38.1165, lng: 13.3676 },
        { name: "Osteria Ballaro", query: "Osteria Ballaro, Palermo, Italy", type: "口碑西西里正餐", price: "人均¥240–360", priceCny: 290, note: "17 世纪马厩改造的砖拱餐厅，生红虾、剑鱼与本地自然酒水准稳定", lat: 38.1119, lng: 13.3618 },
        { name: "Pasticceria Cappello", query: "Pasticceria Cappello, Palermo, Italy", type: "西西里甜点老铺", price: "人均¥40–80", priceCny: 55, note: "七层巧克力榛子蛋糕 Setteveli 与现挤羊乳酪卡诺里卷口碑极佳", lat: 38.1106, lng: 13.3534 }
      ],
      tip: "巴勒莫老城甜点必试现灌馅的 Cannolo（外壳酥脆不发软）；老市集上午 9:00–13:00 最热闹，下午多收摊，武奇里亚 (Vucciria) 则入夜后变身街头饮酒聚点。"
    }
  },

  tbilisi: {
    stay: {
      districts: [
        { name: "索洛拉基与自由广场 (Sololaki / Freedom Square)", tag: "首推 · 百年雕花木阳台", why: "19 世纪优雅老宅林立，步行可达硫磺浴区、缆车与鲁斯塔韦利大道。" },
        { name: "维拉区 (Vera)", tag: "时髦设计 · 精品咖啡酒馆", why: "第比利斯文艺青年与创意酒店大本营，静谧又有高分自然酒馆与早午餐。" },
        { name: "阿巴诺图巴尼老城 (Abanotubani)", tag: "硫磺温泉与古堡脚下", why: "紧邻纳里卡拉要塞与和平桥，夜景极佳，但坡道多、旺季街区偏喧闹。" }
      ],
      avoid: "火车总站 (Station Square) 周边市场杂乱且距核心景点远，无必要不建议住。",
      priceTiers: { budget: "¥140–300/晚", mid: "¥500–1,050/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Fabrika Tbilisi", query: "Fabrika Tbilisi, Tbilisi, Georgia", area: "楚古雷蒂创意区", priceCny: 180, priceHint: "约¥140–280", note: "苏联缝纫机厂改造的超级青年社区，中庭涂鸦酒吧与工作室极具活力", lat: 41.7094, lng: 44.8037 },
        { tier: "舒适/连锁", name: "Tbilisi Marriott Hotel", query: "Tbilisi Marriott Hotel, Tbilisi, Georgia", area: "鲁斯塔韦利大道", priceCny: 1250, priceHint: "约¥1,050–1,600", note: "百年新古典主义历史建筑，坐镇城市主干道，步行直达美术馆与歌剧院", lat: 41.6989, lng: 44.7985 },
        { tier: "口碑精品", name: "Stamba Hotel", query: "Stamba Hotel, Tbilisi, Georgia", area: "维拉区", priceCny: 1750, priceHint: "约¥1,450–2,300", note: "前苏联出版社改造的工业风设计地标，中庭悬空玻璃泳池与咖啡馆封神", lat: 41.7069, lng: 44.7897 },
        { tier: "传奇奢华", name: "Rooms Hotel Tbilisi", query: "Rooms Hotel Tbilisi, Tbilisi, Georgia", area: "维拉区", priceCny: 1450, priceHint: "约¥1,200–1,850", note: "格鲁吉亚本土设计酒店先驱，美式复古书房大堂与花园酒吧口碑常青", lat: 41.7064, lng: 44.7885 }
      ]
    },
    food: {
      budgetText: "街边饼铺与小馆 ¥45–90 · 格鲁吉亚酒馆正餐 ¥120–240",
      dishes: [
        { name: "灌汤大包子 (Khinkali)", price: "2–3 GEL/个", note: "提着褶皱捏手咬一小口吸满肉汤，传统吃法留下面疙瘩不吃，牛肉猪肉混合最经典" },
        { name: "阿扎尔船型奶酪饼 (Adjarian Khachapuri)", price: "18–26 GEL", note: "热腾腾的船形面包盛满融化苏鲁古尼奶酪、黄油与生蛋黄，撕边蘸着搅匀吃" },
        { name: "核桃茄子卷 (Badrijani Nigvzit)", price: "16–22 GEL", note: "煎茄片卷入核桃大蒜胡芦巴酱，撒红石榴籽，格鲁吉亚餐桌灵魂前菜" }
      ],
      spots: [
        { name: "Shavi Lomi", query: "Shavi Lomi, Tbilisi, Georgia", type: "庭院新派格鲁吉亚菜", price: "人均¥140–210", priceCny: 175, note: "藏在老宅隐秘花园里的现象级名店，核桃酱与陶罐炖菜风味细腻", lat: 41.7113, lng: 44.8021 },
        { name: "Pasanauri", query: "Pasanauri Restaurant, Tbilisi, Georgia", type: "国民老牌灌汤包馆", price: "人均¥70–120", priceCny: 95, note: "本地人聚餐常去的老字号，Khinkali 皮薄汁足、烤肉串火候扎实", lat: 41.7001, lng: 44.7972 },
        { name: "Barbarestan", query: "Barbarestan, Tbilisi, Georgia", type: "19世纪古食谱名店", price: "人均¥220–350", priceCny: 280, note: "复刻 1914 年格鲁吉亚女公爵食谱书，需提前订座的精致传统宴席", lat: 41.7155, lng: 44.7946 },
        { name: "8000 Vintages", query: "8000 Vintages, Tbilisi, Georgia", type: "陶罐葡萄酒品鉴吧", price: "人均¥90–160", priceCny: 125, note: "专注格鲁吉亚小酒庄 Qvevri 琥珀酒与干红，侍酒师讲解专业、价格透明", lat: 41.7204, lng: 44.7774 }
      ],
      tip: "格鲁吉亚餐厅普遍加收 10%–18% 服务费（已在账单注明），无需重复给高额小费；尝试当地特有的琥珀色陶罐干白 (Amber Wine / Qvevri) 配奶酪饼体验极佳。"
    }
  },

  nara: {
    stay: {
      districts: [
        { name: "近铁奈良站与奈良町 (Kintetsu Nara / Naramachi)", tag: "首推 · 吃住逛最便利", why: "出站即东向商店街与奈良公园入口，老町屋咖啡馆和食肆密集，往返大阪京都 40 分钟。" },
        { name: "奈良公园与春日山麓 (Nara Park)", tag: "静谧森景 · 清晨独享小鹿", why: "住在公园边缘清晨 7 点即可避开一日游大军，高端日式旅馆与奢华酒店集中。" },
        { name: "JR奈良站周边 (JR Nara)", tag: "平价商旅 · 换乘省心", why: "连锁商务酒店多、价格比近铁站旁低约 20%，步行到东大寺需 20–25 分钟。" }
      ],
      avoid: "新大宫或郊外温泉区虽便宜但夜间往返景点不便，仅住 1–2 晚建议锁定近铁奈良至奈良町一带。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥780–1,600/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Nara Backpackers", query: "Nara Backpackers, Nara, Japan", area: "奈良町北部老宅", priceCny: 240, priceHint: "约¥190–320", note: "百年传统木造町屋改建青旅，榻榻米公区与庭院充满怀旧京都奈良韵味", lat: 34.6873, lng: 135.8312 },
        { tier: "舒适/连锁", name: "Onyado Nono Nara", query: "Onyado Nono Nara, Nara, Japan", area: "JR奈良站步行1分钟", priceCny: 760, priceHint: "约¥620–980", note: "多美迎旗下全馆榻榻米和风商旅，带天然温泉大浴场与免费夜鸣拉面", lat: 34.6815, lng: 135.8199 },
        { tier: "口碑精品", name: "Nara Hotel", query: "Nara Hotel, Nara, Japan", area: "奈良公园高台", priceCny: 1850, priceHint: "约¥1,500–2,500", note: "1909 年开业的关西迎宾馆，辰野金吾设计的木构建筑与百年古典酒廊", lat: 34.6797, lng: 135.8342 },
        { tier: "传奇奢华", name: "Shisui, a Luxury Collection Hotel, Nara", query: "Shisui a Luxury Collection Hotel Nara, Nara, Japan", area: "奈良公园西侧", priceCny: 4600, priceHint: "约¥3,900+", note: "隈研吾操刀改造原奈良县知事公邸，私汤温泉配绝美历史庭院", lat: 34.6848, lng: 135.8336 }
      ]
    },
    food: {
      budgetText: "乌冬釜饭与小吃 ¥65–130 · 会席或大和牛正餐 ¥260–550",
      dishes: [
        { name: "柿叶寿司 (Kakinoha-zushi)", price: "¥1,200–1,800 JPY", note: "用清香柿叶包裹腌渍青花鱼或三文鱼押寿司，奈良百年保存食名产" },
        { name: "釜饭 (Kamameshi)", price: "¥1,800–2,800 JPY", note: "小铁锅现焖高汤七种时蔬海鲜饭，锅巴焦香是奈良公园周边人气正餐" },
        { name: "茶粥 (Chagayu)", price: "¥1,500–2,400 JPY", note: "用焙茶熬煮的清润米粥，佐奈良渍与精进小菜，春日大社一带传统朝食" }
      ],
      spots: [
        { name: "Shizuka Koen-ten", query: "Shizuka Koen-ten, Nara, Japan", type: "釜饭排队名店", price: "人均¥110–160", priceCny: 135, note: "奈良公园旁人气釜饭老铺，七种食材现焖 20 分钟、锅巴香气四溢", lat: 34.6852, lng: 135.8396 },
        { name: "Kamaiki", query: "Kamaiki, Nara, Japan", type: "百名店手打乌冬", price: "人均¥65–100", priceCny: 80, note: "近铁奈良站旁米其林推介手打乌冬，冷面筋道、天妇罗酥脆不腻", lat: 34.6836, lng: 135.8295 },
        { name: "Nakatanidou", query: "Nakatanidou, Nara, Japan", type: "高速捣麻糬名铺", price: "人均¥15–25", priceCny: 20, note: "高速捶打艾草麻糬名场面打卡地，刚出炉的温热红豆艾草大福软糯清香", lat: 34.6819, lng: 135.8294 },
        { name: "Edogawa Naramachi", query: "Edogawa Naramachi, Nara, Japan", type: "町屋炭烤鳗鱼饭", price: "人均¥180–280", priceCny: 230, note: "140 年和服老宅改造的东京流派蒸烤鳗鱼饭，奈良町漫步后的高质正餐", lat: 34.6778, lng: 135.8315 }
      ],
      tip: "奈良市区餐厅普遍打烊较早（20:00–21:00），尤其奈良町周三多店公休；喂鹿时鹿仙贝仅在无袋状态下出示，切勿向小鹿投喂人类零食。"
    }
  },

  jeju: {
    stay: {
      districts: [
        { name: "济州市区 / 莲洞宝健路 (Jeju City / Yeondong)", tag: "首推 · 机场10分钟 · 吃逛全能", why: "距机场极近，免税店、黑猪肉街与公交枢纽集中，适合不自驾或首尾晚落脚。" },
        { name: "西归浦中文观光区 (Jungmun)", tag: "海景五星度假大本营", why: "坐拥悬崖海景与沙滩，新罗、乐天、帕纳斯等顶级度假村云集，适合躺平放空。" },
        { name: "涯月邑与挟才海边 (Aewol / Hyeopjae)", tag: "果冻海落日 · 网红咖啡海岸", why: "西岸清澈海水与火山礁石绝美，精品海景民宿密集，强烈建议租车入住。" }
      ],
      avoid: "城山日出峰或东岸偏远村落入夜后餐饮稀少且无公共交通，非自驾不建议连住多晚。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥680–1,400/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Aewol Stay in Jeju", query: "Aewol Stay in Jeju, Jeju, South Korea", area: "涯月海滨步道", priceCny: 360, priceHint: "约¥280–480", note: "步行即达涯月咖啡街，房间整洁敞亮、性价比突出的海边旅宿", lat: 33.4628, lng: 126.3106 },
        { tier: "舒适/连锁", name: "Grand Hyatt Jeju", query: "Grand Hyatt Jeju, Jeju, South Korea", area: "济州市莲洞双子塔", priceCny: 1380, priceHint: "约¥1,150–1,800", note: "济州最高地标综合体，全套房起步、38 楼俯瞰汉拿山与机场海景", lat: 33.4857, lng: 126.4814 },
        { tier: "口碑精品", name: "JW Marriott Jeju Resort & Spa", query: "JW Marriott Jeju Resort & Spa, Seogwipo, South Korea", area: "西归浦孤石浦悬崖", priceCny: 3800, priceHint: "约¥3,200–4,800", note: "Bill Bensley 设计的火山悬崖度假艺术品，无边海景泳池与早午餐极赞", lat: 33.2414, lng: 126.5446 },
        { tier: "高端度假", name: "The Shilla Jeju", query: "The Shilla Jeju, Seogwipo, South Korea", area: "中文观光区", priceCny: 2350, priceHint: "约¥1,900–3,200", note: "韩国老牌奢华度假标杆，热带花园、恒温成人泳池与直通沙滩步道", lat: 33.2474, lng: 126.4081 }
      ]
    },
    food: {
      budgetText: "市场小吃与海鲜面 ¥55–100 · 黑猪肉烤肉/带鱼正餐 ¥150–280",
      dishes: [
        { name: "济州炭烤黑猪肉 (Heuk-dwaeji)", price: "₩22,000–28,000/份", note: "厚切五花肉炭火现烤，蘸滚烫鳀鱼酱 (Meljeot) 与蒜片生菜包食" },
        { name: "海鲜锅与整条炖带鱼 (Galchi Jorim)", price: "₩45,000–75,000/锅", note: "济州银带鱼配萝卜土豆甜辣炖煮，或整只活鲍鱼章鱼海鲜锅" },
        { name: "猪肉汤面 (Gogi Guksu)", price: "₩9,000–11,000", note: "猪骨慢熬浓白汤底配厚切白切黑猪肉与筋道粗面，济州国民暖胃餐" }
      ],
      spots: [
        { name: "Sukseongdo", query: "Sukseongdo, Jeju, South Korea", type: "熟成黑猪肉顶流名店", price: "人均¥160–240", priceCny: 200, note: "济州人气最旺的湿式熟成黑猪肉，店员全程代烤、肉汁丰盈需早取号", lat: 33.4892, lng: 126.4896 },
        { name: "Dongmun Traditional Market", query: "Dongmun Traditional Market, Jeju, South Korea", type: "济州最大传统夜市", price: "人均¥60–110", priceCny: 85, note: "生鱼片打包、火焰烤龙虾、橘子麻糬与黑猪肉卷一站式扫街", lat: 33.5121, lng: 126.5282 },
        { name: "Ollae Guksu", query: "Ollae Guksu, Jeju, South Korea", type: "老牌猪肉汤面馆", price: "人均¥55–70", priceCny: 62, note: "只卖猪肉汤面一道菜的传奇老店，汤浓不腥、肉量十足，午市排长队", lat: 33.4915, lng: 126.4917 },
        { name: "Cafe Layered Jeju", query: "Cafe Layered Jeju, Jeju, South Korea", type: "海边英伦风甜品咖啡", price: "人均¥65–95", priceCny: 80, note: "咸德与伦敦贝果博物馆同片海景区的网红司康蛋糕名店，拍照与口味兼得", lat: 33.5562, lng: 126.7166 }
      ],
      tip: "济州热门黑猪肉名店（如熟成到）强烈建议下载 CatchTable 或到店提前取号；打车可用 Kakao T，非国际驾照持有者建议包车游东西线。"
    }
  },

  macau: {
    stay: {
      districts: [
        { name: "路氹金光大道 (Cotai Strip)", tag: "首推 · 奢华综合度假村", why: "永利皇宫、伦敦人、银河等顶级酒店扎堆，免费发财车通达口岸与半岛，泳池购物一站式。" },
        { name: "澳门半岛老城区 (Macau Peninsula)", tag: "世遗漫步 · 老字号美食圈", why: "大三巴、议事亭前地与本地茶餐厅步行即达，体验最地道市井葡韵。" },
        { name: "官也街与旧氹仔 (Taipa Village)", tag: "闹中取静 · 小巷觅食", why: "步行可到路氹综合体，又能钻进百年葡国菜馆与猪扒包老铺。" }
      ],
      avoid: "周五、周六及内地节假日路氹酒店房价常翻倍至平日 2–3 倍，建议错峰周日至周四入住。",
      priceTiers: { budget: "¥480–850/晚", mid: "¥1,100–2,000/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Sintra", query: "Hotel Sintra, Macau, China", area: "澳门半岛新马路旁", priceCny: 580, priceHint: "约¥450–850", note: "位置极佳的老牌三星酒店，步行 5 分钟到新葡京与议事亭前地", lat: 22.1912, lng: 113.5416 },
        { tier: "舒适/连锁", name: "Andaz Macau", query: "Andaz Macau, Macau, China", area: "路氹银河度假城", priceCny: 1280, priceHint: "约¥1,050–1,750", note: "凯悦旗下设计潮牌，融入澳门南欧老街美学，免费享用酒廊茶点与天浪淘园", lat: 22.1449, lng: 113.5539 },
        { tier: "口碑精品", name: "Morpheus", query: "Morpheus Hotel, Macau, China", area: "路氹新濠天地", priceCny: 2650, priceHint: "约¥2,200–3,600", note: "扎哈·哈迪德遗作自由形态外骨骼建筑，40 层空中无边泳池科幻震撼", lat: 22.1489, lng: 113.5672 },
        { tier: "传奇奢华", name: "Wynn Palace", query: "Wynn Palace, Macau, China", area: "路氹体育馆大马路", priceCny: 2900, priceHint: "约¥2,400–4,200", note: "环湖免费观光缆车与巨型花卉雕塑，客房面积阔绰且服务无可挑剔", lat: 22.1463, lng: 113.5707 }
      ]
    },
    food: {
      budgetText: "茶餐厅与街头小吃 ¥50–110 · 澳葡菜/粤菜正餐 ¥220–450",
      dishes: [
        { name: "葡式蛋挞 (Pastel de Nata)", price: "MOP 11–13/个", note: "千层酥皮焦糖微苦、蛋奶芯滑嫩滚烫，安德鲁与玛嘉烈各领风骚" },
        { name: "非洲鸡与马介休球 (Galinha Africana)", price: "MOP 160–240", note: "融合葡式与东南亚香料椰奶烤制的土生葡菜代表，配咸鳕鱼土豆球" },
        { name: "炭火猪扒包与水蟹粥", price: "MOP 55–220", note: "外脆内软猪仔包夹带骨香煎猪扒，夜宵必配金黄鲜甜的水蟹砂锅粥" }
      ],
      spots: [
        { name: "Lord Stow's Bakery", query: "Lord Stow's Bakery, Coloane, Macau", type: "葡挞发源老铺", price: "人均¥25–45", priceCny: 35, note: "路环海边总店，现烤出炉的焦糖蛋挞酥香四溢，顺逛渔村极惬意", lat: 22.1173, lng: 113.5517 },
        { name: "A Lorcha", query: "A Lorcha, Macau, China", type: "老牌土生葡国菜", price: "人均¥240–350", priceCny: 290, note: "妈阁庙旁拱形砖墙名店，海鲜饭、炒蚬与马介休三十年口碑不倒", lat: 22.1869, lng: 113.5326 },
        { name: "Wong Chi Kei", query: "Wong Chi Kei, Senado Square, Macau", type: "竹升面与虾子捞面老字号", price: "人均¥70–110", priceCny: 90, note: "议事亭前地米其林推介老店，手工竹升面爽弹，虾子云吞面与水蟹粥必点", lat: 22.1939, lng: 113.5396 },
        { name: "Antonio", query: "Antonio Restaurant, Taipa, Macau", type: "米其林推介葡菜馆", price: "人均¥320–480", priceCny: 390, note: "旧氹仔老巷内的精致葡国菜，葡式乳猪、火焰葡国肠与酒单出色", lat: 22.1538, lng: 113.5567 }
      ],
      tip: "澳门半岛老店多只收现金（港币与澳门元 1:1 通用，但找零多为澳门元）或澳门通/支付宝，建议备少量现金；穿梭各大度假村善用免费发财车。"
    }
  },

  bath: {
    stay: {
      districts: [
        { name: "罗马浴场与老城核心 (City Centre)", tag: "首推 · 蜂蜜色乔治亚步行圈", why: "出酒店即罗马浴场、巴斯修道院与普尔特尼桥，距火车站步行 10 分钟内。" },
        { name: "皇家新月楼与兰斯当高地 (Royal Crescent / Lansdown)", tag: "贵族静谧 · 建筑美学巅峰", why: "紧邻英国最美新月形乔治亚排屋与大草坪，环境清幽高雅，适合品质度假。" }
      ],
      avoid: "巴斯周末住宿极其紧张且老城单行道多、停车费昂贵，自驾旅客建议选带车位的郊外庄园或利用 Park & Ride。",
      priceTiers: { budget: "¥450–850/晚", mid: "¥1,300–2,300/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "YHA Bath", query: "YHA Bath, Bath, United Kingdom", area: "巴斯威克山坡花园", priceCny: 340, priceHint: "约¥260–480", note: "意大利风格维多利亚豪宅改造的高分青旅，花园静谧、步行 15 分钟入城", lat: 51.3849, lng: -2.3418 },
        { tier: "舒适/连锁", name: "Hotel Indigo Bath", query: "Hotel Indigo Bath, Bath, United Kingdom", area: "南游行街历史排屋", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "18 世纪蜂蜜色联排宅邸改造，文学主题设计精致，距火车站仅 5 分钟", lat: 51.3792, lng: -2.3574 },
        { tier: "口碑精品", name: "The Gainsborough Bath Spa", query: "The Gainsborough Bath Spa, Bath, United Kingdom", area: "罗马浴场旁", priceCny: 2850, priceHint: "约¥2,300–3,800", note: "全英唯一拥有直通天然热泉的奢华水疗酒店，住客免费泡罗马风温泉池", lat: 51.3806, lng: -2.3612 },
        { tier: "传奇奢华", name: "The Royal Crescent Hotel & Spa", query: "The Royal Crescent Hotel & Spa, Bath, United Kingdom", area: "皇家新月楼16号", priceCny: 4600, priceHint: "约¥3,800+", note: "真正住进世界级乔治亚地标建筑内，坐拥一英亩隐秘私家花园与香槟下午茶", lat: 51.3869, lng: -2.3683 }
      ]
    },
    food: {
      budgetText: "茶室简餐与面包 ¥90–160 · 英式小酒馆正餐 ¥240–420",
      dishes: [
        { name: "萨利伦圆面包 (Sally Lunn's Bun)", price: "£6–14", note: "巴斯三百年传奇松软布里欧修大圆包，甜配肉桂黄油、咸配慢炖牛肉汁" },
        { name: "经典英式下午茶 (Bath Afternoon Tea)", price: "£32–55/人", note: "泵房或乔治亚沙龙配三层点心架、现烤司康、凝脂奶油与大吉岭红茶" },
        { name: "西乡苹果酒炖肉与周日烤肉 (Sunday Roast)", price: "£20–28", note: "萨默塞特郡产苹果酒入菜，搭配约克郡布丁与烤防风草" }
      ],
      spots: [
        { name: "Sally Lunn's Historic Eating House", query: "Sally Lunn's Historic Eating House, Bath, United Kingdom", type: "1482年古宅茶室", price: "人均¥130–200", priceCny: 165, note: "巴斯最古老建筑之一，必点热烤肉桂黄油圆包并顺看地下中世纪厨房博物馆", lat: 51.3807, lng: -2.3583 },
        { name: "The Pump Room Restaurant", query: "The Pump Room Restaurant, Bath, United Kingdom", type: "简奥斯汀时代音乐茶厅", price: "人均¥280–420", priceCny: 350, note: "罗马浴场旁新古典大厅，伴随现场钢琴三重奏享用英式下午茶并试饮温泉水", lat: 51.3811, lng: -2.3596 },
        { name: "The Scallop Shell", query: "The Scallop Shell, Bath, United Kingdom", type: "全英获奖炸鱼薯条", price: "人均¥160–240", priceCny: 195, note: "全英顶流海鲜炸鱼薯条馆，每日从康沃尔直运鲜鱼，面糊轻脆不油腻", lat: 51.3827, lng: -2.3652 },
        { name: "Beckford Bottle Shop", query: "Beckford Bottle Shop, Bath, United Kingdom", type: "口碑葡萄酒小馆", price: "人均¥240–360", priceCny: 300, note: "乔治亚老街上的高分酒馆与小盘时令英式料理，本地食客极力推崇", lat: 51.3849, lng: -2.3617 }
      ],
      tip: "罗马浴场与 Thermae Bath Spa 屋顶温泉池强烈建议提前网上预约；巴斯老城不大，从伦敦帕丁顿乘火车仅 1 小时 20 分钟，住一晚体验夜色下的修道院与新月楼远胜赶场一日游。"
    }
  },

  izmir: {
    stay: {
      districts: [
        { name: "阿尔桑贾克与科尔东海滨 (Alsancak / Kordon)", tag: "首推 · 爱琴海落日与夜生活", why: "伊兹密尔最时髦松弛的街区，海滨长廊散步、酒馆咖啡馆林立，乘渡轮与轻轨便捷。" },
        { name: "科纳克广场周边 (Konak)", tag: "历史地标 · 巴扎步行圈", why: "紧邻百年钟楼与凯梅拉尔蒂大巴扎，往返机场地铁与轮渡码头极方便。" },
        { name: "阿拉恰特 (Alaçatı，切什梅半岛)", tag: "蓝白石屋度假延伸", why: "距市区约 1 小时车程，若侧重爱琴海风情小镇与风帆冲浪，可安排 1–2 晚。" }
      ],
      avoid: "巴斯马内 (Basmane) 火车站深处小巷老旧且入夜人杂，选酒店尽量靠近海滨大道 (Kordon) 或阿尔桑贾克。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥600–1,250/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Lotus Garden Hostel", query: "Lotus Garden Hostel, Izmir, Turkey", area: "阿尔桑贾克老宅区", priceCny: 190, priceHint: "约¥150–260", note: "带清幽院落的高分精品青旅，距海滨大道与轻轨站步行仅数分钟", lat: 38.4368, lng: 27.1456 },
        { tier: "舒适/连锁", name: "Izmir Marriott Hotel", query: "Izmir Marriott Hotel, Izmir, Turkey", area: "科尔东海滨大道", priceCny: 1280, priceHint: "约¥1,050–1,650", note: "正面爱琴海湾的现代万豪，屋顶无边泳池看日落视野绝佳", lat: 38.4257, lng: 27.1319 },
        { tier: "口碑精品", name: "Key Hotel", query: "Key Hotel, Izmir, Turkey", area: "科纳克海滨", priceCny: 1550, priceHint: "约¥1,250–2,050", note: "百年银行历史建筑改建的极简海景精品酒店，私密服务与酒单出色", lat: 38.4216, lng: 27.1296 },
        { tier: "传奇奢华", name: "Swissotel Buyuk Efes Izmir", query: "Swissotel Buyuk Efes Izmir, Izmir, Turkey", area: "共和国广场花园", priceCny: 1850, priceHint: "约¥1,500–2,500", note: "伊兹密尔半世纪传奇五星地标，坐拥大片雕塑花园与爱琴海全景泳池", lat: 38.4284, lng: 27.1369 }
      ]
    },
    food: {
      budgetText: "街头酥饼与烤肉 ¥35–75 · 爱琴海海鲜酒馆 ¥150–280",
      dishes: [
        { name: "伊兹密尔起酥饼 (Boyoz)", price: "15–25 TRY", note: "塞法迪犹太移民传入的层层酥香油酥饼，配水煮蛋与土耳其红茶是本地标配早餐" },
        { name: "烤奶酪香肠三明治 (Kumru)", price: "140–220 TRY", note: "芝麻长面包夹炭烤图卢姆奶酪、土耳其香肠与番茄，伊兹密尔街头宵夜之王" },
        { name: "橄榄油爱琴海冷盘与烤章鱼 (Aegean Meze)", price: "250–480 TRY", note: "朝鲜蓟、海蓬子、酿西葫芦花配炭烤章鱼须，佐茴香酒 Raki 吹海风" }
      ],
      spots: [
        { name: "Dostlar Firini", query: "Dostlar Firini, Izmir, Turkey", type: "国民早餐酥饼老铺", price: "人均¥20–35", priceCny: 28, note: "阿尔桑贾克几十年传奇烘焙坊，现烤原味、朝鲜蓟与巧克力 Boyoz 必试", lat: 38.4384, lng: 27.1434 },
        { name: "Deniz Restaurant", query: "Deniz Restaurant, Izmir, Turkey", type: "海滨老牌海鲜名店", price: "人均¥240–380", priceCny: 310, note: "1981 年开业于科尔东海滨，三十余种冷盘与当日鲜鱼水准数十年如一日", lat: 38.4316, lng: 27.1372 },
        { name: "Kemeralti Bazaar", query: "Kemeralti Bazaar, Izmir, Turkey", type: "奥斯曼千年大巴扎食巷", price: "人均¥45–85", priceCny: 65, note: "老城迷宫市集，藏着百年炭烤肉丸、石榴汁摊与土耳其咖啡沙煮老馆", lat: 38.4198, lng: 27.1328 },
        { name: "Tavaci Recep Usta", query: "Tavaci Recep Usta, Alsancak, Izmir, Turkey", type: "安纳托利亚烤羊名店", price: "人均¥180–280", priceCny: 230, note: "海滨老洋房里的慢烤羊肩与肋排口碑名店，免费开胃前菜极丰盛", lat: 38.4375, lng: 27.1419 }
      ],
      tip: "伊兹密尔是从市区出发一日往返以弗所 (Ephesus) 与希林杰村的最佳基地；傍晚在 Kordon 海滨长廊草坪看日落、搭市区渡轮到卡什亚卡 (Karşıyaka) 极有本地生活感。"
    }
  },

  shiraz: {
    stay: {
      districts: [
        { name: "历史老城区 (Historic Quarter / Sang-e Siah)", tag: "首推 · 粉红清真寺步行圈", why: "传统波斯庭院老宅精品酒店密集，步行可达莫克清真寺、瓦基尔巴扎与光明王之墓。" },
        { name: "赞德大道与现代中心 (Zand Boulevard)", tag: "交通便利 · 商旅稳妥", why: "主干道打车去波斯波利斯、哈菲兹墓与天堂花园顺畅，现代星级酒店多在此区。" }
      ],
      avoid: "伊朗因国际金融制裁无法刷 Visa/Mastercard，国际订房平台往往显示无房，需通过本地代理或直接联系酒店邮件预订并带足欧元/美元现金。",
      priceTiers: { budget: "¥110–220/晚", mid: "¥350–700/晚", luxury: "¥900+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Niayesh Boutique Hotel", query: "Niayesh Boutique Hotel, Shiraz, Iran", area: "老城历史街区", priceCny: 160, priceHint: "约¥110–240", note: "百年波斯四合院改造的人气背包客与庭院旅馆，喷泉茶座氛围迷人", lat: 29.6114, lng: 52.5426 },
        { tier: "舒适/连锁", name: "Zandiyeh Hotel", query: "Zandiyeh Hotel, Shiraz, Iran", area: "瓦基尔巴扎北侧", priceCny: 720, priceHint: "约¥580–950", note: "融合赞德王朝建筑美学的五星酒店，带传统波斯浴室与恒温泳池", lat: 29.6175, lng: 52.5469 },
        { tier: "口碑精品", name: "Forough Boutique Hotel", query: "Forough Boutique Hotel, Shiraz, Iran", area: "老城石巷内", priceCny: 540, priceHint: "约¥420–720", note: "恺加王朝贵族宅邸修复，彩绘玻璃窗与柑橘中庭极出片、服务贴心", lat: 29.6118, lng: 52.5409 },
        { tier: "高端度假", name: "Shiraz Grand Hotel", query: "Shiraz Grand Hotel, Shiraz, Iran", area: "古兰经门山坡", priceCny: 880, priceHint: "约¥720–1,150", note: "俯瞰设拉子全城的现代地标五星，船型外观与宽阔观景餐厅气派", lat: 29.6368, lng: 52.5612 }
      ]
    },
    food: {
      budgetText: "巴扎小吃与冰沙 ¥20–45 · 波斯传统正餐 ¥70–150",
      dishes: [
        { name: "设拉子羊肉茄子焖饭 (Kalam Polo Shirazi)", price: "250,000–450,000 IRR", note: "设拉子独有风味：藏红花米饭拌香料卷心菜与迷你肉丸，清香不腻" },
        { name: "玫瑰水粉丝冰沙 (Faloodeh Shirazi)", price: "80,000–150,000 IRR", note: "设拉子发源的古老甜品：细淀粉粉丝拌玫瑰糖浆碎冰，淋青柠汁或酸樱桃汁" },
        { name: "藏红花烤羊排与酸石榴炖鸡 (Fesenjan / Shishlik)", price: "450,000–850,000 IRR", note: "伊朗国宴级核桃石榴酱慢炖鸡，配炭烤焦香藏红花鸡肉串与黄油米饭" }
      ],
      spots: [
        { name: "Sharzeh Restaurant", query: "Sharzeh Restaurant, Shiraz, Iran", type: "瓦基尔巴扎传奇名店", price: "人均¥85–140", priceCny: 110, note: "紧邻瓦基尔巴扎的半地下波斯传统大堂，现场演奏波斯音乐、烤肉与炖菜俱佳", lat: 29.6149, lng: 52.5466 },
        { name: "Haft Khan Restaurant", query: "Haft Khan Restaurant, Shiraz, Iran", type: "七层波斯餐饮综合体", price: "人均¥110–190", priceCny: 145, note: "古兰经门旁地标食府，囊括传统波斯地毯席、现代自助与屋顶咖啡厅", lat: 29.6345, lng: 52.5594 },
        { name: "Kateh Mas", query: "Kateh Mas, Shiraz, Iran", type: "老城地下庭院家常菜", price: "人均¥75–120", priceCny: 95, note: "砖拱老屋里的设拉子家常风味，卷心菜肉丸焖饭与石榴炖鸡备受好评", lat: 29.6168, lng: 52.5425 },
        { name: "Baba Bastani", query: "Baba Bastani, Shiraz, Iran", type: "国民玫瑰冰沙老铺", price: "人均¥18–35", priceCny: 25, note: "本地人排队的传统甜品店，现挖藏红花开心果冰淇淋配设拉子 Faloodeh", lat: 29.6223, lng: 52.5461 }
      ],
      tip: "伊朗日常标价习惯用 Toman（1 Toman = 10 Rial），结账务必确认单位；粉红清真寺（莫克清真寺）最佳光线在冬季早 8:00–9:30，住老城步行前往最省心。"
    }
  },

  saltlakecity: {
    stay: {
      districts: [
        { name: "市中心与圣殿广场 (Downtown / Temple Square)", tag: "首推 · 轻轨直达机场", why: "TRAX 绿线 20 分钟直达机场，步行覆盖圣殿广场、议会大厦与市中心食肆。" },
        { name: "糖屋区与第九南街 (Sugar House / 9th & 9th)", tag: "本地文艺 · 咖啡小馆", why: "远离商务区喧嚣，树荫街道汇集独立书店、精酿酒吧与高分早午餐。" },
        { name: "帕克城 (Park City，距市区40分钟)", tag: "冬季滑雪与山地度假", why: "冬季粉雪季与圣丹斯电影节核心基地，高端雪场度假村云集。" }
      ],
      avoid: "Pioneer Park 西侧至 Rio Grande 一带夜间流浪者较多，建议选择 Main Street 以东或圣殿广场北侧酒店。",
      priceTiers: { budget: "¥580–950/晚", mid: "¥1,250–2,100/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Avenues Hostel", query: "The Avenues Hostel, Salt Lake City, USA", area: "阿维纽斯历史住宅区", priceCny: 360, priceHint: "约¥280–480", note: "盐湖城口碑最稳的百年老宅青旅，社区安静安全，步行 15 分钟到圣殿广场", lat: 40.7722, lng: -111.8835 },
        { tier: "舒适/连锁", name: "Kimpton Hotel Monaco Salt Lake City", query: "Kimpton Hotel Monaco Salt Lake City, Salt Lake City, USA", area: "市中心主街", priceCny: 1580, priceHint: "约¥1,300–2,100", note: "1924 年历史银行大楼改造的潮牌精品连锁，傍晚免费社交品酒氛围极佳", lat: 40.7646, lng: -111.8913 },
        { tier: "口碑精品", name: "The Asher Adams, Autograph Collection", query: "The Asher Adams, Salt Lake City, USA", area: "联合太平洋老火车站", priceCny: 2150, priceHint: "约¥1,800–2,800", note: "百年宏伟联合车站华丽变身万豪傲途格，挑高壁画大厅与法式酒廊惊艳", lat: 40.7689, lng: -111.9038 },
        { tier: "传奇奢华", name: "The Grand America Hotel", query: "The Grand America Hotel, Salt Lake City, USA", area: "市中心南主街", priceCny: 2850, priceHint: "约¥2,300–3,800", note: "盐湖城地标级欧式奢华大饭店，意大利大理石浴室、花园泳池与下午茶", lat: 40.7568, lng: -111.8902 }
      ]
    },
    food: {
      budgetText: "街头塔可与汉堡 ¥80–150 · 美式牛排/精酿正餐 ¥220–420",
      dishes: [
        { name: "犹他熏牛肉汉堡 (Pastrami Burger)", price: "$13–18", note: "盐湖城希腊裔移民发明的本地传奇：牛肉饼上叠厚切熏牛肉配特色炸薯条酱 Fry Sauce" },
        { name: "瓦萨奇山地烤鳟鱼 (Utah Mountain Trout)", price: "$26–36", note: "落基山冷水溪流鳟鱼，黄油杏仁香煎配时令烤蔬" },
        { name: "蜂蜜黄油司康与炸面饼 (Utah Scone)", price: "$6–10", note: "犹他本地俗称 Scone 的蓬松金黄炸面团，浇蜂蜜黄油趁热吃" }
      ],
      spots: [
        { name: "Red Iguana", query: "Red Iguana, Salt Lake City, USA", type: "全美闻名莫雷酱墨西哥菜", price: "人均¥150–230", priceCny: 190, note: "盐湖城排队王老字号，提供 7 种以上自制黑/红/杏仁 Mole 酱试吃品鉴", lat: 40.7718, lng: -111.9125 },
        { name: "Crown Burgers", query: "Crown Burgers, Salt Lake City, USA", type: "本地熏牛肉汉堡发源老店", price: "人均¥85–120", priceCny: 100, note: "1978 年创立的家族快餐传奇，招牌熏牛肉汉堡配本地粉色 Fry Sauce 绝配", lat: 40.7649, lng: -111.8809 },
        { name: "Copper Onion", query: "Copper Onion, Salt Lake City, USA", type: "市中心新美式口碑名店", price: "人均¥240–380", priceCny: 310, note: "本地主厨主理的时令小馆，乳清干酪饺子、和牛汉堡与鸡尾酒极受追捧", lat: 40.7625, lng: -111.8878 },
        { name: "Squatters Pub Brewery", query: "Squatters Pub Brewery, Salt Lake City, USA", type: "1989年精酿先驱酒馆", price: "人均¥160–240", priceCny: 200, note: "犹他最早的精酿啤酒坊之一，大麦精酿配美式烧烤与山地氛围", lat: 40.7625, lng: -111.8955 }
      ],
      tip: "犹他州酒精法规较严，高酒精度烈酒与葡萄酒需在州营酒类专卖店 (DABS) 购买，但市区餐厅和精酿酒吧正常供应现打生啤与鸡尾酒；这里是自驾黄石、大提顿及犹他五大国家公园的绝佳门户。"
    }
  },

  oaxaca: {
    stay: {
      districts: [
        { name: "圣多明各与历史中心 (Centro / Santo Domingo)", tag: "首推 · 殖民彩墙步行圈", why: "步行覆盖大教堂、圣多明各教堂、民族植物园与各大菜市场，餐饮艺廊最密集。" },
        { name: "哈拉特拉科区 (Jalatlaco)", tag: "石板涂鸦 · 静谧文艺", why: "彩色矮房与亡灵节壁画满街，离市中心步行 10 分钟却清净许多，精品民宿集中。" },
        { name: "索奇米尔科老区 (Xochimilco)", tag: "百年水渠 · 慢调生活", why: "瓦哈卡最古老街区之一，保留殖民石拱水渠与手工艺坊，适合深度慢住。" }
      ],
      avoid: "长途汽车总站 (Central de Abastos) 周边夜间治安较差，且清晨极其嘈杂，切勿贪便宜住市场旁。",
      priceTiers: { budget: "¥160–340/晚", mid: "¥680–1,450/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina Oaxaca", query: "Selina Oaxaca, Oaxaca, Mexico", area: "市中心索卡洛广场旁", priceCny: 260, priceHint: "约¥200–380", note: "位置无敌的殖民老宅设计青旅，中庭树荫与屋顶露台社交氛围好", lat: 17.0617, lng: -96.7273 },
        { tier: "舒适/连锁", name: "Grand Fiesta Americana Oaxaca", query: "Grand Fiesta Americana Oaxaca, Oaxaca, Mexico", area: "中心区东侧", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "现代墨西哥高端连锁，火山石建筑配恒温泳池与梅斯卡尔酒吧，步行 10 分钟至圣多明各", lat: 17.0672, lng: -96.7204 },
        { tier: "口碑精品", name: "Hotel Escondido Oaxaca", query: "Hotel Escondido Oaxaca, Oaxaca, Mexico", area: "历史中心西侧", priceCny: 2350, priceHint: "约¥1,950–3,100", note: "Grupo Habita 打造，19 世纪法式殖民老宅与现代极简混凝土庭院碰撞", lat: 17.0631, lng: -96.7294 },
        { tier: "传奇奢华", name: "Quinta Real Oaxaca", query: "Quinta Real Oaxaca, Oaxaca, Mexico", area: "圣多明各步行3分钟", priceCny: 2900, priceHint: "约¥2,400–4,000", note: "1576 年圣卡塔琳娜修道院原址改建的国宝级古迹酒店，拱廊喷泉宛如博物馆", lat: 17.0652, lng: -96.7248 }
      ]
    },
    food: {
      budgetText: "菜市场烤肉与玉米饼 ¥35–80 · 瓦哈卡名厨正餐 ¥220–480",
      dishes: [
        { name: "七色莫雷酱 (Mole Negro / Coloradito)", price: "180–320 MXN", note: "瓦哈卡灵魂料理：二十余种干辣椒、香料、坚果与黑巧克力慢熬，浇在嫩鸡或火鸡上" },
        { name: "炭烤大脆玉米饼 (Tlayuda)", price: "90–150 MXN", note: "瓦哈卡披萨：巨型薄玉米饼抹猪油黑豆泥、拉丝瓦哈卡奶酪与炭烤牛肉干" },
        { name: "炭火烤蚱蜢与梅斯卡尔酒 (Chapulines & Mezcal)", price: "60–180 MXN", note: "蒜香青柠盐炒小蚱蜢酥脆咸香，配烟熏龙舌兰梅斯卡尔与橙片虫盐" }
      ],
      spots: [
        { name: "Mercado 20 de Noviembre", query: "Mercado 20 de Noviembre, Oaxaca, Mexico", type: "炭火烤肉烟火走廊", price: "人均¥55–95", priceCny: 75, note: "著名的 Pasillo de Humo 烟雾长廊，现挑现烤牛肉辣肠配青葱仙人掌与手拍玉米饼", lat: 17.0589, lng: -96.7267 },
        { name: "Casa Oaxaca El Restaurante", query: "Casa Oaxaca El Restaurante, Oaxaca, Mexico", type: "拉美50佳露台名店", price: "人均¥320–480", priceCny: 400, note: "正对圣多明各教堂的屋顶餐厅，桌边现捣石臼莎莎酱与黑莫雷乳鸽惊艳", lat: 17.0654, lng: -96.7235 },
        { name: "Criollo", query: "Criollo, Oaxaca, Mexico", type: "名厨柴火花园餐厅", price: "人均¥380–550", priceCny: 460, note: "Enrique Olvera 与 Luis Arellano 联手打造的每日时令菜单，土灶烤制极具仪式感", lat: 17.0668, lng: -96.7289 },
        { name: "Boulenc", query: "Boulenc, Oaxaca, Mexico", type: "现象级酸种面包早午餐", price: "人均¥70–120", priceCny: 95, note: "瓦哈卡人气最旺的手工烘焙与早午餐庭院，发酵酸面包与本地蜂蜜奶酪必点", lat: 17.0642, lng: -96.7259 }
      ],
      tip: "瓦哈卡是墨西哥美食之都，亡灵节（10 月底–11 月初）需提前半年以上订房；去市场吃小吃带现金比索，买梅斯卡尔建议去小酒馆 Mezcaleria 试喝野生龙舌兰单桶款。"
    }
  },

  uluru: {
    stay: {
      districts: [
        { name: "艾尔斯岩度假村 (Ayers Rock Resort, Yulara)", tag: "唯一核心 · 全档次垄断区", why: "乌鲁鲁国家公园外唯一合法住宿区，涵盖从露营地到五星酒店的全系选择，有免费环线接驳巴士。" },
        { name: "经度131沙丘营地 (Longitude 131°)", tag: "顶级野奢 · 推窗见巨岩", why: "建在专属红色沙丘之上，仅 16 座帐篷套房直面乌鲁鲁日出日落，全包顶级红土荒漠体验。" }
      ],
      avoid: "乌鲁鲁距离爱丽斯泉 (Alice Springs) 车程长达 4.5–5 小时，切勿为了省住宿费住爱丽斯泉当天往返，务必直接住尤拉拉度假村。",
      priceTiers: { budget: "¥450–950/晚", mid: "¥1,800–3,200/晚", luxury: "¥14,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Outback Hotel & Lodge", query: "Outback Hotel & Lodge, Yulara, Australia", area: "尤拉拉度假村西侧", priceCny: 680, priceHint: "约¥420–980", note: "度假村内高性价比之选，提供青旅床位与简易标间，楼下即人气自助烧烤吧", lat: -25.2442, lng: 130.9854 },
        { tier: "舒适/连锁", name: "Desert Gardens Hotel", query: "Desert Gardens Hotel, Yulara, Australia", area: "尤拉拉中心花园", priceCny: 2150, priceHint: "约¥1,800–2,800", note: "度假村内唯一有部分客房可远眺乌鲁鲁的酒店，坐落于红土荒漠植物园中", lat: -25.2403, lng: 130.9889 },
        { tier: "高端度假", name: "Sails in the Desert", query: "Sails in the Desert, Yulara, Australia", area: "尤拉拉旗舰核心", priceCny: 2950, priceHint: "约¥2,400–3,900", note: "巨型白色帆篷地标五星酒店，配热带树荫泳池、原住民画廊与高级餐厅", lat: -25.2398, lng: 130.9837 },
        { tier: "传奇奢华", name: "Longitude 131", query: "Longitude 131, Yulara, Australia", area: "乌鲁鲁私密沙丘", priceCny: 16500, priceHint: "约¥14,500+（全包）", note: "澳洲最传奇野奢营地，躺在床上看巨岩变色，含专属向导与星空晚宴", lat: -25.2506, lng: 130.9818 }
      ]
    },
    food: {
      budgetText: "超市自炊与自助烧烤 ¥120–220 · 星空晚宴/酒店正餐 ¥350–1,200",
      dishes: [
        { name: "澳洲袋鼠肉与鸸鹋炭烤 (Outback BBQ)", price: "AUD 35–55", note: "红土中心特色：亲自在炭火炉上烤制袋鼠排、鳄鱼香肠与澳洲肉眼牛排" },
        { name: "原生灌木香料炙烤尖吻鲈 (Bush Tucker Barramundi)", price: "AUD 42–58", note: "结合柠檬桃金娘、沙漠青柠等原住民采集香料烹制的澳洲鲜鱼" },
        { name: "寂静之声星空晚宴 (Sounds of Silence)", price: "AUD 285/人", note: "沙丘日落香槟配三道式灌木风味自助，熄灯后由天文学家讲解南半球银河" }
      ],
      spots: [
        { name: "Outback BBQ and Bar", query: "Outback BBQ and Bar, Yulara, Australia", type: "红土特色自助烧烤", price: "人均¥180–280", priceCny: 230, note: "度假村最具烟火气的夜晚去处，自选牛排袋鼠肉现烤配现场乡村乐队", lat: -25.2443, lng: 130.9856 },
        { name: "Ilkari Restaurant", query: "Ilkari Restaurant, Yulara, Australia", type: "风帆酒店旗舰自助", price: "人均¥320–460", priceCny: 390, note: "Sails in the Desert 内高水准自助餐厅，海鲜冷盘与灌木香料烤肉丰盛", lat: -25.2397, lng: 130.9838 },
        { name: "Arnguli Grill & Restaurant", query: "Arnguli Grill, Yulara, Australia", type: "原生香料牛排馆", price: "人均¥350–520", priceCny: 430, note: "Desert Gardens 内的高品质单点正餐，澳洲和牛与南澳佳酿搭配考究", lat: -25.2402, lng: 130.9891 },
        { name: "Kulata Academy Cafe", query: "Kulata Academy Cafe, Yulara, Australia", type: "原住民培训咖啡简餐", price: "人均¥75–120", priceCny: 95, note: "城镇广场内支持原住民青年的温暖咖啡馆，日出徒步归来吃早午餐首选", lat: -25.2421, lng: 130.9873 }
      ],
      tip: "尤拉拉镇广场有 IGA 超市可买食材和饮用水，大幅节省红土高物价开支；10 月至次年 3 月苍蝇极多，务必提前买防蝇头罩，国家公园门票需提前在线购买。"
    }
  },

  mostar: {
    stay: {
      districts: [
        { name: "老桥历史核心区 (Stari Grad)", tag: "首推 · 推窗见奥斯曼石桥", why: "清晨与入夜避开一日游旅游团后，独自漫步鹅卵石古街与内雷特瓦河畔极美。" },
        { name: "西岸新城与西班牙广场 (West Mostar)", tag: "现代平缓 · 停车方便", why: "地势平坦无石阶拉箱之苦，大型超市与本地平价餐厅多，步行至老桥约 15 分钟。" }
      ],
      avoid: "老城核心区全为陡峭湿滑鹅卵石路且禁止机动车驶入，带大件行李务必确认酒店是否提供接驳或选老城边缘带停车场的客栈。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥420–850/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Majdas", query: "Hostel Majdas, Mostar, Bosnia and Herzegovina", area: "长途车站附近静街", priceCny: 160, priceHint: "约¥130–220", note: "波黑传奇家庭经营青旅，手工波斯尼亚早餐与黑塞哥维那深度一日游封神", lat: 43.3479, lng: 17.8132 },
        { tier: "舒适/连锁", name: "Hotel Mepas", query: "Hotel Mepas, Mostar, Bosnia and Herzegovina", area: "西岸商业中心", priceCny: 880, priceHint: "约¥720–1,150", note: "莫斯塔尔设施最现代的五星酒店，带室内恒温泳池、水疗与大型购物中心", lat: 43.3484, lng: 17.8049 },
        { tier: "口碑精品", name: "Hotel-Restaurant Kriva Cuprija", query: "Hotel Kriva Cuprija, Mostar, Bosnia and Herzegovina", area: "小弯桥溪畔", priceCny: 720, priceHint: "约¥560–950", note: "紧邻 16 世纪小石桥的遗产石屋酒店，溪流露台餐厅与传统波斯尼亚装饰迷人", lat: 43.3369, lng: 17.8136 },
        { tier: "口碑精品", name: "Hotel Almira", query: "Hotel Almira, Mostar, Bosnia and Herzegovina", area: "老桥步行1分钟", priceCny: 780, priceHint: "约¥620–1,050", note: "老城黄金地段高分精品酒店，部分阳台房推门即听潺潺河水、免费停车省心", lat: 43.3364, lng: 17.8144 }
      ]
    },
    food: {
      budgetText: "炭烤肉卷与酥饼 ¥30–60 · 河景波斯尼亚正餐 ¥90–180",
      dishes: [
        { name: "巴尔干炭烤肉肠饼 (Ćevapi)", price: "10–14 BAM", note: "松软烤大饼 Somun 夹十条炭烤牛羊肉香肠，配生洋葱碎与奶酪酱 Kajmak" },
        { name: "波斯尼亚酿蔬菜拼盘 (Bosanski Sahan)", price: "18–26 BAM", note: "洋葱、葡萄叶、彩椒与西葫芦塞入香料肉馅慢炖，酸奶点睛" },
        { name: "铜壶波斯尼亚咖啡与果仁蜜饼 (Bosanska Kafa)", price: "5–9 BAM", note: "铜质长柄壶现煮浓咖啡配一块土耳其软糖，在老桥畔慢慢啜饮" }
      ],
      spots: [
        { name: "Sadrvan", query: "Sadrvan Restaurant, Mostar, Bosnia and Herzegovina", type: "奥斯曼庭院传统名店", price: "人均¥95–150", priceCny: 120, note: "老桥西侧人气最旺的传统餐厅，侍者着民族服饰，酿蔬菜拼盘与炖牛肉口碑极佳", lat: 43.3372, lng: 17.8141 },
        { name: "Tima-Irma", query: "Tima-Irma, Mostar, Bosnia and Herzegovina", type: "巷内炭烤肉肠神店", price: "人均¥50–90", priceCny: 70, note: "家族经营小馆，炭烤肉拼盘分量惊人、火候多汁，常年稳居全城高分榜首", lat: 43.3376, lng: 17.8147 },
        { name: "Hindin Han", query: "Hindin Han, Mostar, Bosnia and Herzegovina", type: "水畔石屋老牌馆", price: "人均¥85–140", priceCny: 110, note: "拉多博利亚溪畔的百年石屋，烤内雷特瓦河鳟鱼与黑塞哥维那红酒 Blatina 出色", lat: 43.3368, lng: 17.8129 },
        { name: "Cafe de Alma", query: "Cafe de Alma, Mostar, Bosnia and Herzegovina", type: "手工烘焙波斯尼亚咖啡馆", price: "人均¥25–45", priceCny: 35, note: "老板现场讲解并手磨煮制传统波斯尼亚咖啡，安静庭院远离游客喧嚣", lat: 43.3362, lng: 17.8146 }
      ],
      tip: "波黑使用波斯尼亚马克 (BAM)，老城虽普遍接受欧元现金但找零常按较低汇率，建议备少量马克或刷卡；夏季 7–8 月莫斯塔尔白天气温常超 38℃，务必选清晨和傍晚逛老城。"
    }
  },

  kotor: {
    stay: {
      districts: [
        { name: "科托尔古城内 (Stari Grad)", tag: "首推 · 威尼斯中世纪石巷", why: "出房门即圣特里芬大教堂、猫咪广场与城墙登山口，夜色古城幽静迷人。" },
        { name: "多布罗塔水岸 (Dobrota)", tag: "峡湾海景 · 静谧亲水栈桥", why: "沿科托尔湾延伸的阳光海岸线，步行 15–25 分钟入古城，带私家下海栈桥与停车位。" },
        { name: "佩拉斯特古镇 (Perast)", tag: "巴洛克贵族水乡 · 极致浪漫", why: "距科托尔 20 分钟车程，直面圣母岩双岛，适合预算充裕、追求静奢度假的旅客。" }
      ],
      avoid: "夏季大型邮轮靠港日（10:00–15:00）古城拥挤不堪，且古城内无电梯需搬箱爬楼；自驾切忌指望在城门口免费停车。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥780–1,600/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Old Town Hostel Kotor", query: "Old Town Hostel Kotor, Kotor, Montenegro", area: "古城南门石屋", priceCny: 220, priceHint: "约¥170–320", note: "13 世纪威尼斯石屋改造的人气青旅，自带泳池露台与黑山一日游团", lat: 42.4239, lng: 18.7706 },
        { tier: "舒适/连锁", name: "Hyatt Regency Kotor Bay Resort", query: "Hyatt Regency Kotor Bay Resort, Kotor, Montenegro", area: "多尼奥斯托利夫海湾", priceCny: 1680, priceHint: "约¥1,350–2,400", note: "坐拥峡湾私家海滩与恒温泳池的凯悦度假村，避开古城喧嚣又看尽山海", lat: 42.4631, lng: 18.7134 },
        { tier: "口碑精品", name: "Hotel Cattaro", query: "Hotel Cattaro, Kotor, Montenegro", area: "古城武器广场", priceCny: 1350, priceHint: "约¥1,050–1,900", note: "18 世纪总督府建筑改建，航海艺术主题鲜明，推窗直望古城钟楼", lat: 42.4252, lng: 18.7701 },
        { tier: "传奇奢华", name: "Huma Kotor Bay Hotel and Villas", query: "Huma Kotor Bay Hotel and Villas, Dobrota, Montenegro", area: "多布罗塔私家海滩", priceCny: 2950, priceHint: "约¥2,400–4,200", note: "科托尔湾一线设计师海滨度假村，拥有全湾少见的细沙私家海滩与无边池", lat: 42.4449, lng: 18.7654 }
      ]
    },
    food: {
      budgetText: "意式披萨与烤肉 ¥65–110 · 亚得里亚海鲜正餐 ¥200–380",
      dishes: [
        { name: "布扎拉白酒煮青口 (Buzara Mussels)", price: "€14–20", note: "科托尔湾本地养殖青口贝，以橄榄油、蒜末、白葡萄酒与欧芹快煮鲜甜多汁" },
        { name: "黑山墨鱼汁烩饭 (Crni Rižot)", price: "€16–22", note: "亚得里亚海沿岸经典，鲜墨鱼与墨囊慢熬烩饭，撒帕玛森奶酪鲜香浓郁" },
        { name: "涅古什烟熏火腿奶酪拼盘 (Njeguški Pršut)", price: "€12–18", note: "洛夫琴山风干烟熏火腿配橄榄与手工绵羊奶酪，佐黑山 Vranac 干红绝佳" }
      ],
      spots: [
        { name: "Konoba Scala Santa", query: "Konoba Scala Santa, Kotor, Montenegro", type: "古城百年海鲜小酒馆", price: "人均¥210–320", priceCny: 265, note: "1931 年开业于老广场树荫下，黑山传统海鲜锅与烤章鱼水准极稳", lat: 42.4237, lng: 18.7717 },
        { name: "Konoba Catovica Mlini", query: "Konoba Catovica Mlini, Morinj, Montenegro", type: "200年水磨坊传奇食府", price: "人均¥320–480", priceCny: 400, note: "峡湾莫里尼溪畔花园里的黑山顶级海鲜馆，孔雀漫步溪边、值得专程前往", lat: 42.4904, lng: 18.6502 },
        { name: "BBQ Tanjga", query: "BBQ Tanjga, Kotor, Montenegro", type: "肉食狂欢高性价比炭烤", price: "人均¥65–110", priceCny: 85, note: "古城南门外肉铺直营炭烤馆，现切现烤黑山烤肉拼盘分量惊人、本地人常排", lat: 42.4216, lng: 18.7712 },
        { name: "Forza Cafe", query: "Forza Cafe, Kotor, Montenegro", type: "古城奶油千层酥名店", price: "人均¥45–80", priceCny: 60, note: "武器广场旁的优雅甜品露台，招牌科托尔奶油酥皮蛋糕 Krempita 必点", lat: 42.4249, lng: 18.7706 }
      ],
      tip: "攀登圣约翰城堡城墙建议清晨 7:00 前或傍晚日落前出发，避开烈日与邮轮团；黑山虽非欧盟成员但直接使用欧元，刷卡普遍但山村与小巴士仍需现金。"
    }
  },

  ohrid: {
    stay: {
      districts: [
        { name: "奥赫里德古城山坡 (Old Town / Varoš)", tag: "首推 · 湖景红瓦木窗", why: "紧邻圣索菲亚教堂、古罗马剧场与卡内奥悬崖教堂，清晨俯瞰巴尔干最古老湖泊。" },
        { name: "湖滨大道与港口广场 (Lakefront Promenade)", tag: "平坦便利 · 吃逛轻松", why: "地势平坦免去古城陡坡拉箱之苦，码头乘船、夜市与咖啡馆触手可及。" }
      ],
      avoid: "古城顶部萨穆伊尔要塞附近巷道极陡且多数车辆禁入，大件行李入住前务必与房东确认接驳位置。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥420–850/晚", luxury: "¥1,350+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Sunny Lake Hostel", query: "Sunny Lake Hostel, Ohrid, North Macedonia", area: "古城入口广场旁", priceCny: 150, priceHint: "约¥110–210", note: "位置极佳的温馨背包客栈，公共阳台直望奥赫里德湖与老城红屋顶", lat: 41.1137, lng: 20.7991 },
        { tier: "舒适/连锁", name: "Hotel Tino Sveti Stefan", query: "Hotel Tino Sveti Stefan, Ohrid, North Macedonia", area: "东岸圣斯特凡湖畔", priceCny: 720, priceHint: "约¥580–960", note: "一线无遮挡湖景度假酒店，配湖畔泳池、私人沙滩与水疗中心", lat: 41.0772, lng: 20.7975 },
        { tier: "口碑精品", name: "Villa Varosh", query: "Villa Varosh, Ohrid, North Macedonia", area: "古城圣索菲亚教堂旁", priceCny: 540, priceHint: "约¥420–720", note: "奥斯曼风格挑檐老宅精品民宿，木质阳台的湖景日落堪称绝美", lat: 41.1125, lng: 20.7959 },
        { tier: "高端度假", name: "Hotel Su", query: "Hotel Su, Ohrid, North Macedonia", area: "湖滨大道东段", priceCny: 980, priceHint: "约¥780–1,350", note: "现代极简设计酒店，顶楼全景玻璃露台餐厅正对古城山坡与碧蓝湖面", lat: 41.1102, lng: 20.8058 }
      ]
    },
    food: {
      budgetText: "酥皮馅饼与烤肉 ¥30–60 · 湖畔马其顿正餐 ¥90–170",
      dishes: [
        { name: "陶罐焗白豆 (Tavče Gravče)", price: "220–320 MKD", note: "北马其顿国菜：红椒、洋葱与大白豆在陶罐中慢焗至绵密微辣，配烤香肠绝配" },
        { name: "奥赫里德湖烤鳟鱼 (Ohridska Pastrmka)", price: "950–1,400 MKD", note: "仅产于奥赫里德湖的远古特有鳟鱼，肉质细嫩鲜美（注意选合法合规供应期餐厅）" },
        { name: "巴尔干红椒茄子酱与烤肉饼 (Ajvar & Pljeskavica)", price: "300–450 MKD", note: "炭烤甜红椒慢熬的浓郁 Ajvar 酱，抹热面包或配炭烤肉饼极具乡土风味" }
      ],
      spots: [
        { name: "Kaneo Letna Bavca", query: "Kaneo Letna Bavca, Ohrid, North Macedonia", type: "悬崖教堂脚下湖畔馆", price: "人均¥100–160", priceCny: 130, note: "紧贴清澈湖水的木质露台，边赏卡内奥教堂绝景边吃烤湖鱼与白豆陶罐", lat: 41.1107, lng: 20.7897 },
        { name: "Restaurant Momir", query: "Restaurant Momir, Ohrid, North Macedonia", type: "老城水岸口碑老店", price: "人均¥120–180", priceCny: 150, note: "湖面浮台雅座，传统马其顿炖肉、烤鱼与本地 Tikveš 葡萄酒搭配考究", lat: 41.1114, lng: 20.7936 },
        { name: "Vkusno Kebab Shop", query: "Vkusno Kebab Shop, Ohrid, North Macedonia", type: "老巴扎平价炭烤名铺", price: "人均¥35–60", priceCny: 48, note: "本地人扎堆的十年平价炭烤小店，现烤肉肠 Kebapi 与 Shopska 沙拉物美价廉", lat: 41.1156, lng: 20.8007 },
        { name: "Dr. Falafel", query: "Dr. Falafel, Ohrid, North Macedonia", type: "高分创意素食简餐", price: "人均¥40–70", priceCny: 55, note: "老街人气小馆，现炸鹰嘴豆丸卷饼与鹰嘴豆泥是换口味的绝佳简餐", lat: 41.1149, lng: 20.8001 }
      ],
      tip: "北马其顿货币为第纳尔 (MKD)，老城小店与渡船常只收现金，建议在湖滨大道正规兑换点换汇；从湖滨码头坐小木船 10 分钟到卡内奥教堂再步行回古城是最省力又出片的路线。"
    }
  },

  kyiv: {
    stay: {
      districts: [
        { name: "黄金之门与索菲亚广场 (Zoloti Vorota / Old Kyiv)", tag: "首推 · 拜占庭金顶核心", why: "基辅最优雅安全的历史高地，步行直达圣索菲亚大教堂、圣米迦勒金顶修道院与精品咖啡街。" },
        { name: "波迪尔下城 (Podil)", tag: "安德烈斜坡 · 复古文艺", why: "第聂伯河畔的古老商贸区，石板路、独立书店、精酿酒吧与高分新乌克兰菜云集。" },
        { name: "佩切尔斯克与赫雷夏蒂克 (Pechersk / Khreshchatyk)", tag: "主干道与洞窟修道院", why: "紧邻独立广场与大型商场，交通枢纽便利，国际品牌五星酒店集中。" }
      ],
      avoid: "出发前务必密切关注最新安全预警与宵禁时间（目前基辅通常实行夜间宵禁），预订酒店时优先确认配备完善地下防空避难设施 (Shelter) 与备用电源的物业。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥520–1,100/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Dream Hostel Kyiv", query: "Dream Hostel Kyiv, Kyiv, Ukraine", area: "安德烈斜坡口", priceCny: 160, priceHint: "约¥120–230", note: "基辅口碑标杆设计青旅，位于波迪尔历史斜坡下，整洁现代且咖啡氛围极佳", lat: 50.4614, lng: 30.5174 },
        { tier: "舒适/连锁", name: "Radisson Blu Hotel, Kyiv Podil City Centre", query: "Radisson Blu Hotel Kyiv Podil, Kyiv, Ukraine", area: "波迪尔合同广场", priceCny: 920, priceHint: "约¥750–1,250", note: "坐落于波迪尔核心广场旁，餐饮、电车与步行游览均极省心，安全标准高", lat: 50.4646, lng: 30.5186 },
        { tier: "口碑精品", name: "11 Mirrors Design Hotel", query: "11 Mirrors Design Hotel, Kyiv, Ukraine", area: "国家歌剧院旁", priceCny: 1750, priceHint: "约¥1,450–2,300", note: "乌克兰首家 Design Hotels 成员，极简暗黑美学与顶楼鸡尾酒吧极具格调", lat: 50.4459, lng: 30.5119 },
        { tier: "传奇奢华", name: "Fairmont Grand Hotel Kyiv", query: "Fairmont Grand Hotel Kyiv, Kyiv, Ukraine", area: "波迪尔第聂伯河畔", priceCny: 2650, priceHint: "约¥2,200–3,600", note: "俯瞰第聂伯河的新古典宫殿式旗舰，中庭彩绘玻璃穹顶气势恢宏", lat: 50.4596, lng: 30.5256 }
      ]
    },
    food: {
      budgetText: "国民自助与馅饺 ¥35–75 · 现代乌克兰名厨正餐 ¥150–300",
      dishes: [
        { name: "乌克兰红菜汤 (Borscht)", price: "160–260 UAH", note: "联合国非遗名菜：甜菜根慢熬浓郁酸甜肉汤，必配酸奶油、蒜香小面包 Pampushky 与腌肥肉 Salo" },
        { name: "基辅爆浆黄油鸡排 (Chicken Kyiv)", price: "280–420 UAH", note: "金黄酥脆鸡胸裹着满满草本蒜香黄油，切开瞬间黄油流心四溢" },
        { name: "樱桃或土豆馅大饺子 (Varenyky)", price: "140–220 UAH", note: "乌克兰国民面食，咸口配炒洋葱培根、甜口酸樱桃蘸酸奶油与蜂蜜" }
      ],
      spots: [
        { name: "100 Rokiv Tomu Vpered", query: "100 Rokiv Tomu Vpered, Kyiv, Ukraine", type: "新乌克兰料理殿堂", price: "人均¥180–280", priceCny: 230, note: "名厨 Yevhen Klopotenko 主理，挖掘百年古食谱重塑红菜汤与野味料理", lat: 50.4562, lng: 30.5162 },
        { name: "Puzata Hata", query: "Puzata Hata, Kontraktova Square, Kyiv, Ukraine", type: "国民平价传统自助", price: "人均¥35–60", priceCny: 48, note: "乌克兰人日常食堂，一站式低价尝遍红菜汤、饺子、基辅鸡排与水果饮", lat: 50.4648, lng: 30.5171 },
        { name: "Kanapa Restaurant Salon", query: "Kanapa Restaurant Salon, Kyiv, Ukraine", type: "19世纪木屋精致乌菜", price: "人均¥200–320", priceCny: 260, note: "安德烈斜坡上的历史木建筑，分子料理手法演绎传统乌克兰美食与黑鱼子酱", lat: 50.4593, lng: 30.5166 },
        { name: "Kyiv Food Market", query: "Kyiv Food Market, Kyiv, Ukraine", type: "兵工厂改造摩登美食厅", price: "人均¥90–160", priceCny: 125, note: "阿森纳站旁红砖古建改造的时髦食集，汇聚二十余家本地精品档口与酒吧", lat: 50.4437, lng: 30.5469 }
      ],
      tip: "基辅地铁站深邃如地下宫殿（如阿森纳站、黄金之门站），同时承担防空功能；支持 Apple Pay/信用卡几乎覆盖全城咖啡馆与餐厅，出行请提前下载 Air Alert 预警应用并遵守当地规定。"
    }
  },

  rhodes: {
    stay: {
      districts: [
        { name: "罗德中世纪古城内 (Rhodes Old Town)", tag: "首推 · 骑士团石墙秘境", why: "欧洲保存最完整的十字军中世纪古城，住进古老奥斯曼或骑士团改造宅邸，夜游骑士街极震撼。" },
        { name: "林多斯白房子村 (Lindos)", tag: "爱琴海悬崖卫城 · 蓝白度假", why: "岛东南部绝美白色山村与圣保罗湾，适合自驾安排 1–2 晚海景放空。" },
        { name: "罗德新城海滨 (Rhodes New Town / Elli Beach)", tag: "现代海景 · 码头交通便", why: "步行 10 分钟入古城，临近细石海滩与渡轮码头，现代四五星酒店选择多。" }
      ],
      avoid: "法利拉基 (Faliraki) 主街偏廉价夜店与欧美派对客聚集区，追求历史美学或安静海景的旅客建议避开。",
      priceTiers: { budget: "¥300–580/晚", mid: "¥850–1,750/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Stay Hostel Rhodes", query: "Stay Hostel Rhodes, Rhodes, Greece", area: "新城核心步行圈", priceCny: 260, priceHint: "约¥200–380", note: "设施现代整洁的口碑设计青旅，步行 10 分钟可达古城门与艾莉海滩", lat: 36.4494, lng: 28.2216 },
        { tier: "舒适/连锁", name: "Mitsis Grand Hotel Beach Hotel", query: "Mitsis Grand Hotel, Rhodes, Greece", area: "新城西海岸", priceCny: 1450, priceHint: "约¥1,150–2,100", note: "紧邻爱琴海与古城的老牌五星海滨酒店，泳池餐饮全包省心", lat: 36.4535, lng: 28.2191 },
        { tier: "口碑精品", name: "Spirit of the Knights Boutique Hotel", query: "Spirit of the Knights Boutique Hotel, Rhodes, Greece", area: "中世纪古城深巷", priceCny: 1850, priceHint: "约¥1,450–2,600", note: "十字军与奥斯曼风格交融的传奇仅 6 间套房庭院酒店，私密如时光倒流", lat: 36.4437, lng: 28.2256 },
        { tier: "高端度假", name: "Lindos Blu Luxury Hotel & Suites", query: "Lindos Blu Luxury Hotel, Lindos, Rhodes, Greece", area: "林多斯海湾山崖", priceCny: 3600, priceHint: "约¥2,900+", note: "成人限定悬崖阶梯奢华度假村，无边泳池俯瞰维利查湾湛蓝海面", lat: 36.1036, lng: 28.0811 }
      ]
    },
    food: {
      budgetText: "卷饼与街边烤肉 ¥50–95 · 古城庭院希腊菜 ¥180–340",
      dishes: [
        { name: "罗德鹰嘴豆丸 (Pitaroudia)", price: "€7–10", note: "罗德岛招牌前菜：鹰嘴豆泥拌番茄、洋葱与薄荷炸至外酥里嫩，蘸酸奶黄瓜酱" },
        { name: "炭烤章鱼须与希腊沙拉 (Grilled Octopus)", price: "€16–22", note: "爱琴海现晒炭烤章鱼淋初榨橄榄油、柠檬汁与牛至，鲜弹带海风咸香" },
        { name: "慢炖羊腿或瓦罐炖肉 (Kleftiko)", price: "€17–24", note: "羊腿配菲达奶酪、土豆与迷迭香封炉慢烤数小时，软烂脱骨" }
      ],
      spots: [
        { name: "Tamam", query: "Tamam Restaurant, Rhodes, Greece", type: "新城口碑王希腊馆", price: "人均¥190–290", priceCny: 240, note: "家族经营近三十年的现象级希腊菜，慢炖羊肉、海鲜意面与免费甜点极圈粉，常排长队", lat: 36.4508, lng: 28.2202 },
        { name: "Marco Polo Mansion", query: "Marco Polo Mansion, Rhodes, Greece", type: "15世纪古城庭院名店", price: "人均¥280–420", priceCny: 350, note: "藏在古老奥斯曼花园里的浪漫精致希腊菜，树影烛光氛围堪称古城巅峰", lat: 36.4426, lng: 28.2266 },
        { name: "Nireas", query: "Nireas Restaurant, Rhodes, Greece", type: "古城老牌海鲜专营", price: "人均¥220–350", priceCny: 285, note: "索非亚广场旁专注爱琴海现捕海鲜与龙虾意面的老字号，海鲜新鲜度稳", lat: 36.4418, lng: 28.2259 },
        { name: "Mavrikos", query: "Mavrikos, Lindos, Rhodes, Greece", type: "1933年林多斯传奇餐厅", price: "人均¥260–400", priceCny: 330, note: "传至第三代的十二群岛创意传统菜标杆，墨鱼汁烩饭与藏红花海鲜口碑极佳", lat: 36.0912, lng: 28.0868 }
      ],
      tip: "古城主街苏格拉底街沿线部分拉客餐厅游客化较重，往僻静石巷或新城背街寻找本地食肆体验更佳；自驾环岛一天即可串起林多斯卫城与普拉索尼西双海交汇奇观。"
    }
  },

  syracuse: {
    stay: {
      districts: [
        { name: "奥提伽岛 (Ortigia)", tag: "首推 · 巴洛克海岛古城", why: "锡拉库萨的灵魂所在，一桥连通陆地，大教堂广场、阿瑞图萨泉、海滨日落与早市全在步行圈。" },
        { name: "尼亚波利斯考古区周边 (Neapolis)", tag: "自驾友好 · 紧邻古希腊剧场", why: "停车轻松且房价低于奥提伽岛，步行可达古希腊剧场与狄奥尼修斯之耳。" }
      ],
      avoid: "奥提伽岛实行严格限行区 (ZTL)，自驾切勿直接把车开进岛内小巷，务必停在入口大型停车场 (Talete 或 Molo Sant'Antonio) 后步行进岛。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥950–1,850/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "LOL Hostel Siracusa", query: "LOL Hostel Siracusa, Syracuse, Italy", area: "火车站与奥提伽之间", priceCny: 290, priceHint: "约¥230–400", note: "西西里口碑极佳的现代精品青旅，距火车站与进岛大桥均步行 10 分钟内", lat: 37.0686, lng: 15.2842 },
        { tier: "舒适/连锁", name: "Ortea Palace Hotel, Sicily, Autograph Collection", query: "Ortea Palace Hotel, Syracuse, Italy", area: "奥提伽岛小港湾", priceCny: 2150, priceHint: "约¥1,750–2,900", note: "1920 年老邮政宫改造的万豪傲途格五星，坐拥海港视野与优雅中庭水疗", lat: 37.0637, lng: 15.2917 },
        { tier: "口碑精品", name: "Algila Ortigia Charme Hotel", query: "Algila Ortigia Charme Hotel, Syracuse, Italy", area: "奥提伽东岸海滨", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "18 世纪贵族海景府邸修复，古典手绘瓷砖与推窗即见的爱奥尼亚海景", lat: 37.0604, lng: 15.2966 },
        { tier: "传奇奢华", name: "Grand Hotel Des Etrangers", query: "Grand Hotel Des Etrangers, Syracuse, Italy", area: "奥提伽阿瑞图萨泉畔", priceCny: 3400, priceHint: "约¥2,800+", note: "1906 年开业的历史海滨传奇大饭店，顶楼露台餐厅俯瞰大港日落无敌", lat: 37.0569, lng: 15.2923 }
      ]
    },
    food: {
      budgetText: "早市帕尼尼与炸饭团 ¥50–100 · 海岛西西里正餐 ¥200–360",
      dishes: [
        { name: "现切火腿奶酪帕尼尼 (Ortigia Panino)", price: "€7–10", note: "奥提伽早市传奇：现切西西里开心果香肠、布拉塔奶酪、番茄干与罗勒油夹脆面包" },
        { name: "诺托杏仁冰沙配布里欧修 (Granita di Mandorla)", price: "€4–6", note: "东西西里国民早餐：细腻香浓烤杏仁碎冰，掰温热软面包蘸着吃" },
        { name: "开心果鲜虾意面与金枪鱼排 (Pasta al Pistacchio / Tonno)", price: "€16–24", note: "埃特纳火山勃朗特开心果酱拌鲜红虾，或香煎爱奥尼亚海蓝鳍金枪鱼" }
      ],
      spots: [
        { name: "Caseificio Borderi", query: "Caseificio Borderi, Ortigia, Syracuse, Italy", type: "早市现象级现做帕尼尼", price: "人均¥70–100", priceCny: 85, note: "奥提伽早市内的奶酪熟食传奇摊，老板现场表演式制作巨无霸三明治，午市排长队", lat: 37.0642, lng: 15.2932 },
        { name: "Fratelli Burgio", query: "Fratelli Burgio, Ortigia, Syracuse, Italy", type: "港口熟食奶酪酒馆", price: "人均¥110–180", priceCny: 145, note: "早市尽头的西西里风物大拼盘名店，晒干番茄、海鲜酱与本地冰镇白葡萄酒极佳", lat: 37.0634, lng: 15.2921 },
        { name: "Osteria Da Mariano", query: "Osteria Da Mariano, Ortigia, Syracuse, Italy", type: "老巷传统家庭小馆", price: "人均¥210–320", priceCny: 265, note: "没有花哨菜单的纯正西西里家常味，当日海鲜意面与炸沙丁鱼备受老饕推崇", lat: 37.0598, lng: 15.2944 },
        { name: "A Putia delle Cose Buone", query: "A Putia delle Cose Buone, Ortigia, Syracuse, Italy", type: "人气海岛西西里餐馆", price: "人均¥190–290", priceCny: 240, note: "巷弄里的温馨口碑馆，炖章鱼、开心果意面与西西里红酒性价比出众", lat: 37.0608, lng: 15.2952 }
      ],
      tip: "奥提伽早市 (Mercato di Ortigia) 周日休市，周一至周六 8:00–13:30 营业，想吃 Borderi 帕尼尼建议 11:00 前去排队；傍晚在 Maniace 城堡旁礁石平台看日落极美。"
    }
  },

  halong: {
    stay: {
      districts: [
        { name: "海上过夜豪华游船 (Overnight Cruise)", tag: "首推 · 沉浸喀斯特海湾", why: "体验下龙湾与兰哈湾的灵魂方式：在海上千峰间看日落、划皮划艇、清晨甲板打太极，比陆地一日游体验高出数倍。" },
        { name: "团洲岛码头与白斋 (Tuan Chau / Bai Chay)", tag: "登船中转 · 陆地度假", why: "绝大多数豪华游船从团洲港出发，适合登船前夜落脚或预算有限的陆地海滨住宿。" },
        { name: "吉婆岛 (Cat Ba Island)", tag: "背包客与兰哈湾深度游", why: "避开下龙湾主航道拥堵，适合喜爱攀岩、骑行与更清净喀斯特海湾的旅客。" }
      ],
      avoid: "切勿贪图超低价报路边 ¥200–300 的一日游散拼团，船只老旧且购物点多；选过夜游船优先挑兰哈湾 (Lan Ha Bay) 或白子龙湾 (Bai Tu Long) 航线避开人潮。",
      priceTiers: { budget: "¥180–380/晚", mid: "¥680–1,450/晚", luxury: "¥2,400+/晚（含游船全包）" },
      hotels: [
        { tier: "经济/青旅", name: "The Bay Ha Long Hostel", query: "The Bay Ha Long Hostel, Ha Long, Vietnam", area: "白斋海滨商业区", priceCny: 160, priceHint: "约¥110–220", note: "干净舒适的高分青旅与标间，方便预订正规码头接驳与一日游", lat: 20.9538, lng: 107.0472 },
        { tier: "舒适/连锁", name: "Novotel Ha Long Bay", query: "Novotel Ha Long Bay, Ha Long, Vietnam", area: "白斋海滨大道", priceCny: 720, priceHint: "约¥580–980", note: "紧邻太阳世界与白斋沙滩，海景无边泳池与国际连锁餐饮品质稳定", lat: 20.9558, lng: 107.0504 },
        { tier: "口碑精品", name: "Vinpearl Resort & Spa Ha Long", query: "Vinpearl Resort & Spa Ha Long, Ha Long, Vietnam", area: "陆岛私家离岛", priceCny: 1280, priceHint: "约¥1,000–1,750", note: "独享整座小岛的法式弓形海景宫殿，快艇 5 分钟登岛、坐拥三面私家沙滩", lat: 20.9461, lng: 107.0419 },
        { tier: "传奇奢华", name: "InterContinental Halong Bay Resort", query: "InterContinental Halong Bay Resort, Ha Long, Vietnam", area: "下龙湾滨海新城", priceCny: 2450, priceHint: "约¥2,000–3,400", note: "洲际集团下龙湾旗舰奢华度假村，全海景套房与多座泳池直面喀斯特群山", lat: 20.9542, lng: 107.0014 }
      ]
    },
    food: {
      budgetText: "街边粉摊与小吃 ¥25–55 · 海鲜大排档/餐厅 ¥130–260",
      dishes: [
        { name: "下龙手打墨鱼饼配卷粉 (Bánh Cuốn Chả Mực)", price: "60,000–90,000 VND", note: "下龙湾头号名产：新鲜大墨鱼手工捶打现炸成金黄Q弹鱼饼，配热气腾腾的米浆卷粉" },
        { name: "炭烤海牡蛎与蒜蓉蛏子 (Hàu Nướng Mỡ Hành)", price: "120,000–200,000 VND", note: "下龙湾肥美海蛎淋葱油花生碎炭烤，配青柠胡椒盐鲜甜爆汁" },
        { name: "越南海鲜酸汤锅 (Lẩu Hải Sản)", price: "350,000–550,000 VND/锅", note: "香茅、罗望子与番茄煮酸辣汤底，涮皮皮虾、花蟹、鱿鱼与空心菜" }
      ],
      spots: [
        { name: "Nha Hang Hong Hanh 3", query: "Nha Hang Hong Hanh 3, Ha Long, Vietnam", type: "本地口碑王海鲜酒楼", price: "人均¥140–220", priceCny: 180, note: "下龙湾最受本地人推崇的明码标价海鲜大店，鲜活海产现挑现做不宰客", lat: 20.9502, lng: 107.0928 },
        { name: "Banh Cuon Cha Muc Goc Bang", query: "Banh Cuon Cha Muc Goc Bang, Ha Long, Vietnam", type: "鸿基老城卷粉墨鱼饼名铺", price: "人均¥25–45", priceCny: 35, note: "下龙人早餐排队的经典老店，现炸手工墨鱼饼弹牙鲜香、卷粉薄透", lat: 20.9544, lng: 107.0819 },
        { name: "Phuong Nam Restaurant", query: "Phuong Nam Restaurant, Bai Chay, Ha Long, Vietnam", type: "白斋一线海景海鲜馆", price: "人均¥160–260", priceCny: 210, note: "坐拥海湾落日露台的大型海鲜餐厅，蒜蓉烤虾、炒海螺与手打墨鱼饼俱佳", lat: 20.9571, lng: 107.0226 },
        { name: "1900 Coffee House", query: "1900 Coffee House, Ha Long, Vietnam", type: "越式椰子蛋咖啡馆", price: "人均¥20–35", priceCny: 28, note: "白斋口碑精致咖啡馆，浓醇越南冰滴咖啡与蛋咖啡是登船前惬意歇脚处", lat: 20.9563, lng: 107.0532 }
      ],
      tip: "预订海湾过夜游船通常已包含河内往返接驳车与船上四顿正餐；在白斋吃路边海鲜排档务必先问清按公斤计价的时价并确认称重。"
    }
  },

  arequipa: {
    stay: {
      districts: [
        { name: "历史中心与武器广场 (Centro Histórico)", tag: "首推 · 白色火山岩古城", why: "整座世界遗产白城精华所在，步行 5 分钟覆盖圣卡塔利娜修道院、大教堂与顶级秘鲁餐厅。" },
        { name: "亚纳瓦拉区 (Yanahuara)", tag: "静谧观景 · 望米斯蒂火山", why: "过桥即达的优雅传统社区，石拱门观景台正对雪顶米斯蒂火山，环境清幽安全。" }
      ],
      avoid: "长途汽车总站 (Terminal Terrestre) 周边街区杂乱且入夜不安全，打车回老城仅 15 分钟，切勿住车站旁。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥550–1,200/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina Arequipa", query: "Selina Arequipa, Arequipa, Peru", area: "圣卡塔利娜修道院旁", priceCny: 240, priceHint: "约¥180–350", note: "优雅花园泳池老宅改造，既可社交又清净，距武器广场仅步行 7 分钟", lat: -16.3941, lng: -71.5359 },
        { tier: "舒适/连锁", name: "Wyndham Costa del Sol Arequipa", query: "Wyndham Costa del Sol Arequipa, Arequipa, Peru", area: "塞尔瓦阿莱格雷公园", priceCny: 880, priceHint: "约¥720–1,180", note: "坐拥大片绿地与火山视野的传统五星酒店，泳池宽阔且适合家庭入住", lat: -16.3917, lng: -71.5299 },
        { tier: "口碑精品", name: "Katari Hotel at Plaza de Armas", query: "Katari Hotel at Plaza de Armas, Arequipa, Peru", area: "武器广场正对面", priceCny: 950, priceHint: "约¥780–1,300", note: "黄金位置火山岩精品酒店，天台早餐吧直面大教堂双塔与米斯蒂火山", lat: -16.3987, lng: -71.5374 },
        { tier: "传奇奢华", name: "CIRQA - Relais & Chateaux", query: "CIRQA Relais & Chateaux, Arequipa, Peru", area: "圣阿古斯丁古修道院", priceCny: 3600, priceHint: "约¥3,000+", note: "1540 年建城同年修筑的白色火山岩修道院改造，罗莱夏朵成员级隐奢美学", lat: -16.3976, lng: -71.5387 }
      ]
    },
    food: {
      budgetText: "传统乡土馆 Picantería ¥60–110 · 精品安第斯正餐 ¥180–340",
      dishes: [
        { name: "酿辣红椒配土豆焗饼 (Rocoto Relleno)", price: "35–55 PEN", note: "阿雷基帕头号名菜：去籽微辣大红椒塞入香料牛肉葡萄干橄榄烤制，配多层芝士土豆饼" },
        { name: "安第斯河虾浓汤 (Chupe de Camarones)", price: "45–68 PEN", note: "阿雷基帕周边山谷淡水大虾配牛奶、玉米、土豆、水波蛋与安第斯薄荷熬成浓汤" },
        { name: "冰镇奶酪肉桂冰淇淋 (Queso Helado)", price: "8–14 PEN", note: "并非真奶酪，而是鲜奶、炼乳、椰丝、肉桂与丁香手工冰筒刮出的绵密甜冰" }
      ],
      spots: [
        { name: "La Nueva Palomino", query: "La Nueva Palomino, Yanahuara, Arequipa, Peru", type: "百年传奇 Picantería 乡土馆", price: "人均¥95–150", priceCny: 120, note: "亚纳瓦拉区殿堂级传统菜馆，紫玉米酒、河虾浓汤与酿辣椒最地道，只开午市至傍晚", lat: -16.3887, lng: -71.5425 },
        { name: "Chicha por Gaston Acurio", query: "Chicha por Gaston Acurio, Arequipa, Peru", type: "秘鲁国宝名厨分舵", price: "人均¥220–350", priceCny: 280, note: "圣卡塔利娜老宅内的精致地方料理，羊驼肉排与创新版阿雷基帕名菜水准极高", lat: -16.3958, lng: -71.5364 },
        { name: "Zig Zag Restaurant", query: "Zig Zag Restaurant, Arequipa, Peru", type: "火山石板羊驼肉名店", price: "人均¥180–290", priceCny: 235, note: "埃菲尔团队设计的铁艺旋转楼梯老宅，招牌三拼火山石板现烤羊驼、牛与鸵鸟肉", lat: -16.3961, lng: -71.5356 },
        { name: "Mercado San Camilo", query: "Mercado San Camilo, Arequipa, Peru", type: "百年铁艺拱顶大市场", price: "人均¥25–50", priceCny: 38, note: "古斯塔夫·埃菲尔设计屋顶的生鲜大市场，鲜榨热带果汁、奶酪冰淇淋与本地早餐绝佳", lat: -16.4024, lng: -71.5355 }
      ],
      tip: "阿雷基帕海拔约 2,335 米，气候干爽阳光极好，是去库斯科（3,400 米）和科尔卡大峡谷前最理想的高原适应中转站；传统 Picantería 多在 17:00–18:00 打烊，务必安排午餐去吃。"
    }
  },

  cordoba: {
    stay: {
      districts: [
        { name: "犹太区与清真寺大教堂旁 (Judería)", tag: "首推 · 鲜花白墙迷宫", why: "步行 2 分钟到世界奇迹科尔多瓦清真寺大教堂、百花巷与古罗马桥，庭院精品酒店云集。" },
        { name: "圣巴斯蒂安与特德里亚广场 (Tendillas / Centro)", tag: "现代商业 · 吃逛交通顺", why: "距火车站步行 15 分钟、到清真寺 8 分钟，道路宽敞好拉箱且本地酒馆密集。" }
      ],
      avoid: "7–8 月盛夏科尔多瓦白天气温常突破 42℃（欧洲最热城市之一），务必预订带空调与庭院泳池的酒店；老城狭窄巷道严禁非授权车辆进入。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥720–1,450/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "OptionBe Cordoba", query: "OptionBe Cordoba, Cordoba, Spain", area: "市中心老城北缘", priceCny: 260, priceHint: "约¥200–380", note: "口碑极佳的精品设计青旅，带屋顶泳池露台与现代整洁床位", lat: 37.8842, lng: -4.7798 },
        { tier: "舒适/连锁", name: "NH Collection Amistad Cordoba", query: "NH Collection Amistad Cordoba, Cordoba, Spain", area: "犹太区迈蒙尼德广场", priceCny: 1180, priceHint: "约¥950–1,650", note: "两座 18 世纪贵族宅邸合建，自带清幽安达卢西亚中庭与户外泳池", lat: 37.8806, lng: -4.7825 },
        { tier: "口碑精品", name: "Las Casas de la Juderia de Cordoba", query: "Las Casas de la Juderia, Cordoba, Spain", area: "犹太区核心", priceCny: 1350, priceHint: "约¥1,050–1,900", note: "串联多座 17–18 世纪传统庭院老宅，拱廊喷泉与瓦罐绿植尽显科尔多瓦韵味", lat: 37.8781, lng: -4.7821 },
        { tier: "传奇奢华", name: "Hospes Palacio del Bailio", query: "Hospes Palacio del Bailio, Cordoba, Spain", area: "市中心老贵族宫殿", priceCny: 2550, priceHint: "约¥2,050–3,600", note: "16 世纪古罗马遗址上的五星历史宫殿，玻璃地板直望地下罗马马赛克与罗马浴池", lat: 37.8878, lng: -4.7782 }
      ]
    },
    food: {
      budgetText: "塔帕斯小酒馆 ¥70–130 · 安达卢西亚正餐 ¥180–340",
      dishes: [
        { name: "科尔多瓦番茄冷汤 (Salmorejo)", price: "€7–10", note: "比西班牙凉汤更浓稠丝滑，面包、橄榄油与熟番茄打匀，撒伊比利亚火腿丁与碎水煮蛋" },
        { name: "安达卢西亚红酒炖牛尾 (Rabo de Toro)", price: "€18–24", note: "科尔多瓦斗牛文化名菜：牛尾以蒙蒂利亚葡萄酒慢炖至入口即化，配手工薯条" },
        { name: "黄金炸猪排卷 (Flamenquín)", price: "€12–16", note: "里脊肉片卷入赛拉诺火腿裹面包糠炸至金黄酥脆，切段配蛋黄酱" }
      ],
      spots: [
        { name: "Taberna Salinas", query: "Taberna Salinas, Cordoba, Spain", type: "1879年百年传统酒馆", price: "人均¥140–210", priceCny: 175, note: "科尔多瓦最具人气的百年老酒馆，番茄冷汤、炸茄子浇甘蔗蜜与炖牛尾样样经典", lat: 37.8834, lng: -4.7749 },
        { name: "Casa Pepe de la Juderia", query: "Casa Pepe de la Juderia, Cordoba, Spain", type: "1920年米其林推介名店", price: "人均¥220–340", priceCny: 280, note: "犹太区百年标杆，屋顶露台远望清真寺钟楼，招牌炖牛尾与炸朝鲜蓟出色", lat: 37.8797, lng: -4.7805 },
        { name: "Bar Santos", query: "Bar Santos, Cordoba, Spain", type: "巨型土豆蛋饼街角传奇", price: "人均¥35–55", priceCny: 45, note: "清真寺外墙对面的网红小酒馆，足足 10 厘米厚的巨型西班牙土豆蛋饼必打卡", lat: 37.8794, lng: -4.7793 },
        { name: "Noor Restaurant", query: "Noor Restaurant, Cordoba, Spain", type: "米其林三星阿拉伯宫廷菜", price: "人均¥1,400–2,000", priceCny: 1650, note: "名厨 Paco Morales 以历史文献复原安达卢斯王朝美食，极具思想深度的殿堂级体验", lat: 37.8879, lng: -4.7634 }
      ],
      tip: "清真寺大教堂周一至周六早 8:30–9:30 提供免费入场时段（须安静礼拜氛围）；每年 5 月中旬的科尔多瓦庭院节 (Fiesta de los Patios) 满城鲜花盛放，是全年最美时节。"
    }
  },

  bergen: {
    stay: {
      districts: [
        { name: "布吕根与鱼市港口 (Bryggen / Vågen)", tag: "首推 · 世遗彩木屋港口", why: "步行 3 分钟覆盖彩色木屋群、弗洛伊恩缆车与峡湾游船码头，卑尔根核心精华。" },
        { name: "托尔加门宁广场与市中心 (Sentrum / Byparken)", tag: "机场轻轨直达 · 逛吃便利", why: "机场轻轨 Bybanen 终点即在 Byparken，拖行李免淋雨且四周博物馆与餐厅密集。" }
      ],
      avoid: "卑尔根被称为欧洲雨都（年降雨超 240 天），住偏远山坡或郊外不仅雨天出行狼狈，也错失清晨无人的布吕根港口。",
      priceTiers: { budget: "¥580–980/晚", mid: "¥1,350–2,300/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Citybox Bergen Danmarksplass", query: "Citybox Bergen Danmarksplass, Bergen, Norway", area: "轻轨沿线高性价比区", priceCny: 720, priceHint: "约¥580–950", note: "挪威本土极简自助设计酒店，干净高效、轻轨 2 站直达市中心与港口", lat: 60.3762, lng: 5.3396 },
        { tier: "舒适/连锁", name: "Radisson Blu Royal Hotel, Bergen", query: "Radisson Blu Royal Hotel Bergen, Bergen, Norway", area: "布吕根木屋群正侧", priceCny: 1580, priceHint: "约¥1,250–2,200", note: "建筑外观呼应布吕根尖顶木屋，出门即世界遗产码头与峡湾巴士站", lat: 60.3982, lng: 5.3237 },
        { tier: "口碑精品", name: "Bergen Bors Hotel", query: "Bergen Bors Hotel, Bergen, Norway", area: "老证券交易所大楼", priceCny: 1950, priceHint: "约¥1,550–2,700", note: "1862 年历史证券交易所改建，拥有华丽壁画大厅与米其林一星餐厅 Bare", lat: 60.3939, lng: 5.3257 },
        { tier: "传奇奢华", name: "Hotel Norge by Scandic", query: "Hotel Norge by Scandic, Bergen, Norway", area: "市中心 Byparken 广场", priceCny: 2350, priceHint: "约¥1,850–3,200", note: "1885 年创设的卑尔根城市传奇酒店，北欧摩登设计与水疗泳池全城标杆", lat: 60.3917, lng: 5.3248 }
      ]
    },
    food: {
      budgetText: "鱼市海鲜汤与三明治 ¥140–240 · 北欧海鲜正餐 ¥380–680",
      dishes: [
        { name: "卑尔根奶油鱼汤 (Bergensk Fiskesuppe)", price: "245–320 NOK", note: "西挪威灵魂暖胃汤：新鲜三文鱼、鳕鱼、北极甜虾配根茎时蔬与微酸奶油高汤" },
        { name: "北极帝王蟹与烟熏三文鱼 (King Crab & Salmon)", price: "450–850 NOK", note: "峡湾冷水海产清甜紧实，港口鱼市现点现蒸或配莳萝芥末酱" },
        { name: "挪威肉桂卷 (Skillingsbolle)", price: "48–65 NOK", note: "卑尔根 16 世纪流传至今的招牌大肉桂卷，雨天配一杯手冲黑咖啡最治愈" }
      ],
      spots: [
        { name: "Fisketorget Fish Market", query: "Fisketorget Fish Market, Bergen, Norway", type: "百年露天与室内鱼市", price: "人均¥180–320", priceCny: 250, note: "港口标志性海鲜市集，室内玻璃大厅 Fjellskål 吃鲜鱼汤与生蚝品质比露天摊更稳", lat: 60.3945, lng: 5.3245 },
        { name: "Enhjorningen", query: "Enhjorningen Restaurant, Bergen, Norway", type: "布吕根300年木屋海鲜馆", price: "人均¥450–680", priceCny: 560, note: "藏在 1702 年倾斜老木屋内的传奇海鲜馆，挪威大比目鱼与传统鱼汤极富仪式感", lat: 60.3974, lng: 5.3243 },
        { name: "Bryggeloftet & Stuene", query: "Bryggeloftet & Stuene, Bergen, Norway", type: "1910年挪威传统老牌馆", price: "人均¥320–480", priceCny: 400, note: "百年木质海港酒馆，驯鹿肉、咸鳕鱼与卑尔根鱼汤分量实在、本地家庭聚餐常去", lat: 60.3968, lng: 5.3248 },
        { name: "Baker Brun Bryggen", query: "Baker Brun Bryggen, Bergen, Norway", type: "1893年国民肉桂卷老铺", price: "人均¥55–85", priceCny: 70, note: "卑尔根人从小吃到大的百年烘焙坊，刚出炉的 Skillingsbolle 肉桂卷松软香甜", lat: 60.3964, lng: 5.3249 }
      ],
      tip: "挪威几乎全面无现金化，Visa/Mastercard 刷卡畅通无阻；若安排“挪威缩影 (Norway in a Nutshell)”峡湾路线，可把大件行李通过 Porter Service 直接托运至奥斯陆酒店。"
    }
  },

  split: {
    stay: {
      districts: [
        { name: "戴克里先宫与老城 (Diocletian's Palace / Old Town)", tag: "首推 · 住进1700年罗马皇宫", why: "全球罕见的活态古罗马宫殿社区，出门即里瓦海滨大道、轮渡码头与夜市酒馆。" },
        { name: "瓦罗什石巷与马里安山麓 (Varoš / Marjan)", tag: "安静本地风情 · 观景便利", why: "紧贴老城西侧的传统渔民石屋区，比皇宫核心清净许多，上马里安森林公园看日落极近。" },
        { name: "巴奇维采海滩区 (Bačvice)", tag: "海滩亲水 · 渡轮码头旁", why: "距轮渡港步行 5–10 分钟，拥有斯普利特少见的浅水沙滩，适合跳岛游衔接。" }
      ],
      avoid: "老城皇宫内为纯步行区且部分临酒吧街房间夜间音乐声较吵，浅眠旅客建议选瓦罗什安静石巷或老城外缘现代酒店。",
      priceTiers: { budget: "¥300–580/晚", mid: "¥950–1,850/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Backpackers Fairytale Hostel", query: "Backpackers Fairytale Hostel, Split, Croatia", area: "老城北侧步行5分钟", priceCny: 260, priceHint: "约¥190–380", note: "克罗地亚口碑常青的小众精品青旅，干净温馨且店主极其热心指路", lat: 43.5112, lng: 16.4408 },
        { tier: "舒适/连锁", name: "AC Hotel by Marriott Split", query: "AC Hotel by Marriott Split, Split, Croatia", area: "西门塔楼高空地标", priceCny: 1380, priceHint: "约¥1,080–1,950", note: "克罗地亚最高建筑内的高空视野万豪，俯瞰全城红顶与亚得里亚海群岛", lat: 43.5194, lng: 16.4472 },
        { tier: "口碑精品", name: "Heritage Hotel 19", query: "Heritage Hotel 19, Split, Croatia", area: "瓦罗什老石巷", priceCny: 1650, priceHint: "约¥1,250–2,300", note: "16 世纪石屋改造的庭院精品遗产酒店，仅 7 间雅致客房、早餐惊艳", lat: 43.5088, lng: 16.4352 },
        { tier: "传奇奢华", name: "Hotel Park Split", query: "Hotel Park Split, Split, Croatia", area: "巴奇维采海滩高台", priceCny: 2450, priceHint: "约¥1,950–3,400", note: "1921 年开业的地标级五星酒店，地中海风情大露台、泳池与百年优雅底蕴", lat: 43.5022, lng: 16.4476 }
      ]
    },
    food: {
      budgetText: "市场熟食与烤肉 ¥70–130 · 达尔马提亚海鲜酒馆 ¥220–380",
      dishes: [
        { name: "达尔马提亚红酒慢炖牛肉 (Pašticada)", price: "€19–26", note: "斯普利特节庆头号大菜：牛肉以梅干、无花果与普罗谢克甜酒腌炖数小时，配手工土豆团子 Gnocchi" },
        { name: "炭烤亚得里亚海鲜与黑烩饭 (Crni Rižot)", price: "€18–28", note: "现捕海鲷、墨鱼汁烩饭与蒜香橄榄油烫甜菜叶土豆 (Blitva) 黄金组合" },
        { name: "波利察油煎薄饼 (Soparnik)", price: "€5–8", note: "联合国非遗美食：两层极薄面皮夹瑞士甜菜与蒜末柴火烤制，外脆清香" }
      ],
      spots: [
        { name: "Konoba Matejuska", query: "Konoba Matejuska, Split, Croatia", type: "老渔港口碑海鲜酒馆", price: "人均¥240–360", priceCny: 300, note: "瓦罗什老渔港旁人气极高的石墙小馆，每日现捕烤鱼与海鲜意面须提前订位", lat: 43.5082, lng: 16.4347 },
        { name: "Konoba Fetivi", query: "Konoba Fetivi, Split, Croatia", type: "米其林必比登家庭馆", price: "人均¥190–300", priceCny: 245, note: "家族三代坚守达尔马提亚家常味，招牌炖牛肉、炸小鱼与黑烩饭性价比极佳", lat: 43.5086, lng: 16.4342 },
        { name: "Bokeria Kitchen & Wine Bar", query: "Bokeria Kitchen & Wine Bar, Split, Croatia", type: "皇宫内时髦葡萄酒餐吧", price: "人均¥260–400", priceCny: 330, note: "巴塞罗那菜场灵感与克罗地亚食材融合，松露意面、海鲜塔帕斯与本地酒单出色", lat: 43.5089, lng: 16.4394 },
        { name: "Green Market Pazar", query: "Green Market Pazar, Split, Croatia", type: "戴克里先宫东墙露天市集", price: "人均¥35–70", priceCny: 50, note: "紧贴古罗马城墙的鲜活早市，买无花果、手工羊奶酪与 Soparnik 脆饼的最佳去处", lat: 43.5085, lng: 16.4418 }
      ],
      tip: "斯普利特是跳岛游赫瓦尔岛 (Hvar)、布拉奇岛与蓝洞的枢纽，夏季快船 (Jadrolinija / Krilo) 旺季票务紧俏建议提前在线购票；戴克里先宫中庭晚间常有免费吉他驻唱。"
    }
  },

  valletta: {
    stay: {
      districts: [
        { name: "瓦莱塔半岛古城内 (Valletta)", tag: "首推 · 蜂蜜色巴洛克全步行", why: "圣约翰副主教座堂、大港炮台与古董阳台尽在脚下，去全岛巴士总站与三姐妹城渡轮极方便。" },
        { name: "斯利马海滨 (Sliema)", tag: "平价海景 · 隔海望瓦莱塔", why: "现代酒店多、房价低于古城，坐 7 分钟小渡轮即可直达瓦莱塔，远眺古城天际线绝佳。" },
        { name: "三姐妹城 (Birgu / Senglea)", tag: "小众静谧 · 骑士团初栖地", why: "大港对岸游艇码头与静谧石巷，避开旅游团喧嚣，水上的士 5 分钟回瓦莱塔。" }
      ],
      avoid: "圣朱利安斯 (Paceville) 一带是马耳他酒吧夜店与语言学校派对集中区，深夜喧闹，追求建筑历史与安静休息的旅客慎选。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥1,100–2,000/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Inhawi Boutique Hostel", query: "Inhawi Boutique Hostel, St Julian's, Malta", area: "巴鲁塔湾静街", priceCny: 280, priceHint: "约¥220–400", note: "带泳池庭院的高口碑设计青旅，整洁雅致、乘公交或渡轮往返瓦莱塔便捷", lat: 35.9154, lng: 14.4926 },
        { tier: "舒适/连锁", name: "Embassy Valletta Hotel", query: "Embassy Valletta Hotel, Valletta, Malta", area: "古城海峡街核心", priceCny: 1380, priceHint: "约¥1,080–1,950", note: "瓦莱塔市中心现代四星标杆，屋顶无边恒温泳池直面圣保罗大教堂圆顶", lat: 35.8992, lng: 14.5131 },
        { tier: "口碑精品", name: "Iniala Harbour House", query: "Iniala Harbour House, Valletta, Malta", area: "圣芭芭拉堡垒海景街", priceCny: 3600, priceHint: "约¥2,900–5,200", note: "四座古老贵族宅邸合体的顶级精品酒店，顶楼坐拥马耳他唯一米其林二星餐厅 ION", lat: 35.8961, lng: 14.5143 },
        { tier: "传奇奢华", name: "The Phoenicia Malta", query: "The Phoenicia Malta, Floriana, Malta", area: "瓦莱塔城门正入口", priceCny: 2850, priceHint: "约¥2,300–4,000", note: "1947 年接待过英国女王的传奇五星大饭店，坐拥七英亩堡垒花园与大港无边池", lat: 35.8954, lng: 14.5082 }
      ]
    },
    food: {
      budgetText: "酥饼与街边小食 ¥45–85 · 瓦莱塔骑士酒馆正餐 ¥200–380",
      dishes: [
        { name: "马耳他酥皮角 (Pastizzi)", price: "€0.7–1.2/个", note: "国民级街头点心：酥脆千层酥皮夹羊乳酪 Ricotta 或咖喱豌豆泥，烫口焦香" },
        { name: "红酒蒜香慢炖兔肉 (Stuffat tal-Fenek)", price: "€18–25", note: "马耳他国菜：兔肉以本地红酒、番茄、大蒜与月桂叶慢炖入味，配脆面包蘸汁" },
        { name: "酥皮烤鱼派 (Lampuki Pie)", price: "€16–22", note: "秋冬季时令鲯鳅鱼配橄榄、刺山柑、菠菜与葡萄干烤制，融合西西里与北非风味" }
      ],
      spots: [
        { name: "Nenu The Artisan Baker", query: "Nenu The Artisan Baker, Valletta, Malta", type: "传统石炉面包与马耳他菜", price: "人均¥160–240", priceCny: 200, note: "古宅石炉现烤马耳他特色 Ftira 扁面包，炖兔肉与马耳他香肠口碑极佳", lat: 35.8999, lng: 14.5162 },
        { name: "Rubino", query: "Rubino Restaurant, Valletta, Malta", type: "1906年百年米其林必比登", price: "人均¥260–380", priceCny: 320, note: "瓦莱塔最负盛名的百年老店，每日手写黑板时令海鲜与马耳他意面需提前订座", lat: 35.8996, lng: 14.5122 },
        { name: "Caffe Cordina", query: "Caffe Cordina, Valletta, Malta", type: "1837年巴洛克宫廷咖啡厅", price: "人均¥70–130", priceCny: 95, note: "共和国广场百年地标，彩绘穹顶下尝马耳他酥饼、杏仁甜点与无花果派", lat: 35.8984, lng: 14.5138 },
        { name: "Is-Suq tal-Belt", query: "Is-Suq tal-Belt, Valletta, Malta", type: "维多利亚铁艺美食市集", price: "人均¥90–160", priceCny: 125, note: "19 世纪铸铁老市场改造的摩登美食厅，汇集地中海、马耳他与多国精选档口", lat: 35.8986, lng: 14.5151 }
      ],
      tip: "每天中午 12:00 与下午 16:00 上巴拉卡花园 (Upper Barrakka Gardens) 下方礼炮台会鸣礼炮；乘传统木船 Dghajsa 横渡大港去三姐妹城单程仅 €2–3，比绕路坐车快且风景绝美。"
    }
  },

  aswan: {
    stay: {
      districts: [
        { name: "象岛与尼罗河东岸滨河道 (Elephantine Island / Corniche)", tag: "首推 · 尼罗河风帆绝景", why: "直面金色沙漠沙丘与白色三角帆船，坐渡轮几分钟往返老城集市，五星与经典传奇酒店集中。" },
        { name: "西岸努比亚村 (Gharb Soheil / West Bank)", tag: "彩色泥屋 · 异域人文", why: "远离东岸喇叭喧嚣，五彩手绘努比亚村落临河而建，适合喜欢深度慢生活与安静观星的旅客。" }
      ],
      avoid: "火车站与老集市背街部分廉价旅馆隔音差且门口拉客频繁，建议优先选临尼罗河一线景观房或象岛度假区。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥580–1,350/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "David Hostel", query: "David Hostel, Aswan, Egypt", area: "尼罗河东岸核心区", priceCny: 140, priceHint: "约¥100–200", note: "阿斯旺高分口碑青旅，屋顶露台看尼罗河帆船、安排阿布辛贝拼车透明靠谱", lat: 24.0934, lng: 32.8986 },
        { tier: "舒适/连锁", name: "Movenpick Resort Aswan", query: "Movenpick Resort Aswan, Aswan, Egypt", area: "象岛北端独享花园", priceCny: 1280, priceHint: "约¥1,000–1,800", note: "占据象岛静谧花园绿洲，24 小时免费渡船接驳东岸，高塔全景餐厅俯瞰全河湾", lat: 24.0912, lng: 32.8886 },
        { tier: "口碑精品", name: "Benben by Dhara Hotels", query: "Benben by Dhara Hotels, Aswan, Egypt", area: "菲莱神庙旁希萨小岛", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "成人限定努比亚生态隐奢精品酒店，推窗直望千年菲莱神庙与静谧尼罗河水", lat: 24.0278, lng: 32.8824 },
        { tier: "传奇奢华", name: "Sofitel Legend Old Cataract Aswan", query: "Sofitel Legend Old Cataract Aswan, Aswan, Egypt", area: "尼罗河花岗岩悬崖", priceCny: 5800, priceHint: "约¥4,800+", note: "1899 年落成、阿加莎·克里斯蒂写就《尼罗河上的惨案》的殿堂级传奇宫殿", lat: 24.0846, lng: 32.8878 }
      ]
    },
    food: {
      budgetText: "街头国民简餐 ¥20–45 · 河景努比亚/埃及正餐 ¥90–180",
      dishes: [
        { name: "努比亚陶罐炖鱼或牛肉 (Tagine)", price: "220–380 EGP", note: "阿斯旺特色番茄洋葱香料慢焖尼罗河鲈鱼或牛肉，配现烤埃及大饼 Aish Baladi" },
        { name: "埃及香料烤鸽子 (Hamam Mahshi)", price: "240–360 EGP", note: "乳鸽腹内塞满肉桂香料洋葱抓饭或青麦 Freekeh 炭烤至外皮焦脆" },
        { name: "冰镇洛神花茶 (Karkadeh)", price: "35–60 EGP", note: "阿斯旺盛产优质红洛神花，酸甜解暑是沙漠烈日下的续命佳饮" }
      ],
      spots: [
        { name: "1902 Restaurant", query: "1902 Restaurant, Sofitel Legend Old Cataract, Aswan, Egypt", type: "老瀑布传奇穹顶法埃餐厅", price: "人均¥450–750", priceCny: 580, note: "伊斯兰穹顶大堂内的殿堂级晚宴，不住店亦可预约晚餐或日落露台下午茶", lat: 24.0845, lng: 32.8879 },
        { name: "El Dokka", query: "El Dokka Restaurant, Aswan, Egypt", type: "小岛树荫河景名店", price: "人均¥110–170", priceCny: 140, note: "免费小船 2 分钟接送登岛，地道埃及烤肉、烤鸽子与木瓜汁伴绝美河景", lat: 24.0868, lng: 32.8861 },
        { name: "Solaih Nubian Restaurant", query: "Solaih Nubian Restaurant, Aswan, Egypt", type: "努比亚河畔风味馆", price: "人均¥120–190", priceCny: 155, note: "位于菲莱神庙附近小岛，努比亚风味陶罐炖菜与现烤大饼极具民族风情", lat: 24.0319, lng: 32.8819 },
        { name: "El Masry Restaurant", query: "El Masry Restaurant, Aswan, Egypt", type: "老城烟火炭烤名铺", price: "人均¥55–95", priceCny: 75, note: "本地人最爱的老牌烤肉与炖菜馆，价格实惠透明、羊肉串与锦葵汤口碑极佳", lat: 24.0938, lng: 32.8997 }
      ],
      tip: "前往阿布辛贝神庙 (Abu Simbel) 陆路往返需 7 小时，通常凌晨 4:00 出发；日落时分包一艘传统白色三角帆船 (Felucca) 绕象岛航行 1–2 小时，是阿斯旺最松弛的灵魂时刻。"
    }
  },

  addisababa: {
    stay: {
      districts: [
        { name: "博莱区 (Bole)", tag: "首推 · 机场10分钟 · 安全现代", why: "亚的斯亚贝巴最国际化的使馆与商圈，距博莱国际机场仅 10–15 分钟，咖啡馆、中餐与高端酒店云集。" },
        { name: "卡赞奇斯与梅斯克尔广场 (Kazanchis / Meskel Square)", tag: "联合国使馆区 · 顶级五星聚集", why: "希尔顿、喜来登与丽笙等国际品牌扎堆，前往国家博物馆与恩托托山交通顺畅。" }
      ],
      avoid: "皮亚萨 (Piazza) 老城与梅尔卡托大市场 (Merkato) 人流极度密集、扒手较多，白天带本地向导游览即可，不建议拖行李住此区。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥680–1,400/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Mr. Martin's Cozy Place", query: "Mr. Martin's Cozy Place, Addis Ababa, Ethiopia", area: "博莱静音住宅区", priceCny: 240, priceHint: "约¥180–340", note: "亚的斯口碑最稳的背包客与旅居社区，院落安全整洁、方便拼车游南部与拉利贝拉", lat: 8.9978, lng: 38.7864 },
        { tier: "舒适/连锁", name: "Hyatt Regency Addis Ababa", query: "Hyatt Regency Addis Ababa, Addis Ababa, Ethiopia", area: "梅斯克尔广场旁", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "凯悦旗下现代化高端酒店，安保严密、泳池庭院雅致，商务与转机首选", lat: 9.0108, lng: 38.7634 },
        { tier: "口碑精品", name: "Kuriftu Resort & Spa African Village", query: "Kuriftu Resort African Village, Burayu, Ethiopia", area: "城西绿地庄园", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "致敬非洲各国传统手工艺的本土精品品牌，石木建筑与热带花园极具辨识度", lat: 9.0642, lng: 38.6725 },
        { tier: "传奇奢华", name: "Sheraton Addis, a Luxury Collection Hotel", query: "Sheraton Addis, Addis Ababa, Ethiopia", area: "卡赞奇斯宫殿高地", priceCny: 2650, priceHint: "约¥2,150–3,600", note: "全非传奇级豪华精选宫殿酒店，非洲首脑峰会御用下榻地，带水下音乐泳池", lat: 9.0205, lng: 38.7599 }
      ]
    },
    food: {
      budgetText: "国民酸饼与咖啡 ¥30–70 · 传统歌舞餐厅正餐 ¥120–240",
      dishes: [
        { name: "英杰拉拼盘 (Beyaynetu / Doro Wat)", price: "450–850 ETB", note: "苔麸发酵酸软海绵薄饼铺底，盛放辛香红椒炖鸡 Doro Wat、扁豆泥与时蔬，用手撕饼卷食" },
        { name: "埃塞俄比亚香料炒牛肉 (Tibs)", price: "500–900 ETB", note: "小炭炉保温端上的迷迭香洋葱爆炒嫩牛肉，初尝埃塞菜最易接受的美味" },
        { name: "埃塞俄比亚传统咖啡仪式 (Buna Ceremony)", price: "100–250 ETB", note: "在咖啡故乡现场烘焙耶加雪菲青豆、磨粉以陶壶 Jebena 冲煮，伴乳香与爆米花" }
      ],
      spots: [
        { name: "Yod Abyssinia Traditional Restaurant", query: "Yod Abyssinia Traditional Restaurant, Addis Ababa, Ethiopia", type: "传统歌舞与英杰拉盛宴", price: "人均¥140–220", priceCny: 180, note: "博莱区最具代表性的文化餐厅，边品蜂蜜酒 Tej 与炖鸡边欣赏各民族甩肩舞", lat: 8.9972, lng: 38.7891 },
        { name: "Tomoca Coffee", query: "Tomoca Coffee, Piazza, Addis Ababa, Ethiopia", type: "1953年传奇老牌咖啡馆", price: "人均¥15–30", priceCny: 22, note: "埃塞俄比亚第一家烘焙咖啡馆，意式玛奇朵与深烘手冲香气四溢，必带几袋豆子", lat: 9.0319, lng: 38.7501 },
        { name: "2000 Habesha Cultural Restaurant", query: "2000 Habesha Cultural Restaurant, Addis Ababa, Ethiopia", type: "国民级民俗风味大堂", price: "人均¥130–210", priceCny: 170, note: "本地人与游客同乐的盛大传统食府，全套拼盘与传统咖啡仪式极具氛围", lat: 9.0024, lng: 38.7866 },
        { name: "Kategna Restaurant", query: "Kategna Restaurant, Bole, Addis Ababa, Ethiopia", type: "本地口碑高质埃塞菜", price: "人均¥90–150", priceCny: 120, note: "博莱区现代整洁的高分本地连锁，生牛肉碎 Kitfo 与羊肉 Tibs 品质极稳", lat: 9.0011, lng: 38.7885 }
      ],
      tip: "亚的斯亚贝巴海拔高达 2,355 米，初抵注意补水防晒且夜晚微凉需备薄外套；打车推荐用本地网约车 Ride 或 Feres，去国家博物馆看 320 万年前人类祖母“露西 (Lucy)”化石切勿错过。"
    }
  },

  quebec: {
    stay: {
      districts: [
        { name: "魁北克老城上城 (Old Quebec / Upper Town)", tag: "首推 · 芳堤娜城堡步行圈", why: "北美唯一完整城墙环绕的法语古城，出酒店即达弗林露台、圣母大教堂与石板街。" },
        { name: "小尚普兰下城 (Petit-Champlain / Lower Town)", tag: "童话石巷 · 圣劳伦斯河畔", why: "400 年历史的北美最古老商业街，冬日雪景如童话世界，精品石屋酒店迷人。" },
        { name: "圣让巴蒂斯特区 (Saint-Jean-Baptiste)", tag: "本地法语文艺 · 高性价比", why: "紧邻老城城门外，独立法式面包坊、酒馆与设计旅馆集中，房价低于城墙内。" }
      ],
      avoid: "老城外圣福瓦 (Sainte-Foy) 虽连锁便宜但离老城 20 分钟车程、毫无古城韵味；冬季冰雪节 (Carnaval) 与秋季赏枫旺季需提前 2–3 个月订房。",
      priceTiers: { budget: "¥520–920/晚", mid: "¥1,350–2,400/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Auberge Internationale de Quebec", query: "Auberge Internationale de Quebec, Quebec City, Canada", area: "老城上城城墙内", priceCny: 360, priceHint: "约¥280–500", note: "加拿大规模最大且口碑极佳的 HI 青年旅舍，位置无敌、步行 5 分钟至城堡", lat: 46.8124, lng: -71.2096 },
        { tier: "舒适/连锁", name: "Hilton Quebec", query: "Hilton Quebec, Quebec City, Canada", area: "议会山城门正旁", priceCny: 1580, priceHint: "约¥1,250–2,200", note: "高楼全景俯瞰老城城墙与圣劳伦斯河，拥有全城少见的四季室外恒温泳池", lat: 46.8099, lng: -71.2134 },
        { tier: "口碑精品", name: "Auberge Saint-Antoine", query: "Auberge Saint-Antoine, Quebec City, Canada", area: "老港考古遗址下城", priceCny: 2850, priceHint: "约¥2,300–4,200", note: "罗莱夏朵传奇博物馆酒店，客房与公区陈列原址出土的 17 世纪法属殖民文物", lat: 46.8141, lng: -71.2016 },
        { tier: "传奇奢华", name: "Fairmont Le Chateau Frontenac", query: "Fairmont Le Chateau Frontenac, Quebec City, Canada", area: "上城悬崖地标", priceCny: 3900, priceHint: "约¥3,100+", note: "全球出镜率最高的古堡酒店，《鬼怪》取景地与二战魁北克会议历史见证", lat: 46.8121, lng: -71.2052 }
      ]
    },
    food: {
      budgetText: "肉汁薯条与法式烘焙 ¥85–150 · 魁北克法餐正餐 ¥280–550",
      dishes: [
        { name: "魁北克肉汁奶酪薯条 (Poutine)", price: "CAD 12–18", note: "现炸脆薯条铺满吱吱作响的新鲜凝乳奶酪 (Cheese Curds)，浇滚烫浓郁牛肉褐酱" },
        { name: "法式肉派与油封鸭 (Tourtière & Confit de Canard)", price: "CAD 26–38", note: "魁北克冬季灵魂主食：香料猪肉鹿肉酥皮馅派配枫糖浆或慢煮鸭腿" },
        { name: "雪地枫糖太妃糖 (Tire d'Érable)", price: "CAD 4–6", note: "滚烫浓缩枫糖浆浇在洁白碎冰上，用木棒卷起趁凉咬下甜润拉丝" }
      ],
      spots: [
        { name: "Chez Ashton", query: "Chez Ashton, Quebec City, Canada", type: "魁北克国民肉汁薯条老铺", price: "人均¥75–110", priceCny: 90, note: "1969 年创立的魁北克城本土传奇，新鲜嘎吱奶酪与浓酱薯条平价地道", lat: 46.8112, lng: -71.2179 },
        { name: "Aux Anciens Canadiens", query: "Aux Anciens Canadiens, Quebec City, Canada", type: "1675年最古老红顶木屋", price: "人均¥240–380", priceCny: 310, note: "北美现存最古老民宅之一，一次尝遍传统肉派、野牛肉与枫糖派，午市套餐划算", lat: 46.8129, lng: -71.2073 },
        { name: "Bistro Le Sam", query: "Bistro Le Sam, Fairmont Le Chateau Frontenac, Quebec City, Canada", type: "古堡全景法式餐酒馆", price: "人均¥320–480", priceCny: 400, note: "芳堤娜城堡内的优雅酒馆，大落地窗直望圣劳伦斯河，法式洋葱汤与龙虾卷出色", lat: 46.8122, lng: -71.2051 },
        { name: "La Buche", query: "La Buche, Quebec City, Canada", type: "人气魁北克糖屋风味馆", price: "人均¥200–320", priceCny: 260, note: "把传统枫糖小屋搬进老城的爆红餐厅，鹿肉汉堡、兔肉派与枫糖布丁极具特色", lat: 46.8126, lng: -71.2082 }
      ],
      tip: "魁北克城以法语为主但旅游区英语沟通无障碍，进店先说一句 Bonjour 更受礼遇；加拿大餐饮消费需额外加约 15% 省联邦税及 15%–18% 小费。"
    }
  },

  antigua_gt: {
    stay: {
      districts: [
        { name: "历史中心与圣卡塔利娜拱门 (Centro Histórico)", tag: "首推 · 火山背景殖民石板街", why: "方格状殖民古城全步行覆盖拱门、中央公园、修道院废墟与咖啡馆，推窗可见水火山。" },
        { name: "东侧与圣多明各修道院周边 (East Antigua)", tag: "静谧庭院 · 遗产高端酒店", why: "远离酒吧街喧闹，大型古修道院改建的博物馆级度假酒店集中于此。" }
      ],
      avoid: "老城外通往帕纳哈切尔或危地马拉城的主公路旁车流喧闹、夜间不便步行，建议锁定老城方格街区内。",
      priceTiers: { budget: "¥160–340/晚", mid: "¥680–1,450/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina Antigua", query: "Selina Antigua, Antigua Guatemala, Guatemala", area: "老城西侧安静街区", priceCny: 240, priceHint: "约¥180–360", note: "热带植物中庭与泳池颜值极高，适合攀登阿卡特南戈火山前后休整交友", lat: 14.5579, lng: -90.7376 },
        { tier: "舒适/连锁", name: "Porta Hotel Antigua", query: "Porta Hotel Antigua, Antigua Guatemala, Guatemala", area: "老城南侧花园", priceCny: 1280, priceHint: "约¥1,000–1,750", note: "危地马拉老牌五星庭院度假酒店，恒温泳池与古树花园极度舒适，步行 8 分钟至中心", lat: 14.5529, lng: -90.7327 },
        { tier: "口碑精品", name: "Hotel Casa Santo Domingo", query: "Hotel Casa Santo Domingo, Antigua Guatemala, Guatemala", area: "16世纪修道院遗址", priceCny: 1950, priceHint: "约¥1,550–2,700", note: "将地震倾颓的巴洛克修道院遗址与博物馆、蜡烛长廊融为一体的世界级遗产酒店", lat: 14.5586, lng: -90.7276 },
        { tier: "传奇奢华", name: "Villa Bokeh", query: "Villa Bokeh, Antigua Guatemala, Guatemala", area: "城郊火山庄园", priceCny: 3600, priceHint: "约¥2,900+", note: "罗莱夏朵成员隐奢庄园，私家湖泊花园直面三座火山，艺术收藏与餐饮全城巅峰", lat: 14.5446, lng: -90.7379 }
      ]
    },
    food: {
      budgetText: "玉米饼与本地小馆 ¥35–75 · 庭院精致正餐 ¥150–280",
      dishes: [
        { name: "危地马拉香料炖肉 (Pepián)", price: "75–120 GTQ", note: "危地马拉国菜：烤南瓜籽、芝麻、干辣椒与番茄磨酱慢炖鸡肉或牛肉，配手拍玉米饼" },
        { name: "安提瓜高地精品咖啡 (Antigua Coffee)", price: "20–38 GTQ", note: "火山灰肥沃土壤孕育的全球顶级波旁豆，自带黑巧克力与柑橘尾韵" },
        { name: "焦糖脆炸大蕉与黑豆泥 (Rellenitos de Plátano)", price: "25–45 GTQ", note: "熟透芭蕉泥包裹甜肉桂黑豆馅炸至金黄撒糖粉，街头人气甜点" }
      ],
      spots: [
        { name: "La Fonda de la Calle Real", query: "La Fonda de la Calle Real, Antigua Guatemala, Guatemala", type: "1975年老牌危地马拉菜", price: "人均¥110–170", priceCny: 140, note: "距离圣卡塔利娜拱门仅数步，招牌黑豆汤、Pepián 炖肉与芝士玉米饼经典稳定", lat: 14.5581, lng: -90.7341 },
        { name: "Cafe Sky", query: "Cafe Sky, Antigua Guatemala, Guatemala", type: "三火山全景天台酒吧", price: "人均¥85–140", priceCny: 110, note: "安提瓜看水火山与富埃戈活火山日落喷发的绝佳屋顶，早午餐与调酒氛围满格", lat: 14.5546, lng: -90.7302 },
        { name: "Fernando's Kaffee", query: "Fernando's Kaffee, Antigua Guatemala, Guatemala", type: "庄园直烘精品咖啡院", price: "人均¥45–80", priceCny: 62, note: "老城阳光中庭里的自烘咖啡与手工巧克力名店，早午餐与单品手冲口碑极佳", lat: 14.5572, lng: -90.7368 },
        { name: "Rincon Tipico", query: "Rincon Tipico, Antigua Guatemala, Guatemala", type: "本地人气木炭烤鸡馆", price: "人均¥35–55", priceCny: 45, note: "只卖几道硬菜的国民庭院馆，柴火现烤半鸡配手拍玉米饼与炖豆性价比封神", lat: 14.5554, lng: -90.7324 }
      ],
      tip: "攀登阿卡特南戈火山 (Acatenango) 夜观富埃戈活火山喷发是安提瓜必体验，务必选口碑向导社（如 Wicho & Charlie's 或 OX Expeditions）并备羽绒服；复活节圣周 (Semana Santa) 满街鲜花锯末地毯极震撼但需提前半年订房。"
    }
  },

  sofia: {
    stay: {
      districts: [
        { name: "维托沙步行街与圣周日广场 (Vitosha Blvd / Center)", tag: "首推 · 古罗马遗迹与地铁枢纽", why: "出站即塞迪卡地铁枢纽（直达机场），步行覆盖亚历山大·涅夫斯基大教堂、博亚纳风情与咖啡街。" },
        { name: "医生花园与奥博里什特区 (Doctor's Garden / Oborishte)", tag: "使馆绿荫 · 静谧文艺", why: "索非亚最优雅的树荫老社区，紧邻大教堂与国家画廊，精品酒店与独立酒馆林立。" }
      ],
      avoid: "中央火车站与狮子桥 (Lavov Most) 周边夜间氛围偏暗、街景杂乱，离主景点也略远，建议选塞迪卡广场以南或以东。",
      priceTiers: { budget: "¥160–340/晚", mid: "¥580–1,200/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Mostel Sofia", query: "Hostel Mostel Sofia, Sofia, Bulgaria", area: "市中心马其顿大道", priceCny: 160, priceHint: "约¥120–230", note: "保加利亚老牌高分背包客栈，历史建筑内含早晚餐且步行 7 分钟至维托沙大街", lat: 42.6948, lng: 23.3149 },
        { tier: "舒适/连锁", name: "Hyatt Regency Sofia", query: "Hyatt Regency Sofia, Sofia, Bulgaria", area: "瓦西尔·列夫斯基广场", priceCny: 1280, priceHint: "约¥1,000–1,750", note: "步行 3 分钟直达金色洋葱顶大教堂，顶楼玻璃酒吧 The Scene 俯瞰维托沙雪山", lat: 42.6966, lng: 23.3358 },
        { tier: "口碑精品", name: "Sense Hotel Sofia", query: "Sense Hotel Sofia, Sofia, Bulgaria", area: "解放者沙皇大道", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "索非亚首家 Design Hotels 成员，正对金色大教堂，不锈钢水疗泳池与天台吧惊艳", lat: 42.6942, lng: 23.3318 },
        { tier: "传奇奢华", name: "Grand Hotel Millennium Sofia", query: "Grand Hotel Millennium Sofia, Sofia, Bulgaria", area: "国家文化宫旁", priceCny: 1850, priceHint: "约¥1,450–2,500", note: "30 层城市天际线地标五星，全景高空水疗与超大落地窗俯瞰整座巴尔干首都", lat: 42.6852, lng: 23.3137 }
      ]
    },
    food: {
      budgetText: "酥皮馅饼与烤肉 ¥35–70 · 保加利亚民俗正餐 ¥110–210",
      dishes: [
        { name: "巴尼察奶酪酥皮卷 (Banitsa)", price: "3–5 BGN", note: "保加利亚国民早餐：层层金黄千层酥卷入白羊奶酪与蛋液，必配浓稠咸酸奶 Ayran" },
        { name: "肖普斯卡沙拉与冰黄瓜酸奶汤 (Shopska & Tarator)", price: "10–16 BGN", note: "番茄黄瓜烤椒铺满雪花般保加利亚白奶酪，配核桃蒜香冰酸奶冷汤清爽开胃" },
        { name: "陶罐慢炖肉 (Kavarma)", price: "18–26 BGN", note: "猪肉或鸡肉配洋葱蘑菇甜椒在彩绘陶罐中慢炖，上桌打入一颗溏心蛋热气腾腾" }
      ],
      spots: [
        { name: "Hadjidraganov's Cellars", query: "Hadjidraganov's Cellars, Sofia, Bulgaria", type: "1866年地窖民俗名店", price: "人均¥130–210", priceCny: 170, note: "百年木梁酒窖里伴随现场巴尔干民谣，陶罐炖肉、烤羊排与本地 Mavrud 红酒俱佳", lat: 42.6929, lng: 23.3189 },
        { name: "Made in Blue", query: "Made in Blue, Sofia, Bulgaria", type: "蓝色老洋房创意欧陆馆", price: "人均¥140–220", priceCny: 180, note: "索非亚最受本地文艺青年推崇的蓝墙独栋老宅，时令创意保加利亚与地中海菜极佳", lat: 42.6914, lng: 23.3292 },
        { name: "Shtastliveca", query: "Shtastliveca, Vitosha Boulevard, Sofia, Bulgaria", type: "维托沙大街高人气酒馆", price: "人均¥120–190", priceCny: 155, note: "复古客厅氛围的保加利亚经典菜馆，菜品精致且选择极丰富，常需等位", lat: 42.6926, lng: 23.3204 },
        { name: "Furnata Bakery", query: "Furnata Bakery, Sofia, Bulgaria", type: "国民手工 Banitsa 烘焙坊", price: "人均¥20–40", priceCny: 30, note: "清晨出炉的热腾腾奶酪酥皮卷与南瓜酥，配本地酸奶开启完美一日游", lat: 42.6908, lng: 23.3228 }
      ],
      tip: "索非亚机场乘地铁 M4 线仅需 30 分钟、约 ¥6 即可直达市中心塞迪卡站；从索非亚一日往返里拉修道院 (Rila Monastery) 与博亚纳教堂极为方便，建议提前订正规直通班车。"
    }
  },

  gdansk: {
    stay: {
      districts: [
        { name: "主城与长广场 (Główne Miasto / Old Town)", tag: "首推 · 琥珀山墙与运河起重机", why: "走出房门即海神喷泉、圣玛丽亚街琥珀巷与莫特拉瓦河畔，汉萨同盟建筑精华尽收眼底。" },
        { name: "粮仓岛 (Wyspa Spichrzów)", tag: "河景新贵 · 摩登设计酒店", why: "隔人行桥与老城河岸相望，历史红砖粮仓遗址上建起现代精品酒店与水岸餐厅，视角绝佳。" }
      ],
      avoid: "若时间有限不建议住索波特 (Sopot) 或奥利瓦郊区再天天往返，乘城铁 SKM 去索波特海滨木栈桥仅 20 分钟，住在格但斯克主城更高效。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥680–1,350/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "3 City Hostel", query: "3 City Hostel, Gdansk, Poland", area: "老城西缘步行5分钟", priceCny: 190, priceHint: "约¥140–280", note: "波兰高口碑整洁青旅，提供私密单间与多床位，距主火车站与黄金门均很近", lat: 54.3519, lng: 18.6459 },
        { tier: "舒适/连锁", name: "Radisson Hotel & Suites, Gdansk", query: "Radisson Hotel & Suites Gdansk, Gdansk, Poland", area: "粮仓岛河畔", priceCny: 980, priceHint: "约¥780–1,400", note: "正对老城绿色之门与中世纪大起重机，带恒温泳池、顶楼酒吧与河岸餐饮廊", lat: 54.3474, lng: 18.6562 },
        { tier: "口碑精品", name: "PURO Gdansk Stare Miasto", query: "PURO Gdansk Stare Miasto, Gdansk, Poland", area: "粮仓岛北端", priceCny: 1150, priceHint: "约¥900–1,650", note: "波兰本土现象级北欧设计酒店，免费单车、顶楼视野酒廊与意式烘焙早餐极赞", lat: 54.3489, lng: 18.6569 },
        { tier: "传奇奢华", name: "Hilton Gdansk", query: "Hilton Gdansk, Gdansk, Poland", area: "莫特拉瓦河东岸", priceCny: 1550, priceHint: "约¥1,250–2,200", note: "老城河滨一线地标五星，顶楼带可开合玻璃屋顶泳池与无遮挡老城河景露台", lat: 54.3526, lng: 18.6579 }
      ]
    },
    food: {
      budgetText: "牛奶吧与波兰饺子 ¥45–90 · 波罗的海海鲜/波兰正餐 ¥150–280",
      dishes: [
        { name: "酸裸麦汤 (Żurek)", price: "24–34 PLN", note: "波兰灵魂浓汤：发酵黑麦汤配白香肠、熏培根与半颗水煮蛋，盛在掏空酸面包碗里" },
        { name: "手工波兰饺子 (Pierogi)", price: "32–46 PLN", note: "经典土豆奶酪洋葱馅 (Ruskie)、鸭肉蔓越莓馅或波罗的海鲜鱼馅，煎至微焦更香" },
        { name: "金水草本利口酒与烤猪肘 (Goldwasser & Golonka)", price: "48–75 PLN", note: "格但斯克 16 世纪发明的漂浮 22K 真金箔草本利口酒，配啤酒慢烤脆皮猪肘" }
      ],
      spots: [
        { name: "Pierogarnia Mandu", query: "Pierogarnia Mandu, Gdansk, Poland", type: "现象级手工饺子专门店", price: "人均¥70–110", priceCny: 90, note: "格但斯克排队王，明厨现包几十种水煮与烤制波兰饺子，分量扎实口味惊艳", lat: 54.3547, lng: 18.6502 },
        { name: "Bar Turystyczny", query: "Bar Turystyczny, Gdansk, Poland", type: "1956年国营风味牛奶吧", price: "人均¥35–55", priceCny: 45, note: "体验波兰历史“牛奶吧 (Bar Mleczny)”的最佳平价食堂，罗宋汤、肉排与炸土豆饼超划算", lat: 54.3514, lng: 18.6534 },
        { name: "Restauracja Gdanska", query: "Restauracja Gdanska, Gdansk, Poland", type: "百年古董内饰波兰名店", price: "人均¥180–280", priceCny: 230, note: "满屋古董油画与蕾丝台布的老城传奇餐厅，烤鸭、酸裸麦汤与金箔酒极具仪式感", lat: 54.3496, lng: 18.6552 },
        { name: "Montownia Food Hall", query: "Montownia Food Hall, Gdansk, Poland", type: "二战潜艇工厂改造食集", price: "人均¥85–140", priceCny: 110, note: "格但斯克造船厂历史红砖工业大厅内的摩登美食广场，紧邻欧洲团结中心", lat: 54.3612, lng: 18.6508 }
      ],
      tip: "格但斯克是二战爆发地与团结工会发源地，二战博物馆 (Museum of the Second World War) 与欧洲团结中心体量宏大且展陈世界一流，建议各留半天；乘火车 40 分钟可顺访马尔堡条顿骑士团红砖巨堡。"
    }
  },

  milos: {
    stay: {
      districts: [
        { name: "阿达马斯港 (Adamas)", tag: "首推 · 渡轮枢纽与出海基地", why: "全岛轮渡码头与双体帆船出海集合地，餐馆、租车行与超市最齐备，公交四通八达。" },
        { name: "波洛尼亚渔村 (Pollonia)", tag: "浪漫海湾 · 精品海景度假", why: "岛东北安静柔美的白色渔村，拥有全岛顶级海鲜餐厅与沙滩，往返基莫洛斯岛便捷。" },
        { name: "普拉卡山顶古城 (Plaka)", tag: "基克拉泽斯落日 · 蓝白石巷", why: "传统白色山城与威尼斯城堡日落机位，入夜静谧迷人，但停车与拉箱需爬坡。" }
      ],
      avoid: "米洛斯岛公交班次稀少且萨拉基尼科月球白崖 (Sarakiniko) 等核心海湾分散，切勿指望全程靠步行或临时打车，务必提前租车或租四轮摩托。",
      priceTiers: { budget: "¥450–850/晚", mid: "¥1,350–2,500/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Milos Camping & Bungalows", query: "Milos Camping, Achivadolimni, Milos, Greece", area: "阿希瓦多利姆尼沙滩", priceCny: 420, priceHint: "约¥320–600", note: "紧邻细沙滩的清爽木屋与露营社区，带泳池与免费码头接驳，背包客高分之选", lat: 36.6902, lng: 24.4426 },
        { tier: "舒适/连锁", name: "Milos Breeze Boutique Hotel", query: "Milos Breeze Boutique Hotel, Pollonia, Milos, Greece", area: "波洛尼亚悬崖海景", priceCny: 1850, priceHint: "约¥1,450–2,700", note: "纯白极简基克拉泽斯美学，悬崖无边溢流泳池直面爱琴海，早餐口碑极高", lat: 36.7654, lng: 24.5256 },
        { tier: "口碑精品", name: "White Pebble Suites", query: "White Pebble Suites, Pollonia, Milos, Greece", area: "波洛尼亚海滨", priceCny: 2650, priceHint: "约¥2,100–3,800", note: "紧贴浅海礁石的侘寂奶油风精品套房，部分房间带私家露台按摩浴缸", lat: 36.7646, lng: 24.5234 },
        { tier: "传奇奢华", name: "Domes White Coast Milos", query: "Domes White Coast Milos, Milos, Greece", area: "米塔卡斯白色海岸", priceCny: 4600, priceHint: "约¥3,800+", note: "成人限定全泳池套房奢华度假村，毗邻月球白崖，推门即私人无边池与爱琴海落日", lat: 36.7429, lng: 24.4774 }
      ]
    },
    food: {
      budgetText: "海边烤肉卷与面包 ¥65–110 · 渔村海鲜/慢炖正餐 ¥220–380",
      dishes: [
        { name: "米洛斯烤西红柿饼与西瓜派 (Karpouzopita)", price: "€6–9", note: "岛上独有甜咸点心：干番茄面饼与香甜肉桂蜂蜜烤西瓜派，配手冲希腊咖啡" },
        { name: "瓦罐地炉慢炖羊肉 (Kleftiko)", price: "€18–25", note: "米洛斯传统土窑慢烤羊腿配柠檬土豆，软烂鲜香无膻味" },
        { name: "爱琴海龙虾意面与炸奶酪卷 (Pitarakia)", price: "€12–48", note: "波洛尼亚渔港现捞鲜活海产配米洛斯本土半硬羊奶酪炸酥角" }
      ],
      spots: [
        { name: "O! Hamos! Tavern", query: "O Hamos Tavern, Adamas, Milos, Greece", type: "全岛第一现象级家庭馆", price: "人均¥180–280", priceCny: 230, note: "海滩旁手写菜单传奇小馆，自家牧场羊奶酪、窑烤羊肉与猪肘每日开餐前即排长队", lat: 36.7166, lng: 24.4488 },
        { name: "Medusa", query: "Medusa Restaurant, Mandrakia, Milos, Greece", type: "彩色船屋悬崖海鲜馆", price: "人均¥210–320", priceCny: 265, note: "曼德拉基亚渔村海崖露天座，满绳自然风干的现烤章鱼须与小炸鱼鲜到极致", lat: 36.7478, lng: 24.4472 },
        { name: "Armenaki", query: "Armenaki, Pollonia, Milos, Greece", type: "波洛尼亚口碑海鲜名店", price: "人均¥280–420", priceCny: 350, note: "爱琴海鲜鱼料理标杆，生腌海鲷、海胆意面与本地冰白葡萄酒水准一流", lat: 36.7641, lng: 24.5259 },
        { name: "Utopia Cafe", query: "Utopia Cafe, Plaka, Milos, Greece", type: "普拉卡绝美日落露台", price: "人均¥90–150", priceCny: 120, note: "山城悬崖边最抢手的落日鸡尾酒露台，俯瞰整片海湾金红晚霞，需提前占位", lat: 36.7441, lng: 24.4226 }
      ],
      tip: "米洛斯灵魂体验之一是乘帆船一日出海去克莱夫蒂科海盗洞 (Kleftiko，陆路不可达)，务必提前预约；7–8 月旺季住宿与租车极紧俏，5–6 月或 9 月气候与性价比最佳。"
    }
  },

  tenerife: {
    stay: {
      districts: [
        { name: "阿德赫海岸 (Costa Adeje)", tag: "首推 · 全年暖阳奢华度假", why: "岛南部气候最干爽温暖（冬季仍可下海），细腻沙滩与顶级五星度假村云集，去泰德火山亦顺畅。" },
        { name: "拉拉古纳与圣克鲁斯 (La Laguna / Santa Cruz)", tag: "世遗殖民老城 · 人文烟火", why: "世界遗产彩墙大学城与首府，餐饮物价远低于南部游客区，适合深度人文与阿纳加雨林徒步。" },
        { name: "拉克鲁斯港 (Puerto de la Cruz)", tag: "北部黑沙滩 · 郁郁葱葱", why: "香蕉园与火山黑沙滩环抱的老牌优雅海滨城，绿意盎然且本地风情浓厚。" }
      ],
      avoid: "美洲海滩 (Playa de las Américas) 中心条状夜店街偏向欧美廉价买醉派对区，家庭与自然风光爱好者建议往北住阿德赫海岸或拉卡莱塔渔村。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥980–1,950/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "La Laguna Gran Hotel", query: "La Laguna Gran Hotel, San Cristobal de La Laguna, Spain", area: "拉拉古纳世遗老城", priceCny: 680, priceHint: "约¥540–920", note: "18 世纪历史老宅与现代屋顶泳池结合，老城中心高性价比四星精品", lat: 28.4889, lng: -16.3168 },
        { tier: "舒适/连锁", name: "Iberostar Heritage Grand Mencey", query: "Iberostar Heritage Grand Mencey, Santa Cruz de Tenerife, Spain", area: "圣克鲁斯公园旁", priceCny: 1380, priceHint: "约¥1,080–1,900", note: "1950 年开业的加那利殖民风传奇五星，热带庭院泳池与历史底蕴出众", lat: 28.4728, lng: -16.2535 },
        { tier: "高端度假", name: "The Ritz-Carlton, Abama", query: "The Ritz-Carlton Abama, Guia de Isora, Tenerife, Spain", area: "西南悬崖香蕉庄园", priceCny: 3400, priceHint: "约¥2,700–4,800", note: "赤陶粉红摩尔风悬崖城堡，私家金色海湾、7 座泳池与米其林二星餐厅 M.B 坐镇", lat: 28.1749, lng: -16.7985 },
        { tier: "传奇奢华", name: "Royal Hideaway Corales Beach", query: "Royal Hideaway Corales Beach, Costa Adeje, Tenerife, Spain", area: "拉卡莱塔海湾", priceCny: 3800, priceHint: "约¥3,100+", note: "形似游轮的纯白建筑美学杰作，成人限定全海景套房与米其林星级食府云集", lat: 28.0982, lng: -16.7524 }
      ]
    },
    food: {
      budgetText: "酒庄乡土菜 Guachinche ¥80–140 · 加那利海鲜正餐 ¥220–400",
      dishes: [
        { name: "盐焗褶皱小土豆配双色辣酱 (Papas Arrugadas con Mojo)", price: "€5–8", note: "加那利灵魂国民菜：火山小土豆带皮盐水煮至表面挂盐霜，蘸红蒜椒酱与绿香菜酱" },
        { name: "烤火山羊奶酪淋棕榈蜜 (Queso Asado con Miel de Palma)", price: "€8–12", note: "香煎微融烟熏山羊奶酪，浇上戈梅拉岛特产棕榈树糖浆与红辣酱咸甜交织" },
        { name: "烤大西洋鹦鹉鱼与炭烤章鱼 (Vieja a la Espalda)", price: "€18–26", note: "加那利海域鲜美海鱼对半碳烤，配玉米面糊团 Gofio Escaldado 极具海岛特色" }
      ],
      spots: [
        { name: "El Calderito de la Abuela", query: "El Calderito de la Abuela, Santa Ursula, Tenerife, Spain", type: "北部山谷新派加那利菜", price: "人均¥160–240", priceCny: 200, note: "俯瞰奥罗塔瓦山谷与大西洋的宝藏馆，升级版乡土风味与本地火山葡萄酒极赞", lat: 28.4234, lng: -16.4945 },
        { name: "Bodegon El Primero", query: "Bodegon El Primero, Santa Ursula, Tenerife, Spain", type: "地道农家酒庄 Guachinche", price: "人均¥85–130", priceCny: 105, note: "北部标志性传统酒庄餐馆，自酿新酒配炭烤排骨、鹰嘴豆炖肉与褶皱土豆超实惠", lat: 28.4258, lng: -16.4912 },
        { name: "El Rincon de Juan Carlos", query: "El Rincon de Juan Carlos, Costa Adeje, Tenerife, Spain", type: "米其林二星海岛殿堂", price: "人均¥1,450–1,950", priceCny: 1700, note: "帕德龙兄弟主理的加那利顶级料理，在海景露台用现代法技重塑群岛风物", lat: 28.0983, lng: -16.7521 },
        { name: "La Vieja", query: "La Vieja, La Caleta, Tenerife, Spain", type: "海崖夕阳鲜鱼馆", price: "人均¥240–380", priceCny: 310, note: "拉卡莱塔渔村悬崖露台，日落时分伴浪涛声品大西洋现捕鲜鱼与海鲜饭", lat: 28.0996, lng: -16.7556 }
      ],
      tip: "登泰德峰顶 (Mount Teide 3,718m) 缆车出口以上最后 200 米须提前 1–2 个月在国家公园官网免费抢配额许可证；租车自驾是最推荐的游岛方式，机场租车价格极为亲民。"
    }
  },

  madeira: {
    stay: {
      districts: [
        { name: "丰沙尔老城区 (Zona Velha / Funchal)", tag: "首推 · 彩绘门巷与缆车起点", why: "步行覆盖农夫市场、蒙特山缆车、老城彩绘门食街与马德拉酒窖，氛围热络。" },
        { name: "丽都海滨区 (Lido / São Martinho)", tag: "海崖泳池 · 五星度假带", why: "丰沙尔西侧阳光海滨步道，大型海景酒店与天然火山岩海水泳池扎堆，打车 10 分钟入老城。" }
      ],
      avoid: "马德拉全岛地形极度陡峭，丰沙尔北部高坡虽便宜但徒步上下极其费腿，非自驾务必选海滨平地或老城低坡区域。",
      priceTiers: { budget: "¥360–680/晚", mid: "¥1,050–2,050/晚", luxury: "¥3,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Santa Maria Hostel", query: "Santa Maria Hostel, Funchal, Madeira, Portugal", area: "老城彩绘门街区", priceCny: 280, priceHint: "约¥220–400", note: "位置极佳的温馨精品青旅，步行 2 分钟至缆车站与农夫市场", lat: 32.6469, lng: -16.9022 },
        { tier: "舒适/连锁", name: "Barcelo Funchal Oldtown", query: "Barcelo Funchal Oldtown, Funchal, Madeira, Portugal", area: "丰沙尔大教堂旁", priceCny: 1380, priceHint: "约¥1,080–1,950", note: "历史老宅群翻新的现代五星，屋顶恒温海景泳池直面大教堂与港湾", lat: 32.6476, lng: -16.9089 },
        { tier: "口碑精品", name: "Savoy Palace", query: "Savoy Palace, Funchal, Madeira, Portugal", area: "丰沙尔海湾高地", priceCny: 2450, priceHint: "约¥1,950–3,500", note: "立鼎世成员当代建筑地标，屋顶无边泳池、热带花园与顶级水疗中心全岛领先", lat: 32.6425, lng: -16.9178 },
        { tier: "传奇奢华", name: "Reid's Palace, A Belmond Hotel, Madeira", query: "Reid's Palace, Funchal, Madeira, Portugal", area: "丰沙尔海岬悬崖", priceCny: 4900, priceHint: "约¥4,200+", note: "1891 年开业、丘吉尔屡次下榻的粉红悬崖传奇庄园，露台海景英式下午茶封神", lat: 32.6393, lng: -16.9241 }
      ]
    },
    food: {
      budgetText: "大蒜面包与果酒 ¥60–110 · 大西洋鲜鱼/烤肉串 ¥180–340",
      dishes: [
        { name: "香蕉黑剑鱼排 (Espada com Banana)", price: "€15–22", note: "马德拉灵魂怪趣绝配：深海细嫩黑带鱼煎至金黄，盖上焦糖甜香蕉与百香果酱，鲜甜惊艳" },
        { name: "月桂枝炭烤牛肉串 (Espetada Madeirense)", price: "€16–24", note: "大块牛肉抹粗盐蒜蓉穿在新鲜月桂木枝上悬空明火烤制，配香脆炸玉米糕 Milho Frito" },
        { name: "蒜蓉黄油红薯扁面包 (Bolo do Caco)", price: "€4–6", note: "马德拉每桌必点热前菜：红薯发酵烤饼涂满蒜香欧芹黄油，外脆内松软" }
      ],
      spots: [
        { name: "Mercado dos Lavradores", query: "Mercado dos Lavradores, Funchal, Madeira, Portugal", type: "1940年瓷砖农夫市场", price: "人均¥50–100", priceCny: 75, note: "丰沙尔地标早市，看深海黑剑鱼切割区并品尝稀有龟背竹果与多品种百香果（买水果注意比价）", lat: 32.6486, lng: -16.9039 },
        { name: "Kampo by Chef Julio Pereira", query: "Kampo, Funchal, Madeira, Portugal", type: "老城开放厨房新锐名店", price: "人均¥280–420", priceCny: 350, note: "丰沙尔口碑极高的新派葡式餐酒馆，熟成牛排、金枪鱼塔塔与海岛精酿搭配考究", lat: 32.6478, lng: -16.9062 },
        { name: "Restaurante Do Forte", query: "Restaurante Do Forte, Funchal, Madeira, Portugal", type: "17世纪黄色海防古堡餐厅", price: "人均¥240–360", priceCny: 300, note: "坐落于圣地亚哥古堡内，迎着大西洋浪花品尝香蕉黑剑鱼与炭烤牛肉串", lat: 32.6458, lng: -16.8989 },
        { name: "Blandy's Wine Lodge", query: "Blandy's Wine Lodge, Funchal, Madeira, Portugal", type: "200年马德拉加强酒窖", price: "人均¥90–180", priceCny: 135, note: "百年老修道院酒窖导览与年份马德拉酒品鉴，了解大航海时代永不过期的传奇佳酿", lat: 32.6474, lng: -16.9102 }
      ],
      tip: "马德拉是世界顶级徒步天堂，PR1（阿雷罗峰至鲁伊沃峰云海脊线）与 PR6（25泉水渠）务必提前在 Simplifica 平台支付小额生态费预约；冬季也温暖如春（18–22℃），但山区多变需带防风冲锋衣。"
    }
  },

  irkutsk: {
    stay: {
      districts: [
        { name: "130风情区与卡尔马克思大街 (130 Kvartal / Center)", tag: "首推 · 雕花木屋与餐饮核心", why: "修复后的西伯利亚传统木刻楞建筑群，餐厅、咖啡馆与纪念品店最密集，步行至安加拉河畔 10 分钟。" },
        { name: "利斯特维扬卡镇 (Listvyanka)", tag: "贝加尔湖门户 · 距市区1小时", why: "紧邻贝加尔湖西南岸与安加拉河源头，适合看冬日冰封湖岸、逛鱼市与坐气垫船。" },
        { name: "奥利洪岛胡日尔村 (Khuzhir, Olkhon Island)", tag: "萨满岩与蓝冰核心基地", why: "距伊尔库茨克约 5–6 小时车程，冬季看气泡冰、蓝冰裂纹与萨满岩日落必住 2–3 晚。" }
      ],
      avoid: "中国银联与 Visa/Mastercard 目前在俄罗斯境内均无法使用，务必提前换足卢布现金（或准备合规俄罗斯本地银行卡），且预订住宿需确认支持现金到付或通过国内平台预付。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥520–1,050/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Bravo Hostel", query: "Bravo Hostel, Irkutsk, Russia", area: "市中心步行圈", priceCny: 160, priceHint: "约¥120–240", note: "干净温暖且英语沟通顺畅的口碑青旅，可代订奥利洪岛小巴拼车", lat: 52.2832, lng: 104.2896 },
        { tier: "舒适/连锁", name: "Courtyard by Marriott Irkutsk City Center", query: "Irkutsk City Center Hotel, Chkalova 15, Irkutsk, Russia", area: "安加拉河畔核心", priceCny: 720, priceHint: "约¥580–980", note: "原万怡标准打造的市中心高端商务酒店，暖气充足、自助早餐丰盛且去机场方便", lat: 52.2846, lng: 104.2741 },
        { tier: "口碑精品", name: "History Boutique Hotel & Spa", query: "History Boutique Hotel, Irkutsk, Russia", area: "130风情区旁", priceCny: 1180, priceHint: "约¥920–1,600", note: "复刻 19 世纪西伯利亚富商宅邸的五星精品酒店，设计典雅且服务全城领先", lat: 52.2738, lng: 104.2892 },
        { tier: "高端度假", name: "Baikalview Hotel", query: "Baikalview Hotel, Khuzhir, Olkhon Island, Russia", area: "奥利洪岛湖岸", priceCny: 1350, priceHint: "约¥1,050–1,950", note: "奥利洪岛少有的现代高配暖气度假酒店，俯瞰小海冰面与湖岸，蓝冰季需早订", lat: 53.2044, lng: 107.3568 }
      ]
    },
    food: {
      budgetText: "布里亚特包子与简餐 ¥40–80 · 西伯利亚俄餐正餐 ¥130–250",
      dishes: [
        { name: "布里亚特灌汤大包子 (Buuzy / Pozy)", price: "90–130 RUB/个", note: "蒙古-布里亚特民族灵魂主食：纯牛羊肉馅捏出顶部小口蒸熟，咬破先吸滚烫肉汁" },
        { name: "熏制贝加尔湖白鲑鱼 (Smoked Omul)", price: "450–800 RUB/条", note: "贝加尔湖特有冷水鱼，冷熏或热熏皆肉质细腻鲜嫩（请认准合规养殖或合法市集渠道）" },
        { name: "西伯利亚冰冻生鱼片与红菜汤 (Sagudai & Borscht)", price: "450–750 RUB", note: "鲜鱼薄片拌洋葱黑胡椒柠檬油腌制，配滚烫酸奶油红菜汤驱散零下 25℃ 严寒" }
      ],
      spots: [
        { name: "Rassolnik", query: "Rassolnik, 130 Kvartal, Irkutsk, Russia", type: "130风情区复古俄餐名店", price: "人均¥140–220", priceCny: 180, note: "苏联怀旧风精致木屋餐厅，红菜汤、鹿肉饺子与西伯利亚浆果饮水准极高", lat: 52.2745, lng: 104.2904 },
        { name: "Kochevnik", query: "Kochevnik, Irkutsk, Russia", type: "布里亚特游牧风味馆", price: "人均¥85–140", priceCny: 110, note: "市中心口碑极佳的蒙古与布里亚特餐厅，现蒸 Buuzy 大包子、羊肉汤面与奶茶必点", lat: 52.2836, lng: 104.2869 },
        { name: "Ohotnikov", query: "Ohotnikov, Irkutsk, Russia", type: "西伯利亚野味与湖鱼餐厅", price: "人均¥180–290", priceCny: 235, note: "主打西伯利亚针叶林野味、冻生鱼片与松子甜点，装潢厚重粗犷极具俄式风情", lat: 52.2782, lng: 104.2974 },
        { name: "Listvyanka Fish Market", query: "Listvyanka Fish Market, Listvyanka, Russia", type: "贝加尔湖畔露天鱼市", price: "人均¥55–100", priceCny: 75, note: "湖岸烟火气十足的熏鱼、炭烤鱼与松子集市，边赏湖景边趁热吃刚出炉的熏白鲑", lat: 51.8529, lng: 104.8648 }
      ],
      tip: "贝加尔湖蓝冰最佳观赏期为每年 2 月中旬至 3 月中下旬（此时冰层最厚、可坐越野面包车 UAZ 上冰）；伊尔库茨克冬季气温常低至 -20℃ 至 -30℃，手机极易冻关机务必贴暖宝宝。"
    }
  },

  hunza: {
    stay: {
      districts: [
        { name: "卡里马巴德镇 (Karimabad)", tag: "首推 · 巴尔提特古堡与雪山环抱", why: "罕萨山谷历史中心，推窗直望拉卡波希峰与乌尔塔峰，餐馆、徒步向导与古堡步行即达。" },
        { name: "杜伊卡尔鹰巢山顶 (Duikar / Eagle's Nest)", tag: "海拔2,900米 · 日照金山巅峰", why: "盘山而上的全景高地，清晨与傍晚 360° 俯瞰五座七千米雪峰与整片杏花梯田山谷。" },
        { name: "帕苏村 (Passu, 上罕萨)", tag: "尖峰冰川 · 喀喇昆仑公路精华", why: "距卡里马巴德 1 小时车程，直面帕苏尖峰 (Passu Cones)、冰川与胡赛尼网红吊桥。" }
      ],
      avoid: "喀喇昆仑公路 (KKH) 沿线雨季易有塌方落石，且夜间严禁赶山路；吉尔吉特至罕萨 2.5 小时车程，务必白天包正规越野车或轿车通行。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥450–950/晚", luxury: "¥1,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Old Hunza Inn", query: "Old Hunza Inn, Karimabad, Hunza, Pakistan", area: "卡里马巴德古堡下方", priceCny: 190, priceHint: "约¥140–260", note: "罕萨老牌口碑家庭客栈，花园杏树下喝茶望雪山，老板熟知徒步路线", lat: 36.3224, lng: 74.6641 },
        { tier: "舒适/连锁", name: "Hunza Serena Inn", query: "Hunza Serena Inn, Karimabad, Hunza, Pakistan", area: "卡里马巴德梯田花园", priceCny: 1280, priceHint: "约¥980–1,750", note: "巴基斯坦顶奢塞雷纳酒店集团出品，石木传统建筑配两公顷果园与全景雪山露台", lat: 36.3189, lng: 74.6612 },
        { tier: "口碑精品", name: "Eagle's Nest Hotel Hunza", query: "Eagle's Nest Hotel, Duikar, Hunza, Pakistan", area: "杜伊卡尔山顶观景台", priceCny: 880, priceHint: "约¥680–1,250", note: "坐拥罕萨最传奇日出日落机位的山巅酒店，出门即看七千米群峰日照金山", lat: 36.3125, lng: 74.6776 },
        { tier: "高端度假", name: "Luxus Hunza Attabad Lake Resort", query: "Luxus Hunza Attabad Lake Resort, Attabad Lake, Pakistan", area: "阿塔巴德堰塞蓝湖畔", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "直面蒂芙尼蓝湖水与绝壁雪山的轻奢湖景度假村，玻璃阳台视角极其震撼", lat: 36.3364, lng: 74.8286 }
      ]
    },
    food: {
      budgetText: "罕萨烙饼与牦牛肉包 ¥25–55 · 山谷雪景餐厅正餐 ¥70–130",
      dishes: [
        { name: "罕萨牛肉夹馅烙饼 (Chapshuro)", price: "450–700 PKR", note: "罕萨第一灵魂美食：手擀薄饼包入香料碎牛肉或牦牛肉、洋葱番茄香菜铁板烤脆" },
        { name: "杏仁核桃油拌手擀面 (Dawdo / Diram Fitti)", price: "400–650 PKR", note: "罕萨长寿乡特色：发芽全麦甜烙饼配纯杏仁油，或滚烫牦牛肉蔬菜汤面" },
        { name: "核桃杏干蛋糕配杏仁茶 (Walnut Cake)", price: "350–550 PKR", note: "山谷盛产的鲜核桃与杏脯烤制湿润扎实蛋糕，配暖胃姜茶赏雪山绝配" }
      ],
      spots: [
        { name: "Cafe de Hunza", query: "Cafe de Hunza, Karimabad, Hunza, Pakistan", type: "卡里马巴德传奇核桃蛋糕馆", price: "人均¥45–80", priceCny: 60, note: "古堡主街最负盛名的木屋咖啡馆，招牌核桃蛋糕、卡布奇诺与雪山露台必打卡", lat: 36.3228, lng: 74.6634 },
        { name: "Hidden Paradise Restaurant", query: "Hidden Paradise Restaurant, Karimabad, Hunza, Pakistan", type: "山谷地道罕萨家常菜", price: "人均¥50–90", priceCny: 70, note: "口碑极佳的本地传统食府，现烤牛肉 Chapshuro、荞麦煎饼与杏子汤原汁原味", lat: 36.3219, lng: 74.6626 },
        { name: "Yak Grill Passu", query: "Yak Grill, Passu, Hunza, Pakistan", type: "上罕萨帕苏尖峰牦牛汉堡", price: "人均¥65–110", priceCny: 85, note: "喀喇昆仑公路边面对帕苏尖峰的网红小馆，炭烤牦牛肉汉堡与牛排能量满格", lat: 36.4638, lng: 74.8822 },
        { name: "Mountain Cup", query: "Mountain Cup, Karimabad, Hunza, Pakistan", type: "雪山全景精品咖啡屋", price: "人均¥40–70", priceCny: 55, note: "落地窗正对拉卡波希与迪兰峰的静谧咖啡馆，手冲与热巧克力品质出色", lat: 36.3212, lng: 74.6618 }
      ],
      tip: "罕萨山谷两大封神季节：3 月底–4 月中旬漫山粉色杏花季，以及 10 月中旬–11 月初金黄白杨红叶秋色季；当地网络信号弱、刷卡极少，务必在伊斯兰堡或吉尔吉特备足巴基斯坦卢比现金。"
    }
  },

  laconia_sparta: {
    stay: {
      districts: [
        { name: "斯巴达市中心棕榈大道 (Central Sparta / Palaiologou)", tag: "首推 · 考古博物馆与吃逛中心", why: "街道呈规整棋盘格，步行覆盖古斯巴达卫城遗址、考古博物馆与林荫广场酒馆。" },
        { name: "泰格托斯山麓郊野 (Taygetos Foothills)", tag: "橄榄林静谧 · 毗邻米斯特拉斯", why: "位于斯巴达与米斯特拉斯古城之间，视野直面雄伟泰格托斯山脉，高端度假村集中。" }
      ],
      avoid: "斯巴达本身以历史厚重而非奢华海滩著称，行程建议与 15 分钟车程外的拜占庭世界遗产米斯特拉斯打包安排 1–2 晚。",
      priceTiers: { budget: "¥280–480/晚", mid: "¥650–1,250/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Maniatis", query: "Hotel Maniatis, Sparta, Greece", area: "棕榈大道核心", priceCny: 420, priceHint: "约¥340–580", note: "斯巴达中心老牌整洁三星酒店，步行可达博物馆与所有本地酒馆", lat: 37.0749, lng: 22.4294 },
        { tier: "舒适/连锁", name: "Menelaion Hotel", query: "Menelaion Hotel, Sparta, Greece", area: "市中心林荫主街", priceCny: 680, priceHint: "约¥540–920", note: "1935 年开业的新古典风格历史酒店，自带泳池中庭与免费停车位", lat: 37.0736, lng: 22.4299 },
        { tier: "口碑精品", name: "Mystras Grand Palace Resort & Spa", query: "Mystras Grand Palace Resort, Sparta, Greece", area: "斯巴达-米斯特拉斯橄榄园", priceCny: 1650, priceHint: "约¥1,300–2,350", note: "石砌拜占庭庄园式五星度假村，坐拥无边泳池、水疗与泰格托斯山脉壮景", lat: 37.0764, lng: 22.3916 },
        { tier: "传奇奢华", name: "Euphoria Retreat", query: "Euphoria Retreat, Mystras, Greece", area: "松林山谷隐奢秘境", priceCny: 4200, priceHint: "约¥3,500+", note: "欧洲屡获大奖的顶级东方-拜占庭疗愈隐奢度假村，穹顶球形水疗池宛如神殿", lat: 37.0686, lng: 22.3712 }
      ]
    },
    food: {
      budgetText: "炭烤肉卷与酥饼 ¥45–80 · 拉科尼亚传统酒馆 ¥140–240",
      dishes: [
        { name: "拉科尼亚烟熏橙香猪肉 (Syglino)", price: "€10–15", note: "斯巴达地区招牌传统肉食：猪肉以鼠尾草百里香慢熏，配鲜橙皮与橄榄油香煎" },
        { name: "斯巴达橄榄油烤羊排与野生蔬菜 (Paidakia)", price: "€16–22", note: "泰格托斯山放养小羊排炭火现烤，浇世界顶级的拉科尼亚初榨橄榄油与柠檬" },
        { name: "橙香肉桂酥皮卷 (Portokalopita)", price: "€5–7", note: "斯巴达盛产甜橙，干酥皮吸满鲜橙酸奶糖浆烤至湿润清香，配香草冰淇淋绝配" }
      ],
      spots: [
        { name: "Tsipouradiko to 50", query: "Tsipouradiko to 50, Sparta, Greece", type: "本地人气小酒馆", price: "人均¥130–200", priceCny: 165, note: "市中心口碑极佳的希腊小菜馆，烟熏猪肉、烤奶酪与本地拉科尼亚烈酒 Tsipouro 极佳", lat: 37.0742, lng: 22.4278 },
        { name: "Diethnes", query: "Diethnes Restaurant, Sparta, Greece", type: "百年花园传统老馆", price: "人均¥150–230", priceCny: 190, note: "坐拥静谧柑橘树中庭的斯巴达老字号，慢炖牛肉、烤羊排与传统炖菜分量实在", lat: 37.0731, lng: 22.4304 },
        { name: "Kaparoi", query: "Kaparoi, Sparta, Greece", type: "现代希腊创意餐酒馆", price: "人均¥170–260", priceCny: 215, note: "把拉科尼亚传统风物演绎得时髦精致，橙香熏肉意面与伯罗奔尼撒酒单出色", lat: 37.0754, lng: 22.4286 },
        { name: "Kechagias Bakery", query: "Kechagias Bakery, Sparta, Greece", type: "传统希腊酥饼烘焙坊", price: "人均¥25–45", priceCny: 35, note: "清晨现烤菠菜奶酪派、橙香蛋糕与本地冰咖啡，逛橄榄油博物馆前的能量补给", lat: 37.0746, lng: 22.4292 }
      ],
      tip: "斯巴达的“橄榄与希腊橄榄油博物馆 (Museum of the Olive and Greek Olive Oil)”布展极为精良，强烈推荐与古斯巴达遗址、列奥尼达雕像串联游览；当地特产拉科尼亚特级初榨橄榄油与百里香蜂蜜极值得带回。"
    }
  },

  laconia_monemvasia: {
    stay: {
      districts: [
        { name: "莫奈姆瓦夏石岛古城内 (Kastro / Castle Town)", tag: "首推 · 住进中世纪海上孤岩", why: "无机动车通行的拜占庭-威尼斯石巷，清晨与日落看爱琴海惊涛拍岸，体验独一无二的孤城浪漫。" },
        { name: "对岸格菲拉镇 (Gefyra)", tag: "自驾便利 · 远眺巨岩全景", why: "跨海堤道另一端的现代海滨小镇，停车轻松、餐厅选择多，阳台正面巨岩与古城剪影。" }
      ],
      avoid: "岛内古城全为石阶窄巷且严禁行车，行李需自行手提或请酒店安排人力推车，务必轻装过夜并将大件行李留在车内或格菲拉寄存。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥980–1,850/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Pramataris", query: "Hotel Pramataris, Gefyra, Monemvasia, Greece", area: "格菲拉海滨大道", priceCny: 460, priceHint: "约¥360–650", note: "对岸海景高性价比旅馆，直面莫奈姆瓦夏巨岩，自驾停车与乘接驳车进城极便", lat: 36.6854, lng: 23.0389 },
        { tier: "舒适/连锁", name: "Byzantino Boutique Hotel", query: "Byzantino Boutique Hotel, Monemvasia, Greece", area: "石岛古城石巷内", priceCny: 980, priceHint: "约¥780–1,400", note: "分散于古城多座修缮拜占庭石屋的口碑精品酒店，拱形石壁与海景露台氛围满格", lat: 36.6876, lng: 23.0548 },
        { tier: "口碑精品", name: "Moni Emvasis Luxury Suites", query: "Moni Emvasis Luxury Suites, Monemvasia, Greece", area: "古城南崖海景位", priceCny: 1850, priceHint: "约¥1,450–2,650", note: "16 世纪拱顶石宅改造的极简轻奢套房，推窗即湛蓝大海与中世纪城墙", lat: 36.6872, lng: 23.0559 },
        { tier: "传奇奢华", name: "Kinsterna Hotel", query: "Kinsterna Hotel, Monemvasia, Greece", area: "城郊山谷拜占庭庄园", priceCny: 3400, priceHint: "约¥2,700+", note: "拜占庭、奥斯曼与威尼斯三朝叠加的千年庄园城堡，自有葡萄园橄榄林与活泉泳池", lat: 36.6542, lng: 23.0189 }
      ]
    },
    food: {
      budgetText: "手工面食与海边小食 ¥60–110 · 悬崖海景传统正餐 ¥190–340",
      dishes: [
        { name: "拉科尼亚手工卷面 (Goges)", price: "€11–15", note: "莫奈姆瓦夏百年特色手工面片，淋焦香羊黄油与咸香磨碎 Mizithra 羊奶酪" },
        { name: "莫奈姆瓦夏马姆齐甜白葡萄酒 (Malvasia)", price: "€7–12/杯", note: "中世纪风靡欧洲宫廷的传奇风干甜酒发源地，配杏仁酥点 Samousades 绝妙" },
        { name: "本地蜂蜜迷迭香烤羊腿与现捕鲜鱼", price: "€18–28", note: "伯罗奔尼撒山羊慢烤或海湾渔船当日直供海鲷，配自家压榨橄榄油" }
      ],
      spots: [
        { name: "Matoula", query: "Matoula Restaurant, Monemvasia, Greece", type: "1950年古城海景老字号", price: "人均¥180–280", priceCny: 230, note: "古城内最负盛名的三代家族花园餐厅，露台正对大海，手工卷面与慢炖羊腿地道", lat: 36.6875, lng: 23.0554 },
        { name: "Chrisovoulo", query: "Chrisovoulo, Monemvasia, Greece", type: "古城海崖精致酒馆", price: "人均¥220–340", priceCny: 280, note: "坐拥无敌海景与城墙夜景的精品餐厅，创新演绎拉科尼亚海鲜与 Malvasia 酒单", lat: 36.6871, lng: 23.0564 },
        { name: "To Kanoni", query: "To Kanoni, Monemvasia, Greece", type: "大炮广场石露台口碑馆", price: "人均¥170–260", priceCny: 215, note: "紧邻主广场的家族小馆，烤章鱼、橙香熏猪肉与手绘陶盘菜品水准极稳", lat: 36.6877, lng: 23.0552 },
        { name: "Emvasis Cafe", query: "Emvasis Cafe, Monemvasia, Greece", type: "城墙海景下午茶露台", price: "人均¥55–95", priceCny: 75, note: "居高临下俯瞰爱琴海与古城红屋顶，点一份杏仁酥点配冰咖啡或甜酒极度惬意", lat: 36.6878, lng: 23.0539 }
      ],
      tip: "攀登悬崖顶部的上城 (Upper Town) 与圣索菲亚教堂建议避开正午暴晒，清晨光线最柔美；从古城南门下方石阶可直接下海在清澈见底的礁石水域游泳。"
    }
  },

  argolis_mycenae: {
    stay: {
      districts: [
        { name: "迈锡尼村 (Mykines Village)", tag: "首推 · 步行直达狮子门", why: "距古迈锡尼卫城与阿特柔斯宝库仅 1.5 公里，清晨 8 点抢在雅典一日游大巴前独享青铜时代遗址。" },
        { name: "纳夫普利翁老城 (Nafplio，距迈锡尼25分钟)", tag: "最美海滨基地 · 餐饮酒店丰富", why: "希腊现代第一首都，威尼斯海堡与新古典彩巷极美，适合作为联游迈锡尼与埃皮达鲁斯的 2 晚大本营。" }
      ],
      avoid: "迈锡尼村本身极小，夜间几乎无商业娱乐；若追求精致夜生活与海景餐饮，建议住 25 分钟车程外的纳夫普利翁。",
      priceTiers: { budget: "¥320–560/晚", mid: "¥780–1,450/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Belle Helene", query: "Hotel Belle Helene, Mykines, Greece", area: "迈锡尼村主街", priceCny: 420, priceHint: "约¥320–580", note: "1862 年开业、考古大师谢里曼发掘迈锡尼时的历史下榻旅馆，充满传奇故事", lat: 37.7196, lng: 22.7458 },
        { tier: "舒适/连锁", name: "Amalia Hotel Nafplio", query: "Amalia Hotel Nafplio, Nafplio, Greece", area: "纳夫普利翁花园大道", priceCny: 980, priceHint: "约¥780–1,380", note: "希腊经典四星度假品牌，坐拥棕榈泳池与宽敞停车场，自驾去迈锡尼仅 20 分钟", lat: 37.5754, lng: 22.8012 },
        { tier: "口碑精品", name: "3Sixty Hotel & Suites", query: "3Sixty Hotel & Suites, Nafplio, Greece", area: "纳夫普利翁老城核心", priceCny: 1550, priceHint: "约¥1,200–2,200", note: "19 世纪新古典历史建筑改造的精品设计酒店，楼下葡萄酒餐吧全城闻名", lat: 37.5666, lng: 22.7978 },
        { tier: "传奇奢华", name: "Nafplia Palace Hotel & Villas", query: "Nafplia Palace Hotel, Nafplio, Greece", area: "阿克罗纳夫普利亚悬崖", priceCny: 2950, priceHint: "约¥2,400+", note: "坐落于千年威尼斯古堡悬崖之上，俯瞰布尔齐海上城堡与阿尔戈利斯海湾无敌日落", lat: 37.5639, lng: 22.7942 }
      ]
    },
    food: {
      budgetText: "乡野烤肉与派 ¥55–95 · 阿尔戈利斯传统酒馆 ¥150–260",
      dishes: [
        { name: "阿尔戈利斯柑橘炖羊肉与烤肉串 (Arnaki / Souvlaki)", price: "€14–20", note: "阿尔戈利斯平原盛产柑橘与橄榄，慢炖羊肉配柠檬烤土豆香气扑鼻" },
        { name: "手工鸡蛋碎面炖公鸡 (Kokoras me Hilopites)", price: "€13–18", note: "伯罗奔尼撒最具代表性的农家硬菜：红酒番茄慢炖走地公鸡配手工宽面与羊奶酪" },
        { name: "尼米亚阿吉奥吉提科干红 (Nemea Agiorgitiko)", price: "€6–10/杯", note: "距迈锡尼仅 20 分钟车程的古希腊名产区，果香饱满丝滑的本土顶级红酒" }
      ],
      spots: [
        { name: "Taverna Mycenae", query: "Taverna Mycenae, Mykines, Greece", type: "迈锡尼村口碑家庭馆", price: "人均¥130–200", priceCny: 165, note: "参观完狮子门与阿伽门农黄金面具博物馆后的最佳落脚点，炖公鸡与穆萨卡家常扎实", lat: 37.7192, lng: 22.7455 },
        { name: "Koustenis Village", query: "Koustenis Village, Mykines, Greece", type: "橄榄园景观乡土餐厅", price: "人均¥140–210", priceCny: 175, note: "家族经营的宽阔花园餐馆，炭烤羊排与自家橄榄油凉菜新鲜地道", lat: 37.7176, lng: 22.7434 },
        { name: "Wild Duck", query: "Wild Duck Restaurant, Nafplio, Greece", type: "纳夫普利翁老城新派馆", price: "人均¥190–300", priceCny: 245, note: "阿尔戈利斯地区口碑领先的创意希腊餐馆，海鲜烩饭与本地葡萄酒搭配精妙", lat: 37.5658, lng: 22.7966 },
        { name: "Antica Gelateria di Roma", query: "Antica Gelateria di Roma, Nafplio, Greece", type: "老城意式手工冰淇淋传奇", price: "人均¥30–50", priceCny: 40, note: "意大利店主在纳夫普利翁坚守三十年的 Gelato 名店，开心果与柠檬雪葩必尝", lat: 37.5656, lng: 22.7975 }
      ],
      tip: "迈锡尼卫城遗址无遮荫，夏季务必 8:00 开门即入园并带足饮用水；顺路可驱车 20 分钟探访古酒乡尼米亚 (Nemea) 酒庄品酒。"
    }
  },

  cinqueterre: {
    stay: {
      districts: [
        { name: "蒙特罗索 (Monterosso al Mare)", tag: "首推 · 唯一平缓沙滩与正规酒店", why: "五渔村中面积最大、唯一拥有沙滩与大型正规酒店的村落，拉行李最省力且海滨餐厅最多。" },
        { name: "马纳罗拉与韦尔纳扎 (Manarola / Vernazza)", tag: "明信片机位 · 清晨独享彩崖", why: "住进悬崖彩屋民宿，傍晚一日游散客退去后独享最经典的彩色渔港夜景。" },
        { name: "拉斯佩齐亚或莱万托 (La Spezia / Levanto)", tag: "高性价比火车门户", why: "距五渔村仅 5–10 分钟城际火车，房价便宜 40% 且自驾停车远比进村容易。" }
      ],
      avoid: "五渔村全部村落严禁游客自驾进核心区，且崖壁民宿大多无电梯需扛箱爬几十级陡阶，务必把大箱子寄存在拉斯佩齐亚或选蒙特罗索平地酒店。",
      priceTiers: { budget: "¥550–980/晚", mid: "¥1,500–2,800/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Tramonti", query: "Ostello Tramonti, Biassa, La Spezia, Italy", area: "五渔村国家公园山脊", priceCny: 360, priceHint: "约¥280–520", note: "国家公园徒步客最爱的清净山村青旅，免费接驳车下山直连火车站", lat: 44.1112, lng: 9.7746 },
        { tier: "舒适/连锁", name: "Hotel Villa Steno", query: "Hotel Villa Steno, Monterosso al Mare, Italy", area: "蒙特罗索柠檬山坡", priceCny: 1850, priceHint: "约¥1,450–2,600", note: "家族三代经营的高分精品酒店，柠檬树露台俯瞰老村海湾、服务体贴入微", lat: 44.1476, lng: 9.6552 },
        { tier: "口碑精品", name: "Hotel Porto Roca", query: "Hotel Porto Roca, Monterosso al Mare, Italy", area: "蒙特罗索悬崖尽头", priceCny: 2950, priceHint: "约¥2,400–4,200", note: "雄踞老村悬崖之巅的传奇海景酒店，无边悬崖泳池直面五渔村绝美海岸线", lat: 44.1436, lng: 9.6578 },
        { tier: "传奇奢华", name: "Grand Hotel Portovenere", query: "Grand Hotel Portovenere, Portovenere, Italy", area: "韦内雷港世遗海岬", priceCny: 4200, priceHint: "约¥3,500+", note: "17 世纪方济各修道院改造的五星奢华地标，坐游船即串联五渔村全线海岸", lat: 44.0517, lng: 9.8351 }
      ]
    },
    food: {
      budgetText: "炸海鲜纸筒与佛卡夏 ¥65–120 · 利古里亚海景正餐 ¥240–420",
      dishes: [
        { name: "热那亚罗勒青酱麻花面 (Trofie al Pesto)", price: "€15–20", note: "利古里亚大区发源国宝级青酱，配手搓麻花面、小土豆与四季豆清香扑鼻" },
        { name: "蒙特罗索油浸鲜鳀鱼与炸海鲜纸筒 (Acciughe & Fritto Misto)", price: "€10–18", note: "本地盛产的鲜甜凤尾鱼配柠檬橄榄油，以及边逛边吃的酥脆现炸鱿鱼小鱼纸筒" },
        { name: "夏克特拉悬崖甜白葡萄酒 (Sciacchetrà)", price: "€10–16/杯", note: "五渔村陡峭梯田手工采摘风干酿造的稀有金黄甜酒，产量极少必品一口" }
      ],
      spots: [
        { name: "Nessun Dorma", query: "Nessun Dorma, Manarola, Italy", type: "马纳罗拉明信片悬崖露台", price: "人均¥160–240", priceCny: 200, note: "拥有全五渔村最传奇明信片机位的网红露台，意式冷切拼盘、罗勒青酱体验课与开胃酒必打卡", lat: 44.1072, lng: 9.7262 },
        { name: "Belforte", query: "Ristorante Belforte, Vernazza, Italy", type: "中世纪海防塔楼悬崖餐厅", price: "人均¥320–480", priceCny: 400, note: "11 世纪多利亚城堡礁石露台，海浪就在脚下拍岸，海鲜意面与当地白葡萄酒需早订", lat: 44.1346, lng: 9.6819 },
        { name: "Trattoria Dal Billy", query: "Trattoria Dal Billy, Manarola, Italy", type: "马纳罗拉山顶口碑海鲜馆", price: "人均¥280–420", priceCny: 350, note: "家族海鲜传奇馆，惊人的多道冷热海鲜前菜拼盘与新鲜龙虾面常年一位难求", lat: 44.1075, lng: 9.7294 },
        { name: "Il Pescatore", query: "Il Pescatore, Monterosso al Mare, Italy", type: "蒙特罗索高人气炸海鲜铺", price: "人均¥70–110", priceCny: 90, note: "老村巷口排队不断的外带炸海鲜纸筒与佛卡夏披萨，现炸鱿鱼圈酥脆不油", lat: 44.1465, lng: 9.6548 }
      ],
      tip: "购买五渔村火车通票 (Cinque Terre Treno MS Card) 可无限次搭乘五村间穿梭火车并含蓝色步道门票；Nessun Dorma 务必提前下载其官方 App 线上排号，避免现场干等。"
    }
  },

  zhangjiajie: {
    stay: {
      districts: [
        { name: "武陵源标志门片区（东门）", tag: "首推 · 进出国家森林公园最核心", why: "紧邻武陵源吴家峪标志门，百龙天梯、天子山与十里画廊直通，精品酒店与餐饮最齐全。" },
        { name: "永定区天门山索道站周边", tag: "飞跃天门洞 · 机场高铁便捷", why: "步行即达天门山大索道下站，距荷花机场与张家界西站车程仅 15–20 分钟，适合首尾晚落脚。" },
        { name: "梓木岗或森林公园南门野奢带", tag: "避世田园 · 设计师民宿聚集", why: "远离镇区喧嚣，隐于稻田溪谷与峰林之间，高端野奢民宿代表扎堆于此。" }
      ],
      avoid: "切勿在火车站、索道口轻信野导游推荐的“超低价全包团”或拉客客栈；武陵源与天门山相距约 40 分钟车程，建议两处分开住宿免折腾。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥450–980/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "张家界五号山谷青年旅舍", query: "五号山谷 张家界", area: "武陵源中湖乡谷地", priceCny: 260, priceHint: "约¥180–380", note: "兼具乡野美学与高性价比的山谷民宿社区，稻田溪流环抱、氛围松弛", lat: 29.3372, lng: 110.4226 },
        { tier: "舒适/连锁", name: "张家界京武铂尔曼酒店", query: "张家界京武铂尔曼酒店 张家界", area: "武陵源画卷路核心", priceCny: 680, priceHint: "约¥520–950", note: "雅高旗下武陵源老牌五星标杆，距标志门仅 5 分钟车程，园林泳池宽敞省心", lat: 29.3492, lng: 110.5484 },
        { tier: "口碑精品", name: "张家界梓山漫居", query: "张家界梓山漫居 张家界", area: "武陵源梓木岗森林公园旁", priceCny: 1680, priceHint: "约¥1,350–2,400", note: "隐匿于松林与茶园中的顶流设计师野奢民宿，推窗见云雾奇峰、公区美学出众", lat: 29.2984, lng: 110.4882 },
        { tier: "高端度假", name: "张家界禾田居度假酒店", query: "张家界禾田居度假酒店 张家界", area: "慈利三官寺峡谷绿洲", priceCny: 1280, priceHint: "约¥980–1,800", note: "毗邻大峡谷玻璃桥的土家吊脚楼别墅群，依山傍水、独栋私密且适合亲子度假", lat: 29.3814, lng: 110.6745 }
      ]
    },
    food: {
      budgetText: "米粉与土家小吃 ¥25–50 · 三下锅与湘西硬菜 ¥75–140",
      dishes: [
        { name: "土家三下锅", price: "¥68–118/锅", note: "张家界头号招牌硬菜：腊肉、肥肠、核桃肉或牛肚配萝卜干土豆片干锅猛火焖炒，香辣下饭" },
        { name: "湘西烟熏腊肉炒蕨菜与岩耳炖土鸡", price: "¥58–138", note: "柏树枝柴火慢熏的土家腊肉肥而不腻，配武陵绝壁采摘的野生岩耳鲜美滋补" },
        { name: "草帽面与土家蒿子粑粑", price: "¥15–25", note: "永定区地道早点：现浇臊子猪油拌面配清香软糯艾蒿腊肉煎粑粑" }
      ],
      spots: [
        { name: "胡师傅三下锅", query: "胡师傅三下锅 张家界", type: "市区老牌三下锅名店", price: "人均¥65–95", priceCny: 80, note: "永定区本地人与游客都认的几十年老字号，核桃肉拼腊肉干锅香辣焦香", lat: 29.1246, lng: 110.4812 },
        { name: "索溪山寨", query: "索溪山寨 张家界", type: "武陵源高分土家菜馆", price: "人均¥95–140", priceCny: 115, note: "武陵源标志门附近人气极旺的湘西土家菜，岩耳炖土鸡、血粑鸭与现磨豆浆俱佳", lat: 29.3481, lng: 110.5536 },
        { name: "秦大妈", query: "秦大妈 张家界", type: "口碑湘西家常菜连锁", price: "人均¥80–120", priceCny: 100, note: "张家界市区与武陵源均设分店，明档点菜价格透明，土家酸酢鱼与三下锅稳妥不踩雷", lat: 29.1258, lng: 110.4789 },
        { name: "南门口美食街", query: "南门口美食街 张家界", type: "市区烟火夜宵街区", price: "人均¥45–80", priceCny: 60, note: "老城区本地人夜宵聚集地，麻辣小龙虾、烤串、糖油粑粑与凉面一站吃遍", lat: 29.1219, lng: 110.4804 }
      ],
      tip: "张家界国家森林公园门票四日有效、需提前实名预约入园时段与入口；天门山 A 线（索道上、公路下）体验最经典，节假日务必提前 5–7 天抢票；山上猕猴会抢塑料袋食物，切勿手提零食袋。"
    }
  },

  segovia: {
    stay: {
      districts: [
        { name: "古罗马水道桥与主广场老城 (Old Town / Acueducto)", tag: "首推 · 步行串起三大奇迹", why: "步行 15 分钟即可横穿水道桥、大教堂与阿尔卡萨城堡，夜色下灯光点亮千年石拱极震撼。" },
        { name: "帕拉多尔北岸高地 (Parador Hill)", tag: "全景远眺 · 自驾无忧", why: "隔谷正面塞戈维亚老城天际线与大教堂、城堡同框，适合自驾与追求开阔视野的住客。" }
      ],
      avoid: "塞戈维亚老城道路窄且实行居民限行，自驾务必停在水槽桥地下停车场 (Parking Acueducto) 或选带车位的城外高地酒店；周末中午一日游团客极多，住一晚体验清晨与夜晚古城截然不同。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥850–1,650/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostal Don Jaime I", query: "Hostal Don Jaime I, Segovia, Spain", area: "水道桥步行2分钟", priceCny: 420, priceHint: "约¥320–580", note: "位置绝佳的家庭经营高分旅馆，简洁干净、出门即仰望古罗马水道桥", lat: 40.9482, lng: -4.1186 },
        { tier: "舒适/连锁", name: "Eurostars Plaza Acueducto", query: "Eurostars Plaza Acueducto, Segovia, Spain", area: "水道桥正对面广场", priceCny: 1080, priceHint: "约¥850–1,550", note: "正面古罗马水道桥的黄金视角四星酒店，屋顶观景露台拍照堪称全城绝杀", lat: 40.9478, lng: -4.1179 },
        { tier: "口碑精品", name: "Hotel Infanta Isabel", query: "Hotel Infanta Isabel, Segovia, Spain", area: "马约尔主广场", priceCny: 980, priceHint: "约¥780–1,400", note: "正对哥特大教堂的古典精品老酒店，法式雕花阳台房尽揽老城广场风华", lat: 40.9502, lng: -4.1246 },
        { tier: "高端度假", name: "Parador de Segovia", query: "Parador de Segovia, Segovia, Spain", area: "城北全景山坡", priceCny: 1550, priceHint: "约¥1,200–2,200", note: "西班牙国营酒店集团杰作，全景落地窗、室外泳池与餐厅直面整座中世纪古城剪影", lat: 40.9628, lng: -4.1176 }
      ]
    },
    food: {
      budgetText: "塔帕斯与甜点 ¥70–130 · 百年烤乳猪正餐 ¥240–420",
      dishes: [
        { name: "塞戈维亚炭烤乳猪 (Cochinillo Asado)", price: "€26–32/份", note: "全西班牙第一传奇名菜：仅 21 天乳猪柴火慢烤至表皮如玻璃般脆响，厨师用瓷盘切开后摔盘祈福" },
        { name: "拉格兰哈大白豆炖猪耳香肠 (Judiones de La Granja)", price: "€14–19", note: "塞戈维亚皇宫小镇特产巨型白芸豆，配西班牙辣肠与猪蹄慢炖至浓郁绵密" },
        { name: "塞戈维亚杏仁蛋奶千层糕 (Ponche Segoviano)", price: "€5–7", note: "松软海绵蛋糕夹蛋奶卡仕达，覆杏仁蛋白膏以烙铁烫出焦糖菱格纹" }
      ],
      spots: [
        { name: "Meson de Candido", query: "Meson de Candido, Segovia, Spain", type: "水道桥下百年烤乳猪传奇", price: "人均¥320–450", priceCny: 380, note: "1786 年老宅、摔盘切乳猪仪式的发源圣地，推窗即见水道桥石拱，务必提前订位", lat: 40.9479, lng: -4.1182 },
        { name: "Restaurante Jose Maria", query: "Restaurante Jose Maria, Segovia, Spain", type: "本地食客最推崇烤乳猪馆", price: "人均¥300–440", priceCny: 370, note: "拥有自家牧场与杜罗河岸顶级酒庄 Pago de Carraovejas，乳猪火候与服务公认全城第一", lat: 40.9499, lng: -4.1229 },
        { name: "Restaurante Duque", query: "Restaurante Duque, Segovia, Spain", type: "1895年最古老传统烤炉名店", price: "人均¥280–400", priceCny: 340, note: "塞戈维亚历史最悠久的烤肉世家，烤乳猪、烤乳羊与大白豆炖锅样样老道", lat: 40.9488, lng: -4.1211 },
        { name: "Pasteleria Limon y Menta", query: "Pasteleria Limon y Menta, Segovia, Spain", type: "传统甜点 Ponche 老铺", price: "人均¥45–75", priceCny: 60, note: "主广场旁几十年甜品名店，手工现做正宗塞戈维亚焦糖格纹蛋糕甜而不腻", lat: 40.9498, lng: -4.1241 }
      ],
      tip: "从马德里查马丁站乘 AVE 高铁仅 27 分钟即达塞戈维亚高铁站（出站换乘 11 路公交 15 分钟到水道桥）；热门烤乳猪名店周末午市爆满，建议提前 1–2 周官网订座。"
    }
  },

  santiago_compostela: {
    stay: {
      districts: [
        { name: "老城花岗岩步行区 (Casco Histórico)", tag: "首推 · 朝圣之路终点核心", why: "全城花岗岩拱廊围绕圣地亚哥大教堂与奥布拉多伊罗广场，出酒店即听风笛与朝圣者欢呼。" },
        { name: "恩桑切新城 (Ensanche)", tag: "现代平缓 · 火车站步行圈", why: "老城南侧宽阔街区，购物街与现代酒店集中，步行 10 分钟即入大教堂核心。" }
      ],
      avoid: "加利西亚终年多雨（尤其秋冬），老城湿滑石板路多，选老城拱廊沿线酒店雨天出门逛吃最从容。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥750–1,550/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Last Stamp Hostel", query: "The Last Stamp Hostel, Santiago de Compostela, Spain", area: "大教堂步行2分钟", priceCny: 220, priceHint: "约¥170–320", note: "朝圣者口碑最稳的现代精品青旅，干净独立帘床、步行即达朝圣者办公室", lat: 42.8808, lng: -8.5425 },
        { tier: "舒适/连锁", name: "NH Collection Santiago de Compostela", query: "NH Collection Santiago de Compostela, Spain", area: "音乐厅绿地公园旁", priceCny: 1080, priceHint: "约¥850–1,500", note: "清幽花园环绕的现代五星酒店，带室内外泳池与停车场，步行 10 分钟入老城", lat: 42.8869, lng: -8.5469 },
        { tier: "口碑精品", name: "Hotel Palacio del Carmen, Autograph Collection", query: "Hotel Palacio del Carmen, Santiago de Compostela, Spain", area: "老城西侧修道院花园", priceCny: 1580, priceHint: "约¥1,250–2,200", note: "19 世纪修道院改造的万豪傲途格精品，古树花园宁静雅致且距大教堂仅 6 分钟", lat: 42.8789, lng: -8.5506 },
        { tier: "传奇奢华", name: "Parador de Santiago de Compostela", query: "Parador de Santiago de Compostela, Spain", area: "奥布拉多伊罗大教堂广场", priceCny: 2850, priceHint: "约¥2,300+", note: "1499 年天主教双王兴建的“世界上最古老酒店”之一，四座文艺复兴庭院直面大教堂", lat: 42.8814, lng: -8.5458 }
      ]
    },
    food: {
      budgetText: "老街酒馆章鱼与塔帕斯 ¥75–140 · 加利西亚海鲜大餐 ¥220–380",
      dishes: [
        { name: "加利西亚红椒橄榄油煮章鱼 (Pulpo á Feira)", price: "€16–22", note: "铜锅慢煮弹牙章鱼切片盛于木盘，淋初榨橄榄油、粗海盐与烟熏甜辣红椒粉" },
        { name: "加利西亚海鲜肉馅饼与鹅颈藤壶 (Empanada & Percebes)", price: "€6–45", note: "金黄薄脆酥皮夹章鱼或金枪鱼洋葱馅，海鲜老饕必尝大西洋绝壁采摘的鲜甜狗爪螺" },
        { name: "圣地亚哥十字杏仁蛋糕 (Tarta de Santiago)", price: "€4–6", note: "无面粉纯杏仁粉与柠檬皮烤制，表面撒糖粉印出圣地亚哥骑士团十字徽记" }
      ],
      spots: [
        { name: "Mercado de Abastos", query: "Mercado de Abastos, Santiago de Compostela, Spain", type: "百年花岗岩海鲜大市场", price: "人均¥140–240", priceCny: 190, note: "加利西亚第二大景点！鲜活贝类、螃蟹与海鱼现买现交 5 号馆 (Mariscomania) 代工烹制", lat: 42.8797, lng: -8.5416 },
        { name: "Abastos 2.0", query: "Abastos 2.0, Santiago de Compostela, Spain", type: "米其林必比登市场酒馆", price: "人均¥240–380", priceCny: 310, note: "直接开在市场石亭里的现象级新派加利西亚小馆，全按当日清晨渔获即兴上菜", lat: 42.8799, lng: -8.5414 },
        { name: "O Gato Negro", query: "O Gato Negro, Santiago de Compostela, Spain", type: "1922年百年海鲜老酒馆", price: "人均¥120–200", priceCny: 160, note: "大教堂旁不接受预订的传奇小酒馆，白瓷碗盛 Ribeiro 白酒配鲜虾、蛤蜊与章鱼", lat: 42.8793, lng: -8.5444 },
        { name: "Casa Marcelo", query: "Casa Marcelo, Santiago de Compostela, Spain", type: "米其林一星无界吧台", price: "人均¥450–680", priceCny: 560, note: "大教堂旁极具活力的开放式吧台星级馆，融合加利西亚顶级海鲜与日秘亚洲技法", lat: 42.8806, lng: -8.5469 }
      ],
      tip: "每天中午 12:00 与晚 19:30 大教堂举行朝圣者弥撒，特定节庆日会荡起 53 公斤重的巨型银香炉 (Botafumeiro)，场面极其震撼；Rúa do Franco 是大教堂南侧最热闹的酒馆食巷。"
    }
  },

  assisi: {
    stay: {
      districts: [
        { name: "阿西西古城内 (Centro Storico)", tag: "首推 · 粉白石墙与圣方济各钟声", why: "黄昏一日游团队撤离后，整座中世纪粉红石灰岩山城静谧如诗，步行直达双层圣方济各圣殿。" },
        { name: "山脚天使圣母镇 (Santa Maria degli Angeli)", tag: "火车站旁 · 平价好停车", why: "紧邻阿西西火车站与天使圣母大殿，平地拖箱轻松、坐 C 路巴士 10 分钟上山进古城。" }
      ],
      avoid: "阿西西古城全城限行 (ZTL) 且坡道极陡，自驾务必停在城外大型停车场（如 Parcheggio Giovanni Paolo II 或 Mojano），切勿盲目跟着导航开进中世纪窄门。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥950–1,850/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Fontemaggio", query: "Ostello Fontemaggio, Assisi, Italy", area: "苏巴西奥山橄榄林", priceCny: 260, priceHint: "约¥200–380", note: "距古城东门步行 15 分钟的林间宁静青旅，徒步客与朝圣者常年高分推荐", lat: 43.0652, lng: 12.6288 },
        { tier: "舒适/连锁", name: "Hotel Giotto Assisi", query: "Hotel Giotto Assisi, Assisi, Italy", area: "圣方济各圣殿步行5分钟", priceCny: 1080, priceHint: "约¥850–1,550", note: "古城中心老牌四星，露台与全景餐厅俯瞰翁布里亚绿色山谷，带私家车库省心", lat: 43.0736, lng: 12.6104 },
        { tier: "口碑精品", name: "Hotel Il Palazzo", query: "Hotel Il Palazzo, Assisi, Italy", area: "圣方济各主街中段", priceCny: 950, priceHint: "约¥750–1,350", note: "16 世纪贵族壁画府邸改建，木梁穹顶与温润古意并存，出大门即古城核心步街", lat: 43.0724, lng: 12.6119 },
        { tier: "传奇奢华", name: "Nun Assisi Relais & Spa Museum", query: "Nun Assisi Relais & Spa Museum, Assisi, Italy", area: "古城高处13世纪修道院", priceCny: 3600, priceHint: "约¥2,900+", note: "1275 年古老修道院与古罗马露天剧场遗址合一的顶奢水疗酒店，在古罗马石柱池内泡汤", lat: 43.0697, lng: 12.6208 }
      ]
    },
    food: {
      budgetText: "烤乳猪卷与街头小吃 ¥55–100 · 翁布里亚黑松露正餐 ¥200–360",
      dishes: [
        { name: "翁布里亚黑松露手工意面 (Strangozzi al Tartufo Nero)", price: "€16–22", note: "翁布里亚“意大利绿肺”头号珍馐：现刨诺尔恰黑松露拌劲道无蛋手工粗面" },
        { name: "香草烤乳猪卷配大饼 (Porchetta & Torta al Testo)", price: "€6–10", note: "迷迭香、野生茴香与蒜蓉烤制脆皮乳猪切片，夹进铁盘烤制的翁布里亚无酵热大饼" },
        { name: "萨格兰蒂诺红酒炖野猪或鸽子 (Piccione / Cinghiale)", price: "€20–28", note: "配邻近蒙特法尔科产区厚重单宁的 Sagrantino di Montefalco 干红绝配" }
      ],
      spots: [
        { name: "Osteria Piazzetta dell'Erba", query: "Osteria Piazzetta dell'Erba, Assisi, Italy", type: "主广场旁米其林推介小馆", price: "人均¥240–360", priceCny: 300, note: "藏在古老拱门小广场里的现代翁布里亚料理，黑松露面、慢煮羊肉与本地酒单极佳", lat: 43.0706, lng: 12.6146 },
        { name: "Trattoria Pallotta", query: "Trattoria Pallotta, Assisi, Italy", type: "1850年百年石拱家庭馆", price: "人均¥180–280", priceCny: 230, note: "家族几代传承的中世纪地下石窖餐馆，烤鸽子、黑松露手工面与火腿拼盘纯正地道", lat: 43.0711, lng: 12.6152 },
        { name: "La Stalla", query: "La Stalla, Assisi, Italy", type: "山腰百年炭火马厩馆", price: "人均¥160–240", priceCny: 200, note: "古城东郊隐于树林的老石马厩，巨型壁炉明火烤肉与铁盘烤饼氛围极度质朴粗犷", lat: 43.0658, lng: 12.6279 },
        { name: "Bibenda Assisi", query: "Bibenda Assisi, Assisi, Italy", type: "古城肉铺熟食与烤乳猪吧", price: "人均¥70–120", priceCny: 95, note: "手切诺尔恰野猪火腿、羊奶酪、烤乳猪三明治与翁布里亚红酒杯饮的高分小店", lat: 43.0715, lng: 12.6134 }
      ],
      tip: "参观圣方济各圣殿（看乔托湿壁画）须着过肩过膝服装且殿内严禁拍照；若时间宽裕，强烈建议黄昏登顶中世纪大城堡 (Rocca Maggiore) 俯瞰粉色山城沐浴夕阳。"
    }
  },

  hallstatt: {
    stay: {
      districts: [
        { name: "哈尔施塔特湖畔老镇中心 (Hallstatt Markt)", tag: "首推 · 清晨无人明信片机位", why: "只有住进镇内才能在早 8 点前与晚 6 点后避开大巴人潮，独享晨雾湖面与黑天鹅。" },
        { name: "对岸上特劳恩村 (Obertraun)", tag: "性价比翻倍 · 湖景自驾友好", why: "距哈尔施塔特仅 10 分钟车程或摆渡船，房价便宜近一半且紧邻达赫斯坦冰洞缆车。" }
      ],
      avoid: "哈尔施塔特全镇核心区限行，旺季（5–10 月及圣诞雪季）镇内寥寥十余家酒店常提前 3–6 个月售罄，切忌临时到现场找房；自驾停在镇外 P1/P2 停车场后换接驳或步行。",
      priceTiers: { budget: "¥750–1,250/晚", mid: "¥1,800–3,200/晚", luxury: "¥4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Dormio Resort Obertraun", query: "Dormio Resort Obertraun, Obertraun, Austria", area: "上特劳恩湖畔木屋区", priceCny: 980, priceHint: "约¥750–1,450", note: "阿尔卑斯独栋木屋度假村，性价比远高于湖西老镇，适合家庭或结伴自驾", lat: 47.5562, lng: 13.6798 },
        { tier: "舒适/连锁", name: "Seehotel Gruner Baum", query: "Seehotel Gruner Baum, Hallstatt, Austria", area: "老镇集市广场一线临湖", priceCny: 2850, priceHint: "约¥2,200–3,800", note: "1700 年历史传奇湖畔酒店，茜茜公主曾下榻，阳台直面翡翠湖光与雪山", lat: 47.5624, lng: 13.6494 },
        { tier: "口碑精品", name: "Heritage Hotel Hallstatt", query: "Heritage Hotel Hallstatt, Hallstatt, Austria", area: "码头正旁三栋400年古宅", priceCny: 2650, priceHint: "约¥2,050–3,600", note: "紧邻轮渡码头的四星精品，房间保留古典彩绘木梁且湖景视野极佳", lat: 47.5612, lng: 13.6491 },
        { tier: "口碑精品", name: "Hallstatt Hideaway", query: "Hallstatt Hideaway, Hallstatt, Austria", area: "老镇半山私密悬崖", priceCny: 3600, priceHint: "约¥2,900+", note: "成人限定全套房设计隐奢民宿，每间均带私密湖景大露台与俯瞰全镇的绝杀视角", lat: 47.5618, lng: 13.6483 }
      ]
    },
    food: {
      budgetText: "湖边香肠与烤鸡 ¥85–140 · 湖鱼与奥地利正餐 ¥240–420",
      dishes: [
        { name: "香煎哈尔施塔特湖鲜鳟鱼 (Hallstätter Forelle)", price: "€24–32", note: "阿尔卑斯冰川融水湖泊现捕冷水鳟鱼或红点鲑，黄油杏仁香煎配水煮欧芹土豆" },
        { name: "维也纳黄金炸小牛排 (Wiener Schnitzel)", price: "€22–29", note: "酥脆蓬松薄切小牛排，挤新鲜柠檬汁并蘸酸甜越橘果酱 (Preiselbeeren)" },
        { name: "皇家撕碎松饼 (Kaiserschmarrn)", price: "€12–16", note: "奥地利阿尔卑斯国民甜点：蓬松焦糖葡萄干厚松饼撒糖粉，配温热李子酱" }
      ],
      spots: [
        { name: "Restaurant zum Salzbaron", query: "Restaurant zum Salzbaron, Seehotel Gruner Baum, Hallstatt, Austria", type: "一线湖景百年名店", price: "人均¥280–420", priceCny: 350, note: "集市广场临水露台，湖畔微风中品尝本地鲜鳟鱼与奥地利绿维特利纳干白", lat: 47.5625, lng: 13.6495 },
        { name: "Braugasthof am Hallstattersee", query: "Braugasthof am Hallstattersee, Hallstatt, Austria", type: "15世纪老酒厂湖畔露台", price: "人均¥220–340", priceCny: 280, note: "木质临水露台紧贴湖面，传统烤猪肘、维也纳炸牛排与本地精酿啤酒氛围极佳", lat: 47.5632, lng: 13.6497 },
        { name: "Rudolfsturm", query: "Rudolfsturm, Hallstatt, Austria", type: "世界遗产天空步道高塔馆", price: "人均¥180–280", priceCny: 230, note: "乘盐矿缆车登顶的中世纪防御塔楼，俯瞰 360 米下方湖光山色吃皇家松饼", lat: 47.5616, lng: 13.6438 },
        { name: "Cafe Derbl", query: "Cafe Derbl, Hallstatt, Austria", type: "集市广场传统咖啡甜品屋", price: "人均¥70–120", priceCny: 95, note: "老镇中心木屋咖啡厅，现烤苹果卷 (Apfelstrudel) 配维也纳米朗琪咖啡暖心解乏", lat: 47.5621, lng: 13.6491 }
      ],
      tip: "火车抵达 Hallstatt Bahnhof 后需乘渡船 10 分钟横渡湖面进镇，船班与火车时刻无缝衔接且船上视角极美；镇内餐厅大多 20:30 前停止点餐，晚餐切勿太晚。"
    }
  },

  gjirokaster: {
    stay: {
      districts: [
        { name: "老巴扎与山坡石屋区 (Old Bazaar / Qafa e Pazarit)", tag: "首推 · 世遗石板屋顶山城", why: "步行 5 分钟覆盖奥斯曼石砌老巴扎、吉罗卡斯特城堡与斯克杜里百年豪宅，夜景极富电影感。" },
        { name: "杜纳瓦特与帕洛尔托历史区 (Palorto)", tag: "静谧贵族老宅 · 俯瞰山谷", why: "山城更高处的古老宅邸区，避开巴扎人流，阳台直望城堡与德里诺河谷。" }
      ],
      avoid: "老城陡峭光滑的大理石卵石路对拖拉箱极不友好且部分路段极窄难会车，自驾务必提前问清酒店精确停车位。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥420–850/晚", luxury: "¥1,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Stone City Hostel", query: "Stone City Hostel, Gjirokaster, Albania", area: "老巴扎步行3分钟", priceCny: 150, priceHint: "约¥110–220", note: "阿尔巴尼亚口碑第一的传奇青旅，院落石屋氛围温暖、自制早餐与深度周边游封神", lat: 40.0748, lng: 20.1376 },
        { tier: "舒适/连锁", name: "Hotel Kalemi 2", query: "Hotel Kalemi 2, Gjirokaster, Albania", area: "帕洛尔托历史街区", priceCny: 540, priceHint: "约¥420–720", note: "19 世纪奥斯曼彩绘雕花木天花板古宅改建，博物馆级内饰配山谷城堡露台", lat: 40.0759, lng: 20.1359 },
        { tier: "口碑精品", name: "Hotel Gjirokastra", query: "Hotel Gjirokastra, Gjirokaster, Albania", area: "老巴扎制高点", priceCny: 680, priceHint: "约¥520–920", note: "精致石木传统风格精品酒店，全景露台直面雄伟城堡与石瓦连绵的老城", lat: 40.0736, lng: 20.1384 },
        { tier: "口碑精品", name: "Kerculla Resort", query: "Kerculla Resort, Gjirokaster, Albania", area: "山城顶峰全景崖", priceCny: 980, priceHint: "约¥780–1,380", note: "拥有无边山景泳池与全城最佳俯瞰视角的高端石屋度假酒店，自驾停车便捷", lat: 40.0796, lng: 20.1318 }
      ]
    },
    food: {
      budgetText: "炸饭团与烤肉 ¥30–60 · 奥斯曼石屋正餐 ¥85–160",
      dishes: [
        { name: "吉罗卡斯特香草炸饭团 (Qifqi)", price: "300–450 ALL", note: "全阿尔巴尼亚仅此一城独有的灵魂小吃：米饭拌鸡蛋、干薄荷与黑胡椒在特制凹坑铁锅煎至外脆里嫩" },
        { name: "酸奶陶罐焗羊颈肉 (Tavë Kosi)", price: "900–1,300 ALL", note: "阿尔巴尼亚国菜：嫩羊肉浸在浓郁蛋奶酸奶糊中陶罐烘烤至表面微焦，酸香绵滑" },
        { name: "帕沙肉丸汤与脆皮干酪派 (Pasha Qofte & Oshaf)", price: "450–700 ALL", note: "酸柠檬蛋汁炖迷你牛肉丸配无花果肉桂绵羊奶布丁 Oshaf" }
      ],
      spots: [
        { name: "Taverna Tradicionale Kardhashi", query: "Taverna Tradicionale Kardhashi, Gjirokaster, Albania", type: "老巴扎高人气传统馆", price: "人均¥85–130", priceCny: 105, note: "Qifqi 饭团、陶罐酸奶羊肉与酿茄子口碑全城领先，露台紧贴石板老街烟火气十足", lat: 40.0738, lng: 20.1389 },
        { name: "Edua Restaurant", query: "Edua Restaurant, Gjirokaster, Albania", type: "老城石巷口碑家常菜", price: "人均¥95–150", priceCny: 120, note: "慢食理念家族餐馆，山羊奶酪配无花果、手工肉卷与本地山茶水准细腻", lat: 40.0744, lng: 20.1382 },
        { name: "Odaja", query: "Odaja Restaurant, Gjirokaster, Albania", type: "百年奥斯曼客厅风味馆", price: "人均¥85–140", priceCny: 110, note: "紧邻老巴扎中心，分量实在、服务热情，烤羊肉拼盘与炸饭团深受旅人好评", lat: 40.0741, lng: 20.1387 },
        { name: "Kujtimi", query: "Taverna Kujtimi, Gjirokaster, Albania", type: "老牌平价家族食肆", price: "人均¥65–110", priceCny: 85, note: "本地人最常光顾的朴实老馆，葡萄叶肉卷、烤甜椒奶酪与无花果甜点物美价廉", lat: 40.0746, lng: 20.1379 }
      ],
      tip: "阿尔巴尼亚中小商户与民宿普遍偏爱现金（本地列克 ALL 或欧元现金通用），务必随身带足现金；吉罗卡斯特距蓝眼泉 (Blue Eye) 仅 45 分钟车程、距萨兰达海滨 1 小时，极适合串联南部自驾线。"
    }
  },

  baalbek_city: {
    stay: {
      districts: [
        { name: "巴勒贝克神庙区与拉斯艾因泉 (Temple District / Ras el-Ain)", tag: "首推 · 推窗见罗马巨柱", why: "紧邻世界最大罗马朱庇特与酒神巴克斯神庙群，步行即达传奇百年酒店与古城集市。" },
        { name: "贝卡谷地扎赫勒镇 (Zahle，距巴勒贝克35分钟)", tag: "山谷酒乡与滨河餐饮中心", why: "若行程同时打卡克萨拉千年酒庄 (Chateau Ksara) 与巴勒贝克，可住贝卡谷地首府扎赫勒往返。" }
      ],
      avoid: "黎巴嫩安全局势与区域预警动态变化极快，出发前务必核查外交部最新安全提示与当地通行状况；黎巴嫩目前实行高度美元现金化经济，务必带足新版美元现钞（2006 年以后无折痕污渍纸币）。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥680–1,350/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Jupiter Hotel Baalbek", query: "Jupiter Hotel, Baalbek, Lebanon", area: "巴勒贝克神庙入口旁", priceCny: 360, priceHint: "约¥280–480", note: "位置极佳的家庭经营平价旅馆，步行 3 分钟直达古罗马神庙售票口", lat: 34.0061, lng: 36.2054 },
        { tier: "舒适/连锁", name: "Kanaan Group Hotel", query: "Kanaan Group Hotel, Baalbek, Lebanon", area: "城南拉斯艾因大道", priceCny: 680, priceHint: "约¥540–920", note: "巴勒贝克现代整洁的四星标准酒店，客房宽敞安静、适合团队或家庭下榻", lat: 34.0018, lng: 36.2116 },
        { tier: "口碑精品", name: "Palmyra Hotel Baalbek", query: "Palmyra Hotel, Baalbek, Lebanon", area: "神庙正对面百年地标", priceCny: 980, priceHint: "约¥780–1,350", note: "1874 年开业的黎巴嫩活化石传奇酒店，德皇威廉二世与让·谷克多曾入住，推窗即见罗马巨柱", lat: 34.0056, lng: 36.2059 },
        { tier: "高端度假", name: "Grand Kadri Hotel", query: "Grand Kadri Hotel, Zahle, Lebanon", area: "贝卡谷地扎赫勒河畔", priceCny: 1280, priceHint: "约¥1,000–1,800", note: "1914 年落成的贝卡谷地历史宫殿五星，距巴勒贝克与克萨拉酒庄均仅半小时车程", lat: 33.8504, lng: 35.8992 }
      ]
    },
    food: {
      budgetText: "巴勒贝克肉饼与街头小吃 ¥35–70 · 黎巴嫩冷热拼盘正餐 ¥130–240",
      dishes: [
        { name: "巴勒贝克方形炭烤肉饼 (Sfiha Baalbakieh)", price: "$5–8/打", note: "全黎巴嫩最负盛名的巴勒贝克特产：超薄四角捏边小面饼铺满香料碎羊肉番茄松子石榴糖浆现烤" },
        { name: "贝卡谷地黎巴嫩冷热前菜盛宴 (Mezze & Kibbeh)", price: "$18–30", note: "鹰嘴豆泥、炭烤茄泥、欧芹碎小麦沙拉配炸羊肉小麦球与现烤阿拉伯大饼" },
        { name: "贝卡谷地顶级葡萄酒与茴香酒 (Bekaa Wine & Arak)", price: "$6–12/杯", note: "品尝克萨拉或穆萨酒庄的传奇干红，配山谷泉水冲兑冰镇黎巴嫩 Arak 烈酒" }
      ],
      spots: [
        { name: "Al Ajami", query: "Al Ajami Restaurant, Baalbek, Lebanon", type: "神庙旁经典巴勒贝克肉饼馆", price: "人均¥95–150", priceCny: 120, note: "几十年口碑老店，现烤 Sfiha 方形肉饼香酥多汁，黎巴嫩烤肉与鹰嘴豆泥水准极稳", lat: 34.0049, lng: 36.2066 },
        { name: "Lakkis Farm", query: "Lakkis Farm, Baalbek, Lebanon", type: "国民级巴勒贝克肉饼与乳品名铺", price: "人均¥65–110", priceCny: 85, note: "全黎巴嫩公认的 Sfiha 肉饼标杆品牌，自营牧场鲜酸奶 Ayran 与热腾腾羊肉饼绝配", lat: 34.0034, lng: 36.2089 },
        { name: "Al-Shalalat", query: "Al Shalalat Restaurant, Ras el-Ain, Baalbek, Lebanon", type: "拉斯艾因清泉花园餐厅", price: "人均¥130–210", priceCny: 170, note: "坐落于泉水绿荫旁的传统黎巴嫩花园食府，全套 Mezze 冷热拼盘与烤羊排极丰盛", lat: 33.9978, lng: 36.2169 },
        { name: "Casino Mhanna", query: "Casino Mhanna, Zahle, Lebanon", type: "扎赫勒贝达尼河畔传奇馆", price: "人均¥180–280", priceCny: 230, note: "贝卡谷地久负盛名的溪畔老字号，伴随流水声享用顶级黎巴嫩烧烤与生羊肉塔塔", lat: 33.8529, lng: 35.8976 }
      ],
      tip: "巴勒贝克神庙群的酒神巴克斯神庙与朱庇特六根巨柱体量远超帕特农神庙，建议清晨光线柔和时入园并聘请官方认证导游；顺道可探访城郊采石场重达 1,000 吨以上的“孕妇巨石”。"
    }
  },

  mystras: {
    stay: {
      districts: [
        { name: "新米斯特拉斯村 (New Mystras Village)", tag: "首推 · 步行上拜占庭废墟山城", why: "紧贴中世纪拜占庭世界遗产脚下，树荫石广场静谧清幽，清晨 8 点第一个进古城看壁画教堂。" },
        { name: "泰格托斯山麓隐奢谷地 (Taygetos Foothills)", tag: "顶级疗愈与橄榄林度假", why: "距遗址车程 5 分钟内，坐拥欧洲殿堂级疗愈酒店与庄园度假村，视野壮阔。" }
      ],
      avoid: "米斯特拉斯古城遗址依陡峭山坡分为上下两座入口，体力有限的游客建议打车或自驾先到上城门 (Upper Gate) 自上而下参观，省力一半。",
      priceTiers: { budget: "¥340–600/晚", mid: "¥850–1,650/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Byzantion Hotel", query: "Byzantion Hotel, Mystras, Greece", area: "新米斯特拉斯村广场", priceCny: 460, priceHint: "约¥360–650", note: "村中心带室外泳池的高性价比传统酒店，阳台直望拜占庭古城要塞山峰", lat: 37.0692, lng: 22.3746 },
        { tier: "舒适/连锁", name: "Mazaraki Guesthouse", query: "Mazaraki Guesthouse, Pikoulianika, Mystras, Greece", area: "皮库利亚尼卡山崖村", priceCny: 1080, priceHint: "约¥850–1,500", note: "石砌浪漫山景精品客栈，露台泳池俯瞰斯巴达全谷，自制拉科尼亚早餐篮口碑封神", lat: 37.0749, lng: 22.3578 },
        { tier: "口碑精品", name: "Mystras Inn", query: "Mystras Inn, Mystras, Greece", area: "新米斯特拉斯主广场", priceCny: 680, priceHint: "约¥540–920", note: "百年老宅改造的温馨精品客栈，出门即古树广场酒馆与通往遗址的步行道", lat: 37.0689, lng: 22.3741 },
        { tier: "传奇奢华", name: "Euphoria Retreat", query: "Euphoria Retreat, Mystras, Greece", area: "松林峡谷私密秘境", priceCny: 4200, priceHint: "约¥3,500+", note: "世界顶级全维度身心疗愈奢华酒店，拜占庭圆顶水疗与米其林级地中海健康料理", lat: 37.0686, lng: 22.3712 }
      ]
    },
    food: {
      budgetText: "村口烤肉与酥饼 ¥50–90 · 山景传统酒馆正餐 ¥140–230",
      dishes: [
        { name: "橙香慢炖土猪肉 (Hirino me Portokali)", price: "€12–16", note: "米斯特拉斯与斯巴达山谷特色家常菜：本地鲜橙汁、百里香与橄榄油慢炖五花肉" },
        { name: "炭烤山羊排与拉科尼亚香肠 (Loukaniko me Portokali)", price: "€13–19", note: "拌入晒干橙皮与茴香籽的手工猪肉香肠，炭火烤至表皮脆裂香气四溢" },
        { name: "手工山谷蔬菜派与希腊酸奶蜂蜜 (Hortopita)", price: "€6–9", note: "野生苦苣、菠菜与绵羊奶酪烤成酥脆薄派，配泰格托斯山冷杉蜜浇浓酸奶" }
      ],
      spots: [
        { name: "Chromata", query: "Chromata Restaurant, Mystras, Greece", type: "新米斯特拉斯高分庭院馆", price: "人均¥140–210", priceCny: 175, note: "悬铃木树荫下的精致家庭餐馆，橙香炖猪肉、手工肉丸与本地红酒备受好评", lat: 37.0688, lng: 22.3738 },
        { name: "Taverna To Kastro", query: "Taverna To Kastro, Mystras, Greece", type: "城堡脚下传统老字号", price: "人均¥130–195", priceCny: 160, note: "古村广场上几十年历史的经典希腊酒馆，抬头即望山巅古堡、菜量扎实亲切", lat: 37.0691, lng: 22.3744 },
        { name: "Pikoulianika Taverna", query: "Pikoulianika Taverna, Mystras, Greece", type: "高崖全景日落烤肉馆", price: "人均¥150–230", priceCny: 190, note: "位于米斯特拉斯遗址上方山崖村，傍晚俯瞰整个斯巴达河谷灯火吃炭烤羊排", lat: 37.0752, lng: 22.3574 },
        { name: "GAIA Restaurant", query: "GAIA Restaurant, Euphoria Retreat, Mystras, Greece", type: "隐奢酒店精致地中海餐", price: "人均¥380–580", priceCny: 480, note: "Euphoria Retreat 内的松林全景餐厅，以现代轻盈手法重塑伯罗奔尼撒时令山海食材", lat: 37.0685, lng: 22.3711 }
      ],
      tip: "米斯特拉斯是拜占庭帝国末代辉煌的活化石，潘塔纳萨修道院 (Pantanassa) 至今仍有修女居住，入内须着长裙/长裤；强烈建议备防滑徒步鞋与遮阳帽，完整游览需 3–4 小时。"
    }
  },

  epidaurus: {
    stay: {
      districts: [
        { name: "帕莱亚埃皮达鲁斯渔港 (Palaia Epidavros)", tag: "首推 · 松林海湾与沉没古城", why: "距古剧场遗址仅 15 分钟车程，坐拥萨罗尼克湾平静海滩、水下古罗马遗址浮潜与海滨鱼馆。" },
        { name: "利古里奥镇 (Lygourio)", tag: "距古剧场5分钟 · 听夏夜戏剧最便", why: "紧邻阿斯克勒庇俄斯圣地与古剧场，夏季来看雅典-埃皮达鲁斯艺术节夜场话剧散场回酒店极快。" }
      ],
      avoid: "古剧场遗址四周为松林山谷并无紧邻的大型酒店，建议住 15 分钟车程外的帕莱亚埃皮达鲁斯海湾，或与 30 分钟车程外的纳夫普利翁联游。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥780–1,450/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Christina", query: "Hotel Christina, Palaia Epidavros, Greece", area: "帕莱亚埃皮达鲁斯海港", priceCny: 420, priceHint: "约¥320–580", note: "紧邻渔港与海滩的清爽家庭旅馆，阳台看游艇进出、性价比极佳", lat: 37.6386, lng: 23.1578 },
        { tier: "舒适/连锁", name: "Yialasi Hotel", query: "Yialasi Hotel, Palaia Epidavros, Greece", area: "雅拉西私密沙滩湾", priceCny: 880, priceHint: "约¥680–1,250", note: "直接坐落于清澈细石海滩上的橘林海景酒店，浮潜看水下沉没古城极近", lat: 37.6289, lng: 23.1642 },
        { tier: "口碑精品", name: "Mike Hotel", query: "Mike Hotel, Palaia Epidavros, Greece", area: "港湾海滨步道", priceCny: 720, priceHint: "约¥560–1,020", note: "帕莱亚埃皮达鲁斯口碑常青的现代精品海景酒店，自带海景餐厅与贴心本地导览", lat: 37.6379, lng: 23.1584 },
        { tier: "高端度假", name: "Epidavria Hotel", query: "Epidavria Hotel, Palaia Epidavros, Greece", area: "松林海岬海景位", priceCny: 950, priceHint: "约¥750–1,350", note: "绿荫环抱的优雅海滨酒店，推窗即湛蓝萨罗尼克海湾与小剧场半岛", lat: 37.6392, lng: 23.1589 }
      ]
    },
    food: {
      budgetText: "海港烤串与简餐 ¥55–95 · 海滨鲜鱼/传统正餐 ¥160–280",
      dishes: [
        { name: "萨罗尼克湾现捕炭烤海鲷 (Tsipoura sta Karvouna)", price: "€16–24", note: "渔港直供新鲜野生海鱼，仅以海盐、初榨橄榄油与新鲜柠檬炭火烤出极致清甜" },
        { name: "香煎小鱿鱼与酿西红柿青椒 (Kalamarakia & Gemista)", price: "€12–18", note: "酥脆鲜嫩海湾小鱿鱼配香料米饭烤蔬菜，夏日海滨午餐绝配" },
        { name: "埃皮达鲁斯橘花蜂蜜酸奶与烤肉串", price: "€6–14", note: "阿尔戈利斯盛产橘林蜂蜜，浓郁顺滑配烤核桃与希腊浓酸奶" }
      ],
      spots: [
        { name: "Leonidas", query: "Leonidas Restaurant, Lygourio, Greece", type: "1968年戏剧明星打卡传奇馆", price: "人均¥150–230", priceCny: 190, note: "利古里奥镇满墙世界戏剧大师合影的名店，传统窑烤羊肉与希腊家常菜夏夜爆满", lat: 37.6144, lng: 23.0389 },
        { name: "Mouria", query: "Mouria Restaurant, Palaia Epidavros, Greece", type: "渔港桑树下海鲜老字号", price: "人均¥180–280", priceCny: 230, note: "海港水岸老牌鱼馆，每日现捕龙虾意面、烤章鱼与冰镇希腊白酒水准稳定", lat: 37.6384, lng: 23.1581 },
        { name: "Perivoli", query: "Perivoli Restaurant, Palaia Epidavros, Greece", type: "海湾柑橘园雅致餐厅", price: "人均¥190–290", priceCny: 240, note: "环境清幽的海滨花园餐厅，擅长将本地农产与海湾鲜鱼做成精致现代希腊菜", lat: 37.6368, lng: 23.1592 },
        { name: "Alkionis", query: "Alkionis Taverna, Palaia Epidavros, Greece", type: "海滨日落口碑小酒馆", price: "人均¥140–220", priceCny: 180, note: "紧贴清澈港湾的温馨家族小馆，炸西葫芦片、海鲜拼盘与本地餐酒性价比极佳", lat: 37.6396, lng: 23.1574 }
      ],
      tip: "在拥有完美声学奇迹的埃皮达鲁斯古剧场中央圆心扔一枚硬币或撕纸，最高排观众也能清晰听见；每年 7–8 月周末举办的雅典-埃皮达鲁斯艺术节 (Athens Epidaurus Festival) 会在两千三百年前的古剧场上演古希腊悲喜剧，强烈建议提前官网购票体验！"
    }
  }
};

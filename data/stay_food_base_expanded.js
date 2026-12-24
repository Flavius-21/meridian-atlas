// 44 座旗舰精选城市原子化酒店与美食地标扩展库
// 每座城市均包含 6 家真实原子酒店（覆盖经济/青旅、舒适/连锁、口碑精品、传奇奢华）与 6 家真实原子餐饮/市集/咖啡馆地标，零 "/" 合并条目

export const STAY_FOOD_BASE_EXPANDED = {
  paris: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "The People Paris Marais",
        query: "The People Paris Marais, 17 Boulevard Morland, Paris, France",
        area: "玛黑南侧莫朗大道",
        priceCny: 420,
        priceHint: "约¥320–560",
        note: "设计摩登、公共露台宽敞的玛黑区口碑现代青旅与双人间",
        lat: 48.8507,
        lng: 2.3649
      },
      {
        tier: "经济/青旅",
        name: "St Christopher's Inn Paris Canal",
        query: "St Christopher's Inn Paris Canal, 159 Rue de Crimée, Paris, France",
        area: "维莱特运河畔",
        priceCny: 360,
        priceHint: "约¥280–480",
        note: "坐落于运河水岸的经典青旅，酒吧氛围热烈且地铁直达市中心",
        lat: 48.8886,
        lng: 2.3788
      },
      {
        tier: "舒适/连锁",
        name: "citizenM Paris Gare de Lyon",
        query: "citizenM Paris Gare de Lyon, 8 Rue Van Gogh, Paris, France",
        area: "里昂车站塞纳河畔",
        priceCny: 1250,
        priceHint: "约¥1,050–1,480",
        note: "顶层 CloudM 酒吧直望塞纳河与圣母院，智能客房干净高效",
        lat: 48.8461,
        lng: 2.3712
      },
      {
        tier: "口碑精品",
        name: "Hôtel Jeanne d'Arc Le Marais",
        query: "Hotel Jeanne d'Arc Le Marais, 3 Rue de Jarente, Paris, France",
        area: "玛黑区孚日广场旁",
        priceCny: 1650,
        priceHint: "约¥1,350–1,950",
        note: "位置无敌、法式复古情调极佳的经典精品馆，步行 2 分钟至圣保罗地铁站",
        lat: 48.8555,
        lng: 2.3632
      },
      {
        tier: "传奇奢华",
        name: "Hôtel Le Meurice",
        query: "Le Meurice, 228 Rue de Rivoli, Paris, France",
        area: "杜乐丽花园正对面",
        priceCny: 9800,
        priceHint: "约¥8,500+",
        note: "1835年开业的巴黎宫殿级历史地标，超现实主义大师达利曾长住于此",
        lat: 48.8651,
        lng: 2.3282
      },
      {
        tier: "传奇奢华",
        name: "Ritz Paris",
        query: "Ritz Paris, 15 Place Vendôme, Paris, France",
        area: "旺多姆广场",
        priceCny: 12800,
        priceHint: "约¥11,000+",
        note: "可可·香奈儿与海明威的巴黎传奇故居，巴尔曼酒吧与法式奢华殿堂",
        lat: 48.8682,
        lng: 2.3289
      }
    ],
    spots: [
      {
        name: "Bouillon Chartier (歌剧院老店)",
        query: "Bouillon Chartier Grands Boulevards, 7 Rue du Faubourg Montmartre, Paris, France",
        type: "百年平价工人食堂",
        price: "人均€18–26",
        priceCny: 170,
        note: "1896年开业，美好年代挑高大厅内吃正宗油封鸭腿、法式蜗牛与焦糖布丁",
        lat: 48.8719,
        lng: 2.3432
      },
      {
        name: "Marché des Enfants Rouges",
        query: "Marché des Enfants Rouges, 39 Rue de Bretagne, Paris, France",
        type: "巴黎最古老室内市集",
        price: "人均€12–20",
        priceCny: 125,
        note: "1615年创立的玛黑区宝藏食集，现烙荞麦可丽饼、摩洛哥塔吉与奶酪摊云集",
        lat: 48.8628,
        lng: 2.3620
      },
      {
        name: "L'As du Fallafel",
        query: "L'As du Fallafel, 34 Rue des Rosiers, Paris, France",
        type: "玛黑区传奇街头小吃",
        price: "人均€9–12",
        priceCny: 80,
        note: "蔷薇街排队长龙名店，外脆内嫩鹰嘴豆丸夹烤茄子与秘制芝麻辣酱",
        lat: 48.8575,
        lng: 2.3591
      },
      {
        name: "Café de Flore (花神咖啡馆)",
        query: "Café de Flore, 172 Boulevard Saint-Germain, Paris, France",
        type: "左岸文学思想咖啡馆",
        price: "人均€16–25",
        priceCny: 160,
        note: "圣日耳曼大道传奇地标，萨特、波伏娃与毕加索常坐的左岸精神客厅",
        lat: 48.8540,
        lng: 2.3326
      },
      {
        name: "Bistrot Paul Bert",
        query: "Bistrot Paul Bert, 18 Rue Paul Bert, Paris, France",
        type: "经典传统法式小酒馆",
        price: "人均€48–65",
        priceCny: 440,
        note: "巴黎第十一区殿堂级 Bistro，黑胡椒牛排与海鲜拼盘水准数十年如一日",
        lat: 48.8524,
        lng: 2.3845
      },
      {
        name: "Du Pain et des Idées",
        query: "Du Pain et des Idées, 34 Rue Yves Toudic, Paris, France",
        type: "圣马丁运河传奇面包房",
        price: "人均€6–12",
        priceCny: 70,
        note: "1875年彩绘天花板老铺，开心果巧克力蜗牛卷与乡村酸种面包享誉全城",
        lat: 48.8713,
        lng: 2.3629
      }
    ]
  },
  rome: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "The Beehive Rome",
        query: "The Beehive, Via Marghera 8, Rome, Italy",
        area: "特米尼北侧安静街区",
        priceCny: 450,
        priceHint: "约¥320–620",
        note: "家族经营二十余年的罗马传奇洁净青旅与独立房间，自带温馨庭院咖啡吧",
        lat: 41.9022,
        lng: 12.5042
      },
      {
        tier: "经济/青旅",
        name: "YellowSquare Rome",
        query: "YellowSquare Rome, Via Palestro 51, Rome, Italy",
        area: "卡斯特罗普雷托里奥",
        priceCny: 390,
        priceHint: "约¥280–540",
        note: "活力十足的罗马人气社交青旅，提供意面手作课且靠近地铁与车站",
        lat: 41.9045,
        lng: 12.5037
      },
      {
        tier: "舒适/连锁",
        name: "Hotel Artemide",
        query: "Hotel Artemide, Via Nazionale 22, Rome, Italy",
        area: "民族大道共和国广场旁",
        priceCny: 1650,
        priceHint: "约¥1,350–1,950",
        note: "罗马超高口碑四星典范，屋顶露台餐吧与含丰富热食的免费早餐备受赞誉",
        lat: 41.9016,
        lng: 12.4937
      },
      {
        tier: "口碑精品",
        name: "Albergo del Senato",
        query: "Albergo del Senato, Piazza della Rotonda 73, Rome, Italy",
        area: "万神殿正对面",
        priceCny: 2150,
        priceHint: "约¥1,750–2,600",
        note: "推窗与顶层天台零距离直望万神殿两千年穹顶的黄金机位精品酒店",
        lat: 41.8992,
        lng: 12.4770
      },
      {
        tier: "口碑精品",
        name: "The Fifteen Keys Hotel",
        query: "The Fifteen Keys Hotel, Via Urbana 6, Rome, Italy",
        area: "蒙蒂文艺区核心",
        priceCny: 1850,
        priceHint: "约¥1,500–2,200",
        note: "藏身蒙蒂石板街的 15 间客房私密设计师精品馆，步行 10 分钟到斗兽场",
        lat: 41.8961,
        lng: 12.4936
      },
      {
        tier: "传奇奢华",
        name: "Hotel Hassler Roma",
        query: "Hotel Hassler Roma, Piazza della Trinità dei Monti 6, Rome, Italy",
        area: "西班牙阶梯顶端",
        priceCny: 7200,
        priceHint: "约¥6,500+",
        note: "坐镇西班牙阶梯制高点的罗马贵族老牌酒店，米其林餐厅俯瞰永恒之城",
        lat: 41.9059,
        lng: 12.4835
      }
    ],
    spots: [
      {
        name: "Da Enzo al 29",
        query: "Trattoria Da Enzo al 29, Via dei Vascellari 29, Rome, Italy",
        type: "特拉斯提弗列口碑老馆",
        price: "人均€28–38",
        priceCny: 260,
        note: "罗马最火家庭式 Trattoria，炸洋蓟、培根蛋酱意面与提拉米苏闭眼点",
        lat: 41.8881,
        lng: 12.4781
      },
      {
        name: "Bonci Pizzarium",
        query: "Pizzarium Bonci, Via della Meloria 43, Rome, Italy",
        type: "罗马顶级切片披萨铺",
        price: "人均€10–16",
        priceCny: 100,
        note: "梵蒂冈西侧 72 小时低温发酵酥脆气孔饼底，被公认为罗马切片披萨天花板",
        lat: 41.9065,
        lng: 12.4468
      },
      {
        name: "Supplizio",
        query: "Supplizio, Via dei Banchi Vecchi 143, Rome, Italy",
        type: "手工罗马炸饭团专门店",
        price: "人均€8–14",
        priceCny: 85,
        note: "名厨主理的经典街头小吃，外脆内流心番茄肉酱与黑胡椒奶酪炸饭团极香",
        lat: 41.8975,
        lng: 12.4675
      },
      {
        name: "Giolitti",
        query: "Giolitti, Via degli Uffici del Vicario 40, Rome, Italy",
        type: "百年手工冰淇淋名店",
        price: "人均€4–7",
        priceCny: 42,
        note: "1900年创立、《罗马假日》奥黛丽·赫本同款老字号，开心果与香槟口味经典",
        lat: 41.9012,
        lng: 12.4774
      },
      {
        name: "Sant'Eustachio Il Caffè",
        query: "Sant'Eustachio Il Caffè, Piazza di Sant'Eustachio 82, Rome, Italy",
        type: "百年柴火烘焙浓缩咖啡馆",
        price: "人均€3–6",
        priceCny: 35,
        note: "万神殿旁 1938 年老馆，独门厚奶泡浓缩 Gran Caffè 是罗马人的清晨仪式",
        lat: 41.8984,
        lng: 12.4754
      },
      {
        name: "Roscioli Salumeria con Cucina",
        query: "Roscioli Salumeria con Cucina, Via dei Giubbonari 21, Rome, Italy",
        type: "百年熟食店与意面殿堂",
        price: "人均€45–60",
        priceCny: 410,
        note: "鲜花广场旁传奇酒窖熟食餐馆，全罗马教科书级别的 Carbonara 与熟成火腿",
        lat: 41.8942,
        lng: 12.4743
      }
    ]
  },
  florence: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Ostello Bello Firenze",
        query: "Ostello Bello Firenze, Via Faenza 56, Florence, Italy",
        area: "圣玛丽亚诺维拉车站旁",
        priceCny: 380,
        priceHint: "约¥280–520",
        note: "距离 SMN 火车站步行 4 分钟的高分设计青旅，露台氛围好且提供欢迎饮品",
        lat: 43.7769,
        lng: 11.2512
      },
      {
        tier: "经济/青旅",
        name: "PLUS Florence",
        query: "PLUS Florence, Via Santa Caterina d'Alessandria 15, Florence, Italy",
        area: "圣洛伦佐北侧",
        priceCny: 420,
        priceHint: "约¥300–580",
        note: "带屋顶全景露台与夏季泳池的大型年轻旅舍，可眺望圣母百花大教堂穹顶",
        lat: 43.7804,
        lng: 11.2554
      },
      {
        tier: "舒适/连锁",
        name: "Plaza Hotel Lucchesi",
        query: "Plaza Hotel Lucchesi, Lungarno della Zecca Vecchia 38, Florence, Italy",
        area: "阿诺河北岸圣十字旁",
        priceCny: 1650,
        priceHint: "约¥1,350–2,050",
        note: "1860年开业的老牌临河四星酒店，顶楼露台泳池正对圣十字与百花穹顶",
        lat: 43.7664,
        lng: 11.2647
      },
      {
        tier: "口碑精品",
        name: "Hotel Spadai",
        query: "Hotel Spadai, Via de' Martelli 10, Florence, Italy",
        area: "圣母百花大教堂旁",
        priceCny: 1850,
        priceHint: "约¥1,450–2,250",
        note: "步行 2 分钟即大教堂，由美第奇时期历史建筑改造的超高口碑现代精品馆",
        lat: 43.7747,
        lng: 11.2563
      },
      {
        tier: "口碑精品",
        name: "Hotel Lungarno",
        query: "Hotel Lungarno, Borgo San Jacopo 14, Florence, Italy",
        area: "阿诺河南岸老桥畔",
        priceCny: 3600,
        priceHint: "约¥3,000–4,400",
        note: "菲拉格慕家族经营的临水艺术酒店，馆藏 450 件毕加索等大师真迹并直面老桥",
        lat: 43.7676,
        lng: 11.2519
      },
      {
        tier: "传奇奢华",
        name: "Four Seasons Hotel Firenze",
        query: "Four Seasons Hotel Firenze, Borgo Pinti 99, Florence, Italy",
        area: "历史私人园林内",
        priceCny: 7800,
        priceHint: "约¥7,000+",
        note: "由 15 世纪文艺复兴宫殿与佛罗伦萨最大私家百年植物园改建的传奇酒店",
        lat: 43.7768,
        lng: 11.2662
      }
    ],
    spots: [
      {
        name: "Mercato Centrale Firenze (中央市场)",
        query: "Mercato Centrale, Piazza del Mercato Centrale, Florence, Italy",
        type: "历史铁艺美食大厅",
        price: "人均€12–22",
        priceCny: 135,
        note: "1874年铸铁玻璃大厅，一楼老铺 Nerbone 吃牛肚包，二楼汇集托斯卡纳小吃",
        lat: 43.7764,
        lng: 11.2537
      },
      {
        name: "Trattoria Sostanza",
        query: "Trattoria Sostanza, Via del Porcellana 25R, Florence, Italy",
        type: "百年炭烤牛排与黄油鸡名馆",
        price: "人均€45–60",
        priceCny: 410,
        note: "1869年开业，滋滋冒泡的黄油鸡胸肉与炭火 T 骨牛排享誉全意，务必提前预约",
        lat: 43.7729,
        lng: 11.2469
      },
      {
        name: "Trattoria Mario",
        query: "Trattoria Mario, Via Rosina 2, Florence, Italy",
        type: "中央市场旁午市传奇小馆",
        price: "人均€30–45",
        priceCny: 295,
        note: "1953年家族经营、仅做午市的本地人气肉汤面与佛罗伦萨 T 骨牛排老店",
        lat: 43.7768,
        lng: 11.2546
      },
      {
        name: "All'Antico Vinaio",
        query: "All'Antico Vinaio, Via dei Neri 74R, Florence, Italy",
        type: "现烤佛卡夏三明治传奇",
        price: "人均€8–11",
        priceCny: 75,
        note: "乌菲齐美术馆旁现象级老铺，现烤酥脆 Schiacciata 夹松露奶油与生火腿分量巨大",
        lat: 43.7684,
        lng: 11.2576
      },
      {
        name: "Da Nerbone",
        query: "Da Nerbone, Piazza del Mercato Centrale, Florence, Italy",
        type: "1872年创始牛肚包老摊",
        price: "人均€6–10",
        priceCny: 62,
        note: "中央市场一楼百余年历史档口，慢炖牛肚包浇青酱辣油是市民地道早餐",
        lat: 43.7765,
        lng: 11.2535
      },
      {
        name: "Vivoli",
        query: "Vivoli, Via Isola delle Stinche 7R, Florence, Italy",
        type: "1930年手工冰淇淋与阿芙佳朵",
        price: "人均€5–8",
        priceCny: 50,
        note: "圣十字广场旁近百年家族冰店，现浇热浓缩咖啡的招牌 Affogato 奶香浓醇",
        lat: 43.7697,
        lng: 11.2602
      }
    ]
  },
  venice: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Generator Venice",
        query: "Generator Venice, Fondamenta Zitelle 86, Giudecca, Venice, Italy",
        area: "朱代卡岛临水",
        priceCny: 360,
        priceHint: "约¥260–520",
        note: "由 19 世纪红砖谷仓改造，推窗隔运河直望圣马可广场与总督宫夜景",
        lat: 45.4265,
        lng: 12.3374
      },
      {
        tier: "经济/青旅",
        name: "Anda Venice Hostel",
        query: "Anda Venice Hostel, Via Ortigara 10, Mestre, Venice, Italy",
        area: "梅斯特雷火车站旁",
        priceCny: 310,
        priceHint: "约¥220–450",
        note: "陆地侧极新设计青旅，拖大行李箱免扛桥且坐火车 10 分钟直达威尼斯主岛",
        lat: 45.4832,
        lng: 12.2314
      },
      {
        tier: "舒适/连锁",
        name: "Hilton Molino Stucky Venice",
        query: "Hilton Molino Stucky Venice, Giudecca 810, Venice, Italy",
        area: "朱代卡岛西端",
        priceCny: 1950,
        priceHint: "约¥1,600–2,400",
        note: "历史新哥特式面粉厂改建，自带穿梭船与威尼斯罕见的屋顶泳池天台",
        lat: 45.4281,
        lng: 12.3204
      },
      {
        tier: "口碑精品",
        name: "Hotel Ai Mori d'Oriente",
        query: "Hotel Ai Mori d'Oriente, Fondamenta della Sensa 3319, Venice, Italy",
        area: "卡纳雷吉欧运河畔",
        priceCny: 1680,
        priceHint: "约¥1,350–2,100",
        note: "威尼斯摩尔风情历史建筑，闹中取静且紧邻本地人最爱的运河小酒馆带",
        lat: 45.4465,
        lng: 12.3274
      },
      {
        tier: "传奇奢华",
        name: "The Gritti Palace",
        query: "The Gritti Palace, Campo Santa Maria del Giglio 2467, Venice, Italy",
        area: "大运河黄金河段",
        priceCny: 9500,
        priceHint: "约¥8,500+",
        note: "1475年威尼斯总督府邸，海明威最钟爱的传奇水岸露台与安康圣母教堂视角",
        lat: 45.4316,
        lng: 12.3332
      },
      {
        tier: "传奇奢华",
        name: "Hotel Cipriani, A Belmond Hotel",
        query: "Belmond Hotel Cipriani, Giudecca 10, Venice, Italy",
        area: "朱代卡岛东端私家花园",
        priceCny: 11000,
        priceHint: "约¥9,800+",
        note: "坐拥泻湖花园与威尼斯唯一奥林匹克规格泳池，乘私家木艇 5 分钟直达圣马可",
        lat: 45.4267,
        lng: 12.3407
      }
    ],
    spots: [
      {
        name: "Cantina Do Mori",
        query: "Cantina Do Mori, San Polo 429, Venice, Italy",
        type: "五百年历史 Bacaro 小酒馆",
        price: "人均€12–18",
        priceCny: 120,
        note: "1462年开业、相传卡萨诺瓦常光顾的威尼斯最古老酒馆，挂满铜锅吃经典 Cicchetti",
        lat: 45.4384,
        lng: 12.3340
      },
      {
        name: "Osteria Al Squero",
        query: "Osteria Al Squero, Dorsoduro 943, Venice, Italy",
        type: "贡多拉船坞对岸小食吧",
        price: "人均€12–18",
        priceCny: 115,
        note: "多尔索杜罗区网红宝藏吧，买几块鳕鱼泥法棍与 Spritz 坐在运河边看修造贡多拉",
        lat: 45.4307,
        lng: 12.3257
      },
      {
        name: "Osteria alle Testiere",
        query: "Osteria alle Testiere, Calle del Mondo Novo 5801, Venice, Italy",
        type: "泻湖海鲜殿堂小馆",
        price: "人均€70–90",
        priceCny: 620,
        note: "仅二十余座位的威尼斯顶级海鲜餐馆，每日按里亚托渔市鲜货定菜单，须提前数周订位",
        lat: 45.4375,
        lng: 12.3413
      },
      {
        name: "Mercato di Rialto (里亚托鱼市)",
        query: "Rialto Market, San Polo, Venice, Italy",
        type: "千年大运河海鲜蔬果市集",
        price: "人均€10–18",
        priceCny: 105,
        note: "清晨逛哥特式廊柱下的泻湖鲜鱼摊与周边炸海鲜纸筒铺，体验最鲜活威尼斯",
        lat: 45.4391,
        lng: 12.3358
      },
      {
        name: "Caffè Florian (花神咖啡馆)",
        query: "Caffè Florian, Piazza San Marco 57, Venice, Italy",
        type: "1720年欧洲最古老咖啡馆",
        price: "人均€18–28",
        priceCny: 180,
        note: "圣马可广场拱廊下三百年金碧辉煌大厅，拜伦、歌德与普鲁斯特皆为座上客",
        lat: 45.4335,
        lng: 12.3381
      },
      {
        name: "Trattoria alla Madonna",
        query: "Trattoria alla Madonna, Calle della Madonna 594, Venice, Italy",
        type: "传统墨鱼面与海鲜老馆",
        price: "人均€35–48",
        priceCny: 320,
        note: "1954年开业于里亚托桥西侧，出品稳定正宗的威尼斯墨鱼汁意面与炸海鲜",
        lat: 45.4374,
        lng: 12.3347
      }
    ]
  },
  london: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Wombat's City Hostel London",
        query: "Wombat's City Hostel London, 7 Dock Street, London, UK",
        area: "伦敦塔与塔桥东侧",
        priceCny: 420,
        priceHint: "约¥320–560",
        note: "全伦敦口碑最稳的洁净大空间连锁青旅，自带庭院酒吧且步行即达伦敦塔",
        lat: 51.5101,
        lng: -0.0680
      },
      {
        tier: "舒适/连锁",
        name: "Point A Hotel London King's Cross",
        query: "Point A Hotel London King's Cross, 324 Gray's Inn Road, London, UK",
        area: "国王十字枢纽旁",
        priceCny: 880,
        priceHint: "约¥720–1,080",
        note: "紧凑极净的高分伦敦微商务酒店，步行 5 分钟衔接欧洲之星与六条地铁线",
        lat: 51.5295,
        lng: -0.1197
      },
      {
        tier: "口碑精品",
        name: "The Hoxton, Holborn",
        query: "The Hoxton Holborn, 199-206 High Holborn, London, UK",
        area: "霍尔本与大英博物馆旁",
        priceCny: 1950,
        priceHint: "约¥1,600–2,350",
        note: "伦敦最具人气的中世纪摩登潮牌精品馆，大堂咖啡办公氛围绝佳且紧邻西区",
        lat: 51.5171,
        lng: -0.1221
      },
      {
        tier: "口碑精品",
        name: "citizenM Tower of London",
        query: "citizenM Tower of London, 40 Trinity Square, London, UK",
        area: "伦敦塔希尔站正上方",
        priceCny: 1650,
        priceHint: "约¥1,350–1,950",
        note: "顶层屋顶酒吧零遮挡俯瞰伦敦塔与塔桥夜景，智能客房隔音出色",
        lat: 51.5099,
        lng: -0.0766
      },
      {
        tier: "传奇奢华",
        name: "The Savoy",
        query: "The Savoy, Strand, London, UK",
        area: "河岸街泰晤士河畔",
        priceCny: 7200,
        priceHint: "约¥6,500+",
        note: "1889年开业的英伦传奇地标，莫奈曾在此窗前绘就多幅泰晤士河油画",
        lat: 51.5100,
        lng: -0.1204
      },
      {
        tier: "传奇奢华",
        name: "Claridge's",
        query: "Claridge's, Brook Street, Mayfair, London, UK",
        area: "梅菲尔核心",
        priceCny: 8600,
        priceHint: "约¥7,800+",
        note: "装饰艺术美学巅峰与全伦敦最负盛名的经典英式下午茶贵族酒店",
        lat: 51.5126,
        lng: -0.1479
      }
    ],
    spots: [
      {
        name: "Borough Market (博罗市场)",
        query: "Borough Market, 8 Southwark Street, London, UK",
        type: "千年历史露天美食市集",
        price: "人均£14–22",
        priceCny: 165,
        note: "伦敦桥南岸美食圣地，油封鸭卷、现开生蚝、芝士烤三明治与手冲咖啡云集",
        lat: 51.5055,
        lng: -0.0910
      },
      {
        name: "Dishoom Shoreditch",
        query: "Dishoom Shoreditch, 7 Boundary Street, London, UK",
        type: "孟买复古咖啡餐馆",
        price: "人均£26–36",
        priceCny: 290,
        note: "全伦敦排队王印式料理，24小时慢炖黑扁豆糊、烤羊排与培根馕封神",
        lat: 51.5245,
        lng: -0.0767
      },
      {
        name: "Flat Iron Soho",
        query: "Flat Iron Soho, 17 Beak Street, London, UK",
        type: "高性价比平价牛排馆",
        price: "人均£20–28",
        priceCny: 220,
        note: "主打招牌羽翼牛排配牛肉油炸薯条，结账还送一把小菜刀兑换免费咸焦糖冰淇淋",
        lat: 51.5122,
        lng: -0.1384
      },
      {
        name: "The Churchill Arms",
        query: "The Churchill Arms, 119 Kensington Church Street, London, UK",
        type: "肯辛顿花海历史酒馆",
        price: "人均£18–26",
        priceCny: 205,
        note: "1750年历史英式酒馆，外墙四季开满繁花、后院却藏着全西伦敦最香的泰式小厨",
        lat: 51.5069,
        lng: -0.1948
      },
      {
        name: "Hawksmoor Seven Dials",
        query: "Hawksmoor Seven Dials, 11 Langley Street, London, UK",
        type: "英伦顶级牛排与周日烤肉",
        price: "人均£45–65",
        priceCny: 510,
        note: "伦敦公认最佳周日烤肉 (Sunday Roast) 与熟成牛肉圣殿，约克郡布丁酥香满分",
        lat: 51.5136,
        lng: -0.1257
      },
      {
        name: "Regency Café",
        query: "Regency Café, 17-19 Regency Street, Westminster, London, UK",
        type: "1946年经典全套英式早餐",
        price: "人均£9–13",
        priceCny: 100,
        note: "威斯敏斯特复古瓷砖老店，无数英剧取景地，十镑吃饱热腾腾正宗全套英早",
        lat: 51.4936,
        lng: -0.1325
      }
    ]
  },
  barcelona: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Yeah Barcelona Hostel",
        query: "Yeah Barcelona Hostel, Carrer de Girona 176, Barcelona, Spain",
        area: "扩展区近圣家堂",
        priceCny: 360,
        priceHint: "约¥280–480",
        note: "全欧口碑顶尖青旅，带屋顶小泳池与每晚手工海鲜饭社交晚餐，步行至米拉之家",
        lat: 41.3991,
        lng: 2.1647
      },
      {
        tier: "经济/青旅",
        name: "TOC Hostel Barcelona",
        query: "TOC Hostel Barcelona, Gran Via de les Corts Catalanes 580, Barcelona, Spain",
        area: "大学广场旁",
        priceCny: 390,
        priceHint: "约¥290–520",
        note: "设计时髦且私密性佳，设有顶楼阳光泳池与独立家庭房，交通四通八达",
        lat: 41.3854,
        lng: 2.1627
      },
      {
        tier: "舒适/连锁",
        name: "Praktik Bakery",
        query: "Hotel Praktik Bakery, Carrer de Provença 279, Barcelona, Spain",
        area: "米拉之家旁扩展区",
        priceCny: 1280,
        priceHint: "约¥1,050–1,550",
        note: "一楼自带全城知名 Baluard 现烤柴火手工面包房，每天被牛角包香气唤醒",
        lat: 41.3947,
        lng: 2.1604
      },
      {
        tier: "口碑精品",
        name: "H10 Casa Mimosa",
        query: "H10 Casa Mimosa, Carrer de Pau Claris 179, Barcelona, Spain",
        area: "感恩大道米拉之家后侧",
        priceCny: 2150,
        priceHint: "约¥1,750–2,650",
        note: "19世纪现代主义宅邸改建，顶楼无边露台泳池几乎伸手可触米拉之家屋顶烟囱",
        lat: 41.3961,
        lng: 2.1620
      },
      {
        tier: "传奇奢华",
        name: "Mandarin Oriental Barcelona",
        query: "Mandarin Oriental Barcelona, Passeig de Gràcia 38-40, Barcelona, Spain",
        area: "感恩大道核心",
        priceCny: 6200,
        priceHint: "约¥5,500+",
        note: "紧邻巴特罗之家的现代主义银行建筑改建，内庭花园与顶楼泳池格调非凡",
        lat: 41.3911,
        lng: 2.1656
      },
      {
        tier: "传奇奢华",
        name: "Hotel Arts Barcelona",
        query: "Hotel Arts Barcelona, Carrer de la Marina 19-21, Barcelona, Spain",
        area: "奥林匹克港海滨",
        priceCny: 4800,
        priceHint: "约¥4,200+",
        note: "坐落于弗兰克·盖里巨型金鱼雕塑旁的地标摩天海滨酒店，俯瞰地中海日出",
        lat: 41.3867,
        lng: 2.1965
      }
    ],
    spots: [
      {
        name: "Cervecería Catalana",
        query: "Cervecería Catalana, Carrer de Mallorca 236, Barcelona, Spain",
        type: "扩展区传奇 Tapas 酒馆",
        price: "人均€26–36",
        priceCny: 245,
        note: "巴塞罗那人气最旺的经典小食吧，煎鹅肝牛排配蛋、蒜香虾与海鲜串稳不踩雷",
        lat: 41.3924,
        lng: 2.1608
      },
      {
        name: "Ciudad Condal",
        query: "Ciudad Condal, Rambla de Catalunya 18, Barcelona, Spain",
        type: "加泰罗尼亚大道名牌 Tapas",
        price: "人均€25–35",
        priceCny: 235,
        note: "吧台海鲜阵列令人眼花缭乱，烤蛏子、蜂蜜酥茄与卡瓦起泡酒搭配绝佳",
        lat: 41.3887,
        lng: 2.1666
      },
      {
        name: "Mercat de la Boqueria (波盖利亚市场)",
        query: "Mercat de la Boqueria, La Rambla 91, Barcelona, Spain",
        type: "百年彩玻历史食集",
        price: "人均€12–20",
        priceCny: 125,
        note: "往里走寻找 El Quim 或 Bar Pinotxo 吧台现炒小墨鱼配煎蛋，避开门口游客水果杯",
        lat: 41.3817,
        lng: 2.1716
      },
      {
        name: "Mercat de Sant Antoni",
        query: "Mercat de Sant Antoni, Carrer del Comte d'Urgell 1, Barcelona, Spain",
        type: "本地人日常历史市集",
        price: "人均€10–18",
        priceCny: 110,
        note: "1882年十字钢构百年市集，物价亲民地道，伊比利亚火腿与周日古书市集极迷人",
        lat: 41.3788,
        lng: 2.1619
      },
      {
        name: "Bar Cañete",
        query: "Bar Cañete, Carrer de la Unió 17, Barcelona, Spain",
        type: "顶级吧台海鲜 Tapas",
        price: "人均€42–58",
        priceCny: 390,
        note: "围坐大理石吧台看白袍厨师现场烹制红虾、烤海鲜与牛尾，气氛热烈讲究",
        lat: 41.3792,
        lng: 2.1731
      },
      {
        name: "7 Portes",
        query: "Restaurant 7 Portes, Passeig d'Isabel II 14, Barcelona, Spain",
        type: "1836年传奇海鲜饭老店",
        price: "人均€45–60",
        priceCny: 410,
        note: "毕加索与切·格瓦拉曾光临的七门历史名馆，传统铁锅海鲜饭与墨鱼汁饭典范",
        lat: 41.3822,
        lng: 2.1833
      }
    ]
  },
  madrid: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "The Hat Madrid",
        query: "The Hat Madrid, Calle Imperial 9, Madrid, Spain",
        area: "马约尔广场旁",
        priceCny: 330,
        priceHint: "约¥240–460",
        note: "马德里首家精品设计青旅，顶楼日落露台酒吧俯瞰老城红瓦，极具社交魅力",
        lat: 40.4143,
        lng: -3.7073
      },
      {
        tier: "经济/青旅",
        name: "OK Hostel Madrid",
        query: "OK Hostel Madrid, Calle de Juanelo 24, Madrid, Spain",
        area: "拉丁区地铁口",
        priceCny: 290,
        priceHint: "约¥210–420",
        note: "洁净宽敞且性价比出众，出门即拉丁区串吧圣地与拉巴皮耶斯美食街",
        lat: 40.4112,
        lng: -3.7054
      },
      {
        tier: "舒适/连锁",
        name: "Room Mate Óscar",
        query: "Room Mate Óscar, Plaza Pedro Zerolo 12, Madrid, Spain",
        area: "丘埃卡广场",
        priceCny: 1180,
        priceHint: "约¥950–1,450",
        note: "色彩明快的西班牙设计连锁，拥有马德里最知名的 360 度全景天台泳池酒吧",
        lat: 40.4213,
        lng: -3.6991
      },
      {
        tier: "口碑精品",
        name: "Only YOU Boutique Hotel Madrid",
        query: "Only YOU Boutique Hotel Madrid, Calle del Barquillo 21, Madrid, Spain",
        area: "萨莱萨斯艺术街区",
        priceCny: 1750,
        priceHint: "约¥1,400–2,100",
        note: "19世纪老宅改建的复古书店风情精品酒店，早餐与鸡尾酒大堂广受好评",
        lat: 40.4218,
        lng: -3.6956
      },
      {
        tier: "口碑精品",
        name: "Hotel Villa Real",
        query: "Hotel Villa Real, Plaza de las Cortes 10, Madrid, Spain",
        area: "文学区与普拉多旁",
        priceCny: 1950,
        priceHint: "约¥1,550–2,350",
        note: "步行 5 分钟覆盖普拉多与提森美术馆，大堂陈列百余件罗马时期古董马赛克珍品",
        lat: 40.4158,
        lng: -3.6962
      },
      {
        tier: "传奇奢华",
        name: "Mandarin Oriental Ritz, Madrid",
        query: "Mandarin Oriental Ritz Madrid, Plaza de la Lealtad 5, Madrid, Spain",
        area: "普拉多大道金三角",
        priceCny: 6800,
        priceHint: "约¥6,000+",
        note: "1910年阿方索十三世国王钦建的百年皇室宫殿酒店，玻璃穹顶茶室优雅绝伦",
        lat: 40.4157,
        lng: -3.6929
      }
    ],
    spots: [
      {
        name: "Chocolatería San Ginés",
        query: "Chocolatería San Ginés, Pasadizo de San Ginés 5, Madrid, Spain",
        type: "1894年24小时油条老店",
        price: "人均€6–8",
        priceCny: 55,
        note: "百年不打烊的马德里传奇，现炸细脆油条蘸浓稠不腻的热巧克力是深夜与清晨仪式",
        lat: 40.4167,
        lng: -3.7070
      },
      {
        name: "Mercado de San Miguel",
        query: "Mercado de San Miguel, Plaza de San Miguel, Madrid, Spain",
        type: "百年玻璃铁艺美食市集",
        price: "人均€15–25",
        priceCny: 155,
        note: "1916年落成的华丽铸铁大厅，一站尝遍黑标伊比利亚火腿、橄榄串、生蚝与苦艾酒",
        lat: 40.4154,
        lng: -3.7089
      },
      {
        name: "Restaurante Botín (Sobrino de Botín)",
        query: "Sobrino de Botín, Calle de Cuchilleros 17, Madrid, Spain",
        type: "吉尼斯世界最古老餐厅",
        price: "人均€48–62",
        priceCny: 430,
        note: "1725年开业且柴火烤炉熄火未绝，海明威《太阳照常升起》同款卡斯蒂利亚烤乳猪",
        lat: 40.4141,
        lng: -3.7080
      },
      {
        name: "Casa Lucio",
        query: "Casa Lucio, Calle de la Cava Baja 35, Madrid, Spain",
        type: "拉丁区传奇酒馆名店",
        price: "人均€42–55",
        priceCny: 380,
        note: "Cava Baja 美食街扛鼎老店，西班牙国王与名流都来打卡的流心煎蛋炸土豆 (Huevos Rotos)",
        lat: 40.4119,
        lng: -3.7094
      },
      {
        name: "Bar La Campana",
        query: "Bar La Campana, Calle de Botoneras 6, Madrid, Spain",
        type: "马约尔广场国民炸鱿鱼包",
        price: "人均€5–8",
        priceCny: 50,
        note: "马德里最接地气的老牌窗口，4欧元一根塞满金黄酥脆炸鱿鱼圈的热法棍三明治",
        lat: 40.4148,
        lng: -3.7069
      },
      {
        name: "Casa Labra",
        query: "Casa Labra, Calle de Tetuán 12, Madrid, Spain",
        type: "1860年炸鳕鱼历史小酒馆",
        price: "人均€10–16",
        priceCny: 100,
        note: "太阳门旁百年老铺，现炸外酥内嫩盐渍鳕鱼块配冰镇生啤，历史韵味十足",
        lat: 40.4175,
        lng: -3.7044
      }
    ]
  },
  athens: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Athens Backpackers",
        query: "Athens Backpackers, 12 Makri Street, Athens, Greece",
        area: "卫城博物馆旁",
        priceCny: 260,
        priceHint: "约¥180–360",
        note: "步行 3 分钟达卫城南入口，屋顶酒吧夜晚直望亮灯的帕特农神庙巨岩",
        lat: 37.9693,
        lng: 23.7302
      },
      {
        tier: "经济/青旅",
        name: "Bedbox Hostel",
        query: "Bedbox Hostel, 11 Poliklitou Street, Athens, Greece",
        area: "蒙纳斯提拉奇核心",
        priceCny: 290,
        priceHint: "约¥200–400",
        note: "现代极简太空舱床位与独立房兼具，下楼即跳蚤市场与机场地铁直达线",
        lat: 37.9779,
        lng: 23.7267
      },
      {
        tier: "舒适/连锁",
        name: "Electra Metropolis Athens",
        query: "Electra Metropolis Athens, 15 Mitropoleos Street, Athens, Greece",
        area: "宪法广场西侧",
        priceCny: 1650,
        priceHint: "约¥1,350–2,050",
        note: "10层屋顶无边泳池与景观看台正对卫城全景，现代明亮且位置极佳",
        lat: 37.9756,
        lng: 23.7327
      },
      {
        tier: "口碑精品",
        name: "AthensWas Design Hotel",
        query: "AthensWas Design Hotel, 5 Dionysiou Areopagitou Street, Athens, Greece",
        area: "卫城大理石步行大道",
        priceCny: 1850,
        priceHint: "约¥1,450–2,250",
        note: "坐落于雅典最美卫城林荫步行街上，现代主义大理石美学与顶楼米其林视野俱佳",
        lat: 37.9699,
        lng: 23.7308
      },
      {
        tier: "口碑精品",
        name: "The Zillers Boutique Hotel",
        query: "The Zillers Boutique Hotel, 54 Mitropoleos Street, Athens, Greece",
        area: "普拉卡大教堂旁",
        priceCny: 1750,
        priceHint: "约¥1,400–2,150",
        note: "19世纪新古典建筑大师齐勒旧作改建，天台花园一边吃早午餐一边仰望卫城",
        lat: 37.9757,
        lng: 23.7294
      },
      {
        tier: "传奇奢华",
        name: "Hotel Grande Bretagne",
        query: "Hotel Grande Bretagne, 1 Vasileos Georgiou A Street, Syntagma Square, Athens, Greece",
        area: "宪法广场北侧",
        priceCny: 4600,
        priceHint: "约¥4,000+",
        note: "1874年开业的希腊国宾级传奇宫殿，屋顶花园餐厅将卫城、国会与狼山尽收眼底",
        lat: 37.9762,
        lng: 23.7354
      }
    ],
    spots: [
      {
        name: "Kostas Souvlaki (宪法广场老店)",
        query: "Kostas, Pentelis 5, Athens, Greece",
        type: "七十年传奇烤肉卷老铺",
        price: "人均€5–8",
        priceCny: 50,
        note: "宪法广场隐秘小巷里的炭烤猪肉卷鼻祖，秘制番茄红椒酱清爽不腻，下午售罄即打烊",
        lat: 37.9762,
        lng: 23.7316
      },
      {
        name: "Hoocut",
        query: "Hoocut, Plateia Agias Irinis 9, Athens, Greece",
        type: "新派手切烤肉卷名店",
        price: "人均€7–12",
        priceCny: 72,
        note: "由五位希腊名厨共创的现代烤肉吧，现烙温热皮塔饼裹鲜嫩薄切烤羊肉与香草",
        lat: 37.9776,
        lng: 23.7282
      },
      {
        name: "Ta Karamanlidika tou Fani",
        query: "Ta Karamanlidika tou Fani, Sokratous 1, Athens, Greece",
        type: "中央市场旁安纳托利亚熟食酒馆",
        price: "人均€20–28",
        priceCny: 190,
        note: "悬满风干火腿与陈年奶酪的复古大厅，必点铁锅熏肠煎蛋与烤帕斯特拉米牛肉",
        lat: 37.9806,
        lng: 23.7267
      },
      {
        name: "Varvakios Agora (雅典中央市场)",
        query: "Varvakios Central Municipal Market, Athinas Street, Athens, Greece",
        type: "百年海鲜肉类与香料市集",
        price: "人均€10–16",
        priceCny: 100,
        note: "感受雅典最生猛鲜活的市井烟火，市场角落里的老派家庭炖汤馆通宵营业",
        lat: 37.9802,
        lng: 23.7274
      },
      {
        name: "Diporto (地窖无名老酒馆)",
        query: "Diporto, Sokratous 9, Athens, Greece",
        type: "1887年地下酒桶传奇食堂",
        price: "人均€14–20",
        priceCny: 130,
        note: "无招牌的半地下百年酒馆，木桶直打松香白酒配鹰嘴豆炖汤、炸沙丁鱼与希腊沙拉",
        lat: 37.9804,
        lng: 23.7265
      },
      {
        name: "Lukumades",
        query: "Lukumades, Aiolou 21, Athens, Greece",
        type: "人气现炸希腊蜂蜜甜球",
        price: "人均€5–8",
        priceCny: 50,
        note: "金黄滚烫的现炸面球淋百里香蜂蜜肉桂粉或开心果奶油，外脆内松甜而不腻",
        lat: 37.9776,
        lng: 23.7276
      }
    ]
  },
  vienna: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Wombat's City Hostel Vienna Naschmarkt",
        query: "Wombat's City Hostel Vienna Naschmarkt, Rechte Wienzeile 35, Vienna, Austria",
        area: "纳旭市场正对面",
        priceCny: 340,
        priceHint: "约¥240–480",
        note: "维也纳公认口碑最佳的干净宽敞青旅，步行 10 分钟可达金色大厅与博物馆区",
        lat: 48.1976,
        lng: 16.3621
      },
      {
        tier: "舒适/连锁",
        name: "Motel One Wien-Staatsoper",
        query: "Motel One Wien-Staatsoper, Elisabethstraße 5, Vienna, Austria",
        area: "国家歌剧院旁",
        priceCny: 980,
        priceHint: "约¥820–1,200",
        note: "坐落于百年历史老楼内的德系高颜值平价设计酒店，出门即环城大道与地铁枢纽",
        lat: 48.2022,
        lng: 16.3676
      },
      {
        tier: "口碑精品",
        name: "Hotel Altstadt Vienna",
        query: "Hotel Altstadt Vienna, Kirchengasse 41, Vienna, Austria",
        area: "第7区施皮特尔贝格艺术区",
        priceCny: 1680,
        priceHint: "约¥1,350–2,050",
        note: "每间客房由不同建筑与艺术家独立设计，下午免费提供家常维也纳蛋糕与红茶",
        lat: 48.2045,
        lng: 16.3547
      },
      {
        tier: "口碑精品",
        name: "25hours Hotel Vienna at MuseumsQuartier",
        query: "25hours Hotel at MuseumsQuartier, Lerchenfelder Straße 1-3, Vienna, Austria",
        area: "博物馆区旁",
        priceCny: 1380,
        priceHint: "约¥1,100–1,700",
        note: "马戏团奇趣艺术主题精品酒店，顶层 Dachboden 露台酒吧是维也纳潮人日落圣地",
        lat: 48.2063,
        lng: 16.3556
      },
      {
        tier: "传奇奢华",
        name: "Hotel Sacher Wien",
        query: "Hotel Sacher Wien, Philharmonikerstraße 4, Vienna, Austria",
        area: "国家歌剧院正对面",
        priceCny: 6200,
        priceHint: "约¥5,500+",
        note: "1876年创立的原版萨赫巧克力蛋糕诞生地，红色丝绒与帝国古典美学殿堂",
        lat: 48.2038,
        lng: 16.3694
      },
      {
        tier: "传奇奢华",
        name: "Hotel Imperial, Vienna",
        query: "Hotel Imperial, Kärntner Ring 16, Vienna, Austria",
        area: "金色大厅斜对面",
        priceCny: 5400,
        priceHint: "约¥4,800+",
        note: "原符腾堡公爵皇宫改建，距离金色大厅仅几步之遥的百年帝国传奇大酒店",
        lat: 48.2012,
        lng: 16.3730
      }
    ],
    spots: [
      {
        name: "Figlmüller Bäckerstraße",
        query: "Figlmüller Bäckerstraße, Bäckerstraße 6, Vienna, Austria",
        type: "百年比脸大炸猪牛排老店",
        price: "人均€28–38",
        priceCny: 260,
        note: "1905年创立，锤得薄如蝉翼的巨型金黄炸肉排配酸甜土豆沙拉，须提前官网预约",
        lat: 48.2091,
        lng: 16.3756
      },
      {
        name: "Café Central (中央咖啡馆)",
        query: "Café Central, Herrengasse 14, Vienna, Austria",
        type: "非遗百年思想家咖啡馆",
        price: "人均€14–22",
        priceCny: 140,
        note: "1876年哥特拱顶大厅，弗洛伊德、托洛茨基与茨威格曾在此激辩，钢琴声伴苹果卷",
        lat: 48.2104,
        lng: 16.3654
      },
      {
        name: "Café Sperl",
        query: "Café Sperl, Gumpendorfer Straße 11, Vienna, Austria",
        type: "1880年原貌台球老咖啡馆",
        price: "人均€12–18",
        priceCny: 115,
        note: "比中央咖啡馆清静许多，完整保留 19 世纪木饰、台球桌与报纸架的维也纳灵魂客厅",
        lat: 48.1997,
        lng: 16.3612
      },
      {
        name: "Bitzinger Würstelstand",
        query: "Bitzinger Würstelstand Albertina, Albertinaplatz 1, Vienna, Austria",
        type: "歌剧院旁传奇芝士香肠摊",
        price: "人均€7–11",
        priceCny: 70,
        note: "阿尔贝蒂娜博物馆脚下，听完歌剧来一根爆浆 Käsekrainer 芝士香肠配甜芥末绝了",
        lat: 48.2043,
        lng: 16.3688
      },
      {
        name: "Plachutta Wollzeile",
        query: "Plachutta Wollzeile, Wollzeile 38, Vienna, Austria",
        type: "奥地利皇家清炖牛肉殿堂",
        price: "人均€38–52",
        priceCny: 350,
        note: "弗朗茨·约瑟夫皇帝最爱的铜锅清炖牛肉 Tafelspitz，先喝骨汤烤骨髓再吃嫩牛肉",
        lat: 48.2076,
        lng: 16.3788
      },
      {
        name: "Naschmarkt (纳旭市场)",
        query: "Naschmarkt, Wienzeile, Vienna, Austria",
        type: "百年露天美食与古董市集",
        price: "人均€12–20",
        priceCny: 125,
        note: "绵延 1.5 公里的百年风味长廊，奶酪、奥地利起泡酒、中东烤饼与周六跳蚤市场齐聚",
        lat: 48.1987,
        lng: 16.3638
      }
    ]
  },
  prague: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "The RoadHouse Prague",
        query: "The RoadHouse Prague, Náprstkova 275, Prague, Czech Republic",
        area: "老城近查理大桥",
        priceCny: 280,
        priceHint: "约¥200–380",
        note: "常年蝉联全球十佳青旅，如家般温暖的社区厨房与步行 3 分钟至查理大桥的黄金位",
        lat: 50.0846,
        lng: 14.4158
      },
      {
        tier: "经济/青旅",
        name: "Sophie's Hostel",
        query: "Sophie's Hostel, Melounova 2, Prague, Czech Republic",
        area: "新城伊帕夫洛娃旁",
        priceCny: 260,
        priceHint: "约¥180–360",
        note: "设计极简洁净的高颜值精品青旅，私密双人间与独立公寓兼具且性价比极高",
        lat: 50.0757,
        lng: 14.4287
      },
      {
        tier: "舒适/连锁",
        name: "Mosaic House Design Hotel",
        query: "Mosaic House Design Hotel, Odborů 278/4, Prague, Czech Republic",
        area: "新城伏尔塔瓦河畔",
        priceCny: 980,
        priceHint: "约¥800–1,250",
        note: "荣获环保奖项的现代设计精品酒店，私密花园与日式桑拿设施极其舒适",
        lat: 50.0777,
        lng: 14.4178
      },
      {
        tier: "口碑精品",
        name: "Archibald at the Charles Bridge",
        query: "Archibald at the Charles Bridge, Na Kampě 505/15, Prague, Czech Republic",
        area: "小城区康帕岛",
        priceCny: 1180,
        priceHint: "约¥920–1,480",
        note: "紧贴查理大桥西端康帕水岸的 16 世纪古宅，清晨零人潮散步伏尔塔瓦河畔",
        lat: 50.0861,
        lng: 14.4084
      },
      {
        tier: "口碑精品",
        name: "BoHo Prague Hotel",
        query: "BoHo Prague Hotel, Senovážná 1254/4, Prague, Czech Republic",
        area: "老城火药塔旁",
        priceCny: 1650,
        priceHint: "约¥1,350–2,050",
        note: "前身邮局建筑改造的静谧轻奢精品酒店，水疗中心与低调雅致内饰口碑极佳",
        lat: 50.0869,
        lng: 14.4293
      },
      {
        tier: "传奇奢华",
        name: "Augustine, a Luxury Collection Hotel, Prague",
        query: "Augustine a Luxury Collection Hotel Prague, Letenská 12/33, Prague, Czech Republic",
        area: "小城区圣托马斯修道院",
        priceCny: 3800,
        priceHint: "约¥3,400+",
        note: "由七栋 13 世纪奥古斯丁修道院古建改建，地窖酒吧仍供应修道士古法精酿啤酒",
        lat: 50.0890,
        lng: 14.4063
      }
    ],
    spots: [
      {
        name: "Lokál Dlouhááá",
        query: "Lokál Dlouhááá, Dlouhá 33, Prague, Czech Republic",
        type: "本地人最爱铜罐鲜啤食堂",
        price: "人均¥95–130",
        priceCny: 115,
        note: "捷克国民餐饮集团标杆，现打绵密泡沫未杀菌皮尔森铜罐鲜啤配奶油炖牛肉",
        lat: 50.0906,
        lng: 14.4257
      },
      {
        name: "Café Louvre (卢浮咖啡馆)",
        query: "Café Louvre, Národní 22, Prague, Czech Republic",
        type: "1902年百年思想家咖啡馆",
        price: "人均¥85–125",
        priceCny: 105,
        note: "卡夫卡与爱因斯坦常坐的复古高挑大厅，厚浓热巧、苹果派与捷克正餐均亲民美味",
        lat: 50.0818,
        lng: 14.4184
      },
      {
        name: "U Fleků",
        query: "Pivovar a restaurace U Fleků, Křemencova 11, Prague, Czech Republic",
        type: "1499年五百年自酿黑啤馆",
        price: "人均¥110–155",
        priceCny: 130,
        note: "持续自酿黑啤超过五百年的中欧传奇酒馆，手风琴伴奏下大啃焦脆捷克烤猪肘",
        lat: 50.0788,
        lng: 14.4170
      },
      {
        name: "Café Imperial",
        query: "Café Imperial, Na Poříčí 15, Prague, Czech Republic",
        type: "1914年全瓷砖艺术装饰餐厅",
        price: "人均¥140–210",
        priceCny: 175,
        note: "被誉为世界最美咖啡馆之一，整厅铺满新艺术浮雕瓷砖，炖羊腿与捷克传统菜出众",
        lat: 50.0897,
        lng: 14.4328
      },
      {
        name: "Kantýna",
        query: "Kantýna, Politických vězňů 1511/5, Prague, Czech Republic",
        type: "前银行大厅肉铺酒馆",
        price: "人均¥110–160",
        priceCny: 135,
        note: "大理石复古银行空间里的肉食者天堂，现切熟成牛排、鞑靼生牛肉与骨髓烤面包",
        lat: 50.0837,
        lng: 14.4292
      },
      {
        name: "Sisters Bistro",
        query: "Sisters Bistro, Dlouhá 39, Prague, Czech Republic",
        type: "捷克国民开放三明治老铺",
        price: "人均¥45–70",
        priceCny: 55,
        note: "将传统捷克点心 Chlebíčky 做到精致顶流，甜菜根山羊奶酪与烟熏鱼泥口味极佳",
        lat: 50.0908,
        lng: 14.4265
      }
    ]
  },
  munich: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Wombat's City Hostel Munich Hauptbahnhof",
        query: "Wombat's City Hostel Munich, Senefelderstraße 1, Munich, Germany",
        area: "中央火车站南侧",
        priceCny: 340,
        priceHint: "约¥260–460",
        note: "全德口碑标杆青旅，步行 2 分钟即中央车站与去新天鹅堡的铁道月台",
        lat: 48.1388,
        lng: 11.5597
      },
      {
        tier: "舒适/连锁",
        name: "Motel One München-Sendlinger Tor",
        query: "Motel One München-Sendlinger Tor, Herzog-Wilhelm-Straße 28, Munich, Germany",
        area: "森德灵门老城边缘",
        priceCny: 880,
        priceHint: "约¥720–1,080",
        note: "德系极简设计性价比之王，步行 7 分钟达玛丽恩广场，隔音与床品稳定一流",
        lat: 48.1354,
        lng: 11.5665
      },
      {
        tier: "口碑精品",
        name: "Platzl Hotel Munich",
        query: "Platzl Hotel, Sparkassenstraße 10, Munich, Germany",
        area: "皇家啤酒屋正对面",
        priceCny: 1750,
        priceHint: "约¥1,400–2,150",
        note: "巴伐利亚老城绝对核心，出门 2 分钟即 HB 啤酒屋，木质现代巴伐利亚风情温馨",
        lat: 48.1381,
        lng: 11.5791
      },
      {
        tier: "口碑精品",
        name: "Hotel Torbräu",
        query: "Hotel Torbräu, Tal 41, Munich, Germany",
        area: "伊萨尔门旁老城大道",
        priceCny: 1580,
        priceHint: "约¥1,280–1,950",
        note: "1490年创立的慕尼黑最古老家族酒店，楼下拥有深受本地人喜爱的意式老咖啡馆",
        lat: 48.1355,
        lng: 11.5809
      },
      {
        tier: "口碑精品",
        name: "Cortiina Hotel",
        query: "Cortiina Hotel, Ledererstraße 8, Munich, Germany",
        area: "老城核心静街",
        priceCny: 2250,
        priceHint: "约¥1,850–2,700",
        note: "低调奢华的德系风水极简设计酒店，天然橡木与石材质感极佳，葡萄酒吧氛围迷人",
        lat: 48.1369,
        lng: 11.5784
      },
      {
        tier: "传奇奢华",
        name: "Hotel Bayerischer Hof",
        query: "Hotel Bayerischer Hof, Promenadeplatz 2-6, Munich, Germany",
        area: "老城散步广场",
        priceCny: 4900,
        priceHint: "约¥4,400+",
        note: "1841年建成的慕尼黑安全会议主办地，蓝水疗屋顶泳池与爵士夜总会传奇百年",
        lat: 48.1402,
        lng: 11.5731
      }
    ],
    spots: [
      {
        name: "Augustiner-Keller",
        query: "Augustiner-Keller, Arnulfstraße 52, Munich, Germany",
        type: "百年栗树荫啤酒花园",
        price: "人均€22–32",
        priceCny: 210,
        note: "慕尼黑本地人最推崇的木桶现打鲜啤大院，可坐 5000 人的栗树花园配脆皮烤猪肘",
        lat: 48.1433,
        lng: 11.5513
      },
      {
        name: "Hofbräuhaus München (皇家啤酒屋)",
        query: "Hofbräuhaus München, Platzl 9, Munich, Germany",
        type: "1589年皇家历史啤酒大厅",
        price: "人均€24–34",
        priceCny: 225,
        note: "巴伐利亚宫廷酿酒传奇，铜管乐队现场演奏配 1 升装大杯拉格与巨型烤猪肘",
        lat: 48.1376,
        lng: 11.5798
      },
      {
        name: "Viktualienmarkt (谷物市场)",
        query: "Viktualienmarkt, Munich, Germany",
        type: "老城露天百年美食市集",
        price: "人均€10–18",
        priceCny: 110,
        note: "玛丽恩广场南侧两百年市集，正午在中央啤酒花园栗子树下吃热烤肉饼包与烤香肠",
        lat: 48.1351,
        lng: 11.5763
      },
      {
        name: "Schneider Bräuhaus",
        query: "Schneider Bräuhaus im Tal, Tal 7, Munich, Germany",
        type: "小麦白啤与白香肠名馆",
        price: "人均€22–32",
        priceCny: 210,
        note: "慕尼黑最正宗的小麦白啤酿酒屋，上午 11 点前配甜芥末与碱水结吃白香肠绝配",
        lat: 48.1361,
        lng: 11.5784
      },
      {
        name: "Ratskeller München",
        query: "Ratskeller München, Marienplatz 8, Munich, Germany",
        type: "新市政厅哥特地下酒窖",
        price: "人均€28–40",
        priceCny: 265,
        note: "藏于玛丽恩广场新市政厅地下的百年彩绘拱顶餐厅，地道巴伐利亚炖牛肉与鸭腿",
        lat: 48.1375,
        lng: 11.5758
      },
      {
        name: "Café Frischhut (Schmalznudel)",
        query: "Cafe Frischhut Schmalznudel, Prälat-Zistl-Straße 8, Munich, Germany",
        type: "谷物市场旁传奇手工油炸甜饼",
        price: "人均€6–10",
        priceCny: 62,
        note: "1973年开业的人气老铺，滚烫松软撒糖霜的巴伐利亚手工油炸甜饼配咖啡极香",
        lat: 48.1342,
        lng: 11.5747
      }
    ]
  },
  amsterdam: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "ClinkNOORD Hostel",
        query: "ClinkNOORD Hostel, Badhuiskade 3, Amsterdam, Netherlands",
        area: "艾河北岸免费渡轮旁",
        priceCny: 420,
        priceHint: "约¥320–560",
        note: "坐落于 1920 年代壳牌老实验室，乘 24 小时免费渡轮 5 分钟直达中央车站",
        lat: 52.3845,
        lng: 4.9027
      },
      {
        tier: "经济/青旅",
        name: "The Flying Pig Uptown",
        query: "The Flying Pig Uptown Hostel, Vossiusstraat 46, Amsterdam, Netherlands",
        area: "冯德尔公园与博物馆区",
        priceCny: 460,
        priceHint: "约¥350–620",
        note: "步行 5 分钟即达梵高博物馆与国立博物馆，年轻背包客社交传奇老牌青旅",
        lat: 52.3607,
        lng: 4.8788
      },
      {
        tier: "舒适/连锁",
        name: "citizenM Amstel Amsterdam",
        query: "citizenM Amstel Amsterdam, Sarphatistraat 47, Amsterdam, Netherlands",
        area: "阿姆斯特尔运河畔",
        priceCny: 1480,
        priceHint: "约¥1,200–1,800",
        note: "由荷兰本土潮牌打造的智能极简运河酒店，大堂书架休息区现代明亮",
        lat: 52.3612,
        lng: 4.9056
      },
      {
        tier: "口碑精品",
        name: "Pulitzer Amsterdam",
        query: "Pulitzer Amsterdam, Prinsengracht 323, Amsterdam, Netherlands",
        area: "王子运河与九条小街",
        priceCny: 3100,
        priceHint: "约¥2,500–3,800",
        note: "将 25 座 17 世纪黄金时代运河联排屋打通而成，拥有静谧内庭花园与复古酒吧",
        lat: 52.3729,
        lng: 4.8832
      },
      {
        tier: "口碑精品",
        name: "The Hoxton, Amsterdam",
        query: "The Hoxton Amsterdam, Herengracht 255, Amsterdam, Netherlands",
        area: "绅士运河九条小街核心",
        priceCny: 2350,
        priceHint: "约¥1,900–2,850",
        note: "由五座历史运河老宅改造而成，一楼 Lotti's 餐吧与复古工业风客房极具格调",
        lat: 52.3725,
        lng: 4.8866
      },
      {
        tier: "传奇奢华",
        name: "Waldorf Astoria Amsterdam",
        query: "Waldorf Astoria Amsterdam, Herengracht 542-556, Amsterdam, Netherlands",
        area: "绅士运河黄金弯",
        priceCny: 7200,
        priceHint: "约¥6,500+",
        note: "六栋 17 世纪运河贵族豪宅合一，坐拥阿姆斯特丹最大私密宫廷花园与米其林餐厅",
        lat: 52.3647,
        lng: 4.8965
      }
    ],
    spots: [
      {
        name: "Albert Cuyp Market (艾伯特市场)",
        query: "Albert Cuyp Market, Albert Cuypstraat, Amsterdam, Netherlands",
        type: "百年露天街头美食市集",
        price: "人均€10–16",
        priceCny: 100,
        note: "德佩普区百年长街市集，现场烙制 Rudi's 焦糖华夫饼与现炸鳕鱼块必打卡",
        lat: 52.3559,
        lng: 4.8950
      },
      {
        name: "Foodhallen Amsterdam",
        query: "Foodhallen, Bellamyplein 51, Amsterdam, Netherlands",
        type: "历史电车库室内美食厅",
        price: "人均€15–24",
        priceCny: 150,
        note: "1902年老电车检修厂改建，聚集二十余家荷兰肉丸、点心、越南粉与精酿吧",
        lat: 52.3670,
        lng: 4.8680
      },
      {
        name: "Café Winkel 43",
        query: "Café Winkel 43, Noordermarkt 43, Amsterdam, Netherlands",
        type: "约旦区全城第一苹果派",
        price: "人均€9–14",
        priceCny: 90,
        note: "北市场广场传奇咖啡馆，厚脆塔皮满满肉桂苹果丁配手打鲜奶油，值得专程排队",
        lat: 52.3796,
        lng: 4.8860
      },
      {
        name: "Frens Haringhandel",
        query: "Frens Haringhandel, Koningsplein, Amsterdam, Netherlands",
        type: "运河畔口碑生鲱鱼摊",
        price: "人均€5–8",
        priceCny: 50,
        note: "鲜花市场旁高分经典鱼摊，冰鲜肥美荷兰生鲱鱼夹生洋葱碎与酸黄瓜毫无腥味",
        lat: 52.3672,
        lng: 4.8891
      },
      {
        name: "Café de Klos",
        query: "Café de Klos, Kerkstraat 41, Amsterdam, Netherlands",
        type: "老牌炭烤猪肋排棕咖啡馆",
        price: "人均€28–38",
        priceCny: 260,
        note: "阿姆斯特丹人气极高的传统荷式酒馆，焦香脱骨炭烤猪排配烤土豆与生啤超爽",
        lat: 52.3638,
        lng: 4.8842
      },
      {
        name: "Tempo Doeloe",
        query: "Restaurant Tempo Doeloe, Utrechtsestraat 75, Amsterdam, Netherlands",
        type: "经典印尼米饭大餐名馆",
        price: "人均€38–52",
        priceCny: 350,
        note: "深度体验荷兰历史印记的米其林推荐印尼菜，满桌十余道香料小碟 Rijsttafel 惊艳",
        lat: 52.3633,
        lng: 4.8981
      }
    ]
  },
  lisbon: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Home Lisbon Hostel",
        query: "Home Lisbon Hostel, Rua de São Nicolau 13, Lisbon, Portugal",
        area: "拜萨核心平地街区",
        priceCny: 310,
        priceHint: "约¥220–420",
        note: "常年入选全球最佳青旅，甚至由老板母亲亲自下厨提供“妈妈家常葡式晚餐”",
        lat: 38.7105,
        lng: -9.1369
      },
      {
        tier: "经济/青旅",
        name: "Yes! Lisbon Hostel",
        query: "Yes Lisbon Hostel, Rua de São Julião 148, Lisbon, Portugal",
        area: "拜萨商业广场旁",
        priceCny: 290,
        priceHint: "约¥210–390",
        note: "距离商业广场步行 2 分钟，洁净明快、每日组织免费徒步导览与热闹社交晚宴",
        lat: 38.7091,
        lng: -9.1376
      },
      {
        tier: "舒适/连锁",
        name: "Browns Central Hotel",
        query: "Browns Central Hotel, Rua da Assunção 75, Lisbon, Portugal",
        area: "拜萨奥古斯塔街旁",
        priceCny: 1080,
        priceHint: "约¥850–1,350",
        note: "18世纪历史老建筑配复古摩登室内设计，出门平地直通地铁与圣胡斯塔升降机",
        lat: 38.7114,
        lng: -9.1374
      },
      {
        tier: "口碑精品",
        name: "AlmaLusa Baixa Chiado",
        query: "AlmaLusa Baixa Chiado, Praça do Município 21, Lisbon, Portugal",
        area: "市政广场静谧核心",
        priceCny: 1650,
        priceHint: "约¥1,300–2,050",
        note: "仅 28 间房的温润葡式精品酒店，地处拜萨平地绝佳位且步行可达河岸与火车站",
        lat: 38.7082,
        lng: -9.1394
      },
      {
        tier: "口碑精品",
        name: "Memmo Alfama Hotel",
        query: "Memmo Alfama Hotel, Travessa das Merceeiras 27, Lisbon, Portugal",
        area: "阿尔法玛老城观景坡",
        priceCny: 1850,
        priceHint: "约¥1,450–2,250",
        note: "阿尔法玛首家现代精品酒店，标志性红色无边露台泳池直眺红瓦老城与特茹河",
        lat: 38.7112,
        lng: -9.1304
      },
      {
        tier: "传奇奢华",
        name: "Four Seasons Hotel Ritz Lisbon",
        query: "Four Seasons Hotel Ritz Lisbon, Rua Rodrigo da Fonseca 88, Lisbon, Portugal",
        area: "爱德华七世公园旁",
        priceCny: 5400,
        priceHint: "约¥4,800+",
        note: "1959年落成的里斯本现代经典宫殿，拥有罕见的顶层全景空中跑道与艺术珍藏",
        lat: 38.7254,
        lng: -9.1526
      }
    ],
    spots: [
      {
        name: "Pastéis de Belém (贝伦蛋挞创始店)",
        query: "Pastéis de Belém, Rua de Belém 84-92, Lisbon, Portugal",
        type: "1837年百年秘方蛋挞鼻祖",
        price: "人均€4–8",
        priceCny: 45,
        note: "热罗尼莫斯修道院古方传承近两百年，建议径直进蓝白瓷砖大堂坐吃免排外带队",
        lat: 38.6975,
        lng: -9.2032
      },
      {
        name: "Time Out Market Lisboa",
        query: "Time Out Market Lisboa, Avenida 24 de Julho 49, Lisbon, Portugal",
        type: "百年菜场名厨美食大厅",
        price: "人均€18–28",
        priceCny: 180,
        note: "卡伊斯杜索德雷站旁，汇聚三十余家葡萄牙名厨档口，一站尝遍烤章鱼与猪扒包",
        lat: 38.7071,
        lng: -9.1460
      },
      {
        name: "Cervejaria Ramiro",
        query: "Cervejaria Ramiro, Avenida Almirante Reis 1, Lisbon, Portugal",
        type: "传奇大西洋海鲜朝圣地",
        price: "人均€38–55",
        priceCny: 360,
        note: "1956年开业的海鲜狂欢殿堂，蒜蓉黄油老虎虾、鹅颈藤壶与餐后甜点牛排包必点",
        lat: 38.7204,
        lng: -9.1355
      },
      {
        name: "Manteigaria (希亚多总店)",
        query: "Manteigaria, Rua do Loreto 2, Lisbon, Portugal",
        type: "现烤明厨焦糖蛋挞名铺",
        price: "人均€3–6",
        priceCny: 35,
        note: "里斯本老城人气与贝伦并肩的蛋挞圣地，每当黄铜摇铃响起即有滚烫酥脆蛋挞出炉",
        lat: 38.7107,
        lng: -9.1433
      },
      {
        name: "A Cevicheria",
        query: "A Cevicheria, Rua Dom Pedro V 129, Lisbon, Portugal",
        type: "巨型章鱼雕塑酸橘汁腌鱼吧",
        price: "人均€32–45",
        priceCny: 300,
        note: "普林西比雷亚尔潮区名馆，融合葡国大西洋鲜鱼与秘鲁风味，门口先喝杯皮斯科酸",
        lat: 38.7166,
        lng: -9.1494
      },
      {
        name: "O Trevo",
        query: "O Trevo, Praça Luís de Camões 48, Lisbon, Portugal",
        type: "国民平价炭烤猪扒包老店",
        price: "人均€6–10",
        priceCny: 60,
        note: "安东尼·波登力荐的卡蒙斯广场老派柜台，3欧元一口爆汁蒜香红椒葡式猪扒包 Bifana",
        lat: 38.7106,
        lng: -9.1435
      }
    ]
  },
  budapest: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Maverick City Lodge",
        query: "Maverick City Lodge, Kazinczy utca 24-26, Budapest, Hungary",
        area: "第7区犹太区核心",
        priceCny: 240,
        priceHint: "约¥160–340",
        note: "高颜值中欧平价精品青旅，步行 2 分钟即 Szimpla 废墟酒吧，厨房与独立房俱佳",
        lat: 47.4979,
        lng: 19.0628
      },
      {
        tier: "经济/青旅",
        name: "Wombat's City Hostel Budapest",
        query: "Wombat's City Hostel Budapest, Király utca 20, Budapest, Hungary",
        area: "基拉伊街与戴阿克广场",
        priceCny: 260,
        priceHint: "约¥180–360",
        note: "三线地铁总枢纽旁的大型洁净青旅，空间开阔明亮、安保严密且极其便利",
        lat: 47.4998,
        lng: 19.0574
      },
      {
        tier: "舒适/连锁",
        name: "Callas House",
        query: "Callas House, Andrássy út 20, Budapest, Hungary",
        area: "安德拉什大街歌剧院旁",
        priceCny: 1120,
        priceHint: "约¥880–1,400",
        note: "紧邻国家歌剧院的百年装饰艺术精品馆，入住即可在楼下古典镜厅享用丰盛早餐",
        lat: 47.5023,
        lng: 19.0578
      },
      {
        tier: "口碑精品",
        name: "Aria Hotel Budapest",
        query: "Aria Hotel Budapest, Hercegprímás utca 5, Budapest, Hungary",
        area: "圣伊什特万圣殿旁",
        priceCny: 2150,
        priceHint: "约¥1,700–2,650",
        note: "以古典/爵士/歌剧/当代四大音乐翼打造的奢华精品酒店，顶楼酒吧直望圣殿穹顶",
        lat: 47.5008,
        lng: 19.0528
      },
      {
        tier: "口碑精品",
        name: "Hotel Clark Budapest",
        query: "Hotel Clark Budapest, Clark Ádám tér 1, Budapest, Hungary",
        area: "布达链子桥西端",
        priceCny: 1680,
        priceHint: "约¥1,350–2,100",
        note: "仅限成人入住的河岸摩登精品馆，推窗直望链子桥、多瑙河与佩斯国会大厦",
        lat: 47.4980,
        lng: 19.0402
      },
      {
        tier: "传奇奢华",
        name: "Four Seasons Hotel Gresham Palace Budapest",
        query: "Four Seasons Hotel Gresham Palace, Széchenyi István tér 5-6, Budapest, Hungary",
        area: "链子桥东端广场",
        priceCny: 4900,
        priceHint: "约¥4,400+",
        note: "1906年新艺术运动建筑巅峰杰作，孔雀锻铁大门与玻璃穹顶直面布达城堡夜景",
        lat: 47.4997,
        lng: 19.0478
      }
    ],
    spots: [
      {
        name: "Great Market Hall (布达佩斯中央大市场)",
        query: "Central Market Hall, Vámház körút 1-3, Budapest, Hungary",
        type: "百年新哥特铁艺大市场",
        price: "人均¥45–75",
        priceCny: 60,
        note: "1897年落成的彩瓦地标市场，一楼采买甜红椒粉与鹅肝酱，二楼吃现炸蒜香 Lángos",
        lat: 47.4871,
        lng: 19.0585
      },
      {
        name: "Menza",
        query: "Menza Étterem és Kávézó, Liszt Ferenc tér 2, Budapest, Hungary",
        type: "李斯特广场复古口碑名馆",
        price: "人均¥140–200",
        priceCny: 170,
        note: "1960年代中欧复古风情餐厅，油封鸭腿、香煎鹅肝与红椒牛肉汤出品极其稳定",
        lat: 47.5050,
        lng: 19.0637
      },
      {
        name: "Gettó Gulyás",
        query: "Gettó Gulyás, Wesselényi utca 18, Budapest, Hungary",
        type: "犹太区地道匈牙利炖肉馆",
        price: "人均¥110–160",
        priceCny: 135,
        note: "本地人交口称赞的现代匈牙利炖菜专门店，红椒炖鸡面疙瘩与传统牛肉汤浓香地道",
        lat: 47.4979,
        lng: 19.0616
      },
      {
        name: "Szimpla Kert",
        query: "Szimpla Kert, Kazinczy utca 14, Budapest, Hungary",
        type: "世界第一座废墟酒吧",
        price: "人均¥45–80",
        priceCny: 60,
        note: "废弃老宅改建的奇幻艺术夜游地标，周日上午摇身一变为热气腾腾的本地农夫早市",
        lat: 47.4969,
        lng: 19.0633
      },
      {
        name: "New York Café Budapest (纽约咖啡馆)",
        query: "New York Café, Erzsébet körút 9-11, Budapest, Hungary",
        type: "1894年金碧辉煌宫殿咖啡馆",
        price: "人均¥130–200",
        priceCny: 165,
        note: "号称世界最美咖啡馆，在意大利文艺复兴大理石柱与现场提琴乐声中品尝匈牙利蛋糕",
        lat: 47.4987,
        lng: 19.0705
      },
      {
        name: "Mazel Tov",
        query: "Mazel Tov, Akácfa utca 47, Budapest, Hungary",
        type: "藤蔓玻璃中庭地中海酒馆",
        price: "人均¥130–190",
        priceCny: 160,
        note: "犹太区超高颜值废墟改造庭院餐厅，在满墙绿植串灯下吃中东烤肉拼盘与鹰嘴豆泥",
        lat: 47.5005,
        lng: 19.0652
      }
    ]
  },
  belgrade: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "San Art Floating Hostel",
        query: "San Art Floating Hostel, Ušće bb, Belgrade, Serbia",
        area: "多瑙河畔乌什切船屋区",
        priceCny: 210,
        priceHint: "约¥150–290",
        note: "停泊在多瑙河与萨瓦河交汇处的独特水上船屋青旅，露台正对卡莱梅格丹城堡日落",
        lat: 44.8226,
        lng: 20.4368
      },
      {
        tier: "经济/青旅",
        name: "Good People Design Hostel",
        query: "Good People Design Hostel, Cara Dušana 42, Belgrade, Serbia",
        area: "多尔乔尔老街区",
        priceCny: 220,
        priceHint: "约¥160–310",
        note: "由贝尔格莱德本地建筑师打造的温馨设计青旅，高挑天花板与社交氛围备受好评",
        lat: 44.8225,
        lng: 20.4596
      },
      {
        tier: "舒适/连锁",
        name: "Mama Shelter Belgrade",
        query: "Mama Shelter Belgrade, Kneza Mihaila 54A, Belgrade, Serbia",
        area: "米哈伊洛大公步行街",
        priceCny: 980,
        priceHint: "约¥780–1,220",
        note: "坐落于核心步行街顶层，潮流趣味设计配超大俯瞰卡莱梅格丹的全景天台餐厅",
        lat: 44.8185,
        lng: 20.4547
      },
      {
        tier: "口碑精品",
        name: "Hotel Moskva",
        query: "Hotel Moskva, Terazije 20, Belgrade, Serbia",
        area: "泰拉齐耶广场核心",
        priceCny: 1180,
        priceHint: "约¥920–1,480",
        note: "1908年落成的贝尔格莱德新艺术地标，爱因斯坦与希区柯克曾下榻，楼下莫斯科蛋糕传奇",
        lat: 44.8132,
        lng: 20.4606
      },
      {
        tier: "口碑精品",
        name: "Saint Ten Hotel",
        query: "Saint Ten Hotel, Svetog Save 10, Belgrade, Serbia",
        area: "圣萨瓦大教堂旁弗拉查尔区",
        priceCny: 1450,
        priceHint: "约¥1,150–1,800",
        note: "1929年文化保护老宅改造的雅致精品酒店，步行 3 分钟即达宏伟的圣萨瓦大教堂",
        lat: 44.8007,
        lng: 20.4673
      },
      {
        tier: "传奇奢华",
        name: "Square Nine Hotel Belgrade",
        query: "Square Nine Hotel, Studentski trg 9, Belgrade, Serbia",
        area: "学生广场老城核心",
        priceCny: 2650,
        priceHint: "约¥2,300+",
        note: "巴尔干半岛公认设计水准最高的顶级奢华酒店，由巴西建筑大师操刀并配日式顶楼餐厅",
        lat: 44.8195,
        lng: 20.4573
      }
    ],
    spots: [
      {
        name: "Kafana ? (问号酒馆)",
        query: "Kafana Question Mark, Kralja Petra 6, Belgrade, Serbia",
        type: "1823年最古老传统酒馆",
        price: "人均¥95–135",
        priceCny: 115,
        note: "大教堂对面两百年巴尔干老宅，矮木凳上吃传统塞式炖肉、烤肉肠配铜壶土耳其咖啡",
        lat: 44.8181,
        lng: 20.4526
      },
      {
        name: "Tri Šešira (三顶帽子)",
        query: "Tri Šešira, Skadarska 29, Belgrade, Serbia",
        type: "斯卡达利亚波西米亚街老店",
        price: "人均¥120–175",
        priceCny: 145,
        note: "1864年创立于鹅卵石波西米亚街，伴着手风琴与小提琴民谣乐队大啖塞式烤肉大拼盘",
        lat: 44.8179,
        lng: 20.4644
      },
      {
        name: "Ćevabdžinica Walter",
        query: "Walter BBQ, Strahinjića Bana 57, Belgrade, Serbia",
        type: "口碑炭烤肉肠名店",
        price: "人均¥45–75",
        priceCny: 60,
        note: "萨拉热窝流派炭烤 Ćevapi 标杆，焦香牛肉肠夹进烤热松软圆饼配卡伊马克奶酪酱",
        lat: 44.8221,
        lng: 20.4581
      },
      {
        name: "Pekara Trpković",
        query: "Pekara Trpković, Nemanjina 32, Belgrade, Serbia",
        type: "百年人气千层酥饼铺",
        price: "人均¥15–25",
        priceCny: 20,
        note: "全城清晨排长队的巴尔干 Burek 老字号，滚烫酥脆牛肉/芝士馅饼配冰凉无糖酸奶",
        lat: 44.8047,
        lng: 20.4618
      },
      {
        name: "Lorenzo & Kakalamba",
        query: "Lorenzo and Kakalamba, Cvijićeva 110, Belgrade, Serbia",
        type: "超现实艺术奇幻餐馆",
        price: "人均¥130–190",
        priceCny: 160,
        note: "塞南皮罗特乡土菜与佛罗伦萨风味碰撞，满屋飞天绵羊与奇幻装置堪称打卡圣地",
        lat: 44.8126,
        lng: 20.4832
      },
      {
        name: "Kalenić Pijaca (卡莱尼奇市场)",
        query: "Kalenić Market, Maksima Gorkog, Belgrade, Serbia",
        type: "贝尔格莱德百年露天早市",
        price: "人均¥25–50",
        priceCny: 35,
        note: "弗拉查尔区最生动的本地烟火场，现尝自制奶酪 Kajmak、甜红椒酱与当季车厘子",
        lat: 44.8002,
        lng: 20.4765
      }
    ]
  },
  zurich: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Zurich Youth Hostel",
        query: "Zurich Youth Hostel, Mutschellenstrasse 114, Zurich, Switzerland",
        area: "苏黎世湖西岸沃利斯霍芬",
        priceCny: 480,
        priceHint: "约¥380–620",
        note: "瑞士国家高标准极净青旅，设施现代明亮、含丰盛欧陆自助早餐且乘电车直达老城",
        lat: 47.3446,
        lng: 8.5320
      },
      {
        tier: "舒适/连锁",
        name: "Motel One Zürich",
        query: "Motel One Zürich, Stockerstrasse 61, Zurich, Switzerland",
        area: "老城西缘近湖畔",
        priceCny: 1280,
        priceHint: "约¥1,050–1,550",
        note: "在全欧物价最高的苏黎世堪称良心性价比，步行 8 分钟即达班霍夫大街与苏黎世湖",
        lat: 47.3698,
        lng: 8.5346
      },
      {
        tier: "口碑精品",
        name: "25hours Hotel Langstrasse",
        query: "25hours Hotel Langstrasse, Langstrasse 150, Zurich, Switzerland",
        area: "苏黎世西区近中央车站",
        priceCny: 1850,
        priceHint: "约¥1,500–2,250",
        note: "潮流艺术设计酒店，免费借用自行车与 MINI 车型，一楼 NENI 中东餐厅人气极高",
        lat: 47.3795,
        lng: 8.5262
      },
      {
        tier: "口碑精品",
        name: "Marktgasse Hotel",
        query: "Marktgasse Hotel, Marktgasse 9, Zurich, Switzerland",
        area: "老城尼德多夫步行区",
        priceCny: 2250,
        priceHint: "约¥1,850–2,700",
        note: "始于 14 世纪的苏黎世老城历史旅馆，极简北欧瑞士美学翻新，下楼即大教堂与河岸",
        lat: 47.3720,
        lng: 8.5435
      },
      {
        tier: "传奇奢华",
        name: "Baur au Lac",
        query: "Baur au Lac, Talstrasse 1, Zurich, Switzerland",
        area: "苏黎世湖畔私家公园",
        priceCny: 7600,
        priceHint: "约¥6,800+",
        note: "1844年家族传承至今的瑞士顶级名流宫殿，坐拥私密湖岸园林与两星米其林",
        lat: 47.3672,
        lng: 8.5387
      },
      {
        tier: "传奇奢华",
        name: "The Dolder Grand",
        query: "The Dolder Grand, Kurhausstrasse 65, Zurich, Switzerland",
        area: "阿德利斯贝格半山",
        priceCny: 7200,
        priceHint: "约¥6,500+",
        note: "诺曼·福斯特扩建的童话城堡奢华度假宫，馆藏百余件达利、沃霍尔真迹并俯瞰湖山",
        lat: 47.3863,
        lng: 8.5731
      }
    ],
    spots: [
      {
        name: "Zeughauskeller (1487年军械库餐厅)",
        query: "Zeughauskeller, Bahnhofstrasse 28A, Zurich, Switzerland",
        type: "中世纪兵器库改建名馆",
        price: "人均CHF 38–50",
        priceCny: 360,
        note: "挂满中世纪剑戟铠甲的五百年大厅，必点苏黎世奶油小牛肉配土豆丝饼与市长香肠",
        lat: 47.3708,
        lng: 8.5389
      },
      {
        name: "Confiserie Sprüngli (阅兵广场总店)",
        query: "Confiserie Sprüngli Paradeplatz, Bahnhofstrasse 21, Zurich, Switzerland",
        type: "1836年传奇甜品与马卡龙店",
        price: "人均CHF 15–25",
        priceCny: 165,
        note: "苏黎世甜品界天花板，入口即化的 Luxemburgerli 迷你奶油马卡龙与手工松露巧克力",
        lat: 47.3700,
        lng: 8.5388
      },
      {
        name: "ETH Polyterrasse Mensa (联邦理工露台食堂)",
        query: "ETH Zürich Polyterrasse Mensa, Rämistrasse 101, Zurich, Switzerland",
        type: "爱因斯坦母校平价学霸食堂",
        price: "人均CHF 12–16",
        priceCny: 115,
        note: "向公众开放的苏黎世省钱神地，在无敌全景大露台俯瞰利马特河与全城红瓦尖塔",
        lat: 47.3764,
        lng: 8.5476
      },
      {
        name: "Haus Hiltl",
        query: "Haus Hiltl, Sihlstrasse 28, Zurich, Switzerland",
        type: "吉尼斯世界最古老素食餐厅",
        price: "人均CHF 28–40",
        priceCny: 280,
        note: "1898年创立的百年传奇素食自助，逾百种热菜咖喱沙拉按克计价，连肉食者都惊艳",
        lat: 47.3733,
        lng: 8.5366
      },
      {
        name: "Sternen Grill",
        query: "Sternen Grill, Theaterstrasse 22, Zurich, Switzerland",
        type: "贝尔维尤广场传奇烤香肠亭",
        price: "人均CHF 10–15",
        priceCny: 105,
        note: "1963年营业至今的苏黎世国民快餐，一根焦香圣加仑白烤肠配脆皮圆包和微辣芥末",
        lat: 47.3670,
        lng: 8.5453
      },
      {
        name: "Swiss Chuchi Restaurant",
        query: "Swiss Chuchi Restaurant, Rosengasse 10, Zurich, Switzerland",
        type: "老城经典瑞士奶酪火锅馆",
        price: "人均CHF 38–52",
        priceCny: 370,
        note: "坐落于尼德多夫老街的传统木屋风情馆，正宗格吕耶尔白葡萄酒奶酪火锅与拉可雷特",
        lat: 47.3728,
        lng: 8.5432
      }
    ]
  },
  edinburgh: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Castle Rock Hostel",
        query: "Castle Rock Hostel, 15 Johnston Terrace, Edinburgh, UK",
        area: "爱丁堡城堡正下方",
        priceCny: 310,
        priceHint: "约¥220–440",
        note: "1846年历史老宅改建，公区满布古典壁炉画作，抬头即见耸立悬崖上的爱丁堡城堡",
        lat: 55.9480,
        lng: -3.1965
      },
      {
        tier: "经济/青旅",
        name: "CoDE Pod Hostels – The CoURT",
        query: "CoDE Pod Hostels The Court, 1A Parliament Square, Edinburgh, UK",
        area: "皇家一英里老城核心",
        priceCny: 380,
        priceHint: "约¥280–520",
        note: "前维多利亚时期法庭与囚室改造的太空舱精品青旅，私密隔音且出门即圣吉尔斯教堂",
        lat: 55.9493,
        lng: -3.1904
      },
      {
        tier: "舒适/连锁",
        name: "Motel One Edinburgh-Royal",
        query: "Motel One Edinburgh-Royal, 18-21 Market Street, Edinburgh, UK",
        area: "威弗利火车站南侧",
        priceCny: 1150,
        priceHint: "约¥920–1,450",
        note: "下火车拖行李 3 分钟直达，苏格兰格纹现代大堂与极其稳定的性价比备受推崇",
        lat: 55.9511,
        lng: -3.1912
      },
      {
        tier: "口碑精品",
        name: "The Witchery by the Castle Suites",
        query: "The Witchery by the Castle, 352 Castlehill, Edinburgh, UK",
        area: "城堡山皇家一英里顶端",
        priceCny: 3900,
        priceHint: "约¥3,300–4,600",
        note: "仅 9 间哥特暗黑华丽套房，橡木镶板、红丝绒四柱床与历史戏剧感拉满",
        lat: 55.9488,
        lng: -3.1955
      },
      {
        tier: "口碑精品",
        name: "Kimpton Charlotte Square Hotel",
        query: "Kimpton Charlotte Square Hotel, 38 Charlotte Square, Edinburgh, UK",
        area: "新城夏洛特广场",
        priceCny: 2150,
        priceHint: "约¥1,750–2,650",
        note: "七栋 18 世纪乔治亚联排豪宅联通，玻璃中庭花园优雅且含室内恒温泳池水疗",
        lat: 55.9522,
        lng: -3.2089
      },
      {
        tier: "传奇奢华",
        name: "The Balmoral Hotel",
        query: "The Balmoral Hotel, 1 Princes Street, Edinburgh, UK",
        area: "王子街钟楼地标",
        priceCny: 4900,
        priceHint: "约¥4,400+",
        note: "1902年建成的百年铁路大酒店，钟楼故意调快 3 分钟防误车，J.K. 罗琳在此写完哈利波特结局",
        lat: 55.9529,
        lng: -3.1895
      }
    ],
    spots: [
      {
        name: "Oink Victoria Street",
        query: "Oink, 34 Victoria Street, Edinburgh, UK",
        type: "彩色弧巷排队烤乳猪包",
        price: "人均£8–12",
        priceCny: 95,
        note: "对角巷灵感来源维多利亚街上的人气小店，整只苏格兰慢烤乳猪手撕夹脆皮与苹果酱",
        lat: 55.9483,
        lng: -3.1942
      },
      {
        name: "Makars Gourmet Mash Bar",
        query: "Makars Gourmet Mash Bar, 9 North Bank Street, Edinburgh, UK",
        type: "创意哈吉斯与高地炖肉馆",
        price: "人均£22–32",
        priceCny: 250,
        note: "老城极高口碑苏格兰菜，威士忌慢炖羊肩、传统哈吉斯配烟熏培根土豆泥香迷糊了",
        lat: 55.9502,
        lng: -3.1945
      },
      {
        name: "The Witchery by the Castle",
        query: "The Witchery by the Castle Restaurant, 352 Castlehill, Edinburgh, UK",
        type: "16世纪哥特暗黑烛光名馆",
        price: "人均£65–85",
        priceCny: 690,
        note: "城堡门口 1595 年古建内烛光摇曳，苏格兰安格斯牛肉塔塔与龙虾大餐氛围封神",
        lat: 55.9488,
        lng: -3.1956
      },
      {
        name: "Deacon Brodie's Tavern",
        query: "Deacon Brodie's Tavern, 435 Lawnmarket, Edinburgh, UK",
        type: "皇家一英里传奇历史酒馆",
        price: "人均£18–26",
        priceCny: 205,
        note: "《化身博士》原型命名的 1806 年传统 Pub，品尝熏鱼浓汤 Cullen Skink 与黑啤炖牛肉派",
        lat: 55.9495,
        lng: -3.1932
      },
      {
        name: "Mary's Milk Bar",
        query: "Mary's Milk Bar, 19 Grassmarket, Edinburgh, UK",
        type: "草市场城堡脚下手工冰店",
        price: "人均£5–8",
        priceCny: 60,
        note: "复古糖果色小店，每日现做黑巧克力、海盐焦糖与热巧雪顶浮冰，门前直望城堡峭壁",
        lat: 55.9474,
        lng: -3.1968
      },
      {
        name: "The Scran & Scallie",
        query: "The Scran and Scallie, 1 Comely Bank Road, Stockbridge, Edinburgh, UK",
        type: "米其林必比登苏格兰美食酒馆",
        price: "人均£32–45",
        priceCny: 350,
        note: "斯托克布里奇优雅街区名厨主理，酥皮鹿肉派、炸鱼薯条与本地精酿啤酒水准一流",
        lat: 55.9597,
        lng: -3.2130
      }
    ]
  },
  milan: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Ostello Bello Milano Duomo",
        query: "Ostello Bello, Via Medici 4, Milan, Italy",
        area: "大教堂与圣洛伦佐柱旁",
        priceCny: 420,
        priceHint: "约¥320–560",
        note: "意大利国民级超高分设计青旅，步行 8 分钟达大教堂，含免费欢迎酒水与屋顶吊床露台",
        lat: 45.4609,
        lng: 9.1818
      },
      {
        tier: "经济/青旅",
        name: "Ostello Bello Grande",
        query: "Ostello Bello Grande, Via Roberto Lepetit 33, Milan, Italy",
        area: "米兰中央火车站旁",
        priceCny: 390,
        priceHint: "约¥300–520",
        note: "紧邻中央车站与机场大巴站，赶早班高铁去科莫湖或威尼斯最省心的时髦青旅",
        lat: 45.4834,
        lng: 9.2051
      },
      {
        tier: "舒适/连锁",
        name: "Hotel Spadari al Duomo",
        query: "Hotel Spadari al Duomo, Via Spadari 11, Milan, Italy",
        area: "大教堂广场西侧",
        priceCny: 1850,
        priceHint: "约¥1,480–2,250",
        note: "步行 2 分钟即大教堂，内部陈列当代艺术作品，鲜榨橙汁与意式早餐广受赞誉",
        lat: 45.4642,
        lng: 9.1856
      },
      {
        tier: "口碑精品",
        name: "Room Mate Giulia",
        query: "Room Mate Giulia, Via Silvio Pellico 4, Milan, Italy",
        area: "埃马努埃莱二世拱廊旁",
        priceCny: 2150,
        priceHint: "约¥1,750–2,600",
        note: "意大利设计大师帕特里夏·乌尔基奥拉操刀，撞色几何美学演绎米兰设计之都精髓",
        lat: 45.4654,
        lng: 9.1890
      },
      {
        tier: "口碑精品",
        name: "Portrait Milano",
        query: "Portrait Milano, Corso Venezia 11, Milan, Italy",
        area: "时尚四角区威尼斯大道",
        priceCny: 6200,
        priceHint: "约¥5,500+",
        note: "菲拉格慕家族将 1565 年欧洲最古老神学院双层拱廊改建而成的典雅私密庭院酒店",
        lat: 45.4682,
        lng: 9.1982
      },
      {
        tier: "传奇奢华",
        name: "Bulgari Hotel Milano",
        query: "Bulgari Hotel Milano, Via Privata Fratelli Gabba 7b, Milan, Italy",
        area: "布雷拉与植物园旁",
        priceCny: 8200,
        priceHint: "约¥7,400+",
        note: "18世纪隐修院改建的全球首家宝格丽酒店，独享 4000 平米私密绿洲花园与金色泳池",
        lat: 45.4706,
        lng: 9.1897
      }
    ],
    spots: [
      {
        name: "Luini Panzerotti",
        query: "Luini, Via Santa Radegonda 16, Milan, Italy",
        type: "1888年大教堂旁油炸披萨饺",
        price: "人均€4–8",
        priceCny: 48,
        note: "米兰百年排队国民小吃，滚烫金黄蓬松半月饺里爆出浓郁拉丝马苏里拉奶酪与番茄酱",
        lat: 45.4658,
        lng: 9.1912
      },
      {
        name: "Pasticceria Marchesi 1824",
        query: "Pasticceria Marchesi 1824, Via Santa Maria alla Porta 11A, Milan, Italy",
        type: "百年优雅老派甜品咖啡馆",
        price: "人均€12–20",
        priceCny: 125,
        note: "普拉达集团守护的米兰两百年传奇甜品店，圣诞面包 Panettone 与薄荷绿古典吧台迷人",
        lat: 45.4660,
        lng: 9.1815
      },
      {
        name: "Trattoria Madonnina",
        query: "Trattoria Madonnina, Via Gentilino 6, Milan, Italy",
        type: "传统伦巴第藏红花烩饭老馆",
        price: "人均€35–48",
        priceCny: 320,
        note: "保留老米兰木饰藤架风情，金黄藏红花炖饭配炖牛膝 (Ossobuco) 与炸小牛排极其地道",
        lat: 45.4517,
        lng: 9.1829
      },
      {
        name: "Bar Basso",
        query: "Bar Basso, Via Plinio 39, Milan, Italy",
        type: "Negroni Sbagliato 鸡尾酒诞生地",
        price: "人均€12–18",
        priceCny: 115,
        note: "1947年开业、设计周期间全球设计师朝圣的传奇老酒吧，手凿巨冰特调餐前酒经典",
        lat: 45.4776,
        lng: 9.2148
      },
      {
        name: "Mag Café (运河区)",
        query: "Mag Café, Ripa di Porta Ticinese 43, Milan, Italy",
        type: "纳维利运河开胃酒标杆",
        price: "人均€14–22",
        priceCny: 140,
        note: "达芬奇运河畔最负盛名的复古鸡尾酒吧，黄昏落座运河边点一杯餐前酒配地道下酒小食",
        lat: 45.4516,
        lng: 9.1743
      },
      {
        name: "Pizzeria Spontini (大教堂店)",
        query: "Spontini Duomo, Via Santa Radegonda 11, Milan, Italy",
        type: "1953年米兰厚底脆边披萨",
        price: "人均€8–12",
        priceCny: 78,
        note: "不同于那不勒斯薄饼，米兰独门铁盘烤制底脆蓬松厚切玛格丽特披萨，香气扑鼻",
        lat: 45.4655,
        lng: 9.1916
      }
    ]
  },
  seville: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "La Banda Rooftop Hostel",
        query: "La Banda Rooftop Hostel, Calle Dos de Mayo 16, Seville, Spain",
        area: "大教堂与黄金塔旁",
        priceCny: 280,
        priceHint: "约¥200–390",
        note: "音乐人与背包客挚爱的五星口碑青旅，屋顶露台夜晚直望吉拉达钟楼且有手做家庭晚餐",
        lat: 37.3849,
        lng: -5.9958
      },
      {
        tier: "经济/青旅",
        name: "TOC Hostel Sevilla",
        query: "TOC Hostel Sevilla, Calle Miguel Mañara 18, Seville, Spain",
        area: "圣克鲁斯大教堂正对面",
        priceCny: 310,
        priceHint: "约¥220–430",
        note: "出门 1 分钟即达塞维利亚大教堂与王宫，安达卢西亚瓷砖现代风配独立家庭套间",
        lat: 37.3846,
        lng: -5.9927
      },
      {
        tier: "舒适/连锁",
        name: "Hotel Las Casas de la Judería",
        query: "Hotel Las Casas de la Judería, Plaza de Santa María la Blanca, Seville, Spain",
        area: "圣克鲁斯老犹太区",
        priceCny: 1180,
        priceHint: "约¥920–1,480",
        note: "27座古老安达卢西亚庭院民居经地道与喷泉花院相连，宛如走进奇幻历史迷宫",
        lat: 37.3865,
        lng: -5.9868
      },
      {
        tier: "口碑精品",
        name: "EME Catedral Mercer Hotel",
        query: "EME Catedral Mercer Hotel, Calle Alemanes 27, Seville, Spain",
        area: "大教堂北侧零距离",
        priceCny: 2150,
        priceHint: "约¥1,700–2,650",
        note: "14座历史老宅融合当代设计，标志性屋顶泳池酒吧与吉拉达塔几乎触手可及",
        lat: 37.3865,
        lng: -5.9925
      },
      {
        tier: "口碑精品",
        name: "Hotel Casa 1800 Sevilla",
        query: "Hotel Casa 1800 Sevilla, Calle Rodrigo Caro 6, Seville, Spain",
        area: "圣克鲁斯核心巷",
        priceCny: 1680,
        priceHint: "约¥1,350–2,100",
        note: "1864年贵族中庭府邸改建，屋顶小泳池正对大教堂并每日免费奉送下午茶点",
        lat: 37.3858,
        lng: -5.9904
      },
      {
        tier: "传奇奢华",
        name: "Hotel Alfonso XIII, a Luxury Collection Hotel",
        query: "Hotel Alfonso XIII, Calle San Fernando 2, Seville, Spain",
        area: "王宫与老烟厂旁",
        priceCny: 4200,
        priceHint: "约¥3,500+",
        note: "1929年拉美博览会敕建的穆德哈尔式皇室传奇宫殿，彩瓷拱廊与棕榈中庭美轮美奂",
        lat: 37.3821,
        lng: -5.9915
      }
    ],
    spots: [
      {
        name: "El Rinconcillo",
        query: "El Rinconcillo, Calle Gerona 40, Seville, Spain",
        type: "1670年塞维利亚最古老酒馆",
        price: "人均€18–26",
        priceCny: 170,
        note: "三百五十年传奇老店，侍者至今用粉笔直接把账记在百年木吧台上，菠菜鹰嘴豆必点",
        lat: 37.3941,
        lng: -5.9877
      },
      {
        name: "La Brunilda Tapas",
        query: "La Brunilda Tapas, Calle Galera 5, Seville, Spain",
        type: "口碑现代创意 Tapas 名馆",
        price: "人均€22–30",
        priceCny: 200,
        note: "塞维利亚人气王小馆，炭烤伊比利亚猪颈肉、烤章鱼配土豆泥与鸭腿油封极其出色",
        lat: 37.3886,
        lng: -5.9999
      },
      {
        name: "Mercado de Triana (特里亚纳市场)",
        query: "Mercado de Triana, Calle San Jorge 6, Seville, Spain",
        type: "城堡遗址上的河岸传统市场",
        price: "人均€12–20",
        priceCny: 125,
        note: "跨过伊莎贝尔二世桥即达，市场下方保存宗教裁判所遗址，鲜海鲜炸物与冷番茄汤地道",
        lat: 37.3857,
        lng: -6.0036
      },
      {
        name: "Bodeguita Romero",
        query: "Bodeguita Romero, Calle Harinas 10, Seville, Spain",
        type: "经典烤肉三明治老酒馆",
        price: "人均€15–22",
        priceCny: 145,
        note: "本地人最爱的阿雷纳尔老吧，安达卢西亚招牌慢炖猪颈肉热面包 Montadito de Pringá 一绝",
        lat: 37.3863,
        lng: -5.9967
      },
      {
        name: "Eslava",
        query: "Espacio Eslava, Calle Eslava 3, Seville, Spain",
        type: "获奖蜂蜜猪肋排 Tapas 名店",
        price: "人均€22–32",
        priceCny: 210,
        note: "圣洛伦佐区屡获大奖的美食酒馆，慢烤蜂蜜肋排与黑松露溏心蛋牛肝菌蛋糕惊艳味蕾",
        lat: 37.3977,
        lng: -5.9977
      },
      {
        name: "Bar El Comercio",
        query: "Bar El Comercio, Calle Lineros 9, Seville, Spain",
        type: "1904年古早现炸油条咖啡馆",
        price: "人均€5–9",
        priceCny: 55,
        note: "市中心百年老店，清晨坐在古董木吧台前吃刚出锅酥脆大油条配浓稠热巧与鲜橙汁",
        lat: 37.3905,
        lng: -5.9927
      }
    ]
  },
  istanbul: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Cheers Hostel Istanbul",
        query: "Cheers Hostel, Alemdar Mahallesi Zeynep Sultan Camii Sokak 21, Istanbul, Turkey",
        area: "苏丹艾哈迈德老城核心",
        priceCny: 240,
        priceHint: "约¥170–340",
        note: "步行 3 分钟即圣索菲亚与托普卡帕宫，顶楼全景玻璃露台直面圣索菲亚穹顶日落",
        lat: 41.0099,
        lng: 28.9786
      },
      {
        tier: "经济/青旅",
        name: "Moda Drei Concept Hotel",
        query: "Moda Drei Concept Hotel, Caferağa Mahallesi, Kadıköy, Istanbul, Turkey",
        area: "亚洲区卡德柯伊莫达",
        priceCny: 420,
        priceHint: "约¥320–560",
        note: "避开欧洲区游客喧嚣的文艺社区旅宿，步行至复古电车、渡轮码头与美食市场",
        lat: 40.9854,
        lng: 29.0267
      },
      {
        tier: "舒适/连锁",
        name: "Hammamhane",
        query: "Hammamhane, Çukurcuma Caddesi 45, Beyoğlu, Istanbul, Turkey",
        area: "楚库尔朱马古董街区",
        priceCny: 1180,
        priceHint: "约¥920–1,480",
        note: "紧邻帕慕克纯真博物馆与百年土耳其浴室，宽敞现代套房自带阳台与全套厨房",
        lat: 41.0315,
        lng: 28.9803
      },
      {
        tier: "口碑精品",
        name: "The Bank Hotel Istanbul",
        query: "The Bank Hotel Istanbul, Bankalar Caddesi 5, Karaköy, Istanbul, Turkey",
        area: "卡拉柯伊历史银行大道",
        priceCny: 1650,
        priceHint: "约¥1,350–2,050",
        note: "1867年奥斯曼银行旧址改建的设计成员酒店，屋顶酒吧俯瞰金角湾与老城清真寺群",
        lat: 41.0235,
        lng: 28.9735
      },
      {
        tier: "传奇奢华",
        name: "Four Seasons Hotel Istanbul at the Bosphorus",
        query: "Four Seasons Hotel Istanbul at the Bosphorus, Çırağan Caddesi 28, Beşiktaş, Istanbul, Turkey",
        area: "博斯普鲁斯海峡水岸",
        priceCny: 5800,
        priceHint: "约¥5,000+",
        note: "19世纪奥斯曼临海宫殿改建，坐拥两百米海峡无边泳池长廊看欧亚渡轮川流不息",
        lat: 41.0423,
        lng: 29.0085
      },
      {
        tier: "传奇奢华",
        name: "Çırağan Palace Kempinski Istanbul",
        query: "Çırağan Palace Kempinski, Çırağan Caddesi 32, Beşiktaş, Istanbul, Turkey",
        area: "博斯普鲁斯海峡皇宫区",
        priceCny: 6400,
        priceHint: "约¥5,600+",
        note: "伊斯坦布尔唯一由苏丹帝国皇宫直接改建的海峡传奇，冬季恒温无边泳池直通海峡视觉",
        lat: 41.0436,
        lng: 29.0156
      }
    ],
    spots: [
      {
        name: "Karaköy Güllüoğlu",
        query: "Karaköy Güllüoğlu, Kemankeş Karamustafapaşa, Rıhtım Caddesi, Istanbul, Turkey",
        type: "1843年全土第一果仁蜜饼店",
        price: "人均¥35–55",
        priceCny: 45,
        note: "加拉塔桥北岸百年总店，数十层薄脆酥皮夹翠绿安泰普开心果，配一杯热红茶封神",
        lat: 41.0226,
        lng: 28.9776
      },
      {
        name: "Çiya Sofrası",
        query: "Çiya Sofrası, Güneşli Bahçe Sokak 43, Kadıköy, Istanbul, Turkey",
        type: "安纳托利亚古菜复兴殿堂",
        price: "人均¥95–150",
        priceCny: 120,
        note: "Netflix《主厨的餐桌》传奇名馆，主厨走遍土耳其发掘濒危乡土炖菜与石榴汁烤肉",
        lat: 40.9892,
        lng: 29.0247
      },
      {
        name: "Tarihi Eminönü Balık Ekmek",
        query: "Eminönü Balık Ekmek, Rüstem Paşa, Eminönü, Istanbul, Turkey",
        type: "金角湾渔船烤鲭鱼三明治",
        price: "人均¥30–45",
        priceCny: 38,
        note: "加拉塔桥南岸标志性镀金木船，伴着海鸥与新清真寺剪影大口吃现烤鲜鲭鱼面包",
        lat: 41.0176,
        lng: 28.9702
      },
      {
        name: "Hafız Mustafa 1864 (锡尔凯吉总店)",
        query: "Hafız Mustafa 1864, Hobyar Mahallesi Hamidiye Caddesi 84, Istanbul, Turkey",
        type: "奥斯曼百年甜品与软糖宫",
        price: "人均¥45–75",
        priceCny: 60,
        note: "从土耳其软糖、烤米布丁到拉丝奶酪甜饼 Künefe 一应俱全，夜宵配沙煮咖啡绝佳",
        lat: 41.0149,
        lng: 28.9756
      },
      {
        name: "Van Kahvaltı Evi",
        query: "Van Kahvaltı Evi, Defterdar Yokuşu 52, Cihangir, Istanbul, Turkey",
        type: "吉汉吉尔传奇土耳其早餐馆",
        price: "人均¥70–110",
        priceCny: 90,
        note: "铺满整桌的凡湖特色蜂蜜凝脂奶油 Kaymak、香草奶酪、番茄炒蛋与无限续杯红茶",
        lat: 41.0309,
        lng: 28.9834
      },
      {
        name: "Tarihi Sultanahmet Köftecisi Selim Usta",
        query: "Tarihi Sultanahmet Köftecisi Selim Usta, Divan Yolu Caddesi 12, Istanbul, Turkey",
        type: "1920年老城炭烤肉丸老字号",
        price: "人均¥55–85",
        priceCny: 70,
        note: "圣索菲亚步行 3 分钟的百年简餐传奇，多汁炭烤牛肉丸配白豆沙拉、辣椒酱与咸酸奶",
        lat: 41.0085,
        lng: 28.9762
      }
    ]
  },
  cairo: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Dahab Hostel Cairo",
        query: "Dahab Hostel, 26 Mahmoud Bassiouny Street, Downtown Cairo, Egypt",
        area: "开罗市中心解放广场旁",
        priceCny: 180,
        priceHint: "约¥120–260",
        note: "开罗最具人情味的老牌天台背包客栈，步行 5 分钟可达老埃及博物馆与尼罗河岸",
        lat: 30.0472,
        lng: 31.2371
      },
      {
        tier: "经济/青旅",
        name: "Pyramids View Inn",
        query: "Pyramids View Inn, 10 Abou Al Hool Al Seiahi, Nazlet El Semman, Giza, Egypt",
        area: "吉萨狮身人面像门前",
        priceCny: 420,
        priceHint: "约¥280–580",
        note: "性价比神级景观客栈，清晨在屋顶露台吃埃及早餐直面狮身人面像与三大金字塔",
        lat: 29.9749,
        lng: 31.1404
      },
      {
        tier: "舒适/连锁",
        name: "Steigenberger Hotel El Tahrir Cairo",
        query: "Steigenberger Hotel El Tahrir, 2 Kasr El Nil Street, Cairo, Egypt",
        area: "解放广场埃及博物馆对面",
        priceCny: 980,
        priceHint: "约¥780–1,250",
        note: "德系规范洁净的市中心现代四星酒店，步行 2 分钟进馆且安保严格省心",
        lat: 30.0457,
        lng: 31.2361
      },
      {
        tier: "口碑精品",
        name: "Sofitel Cairo Nile El Gezirah",
        query: "Sofitel Cairo Nile El Gezirah, 3 El Thawra Council Street, Zamalek, Cairo, Egypt",
        area: "扎马雷克岛南端半岛",
        priceCny: 1650,
        priceHint: "约¥1,300–2,050",
        note: "三面环抱尼罗河的法式摩洛哥风情地标，水岸无边泳池与帆船落日景致迷人",
        lat: 30.0407,
        lng: 31.2244
      },
      {
        tier: "口碑精品",
        name: "Cairo Marriott Hotel & Omar Khayyam Casino",
        query: "Cairo Marriott Hotel, 16 Saray El Gezira Street, Zamalek, Cairo, Egypt",
        area: "扎马雷克岛苏伊士皇宫",
        priceCny: 1750,
        priceHint: "约¥1,400–2,150",
        note: "1869年为迎接法国欧仁妮皇后出席苏伊士运河通航而建的历史皇宫，大堂与花园宏伟",
        lat: 30.0569,
        lng: 31.2249
      },
      {
        tier: "传奇奢华",
        name: "Marriott Mena House, Cairo",
        query: "Marriott Mena House Cairo, 6 Pyramids Road, Giza, Egypt",
        area: "吉萨胡夫金字塔脚下",
        priceCny: 3100,
        priceHint: "约¥2,600+",
        note: "1869年传奇宫殿与 1943 年开罗会议旧址，在绿荫草坪和餐厅露台与大金字塔零距离同框",
        lat: 29.9854,
        lng: 31.1327
      }
    ],
    spots: [
      {
        name: "Koshary Abou Tarek",
        query: "Abou Tarek, 16 Marouf Street, Downtown Cairo, Egypt",
        type: "四层楼国民库沙里圣殿",
        price: "人均¥18–28",
        priceCny: 22,
        note: "全埃及最具代表性的老字号，米饭通心粉扁豆鹰嘴豆浇热番茄蒜醋辣酱与酥炸洋葱",
        lat: 30.0502,
        lng: 31.2377
      },
      {
        name: "Naguib Mahfouz Café",
        query: "Naguib Mahfouz Cafe, 5 El Baddistan Lane, Khan el-Khalili, Cairo, Egypt",
        type: "诺奖文豪百年阿拉伯茶馆",
        price: "人均¥95–145",
        priceCny: 120,
        note: "汗哈利利市集深处的清幽绿洲，在传统乌德琴乐声中喝薄荷茶吃炭烤羊排与烤乳鸽",
        lat: 30.0477,
        lng: 31.2618
      },
      {
        name: "El Fishawy Café (费沙维咖啡馆)",
        query: "El Fishawy Cafe, Khan el-Khalili, Cairo, Egypt",
        type: "1773年两百五十年镜子茶馆",
        price: "人均¥20–38",
        priceCny: 28,
        note: "汗哈利利集市最古老的传奇窄巷茶馆，斑驳大镜子下品尝豆蔻阿拉伯咖啡与鲜榨芒果汁",
        lat: 30.0475,
        lng: 31.2623
      },
      {
        name: "Felfela Downtown",
        query: "Felfela Restaurant, 15 Hoda Shaarawy Street, Downtown Cairo, Egypt",
        type: "1959年复古国民蚕豆饼餐厅",
        price: "人均¥45–75",
        priceCny: 60,
        note: "开罗老牌地道埃及菜馆，现炸绿蚕豆饼 Taameya、炖蚕豆泥与烤茄子芝麻酱极香",
        lat: 30.0468,
        lng: 31.2398
      },
      {
        name: "Farahat (烤乳鸽老店)",
        query: "Farahat Restaurant, El Azhar, Cairo, Egypt",
        type: "老城传奇香料烤乳鸽名铺",
        price: "人均¥55–85",
        priceCny: 70,
        note: "艾资哈尔清真寺旁本地食客云集的老馆，塞满茴香香料麦粒的焦脆烤乳鸽 Hamam Mahshi 一绝",
        lat: 30.0465,
        lng: 31.2611
      },
      {
        name: "Zooba Zamalek",
        query: "Zooba Zamalek, 26th of July Corridor 16, Zamalek, Cairo, Egypt",
        type: "现代网红埃及街头风味馆",
        price: "人均¥50–80",
        priceCny: 65,
        note: "扎马雷克岛卫生洁净且创意十足的新派埃及小吃馆，牛肉肠卷 Hawawshi 与鲜果汁必点",
        lat: 30.0604,
        lng: 31.2193
      }
    ]
  },
  samarkand: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Amir Hostel Samarkand",
        query: "Amir Hostel, 17 Bibikhanum Street, Samarkand, Uzbekistan",
        area: "比比哈努姆清真寺旁",
        priceCny: 140,
        priceHint: "约¥90–210",
        note: "干净热忱的丝路背包客大本营，步行 5 分钟串完西亚布巴扎与雷吉斯坦广场",
        lat: 39.6601,
        lng: 66.9793
      },
      {
        tier: "舒适/连锁",
        name: "Dilshoda Boutique Hotel",
        query: "Dilshoda Boutique Hotel, 54 Tashkent Street, Samarkand, Uzbekistan",
        area: "雷吉斯坦与巴扎步行街",
        priceCny: 480,
        priceHint: "约¥360–620",
        note: "丝绸之路石雕彩绘中庭客栈，清晨在葡萄藤架下吃热馕、杏干与现煮乌兹别克早茶",
        lat: 39.6579,
        lng: 66.9776
      },
      {
        tier: "口碑精品",
        name: "Bibikhanum Hotel",
        query: "Bibikhanum Hotel, 12 Tashkent Street, Samarkand, Uzbekistan",
        area: "比比哈努姆巨型穹顶脚下",
        priceCny: 650,
        priceHint: "约¥480–820",
        note: "雕花胡桃木廊传统中亚庭院酒店，顶楼早餐露台正对青金石色比比哈努姆大清真寺",
        lat: 39.6608,
        lng: 66.9788
      },
      {
        tier: "口碑精品",
        name: "Kosh Havuz Boutique Hotel",
        query: "Kosh Havuz Boutique Hotel, 24 Kosh Havuz Street, Samarkand, Uzbekistan",
        area: "雷吉斯坦广场东南老城",
        priceCny: 720,
        priceHint: "约¥550–900",
        note: "由两百年传统工匠老宅翻修的彩绘木雕中庭精品馆，步行 6 分钟即雷吉斯坦灯光秀",
        lat: 39.6512,
        lng: 66.9799
      },
      {
        tier: "口碑精品",
        name: "L'Argamak Hotel",
        query: "L'Argamak Hotel, 41 Bustonsaroy Street, Samarkand, Uzbekistan",
        area: "古尔艾米尔陵旁",
        priceCny: 680,
        priceHint: "约¥520–860",
        note: "紧邻帖木儿陵墓的安静精品馆，自带庭院泳池与绝佳观陵天台，夏季避暑极其舒适",
        lat: 39.6487,
        lng: 66.9682
      },
      {
        tier: "传奇奢华",
        name: "Silk Road by Minyoun",
        query: "Silk Road by Minyoun, Silk Road Samarkand, Samarkand, Uzbekistan",
        area: "撒马尔罕丝路运河度假区",
        priceCny: 1650,
        priceHint: "约¥1,350+",
        note: "撒马尔罕现代顶奢地标，面向国际赛艇运河与永恒之城仿古街区，设施媲美一线国际五星",
        lat: 39.6594,
        lng: 67.0587
      }
    ],
    spots: [
      {
        name: "Osh Markazi (撒马尔罕大锅手抓饭中心)",
        query: "Samarkand Osh Markazi, Ibn Sino Street, Samarkand, Uzbekistan",
        type: "传奇巨锅现炒手抓饭圣殿",
        price: "人均¥25–38",
        priceCny: 30,
        note: "十余口两米大铁锅同时焖制黄胡萝卜鹰嘴豆羊肉抓饭，11:30–13:30 售罄即止",
        lat: 39.6712,
        lng: 66.9678
      },
      {
        name: "Siab Bazaar (西亚布百年巴扎)",
        query: "Siyob Bazaar, Samarkand, Uzbekistan",
        type: "比比哈努姆旁千年丝路市集",
        price: "人均¥20–40",
        priceCny: 28,
        note: "买现烤印花撒马尔罕圆厚大馕、蜜甜哈密瓜、杏仁糖、无花果干与现榨石榴汁",
        lat: 39.6606,
        lng: 66.9822
      },
      {
        name: "Platan Restaurant",
        query: "Platan Restaurant, 2 Pushkin Street, Samarkand, Uzbekistan",
        type: "林荫口碑丝路融合名馆",
        price: "人均¥85–130",
        priceCny: 105,
        note: "新城优雅老树庭院餐馆，烤羊肉串、石榴汁沙拉、手工面片汤 Lagman 与本地红酒出众",
        lat: 39.6481,
        lng: 66.9532
      },
      {
        name: "Bibikhanum Teahouse",
        query: "Bibikhanum Teahouse, Tashkent Street, Samarkand, Uzbekistan",
        type: "百年古寺正对传统茶居",
        price: "人均¥55–85",
        priceCny: 70,
        note: "铺满中亚地毯的露台榻榻米 (Tapchan)，仰望比比哈努姆巨门吃炭烤羊排与烤包子",
        lat: 39.6601,
        lng: 66.9790
      },
      {
        name: "Emirhan Restaurant",
        query: "Emirhan Restaurant, 48 Registan Street, Samarkand, Uzbekistan",
        type: "俯瞰雷吉斯坦露台餐馆",
        price: "人均¥75–115",
        priceCny: 95,
        note: "二楼观景露台直望雷吉斯坦广场三座蓝色经学院，夜晚灯光秀时吃烤羊肋排氛围绝佳",
        lat: 39.6540,
        lng: 66.9735
      },
      {
        name: "Samsa Shashlik Old Town (老城馕坑烤包子铺)",
        query: "Tandir Samsa, Registan Street, Samarkand, Uzbekistan",
        type: "现贴土窑炭火羊肉包子",
        price: "人均¥15–25",
        priceCny: 20,
        note: "传统土窑现贴现烤千层脆皮 Samsa，咬开瞬间羊油洋葱黑胡椒汤汁满口留香",
        lat: 39.6562,
        lng: 66.9765
      }
    ]
  },
  tokyo: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Nine Hours Shinjuku-North",
        query: "9h nine hours Shinjuku-North, Hyakunincho, Shinjuku, Tokyo, Japan",
        area: "新大久保与新宿北",
        priceCny: 280,
        priceHint: "约¥200–380",
        note: "柴田文江设计的极简未来主义胶囊美学旅宿，顶层全景玻璃酒廊俯瞰新宿天际线",
        lat: 35.7013,
        lng: 139.6997
      },
      {
        tier: "舒适/连锁",
        name: "Dormy Inn Ueno Okachimachi",
        query: "Dormy Inn Ueno Okachimachi, Ueno, Taito, Tokyo, Japan",
        area: "上野御徒町阿美横丁旁",
        priceCny: 680,
        priceHint: "约¥520–860",
        note: "京成 Skyliner 机场快线直达上野，自带顶楼天然大浴场、免费冰棍与宵夜酱油拉面",
        lat: 35.7086,
        lng: 139.7751
      },
      {
        tier: "口碑精品",
        name: "Mitsui Garden Hotel Ginza Premier",
        query: "Mitsui Garden Hotel Ginza Premier, Ginza, Chuo, Tokyo, Japan",
        area: "银座八丁目高空",
        priceCny: 1480,
        priceHint: "约¥1,180–1,850",
        note: "16层空中大堂与景观浴缸直望东京塔夜景，新桥与银座双圈交通无敌",
        lat: 35.6673,
        lng: 139.7634
      },
      {
        tier: "口碑精品",
        name: "TRUNK(HOTEL) CAT STREET",
        query: "TRUNK HOTEL Cat Street, Jingumae, Shibuya, Tokyo, Japan",
        area: "涩谷原宿猫街核心",
        priceCny: 2650,
        priceHint: "约¥2,200–3,200",
        note: "东京最具潮流代表性的社交型设计精品酒店，一楼酒吧与串烧餐馆每晚汇聚本地潮人",
        lat: 35.6650,
        lng: 139.7043
      },
      {
        tier: "传奇奢华",
        name: "Aman Tokyo",
        query: "Aman Tokyo, Otemachi Tower, Chiyoda, Tokyo, Japan",
        area: "大手町皇居东侧高空",
        priceCny: 9800,
        priceHint: "约¥8,500+",
        note: "33层云端障子纸灯笼挑高大堂与 30 米玄武岩天际泳池，将日式禅意推至世界之巅",
        lat: 35.6858,
        lng: 139.7644
      },
      {
        tier: "传奇奢华",
        name: "Park Hyatt Tokyo",
        query: "Park Hyatt Tokyo, Nishi-Shinjuku, Shinjuku, Tokyo, Japan",
        area: "西新宿公园塔高层",
        priceCny: 6800,
        priceHint: "约¥6,000+",
        note: "电影《迷失东京》永恒传奇取景地，52层纽约酒吧爵士现场俯瞰东京浩瀚灯海",
        lat: 35.6855,
        lng: 139.6908
      }
    ],
    spots: [
      {
        name: "筑地场外市场 (Tsukiji Outer Market)",
        query: "Tsukiji Outer Market, Chuo, Tokyo, Japan",
        type: "百年东京海鲜厨房",
        price: "人均¥100–200",
        priceCny: 145,
        note: "清晨 9 点前打卡现煎丸武玉子烧、金枪鱼中腩手卷、海胆丼与现烤大扇贝",
        lat: 35.6655,
        lng: 139.7707
      },
      {
        name: "AFURI 柚子盐拉面 (惠比寿本店)",
        query: "AFURI Ebisu, Shibuya, Tokyo, Japan",
        type: "清新柚子盐拉面名店",
        price: "人均¥55–75",
        priceCny: 65,
        note: "阿夫利山泉鸡骨清汤融合现榨高知柚子香，配炭火炙烤叉烧清爽不腻",
        lat: 35.6480,
        lng: 139.7107
      },
      {
        name: "六厘舍 (东京站一番街店)",
        query: "Rokurinsha Tokyo Station, Marunouchi, Chiyoda, Tokyo, Japan",
        type: "浓厚鱼介猪骨蘸面王者",
        price: "人均¥55–75",
        priceCny: 65,
        note: "东京拉面街头牌排队王，粗韧麦香面条裹浓稠鱼介豚骨汤，晨间还有限定早拉面",
        lat: 35.6805,
        lng: 139.7681
      },
      {
        name: "浅草今半 (国际通本店)",
        query: "Asakusa Imahan Kokusai-dori, Nishiasakusa, Taito, Tokyo, Japan",
        type: "明治百年和牛寿喜烧老铺",
        price: "人均¥280–450",
        priceCny: 360,
        note: "1895年创立的东京寿喜烧殿堂，强烈推荐性价比翻倍的午市黑毛和牛百年牛丼与套餐",
        lat: 35.7136,
        lng: 139.7916
      },
      {
        name: "新宿思出横丁 (Omoide Yokocho)",
        query: "Omoide Yokocho, Nishi-Shinjuku, Shinjuku, Tokyo, Japan",
        type: "昭和霓虹炭火烧鸟巷",
        price: "人均¥100–160",
        priceCny: 130,
        note: "新宿站西口铁道旁烟火缭绕的战后窄巷，几十家十座小店现烤鸡串配冰镇生啤",
        lat: 35.6930,
        lng: 139.6995
      },
      {
        name: "炸猪排まい泉 (青山本店)",
        query: "Tonkatsu Maisen Aoyama, Jingumae, Shibuya, Tokyo, Japan",
        type: "老钱汤改建炸猪排老店",
        price: "人均¥110–180",
        priceCny: 145,
        note: "由昭和公共澡堂改建的挑高木构大厅，黑豚里脊炸猪排嫩到号称“用筷子即可夹断”",
        lat: 35.6672,
        lng: 139.7116
      }
    ]
  },
  kyoto: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Piece Hostel Sanjo",
        query: "Piece Hostel Sanjo, Nakagyo Ward, Kyoto, Japan",
        area: "三条富小路市中心",
        priceCny: 290,
        priceHint: "约¥210–400",
        note: "全日本设计感天花板青年旅舍，木质书架大堂极优雅且步行 5 分钟至锦市场",
        lat: 35.0081,
        lng: 135.7647
      },
      {
        tier: "经济/青旅",
        name: "The Millennials Kyoto",
        query: "The Millennials Kyoto, Kawaramachi, Nakagyo, Kyoto, Japan",
        area: "河原町三条核心",
        priceCny: 360,
        priceHint: "约¥260–480",
        note: "智能升降电动床胶囊酒店，大空间公区傍晚提供一小时免费畅饮精酿生啤",
        lat: 35.0073,
        lng: 135.7689
      },
      {
        tier: "舒适/连锁",
        name: "Mitsui Garden Hotel Kyoto Shijo",
        query: "Mitsui Garden Hotel Kyoto Shijo, Shimogyo Ward, Kyoto, Japan",
        area: "四条乌丸步行圈",
        priceCny: 880,
        priceHint: "约¥680–1,150",
        note: "四条核心安静地段，配备雅致日式人工温泉大浴场与丰盛京风家常菜早餐",
        lat: 35.0033,
        lng: 135.7556
      },
      {
        tier: "口碑精品",
        name: "Ace Hotel Kyoto",
        query: "Ace Hotel Kyoto, Shinpuhkan, Nakagyo Ward, Kyoto, Japan",
        area: "乌丸御池新风馆",
        priceCny: 2150,
        priceHint: "约¥1,700–2,650",
        note: "隈研吾改造 1926 年红砖京都中央电话局，庭院绿意、黑胶唱机与咖啡文化封神",
        lat: 35.0094,
        lng: 135.7596
      },
      {
        tier: "传奇奢华",
        name: "Hoshinoya Kyoto (虹夕诺雅京都)",
        query: "HOSHINOYA Kyoto, Arashiyama, Nishikyo Ward, Kyoto, Japan",
        area: "岚山大堰川深谷",
        priceCny: 6800,
        priceHint: "约¥6,000+",
        note: "从渡月桥乘私家木舟溯大堰川峡谷十五分钟方能抵达，百年水边亭阁极致隐世",
        lat: 35.0124,
        lng: 135.6673
      },
      {
        tier: "传奇奢华",
        name: "俵屋旅馆 (Tawaraya Ryokan)",
        query: "Tawaraya Ryokan, Fuyacho, Nakagyo Ward, Kyoto, Japan",
        area: "中京区麸屋町通",
        priceCny: 7800,
        priceHint: "约¥6,800+",
        note: "创立于 1704 年的京都御三家旅馆之首，三百年一脉相承的数寄屋建筑与顶峰怀石",
        lat: 35.0108,
        lng: 135.7662
      }
    ],
    spots: [
      {
        name: "锦市场 (Nishiki Market)",
        query: "Nishiki Market, Nakagyo Ward, Kyoto, Japan",
        type: "四百年京都美食厨房",
        price: "人均¥60–110",
        priceCny: 85,
        note: "绵延五百米彩顶长廊，三木鸡卵玉子烧、豆乳甜甜圈、烤鳗鱼肝与京渍物应有尽有",
        lat: 35.0050,
        lng: 135.7649
      },
      {
        name: "中村藤吉本店 (京都站店)",
        query: "Nakamura Tokichi Kyoto Station, Shimogyo Ward, Kyoto, Japan",
        type: "安政元年宇治百年茶商",
        price: "人均¥65–95",
        priceCny: 80,
        note: "1854年创立的抹茶名门，生茶果冻抹茶冰淇淋与浓郁竹筒抹茶芭菲入口回甘无穷",
        lat: 34.9855,
        lng: 135.7578
      },
      {
        name: "伊藤久右卫门 (祇园四条店)",
        query: "Itoh Kyuemon Gion Shijo, Higashiyama Ward, Kyoto, Japan",
        type: "江户天保年宇治茶铺",
        price: "人均¥60–90",
        priceCny: 75,
        note: "限定季节紫阳花抹茶芭菲与石臼现磨宇治抹茶荞麦面，逛完祇园歇脚绝佳",
        lat: 35.0038,
        lng: 135.7745
      },
      {
        name: "先斗町通 (Pontocho Alley)",
        query: "Pontocho Alley, Nakagyo Ward, Kyoto, Japan",
        type: "鸭川畔红灯笼石板夜巷",
        price: "人均¥160–320",
        priceCny: 230,
        note: "与鸭川平行的狭长木屋风情古巷，夏季设鸭川纳凉床，炭烤和牛与京料理小馆云集",
        lat: 35.0063,
        lng: 135.7711
      },
      {
        name: "南禅寺顺正 (汤豆腐老铺)",
        query: "Nanzenji Junsei, Sakyo Ward, Kyoto, Japan",
        type: "百年园林京都汤豆腐",
        price: "人均¥160–240",
        priceCny: 195,
        note: "依托江户时期医学校古建与明治池泉回游庭园，慢品比叡山软水清煮出的极致豆香",
        lat: 35.0114,
        lng: 135.7916
      },
      {
        name: "名代猪排 かつくら (三条本店)",
        query: "Katsukura Sanjo Honten, Nakagyo Ward, Kyoto, Japan",
        type: "京都老牌现磨芝麻炸猪排",
        price: "人均¥95–140",
        priceCny: 115,
        note: "三条名店街深巷老馆，自磨焙香白芝麻蘸秘制果香猪排酱配无限续添麦饭与卷心菜",
        lat: 35.0089,
        lng: 135.7669
      }
    ]
  },
  osaka: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Hotel Shin-Imamiya",
        query: "Hotel Shin-Imamiya, Nishinari Ward, Osaka, Japan",
        area: "新今宫南海直达站旁",
        priceCny: 240,
        priceHint: "约¥170–330",
        note: "关西机场南海电铁直达无需换乘，带男女分浴大澡堂且预算极其友好的洁净微酒店",
        lat: 34.6498,
        lng: 135.5015
      },
      {
        tier: "舒适/连锁",
        name: "Dormy Inn Premium Namba",
        query: "Dormy Inn Premium Namba, Shimanouchi, Chuo Ward, Osaka, Japan",
        area: "难波日本桥道顿堀旁",
        priceCny: 620,
        priceHint: "约¥460–780",
        note: "步行 3 分钟达道顿堀，自带天然温泉大浴场、免费宵夜拉面与晨间养乐多",
        lat: 34.6713,
        lng: 135.5067
      },
      {
        tier: "口碑精品",
        name: "Cross Hotel Osaka",
        query: "Cross Hotel Osaka, Shinsaibashisuji, Chuo Ward, Osaka, Japan",
        area: "心斋桥道顿堀核心",
        priceCny: 1220,
        priceHint: "约¥950–1,520",
        note: "紧挨格力高奔跑人广告牌的高人气现代设计酒店，浴室宽敞干湿分离逛买零负担",
        lat: 34.6697,
        lng: 135.5008
      },
      {
        tier: "口碑精品",
        name: "Zentis Osaka",
        query: "Zentis Osaka, Dojimahama, Kita Ward, Osaka, Japan",
        area: "梅田堂岛滨水岸",
        priceCny: 1380,
        priceHint: "约¥1,080–1,720",
        note: "皇宫酒店集团打造的温润木质砖石设计馆，大堂壁炉与米其林团队主理餐厅极赞",
        lat: 34.6956,
        lng: 135.4958
      },
      {
        tier: "传奇奢华",
        name: "Conrad Osaka (大阪康莱德)",
        query: "Conrad Osaka, Nakanoshima Festival Tower West, Kita Ward, Osaka, Japan",
        area: "中之岛 40 层云端",
        priceCny: 3900,
        priceHint: "约¥3,500+",
        note: "38至40层全落地窗凌空俯瞰大阪城、运河与万家灯火，旋转螺旋楼梯与艺术雕塑震撼",
        lat: 34.6935,
        lng: 135.4964
      },
      {
        tier: "传奇奢华",
        name: "The Ritz-Carlton, Osaka",
        query: "The Ritz-Carlton Osaka, Umeda, Kita Ward, Osaka, Japan",
        area: "西梅田商圈核心",
        priceCny: 3650,
        priceHint: "约¥3,200+",
        note: "18世纪英式贵族庄园风经典名殿，服务口碑常年霸榜关西且交通直连大阪站",
        lat: 34.6989,
        lng: 135.4936
      }
    ],
    spots: [
      {
        name: "美津の (Mizuno 道顿堀大阪烧)",
        query: "Mizuno Okonomiyaki, Dotonbori, Chuo Ward, Osaka, Japan",
        type: "1945年米其林必比登大阪烧",
        price: "人均¥85–130",
        priceCny: 105,
        note: "道顿堀排队长青树，全山药泥无面粉招牌山芋烧松软鲜香、带贝柱大虾极满足",
        lat: 34.6687,
        lng: 135.5029
      },
      {
        name: "法善寺横丁 (Hozenji Yokocho)",
        query: "Hozenji Yokocho, Namba, Chuo Ward, Osaka, Japan",
        type: "苔藓古佛石板老饕巷",
        price: "人均¥110–220",
        priceCny: 165,
        note: "距道顿堀仅一步之遥的幽静青石板巷，藏着夫妇善哉红豆汤、老派串炸与炭火烧鸟",
        lat: 34.6680,
        lng: 135.5024
      },
      {
        name: "黑门市场 (Kuromon Market)",
        query: "Kuromon Ichiba Market, Nipponbashi, Chuo Ward, Osaka, Japan",
        type: "百年大阪海鲜早市走廊",
        price: "人均¥100–190",
        priceCny: 145,
        note: "现切金枪鱼大腹、炭烤帝王蟹腿、河豚刺身与豆乳老铺，体验关西鲜食烟火",
        lat: 34.6655,
        lng: 135.5064
      },
      {
        name: "木津卸売市场 (Kizu Market)",
        query: "Osaka Kizu Wholesale Market, Shikitsuhigashi, Naniwa Ward, Osaka, Japan",
        type: "本地厨师采购海鲜批发市集",
        price: "人均¥85–150",
        priceCny: 115,
        note: "比黑门更地道平价的清晨海鲜圣地，市场内“木津鱼市食堂”海鲜盖饭新鲜度爆表",
        lat: 34.6552,
        lng: 135.4979
      },
      {
        name: "串炸达摩 (新世界总本店)",
        query: "Kushikatsu Daruma Shinsekai, Ebisuhigashi, Naniwa Ward, Osaka, Japan",
        type: "1929年通天阁炸串创始店",
        price: "人均¥75–120",
        priceCny: 95,
        note: "新世界霓虹下咬下滚烫酥脆炸牛肉、芝士竹轮与莲藕，谨记“酱汁禁止二次蘸取”",
        lat: 34.6522,
        lng: 135.5063
      },
      {
        name: "章鱼烧道乐 Wanaka (千日前本店)",
        query: "Takoyaki Doraku Wanaka Sennichimae, Namba, Chuo Ward, Osaka, Japan",
        type: "本地公认外脆流心章鱼烧",
        price: "人均¥35–55",
        priceCny: 42,
        note: "铜板猛火现烤外焦里嫩的爆浆高汤面糊与大块弹牙章鱼，盐味与葱花酱油双拼必吃",
        lat: 34.6650,
        lng: 135.5036
      }
    ]
  },
  seoul: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "Zzzip Guesthouse in Hongdae",
        query: "Zzzip Guesthouse, Hapjeong, Mapo-gu, Seoul, South Korea",
        area: "弘大合井安静巷",
        priceCny: 260,
        priceHint: "约¥190–360",
        note: "高分口碑韩式温馨青旅，房东热忱细致、公共厨房洁净且步行至弘大商圈 6 分钟",
        lat: 37.5499,
        lng: 126.9163
      },
      {
        tier: "舒适/连锁",
        name: "L7 Hongdae by LOTTE",
        query: "L7 Hongdae, Yanghwa-ro 141, Mapo-gu, Seoul, South Korea",
        area: "弘大入口地铁口",
        priceCny: 820,
        priceHint: "约¥650–1,020",
        note: "机场铁路 AREX 直达免换乘，顶层酒吧与夏季高空泳池俯瞰弘大街头霓虹",
        lat: 37.5559,
        lng: 126.9219
      },
      {
        tier: "舒适/连锁",
        name: "Nine Tree Premier Hotel Myeongdong 2",
        query: "Nine Tree Premier Hotel Myeongdong 2, Mareunnae-ro 28, Jung-gu, Seoul, South Korea",
        area: "乙支路三街近明洞",
        priceCny: 760,
        priceHint: "约¥600–960",
        note: "房间空间在明洞商圈难得宽敞明亮，步行可达清溪川、乙支路老酒馆与机场大巴站",
        lat: 37.5646,
        lng: 126.9912
      },
      {
        tier: "口碑精品",
        name: "RYSE, Autograph Collection",
        query: "RYSE Autograph Collection, Yanghwa-ro 130, Mapo-gu, Seoul, South Korea",
        area: "弘大潮流文化地标",
        priceCny: 1480,
        priceHint: "约¥1,200–1,850",
        note: "联合本地艺术家打造的先锋工业潮牌酒店，楼下自带旧金山名牌 Tartine 面包咖啡馆",
        lat: 37.5549,
        lng: 126.9207
      },
      {
        tier: "口碑精品",
        name: "Rakkojae Seoul Bukchon (乐古斋韩屋)",
        query: "Rakkojae Seoul, Gye-dong, Jongno-gu, Seoul, South Korea",
        area: "北村韩屋村核心",
        priceCny: 2450,
        priceHint: "约¥2,000–3,000",
        note: "130年历史贵族木构老韩屋，体验传统黄土炕地暖、私密庭院韩茶与黄土汗蒸幕",
        lat: 37.5812,
        lng: 126.9862
      },
      {
        tier: "传奇奢华",
        name: "The Shilla Seoul (首尔新罗酒店)",
        query: "The Shilla Seoul, Dongho-ro 249, Jung-gu, Seoul, South Korea",
        area: "南山奖忠洞绿林",
        priceCny: 3600,
        priceHint: "约¥3,100+",
        note: "韩国国宾级历史传奇，坐拥南山雕塑公园与标志性 Urban Island 恒温户外泳池",
        lat: 37.5559,
        lng: 127.0052
      }
    ],
    spots: [
      {
        name: "广藏市场 (Gwangjang Market)",
        query: "Gwangjang Market, Changgyeonggung-ro 88, Jongno-gu, Seoul, South Korea",
        type: "1905年百年传统小吃市集",
        price: "人均¥55–90",
        priceCny: 72,
        note: "石磨现磨金黄脆绿豆煎饼、生拌韩牛肉配活章鱼、麻药紫菜包饭与米酒一站扫遍",
        lat: 37.5700,
        lng: 126.9997
      },
      {
        name: "土俗村参鸡汤 (Tosokchon)",
        query: "Tosokchon Samgyetang, Jahamun-ro 5-gil 5, Jongno-gu, Seoul, South Korea",
        type: "景福宫旁老牌韩屋参鸡汤",
        price: "人均¥100–130",
        priceCny: 115,
        note: "传统四合韩屋内喝浓稠乳白高汤童子鸡填糯米人参红枣，附赠一小杯驱寒人参酒",
        lat: 37.5777,
        lng: 126.9717
      },
      {
        name: "乌达里家酱蟹 (Odarijip Myeongdong)",
        query: "Odarijip Ganjang Gejang, Myeongdong 8na-gil 28, Jung-gu, Seoul, South Korea",
        type: "明洞人气酱油生腌花蟹馆",
        price: "人均¥180–240",
        priceCny: 210,
        note: "满黄爆膏的韩国“米饭小偷”生腌母梭子蟹，拌进飞鱼籽海苔紫菜饭鲜甜无敌",
        lat: 37.5612,
        lng: 126.9845
      },
      {
        name: "明洞饺子 (Myeongdong Kyoja 本店)",
        query: "Myeongdong Kyoja Main Store, Myeongdong 10-gil 29, Jung-gu, Seoul, South Korea",
        type: "1966年米其林必比登刀削面",
        price: "人均¥55–75",
        priceCny: 65,
        note: "只卖四道菜却火了半个世纪，浓香蒜味泡菜配热腾腾鸡汤肉臊刀削面与薄皮蒸饺",
        lat: 37.5625,
        lng: 126.9856
      },
      {
        name: "陈玉华一只鸡 (东大门老店)",
        query: "Jin Ok-hwa Original Chicken Restaurant, Jong-ro 40ga-gil 18, Jongno-gu, Seoul, South Korea",
        type: "东大门四十年蒜蓉鸡锅传奇",
        price: "人均¥85–115",
        priceCny: 100,
        note: "整只嫩鸡配大量蒜末、年糕片与土豆在铜盆慢煮，最后下刀削面吸饱鲜浓鸡汤",
        lat: 37.5707,
        lng: 127.0058
      },
      {
        name: "金猪食堂 (Geumdwaeji Sikdang)",
        query: "Geumdwaeji Sikdang, Dasan-ro 149, Jung-gu, Seoul, South Korea",
        type: "米其林必比登炭烤五花肉",
        price: "人均¥150–210",
        priceCny: 180,
        note: "明星与食客争相排队的白瓷砖复古烤肉名馆，专人代烤带骨厚五花配英国海盐与罗勒叶",
        lat: 37.5571,
        lng: 127.0117
      }
    ]
  },
  beijing: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "北平国际青年旅舍",
        query: "Beijing Downtown Backpackers Accommodation, Nanluoguxiang, Dongcheng, Beijing, China",
        area: "南锣鼓巷老胡同核心",
        priceCny: 220,
        priceHint: "约¥160–320",
        note: "老北京四合院情调背包客传奇，出门即南锣鼓巷与什刹海，院内氛围松弛友好",
        lat: 39.9369,
        lng: 116.4032
      },
      {
        tier: "舒适/连锁",
        name: "全季酒店 (北京东四地铁站店)",
        query: "全季酒店 北京东四地铁站店, Dongcheng, Beijing, China",
        area: "东四 5/6 号线交汇",
        priceCny: 540,
        priceHint: "约¥420–680",
        note: "距故宫、王府井与中国美术馆骑行 10 分钟，双地铁换乘高效且房间整洁明亮",
        lat: 39.9245,
        lng: 116.4178
      },
      {
        tier: "口碑精品",
        name: "北京什刹海皮影文化主题酒店",
        query: "Shichahai Shadow Art Performance Hotel, Songshu Street, Xicheng, Beijing, China",
        area: "什刹海胡同四合院",
        priceCny: 980,
        priceHint: "约¥780–1,250",
        note: "老胡同青砖四合院改建的非遗皮影主题精品客栈，每周提供现场老艺人口技皮影演出",
        lat: 39.9382,
        lng: 116.3826
      },
      {
        tier: "口碑精品",
        name: "北京诺金酒店 (NUO Hotel Beijing)",
        query: "NUO Hotel Beijing, Jiangtai Road, Chaoyang, Beijing, China",
        area: "丽都与 798 艺术区旁",
        priceCny: 1450,
        priceHint: "约¥1,180–1,800",
        note: "以明代文人美学与曾梵志巨幅雕塑打造的东方当代艺术豪华酒店，茶室与早餐一流",
        lat: 39.9762,
        lng: 116.4914
      },
      {
        tier: "传奇奢华",
        name: "北京王府半岛酒店",
        query: "The Peninsula Beijing, 8 Goldfish Lane, Wangfujing, Beijing, China",
        area: "王府井金鱼胡同",
        priceCny: 3100,
        priceHint: "约¥2,600+",
        note: "全套房格局的京城老牌地标，传统牌楼外观与步行 15 分钟至故宫东华门的黄金区位",
        lat: 39.9154,
        lng: 116.4143
      },
      {
        tier: "传奇奢华",
        name: "颐和安缦 (Aman Summer Palace)",
        query: "Aman Summer Palace, 1 Gongmenqian Street, Haidian, Beijing, China",
        area: "颐和园东宫门紧邻",
        priceCny: 6200,
        priceHint: "约¥5,500+",
        note: "由慈禧时期迎宾古院落改建而成，住客独享私人秘径步行直入百年皇家园林颐和园",
        lat: 39.9997,
        lng: 116.2789
      }
    ],
    spots: [
      {
        name: "四季民福烤鸭店 (故宫店)",
        query: "四季民福烤鸭店 故宫店, 南池子大街11号, Dongcheng, Beijing, China",
        type: "景观看护城河脆皮烤鸭",
        price: "人均¥160–210",
        priceCny: 185,
        note: "北京超高人气果木现烤鸭，窗边位零遮挡直望故宫东华门护城河与琉璃瓦角楼",
        lat: 39.9148,
        lng: 116.4036
      },
      {
        name: "便宜坊烤鸭店 (鲜鱼口总店)",
        query: "便宜坊烤鸭店 鲜鱼口店, 前门大街, Dongcheng, Beijing, China",
        type: "1416年六百年焖炉烤鸭老字号",
        price: "人均¥150–200",
        priceCny: 175,
        note: "明永乐年间创立的焖炉烤鸭流派鼻祖，不见明火焖烤出皮酥肉嫩多汁且无烟熏味",
        lat: 39.8965,
        lng: 116.3991
      },
      {
        name: "聚宝源 (牛街总店)",
        query: "聚宝源 牛街西里, Xicheng, Beijing, China",
        type: "牛街清真铜锅涮肉顶流",
        price: "人均¥120–155",
        priceCny: 135,
        note: "老北京铜锅清汤涮肉标杆，手切鲜羊肉立盘不倒、蘸浓香二八麻酱配现烤芝麻烧饼",
        lat: 39.8842,
        lng: 116.3636
      },
      {
        name: "南门涮肉 (天坛总店)",
        query: "南门涮肉 天坛店, 永内东街东里, Dongcheng, Beijing, China",
        type: "天坛南门老北京景泰蓝小铜锅",
        price: "人均¥115–145",
        priceCny: 130,
        note: "招牌笑脸麻酱小料碗配手切鲜羊上脑，逛完天坛公园南门出园即可大快朵颐",
        lat: 39.8732,
        lng: 116.4106
      },
      {
        name: "尹三豆汁 (天坛北门总店)",
        query: "尹三豆汁, 东晓市街176号, Dongcheng, Beijing, China",
        type: "米其林必比登地道京味早点",
        price: "人均¥18–30",
        priceCny: 24,
        note: "天坛北门斜对面南城清晨烟火地标，一碗滚烫酸香豆汁儿配焦脆焦圈与辣咸菜丝",
        lat: 39.8902,
        lng: 116.4108
      },
      {
        name: "方砖厂69号炸酱面 (总店)",
        query: "方砖厂69号炸酱面, 方砖厂胡同69号, Dongcheng, Beijing, China",
        type: "鼓楼胡同米其林必比登面馆",
        price: "人均¥30–45",
        priceCny: 36,
        note: "连续多年上榜必比登的胡同小馆，五花肉丁干黄酱炸得喷香，配腊八蒜与菜码面条管续",
        lat: 39.9378,
        lng: 116.3976
      }
    ]
  },
  shanghai: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "上海老船长青年旅舍 (外滩福州路店)",
        query: "Captain Hostel Shanghai, 37 Fuzhou Road, Huangpu, Shanghai, China",
        area: "外滩福州路步行 3 分钟",
        priceCny: 220,
        priceHint: "约¥150–320",
        note: "百年历史洋楼内的外滩经典青旅，顶楼露台酒吧平价直望陆家嘴三件套璀璨夜景",
        lat: 31.2348,
        lng: 121.4882
      },
      {
        tier: "舒适/连锁",
        name: "亚朵酒店 (上海淮海中路陕西南路店)",
        query: "亚朵酒店 上海淮海中路陕西南路, Xuhui, Shanghai, China",
        area: "衡复风貌区陕西南路",
        priceCny: 580,
        priceHint: "约¥450–720",
        note: "出门即梧桐树影洋房咖啡巷与地铁 1/10/12 号线三线交汇，逛法租界最省心",
        lat: 31.2165,
        lng: 121.4589
      },
      {
        tier: "舒适/连锁",
        name: "桔子水晶酒店 (上海静安寺店)",
        query: "桔子水晶 上海静安寺, Jing'an, Shanghai, China",
        area: "静安寺商圈核心",
        priceCny: 620,
        priceHint: "约¥480–780",
        note: "2 号线直通虹桥与浦东双机场，威士忌轻奢暗调设计隔音舒适，周边独立小馆密布",
        lat: 31.2248,
        lng: 121.4457
      },
      {
        tier: "口碑精品",
        name: "上海和平饭店 (Fairmont Peace Hotel)",
        query: "Fairmont Peace Hotel, 20 Nanjing Road East, Huangpu, Shanghai, China",
        area: "外滩南京东路口",
        priceCny: 2850,
        priceHint: "约¥2,300–3,600",
        note: "1929年远东第一楼、《繁花》原型 Art Deco 传奇，八角彩玻穹顶与老年爵士乐队必赏",
        lat: 31.2400,
        lng: 121.4902
      },
      {
        tier: "传奇奢华",
        name: "上海建业里嘉佩乐酒店",
        query: "Capella Shanghai Jian Ye Li, 480 West Jianguo Road, Xuhui, Shanghai, China",
        area: "徐汇衡复历史石库门",
        priceCny: 4900,
        priceHint: "约¥4,200+",
        note: "1930年代法租界红砖石库门全独栋联排别墅改造，私密弄堂文化与顶级法式烘焙并存",
        lat: 31.2044,
        lng: 121.4519
      },
      {
        tier: "传奇奢华",
        name: "上海外滩华尔道夫酒店",
        query: "Waldorf Astoria Shanghai on the Bund, 2 Zhongshan Dong Yi Road, Huangpu, Shanghai, China",
        area: "外滩二号百年总会",
        priceCny: 3600,
        priceHint: "约¥3,100+",
        note: "前身为 1911 年上海总会大楼，完整保留传奇 34 米远东第一长吧廊吧与古董铁笼电梯",
        lat: 31.2328,
        lng: 121.4910
      }
    ],
    spots: [
      {
        name: "大壶春生煎 (四川中路店)",
        query: "大壶春 四川中路136号, Huangpu, Shanghai, China",
        type: "1932年清水派全发面生煎",
        price: "人均¥30–45",
        priceCny: 38,
        note: "老上海生煎流派代表，焦脆芝麻底配紧实鲜肉馅，必搭一碗滚烫鲜香咖喱牛肉粉丝汤",
        lat: 31.2336,
        lng: 121.4878
      },
      {
        name: "莱莱小笼 (天津路总店)",
        query: "莱莱小笼 天津路506号, Huangpu, Shanghai, China",
        type: "米其林必比登现拆蟹粉小笼",
        price: "人均¥55–85",
        priceCny: 70,
        note: "人民广场北侧人气老馆，手工现拆纯蟹粉小笼汤汁金黄鲜甜，配姜丝香醋与炸猪排",
        lat: 31.2367,
        lng: 121.4773
      },
      {
        name: "兰心餐厅 (进贤路老店)",
        query: "兰心餐厅 进贤路130号, Huangpu, Shanghai, China",
        type: "三十余年海派弄堂本帮菜",
        price: "人均¥110–155",
        priceCny: 130,
        note: "进贤路仅数张方桌的家常本帮传奇，浓油赤酱红烧肉、油爆虾与酒香草头甜鲜醇厚",
        lat: 31.2211,
        lng: 121.4596
      },
      {
        name: "老吉士酒家 (天平路总店)",
        query: "老吉士酒家 天平路41号, Xuhui, Shanghai, China",
        type: "徐汇经典海派本帮名馆",
        price: "人均¥160–220",
        priceCny: 190,
        note: "上海滩名流与老饕追捧近三十年的老店，外婆红烧肉、蟹粉豆腐与清炒河虾仁水准极稳",
        lat: 31.2028,
        lng: 121.4412
      },
      {
        name: "国际饭店帆声西饼屋",
        query: "国际饭店西饼屋 黄河路28号, Huangpu, Shanghai, China",
        type: "黄河路现烤蝴蝶酥传奇",
        price: "人均¥32–64",
        priceCny: 40,
        note: "人民广场百年地标国际饭店后门窗口，现烤原味与芝士蝴蝶酥黄油焦香飘满半条黄河路",
        lat: 31.2348,
        lng: 121.4718
      },
      {
        name: "沪西老弄堂面馆 (定西路总店)",
        query: "沪西老弄堂面馆 定西路685号, Changning, Shanghai, China",
        type: "上海人气现炒浇头本帮面",
        price: "人均¥40–60",
        priceCny: 48,
        note: "浓油赤酱蛤蜊猪肝拌面与现炸金黄大排面征服无数食客，烟火气足且分量扎实",
        lat: 31.2130,
        lng: 121.4227
      }
    ]
  },
  nanjing: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "南京夫子庙国际青年旅舍",
        query: "南京夫子庙国际青年旅舍, 秦淮区平江府路, Nanjing, China",
        area: "秦淮河畔夫子庙东侧",
        priceCny: 160,
        priceHint: "约¥110–240",
        note: "背靠秦淮河画舫的老牌口碑青旅，步行可达夫子庙、老门东与地铁 3 号线",
        lat: 32.0218,
        lng: 118.7916
      },
      {
        tier: "舒适/连锁",
        name: "全季酒店 (南京新街口中心店)",
        query: "全季酒店 南京新街口, 秦淮区, Nanjing, China",
        area: "新街口中华第一商圈",
        priceCny: 360,
        priceHint: "约¥280–460",
        note: "地铁 1/2 号线黄金十字枢纽，步行吃明瓦廊鸭子与锅贴，去南博与钟山一线直达",
        lat: 32.0412,
        lng: 118.7824
      },
      {
        tier: "舒适/连锁",
        name: "亚朵酒店 (南京总统府大行宫店)",
        query: "亚朵酒店 南京总统府大行宫, 玄武区, Nanjing, China",
        area: "大行宫 1912 民国街区",
        priceCny: 430,
        priceHint: "约¥340–540",
        note: "紧邻总统府、六朝博物馆与科巷美食街，2/3 号线换乘去南航、夫子庙与南京站均便捷",
        lat: 32.0439,
        lng: 118.7958
      },
      {
        tier: "口碑精品",
        name: "南京金陵饭店",
        query: "Jinling Hotel Nanjing, 2 Hanzhong Road, Xinjiekou, Nanjing, China",
        area: "新街口广场西北角",
        priceCny: 880,
        priceHint: "约¥720–1,150",
        note: "1983年建成时曾为全国第一高楼的改革开放传奇，梅苑淮扬菜与金陵大肉包享誉海内外",
        lat: 32.0430,
        lng: 118.7834
      },
      {
        tier: "口碑精品",
        name: "南京颐和公馆",
        query: "The Yihe Mansions Nanjing, 3 Jiangsu Road, Gulou, Nanjing, China",
        area: "颐和路民国公馆区",
        priceCny: 1850,
        priceHint: "约¥1,500–2,350",
        note: "26栋百年民国历史名人洋房修复而成的罗莱夏朵精品酒店，秋日梧桐黄墙美如诗画",
        lat: 32.0668,
        lng: 118.7712
      },
      {
        tier: "传奇奢华",
        name: "南京丽思卡尔顿酒店",
        query: "The Ritz-Carlton Nanjing, 18 Zhongshan Road, Xuanwu, Nanjing, China",
        area: "新街口德基广场二期高层",
        priceCny: 2250,
        priceHint: "约¥1,900+",
        note: "云端 38 至 62 层俯瞰紫金山与玄武湖全景，复古东方格调配品宁府顶级金陵菜",
        lat: 32.0448,
        lng: 118.7852
      }
    ],
    spots: [
      {
        name: "金宏兴鸭子店 (明瓦廊总店)",
        query: "金宏兴鸭子店, 明瓦廊5号, Qinhuai, Nanjing, China",
        type: "南京人排队斩烤鸭传奇",
        price: "人均¥35–55",
        priceCny: 42,
        note: "新街口明瓦廊必打卡老铺，刚出炉脆皮烤鸭淋上灵魂微甜红卤汁，配桂花盐水鸭绝佳",
        lat: 32.0379,
        lng: 118.7827
      },
      {
        name: "章云板鸭 (升州路老店)",
        query: "章云板鸭, 升州路236号, Qinhuai, Nanjing, China",
        type: "老城南百年盐水鸭与烤鸭铺",
        price: "人均¥35–55",
        priceCny: 45,
        note: "评事街旁人气极旺的老字号，皮白肉嫩咸鲜清香的盐水鸭与现斩烤鸭是南京人家宴标配",
        lat: 32.0252,
        lng: 118.7784
      },
      {
        name: "李记清真馆 (打钉巷老店)",
        query: "李记清真馆, 打钉巷1号, Qinhuai, Nanjing, China",
        type: "评事街金黄牛肉锅贴之王",
        price: "人均¥22–35",
        priceCny: 28,
        note: "老城南清真老铺，菜籽油猛煎出的月牙形金黄酥脆牛肉锅贴一口爆鲜甜肉汁，配牛肉馄饨",
        lat: 32.0268,
        lng: 118.7798
      },
      {
        name: "芳婆糕团店 (王府大街总店)",
        query: "芳婆糕团店, 王府大街50号, Qinhuai, Nanjing, China",
        type: "南京国民碳水早点老店",
        price: "人均¥18–30",
        priceCny: 24,
        note: "清晨排队的糯米乌饭团加老油条咸蛋黄肉松、酒酿赤豆元宵与桂花糖芋苗治愈感拉满",
        lat: 32.0363,
        lng: 118.7810
      },
      {
        name: "科巷美食街 (陶记藕饼与鸿福面馆)",
        query: "科巷, 秦淮区, Nanjing, China",
        type: "大行宫本地烟火美食长街",
        price: "人均¥25–55",
        priceCny: 38,
        note: "藏在市中心菜场边的南京美食宝库，陶记德州扒鸡炸藕饼、许阿姨糕团与老卤面一路吃",
        lat: 32.0407,
        lng: 118.7951
      },
      {
        name: "南京大牌档 (狮子桥旗舰店)",
        query: "南京大牌档 狮子桥, 湖南路狮子桥2号, Gulou, Nanjing, China",
        type: "金陵小吃集大成评弹茶楼",
        price: "人均¥75–105",
        priceCny: 90,
        note: "青砖红灯笼配苏州评弹，一站式尝遍民国美龄粥、天王烤鸭包、古法糖芋苗与盐水鸭",
        lat: 32.0717,
        lng: 118.7824
      }
    ]
  },
  guangzhou: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "广州东山湖国际青年旅舍",
        query: "广州东山湖青年旅舍, 越秀区东山口, Guangzhou, China",
        area: "东山口越秀文艺圈",
        priceCny: 170,
        priceHint: "约¥120–250",
        note: "毗邻民国红砖洋房东山口与东山湖公园，地铁直通北京路、陈家祠与珠江新城",
        lat: 23.1185,
        lng: 113.2934
      },
      {
        tier: "舒适/连锁",
        name: "亚朵酒店 (广州北京路公园前地铁站店)",
        query: "亚朵酒店 广州公园前, 越秀区, Guangzhou, China",
        area: "公园前 1/2 号线核心",
        priceCny: 420,
        priceHint: "约¥340–520",
        note: "向西两站吃尽西关老字号早茶，向东直达珠江新城与广州塔，老城出行最稳妥折中位",
        lat: 23.1264,
        lng: 113.2646
      },
      {
        tier: "舒适/连锁",
        name: "全季酒店 (广州东山口地铁站店)",
        query: "全季酒店 广州东山口, 越秀区农林下路, Guangzhou, China",
        area: "东山口庙前直街旁",
        priceCny: 390,
        priceHint: "约¥310–490",
        note: "步行即达东山口红砖小洋楼、独立咖啡馆与潮牌买手店，闹中取静交通顺畅",
        lat: 23.1259,
        lng: 113.2962
      },
      {
        tier: "口碑精品",
        name: "广州白天鹅宾馆",
        query: "White Swan Hotel Guangzhou, 1 Shamian South Street, Liwan, Guangzhou, China",
        area: "沙面岛白鹅潭珠江畔",
        priceCny: 1380,
        priceHint: "约¥1,100–1,750",
        note: "1983年霍英东投资建成的中国第一家五星传奇，“故乡水”假山瀑布中庭与玉堂春暖封神",
        lat: 23.1066,
        lng: 113.2414
      },
      {
        tier: "传奇奢华",
        name: "广州瑰丽酒店 (Rosewood Guangzhou)",
        query: "Rosewood Guangzhou, 6 Zhujiang East Road, Tianhe, Guangzhou, China",
        area: "珠江新城周大福东塔顶层",
        priceCny: 2850,
        priceHint: "约¥2,400+",
        note: "傲踞 95 至 108 层的全球最高奢华酒店之一，推窗平视小蛮腰塔尖与珠江夜景",
        lat: 23.1194,
        lng: 113.3282
      },
      {
        tier: "传奇奢华",
        name: "广州四季酒店 (Four Seasons Hotel Guangzhou)",
        query: "Four Seasons Hotel Guangzhou, 5 Zhujiang West Road, Tianhe, Guangzhou, China",
        area: "珠江新城西塔 IFC 云端",
        priceCny: 2650,
        priceHint: "约¥2,200+",
        note: "70层空中中庭震撼直通 100 层穹顶，云端恒温无边泳池正对广州塔全景",
        lat: 23.1180,
        lng: 113.3235
      }
    ],
    spots: [
      {
        name: "白天鹅宾馆·玉堂春暖",
        query: "玉堂春暖 白天鹅宾馆, 沙面南街1号, Liwan, Guangzhou, China",
        type: "米其林一星岭南早茶殿堂",
        price: "人均¥220–320",
        priceCny: 265,
        note: "广州粤菜与早茶天花板，白切葵花鸡、手工榄仁沙琪玛、羊城鲜虾饺与伊比利亚叉烧极绝",
        lat: 23.1067,
        lng: 113.2415
      },
      {
        name: "陶陶居酒家 (第十甫路百年总店)",
        query: "陶陶居 第十甫路20号, Liwan, Guangzhou, China",
        type: "1880年西关百年茶楼总舵",
        price: "人均¥95–140",
        priceCny: 115,
        note: "康有为亲题金字招牌，琉璃满洲窗老茶楼内叹大虾饺、酥皮水牛奶菠萝包与冰镇咕噜肉",
        lat: 23.1157,
        lng: 113.2458
      },
      {
        name: "泮溪酒家 (荔湾湖园林总店)",
        query: "泮溪酒家, 龙津西路151号, Liwan, Guangzhou, China",
        type: "1947年中国最大岭南园林茶楼",
        price: "人均¥90–135",
        priceCny: 110,
        note: "曲桥水榭临荔湾湖而建，一边赏岭南水乡荷塘一边吃绿茵白兔饺与马蹄糕最写意",
        lat: 23.1223,
        lng: 113.2356
      },
      {
        name: "惠食佳 (滨江大公馆店)",
        query: "惠食佳 滨江大公馆, 滨江西路172号, Haizhu, Guangzhou, China",
        type: "米其林一星广式啫啫煲传奇",
        price: "人均¥160–230",
        priceCny: 195,
        note: "高温瓦煲猛火激发出极致镬气，黄鳝啫啫煲、椒盐富贵虾与姜撞奶冰淇淋每桌必点",
        lat: 23.1095,
        lng: 113.2610
      },
      {
        name: "珍珍小食店 (西华路总店)",
        query: "珍珍小食店, 西华路183号, Liwan, Guangzhou, China",
        type: "西华路老西关牛腩猪肠粉王",
        price: "人均¥25–40",
        priceCny: 32,
        note: "食在广州的市井烟火缩影，软烂柱侯牛腩啫啫珍珠肠粉与猪手面从早排到深夜",
        lat: 23.1332,
        lng: 113.2494
      },
      {
        name: "陈添记鱼皮 (宝华路十五甫三巷)",
        query: "陈添记鱼皮, 宝华路十五甫三巷, Liwan, Guangzhou, China",
        type: "四十余年西关凉拌爽鱼皮",
        price: "人均¥28–45",
        priceCny: 35,
        note: "只卖祖传爽鱼皮、传统艇仔粥与豉油王蒸猪肠粉三样小吃，脆嫩冰爽花生葱香满分",
        lat: 23.1173,
        lng: 113.2435
      }
    ]
  },
  xian: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "西安湘子门国际青年旅舍",
        query: "Xi'an Xiangzimen Youth Hostel, 16 Xiangzimiao Street, Beilin, Xi'an, China",
        area: "永宁门南城墙内湘子庙街",
        priceCny: 170,
        priceHint: "约¥110–250",
        note: "明清古建青砖大院改造的西安青旅活化石，步行 3 分钟登南门城墙、逛碑林与德福巷",
        lat: 34.2543,
        lng: 108.9441
      },
      {
        tier: "舒适/连锁",
        name: "亚朵酒店 (西安南门永宁门地铁站店)",
        query: "亚朵酒店 西安永宁门南门, Beilin, Xi'an, China",
        area: "永宁门 2 号线中轴核心",
        priceCny: 410,
        priceHint: "约¥320–520",
        note: "2 号线零换乘直通西安北高铁站与大雁塔，出酒店即明代南城墙夜景与 SKP 商圈",
        lat: 34.2508,
        lng: 108.9469
      },
      {
        tier: "口碑精品",
        name: "西安索菲特传奇酒店",
        query: "Sofitel Legend Peoples Grand Hotel Xian, 319 Dongxin Street, Xincheng, Xi'an, China",
        area: "城墙内人民大厦花园",
        priceCny: 1480,
        priceHint: "约¥1,180–1,850",
        note: "1953年建成的中苏混合建筑史诗级国宾馆，大堂自带私家博物馆与静谧古树草坪",
        lat: 34.2654,
        lng: 108.9602
      },
      {
        tier: "口碑精品",
        name: "西安 W 酒店",
        query: "W Xi'an, 333 Qujiang Chi East Road, Yanta, Xi'an, China",
        area: "曲江池遗址公园湖畔",
        priceCny: 1580,
        priceHint: "约¥1,250–1,950",
        note: "亚洲最大 W 酒店，将大唐盛世迷宫、兵马俑霓虹与曲江池湖景化作赛博盛唐美学",
        lat: 34.1986,
        lng: 108.9835
      },
      {
        tier: "口碑精品",
        name: "西安盛美利亚酒店",
        query: "Gran Melia Xian, 1666 Qujiangchi West Road, Yanta, Xi'an, China",
        area: "大唐芙蓉园与曲江池旁",
        priceCny: 1180,
        priceHint: "约¥920–1,480",
        note: "典雅汉唐庭院风西班牙顶奢品牌，步行可达大唐不夜城与大雁塔音乐喷泉",
        lat: 34.2039,
        lng: 108.9722
      },
      {
        tier: "传奇奢华",
        name: "西安丽思卡尔顿酒店",
        query: "The Ritz-Carlton Xi'an, 50 Keji Er Road, Yanta, Xi'an, China",
        area: "高新区中大国际核心",
        priceCny: 1950,
        priceHint: "约¥1,650+",
        note: "全城硬件、泳池水疗与服务天花板，将长安城坊棋盘意象融入现代云端奢华空间",
        lat: 34.2286,
        lng: 108.8878
      }
    ],
    spots: [
      {
        name: "刘信牛羊肉泡馍小炒 (洒金桥老店)",
        query: "刘信牛羊肉泡馍小炒, 洒金桥129号, Lianhu, Xi'an, China",
        type: "洒金桥本地人气小炒泡馍王",
        price: "人均¥32–45",
        priceCny: 38,
        note: "避开北院门游客店必钻洒金桥，自己掰馍下锅猛火炒出酸辣油香浓厚的羊肉小炒泡馍",
        lat: 34.2673,
        lng: 108.9369
      },
      {
        name: "定家小酥肉 (大皮院总店)",
        query: "定家小酥肉, 大皮院西口223号, Lianhu, Xi'an, China",
        type: "大皮院三十年牛肉小酥肉传奇",
        price: "人均¥32–45",
        priceCny: 36,
        note: "大块黄牛肉裹薄糊炸后再上笼蒸透，淋一勺滚烫泼辣子浇在米饭上配冰峰汽水绝了",
        lat: 34.2646,
        lng: 108.9396
      },
      {
        name: "子午路张记肉夹馍 (翠华路总店)",
        query: "子午路张记肉夹馍 翠华路, Yanta, Xi'an, China",
        type: "陕历博旁老牌腊汁肉夹馍王",
        price: "人均¥22–35",
        priceCny: 26,
        note: "碳炉现打白吉馍层层焦脆掉渣，塞满肥瘦相间老汤腊汁肉，配丸子汤凉皮组成三秦套餐",
        lat: 34.2230,
        lng: 108.9531
      },
      {
        name: "秦豫肉夹馍 (东木头市总店)",
        query: "秦豫肉夹馍, 东木头市19号, Beilin, Xi'an, China",
        type: "四十年清晨排队老陕肉夹馍",
        price: "人均¥22–32",
        priceCny: 26,
        note: "城墙内只开早午市的老字号，馍壳格外酥脆、腊汁卤肉香浓扎实，配粉丝汤极满足",
        lat: 34.2581,
        lng: 108.9499
      },
      {
        name: "马二酸汤水饺 (洒金桥老店)",
        query: "马二酸汤水饺, 洒金桥131号, Lianhu, Xi'an, China",
        type: "洒金桥四十载牛肉韭黄饺",
        price: "人均¥22–32",
        priceCny: 26,
        note: "现包牛肉韭黄饺子浮在芝麻香菜虾皮红油酸汤里，酸香开胃一碗解腻",
        lat: 34.2674,
        lng: 108.9368
      },
      {
        name: "醉长安 (钟楼书院门店)",
        query: "醉长安 书院门, 碑林区书院门56号, Xi'an, China",
        type: "明城墙脚口碑传统陕菜馆",
        price: "人均¥85–120",
        priceCny: 100,
        note: "外酥里嫩长安葫芦鸡、妙笔生花毛笔酥与桂花稠酒一网打尽，古风庭院氛围舒适",
        lat: 34.2535,
        lng: 108.9488
      }
    ]
  },
  chengdu: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "成都瓦当瓦舍旅行酒店 (春熙路太古里店)",
        query: "瓦当瓦舍 成都春熙路太古里, Jinjiang, Chengdu, China",
        area: "太古里大慈寺北侧",
        priceCny: 230,
        priceHint: "约¥160–330",
        note: "融合川西竹影与现代社交美学的高颜值设计青旅酒店，下楼即地铁与苍蝇馆子",
        lat: 30.6548,
        lng: 104.0837
      },
      {
        tier: "舒适/连锁",
        name: "亚朵酒店 (成都玉林芳草街店)",
        query: "亚朵酒店 成都玉林, Wuhou, Chengdu, China",
        area: "玉林社区烟火核心",
        priceCny: 390,
        priceHint: "约¥300–490",
        note: "深入成都最具生活松弛感的玉林片区，步行可达小酒馆、菜市场与社区老火锅",
        lat: 30.6305,
        lng: 104.0604
      },
      {
        tier: "口碑精品",
        name: "成都博舍 (The Temple House)",
        query: "The Temple House Chengdu, 81 Bitieshi Street, Jinjiang, Chengdu, China",
        area: "太古里大慈寺旁",
        priceCny: 2650,
        priceHint: "约¥2,200–3,200",
        note: "太古居舍系列中国旗舰，清代百年笔帖式青砖院落与竹影水池及极简塔楼浑然天成",
        lat: 30.6531,
        lng: 104.0833
      },
      {
        tier: "口碑精品",
        name: "成都尼依格罗酒店 (Niccolo Chengdu)",
        query: "Niccolo Chengdu, IFS Tower 3, Hongxing Road, Jinjiang, Chengdu, China",
        area: "春熙路 IFS 爬墙熊猫楼上",
        priceCny: 1680,
        priceHint: "约¥1,380–2,050",
        note: "春熙路地标绝对心脏，电梯直下太古里与景区直通车点，摩登艺术设计格调在线",
        lat: 30.6552,
        lng: 104.0807
      },
      {
        tier: "传奇奢华",
        name: "成都钓鱼台精品酒店",
        query: "Diaoyutai Boutique Hotel Chengdu, 38-39 Kuan Alley, Qingyang, Chengdu, China",
        area: "宽窄巷子院落内",
        priceCny: 2350,
        priceHint: "约¥1,950+",
        note: "法式设计大师将两座三百年川西青瓦四合院演绎出东方皇家礼遇与私密静谧院境",
        lat: 30.6641,
        lng: 104.0531
      },
      {
        tier: "传奇奢华",
        name: "成都华尔道夫酒店",
        query: "Waldorf Astoria Chengdu, 1199 Tianfu Avenue North, Wuhou, Chengdu, China",
        area: "城南金融城云端",
        priceCny: 2150,
        priceHint: "约¥1,800+",
        note: "50层空中大堂与标志性铜钟落地窗视野开阔，硬件奢阔堪称城南现代商务奢华标杆",
        lat: 30.5792,
        lng: 104.0672
      }
    ],
    spots: [
      {
        name: "人民公园鹤鸣茶社",
        query: "鹤鸣茶社 人民公园, 青羊区祠堂街9号, Chengdu, China",
        type: "1923年百年竹椅盖碗茶社",
        price: "人均¥25–45",
        priceCny: 32,
        note: "成都松弛生活哲学的活化石，湖畔竹椅上捧一碗碧潭飘雪晒太阳、听采耳铃声配钟水饺",
        lat: 30.6581,
        lng: 104.0566
      },
      {
        name: "陈麻婆豆腐 (骡马市总店)",
        query: "陈麻婆豆腐 骡马市总店, 西玉龙街197号, Qingyang, Chengdu, China",
        type: "1862年同治年间川菜中华老字号",
        price: "人均¥65–95",
        priceCny: 80,
        note: "麻婆豆腐发源地，正宗郫县豆瓣与汉源花椒烹出“麻辣烫香酥嫩鲜活”八字真诀",
        lat: 30.6657,
        lng: 104.0677
      },
      {
        name: "盘飧市 (华兴街老店)",
        query: "盘飧市, 华兴街62号, Jinjiang, Chengdu, China",
        type: "1925年百年川卤与老派川菜",
        price: "人均¥70–105",
        priceCny: 88,
        note: "春熙路旁近百年历史老店，老卤排骨、卤鸭舌配荔枝味宫保鸡丁与鱼香肉丝极其地道",
        lat: 30.6596,
        lng: 104.0757
      },
      {
        name: "冒椒火辣 (奎星楼街总店)",
        query: "冒椒火辣 奎星楼街33号, Qingyang, Chengdu, China",
        type: "奎星楼人气冷锅串串与兔腰",
        price: "人均¥65–95",
        priceCny: 78,
        note: "成都现象级排队小馆，爆浆兔腰、麻辣小土豆、农家小酥肉与红油冷锅串串满口鲜香",
        lat: 30.6673,
        lng: 104.0528
      },
      {
        name: "玉林综合市场",
        query: "玉林综合市场, 武侯区玉林西路, Chengdu, China",
        type: "老成都烟火菜场与美食集群",
        price: "人均¥35–65",
        priceCny: 48,
        note: "王妈手撕烤兔、现炸糖油果子、甜皮鸭、蛋烘糕与本地豆花藏满整个街区",
        lat: 30.6295,
        lng: 104.0596
      },
      {
        name: "洞子口张老二凉粉 (文殊院老店)",
        query: "洞子口张老二凉粉, 文殊院街39号, Qingyang, Chengdu, China",
        type: "百年甜水面与黄凉粉老铺",
        price: "人均¥18–30",
        priceCny: 24,
        note: "逛完文殊院必吃，粗韧如筷的手工甜水面裹复制红酱油、芝麻与红油，复合味觉封神",
        lat: 30.6746,
        lng: 104.0725
      }
    ]
  },
  chongqing: {
    hotels: [
      {
        tier: "经济/青旅",
        name: "重庆瓦舍国际青年旅舍 (较场口解放碑店)",
        query: "重庆瓦舍青年旅舍, 渝中区较场口, Chongqing, China",
        area: "较场口与十八梯旁",
        priceCny: 160,
        priceHint: "约¥110–240",
        note: "渝中半岛魔幻核心高分青旅，下楼即轨道 1/2 号线与通宵江湖菜烧烤摊",
        lat: 29.5535,
        lng: 106.5746
      },
      {
        tier: "舒适/连锁",
        name: "亚朵酒店 (重庆解放碑步行街店)",
        query: "亚朵酒店 重庆解放碑, 渝中区, Chongqing, China",
        area: "解放碑商圈核心",
        priceCny: 410,
        priceHint: "约¥320–520",
        note: "独立高速电梯告别重庆网红楼等梯烦恼，步行覆盖解放碑、洪崖洞与长江索道",
        lat: 29.5579,
        lng: 106.5774
      },
      {
        tier: "舒适/连锁",
        name: "全季酒店 (重庆大坪时代天街店)",
        query: "全季酒店 重庆大坪时代天街, 渝中区大坪, Chongqing, China",
        area: "大坪 1/2 号线枢纽",
        priceCny: 320,
        priceHint: "约¥240–420",
        note: "避开解放碑极度拥堵的高性价比中转点，坐 2 号线三站穿楼李子坝、四站鹅岭二厂",
        lat: 29.5382,
        lng: 106.5174
      },
      {
        tier: "口碑精品",
        name: "重庆来福士洲际酒店",
        query: "InterContinental Chongqing Raffles City, 2 Changjiang Binjiang Road, Yuzhong, Chongqing, China",
        area: "朝天门两江交汇 250 米高空",
        priceCny: 1680,
        priceHint: "约¥1,350–2,100",
        note: "横跨四座摩天塔顶 250 米横向水晶连廊的赛博地标，俯瞰长江嘉陵江泾渭分明汇流",
        lat: 29.5663,
        lng: 106.5872
      },
      {
        tier: "口碑精品",
        name: "重庆丽晶酒店 (Regent Chongqing)",
        query: "Regent Chongqing, 66 Jinshamen Road, Jiangbei, Chongqing, China",
        area: "江北嘴两江交汇正对面",
        priceCny: 1750,
        priceHint: "约¥1,400–2,200",
        note: "公认重庆夜景第一机位，临江大浴缸零遮挡正对洪崖洞亮灯、千厮门大桥与渝中半岛",
        lat: 29.5701,
        lng: 106.5786
      },
      {
        tier: "传奇奢华",
        name: "重庆尼依格罗酒店 (Niccolo Chongqing)",
        query: "Niccolo Chongqing, IFS Tower 1, Jiangbeizui, Jiangbei, Chongqing, China",
        area: "江北嘴国金中心 62 层",
        priceCny: 1950,
        priceHint: "约¥1,600+",
        note: "傲立 300 米云端俯瞰整个 8D 山城灯海，天际酒廊与无边景观恒温泳池出片封神",
        lat: 29.5736,
        lng: 106.5754
      }
    ],
    spots: [
      {
        name: "花市豌杂面 (民生路总店)",
        query: "花市豌杂面, 渝中区民生路9号, Chongqing, China",
        type: "较场口人气国民豌杂小面",
        price: "人均¥16–24",
        priceCny: 20,
        note: "麻辣鲜香海椒油拌耙糯沙沙豌豆与酱香杂酱，配一碗清爽煎蛋汤唤醒山城早晨",
        lat: 29.5553,
        lng: 106.5742
      },
      {
        name: "梯坎小面 (解放碑老摊)",
        query: "梯坎小面, 渝中区沧白路, Chongqing, China",
        type: "重庆经典板凳小面传奇",
        price: "人均¥14–22",
        priceCny: 18,
        note: "高塑料凳当桌、矮板凳当椅坐在山城石梯边嗦一口滚烫麻辣碱水面，极致地道体验",
        lat: 29.5612,
        lng: 106.5798
      },
      {
        name: "瓜西西火锅 (解放碑居民楼老店)",
        query: "瓜西西火锅, 渝中区民生路, Chongqing, China",
        type: "社区九宫格牛油老火锅",
        price: "人均¥85–120",
        priceCny: 100,
        note: "醇厚牛油老锅底越煮越香，手切嫩牛肉、屠场水牛毛肚、耙鸡爪配冰沙汤圆绝配",
        lat: 29.5558,
        lng: 106.5731
      },
      {
        name: "戴家巷崖壁老街",
        query: "戴家巷, 渝中区临江门, Chongqing, China",
        type: "嘉陵江悬崖步道与咖啡小馆",
        price: "人均¥35–75",
        priceCny: 55,
        note: "紧挨洪崖洞西侧的 60 米悬崖旧改街区，避开人海喝手冲咖啡、吃豆花面拍千厮门大桥",
        lat: 29.5619,
        lng: 106.5762
      },
      {
        name: "观音桥好吃街",
        query: "观音桥好吃街, 江北区观音桥步行街, Chongqing, China",
        type: "全城最旺夜宵碳水江湖",
        price: "人均¥35–65",
        priceCny: 48,
        note: "比八一街更受本地年轻人欢迎的宵夜狂欢地，烤苕皮、丁家坡洋芋、冰粉与烤脑花齐聚",
        lat: 29.5742,
        lng: 106.5318
      },
      {
        name: "杨记隆府 (解放碑总店)",
        query: "杨记隆府, 渝中区临江支路32号, Chongqing, China",
        type: "民国风情重口味江湖菜馆",
        price: "人均¥95–135",
        priceCny: 115,
        note: "重庆江湖菜老派招牌，满满辣椒山的江湖辣子鸡、霸王兔、大麻圆与红糖阴米粥超下饭",
        lat: 29.5600,
        lng: 106.5758
      }
    ]
  },
  hongkong: {
    hotels: [
      { tier: "经济/青旅", name: "YHA 美荷楼青年旅舍", query: "YHA Mei Ho House Youth Hostel, Sham Shui Po, Hong Kong", area: "深水埗石硖尾", priceCny: 420, priceHint: "约¥320–560", note: "香港首批公屋活化改建的二级历史建筑，自带免费生活馆与地道旧区烟火气", lat: 22.3338, lng: 114.1636 },
      { tier: "舒适/连锁", name: "登台酒店 (Hotel Stage)", query: "Hotel Stage, 1 Chi Wo Street, Jordan, Hong Kong", area: "佐敦与油麻地", priceCny: 1050, priceHint: "约¥850–1,350", note: "极具文艺气质的港式精品设计馆，自带书店与清吧，步行达庙街与高铁西九龙站", lat: 22.3067, lng: 114.1722 },
      { tier: "口碑精品", name: "香港逸东酒店 (Eaton HK)", query: "Eaton HK, 380 Nathan Road, Jordan, Hong Kong", area: "佐敦弥敦道", priceCny: 1280, priceHint: "约¥1,050–1,600", note: "黑胶电台、爵士酒吧与米其林一星逸东轩并存的九龙文化地标酒店", lat: 22.3081, lng: 114.1717 },
      { tier: "传奇奢华", name: "香港半岛酒店 (The Peninsula Hong Kong)", query: "The Peninsula Hong Kong, Salisbury Road, Tsim Sha Tsui, Hong Kong", area: "尖沙咀梳士巴利道", priceCny: 5400, priceHint: "约¥4,600+", note: "1928年开业的远东贵妇，劳斯莱斯车队与大堂经典英式下午茶闻名全球", lat: 22.2951, lng: 114.1718 },
      { tier: "传奇奢华", name: "香港瑰丽酒店 (Rosewood Hong Kong)", query: "Rosewood Hong Kong, Victoria Dockside, Tsim Sha Tsui, Hong Kong", area: "尖沙咀维港海滨", priceCny: 5800, priceHint: "约¥5,000+", note: "季裕堂操刀的维港新派奢华标杆，无边际泳池与高空港景套房冠绝九龙", lat: 22.2944, lng: 114.1757 }
    ],
    spots: [
      { name: "兰芳园 (中环老店)", query: "Lan Fong Yuen, 2 Gage Street, Central, Hong Kong", type: "丝袜奶茶始祖大排档", price: "人均HK$60–90", priceCny: 70, note: "1952年开业的中环结志街老档，招牌丝袜奶茶、葱油鸡扒捞丁与西多士必点", lat: 22.2827, lng: 114.1538 },
      { name: "澳洲牛奶公司", query: "Australia Dairy Company, 47 Parkes Street, Jordan, Hong Kong", type: "传奇光速炒蛋茶餐厅", price: "人均HK$60–85", priceCny: 68, note: "佐敦白加士街传奇，滑如布丁的炒蛋多士配蛋白炖鲜牛奶，翻台效率堪称奇观", lat: 22.3046, lng: 114.1704 },
      { name: "甘牌烧鹅", query: "Kam's Roast Goose, 226 Hennessy Road, Wan Chai, Hong Kong", type: "米其林一星老牌烧味", price: "人均HK$120–180", priceCny: 138, note: "湾仔轩尼诗道常年排队名店，皮脆肉嫩的烧鹅濑粉与肥浓叉烧水平极稳", lat: 22.2778, lng: 114.1753 },
      { name: "麦文记面家", query: "Mak Man Kee Noodle Shop, 51 Parkes Street, Jordan, Hong Kong", type: "六十余年全虾云吞老字号", price: "人均HK$65–95", priceCny: 72, note: "就在澳牛隔壁，坚持全手工虎虾鲜云吞与弹牙竹升银丝面，南乳猪手同样一绝", lat: 22.3047, lng: 114.1704 },
      { name: "合益泰小食", query: "Hop Yik Tai, 121 Kweilin Street, Sham Shui Po, Hong Kong", type: "米其林街头肠粉名摊", price: "人均HK$25–45", priceCny: 32, note: "深水埗桂林街平民传奇，米浆滑嫩的猪肠粉浇满混酱（甜酱麻酱花生酱）与芝麻", lat: 22.3302, lng: 114.1623 }
    ]
  },
  taipei: {
    hotels: [
      { tier: "经济/青旅", name: "漫步旅店 (Meander Taipei)", query: "Meander Taipei Hostel, Chengdu Road, Wanhua, Taipei, Taiwan", area: "西门町西侧", priceCny: 280, priceHint: "约¥200–380", note: "西门町高分口碑设计青旅，公共交谊厅宽敞且定期组织免费老城导览", lat: 25.0439, lng: 121.5015 },
      { tier: "舒适/连锁", name: "夹脚拖的家 (Flip Flop Hostel Garden)", query: "Flip Flop Hostel Garden, Chang'an West Road, Taipei, Taiwan", area: "台北车站与中山圈", priceCny: 360, priceHint: "约¥260–480", note: "紧邻当代艺术馆与京站转运站，老宅天井挑高明净，兼顾青旅床位与独立双人房", lat: 25.0504, lng: 121.5194 },
      { tier: "口碑精品", name: "诚品行旅 (eslite hotel)", query: "eslite hotel, 98 Yanchang Road, Xinyi, Taipei, Taiwan", area: "松山文创园区", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "伊东丰雄建筑内的书香人文精品酒店，大堂五千册藏书且阳台直望台北 101", lat: 25.0445, lng: 121.5612 },
      { tier: "口碑精品", name: "金普顿大安酒店 (Kimpton Da An Hotel)", query: "Kimpton Da An Hotel, 25 Lane 27 Section 4 Ren'ai Road, Taipei, Taiwan", area: "东区仁爱路静巷", priceCny: 1880, priceHint: "约¥1,550–2,350", note: "如恩设计操刀的台北巷弄绿洲，每日傍晚免费 Social Hour 调酒氛围极佳", lat: 25.0398, lng: 121.5453 },
      { tier: "传奇奢华", name: "台北文华东方酒店 (Mandarin Oriental, Taipei)", query: "Mandarin Oriental Taipei, 158 Dunhua North Road, Taipei, Taiwan", area: "敦化北路林荫大道", priceCny: 3600, priceHint: "约¥3,100+", note: "欧式古典宫殿建筑与顶级服务标杆，雅阁粤菜与青隅下午茶皆为台北名所", lat: 25.0558, lng: 121.5484 }
    ],
    spots: [
      { name: "宁夏夜市", query: "Ningxia Night Market, Datong District, Taipei, Taiwan", type: "老台北美食密度最高夜市", price: "人均NT$200–350", priceCny: 65, note: "纯吃货导向的精华老夜市，刘芋仔蛋黄芋饼、方家鸡肉饭与猪肝荣仔一字排开", lat: 25.0559, lng: 121.5153 },
      { name: "饶河街观光夜市", query: "Raohe Street Night Market, Songshan, Taipei, Taiwan", type: "松山慈祐宫旁老牌夜市", price: "人均NT$200–350", priceCny: 65, note: "牌楼入口福州世祖胡椒饼炭烤焦香，巷内药炖排骨与陈董卤味人气不减", lat: 25.0509, lng: 121.5775 },
      { name: "鼎泰丰 (新生店)", query: "Din Tai Fung Xinsheng, Section 2 Xinyi Road, Taipei, Taiwan", type: "台湾小笼包世界名片", price: "人均NT$550–800", priceCny: 155, note: "紧邻永康街原址的旗舰堂食馆，18折小笼包、排骨蛋炒饭与元盅鸡汤水准教科书级", lat: 25.0338, lng: 121.5326 },
      { name: "林东芳牛肉面", query: "Lin Dong Fang Beef Noodles, 322 Section 2 Bade Road, Taipei, Taiwan", type: "中药清炖牛肉面老名店", price: "人均NT$240–320", priceCny: 65, note: "半筋半肉配淡雅中药清汤，一定要挖一勺桌上的秘制牛油辣酱提香，花干必点", lat: 25.0468, lng: 121.5414 },
      { name: "阜杭豆浆", query: "Fu Hang Dou Jiang, 108 Section 1 Zhongxiao East Road, Taipei, Taiwan", type: "华山市场米其林早餐传奇", price: "人均NT$120–180", priceCny: 35, note: "现贴炭炉厚烧饼夹油条与咸豆浆堪称台北早餐天花板，建议平日早 7 点前错峰", lat: 25.0442, lng: 121.5248 }
    ]
  },
  singapore: {
    hotels: [
      { tier: "经济/青旅", name: "KINN Capsule Hotel", query: "KINN Capsule Hotel, 39 South Bridge Road, Singapore", area: "克拉码头与驳船码头", priceCny: 360, priceHint: "约¥280–460", note: "极简原木风高分精品胶囊馆，步行 5 分钟直达新加坡河畔与牛车水地铁站", lat: 1.2877, lng: 103.8473 },
      { tier: "舒适/连锁", name: "Hotel Mono", query: "Hotel Mono, 18 Mosque Street, Singapore", area: "牛车水摩士街", priceCny: 880, priceHint: "约¥720–1,100", note: "六栋百年洛可可骑楼改建的黑白极简设计酒店，出地铁口 2 分钟即达", lat: 1.2837, lng: 103.8442 },
      { tier: "口碑精品", name: "PARKROYAL COLLECTION Pickering", query: "PARKROYAL COLLECTION Pickering, 3 Upper Pickering Street, Singapore", area: "芳林公园与牛车水交界", priceCny: 2150, priceHint: "约¥1,800–2,600", note: "WOHA 设计的全球绿色摩天空中花园地标，层叠热带绿植与鸟笼泳池极具未来感", lat: 1.2856, lng: 103.8462 },
      { tier: "传奇奢华", name: "新加坡莱佛士酒店 (Raffles Singapore)", query: "Raffles Singapore, 1 Beach Road, Singapore", area: "市政区美芝路", priceCny: 7200, priceHint: "约¥6,500+", note: "1887年殖民全套房国宝地标，也是新加坡司令鸡尾酒的诞生地与文学传奇圣地", lat: 1.2949, lng: 103.8545 },
      { tier: "传奇奢华", name: "滨海湾金沙酒店 (Marina Bay Sands)", query: "Marina Bay Sands, 10 Bayfront Avenue, Singapore", area: "滨海湾核心", priceCny: 4600, priceHint: "约¥3,900+", note: "住客独享 57 层全球最高空中无边际泳池，俯瞰新加坡金融区与滨海湾花园", lat: 1.2834, lng: 103.8607 }
    ],
    spots: [
      { name: "麦士威熟食中心 (Maxwell Food Centre)", query: "Maxwell Food Centre, 1 Kadayanallur Street, Singapore", type: "牛车水传奇小贩中心", price: "人均S$8–15", priceCny: 60, note: "天天海南鸡饭、老伴豆花与真真粥品齐聚，一站吃透南洋庶民饮食精髓", lat: 1.2804, lng: 103.8448 },
      { name: "老巴刹美食广场 (Lau Pa Sat)", query: "Lau Pa Sat, 18 Raffles Quay, Singapore", type: "维多利亚铸铁夜市地标", price: "人均S$12–22", priceCny: 88, note: "金融区八角铸铁古建筑，傍晚 7 点封街变身著名的沙嗲炭烤一条街", lat: 1.2806, lng: 103.8504 },
      { name: "松发肉骨茶 (新桥路老店)", query: "Song Fa Bak Kut Teh, 11 New Bridge Road, Singapore", type: "米其林必比登潮州肉骨茶", price: "人均S$18–26", priceCny: 115, note: "克拉码头老店，胡椒辛香浓郁、排骨软烂脱骨且服务员无限续加滚烫清汤", lat: 1.2890, lng: 103.8476 },
      { name: "亚坤咖椰吐司 (远东广场总店)", query: "Ya Kun Kaya Toast, 18 China Street, Far East Square, Singapore", type: "1944年国民早餐老字号", price: "人均S$6–10", priceCny: 42, note: "牛车水中国街老店，炭烤薄脆咖椰黄油吐司蘸半熟养生蛋配南洋炼乳咖啡", lat: 1.2830, lng: 103.8479 },
      { name: "珍宝海鲜 (克拉码头河畔店)", query: "JUMBO Seafood Riverside Point, 30 Merchant Road, Singapore", type: "新加坡国菜辣椒螃蟹名店", price: "人均S$75–110", priceCny: 480, note: "坐新加坡河畔吹晚风吃招牌斯里兰卡辣椒螃蟹，配炸黄金小馒头蘸酱绝配", lat: 1.2891, lng: 103.8444 }
    ]
  },
  bangkok: {
    hotels: [
      { tier: "经济/青旅", name: "The Yard Bangkok Hostel", query: "The Yard Hostel, 51 Phahonyothin 5, Ari, Bangkok, Thailand", area: "阿里区 (Ari) 绿荫社区", priceCny: 220, priceHint: "约¥160–320", note: "曼谷最受文青追捧的草坪集装箱生态青旅，藏在咖啡馆林立的阿里区静巷", lat: 13.7802, lng: 100.5426 },
      { tier: "舒适/连锁", name: "Ibis Styles Bangkok Siam", query: "Ibis Styles Bangkok Siam, Rama 1 Road, Pathum Wan, Bangkok, Thailand", area: "国家体育馆 BTS 口", priceCny: 540, priceHint: "约¥450–680", note: "下楼 1 分钟上轻轨，步行即达暹罗商圈与曼谷艺术文化中心，顶楼泳池性价比极高", lat: 13.7469, lng: 100.5293 },
      { tier: "口碑精品", name: "Sala Rattanakosin Bangkok", query: "Sala Rattanakosin Bangkok, 39 Maharat Road, Bangkok, Thailand", area: "湄南河老城河畔", priceCny: 1350, priceHint: "约¥1,100–1,750", note: "隔河正对郑王庙 (黎明寺) 的绝美落日视角，楼顶露台餐吧与河景落地窗一房难求", lat: 13.7450, lng: 100.4910 },
      { tier: "传奇奢华", name: "曼谷文华东方酒店 (Mandarin Oriental, Bangkok)", query: "Mandarin Oriental Bangkok, 48 Oriental Avenue, Bangkok, Thailand", area: "石龙军路湄南河畔", priceCny: 5200, priceHint: "约¥4,500+", note: "1876年开业的亚洲传奇酒店之王，毛姆与康拉德曾下榻的作家翼至今风华绝代", lat: 13.7235, lng: 100.5144 },
      { tier: "传奇奢华", name: "曼谷嘉佩乐酒店 (Capella Bangkok)", query: "Capella Bangkok, 300/2 Charoen Krung Road, Bangkok, Thailand", area: "石龙军路河岸庄园", priceCny: 5800, priceHint: "约¥5,000+", note: "世界五十佳酒店榜首，全河景套房与私密泳池别墅将都市度假美学推至极致", lat: 13.7049, lng: 100.5094 }
    ],
    spots: [
      { name: "耀华力路唐人街夜市 (Yaowarat Road)", query: "Yaowarat Road Chinatown, Samphanthawong, Bangkok, Thailand", type: "百年霓虹街头美食动脉", price: "人均฿200–450", priceCny: 68, note: "入夜霓虹璀璨，T&K 碳烤大头虾、林老五鱼丸粉、爆浆烤面包与燕窝摊彻夜沸腾", lat: 13.7410, lng: 100.5085 },
      { name: "鬼门炒河粉 (Thipsamai Pad Thai)", query: "Thipsamai Pad Thai, 313 Maha Chai Road, Bangkok, Thailand", type: "1966年炭火蛋包泰式炒河粉", price: "人均฿150–260", priceCny: 42, note: "老城玛哈猜路传奇老店，现榨大块果肉鲜橙汁配炭火虾油蛋皮包炒河粉极具镬气", lat: 13.7528, lng: 100.5048 },
      { name: "Jeh O Chula", query: "Jeh O Chula, 113 Soi Charat Mueang, Pathum Wan, Bangkok, Thailand", type: "朱拉隆功深夜冬阴功妈妈面", price: "人均฿300–500", priceCny: 85, note: "米其林必比登现象级宵夜档，脆皮烧肉、酸辣生腌三文鱼与海鲜妈妈面锅气十足", lat: 13.7423, lng: 100.5222 },
      { name: "Raan Jay Fai (痣姐热炒)", query: "Jay Fai, 327 Maha Chai Road, Bangkok, Thailand", type: "米其林一星街头炭火传奇", price: "人均฿1,200–1,800", priceCny: 310, note: "戴护目镜掌勺的传奇阿嬷，蟹肉满满的黄金蟹肉蛋卷与海鲜冬阴功闻名世界", lat: 13.7527, lng: 100.5047 },
      { name: "Mae Varee 芒果糯米饭", query: "Mae Varee Sweet Sticky Rice with Mango, Thong Lo, Bangkok, Thailand", type: "通罗站旁三十年甜品名店", price: "人均฿160–200", priceCny: 36, note: "严选当季香甜水仙芒配斑兰三色糯米与现熬咸椰浆，通罗夜市必带伴手甜品", lat: 13.7248, lng: 100.5790 }
    ]
  },
  newyork: {
    hotels: [
      { tier: "经济/青旅", name: "HI New York City Hostel", query: "HI New York City Hostel, 891 Amsterdam Avenue, New York, USA", area: "曼哈顿上西区", priceCny: 480, priceHint: "约¥380–650", note: "1883年红砖哥特复兴地标建筑改建，曼哈顿最正规安全且带庭院的国际青旅", lat: 40.7988, lng: -73.9667 },
      { tier: "舒适/连锁", name: "Pod 51 Hotel", query: "Pod 51 Hotel, 230 East 51st Street, New York, USA", area: "曼哈顿中城东", priceCny: 1250, priceHint: "约¥980–1,580", note: "中城黄金地段高性价比微客房，屋顶花园可仰望摩天楼群，步行可达洛克菲勒中心", lat: 40.7559, lng: -73.9693 },
      { tier: "口碑精品", name: "Arlo NoMad", query: "Arlo NoMad, 11 East 31st Street, New York, USA", area: "中城南 NoMad", priceCny: 2100, priceHint: "约¥1,650–2,600", note: "紧凑极净的落地窗城市观景房与 31 楼网红玻璃露台，帝国大厦仿佛触手可及", lat: 40.7462, lng: -73.9854 },
      { tier: "口碑精品", name: "The Ludlow Hotel", query: "The Ludlow Hotel, 180 Ludlow Street, New York, USA", area: "下东区 (Lower East Side)", priceCny: 2650, priceHint: "约¥2,200–3,200", note: "复古工业风壁炉大堂与黄铜浴缸质感绝佳，下楼即遍布下东区传奇酒吧与食肆", lat: 40.7219, lng: -73.9873 },
      { tier: "传奇奢华", name: "The Plaza Hotel", query: "The Plaza Hotel, 768 Fifth Avenue, New York, USA", area: "第五大道与中央公园南角", priceCny: 7600, priceHint: "约¥6,800+", note: "1907年法式城堡宫殿地标，《了不起的盖茨比》与无数纽约电影的永恒取景地", lat: 40.7644, lng: -73.9745 }
    ],
    spots: [
      { name: "Katz's Delicatessen", query: "Katz's Delicatessen, 205 East Houston Street, New York, USA", type: "1888年犹太烟熏牛肉三明治传奇", price: "人均$30–40", priceCny: 250, note: "下东区百年老店，现切堆叠如山的黑麦烟熏牛腩三明治配酸黄瓜，领票入场切勿弄丢", lat: 40.7222, lng: -73.9874 },
      { name: "Joe's Pizza (格林威治村总店)", query: "Joe's Pizza, 7 Carmine Street, New York, USA", type: "纽约薄脆切片披萨标杆", price: "人均$8–14", priceCny: 75, note: "1975年开业，经典芝士与意式辣香肠切片外脆内韧，深夜路过西村必来两片", lat: 40.7306, lng: -74.0021 },
      { name: "Chelsea Market (切尔西市场)", query: "Chelsea Market, 75 9th Avenue, New York, USA", type: "旧饼干厂改建美食大厅", price: "人均$20–38", priceCny: 210, note: "紧邻高线公园，Los Tacos No.1 现烤玉米卷与 Lobster Place 现蒸龙虾卷人气爆棚", lat: 40.7424, lng: -74.0061 },
      { name: "Russ & Daughters Cafe", query: "Russ & Daughters Cafe, 127 Orchard Street, New York, USA", type: "百年烟熏三文鱼贝果名店", price: "人均$25–38", priceCny: 220, note: "纽约早午餐灵魂：手工现烤贝果夹奶油奶酪、冷熏三文鱼、刺山柑与红洋葱", lat: 40.7196, lng: -73.9896 },
      { name: "Peter Luger Steak House", query: "Peter Luger Steak House, 178 Broadway, Brooklyn, New York, USA", type: "1887年布鲁克林干式熟成牛排", price: "人均$100–140", priceCny: 850, note: "威廉斯堡大桥下传奇牛排馆，滋滋作响的红屋 T 骨牛排与厚切培根（仅收现金或美国借记卡）", lat: 40.7098, lng: -73.9625 }
    ]
  },
  sydney: {
    hotels: [
      { tier: "经济/青旅", name: "Sydney Harbour YHA", query: "Sydney Harbour YHA, 110 Cumberland Street, The Rocks, Sydney, Australia", area: "岩石区考古遗址上", priceCny: 380, priceHint: "约¥280–520", note: "建于殖民时代考古遗址之上的全球顶级青旅，屋顶露台零遮挡俯瞰悉尼歌剧院与海港大桥", lat: -33.8601, lng: 151.2067 },
      { tier: "舒适/连锁", name: "The Grace Hotel Sydney", query: "The Grace Hotel, 77 York Street, Sydney, Australia", area: "CBD 市政厅与 QVB 旁", priceCny: 1180, priceHint: "约¥950–1,450", note: "1930年新哥特装饰艺术历史大楼改建，步行 3 分钟达维多利亚女王大厦与轻轨站", lat: -33.8696, lng: 151.2055 },
      { tier: "口碑精品", name: "Ovolo Woolloomooloo", query: "Ovolo Woolloomooloo, 6 Cowper Wharf Roadway, Sydney, Australia", area: "乌鲁姆鲁百年木码头", priceCny: 1950, priceHint: "约¥1,600–2,400", note: "全球最长历史木质码头改建的潮流设计酒店，步行穿过皇家植物园即达歌剧院", lat: -33.8679, lng: 151.2212 },
      { tier: "口碑精品", name: "Ace Hotel Sydney", query: "Ace Hotel Sydney, 47-53 Wentworth Avenue, Surry Hills, Sydney, Australia", area: "萨里山潮流咖啡区", priceCny: 1850, priceHint: "约¥1,500–2,300", note: "百年红砖窑厂旧址改造，大堂咖啡与屋顶 Kiln 餐厅是悉尼当代创意阶层聚点", lat: -33.8794, lng: 151.2116 },
      { tier: "传奇奢华", name: "悉尼柏悦酒店 (Park Hyatt Sydney)", query: "Park Hyatt Sydney, 7 Hickson Road, The Rocks, Sydney, Australia", area: "岩石区海湾半岛", priceCny: 7200, priceHint: "约¥6,200+", note: "全悉尼无可替代的王者机位，私人阳台平视悉尼歌剧院白帆与环形码头渡轮", lat: -33.8557, lng: 151.2096 }
    ],
    spots: [
      { name: "Sydney Fish Market (悉尼鱼市场)", query: "Sydney Fish Market, Corner Pyrmont Bridge Road and Bank Street, Sydney, Australia", type: "南半球最大海鲜市集", price: "人均A$35–65", priceCny: 230, note: "现开悉尼岩蚝、烤大鳌虾、三文鱼刺身与炸鱼薯条，坐码头边吃须防海鸥俯冲抢食", lat: -33.8732, lng: 151.1927 },
      { name: "bills Surry Hills", query: "bills Surry Hills, 359 Crown Street, Surry Hills, Sydney, Australia", type: "澳式早午餐鼻祖名店", price: "人均A$30–45", priceCny: 180, note: "乳清干酪松饼 (Ricotta Hotcakes) 配蜂巢黄油与招牌丝滑炒蛋风靡全球", lat: -33.8832, lng: 151.2143 },
      { name: "The Grounds of Alexandria", query: "The Grounds of Alexandria, 2 Huntley Street, Alexandria, Sydney, Australia", type: "复古工业花园咖啡烘焙庄园", price: "人均A$30–45", priceCny: 180, note: "旧馅饼工厂改造的绿植花艺庭院，自家烘焙澳白咖啡与手工甜点极具氛围", lat: -33.9107, lng: 151.1942 },
      { name: "Bourke Street Bakery", query: "Bourke Street Bakery, 633 Bourke Street, Surry Hills, Sydney, Australia", type: "悉尼殿堂级社区面包房", price: "人均A$12–20", priceCny: 75, note: "萨里山街角常年排队，羊肉派、焦糖布丁挞与酸种面包配澳白堪称完美早餐", lat: -33.8906, lng: 151.2138 },
      { name: "Bennelong", query: "Bennelong, Sydney Opera House, Bennelong Point, Sydney, Australia", type: "悉尼歌剧院白帆下的顶级澳餐", price: "人均A$180–240", priceCny: 1020, note: "坐在歌剧院穹顶之内品尝名厨 Peter Gilmore 演绎的顶级澳洲海鲜与牛排，需提前数周订位", lat: -33.8568, lng: 151.2153 }
    ]
  },
  chiangmai: {
    hotels: [
      { tier: "经济/青旅", name: "Stamps Backpackers", query: "Stamps Backpackers, 1/11 Chaiyapoom Road, Chiang Mai, Thailand", area: "塔佩门北侧护城河内", priceCny: 110, priceHint: "约¥80–160", note: "清迈最受独行旅人欢迎的木质胶囊青旅，干净整洁且每天组织素贴山与夜市结伴", lat: 18.7897, lng: 98.9930 },
      { tier: "舒适/连锁", name: "U Nimman Chiang Mai", query: "U Nimman Chiang Mai, 1 Nimmanhaemin Road, Chiang Mai, Thailand", area: "宁曼路一号路口", priceCny: 720, priceHint: "约¥580–920", note: "下楼即 One Nimman 文创商圈，支持 24 小时入住退房与顶楼山景无边泳池", lat: 18.8005, lng: 98.9675 },
      { tier: "口碑精品", name: "Tamarind Village", query: "Tamarind Village, 50/1 Rajdamnoen Road, Chiang Mai, Thailand", area: "古城核心周日夜市街", priceCny: 1180, priceHint: "约¥950–1,480", note: "穿过幽深竹林隧道进入百年罗望子树庭院，兰纳极简白墙建筑堪称古城避世典范", lat: 18.7885, lng: 98.9904 },
      { tier: "口碑精品", name: "Rachamankha Hotel", query: "Rachamankha, 6 Rachamankha 9, Chiang Mai, Thailand", area: "古城帕辛寺静巷", priceCny: 1680, priceHint: "约¥1,400–2,100", note: "罗莱夏朵成员，以清迈古城寺庙与中式庭院为灵感的博物馆级艺术隐世酒店", lat: 18.7866, lng: 98.9813 },
      { tier: "传奇奢华", name: "清迈四季度假酒店 (Four Seasons Resort Chiang Mai)", query: "Four Seasons Resort Chiang Mai, Mae Rim, Chiang Mai, Thailand", area: "湄林梯田山谷", priceCny: 5400, priceHint: "约¥4,600+", note: "隐于翠绿稻田与水牛耕作画卷中的泰北兰纳宫殿度假村，体验极致田园隐逸", lat: 18.9210, lng: 98.9261 }
    ],
    spots: [
      { name: "Khao Soi Khun Yai (奶奶咖喱面)", query: "Khao Soi Khun Yai, Sri Poom Road, Chiang Mai, Thailand", type: "古城北门传奇泰北金面", price: "人均฿60–90", priceCny: 16, note: "隐在寺庙大院铁皮棚下的午市限定摊，浓郁椰香咖喱汁配脆炸蛋面与酸菜极正宗", lat: 18.7955, lng: 98.9859 },
      { name: "Khao Soi Mae Sai", query: "Khao Soi Mae Sai, 29/1 Ratchaphuek Alley, Chiang Mai, Thailand", type: "米其林必比登牛肉咖喱面", price: "人均฿70–110", priceCny: 19, note: "宁曼区旁常年排队的本地人心头好，炖到入口即化的牛肉金面与泰北猪血汤必点", lat: 18.8003, lng: 98.9729 },
      { name: "Huen Muan Jai", query: "Huen Muan Jai, 24 Ratchaphuek Alley, Chiang Mai, Thailand", type: "兰纳古宅花园泰北菜名店", price: "人均฿220–360", priceCny: 60, note: "铁人料理大厨主理的传统兰纳料理，泰北开胃拼盘（香肠、炸猪皮、青辣椒酱）一盘吃全", lat: 18.7995, lng: 98.9737 },
      { name: "凤飞飞猪脚饭 (Chang Phueak Pork Leg Rice)", query: "Khao Kha Moo Chang Phueak, Manee Nopparat Road, Chiang Mai, Thailand", type: "北门夜市传奇卤猪脚", price: "人均฿60–90", priceCny: 16, note: "标志性牛仔帽老板娘主理，胶质丰盈的卤猪脚配溏心蛋与泰式蒜醋辣椒，晚市人气极旺", lat: 18.7958, lng: 98.9866 },
      { name: "Graph Cafe (古城总店)", query: "Graph Cafe, 25/1 Ratvithi Lane 1, Chiang Mai, Thailand", type: "泰北高地精品创意咖啡鼻祖", price: "人均฿110–160", priceCny: 28, note: "古城静巷里的暗调复古微咖啡馆，用泰北清莱单品豆调制的冷萃与黑炭拿铁极有记忆点", lat: 18.7905, lng: 98.9912 }
    ]
  },
  hangzhou: {
    hotels: [
      { tier: "经济/青旅", name: "杭州曼殊青旅 (四眼井)", query: "四眼井 杭州", area: "西湖西南麓虎跑四眼井", priceCny: 220, priceHint: "约¥160–320", note: "藏在满觉陇与动物园之间的桂花山村静巷，清晨步行即入太子湾与雷峰塔线", lat: 30.2216, lng: 120.1384 },
      { tier: "舒适/连锁", name: "全季酒店 (杭州西湖湖滨店)", query: "全季酒店 杭州西湖湖滨", area: "湖滨银泰与凤起路", priceCny: 460, priceHint: "约¥380–580", note: "步行 8 分钟达西湖音乐喷泉与龙翔桥地铁口，交通枢纽与逛吃兼顾", lat: 30.2564, lng: 120.1652 },
      { tier: "口碑精品", name: "杭州西湖国宾馆", query: "杭州西湖国宾馆", area: "杨公堤西湖核心半岛", priceCny: 1880, priceHint: "约¥1,500–2,400", note: "独享西湖私家湖岸线与刘庄百年江南园林，晨雾漫步丁家山看苏堤冠绝全杭", lat: 30.2422, lng: 120.1301 },
      { tier: "口碑精品", name: "杭州君悦酒店", query: "杭州君悦酒店 湖滨路", area: "湖滨路一线湖景", priceCny: 1750, priceHint: "约¥1,450–2,200", note: "西湖东岸绝版正对保俶塔与断桥，楼下湖滨28中餐厅的金字塔宝塔肉久负盛名", lat: 30.2568, lng: 120.1605 },
      { tier: "传奇奢华", name: "杭州西子湖四季酒店", query: "杭州西子湖四季酒店 灵隐路", area: "灵隐路曲院风荷旁", priceCny: 6200, priceHint: "约¥5,500+", note: "白墙黛瓦环抱静谧水景园林，乘摇橹船在雾气中用早茶并预约黑珍珠三钻金沙厅", lat: 30.2535, lng: 120.1292 }
    ],
    spots: [
      { name: "奎元馆 (解放路总店)", query: "奎元馆 解放路 杭州", type: "1867年江南面王老字号", price: "人均¥45–75", priceCny: 58, note: "片儿川（雪菜冬笋瘦肉片）与虾爆鳝面传承百余年，感受老杭州清早一碗热面", lat: 30.2512, lng: 120.1714 },
      { name: "菊英面馆 (中河南路店)", query: "菊英面馆 杭州", type: "舌尖上的杭州片儿川传奇", price: "人均¥35–55", priceCny: 42, note: "一锅一现烧的片儿川加荷包蛋、油渣与蘑菇，鲜香滚烫且带老城区市井烟火", lat: 30.2368, lng: 120.1711 },
      { name: "福缘居 (河坊街店)", query: "福缘居 河坊街 杭州", type: "杭州本地老派杭帮口碑馆", price: "人均¥95–140", priceCny: 115, note: "脆皮大肠、油淋鸡与臭豆腐煲锅气十足，是本地老饕常带外地朋友去的实在馆子", lat: 30.2414, lng: 120.1743 },
      { name: "知味观 (湖滨总店)", query: "知味观 仁和路 杭州", type: "百年杭式点心小吃大本营", price: "人均¥45–80", priceCny: 60, note: "一楼现做猫耳朵、知味小笼、定胜糕与片儿川，适合逛完西湖湖滨随手垫肚", lat: 30.2557, lng: 120.1636 },
      { name: "金沙厅 (西子湖四季酒店)", query: "金沙厅 西子湖四季酒店 杭州", type: "米其林一星与黑珍珠三钻江浙菜巅峰", price: "人均¥650–950", priceCny: 780, note: "王勇师傅主理，鲍鱼红烧肉、脆皮乳鸽与时令江南河鲜堪称江浙菜天花板，需提前预约", lat: 30.2535, lng: 120.1292 }
    ]
  },
  suzhou: {
    hotels: [
      { tier: "经济/青旅", name: "苏州浮生四季青年旅舍", query: "苏州浮生四季青年旅舍 平江路", area: "平江历史街区南口", priceCny: 180, priceHint: "约¥120–260", note: "姑苏白墙粉黛小院，步行 5 分钟串连平江路、藕园与观前街", lat: 31.3120, lng: 120.6335 },
      { tier: "舒适/连锁", name: "苏州观前街亚朵酒店", query: "亚朵酒店 苏州观前街", area: "观前街与临顿路地铁口", priceCny: 440, priceHint: "约¥360–560", note: "姑苏古城核心，早起步行吃哑巴生煎与苏式头汤面、去拙政园和苏博极为顺路", lat: 31.3135, lng: 120.6295 },
      { tier: "口碑精品", name: "苏州书香府邸·平江府", query: "苏州书香府邸平江府 白塔东路", area: "白塔东路园林旧址", priceCny: 880, priceHint: "约¥720–1,150", note: "将清代三百年北半园直接纳为酒店私家花园，清晨独享假山亭台听评弹", lat: 31.3204, lng: 120.6347 },
      { tier: "口碑精品", name: "苏州南园宾馆", query: "苏州南园宾馆 带城桥路", area: "十全街南侧园林国宾馆", priceCny: 780, priceHint: "约¥650–1,050", note: "藏于闹市的百年私家园林国宾馆，绿树成荫且毗邻网师园与十全街咖啡巷", lat: 31.2989, lng: 120.6285 },
      { tier: "传奇奢华", name: "苏州柏悦酒店 (Park Hyatt Suzhou)", query: "苏州柏悦酒店 金鸡湖", area: "金鸡湖西岸", priceCny: 2200, priceHint: "约¥1,850–2,800", note: "以现代苏式宅邸海棠花窗为灵感的奢华标杆，西洲轩苏帮菜与湖景视野一流", lat: 31.3168, lng: 120.6845 }
    ],
    spots: [
      { name: "同得兴精品面馆 (十全街店)", query: "同得兴 十全街 苏州", type: "苏式红白汤面与枫镇大肉面标杆", price: "人均¥38–60", priceCny: 48, note: "只在上午至午市营业，夏令酒酿清汤枫镇大肉面与爆鳝焖肉红汤面堪称一绝", lat: 31.3005, lng: 120.6258 },
      { name: "裕兴记面馆 (西北街总店)", query: "裕兴记 西北街 苏州", type: "百年两面黄与三虾面名店", price: "人均¥45–110", priceCny: 68, note: "紧邻苏州博物馆与拙政园，春末夏初一碗金黄蟹粉或三虾面配姜丝热茶仪式感拉满", lat: 31.3237, lng: 120.6246 },
      { name: "哑巴生煎 (临顿路总店)", query: "哑巴生煎 临顿路 苏州", type: "苏州爆汁甜口生煎老字号", price: "人均¥22–35", priceCny: 28, note: "皮薄底脆、轻咬一口鲜甜肉汁涌出，配一碗泡泡小馄饨或牛肉粉丝汤绝配", lat: 31.3163, lng: 120.6305 },
      { name: "双塔市集", query: "双塔市集 苏州", type: "姑苏网红美学老菜场食集", price: "人均¥25–50", priceCny: 36, note: "由著名设计师改造的烟火市集，大嬢嬢苏式糖水、老意和蛋饼、海棠糕与芋艿老鸭一站打卡", lat: 31.3065, lng: 120.6331 },
      { name: "得月楼 (老楼太监弄店)", query: "得月楼 太监弄 苏州", type: "明代老字号苏帮正餐代表", price: "人均¥150–220", priceCny: 180, note: "观前街太监弄招牌，经典松鼠鳜鱼外酥里嫩、响油鳝糊现场浇热油香气四溢", lat: 31.3122, lng: 120.6214 }
    ]
  },
  lijiang: {
    hotels: [
      { tier: "经济/青旅", name: "丽江老谢车马店青年旅舍", query: "老谢车马店 丽江古城", area: "大研古城五一街", priceCny: 140, priceHint: "约¥90–200", note: "丽江最富传奇色彩的老牌国际青旅，纳西木院清静且方便拼车去虎跳峡与玉龙雪山", lat: 26.8726, lng: 100.2368 },
      { tier: "舒适/连锁", name: "丽江古城英迪格酒店", query: "丽江古城英迪格酒店 兴文巷", area: "大研古城南门内", priceCny: 980, priceHint: "约¥820–1,280", note: "茶马古道马帮主题设计，车可直达大门口免拖箱走石板路，闹中取静", lat: 26.8669, lng: 100.2352 },
      { tier: "口碑精品", name: "丽江和府洲际度假酒店", query: "丽江和府洲际度假酒店 祥和路", area: "古城南门外一线雪山景", priceCny: 1380, priceHint: "约¥1,150–1,750", note: "推门入古城、抬头看玉龙雪山，园林水系纳西院落与雪山观景餐厅口碑极高", lat: 26.8648, lng: 100.2335 },
      { tier: "口碑精品", name: "丽江白沙既下山·文郁堂", query: "既下山 丽江白沙古镇", area: "白沙古镇核心", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "避开大研喧嚣，正对玉龙雪山主峰的纳西百年老宅美学空间，清晨日照金山触手可及", lat: 26.9598, lng: 100.2145 },
      { tier: "传奇奢华", name: "丽江大研安缦 (Amandayan)", query: "Amandayan, Lion Hill, Lijiang, China", area: "狮子山山巅", priceCny: 5800, priceHint: "约¥5,200+", note: "雄踞狮子山制高点俯瞰大研古城青瓦连绵与玉龙雪山，纳西木雕与私密静谧无出其右", lat: 26.8705, lng: 100.2302 }
    ],
    spots: [
      { name: "阿婆腊排骨 (象山市场老店)", query: "象山市场 丽江", type: "本地人扎堆的腊排骨火锅大本营", price: "人均¥65–95", priceCny: 78, note: "象山市场内烟火气十足，高原腌制风干腊排骨炖韭菜根、西红柿与水性杨花越煮越鲜", lat: 26.8902, lng: 100.2314 },
      { name: "忠义市场早市", query: "忠义市场 丽江古城", type: "纳西族百年露天菜市与小吃街", price: "人均¥20–40", priceCny: 28, note: "古城南门外最接地气的烟火市集，现烙丽江粑粑、鸡豆凉粉、包浆豆腐与野生菌琳琅满目", lat: 26.8655, lng: 100.2329 },
      { name: "云雪丽餐厅 (木府店)", query: "云雪丽 丽江古城", type: "高口碑纳西家常风味馆", price: "人均¥75–110", priceCny: 90, note: "秘制雪山鱼、纳西烤肉、水性杨花与菌菇土鸡汤出品稳定，明码标价不踩坑", lat: 26.8685, lng: 100.2322 },
      { name: "合喜咖啡 (白沙古镇)", query: "合喜咖啡 白沙古镇 丽江", type: "白沙雪山屋顶咖啡名所", price: "人均¥38–55", priceCny: 45, note: "坐在二楼木檐下喝云南保山手冲咖啡，抬头即是无遮挡的玉龙雪山壮丽画框", lat: 26.9595, lng: 100.2150 },
      { name: "7 sea bar (白沙古镇)", query: "白沙古镇 丽江", type: "白沙老牌雪山庭院咖啡清吧", price: "人均¥35–58", priceCny: 45, note: "白沙古镇最早走红的静谧雪山观景小院，晴日午后晒太阳发呆的理想坐标", lat: 26.9602, lng: 100.2148 }
    ]
  },
  chaozhou: {
    hotels: [
      { tier: "经济/青旅", name: "潮州木棉公馆青年旅舍", query: "牌坊街 潮州", area: "牌坊街西侧老巷", priceCny: 160, priceHint: "约¥110–230", note: "步行即达开元寺与广济桥，老板熟悉潮州早茶与牛肉老店，性价比高", lat: 23.6665, lng: 116.6412 },
      { tier: "舒适/连锁", name: "载阳客栈", query: "载阳客栈 潮州牌坊街", area: "牌坊街太平路中段", priceCny: 460, priceHint: "约¥360–620", note: "清代潮式老宅改造，楼下即载阳茶馆听潮剧潮乐、工夫茶席韵味十足", lat: 23.6656, lng: 116.6435 },
      { tier: "口碑精品", name: "潮州御酒店", query: "潮州御酒店 开元路", area: "开元寺对面古城核心", priceCny: 720, priceHint: "约¥580–950", note: "潮州古城口碑第一梯队新中式精品酒店，天台茶室可望开元寺飞檐与广济楼", lat: 23.6673, lng: 116.6448 },
      { tier: "口碑精品", name: "潮州木棉公馆·韩江院", query: "广济桥 潮州", area: "滨江长廊韩江畔", priceCny: 680, priceHint: "约¥550–880", note: "紧邻广济桥与滨江夜景灯光秀，潮派建筑美学与工夫茶体验俱佳", lat: 23.6660, lng: 116.6488 },
      { tier: "高端度假", name: "潮州临江酒店", query: "潮州临江酒店 滨江长廊", area: "韩江大桥南侧江景", priceCny: 780, priceHint: "约¥620–1,050", note: "房间宽敞新净且带完整地下车库（自驾友好），一线俯瞰韩江与古城天际线", lat: 23.6585, lng: 116.6462 }
    ],
    spots: [
      { name: "官塘兄弟牛肉火锅 (官塘总店)", query: "官塘兄弟牛肉火锅 潮州", type: "潮汕鲜切牛肉火锅朝圣地", price: "人均¥95–135", priceCny: 112, note: "毗邻屠宰场、鲜肉上桌仍在跳动，吊龙、匙柄、胸口朥与手打生牛肉丸清汤涮 8 秒蘸沙茶酱", lat: 23.6195, lng: 116.6952 },
      { name: "镇记老尾牛杂", query: "镇记老尾牛杂 潮州西湖", type: "西湖畔四十年南姜牛杂粿条", price: "人均¥28–45", priceCny: 35, note: "加了潮汕灵魂南姜末的清甜牛骨汤底，牛肚牛腩牛肉丸堆满一碗，配沙茶辣椒酱极鲜", lat: 23.6716, lng: 116.6388 },
      { name: "老彬专工蚝烙", query: "老彬专工蚝烙 潮州", type: "古早炭火外酥内嫩蚝烙名摊", price: "人均¥30–48", priceCny: 38, note: "番薯粉浆包裹饱满珠蚝煎得边缘酥脆起泡，撒香菜蘸潮汕鱼露与白胡椒粉", lat: 23.6641, lng: 116.6425 },
      { name: "谢怀亮芝麻茶", query: "谢怀亮芝麻茶 潮州牌坊街", type: "古城非遗芝麻茶杏仁茶老铺", price: "人均¥15–25", priceCny: 18, note: "现磨黑芝麻茶与白杏仁茶双拼浓郁顺滑，配一块脆甜酥饺是逛古城最佳歇脚点", lat: 23.6662, lng: 116.6438 },
      { name: "枫春白粥", query: "枫春白粥 潮州", type: "潮州深夜打冷与生腌大本营", price: "人均¥75–120", priceCny: 95, note: "本地人夜宵圣地，一锅滚烫白糜配生腌血蚶、生腌膏蟹、卤鹅肠与巴浪鱼饭堪称潮州灵魂", lat: 23.6572, lng: 116.6335 }
    ]
  },
  foshan: {
    hotels: [
      { tier: "经济/青旅", name: "佛山祖庙亚朵轻居", query: "祖庙 佛山禅城", area: "禅城祖庙地铁口", priceCny: 320, priceHint: "约¥260–420", note: "广佛线祖庙站步行 5 分钟，下楼即岭南天地与祖庙博物馆，性价比出众", lat: 23.0289, lng: 113.1154 },
      { tier: "舒适/连锁", name: "佛山岭南天地马哥孛罗酒店", query: "佛山岭南天地马哥孛罗酒店 人民路", area: "禅城祖庙与岭南天地核心", priceCny: 720, priceHint: "约¥580–950", note: "推门即逛岭南镬耳墙骑楼街区，步行可达祖庙、黄飞鸿纪念馆与广佛地铁", lat: 23.0308, lng: 113.1168 },
      { tier: "口碑精品", name: "顺德美的臻品之选酒店", query: "顺德美的臻品之选酒店 大良", area: "顺德大良金凤凰广场", priceCny: 820, priceHint: "约¥680–1,080", note: "万豪旗下设计酒店，顺德大良寻味大本营，去华盖路、清晖园与金榜牛乳街极方便", lat: 22.8115, lng: 113.2856 },
      { tier: "口碑精品", name: "顺德喜来登酒店", query: "顺德喜来登酒店 德胜中路", area: "顺德大良德胜新区", priceCny: 760, priceHint: "约¥620–980", note: "紧邻顺峰山公园与华侨城欢乐海岸 PLUS，泳池与早茶粤菜品质稳定", lat: 22.8012, lng: 113.2848 },
      { tier: "高端度假", name: "佛山顺德美的鹭湖岭南花园精品酒店", query: "美的鹭湖 佛山高明", area: "高明鹭湖生态度假区", priceCny: 980, priceHint: "约¥800–1,350", note: "背靠白鹭湿地与温泉谷的岭南庭院度假村，适合广佛周末慢节奏泡汤休假", lat: 22.8385, lng: 112.7125 }
    ],
    spots: [
      { name: "民信老铺 (华盖路总店)", query: "民信老铺 华盖路 顺德", type: "百年双皮奶与姜撞奶老字号", price: "人均¥20–38", priceCny: 28, note: "水牛奶慢炖凝结的双皮奶醇厚挂勺，炸鲜奶与椰汁冻双皮奶是顺德甜品入门第一站", lat: 22.8396, lng: 113.2554 },
      { name: "杏坛公平靓正 (大良店)", query: "杏坛公平靓正 顺德大良", type: "顺德毋米粥火锅排队王", price: "人均¥85–125", priceCny: 102, note: "熬到米粒全化的浓稠米汤打底，依次烫海鲜、手切鲜牛肉与手打鲮鱼滑，最后喝一口鲜甜粥底", lat: 22.8318, lng: 113.2612 },
      { name: "红星光发煲仔饭 (总店)", query: "红星光发煲仔饭 顺德容桂", type: "顺德炭火焦香锅巴煲仔饭传奇", price: "人均¥55–85", priceCny: 68, note: "容桂老牌名店，黄鳝田鸡拼腊味煲仔饭粒粒分明、焦香锅巴成片，配一盅炖汤绝佳", lat: 22.7715, lng: 113.2642 },
      { name: "猪肉婆私房菜 (容桂总店)", query: "猪肉婆私房菜 顺德容桂", type: "寻味顺德黑珍珠粤菜标杆", price: "人均¥220–340", priceCny: 270, note: "岭南小桥流水园林大院，烧鹅、银杏猪肚汤、美极罗氏虾与煎焗竹肠火候极致", lat: 22.7568, lng: 113.2785 },
      { name: "细妹五香牛杂", query: "细妹五香牛杂 顺德大良华盖里", type: "清晖园旁四十年老牌牛杂档", price: "人均¥25–40", priceCny: 32, note: "藏在华盖里直街，慢焖入味的牛肺牛肠牛肚配清甜萝卜，剪好浇一勺微辣蒜蓉辣酱", lat: 22.8392, lng: 113.2561 }
    ]
  }
};

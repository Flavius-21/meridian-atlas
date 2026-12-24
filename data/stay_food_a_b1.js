// Tier A+ Batch 1 (60 cities) — Curated Real Hotels & Food Spots
export const STAY_FOOD_A_B1 = {
  cusco: {
    stay: {
      districts: [
        { name: "武器广场与圣布拉斯", tag: "首推 · 核心步行", why: "石板巷与印加石墙环绕，步行可达大教堂、太阳神殿与精品咖啡馆" },
        { name: "历史中心西侧（Plaza Regocijo）", tag: "安静 · 少爬坡", why: "地势相对平缓，高海拔初抵时比圣布拉斯更省体力" }
      ],
      avoid: "圣布拉斯高处石阶极陡，初抵3400米海拔拎大箱子易诱发高反，优先选平路或提供接送的酒店。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥550–1,100/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Pariwana Hostel Cusco", query: "Pariwana Hostel Cusco, Cusco, Peru", area: "历史中心", priceCny: 160, priceHint: "约¥120–220", note: "殖民庭院改建青旅，社交氛围好且步行至武器广场5分钟", lat: -13.5162, lng: -71.9811 },
        { tier: "经济精品", name: "Tierra Viva Cusco Saphi", query: "Tierra Viva Cusco Saphi, Cusco, Peru", area: "萨菲街平路区", priceCny: 540, priceHint: "约¥450–680", note: "殖民老宅格局，提供免费古柯茶与高反友好平缓动线", lat: -13.5138, lng: -71.9799 },
        { tier: "口碑精品", name: "Antigua Casona San Blas", query: "Antigua Casona San Blas, Cusco, Peru", area: "圣布拉斯", priceCny: 980, priceHint: "约¥820–1,250", note: "修复殖民宅邸配庭院壁炉与水疗，口碑稳居库斯科前列", lat: -13.5144, lng: -71.9746 },
        { tier: "历史奢华", name: "Palacio del Inka, a Luxury Collection Hotel", query: "Palacio del Inka, Cusco, Peru", area: "太阳神殿对面", priceCny: 2350, priceHint: "约¥1,900–2,900", note: "五百年印加石基宅邸改建，正对太阳神殿且配制氧客房", lat: -13.5194, lng: -71.9756 },
        { tier: "顶级奢华", name: "Belmond Hotel Monasterio", query: "Belmond Hotel Monasterio, Cusco, Peru", area: "纳扎雷纳斯广场", priceCny: 3800, priceHint: "约¥3,200–4,800", note: "1592年巴洛克修道院改建，客房可定制富氧系统", lat: -13.5150, lng: -71.9776 }
      ]
    },
    food: {
      budgetText: "简餐 ¥35–65 · 正餐 ¥120–240",
      dishes: [
        { name: "羊驼肉排（Alpaca Steak）", price: "45–75索尔（约¥90–150）", note: "高蛋白低脂，炭烤配安第斯马铃薯与藜麦" },
        { name: "秘鲁酸橘汁腌鱼（Ceviche）", price: "35–55索尔（约¥70–110）", note: "虎奶酱配大粒甜玉米与烤红薯，酸爽开胃" },
        { name: "秘鲁中式炒牛肉（Lomo Saltado）", price: "32–50索尔（约¥65–100）", note: "酱油大火快炒牛柳、洋葱与薯条，配米饭" }
      ],
      spots: [
        { name: "Mercado Central de San Pedro", query: "Mercado Central de San Pedro, Cusco, Peru", type: "百年菜市场", price: "人均¥35", priceCny: 35, note: "现榨热带果汁、鸡汤面与奶酪玉米饼的市井烟火中心", lat: -13.5210, lng: -71.9817 },
        { name: "Cicciolina", query: "Cicciolina, Cusco, Peru", type: "安第斯创意菜", price: "人均¥210", priceCny: 210, note: "二楼老宅人气餐厅，吧台位适合单人点羊驼肉塔帕斯", lat: -13.5156, lng: -71.9765 },
        { name: "Chicha por Gastón Acurio", query: "Chicha por Gaston Acurio, Cusco, Peru", type: "名厨秘鲁菜", price: "人均¥240", priceCny: 240, note: "秘鲁国宝名厨旗下，安第斯食材精致演绎", lat: -13.5169, lng: -71.9799 },
        { name: "Pachapapa", query: "Pachapapa, Cusco, Peru", type: "庭院传统菜", price: "人均¥150", priceCny: 150, note: "圣布拉斯露天庭院，柴火土窑现烤豚鼠与羊驼肉", lat: -13.5151, lng: -71.9742 },
        { name: "Jack's Cafe", query: "Jack's Cafe, Cusco, Peru", type: "早午餐馆", price: "人均¥75", priceCny: 75, note: "马丘比丘徒步前补充能量的分量派全天候早餐", lat: -13.5153, lng: -71.9754 }
      ],
      tip: "初抵库斯科前两晚饮食宜清淡少酒精，多喝古柯叶茶（Mate de Coca）缓高反，避开生冷夜市摊。"
    }
  },

  dunhuang: {
    stay: {
      districts: [
        { name: "沙洲夜市与反弹琵琶雕像周边", tag: "首推 · 吃住便利", why: "市中心餐饮与莫高窟数字中心公交直达，夜间逛夜市最方便" },
        { name: "鸣沙山月牙泉镇（雷音寺片区）", tag: "沙漠美学 · 观星", why: "紧邻鸣沙山景区入口，精品沙漠民宿与野奢酒店聚集" }
      ],
      avoid: "莫高窟门票旺季（7–10月）需提前30天在官方小程序抢A类票，莫轻信路边高价代订或低价一日游。",
      priceTiers: { budget: "¥160–320/晚", mid: "¥500–1,050/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济精选", name: "全季酒店（敦煌沙洲夜市店）", query: "全季酒店 敦煌沙洲夜市店 敦煌", area: "沙洲夜市", priceCny: 280, priceHint: "约¥200–380", note: "步行可达沙洲夜市，淡旺季品控稳定", lat: 40.1415, lng: 94.6632 },
        { tier: "特色民宿", name: "敦煌山庄", query: "敦煌山庄 敦煌", area: "鸣沙山脚", priceCny: 680, priceHint: "约¥520–950", note: "汉唐泥砖夯土庭院风格，推窗直望鸣沙山大漠落日", lat: 40.0956, lng: 94.6694 },
        { tier: "沙漠设计", name: "敦煌碧玥酒店", query: "敦煌碧玥酒店 敦煌", area: "七里镇绿洲", priceCny: 2450, priceHint: "约¥2,000–3,200", note: "SLH成员，大漠绿洲与极简夯土建筑美学标杆", lat: 40.1235, lng: 94.6248 },
        { tier: "野奢标杆", name: "东驿敦煌酒店", query: "东驿敦煌酒店 敦煌", area: "鸣沙山北麓", priceCny: 2800, priceHint: "约¥2,300–3,600", note: "大漠美术馆式奢华隐世酒店，私享沙丘与艺术空间", lat: 40.1112, lng: 94.6425 },
        { tier: "高性价比", name: "敦煌天河大酒店", query: "敦煌天河大酒店 敦煌", area: "阳关中路", priceCny: 390, priceHint: "约¥300–520", note: "老牌四星服务稳健，打车去莫高窟数字中心约15分钟", lat: 40.1436, lng: 94.6562 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–45 · 正餐 ¥85–160",
      dishes: [
        { name: "驴肉黄面", price: "¥28–45", note: "手工拉制劲道碱水面配浓郁驴肉臊子，敦煌灵魂碳水" },
        { name: "胡羊焖饼", price: "¥88–138/份", note: "戈壁滩绵羊肉慢炖收汁，铺上筋道面饼吸满肉香" },
        { name: "李广杏皮水", price: "¥8–15", note: "本地杏干熬制冰镇饮品，酸甜解腻对抗西北干燥" }
      ],
      spots: [
        { name: "达记酱驴肉黄面馆", query: "达记酱驴肉黄面馆 敦煌", type: "本地老字号", price: "人均¥55", priceCny: 55, note: "敦煌名气最响的驴肉黄面老店，现拉黄面配卤驴肉", lat: 40.1462, lng: 94.6639 },
        { name: "靖远尕六美味羊羔肉", query: "靖远尕六美味羊羔肉 敦煌", type: "西北清真馆", price: "人均¥95", priceCny: 95, note: "本地人聚餐首选，黄焖羊羔肉与烤羊排无膻味", lat: 40.1455, lng: 94.6512 },
        { name: "敦煌沙洲夜市", query: "沙洲夜市 敦煌", type: "传统夜市", price: "人均¥65", priceCny: 65, note: "红柳烤肉、杏皮水、浆水面与工艺品一站式夜游", lat: 40.1408, lng: 94.6645 },
        { name: "顺张黄面馆", query: "顺张黄面馆 敦煌", type: "老字号面馆", price: "人均¥45", priceCny: 45, note: "本地人常去的平价老店，黄面筋道且小菜地道", lat: 40.1449, lng: 94.6678 },
        { name: "莫高里工匠村茶歇", query: "莫高里工匠村 敦煌", type: "文化茶馆", price: "人均¥50", priceCny: 50, note: "逛完莫高窟可歇脚品尝杏皮茶与西北面点", lat: 40.1190, lng: 94.7198 }
      ],
      tip: "沙洲夜市名吃广场部分摊位溢价高，吃正餐建议去城区街道老字号馆子，点羊肉前确认斤两。"
    }
  },

  berlin: {
    stay: {
      districts: [
        { name: "米特区（Mitte）", tag: "首推 · 博物馆岛步行", why: "勃兰登堡门、博物馆岛与哈克市场全在步行圈内，地铁四通八达" },
        { name: "夏洛滕堡（Charlottenburg）", tag: "经典西柏林 · 安静", why: "林荫大道与老派咖啡馆林立，治安极佳且距选帝侯大街近" }
      ],
      avoid: "克罗伊茨贝格科特布斯门（Kottbusser Tor）及新克尔恩部分街区深夜嘈杂，初次造访尽量避开。",
      priceTiers: { budget: "¥350–650/晚", mid: "¥950–1,650/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/设计青旅", name: "Circus Hostel Berlin", query: "Circus Hostel Berlin, Berlin, Germany", area: "米特区罗森塔勒广场", priceCny: 360, priceHint: "约¥260–480", note: "交通极佳，地下自带精酿酒馆与大卫·哈塞尔霍夫迷你博物馆", lat: 52.5297, lng: 13.4018 },
        { tier: "高性价比", name: "Motel One Berlin-Alexanderplatz", query: "Motel One Berlin-Alexanderplatz, Berlin, Germany", area: "亚历山大广场", priceCny: 780, priceHint: "约¥650–950", note: "德国设计感平价连锁标杆，机场快线直达且大堂酒廊出色", lat: 52.5223, lng: 13.4144 },
        { tier: "设计精品", name: "25hours Hotel Bikini Berlin", query: "25hours Hotel Bikini Berlin, Berlin, Germany", area: "西柏林动物园旁", priceCny: 1450, priceHint: "约¥1,200–1,800", note: "落地窗俯瞰柏林动物园猴子山，顶楼Monkey Bar全城人气", lat: 52.5056, lng: 13.3371 },
        { tier: "潮流奢华", name: "Hotel Zoo Berlin", query: "Hotel Zoo Berlin, Berlin, Germany", area: "选帝侯大街", priceCny: 2150, priceHint: "约¥1,750–2,700", note: "昔日柏林电影节明星下榻地，历史外立面配摩登起居室大堂", lat: 52.5034, lng: 13.3324 },
        { tier: "传奇奢华", name: "Hotel Adlon Kempinski Berlin", query: "Hotel Adlon Kempinski Berlin, Berlin, Germany", area: "勃兰登堡门旁", priceCny: 3600, priceHint: "约¥3,000–4,600", note: "正对勃兰登堡门的德国国宝级传奇酒店，历史底蕴拉满", lat: 52.5160, lng: 13.3802 }
      ]
    },
    food: {
      budgetText: "简餐 ¥65–110 · 正餐 ¥180–340",
      dishes: [
        { name: "柏林咖喱香肠（Currywurst）", price: "€4–7（约¥32–55）", note: "烤香肠切段淋微辣番茄咖喱酱配脆薯条，柏林街头图腾" },
        { name: "土耳其旋转烤肉夹馍（Döner Kebab）", price: "€6–9（约¥48–72）", note: "现代Döner发源地，炭烤鸡/牛肉配蒜香酸奶酱与烤蔬菜" },
        { name: "柏林炖猪肘（Eisbein）", price: "€18–26（约¥145–210）", note: "传统水煮腌猪肘配豌豆泥与酸菜，不同于巴伐利亚烤脆皮" }
      ],
      spots: [
        { name: "Mustafa's Gemüse Kebap", query: "Mustafa's Gemuse Kebap, Berlin, Germany", type: "街头传奇小吃", price: "人均¥60", priceCny: 60, note: "梅林达姆地铁口排队神摊，炸蔬菜与羊奶酪让烤肉升华", lat: 52.4939, lng: 13.3879 },
        { name: "Konnopke's Imbiss", query: "Konnopke's Imbiss, Berlin, Germany", type: "百年香肠摊", price: "人均¥55", priceCny: 55, note: "1930年创立于东柏林高架地铁桥下，元祖咖喱香肠", lat: 52.5404, lng: 13.4123 },
        { name: "Markthalle Neun", query: "Markthalle Neun, Berlin, Germany", type: "历史美食市集", price: "人均¥130", priceCny: 130, note: "1891年铁艺市场，每周四晚Street Food Thursday风靡全城", lat: 52.5021, lng: 13.4316 },
        { name: "Zur Letzten Instanz", query: "Zur Letzten Instanz, Berlin, Germany", type: "历史最悠久酒馆", price: "人均¥240", priceCny: 240, note: "1621年开业，拿破仑曾坐过的老酒馆，主打柏林炖猪肘", lat: 52.5174, lng: 13.4148 },
        { name: "Café Einstein Stammhaus", query: "Cafe Einstein Stammhaus, Berlin, Germany", type: "维也纳咖啡馆", price: "人均¥165", priceCny: 165, note: "十九世纪别墅改建，苹果卷与炸小牛排是西柏林经典", lat: 52.5008, lng: 13.3616 }
      ],
      tip: "柏林不少传统小店和老酒馆只收现金（Bargeld），随身备€30–50；正餐小费习惯凑整加约10%。"
    }
  },

  capetown: {
    stay: {
      districts: [
        { name: "维多利亚与阿尔弗雷德水门（V&A Waterfront）", tag: "首推 · 安全便利", why: "24小时安保完善，罗本岛渡轮、桌山观光巴士与餐厅云集" },
        { name: "海角区（Sea Point）与坎普斯湾", tag: "海景慢生活", why: "紧邻海滨长廊与十二门徒峰日落海滩，适合度假与自驾" }
      ],
      avoid: "天黑后切勿独自在CBD市中心（如Long Street外围）徒步，夜间出行一律使用Uber点对点接送。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥950–1,800/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/设计青旅", name: "ONCE in Cape Town", query: "ONCE in Cape Town, Cape Town, South Africa", area: "克洛夫街（Kloof Street）", priceCny: 320, priceHint: "约¥240–450", note: "兼具青旅与私密标间，周边咖啡与小酒馆林立", lat: -33.9286, lng: 18.4126 },
        { tier: "高性价比", name: "Radisson RED Hotel V&A Waterfront", query: "Radisson RED Hotel V&A Waterfront, Cape Town, South Africa", area: "水门筒仓区", priceCny: 1180, priceHint: "约¥950–1,500", note: "毗邻蔡茨非洲当代艺术馆，天台泳池直面桌山全景", lat: -33.9082, lng: 18.4227 },
        { tier: "海景精品", name: "The Marly Boutique Hotel", query: "The Marly Boutique Hotel, Camps Bay, Cape Town, South Africa", area: "坎普斯湾", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "坐拥大西洋沙滩与十二门徒峰双景，日落氛围无敌", lat: -33.9511, lng: 18.3782 },
        { tier: "百年奢华", name: "Mount Nelson, A Belmond Hotel", query: "Mount Nelson A Belmond Hotel, Cape Town, South Africa", area: "花园街区", priceCny: 3600, priceHint: "约¥3,000–4,800", note: "1899年标志性粉色花园酒店，下午茶享誉南半球", lat: -33.9325, lng: 18.4123 },
        { tier: "地标奢华", name: "The Silo Hotel", query: "The Silo Hotel, V&A Waterfront, Cape Town, South Africa", area: "水门筒仓顶层", priceCny: 6800, priceHint: "约¥5,500–9,000", note: "百年谷仓改建枕形玻璃幕墙地标，俯瞰桌山与港湾", lat: -33.9085, lng: 18.4227 }
      ]
    },
    food: {
      budgetText: "简餐 ¥55–100 · 正餐 ¥160–350",
      dishes: [
        { name: "马来香料肉派（Bobotie）", price: "R140–210（约¥55–85）", note: "开普马来经典：咖喱香料烤肉糜覆奶蛋烤层配黄米饭" },
        { name: "南非炭烤肋排与鸵鸟排（Braai）", price: "R220–360（约¥90–145）", note: "本地炭火烧烤文化精髓，配风味浓郁的斯泰伦博斯红酒" },
        { name: "盖茨比潜艇三明治（Gatsby）", price: "R120–180（约¥50–72）", note: "开普敦工人阶级国民大三明治，夹炸薯条与香料烤肉" }
      ],
      spots: [
        { name: "Oranjezicht City Farm Market", query: "Oranjezicht City Farm Market, V&A Waterfront, Cape Town, South Africa", type: "周末农夫市集", price: "人均¥110", priceCny: 110, note: "每逢周三晚及周末开放，海景长桌享生蚝、烘培与非洲小吃", lat: -33.9022, lng: 18.4176 },
        { name: "Kloof Street House", query: "Kloof Street House, Cape Town, South Africa", type: "维多利亚庭院餐厅", price: "人均¥240", priceCny: 240, note: "复古洋房与灯串花园，鸵鸟排与牛排性价比高且氛围迷人", lat: -33.9288, lng: 18.4121 },
        { name: "Bo-Kaap Kombuis", query: "Bo-Kaap Kombuis, Cape Town, South Africa", type: "开普马来菜", price: "人均¥140", priceCny: 140, note: "彩虹街区山坡餐厅，边望桌山边吃正宗Bobotie与咖喱角", lat: -33.9219, lng: 18.4128 },
        { name: "Truth Coffee Roasting", query: "Truth Coffee Roasting, Cape Town, South Africa", type: "蒸汽朋克咖啡馆", price: "人均¥80", priceCny: 80, note: "世界知名蒸汽朋克风格烘焙馆，手冲与早午餐俱佳", lat: -33.9282, lng: 18.4226 },
        { name: "The Test Kitchen Fledgelings", query: "The Test Kitchen Fledgelings, Woodstock, Cape Town, South Africa", type: "先锋创意菜", price: "人均¥320", priceCny: 320, note: "旧饼干厂文创园区内，用亲民价格尝南非顶级团队手艺", lat: -33.9273, lng: 18.4573 }
      ],
      tip: "南非餐厅服务费通常未计入账单，习惯给10%–15%小费；热门餐厅与好望角酒庄建议提前1–2周预订。"
    }
  },

  olympia: {
    stay: {
      districts: [
        { name: "古奥林匹亚镇中心（Praxitelous Kondyli街）", tag: "首推 · 步行进遗址", why: "步行10分钟即达古奥林匹亚考古遗址与博物馆，餐饮集中" },
        { name: "德鲁瓦山丘（Drouva Hill）", tag: "静谧山景 · 自驾优选", why: "俯瞰阿尔菲奥斯河谷与橄榄树林，避开旅游大巴喧嚣" }
      ],
      avoid: "邮轮靠岸日（卡塔科隆港）上午10:00–13:30镇中心大巴云集，建议住一晚抢早8点开门进遗址。",
      priceTiers: { budget: "¥280–480/晚", mid: "¥600–1,050/晚", luxury: "¥1,400+/晚" },
      hotels: [
        { tier: "经济家庭旅馆", name: "Hotel Pelops", query: "Hotel Pelops, Ancient Olympia, Greece", area: "镇中心教堂旁", priceCny: 380, priceHint: "约¥300–480", note: "经营数十年的家族旅馆，步行8分钟至遗址且花园早餐温馨", lat: 37.6462, lng: 21.6256 },
        { tier: "高性价比", name: "Hotel Kronio", query: "Hotel Kronio, Ancient Olympia, Greece", area: "主街安静支巷", priceCny: 460, priceHint: "约¥360–580", note: "干净舒适且配免费停车场，前台熟悉遗址与公交班次", lat: 37.6458, lng: 21.6248 },
        { tier: "泳池精品", name: "Hotel Europa Olympia", query: "Hotel Europa Olympia, Ancient Olympia, Greece", area: "德鲁瓦山丘", priceCny: 920, priceHint: "约¥750–1,200", note: "山顶俯瞰古河谷与松林，泳池露台适合午后避暑", lat: 37.6494, lng: 21.6213 },
        { tier: "古典舒适", name: "Amalia Hotel Olympia", query: "Amalia Hotel Olympia, Ancient Olympia, Greece", area: "镇北橄榄园", priceCny: 880, priceHint: "约¥700–1,150", note: "希腊经典建筑大师设计的低矮庭院酒店，大片花园与泳池", lat: 37.6512, lng: 21.6251 },
        { tier: "四星度假", name: "Arty Grand Hotel", query: "Arty Grand Hotel, Ancient Olympia, Greece", area: "德鲁瓦山脊", priceCny: 1150, priceHint: "约¥920–1,450", note: "镇上设施较新的大型景观酒店，带室内外双泳池", lat: 37.6505, lng: 21.6195 }
      ]
    },
    food: {
      budgetText: "简餐 ¥55–95 · 正餐 ¥140–240",
      dishes: [
        { name: "伯罗奔尼撒烤羊排（Paidakia）", price: "€14–20（约¥110–160）", note: "当地山羊嫩排配牛至与柠檬炭烤，油脂焦香" },
        { name: "茄子千层焗肉（Moussaka）", price: "€10–14（约¥80–110）", note: "油煎茄片、香料肉酱与厚重白酱烤至金黄" },
        { name: "克莱夫蒂科纸包炖羊（Kleftiko）", price: "€13–18（约¥105–145）", note: "羊腿与羊奶酪、土豆密封慢烤至酥烂脱骨" }
      ],
      spots: [
        { name: "Taverna O Kladeos", query: "Taverna O Kladeos, Ancient Olympia, Greece", type: "河畔家庭餐馆", price: "人均¥160", priceCny: 160, note: "遗址北侧小溪旁，避开主街团餐的本地烤肉与慢炖菜", lat: 37.6486, lng: 21.6279 },
        { name: "Symposio Taverna", query: "Symposio Taverna, Ancient Olympia, Greece", type: "庭院希腊菜", price: "人均¥175", priceCny: 175, note: "葡萄藤架下用餐，自家橄榄油与烤羊腿口碑极佳", lat: 37.6466, lng: 21.6249 },
        { name: "Taverna Praxitelis", query: "Taverna Praxitelis, Ancient Olympia, Greece", type: "传统小馆", price: "人均¥145", priceCny: 145, note: "主街旁实诚家庭厨房，推荐番茄炖牛肉与烤章鱼", lat: 37.6454, lng: 21.6259 },
        { name: "Rodos Cafe", query: "Rodos Cafe, Ancient Olympia, Greece", type: "街角咖啡馆", price: "人均¥60", priceCny: 60, note: "逛完遗址歇脚喝希腊冰美式（Freddo Espresso）与甜酥饼", lat: 37.6459, lng: 21.6253 },
        { name: "Touris Club Taverna", query: "Touris Club, Ancient Olympia, Greece", type: "老牌传统馆", price: "人均¥155", priceCny: 155, note: "几十年家族经营，传统炉烤Moussaka和本地蜂蜜酸奶", lat: 37.6448, lng: 21.6266 }
      ],
      tip: "主街门口热情拉客的餐厅多面向邮轮团客，往小巷或克拉代奥斯河边走两步风味和价格好得多。"
    }
  },

  siemreap: {
    stay: {
      districts: [
        { name: "瓦波区（Wat Bo）与暹粒河东岸", tag: "首推 · 闹中取静", why: "设计感精品酒店与独立咖啡馆扎堆，过桥即到老市场且夜间安静" },
        { name: "旧市场与酒吧街周边（Old Market）", tag: "吃喝便利 · 经济", why: "预算型酒店、按摩店与嘟嘟车集中，生活成本极低" }
      ],
      avoid: "酒吧街（Pub Street）正上方旅馆深夜音乐震耳至凌晨2点，隔两条街或住河东岸体验好十倍。",
      priceTiers: { budget: "¥110–240/晚", mid: "¥450–950/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Lub d Cambodia Siem Reap", query: "Lub d Cambodia Siem Reap, Siem Reap, Cambodia", area: "瓦波区河畔", priceCny: 180, priceHint: "约¥120–260", note: "高颜值泳池社交青旅与标间，位置优越设施新", lat: 13.3563, lng: 103.8586 },
        { tier: "口碑精品", name: "Viroth's Hotel", query: "Viroth's Hotel, Siem Reap, Cambodia", area: "瓦波区", priceCny: 980, priceHint: "约¥780–1,250", note: "热带现代主义绿植庭院设计，全球旅行榜常客且服务周到", lat: 13.3578, lng: 103.8602 },
        { tier: "法式高棉", name: "Shinta Mani Angkor", query: "Shinta Mani Angkor, Siem Reap, Cambodia", area: "皇家花园旁", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "Bill Bensley操刀设计，兼具精品美学与社区公益基因", lat: 13.3627, lng: 103.8582 },
        { tier: "历史奢华", name: "Raffles Grand Hotel d'Angkor", query: "Raffles Grand Hotel d'Angkor, Siem Reap, Cambodia", area: "皇家花园对面", priceCny: 2850, priceHint: "约¥2,300–3,600", note: "1932年法国殖民宫殿酒店，标志性大泳池与复古笼式电梯", lat: 13.3653, lng: 103.8594 },
        { tier: "顶级隐奢", name: "Amansara", query: "Amansara, Siem Reap, Cambodia", area: "国王行宫旧址", priceCny: 9500, priceHint: "约¥8,500–12,000", note: "西哈努克亲王昔日国宾馆改建的安缦，含专属吴哥导览", lat: 13.3662, lng: 103.8576 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–50 · 正餐 ¥90–190",
      dishes: [
        { name: "高棉阿莫克鱼（Fish Amok）", price: "$5–9（约¥36–65）", note: "柠檬草、高良姜与椰浆拌淡水鱼装芭蕉叶碗蒸制" },
        { name: "贡布胡椒炒牛肉（Beef Lok Lak）", price: "$5–8（约¥36–58）", note: "快炒嫩牛肉配酸橙黑胡椒蘸料与溏心煎蛋" },
        { name: "高棉红咖喱（Khmer Red Curry）", price: "$5–8（约¥36–58）", note: "温和微甜的椰奶红咖喱，常配法棍蘸汁食用" }
      ],
      spots: [
        { name: "Cuisine Wat Damnak", query: "Cuisine Wat Damnak, Siem Reap, Cambodia", type: "亚洲50佳高棉菜", price: "人均¥320", priceCny: 320, note: "法国主厨深挖柬埔寨本土时令食材，品鉴菜单惊艳", lat: 13.3506, lng: 103.8589 },
        { name: "Haven", query: "Haven Restaurant, Siem Reap, Cambodia", type: "公益花园餐厅", price: "人均¥110", priceCny: 110, note: "培训弱势青年的口碑名店，高棉阿莫克鱼与柠檬草鸡极佳", lat: 13.3568, lng: 103.8615 },
        { name: "Chanrey Tree", query: "Chanrey Tree, Siem Reap, Cambodia", type: "河畔精致高棉菜", price: "人均¥160", priceCny: 160, note: "暹粒河畔木质庭院，高棉红咖喱与青芒果沙拉精致不踩雷", lat: 13.3561, lng: 103.8568 },
        { name: "Psar Chas Old Market", query: "Old Market Psar Chas, Siem Reap, Cambodia", type: "传统早夜市", price: "人均¥30", priceCny: 30, note: "本地米粉汤（Num Banh Chok）、热带水果奶昔与贡布胡椒", lat: 13.3539, lng: 103.8558 },
        { name: "Sister Srey Cafe", query: "Sister Srey Cafe, Siem Reap, Cambodia", type: "澳式精品咖啡", price: "人均¥75", priceCny: 75, note: "河畔二楼阳台早午餐，拍完吴哥日出后补觉回血好去处", lat: 13.3551, lng: 103.8567 }
      ],
      tip: "吴哥窟景区内餐馆普遍偏贵，看日出可让酒店打包早餐盒；当地通用美元与瑞尔，注意拒收破损旧版美钞。"
    }
  },

  petra: {
    stay: {
      districts: [
        { name: "瓦迪穆萨景区入口区（Visitor Center）", tag: "首推 · 零通勤进谷", why: "步行3–5分钟直达佩特拉游客中心，清晨抢无人卡兹尼神殿最省力" },
        { name: "瓦迪穆萨镇中心山坡", tag: "餐饮多 · 高性价比", why: "本地烤肉馆、超市与经济旅馆集中，但回镇需爬陡坡或打车" }
      ],
      avoid: "瓦迪穆萨地形落差极大，订镇中心酒店务必看海拔坡度，徒步一天20公里后爬回山坡旅馆非常痛苦。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥680–1,350/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济旅馆", name: "Nomads Hotel Petra", query: "Nomads Hotel Petra, Wadi Musa, Jordan", area: "游客中心步行圈", priceCny: 290, priceHint: "约¥200–390", note: "现代化背包客酒店，有天台露台与组织佩特拉夜游拼团", lat: 30.3212, lng: 35.4685 },
        { tier: "高性价比", name: "Petra Moon Hotel", query: "Petra Moon Hotel, Wadi Musa, Jordan", area: "景区门口100米", priceCny: 780, priceHint: "约¥620–980", note: "距入口仅两分钟步程，口碑极稳且楼顶有泳池", lat: 30.3220, lng: 35.4694 },
        { tier: "零距离奢华", name: "Mövenpick Resort Petra", query: "Movenpick Resort Petra, Wadi Musa, Jordan", area: "景区正门对面", priceCny: 1850, priceHint: "约¥1,450–2,400", note: "过马路即达佩特拉大门，阿拉伯庭院设计与下午巧克力时光", lat: 30.3223, lng: 35.4686 },
        { tier: "古村奢华", name: "Old Village Hotel & Resort", query: "Old Village Hotel and Resort, Wadi Musa, Jordan", area: "山谷古村改建", priceCny: 1350, priceHint: "约¥1,050–1,750", note: "19世纪石砌古村整体修复，保留贝都因风情并有接驳车", lat: 30.3198, lng: 35.4839 },
        { tier: "沙漠泡泡屋", name: "Bubble Luxotel Petra", query: "Bubble Luxotel Petra, Wadi Musa, Jordan", area: "小佩特拉高地", priceCny: 2300, priceHint: "约¥1,900–2,900", note: "半透明穹顶观星帐篷配私汤按摩池，眺望山谷星空", lat: 30.3694, lng: 35.4481 }
      ]
    },
    food: {
      budgetText: "简餐 ¥50–85 · 正餐 ¥140–240",
      dishes: [
        { name: "约旦国菜酸奶炖羊肉（Mansaf）", price: "10–16第纳尔（约¥100–160）", note: "发酵羊奶酱（Jameed）慢炖羊肉铺香料黄米与薄饼" },
        { name: "地下沙焖烤肉（Zarb）", price: "12–18第纳尔（约¥120–180）", note: "贝都因传统地炉埋沙炭烤鸡羊与蔬菜，烟熏入味" },
        { name: "鹰嘴豆泥配现烤大饼（Hummus & Falafel）", price: "3–6第纳尔（约¥30–60）", note: "淋初榨橄榄油的绵密豆泥配酥脆鹰嘴豆丸" }
      ],
      spots: [
        { name: "My Mom's Recipe Restaurant", query: "My Mom's Recipe Restaurant, Wadi Musa, Jordan", type: "地道约旦菜", price: "人均¥160", priceCny: 160, note: "靠近景区入口，推荐陶器慢炖Fukhara羊肉与新鲜石榴汁", lat: 30.3215, lng: 35.4705 },
        { name: "Al-Wadi Restaurant", query: "Al-Wadi Restaurant, Wadi Musa, Jordan", type: "本地烤肉老店", price: "人均¥120", priceCny: 120, note: "镇中心人气老馆，炭烤羊排与约旦前菜拼盘分量扎实", lat: 30.3219, lng: 35.4793 },
        { name: "The Cave Bar", query: "The Cave Bar, Petra, Wadi Musa, Jordan", type: "两千年古墓酒吧", price: "人均¥150", priceCny: 150, note: "开凿于纳巴泰古石墓内的世界最古老酒吧之一，徒步后喝一杯", lat: 30.3228, lng: 35.4682 },
        { name: "Reem Beladi Restaurant", query: "Reem Beladi Restaurant, Wadi Musa, Jordan", type: "高性价比家常菜", price: "人均¥100", priceCny: 100, note: "家庭经营口碑小馆，传统Mansaf与烤鸡米饭广受好评", lat: 30.3216, lng: 35.4774 },
        { name: "Petra Kitchen", query: "Petra Kitchen, Wadi Musa, Jordan", type: "约旦料理工坊", price: "人均¥280", priceCny: 280, note: "傍晚跟着本地厨娘亲手做一桌五道式约旦晚餐", lat: 30.3218, lng: 35.4712 }
      ],
      tip: "约旦第纳尔汇率高（1 JOD约¥10），菜单标价常不含16%税与10%服务费，结账前看清小字说明。"
    }
  },

  lhasa: {
    stay: {
      districts: [
        { name: "八廓街与大昭寺周边", tag: "首推 · 信仰核心", why: "转经道、甜茶馆与藏式老宅客栈集中，步行20分钟达布达拉宫" },
        { name: "拉萨河畔（仙足岛与顿珠金融城）", tag: "高端弥散供氧", why: "国际奢牌与现代供氧酒店集中，环境开阔安静且空气湿度略高" }
      ],
      avoid: "初抵拉萨（海拔3650米）首选带弥散式供氧和加湿器的酒店，头两晚不要洗太热的长澡，避免诱发高反。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥550–1,150/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "藏式客栈", name: "拉萨平措康桑观景酒店", query: "拉萨平措康桑观景酒店 拉萨", area: "朵森格北路", priceCny: 360, priceHint: "约¥260–480", note: "老牌进藏玩家据点，顶楼露台直面布达拉宫夜景", lat: 29.6552, lng: 91.1243 },
        { tier: "口碑供氧", name: "拉萨香格里拉大酒店", query: "拉萨香格里拉大酒店 拉萨", area: "罗布林卡路", priceCny: 1180, priceHint: "约¥950–1,550", note: "距布达拉宫步行可达，配专业氧吧与扎实供氧设施", lat: 29.6517, lng: 91.1045 },
        { tier: "设计精品", name: "松赞拉萨曲吉林卡酒店", query: "松赞拉萨曲吉林卡酒店 拉萨", area: "城关区林卡路", priceCny: 1980, priceHint: "约¥1,650–2,500", note: "藏式博物馆级建筑群，多处院落远眺布达拉宫金顶", lat: 29.6442, lng: 91.1489 },
        { tier: "顶级奢华", name: "拉萨瑞吉度假酒店", query: "拉萨瑞吉度假酒店 拉萨", area: "江苏路", priceCny: 2350, priceHint: "约¥1,850–3,000", note: "八廓街南侧奢华地标，金箔泳池与布宫景观露台享誉全藏", lat: 29.6498, lng: 91.1375 },
        { tier: "古城精品", name: "拉萨喜马拉雅·八廓府", query: "拉萨喜马拉雅八廓府 拉萨", area: "八廓古城内", priceCny: 720, priceHint: "约¥580–920", note: "藏式木构庭院带弥散供氧，出门即融入转经人潮", lat: 29.6525, lng: 91.1319 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–50 · 正餐 ¥90–180",
      dishes: [
        { name: "拉萨甜茶与藏面", price: "¥1–2/杯 · ¥10–15/碗", note: "红茶配奶粉熬制微甜丝滑，配牦牛肉汤藏面是拉萨晨间仪式" },
        { name: "牦牛肉汤锅与手抓牦牛肉", price: "¥110–180/锅", note: "高原放养牦牛肉久炖鲜香，配青稞饼与辣椒面" },
        { name: "尼泊尔咖喱烤饼套餐", price: "¥60–95/套", note: "拉萨独有的喜马拉雅跨境风味，玛萨拉咖喱配现烤馕" }
      ],
      spots: [
        { name: "光明港琼甜茶馆", query: "光明港琼甜茶馆 拉萨", type: "百年国民茶馆", price: "人均¥15", priceCny: 15, note: "把零钱放桌上茶妹自动找零，感受最纯粹的拉萨市井日常", lat: 29.6520, lng: 91.1338 },
        { name: "玛吉阿米西餐吧", query: "玛吉阿米 拉萨", type: "地标黄房子", price: "人均¥130", priceCny: 130, note: "八廓街东南角三层黄楼，传说仓央嘉措相遇之地，烤羊排与酸奶", lat: 29.6512, lng: 91.1335 },
        { name: "雪域餐厅", query: "雪域餐厅 拉萨", type: "老牌藏尼餐厅", price: "人均¥85", priceCny: 85, note: "大昭寺旁开店数十年的传奇，藏式酸奶、咖喱与牦牛肉盖饭皆稳", lat: 29.6531, lng: 91.1292 },
        { name: "娜玛瑟德餐厅（宇拓路店）", query: "娜玛瑟德餐厅 宇拓路店 拉萨", type: "尼泊尔印度菜", price: "人均¥95", priceCny: 95, note: "拉萨人气最高的尼泊尔风味，玛萨拉鸡与芝士烤馕必点", lat: 29.6536, lng: 91.1268 },
        { name: "措姆凉粉", query: "措姆凉粉 拉萨", type: "人气街头小吃", price: "人均¥20", priceCny: 20, note: "秘制藏式辣酱拌豌豆凉粉与炸土豆，拉萨学生与本地人最爱", lat: 29.6543, lng: 91.1342 }
      ],
      tip: "八廓街逛吃顺时针随转经人流行走；甜茶馆内请勿对着年长藏民举镜头近距离拍摄，进店尊重当地风俗。"
    }
  },

  jerusalem: {
    stay: {
      districts: [
        { name: "西耶路撒冷中心（马米拉与雅法街）", tag: "首推 · 轻轨直达老城", why: "步行10分钟到雅法门，轻轨贯穿全城，餐饮治安与夜间便利度最佳" },
        { name: "德国侨民区（German Colony）", tag: "文艺静谧", why: "百年石屋咖啡街与独立书店云集，避开老城人流喧嚣" }
      ],
      avoid: "周五日落至周六日落为安息日（Shabbat），西耶路撒冷几乎所有犹太餐厅与公交停运，需提前备粮或去东城/老城用餐。",
      priceTiers: { budget: "¥420–780/晚", mid: "¥1,200–2,100/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Abraham Jerusalem", query: "Abraham Hostel Jerusalem, Jerusalem", area: "雅法街大卫广场", priceCny: 420, priceHint: "约¥320–580", note: "中东口碑第一青旅兼标间，提供马萨达、死海等一日拼团", lat: 31.7842, lng: 35.2143 },
        { tier: "设计精品", name: "Arthur Hotel", query: "Arthur Hotel Jerusalem, Jerusalem", area: "本·耶胡达步行街", priceCny: 1380, priceHint: "约¥1,100–1,750", note: "1930年代英属委任时期复古风格，每天傍晚提供免费红酒小吃", lat: 31.7815, lng: 35.2179 },
        { tier: "历史东城", name: "The American Colony Hotel", query: "The American Colony Hotel, Jerusalem", area: "东耶路撒冷", priceCny: 2650, priceHint: "约¥2,150–3,300", note: "百年奥斯曼帕夏宅邸，战地记者与外交官下榻的传奇绿洲花园", lat: 31.7916, lng: 35.2297 },
        { tier: "老城门外奢华", name: "Mamilla Hotel", query: "Mamilla Hotel, Jerusalem", area: "马米拉大道", priceCny: 3400, priceHint: "约¥2,800–4,500", note: "极简耶路撒冷石现代奢华，天台酒廊直视老城城墙与大卫塔", lat: 31.7775, lng: 35.2226 },
        { tier: "传奇国宾", name: "King David Hotel Jerusalem", query: "King David Hotel Jerusalem, Jerusalem", area: "大卫王街", priceCny: 4600, priceHint: "约¥3,800–6,000", note: "1931年落成的历史传奇酒店，接待无数元首并俯瞰老城全貌", lat: 31.7744, lng: 35.2224 }
      ]
    },
    food: {
      budgetText: "简餐 ¥70–120 · 正餐 ¥220–420",
      dishes: [
        { name: "耶路撒冷混合烤内脏（Meorav Yerushalmi）", price: "45–68谢克尔（约¥88–135）", note: "鸡心、鸡肝与香料铁板爆炒塞入温热皮塔饼" },
        { name: "北非番茄烤蛋（Shakshuka）", price: "48–70谢克尔（约¥95–140）", note: "香料番茄红椒酱滚煮溏心蛋，配酥脆哈拉面包蘸食" },
        { name: "阿拉伯芝士丝甜点（Knafeh）", price: "20–32谢克尔（约¥40–65）", note: "拉丝软奶酪覆焦脆细面丝淋橙花糖浆撒开心果碎" }
      ],
      spots: [
        { name: "Machane Yehuda Market", query: "Mahane Yehuda Market, Jerusalem", type: "百年中央市集", price: "人均¥110", priceCny: 110, note: "白天是香料、哈瓦糖与炸丸子市集，入夜变身音乐酒吧街", lat: 31.7850, lng: 35.2122 },
        { name: "Machneyuda", query: "Machneyuda Restaurant, Jerusalem", type: "人气创意以色列菜", price: "人均¥380", priceCny: 380, note: "市集旁全城最难订的沸腾厨房，玉米糊配松露菌菇是招牌", lat: 31.7852, lng: 35.2111 },
        { name: "Jaffar Sweets", query: "Jaffar Sweets, Old City, Jerusalem", type: "老城百年甜点", price: "人均¥40", priceCny: 40, note: "穆斯林区大马士革门内，1951年至今全老城最负盛名的热Knafeh", lat: 31.7798, lng: 35.2314 },
        { name: "Abu Shukri", query: "Abu Shukri Restaurant, Old City, Jerusalem", type: "老城豆泥传奇", price: "人均¥65", priceCny: 65, note: "苦路旁简陋却传奇的小店，全耶路撒冷公认顶级现磨鹰嘴豆泥", lat: 31.7796, lng: 35.2323 },
        { name: "Azura", query: "Azura Restaurant, Mahane Yehuda, Jerusalem", type: "伊拉克犹太炖菜", price: "人均¥155", priceCny: 155, note: "市集内用煤油炉慢炖半世纪的家常烤茄子塞肉与牛尾汤", lat: 31.7848, lng: 35.2131 }
      ],
      tip: "出行前务必关注实时安全局势；进入圣殿山、哭墙及教堂着装需遮盖肩膝，洁食餐厅严格肉奶分离。"
    }
  },

  salzburg: {
    stay: {
      districts: [
        { name: "老城左岸（Altstadt）", tag: "首推 · 音乐史诗核心", why: "粮食胡同、莫扎特出生地、大教堂与城堡缆车全在10分钟步程内" },
        { name: "老城右岸（米拉贝尔与林茨街）", tag: "高性价比 · 火车站近", why: "步行可至米拉贝尔宫与主火车站，拉行李最省力且房价比左岸友好" }
      ],
      avoid: "7月底至8月底萨尔茨堡音乐节期间酒店翻倍且一房难求，务必提前4–6个月锁定。",
      priceTiers: { budget: "¥450–780/晚", mid: "¥1,100–1,900/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Yoho International Youth Hostel", query: "Yoho International Youth Hostel, Salzburg, Austria", area: "右岸火车站附近", priceCny: 390, priceHint: "约¥280–520", note: "步行10分钟至火车站与米拉贝尔宫，每晚循环放映《音乐之声》", lat: 47.8087, lng: 13.0472 },
        { tier: "精品高性价比", name: "Motel One Salzburg-Mirabell", query: "Motel One Salzburg-Mirabell, Salzburg, Austria", area: "萨尔察赫河畔", priceCny: 880, priceHint: "约¥720–1,100", note: "河畔步行15分钟进老城，设计简洁现代且河景极佳", lat: 47.8098, lng: 13.0384 },
        { tier: "百年老城", name: "Hotel Wolf", query: "Hotel Wolf, Salzburg, Austria", area: "左岸大教堂旁", priceCny: 1480, priceHint: "约¥1,200–1,850", note: "1429年历史建筑改建，卡普齐纳山脚下温馨古典精品", lat: 47.7981, lng: 13.0487 },
        { tier: "音乐传奇", name: "Hotel Goldener Hirsch", query: "Hotel Goldener Hirsch, Salzburg, Austria", area: "粮食胡同", priceCny: 3150, priceHint: "约¥2,500–4,200", note: "1407年诞生的金色雄鹿酒店，紧邻音乐节大厅，满屋奥地利乡绅古董", lat: 47.7999, lng: 13.0422 },
        { tier: "顶级奢华", name: "Hotel Sacher Salzburg", query: "Hotel Sacher Salzburg, Salzburg, Austria", area: "萨尔察赫河右岸", priceCny: 3900, priceHint: "约¥3,200–5,200", note: "1866年大酒店，推窗直望萨尔茨堡要塞并可品原版萨赫蛋糕", lat: 47.8027, lng: 13.0439 }
      ]
    },
    food: {
      budgetText: "简餐 ¥75–120 · 正餐 ¥210–380",
      dishes: [
        { name: "萨尔茨堡蛋白霜甜点（Salzburger Nockerl）", price: "€14–22（约¥110–175）", note: "三座雪山造型的热蓬松舒芙蕾，象征环绕老城的三座山丘" },
        { name: "维也纳炸小牛排（Wiener Schnitzel）", price: "€22–30（约¥175–240）", note: "锤薄小牛排裹面包糠猪油炸至鼓泡酥脆，配越橘果酱" },
        { name: "奥地利清炖牛肉（Tafelspitz）", price: "€22–28（约¥175–225）", note: "鲜嫩牛臀肉配苹果辣根酱与香葱酱，皇室经典主菜" }
      ],
      spots: [
        { name: "St. Peter Stiftskulinarium", query: "St. Peter Stiftskulinarium, Salzburg, Austria", type: "公元803年餐厅", price: "人均¥360", priceCny: 360, note: "欧洲有记载最古老的餐厅，圣彼得修道院拱顶内享经典奥餐", lat: 47.7970, lng: 13.0457 },
        { name: "Augustiner Bräu Kloster Mülln", query: "Augustiner Brau Kloster Mulln, Salzburg, Austria", type: "修道院啤酒馆", price: "人均¥130", priceCny: 130, note: "1621年僧侣酿造的木桶啤酒，自带陶瓷杯打酒配市集烤猪肘", lat: 47.8058, lng: 13.0329 },
        { name: "Café Tomaselli", query: "Cafe Tomaselli, Salzburg, Austria", type: "百年咖啡馆", price: "人均¥110", priceCny: 110, note: "1703年开业，莫扎特生前常客，蛋糕女郎推盘选甜点极具仪式感", lat: 47.7993, lng: 13.0451 },
        { name: "Café Konditorei Fürst", query: "Cafe Konditorei Furst, Alter Markt, Salzburg, Austria", type: "莫扎特球鼻祖", price: "人均¥65", priceCny: 65, note: "1890年发明莫扎特巧克力球的银蓝锡纸手工原版，仅此四家分店", lat: 47.7992, lng: 13.0456 },
        { name: "Bärenwirt", query: "Barenwirt, Salzburg, Austria", type: "传统奥地利酒馆", price: "人均¥210", priceCny: 210, note: "1663年河畔老酒馆，酥脆炸鸡（Backhendl）与炸牛排公认全城最佳", lat: 47.8053, lng: 13.0368 }
      ],
      tip: "买萨尔茨堡卡（Salzburg Card）可覆盖城堡缆车、温特山缆车及全城公交；真正的手工原版莫扎特球是银底蓝字而非红金纸。"
    }
  },

  quito: {
    stay: {
      districts: [
        { name: "历史老城区（Centro Histórico）", tag: "首推 · 世界遗产核心", why: "首批联合国世界遗产，巴洛克金教堂与殖民广场环绕，白天步行观光绝佳" },
        { name: "拉弗洛雷斯塔（La Floresta）", tag: "安全文艺 · 餐饮聚集", why: "画廊、精品咖啡与厄瓜多尔顶级主厨餐厅集中，夜间步行最安心" }
      ],
      avoid: "历史老城夜间商铺早关、街道冷清，天黑后勿独自在老城巷弄游荡，跨区移动一律叫Uber或酒店代叫正规出租车。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥580–1,150/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Secret Garden Quito", query: "Secret Garden Quito, Quito, Ecuador", area: "老城北侧山坡", priceCny: 160, priceHint: "约¥110–240", note: "天台餐厅直望面包山圣母像与老城教堂群，背包客口碑王", lat: -0.2143, lng: -78.5048 },
        { tier: "口碑精品", name: "Hotel Patio Andaluz", query: "Hotel Patio Andaluz, Quito, Ecuador", area: "老城独立广场旁", priceCny: 880, priceHint: "约¥720–1,100", note: "16世纪国家文物级殖民拱廊庭院，步行2分钟达独立广场", lat: -0.2186, lng: -78.5117 },
        { tier: "文艺设计", name: "IKALA Quito Hotel", query: "IKALA Quito Hotel, Quito, Ecuador", area: "玛丽斯卡尔/拉弗洛雷斯塔交界", priceCny: 720, priceHint: "约¥580–900", note: "翻新老别墅配庭院花园，前往现代餐饮区极方便", lat: -0.2055, lng: -78.4932 },
        { tier: "老城奢华", name: "Casa Gangotena", query: "Casa Gangotena, Quito, Ecuador", area: "圣弗朗西斯科广场", priceCny: 2850, priceHint: "约¥2,300–3,600", note: "罗莱夏朵成员，前总统家族百年豪宅，露台俯瞰老城与皮钦查火山", lat: -0.2207, lng: -78.5152 },
        { tier: "遗产精品", name: "Illa Experience Hotel", query: "Illa Experience Hotel, San Marcos, Quito, Ecuador", area: "圣马科斯艺术街区", priceCny: 2100, priceHint: "约¥1,700–2,700", note: "仅10间房的百年老宅，提供水彩、木雕与巧克力本土手作体验", lat: -0.2233, lng: -78.5076 }
      ]
    },
    food: {
      budgetText: "简餐 ¥30–55 · 正餐 ¥110–220",
      dishes: [
        { name: "安第斯奶酪土豆汤（Locro de Papa）", price: "$5–9（约¥36–65）", note: "绵密黄土豆浓汤配牛油果片、农家奶酪与爆玉米，高原暖胃神器" },
        { name: "厄瓜多尔酸橘汁虾（Ceviche de Camarón）", price: "$8–14（约¥58–100）", note: "偏番茄橙汁汤底风格，配酥脆大蕉片与玉米粒" },
        { name: "香料慢炖烤猪（Hornado）", price: "$6–10（约¥45–72）", note: "整猪慢烤至皮脆肉嫩，配土豆饼、酸辣洋葱丝与玉米" }
      ],
      spots: [
        { name: "Mercado Central de Quito", query: "Mercado Central de Quito, Quito, Ecuador", type: "传统市集", price: "人均¥35", priceCny: 35, note: "体验地道的烤猪Hornado、鲜榨树番茄汁与海鲜汤（Encebollado）", lat: -0.2165, lng: -78.5091 },
        { name: "Nuema", query: "Nuema Restaurant, Quito, Ecuador", type: "拉美50佳先锋菜", price: "人均¥580", priceCny: 580, note: "厄瓜多尔首家登榜世界百佳餐厅，以亚马孙与安第斯生物多样性入菜", lat: -0.2078, lng: -78.4852 },
        { name: "Somos Ecuador", query: "Somos Ecuador Restaurant, Quito, Ecuador", type: "现代厄瓜多尔菜", price: "人均¥195", priceCny: 195, note: "融合本土食材与全球技法的轻松小馆，菜品创意与性价比俱佳", lat: -0.1755, lng: -78.4848 },
        { name: "Hasta La Vuelta Señor", query: "Hasta La Vuelta Senor, Quito, Ecuador", type: "老城传统餐厅", price: "人均¥120", priceCny: 120, note: "大主教宫内三楼拱廊，品尝Locro土豆汤与无花果配奶酪", lat: -0.2194, lng: -78.5123 },
        { name: "Pacari Experience House", query: "Pacari Chocolate House, La Floresta, Quito, Ecuador", type: "国宝巧克力品鉴", price: "人均¥70", priceCny: 70, note: "屡获世界金奖的厄瓜多尔有机单源黑巧品鉴馆", lat: -0.2063, lng: -78.4867 }
      ],
      tip: "基多海拔2850米，通用美元现金，备足$1/$5/$10小额纸币；去加拉帕戈斯前在基多超市补齐防晒与晕船药。"
    }
  },

  datong: {
    stay: {
      districts: [
        { name: "大同古城内（华严寺与鼓楼片区）", tag: "首推 · 古建步行圈", why: "华严寺、善化寺、九龙壁与古城墙全在步行范围，夜游灯光氛围绝佳" },
        { name: "古城东门外与御河西路", tag: "现代舒适 · 方便包车", why: "高星酒店与停车场充裕，前往云冈石窟与恒山悬空寺更顺路" }
      ],
      avoid: "云冈石窟与悬空寺距离市区远且跨方向，悬空寺登临票极为紧俏需提前预约，尽量把两处分两天游览。",
      priceTiers: { budget: "¥140–260/晚", mid: "¥380–750/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济精选", name: "全季酒店（大同古城鼓楼店）", query: "全季酒店 大同古城鼓楼店 大同", area: "古城中心", priceCny: 260, priceHint: "约¥190–350", note: "古城内黄金位置，步行到鼓楼、华严寺和饭馆皆仅数分钟", lat: 40.0928, lng: 113.2974 },
        { tier: "古城精品", name: "大同云冈建国宾馆", query: "大同云冈建国宾馆 大同", area: "迎宾街", priceCny: 540, priceHint: "约¥450–680", note: "大同老牌高星标杆，服务稳健且停车打车都便利", lat: 40.0752, lng: 113.2958 },
        { tier: "禅意院落", name: "大同古城大院酒店", query: "大同古城大院酒店 大同", area: "古城东南邑旁", priceCny: 680, priceHint: "约¥520–880", note: "明清仿古四合院格局，逛完东南邑历史街区回院极惬意", lat: 40.0885, lng: 113.3046 },
        { tier: "国际品质", name: "大同金地豪生大酒店", query: "大同金地豪生大酒店 大同", area: "平城区文兴路", priceCny: 520, priceHint: "约¥420–680", note: "御东新区设施宽敞新净，近大同市博物馆与美术馆", lat: 40.0748, lng: 113.3685 },
        { tier: "野奢/云冈近邻", name: "云冈美高大酒店", query: "云冈美高大酒店 大同", area: "魏都大道", priceCny: 480, priceHint: "约¥380–620", note: "去往云冈石窟方向出城顺畅，客房宽敞性价比高", lat: 40.0835, lng: 113.2792 }
      ]
    },
    food: {
      budgetText: "简餐 ¥20–40 · 正餐 ¥75–140",
      dishes: [
        { name: "大同刀削面", price: "¥12–22/碗", note: "中厚边薄棱角分明，浇上浓郁猪肉臊子配卤蛋与豆干" },
        { name: "浑源凉粉", price: "¥10–16/碗", note: "土豆淀粉制成的晶莹凉粉，浇老陈醋、辣椒油、莲花豆与豆腐干" },
        { name: "黄米凉糕与铜锅涮羊肉", price: "¥28–90", note: "软糯黄米蘸桂花蜜清甜解腻，塞北羊肉鲜嫩无膻" }
      ],
      spots: [
        { name: "紫泥369粗粮季（鼓楼店）", query: "紫泥369粗粮季 鼓楼店 大同", type: "晋北菜人气王", price: "人均¥80", priceCny: 80, note: "大同最火的晋北融合菜，黄米凉糕、沙棘醪糟与铜锅油肉必点", lat: 40.0919, lng: 113.2977 },
        { name: "凤临阁（古城总店）", query: "凤临阁 大同", type: "五百年中华老字号", price: "人均¥115", priceCny: 115, note: "仿古木雕酒楼华美非凡，招牌百花烧麦造型精致皮薄馅鲜", lat: 40.0924, lng: 113.2943 },
        { name: "龙聚祥烧麦馆（鼓楼东街店）", query: "龙聚祥烧麦馆 大同", type: "百年烧麦老店", price: "人均¥75", priceCny: 75, note: "羊肉大葱烧麦、百花烧麦与大同铜火锅一应俱全", lat: 40.0920, lng: 113.3011 },
        { name: "东方削面（仿古街总店）", query: "东方削面 仿古街 大同", type: "本地削面连锁", price: "人均¥28", priceCny: 28, note: "标准化的地道大同刀削面，传统猪肉臊子配丸子鸡蛋百吃不厌", lat: 40.0938, lng: 113.2940 },
        { name: "老爷庙风味美食府", query: "老爷庙风味美食府 大同", type: "地道市井馆", price: "人均¥70", priceCny: 70, note: "本地人爱去的平价馆子，过油肉、什锦铜锅与兔头分量极足", lat: 40.0897, lng: 113.2989 }
      ],
      tip: "凤临阁与紫泥369饭点排队常超1小时，务必在公众号提前取号或11:00前/16:30错峰就餐。"
    }
  },

  pokhara: {
    stay: {
      districts: [
        { name: "费瓦湖畔北区（North Lakeside）", tag: "首推 · 安静望雪山", why: "避开南段酒吧街喧闹，清晨拉开窗帘即见鱼尾峰与费瓦湖晨雾" },
        { name: "湖畔中区（Central Lakeside）", tag: "徒步补给最便利", why: "户外装备店、登山证办理代理、餐厅与滑翔伞集合点高度集中" }
      ],
      avoid: "湖畔南段（Hallan Chowk周边）夜间现场摇滚酒吧持续至深夜，徒步出发前早睡建议往北选房。",
      priceTiers: { budget: "¥80–180/晚", mid: "¥350–780/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济旅馆", name: "Kiwi Backpackers Hostel", query: "Kiwi Backpackers Hostel, Pokhara, Nepal", area: "湖畔北区", priceCny: 100, priceHint: "约¥70–150", note: "花园宁静干净，安纳普尔纳徒步拼伴与寄存大件行李极方便", lat: 28.2145, lng: 83.9566 },
        { tier: "湖畔精品", name: "Temple Tree Resort & Spa", query: "Temple Tree Resort and Spa, Pokhara, Nepal", area: "湖畔中心", priceCny: 680, priceHint: "约¥520–880", note: "喜马拉雅石木结构庭院配葱郁泳池，位置与度假感完美平衡", lat: 28.2063, lng: 83.9597 },
        { tier: "湖景度假", name: "Fish Tail Lodge", query: "Fish Tail Lodge, Pokhara, Nepal", area: "费瓦湖半岛", priceCny: 980, priceHint: "约¥800–1,300", note: "须乘手拉木筏渡湖抵达的传奇半岛酒店，直面鱼尾峰倒影", lat: 28.2055, lng: 83.9636 },
        { tier: "山巅奢华", name: "Sarangkot Mountain Lodge", query: "Sarangkot Mountain Lodge, Pokhara, Nepal", area: "萨朗科山脊", priceCny: 1550, priceHint: "约¥1,250–1,950", note: "躺床看安纳普尔纳日照金山与山谷滑翔伞齐飞", lat: 28.2439, lng: 83.9488 },
        { tier: "顶级隐奢", name: "The Pavilions Himalayas The Farm", query: "The Pavilions Himalayas The Farm, Pokhara, Nepal", area: "稻田山谷", priceCny: 2250, priceHint: "约¥1,800–2,900", note: "全有机生态农庄别墅，100%环保可持续与绝美田园山景", lat: 28.2041, lng: 83.9245 }
      ]
    },
    food: {
      budgetText: "简餐 ¥20–45 · 正餐 ¥65–130",
      dishes: [
        { name: "尼泊尔国民手抓饭（Dal Bhat）", price: "350–650卢比（约¥19–35）", note: "扁豆汤、米饭、咖喱肉菜与泡菜组合，传统可无限免费续饭续汤" },
        { name: "喜马拉雅蒸饺（Momo）", price: "250–450卢比（约¥14–25）", note: "水牛肉、鸡肉或蔬菜馅，配番茄芝麻辣酱极解馋" },
        { name: "藏式热汤面（Thukpa）", price: "300–500卢比（约¥16–28）", note: "高原徒步归来最暖胃的香料炖肉蔬菜汤面" }
      ],
      spots: [
        { name: "Moondance Restaurant", query: "Moondance Restaurant, Lakeside, Pokhara, Nepal", type: "老牌湖畔餐厅", price: "人均¥95", priceCny: 95, note: "经营三十年的品质标杆，炭烤牛排、尼泊尔咖喱与香蕉派俱佳", lat: 28.2094, lng: 83.9583 },
        { name: "Roadhouse Cafe Pokhara", query: "Roadhouse Cafe Pokhara, Lakeside, Pokhara, Nepal", type: "柴火窑烤餐厅", price: "人均¥105", priceCny: 105, note: "徒步归来犒劳自己的意式窑烤披萨与湖畔微风露台", lat: 28.2102, lng: 83.9577 },
        { name: "Thakali Kitchen", query: "Thakali Kitchen, Pokhara, Nepal", type: "正宗尼泊尔套餐", price: "人均¥45", priceCny: 45, note: "塔卡利族最地道铜盘Dal Bhat，酥油拌饭与现炒青菜香极了", lat: 28.2130, lng: 83.9845 },
        { name: "Fresh Elements Restaurant", query: "Fresh Elements Restaurant, Lakeside, Pokhara, Nepal", type: "花园早午餐", price: "人均¥90", priceCny: 90, note: "干净卫生的现磨咖啡、牛油果吐司与东南亚健康餐", lat: 28.2071, lng: 83.9605 },
        { name: "Himalayan Java Coffee Lakeside", query: "Himalayan Java Coffee, Lakeside, Pokhara, Nepal", type: "本土精品咖啡", price: "人均¥40", priceCny: 40, note: "尼泊尔高海拔自有庄园阿拉比卡豆，面湖发呆好去处", lat: 28.2096, lng: 83.9585 }
      ],
      tip: "在尼泊尔全程只喝密封瓶装水或过滤烧开水；10–11月与3–4月旱季雪山能见度最高，雨季慎飞滑翔伞。"
    }
  },

  delphi: {
    stay: {
      districts: [
        { name: "现代德尔斐镇主街（Vasileon Pavlou）", tag: "首推 · 步行至神庙", why: "步行10分钟直达阿波罗神庙遗址与博物馆，山崖阳台俯瞰橄榄林海湾" },
        { name: "阿拉霍瓦山城（Arachova）", tag: "石屋氛围 · 餐饮出彩", why: "距德尔斐车程15分钟的帕纳索斯山坡石镇，冬季滑雪胜地且夜间有烟火气" }
      ],
      avoid: "雅典往返一日团大多中午11点涌入德尔斐，强烈建议住一晚，傍晚赏科林斯湾日落、次晨8点独享神谕圣地。",
      priceTiers: { budget: "¥340–560/晚", mid: "¥680–1,200/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济景致", name: "Hotel Pan Delphi", query: "Hotel Pan Delphi, Delphi, Greece", area: "镇中心悬崖侧", priceCny: 460, priceHint: "约¥360–600", note: "步行8分钟至遗址，南向阳台直望漫山橄榄谷与海湾", lat: 38.4796, lng: 22.4932 },
        { tier: "口碑精品", name: "Fedriades Delphi Hotel", query: "Fedriades Delphi Hotel, Delphi, Greece", area: "镇中心主街", priceCny: 690, priceHint: "约¥540–880", note: "翻新雅致的现代希腊风，早餐丰盛且距博物馆步行10分钟", lat: 38.4801, lng: 22.4945 },
        { tier: "老牌景观", name: "Amalia Hotel Delphi", query: "Amalia Hotel Delphi, Delphi, Greece", area: "镇西入口", priceCny: 980, priceHint: "约¥780–1,280", note: "名师设计的全景露台与室外泳池，视野覆盖整片伊泰阿山谷", lat: 38.4783, lng: 22.4879 },
        { tier: "家庭温馨", name: "Kastalia Boutique Hotel", query: "Kastalia Boutique Hotel, Delphi, Greece", area: "主街中段", priceCny: 760, priceHint: "约¥600–960", note: "干净温暖的石木内装，自家露台餐厅晚餐景致出众", lat: 38.4799, lng: 22.4939 },
        { tier: "阿拉霍瓦精品", name: "Domotel Anemolia Mountain Resort", query: "Domotel Anemolia Mountain Resort, Arachova, Greece", area: "阿拉霍瓦山坡", priceCny: 1350, priceHint: "约¥1,050–1,750", note: "自驾绝配，坐拥帕纳索斯山谷全视野与室内恒温泳池", lat: 38.4789, lng: 22.5812 }
      ]
    },
    food: {
      budgetText: "简餐 ¥60–100 · 正餐 ¥150–260",
      dishes: [
        { name: "福尔马埃拉烤奶酪（Formaela Arachovas）", price: "€8–11（约¥65–88）", note: "德尔斐周边帕纳索斯山地理标志半硬羊奶酪，铁板煎至金黄拉丝" },
        { name: "山间烤羊排与慢炖山羊肉", price: "€15–22（约¥120–175）", note: "山地放养羊配柠檬牛至，肉香纯粹" },
        { name: "菠菜奶酪酥派（Spanakopita）", price: "€5–8（约¥40–65）", note: "手工层层薄脆酥皮夹菠菜与羊奶酪" }
      ],
      spots: [
        { name: "Taverna To Patriko Mas", query: "To Patriko Mas, Delphi, Greece", type: "悬崖景观餐厅", price: "人均¥185", priceCny: 185, note: "德尔斐口碑第一家庭餐馆，露台看科林斯湾日落配炖羊腿", lat: 38.4793, lng: 22.4926 },
        { name: "Taverna Vakhos", query: "Taverna Vakhos, Delphi, Greece", type: "老牌山景小馆", price: "人均¥170", priceCny: 170, note: "大露台俯瞰橄榄林，烤Formaela奶酪与烤茄子必点", lat: 38.4794, lng: 22.4940 },
        { name: "Dion Taverna", query: "Dion Taverna, Delphi, Greece", type: "传统希腊小馆", price: "人均¥155", priceCny: 155, note: "本地风味实在不游客化，炖兔肉与陶罐牛肉颇受欢迎", lat: 38.4800, lng: 22.4922 },
        { name: "Iniochos Restaurant", query: "Iniochos Restaurant, Delphi, Greece", type: "家庭菜馆", price: "人均¥160", priceCny: 160, note: "以青铜御者雕像命名，传统Moussaka和烤肉拼盘稳健", lat: 38.4795, lng: 22.4935 },
        { name: "Kaplanis Taverna", query: "Kaplanis Taverna, Arachova, Greece", type: "阿拉霍瓦百年烤肉", price: "人均¥180", priceCny: 180, note: "自驾顺路必吃的帕纳索斯山乡炭烤羊排与红酒炖公鸡", lat: 38.4799, lng: 22.5869 }
      ],
      tip: "德尔斐遗址沿山坡攀升且少遮荫，夏日务必清晨入园并带足饮水；别漏掉下方免费开放的雅典娜圣殿（Tholos）。"
    }
  },

  meteora: {
    stay: {
      districts: [
        { name: "卡斯特拉基村（Kastraki）", tag: "首推 · 巨岩脚下", why: "直接嵌入砂岩柱群怀抱，推窗即是悬崖修道院与星空，步行可走古道上山" },
        { name: "卡兰巴卡镇（Kalambaka）", tag: "火车巴士枢纽 · 餐饮多", why: "交通接驳最省心，超市、租车行与餐厅选择比小村丰富" }
      ],
      avoid: "各座天空修道院每周轮流闭馆1–2天，且对男女着装要求严格（女性须穿长裙、不可露肩），安排日程前务必核对开放表。",
      priceTiers: { budget: "¥300–520/晚", mid: "¥680–1,250/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济旅馆", name: "Meteora Central Hostel", query: "Meteora Central Hostel, Kalambaka, Greece", area: "卡兰巴卡镇中心", priceCny: 260, priceHint: "约¥180–360", note: "距巴士站与餐厅几步之遥，可方便报日落拼团", lat: 39.7052, lng: 21.6274 },
        { tier: "巨岩民宿", name: "Guesthouse Tsikeli", query: "Hotel Tsikeli, Kastraki, Greece", area: "卡斯特拉基村", priceCny: 780, priceHint: "约¥620–1,020", note: "仅限成人精品石屋，紧贴巨岩峭壁且早餐极精致", lat: 39.7176, lng: 21.6203 },
        { tier: "巨岩脚下", name: "Doupiani House", query: "Doupiani House, Kastraki, Greece", area: "卡斯特拉基村口", priceCny: 690, priceHint: "约¥540–880", note: "房间阳台直面圣尼古拉斯修道院巨岩，摄影师挚爱", lat: 39.7163, lng: 21.6212 },
        { tier: "泳池度假", name: "Divani Meteora Hotel", query: "Divani Meteora Hotel, Kalambaka, Greece", area: "卡兰巴卡山麓", priceCny: 1180, priceHint: "约¥920–1,550", note: "镇上高水准四星，宽敞泳池与客房直望迈泰奥拉石柱群", lat: 39.7033, lng: 21.6307 },
        { tier: "高端精品", name: "Grand Meteora Hotel", query: "Grand Meteora Hotel, Kastraki, Greece", area: "卡斯特拉基高地", priceCny: 1450, priceHint: "约¥1,150–1,900", note: "俯瞰整片巨岩群的现代奢华酒店，带室内温水池与水疗", lat: 39.7141, lng: 21.6164 }
      ]
    },
    food: {
      budgetText: "简餐 ¥55–90 · 正餐 ¥140–240",
      dishes: [
        { name: "塞萨利松露蘑菇烩面与烤肉", price: "€12–18（约¥95–145）", note: "迈泰奥拉周边盛产野生黑松露与蘑菇，香气馥郁" },
        { name: "传统陶罐慢炖牛肉（Stifado）", price: "€13–17（约¥105–135）", note: "红酒、肉桂与珍珠小洋葱炖牛肉，浓郁微甜" },
        { name: "碳烤香肠（Loukaniko）配羊奶酪", price: "€9–14（约¥72–112）", note: "色萨利乡村橙皮大葱香肠，下酒绝配" }
      ],
      spots: [
        { name: "Taverna Gardenia", query: "Taverna Gardenia, Kastraki, Greece", type: "乡村家庭餐馆", price: "人均¥155", priceCny: 155, note: "卡斯特拉基村头高分老馆，柠檬烤羊与炖牛肉锅物极佳", lat: 39.7165, lng: 21.6184 },
        { name: "Meteora Restaurant", query: "Meteora Restaurant, Kalambaka, Greece", type: "百年家族厨房", price: "人均¥165", priceCny: 165, note: "1925年至今由祖母配方传承，可进开放橱柜自选当日慢炖菜", lat: 39.7061, lng: 21.6272 },
        { name: "Taverna Ziogas", query: "Taverna Ziogas, Kastraki, Greece", type: "巨岩下烤肉馆", price: "人均¥160", priceCny: 160, note: "庭院仰望岩壁，招牌炭烤羊排与传统奶酪酥派", lat: 39.7169, lng: 21.6189 },
        { name: "Valia Calda", query: "Valia Calda Restaurant, Kalambaka, Greece", type: "现代希腊小馆", price: "人均¥190", priceCny: 190, note: "本地食材升级版，黑松露蘑菇意面与慢烤猪颈肉很出彩", lat: 39.7058, lng: 21.6266 },
        { name: "Taverna Panellinion", query: "Taverna Panellinion, Kalambaka, Greece", type: "广场老酒馆", price: "人均¥150", priceCny: 150, note: "主广场树荫下用餐，炖小牛肉与烤蔬菜性价比出色", lat: 39.7044, lng: 21.6278 }
      ],
      tip: "修道院门口提供围裙借用但建议自备长裙或丝巾；拍日落最佳机位在Psaropetra观景岩，需提前45分钟占位。"
    }
  },

  agra: {
    stay: {
      districts: [
        { name: "泰姬陵东门与泰姬甘吉区（Taj Ganj）", tag: "首推 · 晨冲泰姬陵", why: "步行或电瓶车5分钟直达泰姬陵东门，早5:30排队看日出最省事" },
        { name: "法塔赫巴德路酒店带（Fatehabad Road）", tag: "国际五星 · 安静卫生", why: "高端酒店与正规餐厅集中，避开老城嘈杂与拉客困扰" }
      ],
      avoid: "泰姬陵每周五闭馆不对游客开放！切勿轻信街边自称官方导游或低价玉石/大理石工坊拉客。",
      priceTiers: { budget: "¥110–240/晚", mid: "¥550–1,200/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Joey's Hostel Agra", query: "Joey's Hostel Agra, Agra, India", area: "泰姬陵东门旁", priceCny: 120, priceHint: "约¥80–180", note: "天台直望泰姬陵穹顶，距东门步行仅百米", lat: 27.1695, lng: 78.0468 },
        { tier: "口碑中端", name: "Crystal Sarovar Premiere Agra", query: "Crystal Sarovar Premiere Agra, Agra, India", area: "法塔赫巴德路", priceCny: 640, priceHint: "约¥500–820", note: "高层套房与泳池远眺泰姬陵，卫生与服务稳健", lat: 27.1597, lng: 78.0494 },
        { tier: "莫卧儿园林", name: "ITC Mughal, A Luxury Collection Resort", query: "ITC Mughal Agra, Agra, India", area: "法塔赫巴德路", priceCny: 1350, priceHint: "约¥1,050–1,800", note: "曾获阿迦汗建筑奖的红砖莫卧儿庭院，配顶级水疗与名餐厅", lat: 27.1614, lng: 78.0442 },
        { tier: "高标五星", name: "Tajview Agra-IHCL SeleQtions", query: "Tajview Agra, Agra, India", area: "法塔赫巴德路", priceCny: 1120, priceHint: "约¥880–1,450", note: "塔塔集团老牌五星，花园景致开阔且泰姬陵视野室受欢迎", lat: 27.1628, lng: 78.0401 },
        { tier: "传奇顶奢", name: "The Oberoi Amarvilas", query: "The Oberoi Amarvilas, Agra, India", area: "泰姬陵东门600米", priceCny: 6200, priceHint: "约¥5,000–8,500", note: "每间客房均直面泰姬陵无遮挡景致，全球公认一生必住宫殿酒店", lat: 27.1679, lng: 78.0493 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–55 · 正餐 ¥110–280",
      dishes: [
        { name: "莫卧儿炭烤鸡与奶油咖喱（Mughlai Chicken）", price: "350–650卢比（约¥30–55）", note: "腰果、藏红花与温和香料慢炖，阿格拉皇室料理精髓" },
        { name: "冬瓜糖（Agra Petha）", price: "150–300卢比/盒（约¥13–26）", note: "莫卧儿宫廷流传的半透明糖渍冬瓜，玫瑰与藏红花味最经典" },
        { name: "烤羊肉串（Galouti & Seekh Kebab）", price: "400–750卢比（约¥35–65）", note: "数十种香料腌制入口即化，配现烤大蒜馕" }
      ],
      spots: [
        { name: "Peshawri at ITC Mughal", query: "Peshawri ITC Mughal, Agra, India", type: "顶级西北边境烤肉", price: "人均¥320", priceCny: 320, note: "印度殿堂级炭烤餐厅，24小时慢熬黑扁豆（Dal Bukhara）封神", lat: 27.1615, lng: 78.0443 },
        { name: "Pinch of Spice", query: "Pinch of Spice, Fatehabad Road, Agra, India", type: "人气莫卧儿餐厅", price: "人均¥110", priceCny: 110, note: "阿格拉卫生与风味兼优的口碑名店，奶油鸡与大蒜馕稳定不踩雷", lat: 27.1592, lng: 78.0454 },
        { name: "Sheroes Hangout Cafe", query: "Sheroes Hangout Cafe, Agra, India", type: "公益主题咖啡馆", price: "人均¥55", priceCny: 55, note: "由硫酸袭击幸存女性自主经营的温暖咖啡馆，以捐赠制支持公益", lat: 27.1621, lng: 78.0419 },
        { name: "Dasaprakash", query: "Dasaprakash, Agra, India", type: "南印素食老字号", price: "人均¥65", priceCny: 65, note: "吃腻重油北印咖喱时必去，现烙薄脆米饼（Masala Dosa）清爽美味", lat: 27.1666, lng: 78.0177 },
        { name: "Panchi Petha Store", query: "Panchi Petha Store, Hari Parvat, Agra, India", type: "百年甜点老店", price: "人均¥35", priceCny: 35, note: "认准原厂老店购买正宗阿格拉冬瓜糖，避开仿冒山寨店", lat: 27.1976, lng: 78.0067 }
      ],
      tip: "肠胃敏感者全程避免生沙拉、冰块与路边切块水果；买Petha认准Panchi Petha直营门店，防出租车司机带去拿回扣的假店。"
    }
  },

  rio: {
    stay: {
      districts: [
        { name: "伊帕内玛与莱布隆（Ipanema & Leblon）", tag: "首推 · 安全优雅海滩", why: "治安显著优于科帕卡巴纳，精品店、地铁与日落海滩氛围一流" },
        { name: "科帕卡巴纳（Copacabana）", tag: "经典地标 · 选择丰富", why: "4公里月牙海滩与黑白波浪石砖大道，中端酒店与交通极便利" }
      ],
      avoid: "切勿佩戴昂贵首饰或边走边举手机在海滩/老城中心逛，夜间绝对避免进入贫民窟周边及天黑后的Lapa孤巷。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥920–1,800/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Ipanema Beach Hostel", query: "Ipanema Beach Hostel, Rio de Janeiro, Brazil", area: "伊帕内玛", priceCny: 260, priceHint: "约¥180–380", note: "步行两分钟即达海滩，社交氛围友好且周边安全", lat: -22.9847, lng: -43.2089 },
        { tier: "文艺山居", name: "Mama Ruisa Boutique Hotel", query: "Mama Ruisa Boutique Hotel, Santa Teresa, Rio de Janeiro, Brazil", area: "圣特雷莎山丘", priceCny: 1380, priceHint: "约¥1,100–1,750", note: "1871年殖民别墅改建，泳池俯瞰瓜纳巴拉湾与面包山", lat: -22.9182, lng: -43.1846 },
        { tier: "海景潮流", name: "Hotel Fasano Rio de Janeiro", query: "Hotel Fasano Rio de Janeiro, Ipanema, Brazil", area: "伊帕内玛海滩", priceCny: 3800, priceHint: "约¥3,100–5,000", note: "Philippe Starck设计，天台无边泳池直望双子峰日落", lat: -22.9866, lng: -43.1945 },
        { tier: "口碑中端", name: "Arena Ipanema Hotel", query: "Arena Ipanema Hotel, Rio de Janeiro, Brazil", area: "阿波多尔岩旁", priceCny: 1120, priceHint: "约¥880–1,450", note: "紧邻看日落最佳点Arpoador岩，屋顶泳池配现代客房", lat: -22.9875, lng: -43.1912 },
        { tier: "百年传奇", name: "Copacabana Palace, A Belmond Hotel", query: "Copacabana Palace A Belmond Hotel, Rio de Janeiro, Brazil", area: "科帕卡巴纳海滩", priceCny: 4200, priceHint: "约¥3,400–5,600", note: "1923年纯白宫殿，南美最负盛名的好莱坞与皇室下榻传奇", lat: -22.9672, lng: -43.1788 }
      ]
    },
    food: {
      budgetText: "简餐 ¥55–95 · 正餐 ¥170–360",
      dishes: [
        { name: "巴西黑豆炖肉饭（Feijoada）", price: "R$65–110（约¥90–155）", note: "传统周六国菜，黑豆慢炖腊肠猪蹄配木薯粉、橙片与甘蓝" },
        { name: "炭火巴西烤肉（Churrasco / Picanha）", price: "R$140–240（约¥195–335）", note: "必吃牛后臀尖Picanha，粗海盐炭烤至外焦里嫩汁水丰盈" },
        { name: "巴西莓果碗（Açaí na Tigela）", price: "R$22–38（约¥30–55）", note: "冰爽原浆巴西莓配香蕉与燕麦，逛完海滩瞬间回血" }
      ],
      spots: [
        { name: "Confeitaria Colombo", query: "Confeitaria Colombo, Rio de Janeiro, Brazil", type: "1894年华美咖啡馆", price: "人均¥120", priceCny: 120, note: "比利时水晶镜与彩绘玻璃穹顶，品葡式蛋挞与里约黄金时代风华", lat: -22.9052, lng: -43.1788 },
        { name: "Churrascaria Palace", query: "Churrascaria Palace, Copacabana, Rio de Janeiro, Brazil", type: "传奇烤肉老店", price: "人均¥320", priceCny: 320, note: "1951年创立的波萨诺瓦风情烤肉殿堂，Picanha与海鲜沙拉吧皆优", lat: -22.9665, lng: -43.1806 },
        { name: "Aprazível", query: "Aprazivel Restaurant, Santa Teresa, Rio de Janeiro, Brazil", type: "山顶花园巴西菜", price: "人均¥280", priceCny: 280, note: "圣特雷莎热带雨林树屋露台，俯瞰里约城景享北部巴西特色菜", lat: -22.9242, lng: -43.1873 },
        { name: "Bar do Mineiro", query: "Bar do Mineiro, Santa Teresa, Rio de Janeiro, Brazil", type: "市井传奇小馆", price: "人均¥115", priceCny: 115, note: "圣特雷莎排队神店，周六Feijoada黑豆饭与炸黑豆丸（Pastel）一绝", lat: -22.9219, lng: -43.1862 },
        { name: "Bibi Sucos", query: "Bibi Sucos, Ipanema, Rio de Janeiro, Brazil", type: "国民果汁吧", price: "人均¥60", priceCny: 60, note: "里约人最爱的鲜榨亚马孙奇果与Açaí碗，逛完伊帕内玛必打卡", lat: -22.9844, lng: -43.2048 }
      ],
      tip: "里约海滩边仅带少量现金与旧手机，切勿把财物留沙滩下水；正餐账单一般含10%自愿服务费，无需重复多给。"
    }
  },

  kashgar: {
    stay: {
      districts: [
        { name: "喀什古城东区与艾提尕尔广场周边", tag: "首推 · 穿越西域巷弄", why: "清晨8点独享光影迷宫、出门喝百年老茶馆与看开城仪式最方便" },
        { name: "人民广场与喀什东湖周边", tag: "现代高星 · 停车便利", why: "适合包车去帕米尔高原（塔县）前夜休整，房间宽敞且隔音好" }
      ],
      avoid: "喀什古城内多为步行巷道车辆不可直达门口，带大箱子提前联系民宿派电瓶车接送；去塔什库尔干务必提前办好边防证。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥450–880/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "古城青旅", name: "喀什老城青年旅舍", query: "喀什老城青年旅舍 喀什", area: "吾斯塘博依路", priceCny: 150, priceHint: "约¥90–220", note: "百年老宅庭院，拼车去帕米尔高原和认识旅伴的经典据点", lat: 39.4718, lng: 75.9912 },
        { tier: "设计民宿", name: "南疆丝路民宿（喀什古城店）", query: "喀什古城 民宿 东城 喀什", area: "喀什古城东区", priceCny: 460, priceHint: "约¥360–620", note: "土黄夯土与维吾尔花砖庭院，屋顶露台俯瞰古城错落民居", lat: 39.4742, lng: 75.9958 },
        { tier: "精品奢华", name: "喀什古城璞舍民宿", query: "喀什古城璞舍民宿 喀什", area: "古城核心巷", priceCny: 880, priceHint: "约¥700–1,150", note: "高颜值侘寂西域风格，藏于古城深处且服务细腻", lat: 39.4728, lng: 75.9935 },
        { tier: "国际高星", name: "喀什丽笙酒店", query: "喀什丽笙酒店 喀什", area: "东湖畔", priceCny: 720, priceHint: "约¥580–950", note: "喀什少有的国际高星酒店，窗外可望东湖与远处雪山轮廓", lat: 39.4766, lng: 76.0085 },
        { tier: "历史地标", name: "喀什其尼瓦克国际酒店", query: "喀什其尼瓦克国际酒店 喀什", area: "色满路", priceCny: 620, priceHint: "约¥480–820", note: "昔日英国驻喀什总领事馆旧址扩建，充满大博弈时代传奇历史", lat: 39.4722, lng: 75.9735 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–45 · 正餐 ¥75–140",
      dishes: [
        { name: "缸子肉与烤包子（Samsa）", price: "¥15–20/缸 · ¥3–5/个", note: "搪瓷缸慢炖清汤羊肉配胡萝卜，刚出馕坑的烤包子咬开爆汁" },
        { name: "手抓饭与缸子羊汤", price: "¥25–45/份", note: "羊油黄萝卜焖米饭铺大块带骨羊肉，配酸奶解腻" },
        { name: "鸽子汤面与烤鸽子", price: "¥35–55/份", note: "喀什一绝，鸽子炖出奶白浓汤配手工拉面" }
      ],
      spots: [
        { name: "百年老茶馆", query: "百年老茶馆 喀什古城 喀什", type: "维吾尔茶馆地标", price: "人均¥40", priceCny: 40, note: "二楼雕花露台喝玫瑰药茶听热瓦普弹唱，喀什最具生命力的文化客厅", lat: 39.4716, lng: 75.9922 },
        { name: "蓝公羊烤肉店", query: "蓝公羊烤肉 喀什", type: "本地烤肉名店", price: "人均¥75", priceCny: 75, note: "本地人扎堆的炭火羊排、烤腰子与凉拌牛肚，火候老辣", lat: 39.4685, lng: 75.9901 },
        { name: "艾力扎提抓饭馆", query: "艾力扎提抓饭馆 喀什", type: "老字号抓饭", price: "人均¥45", priceCny: 45, note: "正午饭点座无虚席，碎肉抓饭与羊腿抓饭香而不腻", lat: 39.4702, lng: 75.9869 },
        { name: "汗巴扎夜市", query: "汗巴扎夜市 喀什", type: "古城大夜市", price: "人均¥55", priceCny: 55, note: "缸子肉、烤鹅蛋、面肺子、酸奶粽子与现榨石榴汁全员到齐", lat: 39.4719, lng: 75.9955 },
        { name: "爷爷的爷爷的爸爸的馕", query: "爷爷的爷爷的爸爸的馕 喀什古城 喀什", type: "网红传统馕房", price: "人均¥20", priceCny: 20, note: "现烤玫瑰酱馕与核桃窝窝馕，刚出坑外脆里软", lat: 39.4730, lng: 75.9942 }
      ],
      tip: "新疆与北京有约2小时日照时差，喀什正餐普遍在14:00与21:00；周日牛羊大巴扎上午10:30–14:00最热闹，别起太早跑空。"
    }
  },

  naples: {
    stay: {
      districts: [
        { name: "基艾亚区（Chiaia）与圣露琪亚海滨", tag: "首推 · 安全优雅", why: "那不勒斯最体面安全的富人区与海滨长廊，直望维苏威火山与蛋堡" },
        { name: "历史中心（Centro Storico / 西班牙区边缘）", tag: "烟火美食核心", why: "披萨名店、圣塞维罗礼拜堂与考古博物馆步行即达，充满生猛意式能量" }
      ],
      avoid: "中央火车站（Garibaldi广场）周边夜间治安较差且脏乱，除非赶极早班火车，不要住车站正对面。",
      priceTiers: { budget: "¥350–620/晚", mid: "¥920–1,650/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Ostello Bello Napoli", query: "Ostello Bello Napoli, Naples, Italy", area: "托莱多大街旁", priceCny: 360, priceHint: "约¥260–480", note: "紧邻最美地铁站Toledo，屋顶露台与免费晚餐意面氛围极佳", lat: 40.8422, lng: 14.2504 },
        { tier: "老城精品", name: "Decumani Hotel De Charme", query: "Decumani Hotel De Charme, Naples, Italy", area: "历史中心", priceCny: 1080, priceHint: "约¥850–1,380", note: "18世纪贵族宫殿大堂金碧辉煌，下楼即融入老城石板路", lat: 40.8482, lng: 14.2543 },
        { tier: "现代高雅", name: "Atelier Inès Arts & Suites", query: "Atelier Ines Arts and Suites, Naples, Italy", area: "萨尼塔区", priceCny: 1250, priceHint: "约¥980–1,600", note: "雕塑家工作室改建的艺术精品，带私密花园庭院", lat: 40.8588, lng: 14.2509 },
        { tier: "海滨经典", name: "Grand Hotel Santa Lucia", query: "Grand Hotel Santa Lucia, Naples, Italy", area: "圣露琪亚海滨", priceCny: 2350, priceHint: "约¥1,850–3,000", note: "1906年新艺术风格海景大酒店，直面蛋堡与卡普里海湾", lat: 40.8306, lng: 14.2494 },
        { tier: "传奇奢华", name: "Grand Hotel Vesuvio", query: "Grand Hotel Vesuvio, Naples, Italy", area: "圣露琪亚海滨", priceCny: 3600, priceHint: "约¥2,900–4,800", note: "1882年名流传奇下榻地，屋顶餐厅俯瞰维苏威火山全景", lat: 40.8299, lng: 14.2484 }
      ]
    },
    food: {
      budgetText: "简餐 ¥45–85 · 正餐 ¥150–290",
      dishes: [
        { name: "正宗那不勒斯玛格丽特披萨（Pizza Margherita）", price: "€6–11（约¥48–88）", note: "圣马扎诺番茄、水牛马苏里拉与480°C柴火窑90秒烤出豹纹软边" },
        { name: "千层贝壳酥（Sfogliatella）", price: "€2.5–4（约¥20–32）", note: "层层酥脆或软皮包裹柑橘乳清奶酪馅，配浓缩咖啡绝配" },
        { name: "油炸海鲜纸筒（Cuoppo di Mare）", price: "€6–9（约¥48–72）", note: "现炸小鱿鱼、鳀鱼与海藻面球装入纸锥，边走边吃" }
      ],
      spots: [
        { name: "L'Antica Pizzeria da Michele", query: "L'Antica Pizzeria da Michele, Naples, Italy", type: "1870年披萨圣殿", price: "人均¥75", priceCny: 75, note: "只卖玛格丽特与海员两款披萨，全城公认朝圣级老字号", lat: 40.8498, lng: 14.2633 },
        { name: "Pizzeria Gino Sorbillo", query: "Gino e Toto Sorbillo, Via dei Tribunali, Naples, Italy", type: "老城排队神店", price: "人均¥95", priceCny: 95, note: "Via dei Tribunali人气之王，有机面粉与水牛奶酪口感惊艳", lat: 40.8505, lng: 14.2554 },
        { name: "Trattoria da Nennella", query: "Trattoria da Nennella, Naples, Italy", type: "西班牙区狂欢馆", price: "人均¥140", priceCny: 140, note: "服务员载歌载舞的市井名馆，招牌土豆奶酪意面（Pasta e Patate）封神", lat: 40.8434, lng: 14.2468 },
        { name: "Gran Caffè Gambrinus", query: "Gran Caffe Gambrinus, Naples, Italy", type: "1860年文学咖啡馆", price: "人均¥65", priceCny: 65, note: "王宫广场旁镀金大厅，站吧台喝€2榛果浓缩配朗姆巴巴蛋糕", lat: 40.8367, lng: 14.2485 },
        { name: "Pasticceria Scaturchio", query: "Pasticceria Scaturchio, Piazza San Domenico Maggiore, Naples, Italy", type: "百年甜点老铺", price: "人均¥45", priceCny: 45, note: "1905年老店，招牌朗姆酒巴巴蛋糕与巧克力Ministeriale", lat: 40.8485, lng: 14.2544 }
      ],
      tip: "那不勒斯老城摩托穿行凶猛，背包放胸前并留意巷口；去庞贝坐环维苏威私铁（Circumvesuviana）看好随身财物。"
    }
  },

  dubrovnik: {
    stay: {
      districts: [
        { name: "普洛切门东侧（Ploče）", tag: "首推 · 明信片全景", why: "步行5–10分钟进老城，同时拥有俯瞰整座红屋顶古城与亚得里亚海的绝佳视角" },
        { name: "皮勒门西侧（Pile）与拉帕德湾", tag: "交通便捷 · 少爬台阶", why: "机场大巴落客点与公交总站所在，拉帕德湾则多沙滩泳池与亲民房价" }
      ],
      avoid: "老城墙内石阶密布且汽车禁入，带28寸大行李箱住城内高处巷子会爬到崩溃，且盛夏城内人声嘈杂至午夜。",
      priceTiers: { budget: "¥450–820/晚", mid: "¥1,350–2,400/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济精品", name: "Rooms Karolina", query: "Rooms Karolina, Dubrovnik, Croatia", area: "老城内", priceCny: 680, priceHint: "约¥500–920", note: "石墙老屋翻新整洁，推门即达史特拉敦主街", lat: 42.6416, lng: 18.1095 },
        { tier: "海湾性价比", name: "Hotel Lapad", query: "Hotel Lapad, Dubrovnik, Croatia", area: "格鲁日港湾", priceCny: 1180, priceHint: "约¥900–1,550", note: "1914年维多利亚海湾老建筑配泳池，坐公交10分钟到老城", lat: 42.6563, lng: 18.0816 },
        { tier: "老城典雅", name: "The Pucić Palace", query: "The Pucic Palace, Dubrovnik, Croatia", area: "老城古市集广场", priceCny: 2650, priceHint: "约¥2,100–3,500", note: "18世纪巴洛克贵族宫殿，全城唯一五星古建大宅", lat: 42.6406, lng: 18.1099 },
        { tier: "绝景奢华", name: "Hotel Excelsior Dubrovnik", query: "Hotel Excelsior Dubrovnik, Dubrovnik, Croatia", area: "普洛切海滨", priceCny: 3850, priceHint: "约¥3,100–5,200", note: "伊丽莎白女王曾下榻，私家礁石海滩露台直望古城全貌", lat: 42.6398, lng: 18.1185 },
        { tier: "悬崖隐奢", name: "Villa Dubrovnik", query: "Villa Dubrovnik, Dubrovnik, Croatia", area: "圣雅科夫悬崖", priceCny: 5400, priceHint: "约¥4,500–7,200", note: "立鼎世成员，快艇接驳老城，纯白现代美学坐拥无敌日落海景", lat: 42.6366, lng: 18.1268 }
      ]
    },
    food: {
      budgetText: "简餐 ¥80–140 · 正餐 ¥240–460",
      dishes: [
        { name: "达尔马提亚墨鱼黑烩饭（Crni Rižot）", price: "€16–24（约¥125–190）", note: "亚得里亚海鲜鱿鱼配墨囊汁与蒜香白葡萄酒慢烩" },
        { name: "斯通新鲜生蚝（Ston Oysters）", price: "€3.5–5/只（约¥28–40）", note: "距杜城一小时的欧洲顶级平坦生蚝，挤柠檬直接生吃" },
        { name: "铁钟慢焖章鱼或羊肉（Peka）", price: "€28–38/人（约¥220–300）", note: "覆盖炙热炭灰铁钟焖烤数小时，通常需提前预订" }
      ],
      spots: [
        { name: "Proto Fish Restaurant", query: "Proto Fish Restaurant, Dubrovnik, Croatia", type: "1886年海鲜老店", price: "人均¥420", priceCny: 420, note: "老城核心百余年海鲜殿堂，二楼露台享炭烤海鱼与黑烩饭", lat: 42.6418, lng: 18.1088 },
        { name: "Pantarul", query: "Pantarul Restaurant, Dubrovnik, Croatia", type: "本地口碑现代菜", price: "人均¥240", priceCny: 240, note: "位于拉帕德区，远离老城游客溢价，品质与酒单极受当地人推崇", lat: 42.6542, lng: 18.0746 },
        { name: "Barba", query: "Barba, Dubrovnik, Croatia", type: "海鲜街头小馆", price: "人均¥120", priceCny: 120, note: "老城小巷高性价比章鱼汉堡与炸沙丁鱼，午间快餐首选", lat: 42.6416, lng: 18.1091 },
        { name: "Buža Bar", query: "Buza Bar, Dubrovnik, Croatia", type: "城墙外悬崖酒吧", price: "人均¥85", priceCny: 85, note: "穿过古城墙“洞口”坐上临海礁石，边看日落跳水边喝冷饮", lat: 42.6395, lng: 18.1097 },
        { name: "Restaurant 360", query: "Restaurant 360, Dubrovnik, Croatia", type: "米其林一星城墙景", price: "人均¥1150", priceCny: 1150, note: "建于中世纪古城墙堡垒之上，俯瞰老港口的极致法克融合餐", lat: 42.6411, lng: 18.1117 }
      ],
      tip: "买Dubrovnik Pass（1日票价与单买城墙票相同）即可免费含城墙、多座博物馆及公交；盛夏早8点开闸上城墙避烈日与邮轮大军。"
    }
  },

  sarajevo: {
    stay: {
      districts: [
        { name: "巴什察尔希亚老城（Baščaršija）", tag: "首推 · 文明十字路口", why: "奥斯曼铜匠街、拉丁桥与奥匈步行街交汇于此，出门即步入千年历史" },
        { name: "米利亚茨卡河畔与费尔哈迪亚街", tag: "奥匈建筑 · 安静平坦", why: "毗邻永恒之火与圣心大教堂，拖箱子比老城鹅卵石路省力得多" }
      ],
      avoid: "老城外围山坡民宅巷道极陡且冬季结冰难行，拖行李者尽量选河谷平地酒店。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥480–880/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Hostel Franz Ferdinand", query: "Hostel Franz Ferdinand, Sarajevo, Bosnia and Herzegovina", area: "奥匈老城中心", priceCny: 180, priceHint: "约¥120–260", note: "一战历史主题精品青旅，距拉丁桥步行3分钟且带单人间", lat: 43.8588, lng: 18.4244 },
        { tier: "奥斯曼精品", name: "Hotel Isa Begov Hamam", query: "Hotel Isa Begov Hamam, Sarajevo, Bosnia and Herzegovina", area: "皇帝清真寺旁", priceCny: 720, priceHint: "约¥580–920", note: "15世纪奥斯曼古浴场改建的文物精品酒店，自带正宗土耳其浴", lat: 43.8573, lng: 18.4316 },
        { tier: "口碑中端", name: "Hotel Sana", query: "Hotel Sana, Sarajevo, Bosnia and Herzegovina", area: "巴什察尔希亚", priceCny: 620, priceHint: "约¥480–800", note: "老城核心现代极简精品，下楼就是烤肉铺与咖啡香", lat: 43.8595, lng: 18.4292 },
        { tier: "传奇地标", name: "Hotel Europe Sarajevo", query: "Hotel Europe, Sarajevo, Bosnia and Herzegovina", area: "奥斯曼与奥匈交界", priceCny: 980, priceHint: "约¥780–1,280", note: "1882年老牌大酒店，坐落于东西文明分界线上的历史见证者", lat: 43.8583, lng: 18.4276 },
        { tier: "现代高星", name: "Swissôtel Sarajevo", query: "Swissotel Sarajevo, Sarajevo, Bosnia and Herzegovina", area: "玛丽金德沃新区", priceCny: 1350, priceHint: "约¥1,080–1,750", note: "萨拉热窝设施最现代化的国际五星，高层全景俯瞰群山河谷", lat: 43.8551, lng: 18.4077 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–50 · 正餐 ¥85–160",
      dishes: [
        { name: "波斯尼亚炭烤肉卷（Ćevapi）", price: "8–12马克（约¥32–48）", note: "炭火烤制牛羊肉条夹松软索蒙烤饼配生洋葱碎与奶油酱（Kajmak）" },
        { name: "手工旋涡肉派（Burek / Pita）", price: "6–10马克（约¥24–40）", note: "极薄手工拉扯面皮卷牛肉、奶酪或菠菜，铁炉烤至外脆内软" },
        { name: "波斯尼亚铜壶咖啡（Bosanska Kafa）", price: "3–5马克（约¥12–20）", note: "铜柄壶现煮配玫瑰软糖与方糖，咬糖呷一口醇厚苦香" }
      ],
      spots: [
        { name: "Ćevabdžinica Željo", query: "Cevabdzinica Zeljo, Sarajevo, Bosnia and Herzegovina", type: "老城烤肉传奇", price: "人均¥45", priceCny: 45, note: "巴什察尔希亚名气最响的烤肉卷老铺，必加一份Kajmak凝脂奶酪", lat: 43.8594, lng: 18.4297 },
        { name: "Buregdžinica Bosna", query: "Buregdzinica Bosna, Sarajevo, Bosnia and Herzegovina", type: "手工肉派老字号", price: "人均¥35", priceCny: 35, note: "铜匠街旁透明橱窗现烤Burek，牛肉与土豆派配酸奶最地道", lat: 43.8597, lng: 18.4311 },
        { name: "Inat Kuća", query: "Inat Kuca, Sarajevo, Bosnia and Herzegovina", type: "倔强之屋传统菜", price: "人均¥130", priceCny: 130, note: "为建市政厅整栋搬迁过河的传奇老屋，主打萨拉热窝炖菜与酿青椒", lat: 43.8584, lng: 18.4337 },
        { name: "Caffe Zlatna Ribica", query: "Caffe Zlatna Ribica, Sarajevo, Bosnia and Herzegovina", type: "古董魔幻酒吧", price: "人均¥55", priceCny: 55, note: "满屋维多利亚古董钟表与油画的奇幻小酒馆，连洗手间都是艺术品", lat: 43.8594, lng: 18.4227 },
        { name: "Kibe Mahala", query: "Kibe Mahala, Sarajevo, Bosnia and Herzegovina", type: "山坡全景老馆", price: "人均¥190", priceCny: 190, note: "半山传统波斯尼亚宴席名店，俯瞰全城夜景享慢烤羊腿", lat: 43.8672, lng: 18.4329 }
      ],
      tip: "波黑马克（BAM）与欧元固定汇率约1.95:1，老城许多老店只收现金；别忘了乘缆车上特雷贝维奇山看1984年冬奥废弃雪橇道。"
    }
  },

  ljubljana: {
    stay: {
      districts: [
        { name: "卢布尔雅那河畔老城（Staro Mesto）", tag: "首推 · 全步行童话区", why: "三重桥、龙桥、中央市场与城堡缆车举步即达，整个老城无汽车喧嚣" },
        { name: "蒂沃利公园与火车站西侧", tag: "安静绿化 · 交通便利", why: "适合计划乘大巴/火车往返布莱德湖与波斯托伊纳溶洞的旅客" }
      ],
      avoid: "老城核心为纯步行区，自驾车无法直接开进酒店门口，需停在外围车库或使用免费绿色Kavalir电动接驳车。",
      priceTiers: { budget: "¥350–620/晚", mid: "¥950–1,750/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "传奇青旅", name: "Hostel Celica", query: "Hostel Celica, Ljubljana, Slovenia", area: "梅特尔科瓦艺术区", priceCny: 360, priceHint: "约¥260–480", note: "前南斯拉夫军事监狱由80位艺术家改造成每间独一无二的艺术牢房", lat: 46.0569, lng: 14.5161 },
        { tier: "河畔精品", name: "Vander Urbani Resort", query: "Vander Urbani Resort, Ljubljana, Slovenia", area: "老城河畔", priceCny: 1480, priceHint: "约¥1,180–1,950", note: "Design Hotels成员，屋顶迷你泳池俯瞰卢布尔雅那城堡与红屋顶", lat: 46.0493, lng: 14.5059 },
        { tier: "设计奢华", name: "Zlata Ladjica Boutique Hotel", query: "Zlata Ladjica Boutique Hotel, Ljubljana, Slovenia", area: "旧城区河岸", priceCny: 2150, priceHint: "约¥1,750–2,800", note: "500年建筑内15间各述斯洛文尼亚历史的主题房，附口碑精酿酒馆", lat: 46.0488, lng: 14.5053 },
        { tier: "百年地标", name: "Grand Hotel Union Eurostars", query: "Grand Hotel Union Eurostars, Ljubljana, Slovenia", area: "普列舍仁广场旁", priceCny: 1320, priceHint: "约¥1,050–1,700", note: "1905年新艺术风格历史大酒店，离三重桥仅100米", lat: 46.0522, lng: 14.5067 },
        { tier: "高空五星", name: "InterContinental Ljubljana", query: "InterContinental Ljubljana, Ljubljana, Slovenia", area: "斯洛文尼亚大道", priceCny: 2350, priceHint: "约¥1,900–3,000", note: "全城最高五星酒店，顶楼餐厅与泳池直望阿尔卑斯雪峰", lat: 46.0567, lng: 14.5063 }
      ]
    },
    food: {
      budgetText: "简餐 ¥65–110 · 正餐 ¥180–340",
      dishes: [
        { name: "卡尼奥拉熏香肠（Kranjska Klobasa）", price: "€8–12（约¥65–95）", note: "欧盟地理标志猪肉熏肠，配酸菜、黑麦面包与现磨辣根芥末" },
        { name: "斯洛文尼亚奶酪面卷（Štruklji）", price: "€6–11（约¥48–88）", note: "可甜可咸的传统卷面点，龙蒿奶酪（Tarragon）与核桃味最经典" },
        { name: "布莱德奶油千层蛋糕（Kremšnita）", price: "€5–7（约¥40–55）", note: "香草卡仕达与打发奶油双层酥皮蛋糕，甜而不腻" }
      ],
      spots: [
        { name: "Odprta Kuhna (Open Kitchen)", query: "Odprta Kuhna, Pogacarjev trg, Ljubljana, Slovenia", type: "周五露天美食节", price: "人均¥110", priceCny: 110, note: "3月至10月每逢晴朗周五举行，全国星级主厨在教堂广场摆摊炫技", lat: 46.0510, lng: 14.5082 },
        { name: "Klobasarna", query: "Klobasarna, Ljubljana, Slovenia", type: "国民香肠专卖", price: "人均¥75", priceCny: 75, note: "大教堂旁小巧名店，专营正宗卡尼奥拉香肠与酸萝卜浓汤（Jota）", lat: 46.0507, lng: 14.5086 },
        { name: "Moji Štruklji Slovenije", query: "Moji Struklji Slovenije, Central Market, Ljubljana, Slovenia", type: "传统点心专门店", price: "人均¥65", priceCny: 65, note: "普列赤尼克拱廊下20多种口味现蒸Štruklji，本地人早午餐最爱", lat: 46.0513, lng: 14.5091 },
        { name: "Gostilna Na Gradu", query: "Gostilna Na Gradu, Ljubljana Castle, Slovenia", type: "城堡现代乡土菜", price: "人均¥280", priceCny: 280, note: "坐落卢布尔雅那城堡庭院内，精选全斯洛文尼亚24个美食区风味", lat: 46.0488, lng: 14.5085 },
        { name: "Čokl Cafe", query: "Cokl Cafe, Krekov trg, Ljubljana, Slovenia", type: "精品手冲咖啡", price: "人均¥45", priceCny: 45, note: "城堡缆车站旁微型精品烘焙馆，主打公平贸易单品豆与拿铁", lat: 46.0507, lng: 14.5105 }
      ],
      tip: "老城所有公共饮水机（包括普列赤尼克设计石泉）均为阿尔卑斯直饮水；去布莱德湖可在主巴士站每小时搭直达大巴。"
    }
  },

  yogyakarta: {
    stay: {
      districts: [
        { name: "普拉维罗塔曼艺术区（Prawirotaman）", tag: "首推 · 精品旅舍与咖啡", why: "文艺画廊、独立咖啡馆与热带泳池精品酒店云集，比马里奥波罗大街安静得多" },
        { name: "苏丹王宫与马里奥波罗周边（Malioboro）", tag: "交通核心 · 步行看王宫", why: "毗邻图古火车站、水宫与传统蜡染市集，包车去婆罗浮屠与普兰巴南方便" }
      ],
      avoid: "想在婆罗浮屠登顶塔身（Temple Structure Ticket），每日限额严格且需配官方导游，务必提前2–3周官网订票，普通票只能远观。",
      priceTiers: { budget: "¥110–220/晚", mid: "¥420–850/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济设计", name: "Greenhost Boutique Hotel Prawirotaman", query: "Greenhost Boutique Hotel Prawirotaman, Yogyakarta, Indonesia", area: "普拉维罗塔曼", priceCny: 360, priceHint: "约¥280–480", note: "工业绿植与水培农场主题设计酒店，屋顶泳池颜值出众", lat: -7.8188, lng: 110.3693 },
        { tier: "爪哇宫廷", name: "The Phoenix Hotel Yogyakarta", query: "The Phoenix Hotel Yogyakarta, Yogyakarta, Indonesia", area: "图古纪念碑旁", priceCny: 720, priceHint: "约¥580–950", note: "1918年荷兰殖民与爪哇传统融合的百年地标酒店，泳池庭院雅致", lat: -7.7824, lng: 110.3685 },
        { tier: "文艺精品", name: "YATS Colony", query: "YATS Colony, Yogyakarta, Indonesia", area: "老城西侧", priceCny: 540, priceHint: "约¥420–720", note: "日惹年轻人最爱的设计社区酒店，配时髦泳池与手冲咖啡厅", lat: -7.8017, lng: 110.3526 },
        { tier: "遗产度假", name: "Plataran Borobudur Resort & Spa", query: "Plataran Borobudur Resort and Spa, Magelang, Indonesia", area: "婆罗浮屠山丘", priceCny: 2650, priceHint: "约¥2,100–3,500", note: "柚木古宅别墅藏于热带丛林，早餐露台直望婆罗浮屠佛塔与默拉皮火山", lat: -7.6194, lng: 110.2072 },
        { tier: "顶级隐奢", name: "Amanjiwo", query: "Amanjiwo, Borobudur, Magelang, Indonesia", area: "婆罗浮屠正对面", priceCny: 9800, priceHint: "约¥8,500–13,000", note: "建筑大师Ed Tuttle神作，神庙式圆形主楼与婆罗浮屠佛塔完美轴线对望", lat: -7.6305, lng: 110.2038 }
      ]
    },
    food: {
      budgetText: "简餐 ¥18–38 · 正餐 ¥65–140",
      dishes: [
        { name: "日惹甜炖菠萝蜜饭（Gudeg）", price: "25,000–45,000印尼盾（约¥11–20）", note: "青菠萝蜜加棕榈糖椰浆慢炖数小时，配卤鸡、辣牛皮与白米饭" },
        { name: "炭烤羊肉串（Sate Klathak）", price: "35,000–55,000印尼盾（约¥16–25）", note: "只用粗盐大蒜调味、以自行车铁辐条串烤的鲜嫩山羊肉" },
        { name: "爪哇香料炭火咖啡（Kopi Joss）", price: "10,000–15,000印尼盾（约¥5–7）", note: "滚烫黑咖啡直接投入一块烧红木炭，激出焦糖炭香" }
      ],
      spots: [
        { name: "Gudeg Yu Djum Wijilan", query: "Gudeg Yu Djum Wijilan, Yogyakarta, Indonesia", type: "1951年国民老字号", price: "人均¥30", priceCny: 30, note: "王宫东门Wijilan古德街传奇名店，正宗干式Gudeg甜香浓郁", lat: -7.8045, lng: 110.3667 },
        { name: "Sate Klathak Pak Pong", query: "Sate Klathak Pak Pong, Bantul, Yogyakarta, Indonesia", type: "铁辐烤肉神店", price: "人均¥40", priceCny: 40, note: "日惹南部排队名店，铁条烤嫩羊配浓郁羊骨咖喱汤（Gulai）", lat: -7.8698, lng: 110.3886 },
        { name: "ViaVia Jogja", query: "ViaVia Jogja, Prawirotaman, Yogyakarta, Indonesia", type: "文艺社交餐厅", price: "人均¥85", priceCny: 85, note: "普拉维罗塔曼地标餐厅，健康印尼菜、手工烘焙与深度文化体验", lat: -7.8191, lng: 110.3712 },
        { name: "Bale Raos The Sultan's Dishes", query: "Bale Raos, Kraton, Yogyakarta, Indonesia", type: "苏丹御膳庭院", price: "人均¥115", priceCny: 115, note: "日惹王宫内获皇室授权的餐厅，复原历代苏丹宫廷菜与香料茶", lat: -7.8091, lng: 110.3637 },
        { name: "Tempo Gelato Prawirotaman", query: "Tempo Gelato Prawirotaman, Yogyakarta, Indonesia", type: "网红意式冰淇淋", price: "人均¥25", priceCny: 25, note: "热带香料、姜黄、百香果与黑巧口味人气极高的解暑圣地", lat: -7.8189, lng: 110.3705 }
      ],
      tip: "日惹传统小吃偏甜，点菜时如喜辣可多要辣椒酱（Sambal）；市内叫车用Grab或Gojek价格透明，防马里奥波罗街头蜡染店拉客。"
    }
  },

  lasvegas: {
    stay: {
      districts: [
        { name: "拉斯维加斯大道中段（Center Strip）", tag: "首推 · 步行看秀核心", why: "百乐宫喷泉、凯撒宫与威尼斯人集中于此，看太阳马戏团与逛主题酒店最省脚" },
        { name: "老城弗里蒙特街（Downtown / Fremont）", tag: "复古霓虹 · 高性价比", why: "无大额度假村税的小众精品酒店居多，保留1950年代赌城原汁霓虹与平价美食" }
      ],
      avoid: "拉斯维加斯大道几乎所有酒店都强制收取$40–$55/晚的度假村费（Resort Fee）+停车费，比价务必看含税总价；周五周六房价比周中贵2–3倍。",
      priceTiers: { budget: "¥480–850/晚", mid: "¥1,250–2,300/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "复古高性价比", name: "El Cortez Hotel & Casino", query: "El Cortez Hotel and Casino, Las Vegas, USA", area: "老城弗里蒙特东", priceCny: 540, priceHint: "约¥400–750", note: "1941年仍在运营的传奇复古酒店，低度假村费且近艺术区", lat: 36.1691, lng: -115.1386 },
        { tier: "中段人气", name: "The LINQ Hotel + Experience", query: "The LINQ Hotel, Las Vegas, USA", area: "大道中段", priceCny: 880, priceHint: "约¥650–1,250", note: "位置绝佳、客房年轻现代，下楼就是豪客摩天轮与餐饮步行街", lat: 36.1180, lng: -115.1704 },
        { tier: "地标喷泉", name: "Bellagio Hotel & Casino", query: "Bellagio Hotel and Casino, Las Vegas, USA", area: "大道黄金中心", priceCny: 2450, priceHint: "约¥1,800–3,400", note: "标志性音乐喷泉、四季温室花展与《O》秀驻场传奇酒店", lat: 36.1126, lng: -115.1767 },
        { tier: "潮流阳台", name: "The Cosmopolitan of Las Vegas", query: "The Cosmopolitan of Las Vegas, Las Vegas, USA", area: "百乐宫隔壁", priceCny: 2650, priceHint: "约¥2,000–3,600", note: "大道极少数带私家露台直望百乐宫喷泉的潮奢酒店，餐厅阵容全城最强", lat: 36.1098, lng: -115.1739 },
        { tier: "顶级奢华", name: "Wynn Las Vegas", query: "Wynn Las Vegas, Las Vegas, USA", area: "大道北段", priceCny: 3250, priceHint: "约¥2,400–4,500", note: "拉斯维加斯维护保养、服务水准与高尔夫景观均列榜首的奢华标杆", lat: 36.1268, lng: -115.1657 }
      ]
    },
    food: {
      budgetText: "简餐 ¥110–180 · 正餐 ¥350–750",
      dishes: [
        { name: "顶级海鲜自助（Las Vegas Buffet）", price: "$65–95（约¥470–690）", note: "雪蟹腿、和牛、生蚝与各国料理无限畅享的赌城特色仪式" },
        { name: "干式熟成牛排（Prime Dry-Aged Steak）", price: "$65–120（约¥470–870）", note: "全美名厨牛排馆云集，炭火炙烤美式带骨肋眼配黑松露土豆泥" },
        { name: "拉斯维加斯中国城亚洲美食", price: "$18–38（约¥130–275）", note: "大道西侧Spring Mountain路隐藏着全美顶级的川菜、拉面与炭火烤肉" }
      ],
      spots: [
        { name: "Bacchanal Buffet at Caesars Palace", query: "Bacchanal Buffet, Caesars Palace, Las Vegas, USA", type: "全美第一自助餐", price: "人均¥620", priceCny: 620, note: "超250道现做菜品的奢华自助殿堂，建议提前网上抢位", lat: 36.1162, lng: -115.1745 },
        { name: "Secret Pizza", query: "Secret Pizza, The Cosmopolitan, Las Vegas, USA", type: "隐藏走廊披萨", price: "人均¥95", priceCny: 95, note: "大都会酒店三楼无招牌黑胶唱片走廊尽头，深夜纽约风味薄脆切片", lat: 36.1098, lng: -115.1740 },
        { name: "Lotus of Siam", query: "Lotus of Siam, Flamingo Road, Las Vegas, USA", type: "詹姆斯比尔德泰菜", price: "人均¥280", priceCny: 280, note: "全美公认最佳泰北餐厅，蒜香脆皮大虾与泰北咖喱面必点", lat: 36.1149, lng: -115.1489 },
        { name: "Tacos El Gordo", query: "Tacos El Gordo, Las Vegas Boulevard, Las Vegas, USA", type: "蒂华纳街头塔可", price: "人均¥90", priceCny: 90, note: "大道北段长龙不断，现切旋转烤猪肉Adobada塔可便宜又惊艳", lat: 36.1329, lng: -115.1645 },
        { name: "Esther's Kitchen", query: "Esther's Kitchen, Arts District, Las Vegas, USA", type: "艺术区手工意面", price: "人均¥290", priceCny: 290, note: "远离赌城游客溢价的本地口碑王，酸种面包配季节意面极受欢迎", lat: 36.1583, lng: -115.1536 }
      ],
      tip: "拉斯维加斯大道看似酒店相邻实则建筑庞大，走两家常需30分钟；自驾美西大环线出发前可在市郊Costco或Target补齐饮水与干粮。"
    }
  },

  luoyang: {
    stay: {
      districts: [
        { name: "老城十字街与应天门周边", tag: "首推 · 盛唐夜游核心", why: "应天门、明堂天堂、丽景门与洛邑古城全在步行/打车起步价内" },
        { name: "洛龙区（龙门高铁站与洛阳博物馆旁）", tag: "新净高星 · 往龙门快", why: "现代宽敞酒店集中，前往龙门石窟与洛阳博物馆极其顺路" }
      ],
      avoid: "每年4月洛阳牡丹文化节期间房价暴涨且全城堵车严重，务必提前1个月订房，优先选地铁1/2号线沿线。",
      priceTiers: { budget: "¥140–260/晚", mid: "¥380–720/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济精选", name: "全季酒店（洛阳应天门地铁站店）", query: "全季酒店 洛阳应天门地铁站店 洛阳", area: "应天门北侧", priceCny: 260, priceHint: "约¥190–350", note: "紧邻应天门与地铁站，看盛唐灯光秀回酒店极省脚", lat: 34.6778, lng: 112.4488 },
        { tier: "唐风庭院", name: "洛阳东山宾馆", query: "洛阳东山宾馆 洛阳", area: "龙门东山温泉区", priceCny: 680, priceHint: "约¥520–880", note: "紧邻龙门石窟与香山寺，依山傍水享天然温泉与园林静谧", lat: 34.5571, lng: 112.4806 },
        { tier: "文化高星", name: "洛阳伊水大酒店", query: "洛阳伊水大酒店 洛阳", area: "洛龙区开元湖畔", priceCny: 540, priceHint: "约¥420–680", note: "洛阳口碑稳健的老牌五星，毗邻开元湖音乐喷泉与高铁站", lat: 34.6186, lng: 112.4562 },
        { tier: "现代五星", name: "洛阳万豪酒店", query: "洛阳万豪酒店 洛阳", area: "洛龙新区", priceCny: 780, priceHint: "约¥620–1,020", note: "硬件设施新且房间宽大，适合对睡眠品质有要求的旅客", lat: 34.6143, lng: 112.4375 },
        { tier: "古城精品", name: "洛阳隐庐·洛邑古城精品民宿", query: "洛邑古城 民宿 老城区 洛阳", area: "洛邑古城旁", priceCny: 460, priceHint: "约¥350–620", note: "青砖黛瓦小院，方便换汉服清晨错峰拍洛邑古城空景", lat: 34.6805, lng: 112.4732 }
      ]
    },
    food: {
      budgetText: "简餐 ¥18–38 · 正餐 ¥70–130",
      dishes: [
        { name: "洛阳清晨牛肉汤/羊肉汤/驴肉汤", price: "¥15–28/碗", note: "“早上三点水，晚上四点水”，浓汤配饼丝、油旋与甜蒜，免费续汤" },
        { name: "洛阳水席（牡丹燕菜、连汤肉片）", price: "¥60–110/人", note: "始于唐代的酸辣汤菜宴席，白萝卜细丝化为“燕窝”堪称一绝" },
        { name: "浆面条与不翻汤", price: "¥8–15/碗", note: "绿豆发酵酸浆煮细面配芹菜黄豆，酸香独特见仁见智" }
      ],
      spots: [
        { name: "真不同饭店（中州东路总店）", query: "真不同饭店 中州东路 洛阳", type: "百年水席非遗老字号", price: "人均¥95", priceCny: 95, note: "1895年创号，体验正宗牡丹燕菜、焦炸丸子与蜜汁红薯的首选", lat: 34.6815, lng: 112.4675 },
        { name: "南关小碗牛肉汤（总店）", query: "南关小碗牛肉汤 洛阳", type: "国民早汤神店", price: "人均¥25", priceCny: 25, note: "老城清晨人气最旺的牛肉汤馆，汤头清鲜醇厚配现烙饼丝", lat: 34.6771, lng: 112.4670 },
        { name: "小街天府（西工小街店）", query: "小街天府 西工小街 洛阳", type: "三十余年人气小吃", price: "人均¥35", priceCny: 35, note: "担担面、糖醋麻辣土豆、醪糟汤圆与锅贴便宜大碗", lat: 34.6728, lng: 112.4384 },
        { name: "管记水席老店（老城店）", query: "管记水席老店 洛阳", type: "本地口碑水席", price: "人均¥70", priceCny: 70, note: "比大酒楼更接地气的家常水席，连汤肉片与小酥肉扎实不贵", lat: 34.6820, lng: 112.4631 },
        { name: "马杰山牛肉汤馆", query: "马杰山牛肉汤馆 洛阳", type: "老牌清真汤馆", price: "人均¥26", priceCny: 26, note: "瀍河区老饕心头好，清真牛肉汤浓香四溢，通常中午1点前售罄", lat: 34.6873, lng: 112.4876 }
      ],
      tip: "洛阳地道老汤馆多只做早市与午市（下午2点收摊），务必上午去喝；十字街夜市适合看夜景拍照，正餐建议去西工小街或老城居民区老店。"
    }
  },

  quanzhou: {
    stay: {
      districts: [
        { name: "鲤城古城（西街与中山路片区）", tag: "首推 · 半城烟火半城仙", why: "开元寺、承天寺、关岳庙、清净寺与百年古早味全在“小白”电瓶车覆盖圈" },
        { name: "丰泽新区（浦西万达与滨海公园旁）", tag: "现代高星 · 宽敞安静", why: "国际五星酒店集中且离泉州站/晋江机场和蟳埔村打车都很顺" }
      ],
      avoid: "西街主干道白天游客极多且车辆限行，带行李选中山中路、涂门街或新华路边上的酒店，坐2元招手即停“小白”观光车最爽。",
      priceTiers: { budget: "¥150–280/晚", mid: "¥450–880/晚", luxury: "¥1,300+/晚" },
      hotels: [
        { tier: "古城精品", name: "泉州西街肃清门客栈", query: "泉州西街 肃清门 民宿 泉州", area: "西街肃清门", priceCny: 340, priceHint: "约¥260–460", note: "闽南红砖燕尾脊改造小院，步行3分钟到开元寺东西塔", lat: 24.9137, lng: 118.5872 },
        { tier: "老牌高雅", name: "泉州酒店", query: "泉州酒店 庄府巷 泉州", area: "鲤城庄府巷", priceCny: 620, priceHint: "约¥480–820", note: "鲤城老牌国宾级五星，花园庭院闹中取静，步行可达中山路", lat: 24.9113, lng: 118.5898 },
        { tier: "设计奢华", name: "泉州七栩礁石酒店", query: "泉州七栩礁石酒店 晋江 泉州", area: "晋江围头湾海边", priceCny: 1950, priceHint: "约¥1,600–2,600", note: "SLH成员，建于海滨花岗岩礁石之上的极简美学度假地标", lat: 24.5326, lng: 118.5728 },
        { tier: "现代五星", name: "泉州泰禾洲际酒店", query: "泉州泰禾洲际酒店 泉州", area: "东海新区晋江畔", priceCny: 880, priceHint: "约¥700–1,180", note: "近蟳埔村与泉州大剧院，高空江景房设施大气舒适", lat: 24.8698, lng: 118.6368 },
        { tier: "设计民宿", name: "吾问东西设计民宿", query: "吾问东西 民宿 西街 泉州", area: "开元寺旁古巷", priceCny: 580, priceHint: "约¥450–780", note: "天台直望开元寺千年东西双塔，闽南老厝美学质感上乘", lat: 24.9135, lng: 118.5835 }
      ]
    },
    food: {
      budgetText: "简餐 ¥20–45 · 正餐 ¥75–150",
      dishes: [
        { name: "面线糊配油条与醋肉", price: "¥12–25/碗", note: "大骨海鲜熬制顺滑面线糊，自选大肠、海蛎、醋肉与酥脆油条" },
        { name: "姜母鸭与润饼菜", price: "¥68–88/只 · ¥10/卷", note: "老姜黑麻油砂锅干焖番鸭香飘半条街，润饼菜薄皮裹十余种鲜蔬" },
        { name: "四果汤与土笋冻", price: "¥10–18/碗", note: "石花膏、阿达子、莲子刨冰配蜂蜜水清凉解暑，土笋冻Q弹鲜美" }
      ],
      spots: [
        { name: "斯丹姜母鸭（涂门街总店）", query: "斯丹姜母鸭 涂门街 泉州", type: "排队老字号", price: "人均¥65", priceCny: 65, note: "关岳庙斜对面二十多年名店，砂锅姜母鸭酥香入骨可真空打包", lat: 24.9061, lng: 118.5897 },
        { name: "水门国仔面线糊（总店）", query: "水门国仔面线糊 泉州", type: "非遗早餐老店", price: "人均¥25", priceCny: 25, note: "老泉州人从小吃到大的鲜甜汤底，必加醋肉、卤大肠和油条", lat: 24.9052, lng: 118.5844 },
        { name: "好成财牛排馆（涂门街总店）", query: "好成财牛排馆 泉州", type: "百年清真古早味", price: "人均¥55", priceCny: 55, note: "非西式牛排而是闽南咖喱药膳炖大块牛排，配咸饭萝卜汤绝配", lat: 24.9063, lng: 118.5907 },
        { name: "秉正堂石花膏四果汤（天后宫总店）", query: "秉正堂 天后宫 泉州", type: "百年甜品老字号", price: "人均¥18", priceCny: 18, note: "天后宫旁老字号，手工海石花膏清爽顺滑，配料自选丰富", lat: 24.8994, lng: 118.5847 },
        { name: "侯阿婆肉粽（东街老店）", query: "侯阿婆肉粽 东街 泉州", type: "闽南烧肉粽名店", price: "人均¥28", priceCny: 28, note: "五花肉、干贝、卤蛋与板栗烧肉粽淋甜辣酱与花生酱，咸香糯韧", lat: 24.9136, lng: 118.5923 }
      ],
      tip: "古城巷子窄别打车，随手招2元“小白”电动观光车最丝滑；去蟳埔村拍簪花避开节假日正午，清晨8–9点人少光线柔。"
    }
  },

  lijiang: {
    stay: {
      districts: [
        { name: "束河古镇（清幽茶马古道）", tag: "首推 · 安静少商业", why: "比大研古城清静得多，流水雪山背景极佳，高端院落与设计民宿云集" },
        { name: "白沙古镇与大研古城南门/狮子山", tag: "直望玉龙雪山", why: "白沙保留最纯粹纳西原貌且正对雪山，大研则交通饮食最密集" }
      ],
      avoid: "大研古城核心石板路拖箱困难且酒吧街夜间吵闹；切勿在古城街头报超低价玉龙雪山/拉市海骑马团，玉龙雪山冰川大索道票需提前在官方小程序抢。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥550–1,200/晚", luxury: "¥2,500+/晚" },
      hotels: [
        { tier: "经济院落", name: "丽江古城花间堂·墨香院", query: "花间堂 墨香院 丽江古城 丽江", area: "大研古城南门", priceCny: 540, priceHint: "约¥420–720", note: "纳西传统三坊一照壁庭院，位置闹中取静且交通便", lat: 26.8675, lng: 100.2361 },
        { tier: "雪山景观", name: "丽江金茂璞修雪山酒店", query: "丽江金茂璞修雪山酒店 丽江", area: "玉龙雪山甘海子", priceCny: 2250, priceHint: "约¥1,800–3,000", note: "唯一藏于玉龙雪山景区内的奢华套房酒店，推窗即见日照金山", lat: 27.1072, lng: 100.2564 },
        { tier: "顶级隐奢", name: "大研安缦（Amandayan）", query: "大研安缦 丽江", area: "狮子山顶", priceCny: 6800, priceHint: "约¥5,800–9,000", note: "雄踞狮子山巅俯瞰整座古城青瓦屋顶，独享百年文昌宫静谧", lat: 26.8725, lng: 100.2314 },
        { tier: "度假奢华", name: "丽江和府洲际度假酒店", query: "丽江和府洲际度假酒店 丽江", area: "大研古城南门", priceCny: 1380, priceHint: "约¥1,100–1,850", note: "车可直达大堂又无缝衔接古城，景观草坪直望玉龙雪山", lat: 26.8655, lng: 100.2348 },
        { tier: "雪山村落", name: "丽江HYLLA物与岚设计收藏酒店", query: "物与岚设计收藏酒店 白沙 丽江", area: "白沙古镇山麓", priceCny: 2650, priceHint: "约¥2,100–3,500", note: "将中古家居收藏与玉龙雪山旷野融为一体的爆火设计奢牌", lat: 26.9682, lng: 100.2194 }
      ]
    },
    food: {
      budgetText: "简餐 ¥25–45 · 正餐 ¥85–160",
      dishes: [
        { name: "纳西腊排骨火锅", price: "¥88–138/锅", note: "高原风干腌制猪肋排配韭菜根、水性杨花与番茄慢炖，咸香醇厚" },
        { name: "黑山羊火锅与野生菌土鸡锅", price: "¥110–180/锅", note: "高原散养黑山羊皮糯肉鲜，夏秋雨季必吃现采见手青等野生菌" },
        { name: "鸡豆凉粉与丽江粑粑", price: "¥10–18", note: "高原特产鸡豆磨浆制成的灰黑色凉粉，油煎或凉拌皆开胃" }
      ],
      spots: [
        { name: "阿婆腊排骨（象山市场总店）", query: "阿婆腊排骨 象山市场 丽江", type: "本地人气老店", price: "人均¥75", priceCny: 75, note: "远离大研景区宰客店，本地人扎堆的象山市场平价正宗腊排骨", lat: 26.8891, lng: 100.2286 },
        { name: "忠义市场", query: "忠义市场 丽江", type: "百年纳西早夜市", price: "人均¥35", priceCny: 35, note: "大研古城南端最鲜活的市井大市场，新鲜高山水果、油条稀豆粉与野生菌", lat: 26.8669, lng: 100.2335 },
        { name: "云雪丽餐厅（古城店）", query: "云雪丽餐厅 丽江", type: "口碑云南菜", price: "人均¥95", priceCny: 95, note: "环境雅致不踩雷，秘制雪山鱼、水性杨花与包浆豆腐口碑稳健", lat: 26.8712, lng: 100.2368 },
        { name: "7 sea bar / 白沙雪山咖啡屋（合喜咖啡）", query: "白沙古镇 咖啡馆 丽江", type: "雪山二楼咖啡", price: "人均¥45", priceCny: 45, note: "白沙古镇木楼露台喝云南小粒手冲，近距离直面玉龙雪山主峰", lat: 26.9598, lng: 100.2179 },
        { name: "阿妈意纳西饮食院", query: "阿妈意纳西饮食院 丽江", type: "传统纳西私房菜", price: "人均¥105", priceCny: 105, note: "古朴纳西老院，主打传统纳西烤肉、松茸汽锅鸡与酥油茶", lat: 26.8742, lng: 100.2328 }
      ],
      tip: "吃野生菌火锅务必等服务员计时煮沸熟透再动筷；象山市场吃腊排骨、金凯广场吃黑山羊是丽江本地人的两条黄金法则。"
    }
  },

  iguazu: {
    stay: {
      districts: [
        { name: "阿根廷伊瓜苏港（Puerto Iguazú）", tag: "首推 · 美食与80%瀑布", why: "阿根廷侧占据八成瀑布步道与魔鬼咽喉，小镇餐厅炭烤牛排极出色且步调悠闲" },
        { name: "巴西伊瓜苏市（Foz do Iguaçu）", tag: "全景视角 · 机场航线多", why: "巴西侧看瀑布全景与鸟园最震撼，且有直飞里约/圣保罗密集航班" }
      ],
      avoid: "巴西与阿根廷两侧完全值得各玩一天（签证政策务必提前确认）；跨国过境巴士排队常耗时1小时以上，建议包正规跨境出租车。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥750–1,450/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济雨林青旅", name: "Tupa Lodge Iguazu", query: "Tupa Lodge, Puerto Iguazu, Argentina", area: "阿根廷雨林区", priceCny: 360, priceHint: "约¥280–480", note: "热带雨林木屋泳池，环境清幽性价比突出", lat: -25.6054, lng: -54.5762 },
        { tier: "阿根廷精品", name: "Loi Suites Iguazú Hotel", query: "Loi Suites Iguazu Hotel, Puerto Iguazu, Argentina", area: "亚热带伊里亚普雨林", priceCny: 1480, priceHint: "约¥1,180–1,950", note: "高架木桥串联雨林树冠与阶梯泳池，距瀑布公园仅15分钟", lat: -25.6038, lng: -54.5529 },
        { tier: "巴西高性价比", name: "Sanma Hotel", query: "Sanma Hotel, Foz do Iguacu, Brazil", area: "巴西国家公园正门口", priceCny: 1120, priceHint: "约¥880–1,450", note: "步行2分钟即达巴西瀑布游客中心与大鸟园，热带花园极美", lat: -25.6143, lng: -54.4827 },
        { tier: "阿根廷园内奢华", name: "Gran Meliá Iguazú", query: "Gran Melia Iguazu, Iguazu National Park, Argentina", area: "阿根廷国家公园内", priceCny: 4200, priceHint: "约¥3,400–5,600", note: "阿根廷国家公园内唯一酒店，无边泳池直面魔鬼咽喉瀑布水雾", lat: -25.6819, lng: -54.4426 },
        { tier: "巴西园内传奇", name: "Hotel das Cataratas, A Belmond Hotel", query: "Hotel das Cataratas A Belmond Hotel, Foz do Iguacu, Brazil", area: "巴西国家公园内", priceCny: 5400, priceHint: "约¥4,500–7,200", note: "粉色葡式殖民宫殿，住客独享闭园前后无人瀑布步道的顶级特权", lat: -25.6897, lng: -54.4396 }
      ]
    },
    food: {
      budgetText: "简餐 ¥50–90 · 正餐 ¥150–320",
      dishes: [
        { name: "阿根廷炭火眼肉牛排（Bife de Chorizo）", price: "约¥110–180", note: "潘帕斯草饲牛炭火慢烤，配青酱Chimichurri与马尔贝克红酒" },
        { name: "巴拉那河烤淡水鲶鱼（Surubí）", price: "约¥95–150", note: "伊瓜苏流域珍贵大淡水鱼，肉质紧实无刺，炭烤或柠檬奶油煎制" },
        { name: "木薯芝士球与馅饼（Chipa & Empanada）", price: "约¥15–35", note: "巴拉圭边境特色的酥香奶酪面包与烤牛肉饺" }
      ],
      spots: [
        { name: "Aqva Restaurant", query: "Aqva Restaurant, Puerto Iguazu, Argentina", type: "阿根廷高分名店", price: "人均¥210", priceCny: 210, note: "伊瓜苏港头牌餐厅，招牌帕拉纳河Surubí鱼与炭烤牛排无懈可击", lat: -25.5983, lng: -54.5739 },
        { name: "El Quincho del Tío Querido", query: "El Quincho del Tio Querido, Puerto Iguazu, Argentina", type: "传统炭烤牛排馆", price: "人均¥195", priceCny: 195, note: "1986年老字号，现场探戈民谣配巨型炭烤牛排拼盘", lat: -25.5999, lng: -54.5724 },
        { name: "La Rueda 1975", query: "La Rueda 1975, Puerto Iguazu, Argentina", type: "老牌地道餐馆", price: "人均¥185", priceCny: 185, note: "近半世纪口碑老店，本地河鱼、手工意面与烤羊排俱佳", lat: -25.5979, lng: -54.5731 },
        { name: "Porto Canoas Restaurant", query: "Porto Canoas Restaurant, Iguacu National Park, Brazil", type: "巴西瀑布岸边自助", price: "人均¥140", priceCny: 140, note: "紧邻巴西侧瀑布终点观景台，边听雷鸣水声边享巴西地道热菜", lat: -25.6917, lng: -54.4375 },
        { name: "Rafain Churrascaria Show", query: "Rafain Churrascaria Show, Foz do Iguacu, Brazil", type: "巴西烤肉演艺馆", price: "人均¥240", priceCny: 240, note: "巴西侧经典炭火烤肉自助配拉美八国风情歌舞秀", lat: -25.5542, lng: -54.5688 }
      ],
      tip: "瀑布景区内南美浣熊（Coati）极为凶悍会直接抢食物，千万不要喂食或手拎透明零食袋；玩冲瀑快艇务必带全套替换衣物与防水手机袋。"
    }
  },

  easterisland: {
    stay: {
      districts: [
        { name: "汉加罗阿主街周边（Atamu Tekena）", tag: "首推 · 补给吃饭便利", why: "全岛唯一城镇核心，租车行、潜水店、餐厅与塔海日落摩艾群步行皆可达" },
        { name: "海滨与城郊山坡（Tahai / Mataveri）", tag: "太平洋海景 · 静谧观星", why: "听南太平洋拍岸涛声，避开镇中心机车声且光污染极低" }
      ],
      avoid: "登岛前必须提前在线填写智利官方Rapa Nui入境申报单（FUI），且须预订有官方SERNATUR资质的住宿与往返机票，否则圣地亚哥机场无法登机。",
      priceTiers: { budget: "¥450–800/晚", mid: "¥1,350–2,400/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济民宿", name: "Cabañas Honu Nui", query: "Cabanas Honu Nui, Hanga Roa, Easter Island, Chile", area: "汉加罗阿", priceCny: 680, priceHint: "约¥520–880", note: "热带花园独栋小木屋，含厨房可自煮省下高昂海岛餐费", lat: -27.1528, lng: -109.4295 },
        { tier: "海景中端", name: "Hotel Taha Tai", query: "Hotel Taha Tai, Hanga Roa, Easter Island, Chile", area: "汉加罗阿海滨", priceCny: 1450, priceHint: "约¥1,150–1,850", note: "紧邻礁石海岸与主街，草坪泳池直望太平洋日落", lat: -27.1496, lng: -109.4316 },
        { tier: "海滨精品", name: "Nayara Hangaroa", query: "Nayara Hangaroa, Easter Island, Chile", area: "汉加罗阿海岸", priceCny: 4200, priceHint: "约¥3,500–5,600", note: "仿奥龙戈鸟人村石屋草顶生态美学设计，面向海湾与海龟港", lat: -27.1538, lng: -109.4337 },
        { tier: "设计精品", name: "Altiplánico Rapa Nui", query: "Altiplanico Rapa Nui, Hanga Roa, Easter Island, Chile", area: "北侧海景坡", priceCny: 2150, priceHint: "约¥1,750–2,800", note: "传统船屋（Hare Paenga）灵感独栋客房，草坪望海极安静", lat: -27.1369, lng: -109.4237 },
        { tier: "一价全包顶奢", name: "explora Rapa Nui", query: "explora Rapa Nui, Easter Island, Chile", area: "岛屿东南旷野", priceCny: 7200, priceHint: "约¥6,000–9,500", note: "一价全含三餐、顶级智利酒与私人考古向导徒步，孤岛探索天花板", lat: -27.1774, lng: -109.3948 }
      ]
    },
    food: {
      budgetText: "简餐 ¥90–150 · 正餐 ¥240–450",
      dishes: [
        { name: "拉帕努伊金枪鱼生鱼沙拉（Ceviche de Atún）", price: "14,000–19,000比索（约¥105–145）", note: "当日海钓黄鳍金枪鱼配青柠、百香果或椰奶，鲜甜惊艳" },
        { name: "现炸金枪鱼大馅饼（Empanada de Atún）", price: "3,500–5,500比索（约¥26–42）", note: "满满新鲜金枪鱼块与拉丝奶酪，岛上性价比最高的午餐神物" },
        { name: "地炉香蕉叶焖肉鱼（Umu Rapa Nui）", price: "22,000–30,000比索（约¥165–225）", note: "波利尼西亚传统火山石地炉慢焖芋头、红薯、烤鱼与猪肉" }
      ],
      spots: [
        { name: "Te Moana", query: "Te Moana Restaurant, Hanga Roa, Easter Island, Chile", type: "海滨人气名店", price: "人均¥280", priceCny: 280, note: "主街海边口碑海鲜馆，椰汁金枪鱼Ceviche与烤龙虾极赞", lat: -27.1476, lng: -109.4310 },
        { name: "Tataku Vave", query: "Tataku Vave, Hanga Roa, Easter Island, Chile", type: "悬崖日落海鲜", price: "人均¥320", priceCny: 320, note: "海浪拍岩的露台餐桌，品烤鲜鱼配皮斯科酸酒看太平洋落日", lat: -27.1450, lng: -109.4292 },
        { name: "Tia Berta Empanadas", query: "Empanadas Tia Berta, Hanga Roa, Easter Island, Chile", type: "传说级馅饼铺", price: "人均¥55", priceCny: 55, note: "全岛无人不知的金枪鱼芝士炸馅饼小店，常在午后早早卖空", lat: -27.1520, lng: -109.4272 },
        { name: "La Kaleta", query: "La Kaleta, Hanga Roa, Easter Island, Chile", type: "渔港景致餐厅", price: "人均¥250", priceCny: 250, note: "紧靠海龟出没的小渔港，新鲜海钓烤鱼配木薯条分量扎实", lat: -27.1489, lng: -109.4320 },
        { name: "Mikafe", query: "Mikafe, Hanga Roa, Easter Island, Chile", type: "海边甜点咖啡", price: "人均¥70", priceCny: 70, note: "看海龟之余吃一口本地热带水果冰淇淋与手工华夫饼", lat: -27.1494, lng: -109.4318 }
      ],
      tip: "所有进入拉帕努伊国家公园的摩艾遗址均须购买公园门票且现规定必须由持证本地Rapa Nui向导陪同进入核心遗址；岛上物价高，可从圣地亚哥带些零食。"
    }
  },

  thessaloniki: {
    stay: {
      districts: [
        { name: "亚里士多德广场与海滨大道（Nikis Ave）", tag: "首推 · 爱琴海日落与美食", why: "白塔、莫迪亚诺市场、罗通达与海滨咖啡馆全在步行圈内" },
        { name: "拉达迪卡区（Ladadika）", tag: "石巷夜生活 · 餐馆密集", why: "昔日百年橄榄油贸易石巷改建，充满色彩建筑、现场希腊音乐与小酒馆" }
      ],
      avoid: "火车站西侧及Vardaris广场周边入夜较杂乱，订房优先选亚里士多德广场至白塔之间的中心带。",
      priceTiers: { budget: "¥340–580/晚", mid: "¥820–1,480/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "设计青旅", name: "Zeus is Loose Hostel", query: "Zeus is Loose Hostel, Thessaloniki, Greece", area: "亚里士多德广场旁", priceCny: 320, priceHint: "约¥240–440", note: "极富创意的希腊神话主题新派青旅兼私密房，露台酒吧气氛佳", lat: 40.6347, lng: 22.9422 },
        { tier: "设计精品", name: "Colors Urban Hotel Thessaloniki", query: "Colors Urban Hotel, Thessaloniki, Greece", area: "拉达迪卡边缘", priceCny: 780, priceHint: "约¥620–1,000", note: "时髦明快的城市设计酒店，楼下步行3分钟到海滨与酒馆区", lat: 40.6335, lng: 22.9382 },
        { tier: "潮流精品", name: "The Modernist Thessaloniki", query: "The Modernist Thessaloniki, Thessaloniki, Greece", area: "艾尔穆步行街", priceCny: 1280, priceHint: "约¥1,000–1,650", note: "1920年代历史建筑内极简包豪斯与现代审美，口碑高居前茅", lat: 40.6332, lng: 22.9435 },
        { tier: "百年海景", name: "Electra Palace Thessaloniki", query: "Electra Palace Thessaloniki, Thessaloniki, Greece", area: "亚里士多德广场", priceCny: 1950, priceHint: "约¥1,550–2,550", note: "雄踞广场核心的新拜占庭立面地标，屋顶露台早餐直望奥林匹斯雪山", lat: 40.6323, lng: 22.9409 },
        { tier: "海滨奢华", name: "ON Residence", query: "ON Residence, Thessaloniki, Greece", area: "尼基斯海滨大道", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "1926年历史传奇餐厅Olympos Naoussa原址重生的奢华精品酒店", lat: 40.6317, lng: 22.9402 }
      ]
    },
    food: {
      budgetText: "简餐 ¥50–85 · 正餐 ¥150–280",
      dishes: [
        { name: "布加察千层酥派（Bougatsa）", price: "€3–4.5（约¥24–36）", note: "塞萨洛尼基国民早餐，纸薄千层酥包热香草奶黄酱撒肉桂糖粉，也有奶酪肉末咸口" },
        { name: "海鲜梅泽小菜配乌佐酒（Meze & Tsipouro）", price: "€18–28/人（约¥145–225）", note: "烤沙丁鱼、腌鳀鱼、贻贝烩饭与辣羊奶酪酱，配本地葡萄蒸馏酒" },
        { name: "糖浆脆角（Trigona Panoramatos）", price: "€2.5–3.5/个（约¥20–28）", note: "浸蜜糖的三角脆酥筒，现挤新鲜卡仕达奶油，一口爆浆" }
      ],
      spots: [
        { name: "Modiano Market", query: "Agora Modiano, Thessaloniki, Greece", type: "百年美食大厅", price: "人均¥110", priceCny: 110, note: "1922年老市场华丽翻新，汇聚希腊奶酪、熟食、甜点与创意摊位", lat: 40.6347, lng: 22.9412 },
        { name: "Bougatsa Giannis", query: "Bougatsa Giannis, Thessaloniki, Greece", type: "深夜/清晨酥派王", price: "人均¥35", priceCny: 35, note: "全城最负盛名的现烤布加察老店，凌晨依然排队吃热酥派", lat: 40.6319, lng: 22.9469 },
        { name: "Ouzeri Tsinari", query: "Tsinari, Ano Poli, Thessaloniki, Greece", type: "1885年上城老酒馆", price: "人均¥165", priceCny: 165, note: "奥斯曼风格上城（Ano Poli）百年老屋，地道安纳托利亚希腊风味小菜", lat: 40.6423, lng: 22.9482 },
        { name: "Mourga", query: "Mourga, Thessaloniki, Greece", type: "新派海鲜小酒馆", price: "人均¥220", priceCny: 220, note: "每天视渔获手写菜单的本地顶级网红店，海鲜处理功力惊艳", lat: 40.6368, lng: 22.9482 },
        { name: "Elenidis Trigona Panoramatos", query: "Elenidis, Thessaloniki, Greece", type: "甜点发明老店", price: "人均¥40", priceCny: 40, note: "1960年首创三角奶油酥的元祖铺，买完当场吃最酥脆", lat: 40.6318, lng: 22.9460 }
      ],
      tip: "塞萨洛尼基被联合国教科文组织评为希腊唯一“美食之都”，正餐从晚上20:30才热闹起来；傍晚务必去白塔沿线走走，运气好能隔海看到奥林匹斯雪峰。"
    }
  },

  crete: {
    stay: {
      districts: [
        { name: "伊拉克利翁老城与狮子广场周边", tag: "首推 · 考古与克诺索斯基地", why: "步行达伊拉克利翁考古博物馆与威尼斯古堡，公交直达克诺索斯米诺斯王宫" },
        { name: "干尼亚威尼斯旧港（Chania，西线延伸）", tag: "最美老港 · 度假必住", why: "若在克里特停留3天以上，强烈建议分2晚住西部的干尼亚老港，浪漫度拉满" }
      ],
      avoid: "伊拉克利翁只是看米诺斯王宫与博物馆的门户，城市海滩较一般；全岛极大（东西车程近5小时），强烈建议租车分段住伊拉克利翁+干尼亚。",
      priceTiers: { budget: "¥340–600/晚", mid: "¥850–1,550/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济精品", name: "So Young Hostel", query: "So Young Hostel, Heraklion, Crete, Greece", area: "伊拉克利翁老城", priceCny: 280, priceHint: "约¥200–380", note: "干净有设计感的青旅与双人间，步行至考古博物馆仅6分钟", lat: 35.3396, lng: 25.1342 },
        { tier: "城心五星", name: "GDM Megaron Historical Monument Hotel", query: "GDM Megaron Hotel, Heraklion, Crete, Greece", area: "旧港与博物馆旁", priceCny: 1650, priceHint: "约¥1,300–2,150", note: "1925年文物古建酒店，天台泳池餐厅俯瞰威尼斯海港堡垒", lat: 35.3418, lng: 25.1355 },
        { tier: "设计精品", name: "Legacy Gastro Suites", query: "Legacy Gastro Suites, Heraklion, Crete, Greece", area: "自由广场", priceCny: 1480, priceHint: "约¥1,180–1,950", note: "仅12间海景套房的美食主题精品，向克里特艺术与料理致敬", lat: 35.3381, lng: 25.1370 },
        { tier: "口碑中端", name: "Lato Boutique Hotel", query: "Lato Boutique Hotel, Heraklion, Crete, Greece", area: "威尼斯港坡上", priceCny: 980, priceHint: "约¥780–1,280", note: "性价比极高的港口景精品，楼顶Herb's Garden餐厅看海极佳", lat: 35.3422, lng: 25.1369 },
        { tier: "干尼亚顶奢", name: "Domus Renier Boutique Hotel", query: "Domus Renier Boutique Hotel, Chania, Crete, Greece", area: "干尼亚威尼斯旧港", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "1608年威尼斯贵族府邸，正对灯塔与波光粼粼的古老港湾", lat: 35.5180, lng: 24.0176 }
      ]
    },
    food: {
      budgetText: "简餐 ¥55–95 · 正餐 ¥150–270",
      dishes: [
        { name: "大麦脆饼配番茄羊奶酪（Dakos）", price: "€6–9（约¥48–72）", note: "克里特长寿饮食代表：大麦干面包淋特级橄榄油铺碎番茄与软羊乳酪" },
        { name: "克里特烤乳羊（Antikristo）", price: "€16–24（约¥128–190）", note: "将撒海盐的嫩羊肉围火堆立烤5小时，外皮焦脆内里多汁" },
        { name: "油炸茴香奶酪派配百里香蜂蜜（Kalitsounia）", price: "€6–9（约¥48–72）", note: "克里特山村软白奶酪酥皮小派淋当地野生百里香蜜，咸甜交织" }
      ],
      spots: [
        { name: "Peskesi", query: "Peskesi Restaurant, Heraklion, Crete, Greece", type: "克里特农场名店", price: "人均¥240", priceCny: 240, note: "全岛公认第一克里特料理，自家有机农场直供食材，必提前订座", lat: 35.3404, lng: 25.1328 },
        { name: "Phyllosophies", query: "Phyllosophies, Lions Square, Heraklion, Crete, Greece", type: "老字号布加察馆", price: "人均¥45", priceCny: 45, note: "1922年传承至今的狮子广场老店，吃克里特特有酸奶酪Bougatsa", lat: 35.3391, lng: 25.1333 },
        { name: "Ippokampos", query: "Ippokampos, Heraklion, Crete, Greece", type: "海港海鲜老店", price: "人均¥165", priceCny: 165, note: "伊拉克利翁海滨本地人最爱，现炸小鱼、烤鱿鱼与腌海鲜实惠新鲜", lat: 35.3420, lng: 25.1321 },
        { name: "Tamam Restaurant", query: "Tamam Restaurant, Chania, Crete, Greece", type: "古浴场传统餐厅", price: "人均¥210", priceCny: 210, note: "干尼亚1400年土耳其古浴场内，融合威尼斯、奥斯曼与克里特古风味", lat: 35.5174, lng: 24.0170 },
        { name: "Koukouvaya", query: "Koukouvaya Cafe, Chania, Crete, Greece", type: "山顶甜点日落馆", price: "人均¥70", priceCny: 70, note: "俯瞰干尼亚全景海湾的传奇咖啡甜点屋，招牌熔岩巧克力蛋糕", lat: 35.5245, lng: 24.0537 }
      ],
      tip: "克里特餐馆饭后常免费赠送一小壶冰镇葡萄烈酒（Raki / Tsikoudia）与甜点，这是岛民好客之道，不必惊讶账单无此项。"
    }
  },

  siena: {
    stay: {
      districts: [
        { name: "贝壳广场与中世纪老城内（Centro Storico）", tag: "首推 · 暮色空城独享", why: "傍晚佛罗伦萨一日游团客撤离后，中世纪红砖巷弄与贝壳广场美得恍如隔世" },
        { name: "老城外围城门旁（Porta Romana / San Prospero）", tag: "自驾友好 · 避ZTL", why: "托斯卡纳自驾者避免误闯ZTL限行罚单，轻松停车又步行10分钟进城" }
      ],
      avoid: "锡耶纳老城几乎全区为严苛ZTL禁行区，自驾务必将车停在城外停车场或提前让酒店登记车牌；7月2日与8月16日赛马节（Palio）期间房价飙升且须提前半年订。",
      priceTiers: { budget: "¥450–780/晚", mid: "¥1,150–2,100/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "修道院经济", name: "Albergo Chiusarelli", query: "Albergo Chiusarelli, Siena, Italy", area: "圣多梅尼科教堂旁", priceCny: 720, priceHint: "约¥580–950", note: "1870年新古典建筑，步行7分钟达贝壳广场且紧邻城外公交站", lat: 43.3204, lng: 11.3266 },
        { tier: "老城古宅", name: "Palazzo Ravizza", query: "Palazzo Ravizza, Siena, Italy", area: "大教堂步行3分钟", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "文艺复兴贵族宅邸配托斯卡纳山丘全景花园与稀有老城私家车位", lat: 43.3156, lng: 11.3274 },
        { tier: "贝壳广场景", name: "Campo Regio Relais", query: "Campo Regio Relais, Siena, Italy", area: "大教堂与广场间", priceCny: 1650, priceHint: "约¥1,300–2,150", note: "仅数间古董四柱床套房，露台直望锡耶纳主教堂黑白条纹穹顶", lat: 43.3189, lng: 11.3292 },
        { tier: "庄园奢华", name: "Borgo Scopeto Wine & Country Relais", query: "Borgo Scopeto Relais, Castelnuovo Berardenga, Siena, Italy", area: "锡耶纳北郊酒庄", priceCny: 2650, priceHint: "约¥2,100–3,600", note: "坐拥橄榄园与基安蒂葡萄园的托斯卡纳古庄园，远眺锡耶纳城塔", lat: 43.3852, lng: 11.3849 },
        { tier: "殿堂奢华", name: "Grand Hotel Continental Siena", query: "Grand Hotel Continental Siena, Siena, Italy", area: "老城核心Banchi di Sopra", priceCny: 3600, priceHint: "约¥2,900–4,800", note: "全城唯一五星级15世纪壁画宫殿，原为教皇家族府邸", lat: 43.3201, lng: 11.3312 }
      ]
    },
    food: {
      budgetText: "简餐 ¥65–110 · 正餐 ¥210–380",
      dishes: [
        { name: "手搓粗意面配野猪肉或蒜香番茄（Pici）", price: "€13–18（约¥105–145）", note: "锡耶纳灵魂手工无蛋粗面，配Aglione巨蒜番茄酱或慢炖野猪肉酱" },
        { name: "锡耶纳香料蜜饯干果糕（Panforte）", price: "€6–12/块（约¥48–95）", note: "中世纪十字军时代流传的杏仁、蜜饯橘皮与黑胡椒肉桂硬糕" },
        { name: "杏仁蛋白脆饼（Ricciarelli）", price: "€3–5/颗（约¥24–40）", note: "撒满糖霜的绵密杏仁小饼，蘸圣酒（Vin Santo）堪称完美" }
      ],
      spots: [
        { name: "Osteria Le Logge", query: "Osteria Le Logge, Siena, Italy", type: "老药房改建名馆", price: "人均¥320", priceCny: 320, note: "离贝壳广场一步之遥的百年木柜酒馆，野猪肉宽面与布鲁奈罗酒单惊艳", lat: 43.3185, lng: 11.3324 },
        { name: "Antica Osteria da Divo", query: "Antica Osteria da Divo, Siena, Italy", type: "伊特鲁里亚古墓餐厅", price: "人均¥280", priceCny: 280, note: "在两千年前伊特鲁里亚凝灰岩地下拱洞内用餐，配松露Pici意面", lat: 43.3177, lng: 11.3302 },
        { name: "Osteria degli Svitati", query: "Osteria degli Svitati, Siena, Italy", type: "地道家庭小馆", price: "人均¥195", priceCny: 195, note: "避开广场游客溢价，手工Pici粗面与托斯卡纳红酒炖牛肉口碑极佳", lat: 43.3207, lng: 11.3318 },
        { name: "Pasticceria Nannini", query: "Pasticceria Nannini, Banchi di Sopra, Siena, Italy", type: "1911年甜点名店", price: "人均¥55", priceCny: 55, note: "锡耶纳百年甜点地标，买现烤杏仁饼Ricciarelli与Panforte伴手礼首选", lat: 43.3204, lng: 11.3310 },
        { name: "La Taverna di San Giuseppe", query: "La Taverna di San Giuseppe, Siena, Italy", type: "红砖酒窖餐厅", price: "人均¥270", priceCny: 270, note: "砖拱古窖餐厅，黑松露手工意面与佛罗伦萨T骨牛排需提前订位", lat: 43.3164, lng: 11.3314 }
      ],
      tip: "买锡耶纳大教堂通票（OPA Si Pass）可一次登未完工的“天堂之门”全景台，且8–10月间可见珍贵大理石镶嵌地面全面揭幕。"
    }
  },

  huangshan: {
    stay: {
      districts: [
        { name: "黄山山顶（光明顶与北海/西海景区）", tag: "首推 · 必住一晚看日出云海", why: "住山顶才能从容守候丹霞峰日落与清凉台/光明顶日出，免去二次上下山折腾" },
        { name: "汤口镇南大门与宏村/屯溪老街", tag: "上下山补给 · 徽州古村", why: "汤口镇紧贴新国线换乘中心方便早班进山；下山后建议住宏村或屯溪歇脚吃徽菜" }
      ],
      avoid: "山顶酒店极度紧俏且所有物资靠人工挑运上山，务必提前2–4周预订；切勿听信汤口街边“免费带路抄近道”野导，统一在换乘中心乘官方大巴进山。",
      priceTiers: { budget: "¥220–450/晚（山下）", mid: "¥900–1,600/晚（山顶）", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "山顶人气", name: "黄山白云宾馆", query: "黄山白云宾馆 黄山风景区 黄山", area: "天海/光明顶下", priceCny: 1280, priceHint: "约¥980–1,680", note: "步行15分钟即达光明顶与鳌鱼峰，位置居全山几何中心最实用", lat: 30.1306, lng: 118.1695 },
        { tier: "山顶高标", name: "黄山西海饭店", query: "黄山西海饭店 黄山风景区 黄山", area: "西海景区", priceCny: 1580, priceHint: "约¥1,250–2,100", note: "山顶硬件设施最现代舒适的五星酒店，紧邻排云亭与西海大峡谷入口", lat: 30.1459, lng: 118.1699 },
        { tier: "山顶日出", name: "黄山狮林大酒店", query: "黄山狮林大酒店 黄山风景区 黄山", area: "北海狮子峰下", priceCny: 1320, priceHint: "约¥1,000–1,750", note: "步行5分钟即达清凉台与猴子观海，全山公认看日出最省脚酒店", lat: 30.1497, lng: 118.1748 },
        { tier: "徽州奢华", name: "黄山悦榕庄", query: "黄山悦榕庄 宏村 黟县 黄山", area: "卢村/宏村旁", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "现代徽派粉墙黛瓦别墅群，远眺水墨群山且距宏村仅10分钟", lat: 30.0211, lng: 117.9978 },
        { tier: "屯溪隐奢", name: "黄山雨润涵月楼酒店", query: "黄山雨润涵月楼酒店 屯溪 黄山", area: "屯溪区", priceCny: 1650, priceHint: "约¥1,300–2,200", note: "全独栋徽派中式私密庭院别墅，适合下山后泡澡疗愈休整", lat: 29.7345, lng: 118.2738 }
      ]
    },
    food: {
      budgetText: "简餐 ¥30–60 · 正餐 ¥90–180（山顶略高）",
      dishes: [
        { name: "臭鳜鱼（腌鲜鳜鱼）", price: "¥118–168/条", note: "徽菜头牌，微发酵闻着略臭吃着奇鲜，蒜瓣肉质紧实红烧极下饭" },
        { name: "徽州毛豆腐", price: "¥28–42/份", note: "长满白色菌丝的发酵豆腐菜籽油煎至两面金黄，配辣酱鲜嫩绵滑" },
        { name: "黄山烧饼（蟹壳黄）与刀板香", price: "¥15–25/袋 · ¥78/份", note: "梅干菜五花肉烤酥饼是爬山绝佳干粮，咸肉垫香樟木蒸出木香" }
      ],
      spots: [
        { name: "老街第一楼（屯溪老街店）", query: "老街第一楼 屯溪老街 黄山", type: "老牌徽菜名楼", price: "人均¥105", priceCny: 105, note: "屯溪老街口百年徽派木楼，臭鳜鱼、毛豆腐与胡适一品锅皆稳", lat: 29.7133, lng: 118.3136 },
        { name: "徽商故里（屯溪老街店）", query: "徽商故里 屯溪老街 黄山", type: "非遗徽菜代表", price: "人均¥115", priceCny: 115, note: "环境典雅的徽菜标杆，徽州臭鳜鱼与石耳土鸡汤出品细腻", lat: 29.7124, lng: 118.3168 },
        { name: "老妈土菜馆（汤口寨西店）", query: "老妈土菜馆 汤口 黄山", type: "山脚口碑土菜", price: "人均¥80", priceCny: 80, note: "汤口换乘中心旁十余年口碑老店，爬山前后吃实惠徽菜不踩坑", lat: 30.0729, lng: 118.1745 },
        { name: "宏村得月楼", query: "得月楼 宏村 黟县 黄山", type: "月沼湖畔徽菜", price: "人均¥95", priceCny: 95, note: "宏村月沼池边绝佳观景老宅，边看白墙倒影边吃竹笋烧肉", lat: 30.0029, lng: 117.9890 },
        { name: "好再来烧饼（屯溪老街店）", query: "好再来烧饼 屯溪老街 黄山", type: "现烤非遗烧饼", price: "人均¥20", priceCny: 20, note: "现烤出炉的梅干菜扣肉酥脆小烧饼，买两袋带上山顶当口粮", lat: 29.7131, lng: 118.3154 }
      ],
      tip: "黄山山顶自助餐约¥160–220/位且口味普通，可带少量黄山烧饼、巧克力与自热食品轻装上山；大件行李寄存在汤口或屯溪酒店。"
    }
  },

  toledo: {
    stay: {
      districts: [
        { name: "老城犹太区与大教堂周边（Casco Histórico）", tag: "首推 · 暮色中世纪迷宫", why: "马德里一日团傍晚散尽后，石巷黄灯点亮，仿佛穿越回三教共存的黄金时代" },
        { name: "塔霍河对岸山脊（Cigarrales）", tag: "格列柯名画全景", why: "正对托莱多古城全景山丘，帕拉多尔国营酒店与庄园别墅坐拥绝美夕阳" }
      ],
      avoid: "托莱多老城街道极窄陡峭、几乎无法行车，自驾务必停在城外Safont停车场或El Miradero地下车库，搭免费户外手扶梯进城最省力。",
      priceTiers: { budget: "¥380–650/晚", mid: "¥950–1,750/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Oasis Backpackers' Hostel Toledo", query: "Oasis Backpackers Hostel Toledo, Toledo, Spain", area: "老城核心", priceCny: 280, priceHint: "约¥200–380", note: "16世纪老宅配天井露台，性价比极高的年轻旅馆", lat: 39.8588, lng: -4.0238 },
        { tier: "口碑古宅", name: "Hotel Pintor El Greco", query: "Hotel Pintor El Greco, Toledo, Spain", area: "犹太区", priceCny: 980, priceHint: "约¥780–1,280", note: "17世纪面包房改建，紧邻埃尔·格列柯博物馆与圣胡安修道院", lat: 39.8559, lng: -4.0298 },
        { tier: "设计精品", name: "Entre Dos Aguas Hotel Boutique", query: "Entre Dos Aguas Hotel Boutique, Toledo, Spain", area: "圣多美区", priceCny: 1380, priceHint: "约¥1,100–1,780", note: "弗拉门戈吉他大师Paco de Lucía故居改建，仅5间精致庭院房", lat: 39.8576, lng: -4.0285 },
        { tier: "全景国营", name: "Parador de Toledo", query: "Parador de Toledo, Toledo, Spain", area: "塔霍河南岸山丘", priceCny: 1750, priceHint: "约¥1,400–2,300", note: "西班牙最受欢迎国营古堡之一，露台与泳池坐拥明信片级古城全景", lat: 39.8492, lng: -4.0221 },
        { tier: "历史奢华", name: "Eugenia de Montijo, Autograph Collection", query: "Hotel Eugenia de Montijo, Toledo, Spain", area: "老城核心", priceCny: 1950, priceHint: "约¥1,550–2,600", note: "拿破仑三世皇后欧仁妮故居宫殿，保留穆德哈尔雕花穹顶", lat: 39.8579, lng: -4.0264 }
      ]
    },
    food: {
      budgetText: "简餐 ¥60–100 · 正餐 ¥180–340",
      dishes: [
        { name: "托莱多红酒炖鹧鸪（Perdiz Estofada a la Toledana）", price: "€20–28（约¥160–225）", note: "拉曼恰经典狩猎名菜，整只鹧鸪加白葡萄酒、月桂与洋葱慢焖" },
        { name: "番茄辣炖猪肉（Carcamusas）", price: "€10–14（约¥80–112）", note: "托莱多标志性小酒馆热菜，猪肩肉配番茄豌豆辣酱，用面包蘸汁极香" },
        { name: "修道院杏仁蛋白糖（Mazapán de Toledo）", price: "€6–12/盒（约¥48–95）", note: "中世纪犹太与修女传统甜点，新鲜烤制外微焦内软润" }
      ],
      spots: [
        { name: "Bar Ludeña", query: "Bar Ludena, Toledo, Spain", type: "Carcamusas发明老店", price: "人均¥130", priceCny: 130, note: "1940年代发明托莱多炖猪肉的传奇小馆，本地人站吧台吃塔帕斯", lat: 39.8579, lng: -4.0218 },
        { name: "Restaurante Adolfo", query: "Restaurante Adolfo, Toledo, Spain", type: "老城名厨殿堂", price: "人均¥380", priceCny: 380, note: "紧邻主教堂的14世纪酒窖名店，炖鹧鸪与拉曼恰鹿肉堪称典范", lat: 39.8575, lng: -4.0241 },
        { name: "La Orza", query: "La Orza, Toledo, Spain", type: "犹太区高分餐厅", price: "人均¥240", priceCny: 240, note: "精致新派拉曼恰料理，曼彻格奶酪沙拉、炖牛尾与鹧鸪皆出色", lat: 39.8562, lng: -4.0289 },
        { name: "Santo Tomé Obrador de Mazapán", query: "Santo Tome Mazapan, Plaza de Zocodover, Toledo, Spain", type: "1856年杏仁糖老铺", price: "人均¥55", priceCny: 55, note: "索科多韦尔广场百年老字号，现场可买刚烤出炉的松软杏仁糖", lat: 39.8594, lng: -4.0214 },
        { name: "Cervecería El Trébol", query: "Cerveceria El Trebol, Toledo, Spain", type: "人气塔帕斯酒吧", price: "人均¥115", priceCny: 115, note: "广场旁热闹小馆，招牌酥炸肉馅土豆弹（Bomba）配冰啤极爽", lat: 39.8595, lng: -4.0219 }
      ],
      tip: "老城内售卖托莱多手链与大马士革金丝嵌银饰品众多，正宗手工店价格不菲；买游客手环（Pulsera Turística）可一次进7座核心古迹教堂，极划算。"
    }
  },

  pamukkale: {
    stay: {
      districts: [
        { name: "棉花堡村脚下（Pamukkale Village）", tag: "首推 · 步行登白岩", why: "出门步行5分钟直达南侧/中门入口，清晨6:30抢拍无人石灰华梯田与热气球" },
        { name: "卡拉哈伊特红温泉区（Karahayıt）", tag: "天然温泉酒店 · 休整", why: "距棉花堡车程10分钟，富含铁质的天然红温泉五星度假村集中，适合冬季泡汤" }
      ],
      avoid: "棉花堡正午阳光刺眼且全土耳其大巴团云集，务必住一晚，选择清晨开门或傍晚17点后入园；赤脚走钙化池边缘极滑，务必带装鞋的环保袋。",
      priceTiers: { budget: "¥180–340/晚", mid: "¥520–980/晚", luxury: "¥1,350+/晚" },
      hotels: [
        { tier: "经济泳池", name: "Venus Suite Hotel", query: "Venus Suite Hotel, Pamukkale, Turkey", area: "棉花堡村", priceCny: 360, priceHint: "约¥280–480", note: "花园泳池干净舒适，步行8分钟至钙化池入口，家庭服务极热心", lat: 37.9182, lng: 29.1197 },
        { tier: "白岩直望", name: "Hotel Melrose Viewpoint", query: "Hotel Melrose Viewpoint, Pamukkale, Turkey", area: "棉花堡主街", priceCny: 420, priceHint: "约¥320–560", note: "位置优越且价格亲民，屋顶露台与泳池直望纯白山坡", lat: 37.9168, lng: 29.1182 },
        { tier: "网红精品", name: "The Cotton House", query: "The Cotton House, Pamukkale, Turkey", area: "棉花堡村中心", priceCny: 580, priceHint: "约¥450–780", note: "翻新简约波西米亚风格，口碑稳居棉花堡村前列", lat: 37.9189, lng: 29.1204 },
        { tier: "五星温泉", name: "Doga Thermal Health & Spa", query: "Doga Thermal Health and Spa, Karahayit, Denizli, Turkey", area: "卡拉哈伊特温泉区", priceCny: 1180, priceHint: "约¥920–1,550", note: "代尼兹利地区硬件最现代的五星温泉酒店，室内外红温泉汤池出色", lat: 37.9675, lng: 29.1046 },
        { tier: "度假老牌", name: "Pam Thermal Hotel", query: "Pam Thermal Hotel, Karahayit, Denizli, Turkey", area: "卡拉哈伊特红泉", priceCny: 1050, priceHint: "约¥820–1,380", note: "自带天然红色钙化温泉池与泥浴庭院，松林环绕十分惬意", lat: 37.9698, lng: 29.1031 }
      ]
    },
    food: {
      budgetText: "简餐 ¥35–65 · 正餐 ¥100–190",
      dishes: [
        { name: "代尼兹利窑烤羊肉（Denizli Tandır Kebabı）", price: "280–420里拉（约¥65–95）", note: "当地最负盛名的砖窑木柴慢烤嫩羊肉，手撕蘸洋葱番茄配薄饼" },
        { name: "土耳其瓦罐炖肉（Testi Kebabı）", price: "320–480里拉（约¥75–110）", note: "陶罐封口炭火慢焖牛羊肉蔬菜，上桌现敲开罐口" },
        { name: "现烙手工薄馅饼（Gözleme）", price: "110–170里拉（约¥25–40）", note: "老奶奶铁盘现烙菠菜白奶酪或土豆肉末薄饼，配咸酸奶Ayran" }
      ],
      spots: [
        { name: "White House Restaurant & Cafe", query: "White House Restaurant, Pamukkale, Turkey", type: "村内口碑第一", price: "人均¥115", priceCny: 115, note: "家族经营人气餐厅，瓦罐烤肉、手工饺子Manti与鲜榨石榴汁皆优", lat: 37.9175, lng: 29.1192 },
        { name: "Kayas Restaurant and Bar", query: "Kayas Restaurant, Pamukkale, Turkey", type: "家常土耳其菜", price: "人均¥105", priceCny: 105, note: "诚意十足的本地烤肉与茄子酿肉，远离景点宰客套路", lat: 37.9163, lng: 29.1187 },
        { name: "Mehmet's Heaven", query: "Mehmet's Heaven, Pamukkale, Turkey", type: "白岩景花园馆", price: "人均¥110", priceCny: 110, note: "花园小院远望棉花堡，烤羊排与传统素菜拼盘（Meze）清爽美味", lat: 37.9185, lng: 29.1202 },
        { name: "Kebapçı Enver", query: "Kebapci Enver, Denizli, Turkey", type: "代尼兹利百年烤羊", price: "人均¥120", priceCny: 120, note: "若经代尼兹利市区转车必吃！只用刀叉不如手抓的传奇砖窑嫩烤羊", lat: 37.7834, lng: 29.0842 },
        { name: "Asian Kitchen & Coffee", query: "Asian Kitchen and Coffee, Pamukkale, Turkey", type: "亚洲口味调剂", price: "人均¥95", priceCny: 95, note: "连吃几天烤肉想念热汤面与炒饭时，村里干净靠谱的口碑小馆", lat: 37.9170, lng: 29.1190 }
      ],
      tip: "别只顾拍白岩梯田，山顶的希拉波利斯（Hierapolis）古罗马大剧场与古董温泉池（Cleopatra's Pool）同样震撼；棉花堡也能飞清晨热气球且比卡帕便宜不少。"
    }
  },

  yellowstone: {
    stay: {
      districts: [
        { name: "园内历史木屋（Old Faithful / Canyon / Mammoth）", tag: "首推 · 黄金清晨看动物", why: "免去每天出园进园1.5小时堵车，清晨6点出门直抵大棱镜与拉马尔谷看野牛灰狼" },
        { name: "西黄石镇（West Yellowstone）与加德纳（Gardiner）", tag: "餐饮补给 · 门户基地", why: "园内订不到房时的最佳退路，西门距间歇泉区近，北门全年开放且距猛犸热泉仅5分钟" }
      ],
      avoid: "园内酒店每年5月初开放次年夏季预订即被秒光，务必提前6–12个月锁房（常刷Xanterra官网可捡漏）；园内几乎无手机信号，提前下好离线地图。",
      priceTiers: { budget: "¥850–1,400/晚", mid: "¥1,650–2,800/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "传奇木屋", name: "Old Faithful Inn", query: "Old Faithful Inn, Yellowstone National Park, USA", area: "老忠实喷泉旁", priceCny: 2350, priceHint: "约¥1,600–3,400", note: "1904年全美最伟大原木建筑地标，二楼露台喝着热饮等老忠实喷发", lat: 44.4598, lng: -110.8312 },
        { tier: "园内现代", name: "Canyon Lodge & Cabins", query: "Canyon Lodge and Cabins, Yellowstone National Park, USA", area: "黄石大峡谷区", priceCny: 1950, priceHint: "约¥1,500–2,600", note: "位于8字公路几何中心，环保现代木楼，去上下环线均最省时", lat: 44.7351, lng: -110.4892 },
        { tier: "湖畔典雅", name: "Lake Yellowstone Hotel & Cabins", query: "Lake Yellowstone Hotel, Yellowstone National Park, USA", area: "黄石湖北岸", priceCny: 2550, priceHint: "约¥1,850–3,500", note: "1891年鹅黄色殖民复兴式大酒店，傍晚大堂弦乐伴奏直望黄石湖", lat: 44.5497, lng: -110.3999 },
        { tier: "西门优选", name: "Kelly Inn West Yellowstone", query: "Kelly Inn West Yellowstone, West Yellowstone, Montana, USA", area: "西黄石镇", priceCny: 1450, priceHint: "约¥1,050–2,100", note: "距西入口仅两街区，带室内泳池与免费丰盛早餐，自驾省心", lat: 44.6584, lng: -111.1027 },
        { tier: "野奢帐篷", name: "Under Canvas West Yellowstone", query: "Under Canvas West Yellowstone, Montana, USA", area: "西黄石郊外", priceCny: 2950, priceHint: "约¥2,200–4,200", note: "配烧木火炉与独立卫浴的荒野奢华帆布帐篷，夜晚仰望纯净银河", lat: 44.6968, lng: -111.1868 }
      ]
    },
    food: {
      budgetText: "简餐 ¥110–180 · 正餐 ¥280–520",
      dishes: [
        { name: "落基山野牛汉堡（Bison Burger）", price: "$18–26（约¥130–190）", note: "精瘦鲜甜的怀俄明野牛肉饼配本地越橘（Huckleberry）烧烤酱" },
        { name: "山间烤鳟鱼（Rocky Mountain Trout）", price: "$28–42（约¥205–305）", note: "清甜鲜嫩的蒙大拿冷水虹鳟鱼，香煎配杏仁黄油" },
        { name: "野生越橘冰淇淋与奶昔（Huckleberry Ice Cream）", price: "$6–10（约¥45–75）", note: "大黄石生态圈特产野生紫浆果，酸甜浓郁全区必尝" }
      ],
      spots: [
        { name: "Old Faithful Inn Dining Room", query: "Old Faithful Inn Dining Room, Yellowstone National Park, USA", type: "百年原木殿堂正餐", price: "人均¥420", priceCny: 420, note: "高耸原木大厅内享用慢烤牛肋排与野牛炖菜，晚餐需提前数月预订", lat: 44.4599, lng: -110.8313 },
        { name: "Firehole Bar-B-Que Co.", query: "Firehole Bar-B-Que Co, West Yellowstone, Montana, USA", type: "西门传奇熏肉", price: "人均¥165", priceCny: 165, note: "西黄石镇口碑第一，14小时果木慢熏牛胸肉与猪肋排，卖完即止", lat: 44.6612, lng: -111.1038 },
        { name: "Wonderland Cafe", query: "Wonderland Cafe, Gardiner, Montana, USA", type: "北门口碑小馆", price: "人均¥190", priceCny: 190, note: "加德纳镇罗斯福拱门旁，精酿啤酒配野牛汉堡与麋鹿肉酱意面", lat: 45.0315, lng: -110.7064 },
        { name: "Canyon Lodge Eatery", query: "Canyon Lodge Eatery, Yellowstone National Park, USA", type: "园内高效简餐", price: "人均¥130", priceCny: 130, note: "峡谷区宽敞多档口美食广场，游览大峡谷中午快速补给首选", lat: 44.7354, lng: -110.4896 },
        { name: "Running Bear Pancake House", query: "Running Bear Pancake House, West Yellowstone, Montana, USA", type: "国民松饼早餐", price: "人均¥120", priceCny: 120, note: "进园前元气早餐圣地，越橘松饼与美式煎蛋分量惊人", lat: 44.6617, lng: -111.1011 }
      ],
      tip: "黄石园内正餐少且贵，建议在博兹曼/杰克逊或西黄石超市买好保温冰盒、三明治原料与水果，在湖畔野餐区享用风景更好；永远与野牛保持25码、灰熊保持100码距离。"
    }
  },

  krakow: {
    stay: {
      districts: [
        { name: "老城区（Stare Miasto）", tag: "首推 · 欧洲最大中世纪广场", why: "纺织会馆、瓦维尔城堡与绿带环城公园举步即达，中世纪氛围极其纯粹" },
        { name: "卡齐米日犹太区（Kazimierz）", tag: "波西米亚夜色 · 美食云集", why: "《辛德勒的名单》取景地，满街独立咖啡、复古书店、小酒馆与平价精品酒店" }
      ],
      avoid: "老城主广场正边上的老房夜间马车与酒客喧闹至凌晨，选广场外推两条巷或卡齐米日安静街道睡眠质量高得多。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥680–1,250/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "口碑青旅", name: "Greg & Tom Beer House Hostel", query: "Greg and Tom Beer House Hostel, Krakow, Poland", area: "弗洛里安街老城", priceCny: 220, priceHint: "约¥150–320", note: "包含免费早晚餐的高人气社交青旅，距中央广场3分钟", lat: 50.0631, lng: 19.9403 },
        { tier: "设计精品", name: "PURO Kraków Kazimierz", query: "PURO Krakow Kazimierz, Krakow, Poland", area: "卡齐米日犹太区", priceCny: 880, priceHint: "约¥700–1,150", note: "波兰本土最时髦设计品牌，配免费自行车、精品面包坊与水疗", lat: 50.0521, lng: 19.9498 },
        { tier: "浪漫老城", name: "Hotel Stary", query: "Hotel Stary, Krakow, Poland", area: "中央广场旁", priceCny: 1950, priceHint: "约¥1,550–2,600", note: "14世纪历史宅邸配中世纪石拱地下双泳池，天台酒廊直面圣母教堂", lat: 50.0628, lng: 19.9362 },
        { tier: "古典奢华", name: "Hotel Copernicus", query: "Hotel Copernicus, Krakow, Poland", area: "卡诺尼查街（瓦维尔脚下）", priceCny: 2250, priceHint: "约¥1,800–2,950", note: "罗莱夏朵成员，天文学家哥白尼曾留宿的文艺复兴古建", lat: 50.0563, lng: 19.9378 },
        { tier: "复古高雅", name: "Hotel Wentzl", query: "Hotel Wentzl, Rynek Glowny, Krakow, Poland", area: "中央市场广场", priceCny: 1420, priceHint: "约¥1,120–1,850", note: "1792年老牌贵族宅邸，推窗直望纺织会馆与马车广场", lat: 50.0616, lng: 19.9365 }
      ]
    },
    food: {
      budgetText: "简餐 ¥40–75 · 正餐 ¥130–240",
      dishes: [
        { name: "波兰手工饺子（Pierogi）", price: "26–42兹罗提（约¥48–78）", note: "必点鲁塞尼亚土豆奶酪洋葱馅（Ruskie）与酸菜野蘑菇馅，淋炸培根碎" },
        { name: "发酵黑麦酸汤面包盅（Żurek）", price: "22–34兹罗提（约¥40–62）", note: "酸香开胃的白香肠溏心蛋浓汤盛于挖空现烤酸面包碗中" },
        { name: "犹太区烤法棍披萨（Zapiekanka）", price: "16–24兹罗提（约¥30–45）", note: "卡齐米日新广场深夜灵魂，半米脆法棍铺炒蘑菇拉丝奶酪" }
      ],
      spots: [
        { name: "Milkbar Tomasza", query: "Milkbar Tomasza, Krakow, Poland", type: "新派波兰牛奶吧", price: "人均¥65", priceCny: 65, note: "延续社会主义时代平价食堂精神，手工饺子、酸汤与煎薄饼便宜好吃", lat: 50.0628, lng: 19.9412 },
        { name: "Plac Nowy Okrąglak Zapiekanki", query: "Plac Nowy, Kazimierz, Krakow, Poland", type: "犹太区地标小吃亭", price: "人均¥38", priceCny: 38, note: "圆亭里十几家窗口任选（推荐Endzior），咬下刚出炉的拉丝法棍披萨", lat: 50.0517, lng: 19.9454 },
        { name: "Restauracja Starka", query: "Restauracja Starka, Kazimierz, Krakow, Poland", type: "老牌波兰料理", price: "人均¥195", priceCny: 195, note: "卡齐米日人气极高，苹果烤鸭腿、酸汤与自酿风味伏特加极佳", lat: 50.0510, lng: 19.9436 },
        { name: "Przystanek Pierogarnia", query: "Przystanek Pierogarnia, Krakow, Poland", type: "现包饺子专门店", price: "人均¥55", priceCny: 55, note: "老城内外多家分店，每天手工现包咸甜十余种波兰饺子", lat: 50.0642, lng: 19.9429 },
        { name: "Szara Gęś w Kuchni", query: "Szara Ges w Kuchni, Rynek Glowny, Krakow, Poland", type: "现代精致波兰菜", price: "人均¥280", priceCny: 280, note: "主广场旁高颜值餐厅，招牌鹅肝、烤鹅与白巧克力“鹅蛋”甜品", lat: 50.0609, lng: 19.9377 }
      ],
      tip: "前往奥斯维辛集中营与维利奇卡盐矿务必提前2–4周在官方网站订票；波兰用兹罗提（PLN），几乎所有商店与街头摊位均可刷卡无需换太多现金。"
    }
  },

  cappadocia: {
    stay: {
      districts: [
        { name: "格雷梅镇（Göreme）", tag: "首推 · 晨看百只热气球", why: "热气球起飞与低空飘过的最佳观景露台全集中在此，红绿线参团与餐饮最便利" },
        { name: "乌奇希萨尔（Uçhisar）与于尔居普", tag: "制高点奢华 · 静谧山谷", why: "全区最高石堡视角，高阶洞穴奢华酒店云集，避开格雷梅镇中心商业嘈杂" }
      ],
      avoid: "热气球受风速天气影响极易取消，建议至少安排住2–3晚提高起飞概率；订“洞穴房”务必确认是否带真实通风窗，避免住进潮湿无窗的半地下室。",
      priceTiers: { budget: "¥300–580/晚", mid: "¥950–1,950/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济洞穴", name: "Kelebek Special Cave Hotel", query: "Kelebek Special Cave Hotel, Goreme, Turkey", area: "格雷梅山坡", priceCny: 720, priceHint: "约¥560–950", note: "老牌家族洞穴酒店，自营农场有机早餐与高性价比热气球露台", lat: 38.6442, lng: 34.8322 },
        { tier: "网红露台", name: "Sultan Cave Suites", query: "Sultan Cave Suites, Goreme, Turkey", area: "格雷梅艾丁利山顶", priceCny: 1580, priceHint: "约¥1,200–2,200", note: "卡帕地标级地毯观景露台，清晨百只热气球几乎触手可及", lat: 38.6445, lng: 34.8328 },
        { tier: "美学洞穴", name: "Mithra Cave Hotel", query: "Mithra Cave Hotel, Goreme, Turkey", area: "格雷梅高地", priceCny: 1450, priceHint: "约¥1,100–2,000", note: "融合奥斯曼与希腊洞穴石雕，拥有双层错落绝佳摄影露台", lat: 38.6449, lng: 34.8324 },
        { tier: "顶级奢华", name: "Museum Hotel Cappadocia", query: "Museum Hotel, Uchisar, Cappadocia, Turkey", area: "乌奇希萨尔", priceCny: 4200, priceHint: "约¥3,400–6,000", note: "土耳其唯一罗莱夏朵酒店，满屋千年古董文物，恒温泳池直望鸽子谷与气球", lat: 38.6311, lng: 34.8054 },
        { tier: "修道院隐奢", name: "Argos in Cappadocia", query: "Argos in Cappadocia, Uchisar, Turkey", area: "乌奇希萨尔古村", priceCny: 3600, priceHint: "约¥2,900–5,200", note: "两千年古修道院与地下酒窖整体修复，独栋泳池洞穴套房静谧磅礴", lat: 38.6279, lng: 34.8065 }
      ]
    },
    food: {
      budgetText: "简餐 ¥50–90 · 正餐 ¥160–340",
      dishes: [
        { name: "陶罐焖牛肉/羊肉（Testi Kebabı）", price: "380–580里拉（约¥85–130）", note: "卡帕多奇亚代表菜，用阿瓦诺斯红泥封罐慢烤，桌边敲碎罐颈上菜" },
        { name: "安纳托利亚迷你酸奶饺（Kayseri Mantısı）", price: "220–340里拉（约¥50–78）", note: "指甲盖大小的手工牛肉饺配蒜香酸奶与辣椒黄油汁" },
        { name: "火山岩洞本土葡萄酒", price: "180–350里拉/杯（约¥40–80）", note: "卡帕火山灰土壤酿出的Emir白葡萄酒与Öküzgözü红酒风味独具" }
      ],
      spots: [
        { name: "Seten Restaurant", query: "Seten Restaurant, Goreme, Cappadocia, Turkey", type: "格雷梅人气高分", price: "人均¥240", priceCny: 240, note: "Sultan Cave旗下石拱餐厅，陶罐烤肉与本地葡萄酒体验稳居镇上前列", lat: 38.6444, lng: 34.8327 },
        { name: "Topdeck Cave Restaurant", query: "Topdeck Cave Restaurant, Goreme, Cappadocia, Turkey", type: "家庭洞穴私房菜", price: "人均¥185", priceCny: 185, note: "仅约十桌的低矮地毯席位，老板亲烹慢炖羊腱与凉菜拼盘，务必订位", lat: 38.6435, lng: 34.8304 },
        { name: "Dibek Traditional Cook", query: "Dibek Restaurant, Goreme, Cappadocia, Turkey", type: "475年老石屋", price: "人均¥195", priceCny: 195, note: "盘腿坐传统低桌，地道土窑瓦罐肉（须提前几小时预约）与豆子炖肉", lat: 38.6426, lng: 34.8286 },
        { name: "Seki Restaurant at Argos", query: "Seki Restaurant, Argos in Cappadocia, Uchisar, Turkey", type: "山谷景精致料理", price: "人均¥420", priceCny: 420, note: "坐拥鸽子谷全景露台与万瓶地下酒窖，安纳托利亚高端现代演绎", lat: 38.6280, lng: 34.8067 },
        { name: "Ziggy Cafe", query: "Ziggy Cafe, Urgup, Cappadocia, Turkey", type: "于尔居普夕阳馆", price: "人均¥210", priceCny: 210, note: "希腊老石屋露台小馆，以创意安纳托利亚前菜（Meze）与日落酒单闻名", lat: 38.6331, lng: 34.9094 }
      ],
      tip: "热气球旺季提前预订口碑大公司（如Royal / Butterfly / Kapadokya）；自驾或徒步红谷（Red Valley）看日落比跟购物团体验好十倍。"
    }
  },

  luxor: {
    stay: {
      districts: [
        { name: "尼罗河东岸滨河大道（Corniche el-Nil）", tag: "首推 · 神庙与渡轮核心", why: "步行即达卢克索神庙、卡尔纳克神庙车程10分钟，夕阳眺望西岸帝王谷群山" },
        { name: "尼罗河西岸（Gezira / West Bank）", tag: "田园静谧 · 近帝王谷", why: "甘蔗田与农家小院环绕，远离东岸拉客喧嚣，清晨看热气球升空且距帝王谷近" }
      ],
      avoid: "东岸神庙与码头外马车夫与船夫死缠烂打且常中途临时加价，搭公共渡轮过河仅几埃镑，包车游西岸务必提前谈清总价与包含点位且结束再付钱。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥520–1,050/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "西岸口碑精品", name: "Al Moudira Hotel", query: "Al Moudira Hotel, West Bank, Luxor, Egypt", area: "西岸田园深处", priceCny: 2150, priceHint: "约¥1,700–2,800", note: "唯一入驻西岸的阿拉伯穹顶宫殿美学精品，手绘壁画庭院梦幻如一千零一夜", lat: 25.6897, lng: 32.5861 },
        { tier: "西岸高性价比", name: "Djedkare Hotel Luxor", query: "Nile Castle Hotel, West Bank, Luxor, Egypt", area: "西岸渡口旁", priceCny: 360, priceHint: "约¥260–480", note: "紧邻尼罗河渡口，露台隔河直望卢克索神庙夜景", lat: 25.7024, lng: 32.6336 },
        { tier: "东岸泳池", name: "Steigenberger Nile Palace Luxor", query: "Steigenberger Nile Palace, Luxor, Egypt", area: "东岸滨河大道", priceCny: 980, priceHint: "约¥780–1,280", note: "紧邻尼罗河的宽敞五星度假酒店，泳池看日落帆船体验舒适稳健", lat: 25.6915, lng: 32.6327 },
        { tier: "岛屿度假", name: "Jolie Ville Hotel & Spa Kings Island Luxor", query: "Jolie Ville Kings Island Luxor, Luxor, Egypt", area: "尼罗河国王岛", priceCny: 880, priceHint: "约¥700–1,180", note: "独占尼罗河私密绿洲小岛，彻底隔绝城区喧嚣且带无边河景泳池", lat: 25.6684, lng: 32.6164 },
        { tier: "百年传奇", name: "Sofitel Winter Palace Luxor", query: "Sofitel Winter Palace Luxor, Luxor, Egypt", area: "东岸卢克索神庙旁", priceCny: 2650, priceHint: "约¥2,100–3,600", note: "1886年维多利亚传奇宫殿，霍华德·卡特曾在此宣布发现图坦卡蒙陵墓", lat: 25.6968, lng: 32.6365 }
      ]
    },
    food: {
      budgetText: "简餐 ¥20–45 · 正餐 ¥85–180",
      dishes: [
        { name: "埃及国民主食库沙利（Koshari）", price: "40–80埃镑（约¥8–15）", note: "米饭、意面、小扁豆、鹰嘴豆浇辣番茄酱与炸脆洋葱丝" },
        { name: "烤塞米鸽子（Hamam Mahshi）", price: "180–280埃镑（约¥30–45）", note: "埃及传统硬菜，乳鸽腹内塞香料绿麦或米饭炭火烤至皮脆" },
        { name: "陶罐炖牛肉秋葵（Tagine Bamia）", price: "220–360埃镑（约¥35–60）", note: "滚烫陶锅番茄香料慢炖小牛肉与嫩秋葵，配热烙大饼Aish Baladi" }
      ],
      spots: [
        { name: "Sofra Restaurant & Cafe", query: "Sofra Restaurant and Cafe, Luxor, Egypt", type: "东岸老宅第一名店", price: "人均¥110", priceCny: 110, note: "1930年代埃及老屋，全卢克索最精致的烤鸽子、陶罐菜与薄荷柠檬汁", lat: 25.6975, lng: 32.6416 },
        { name: "Al-Sahaby Lane Restaurant", query: "Al Sahaby Lane Restaurant, Luxor, Egypt", type: "天台神庙景餐厅", price: "人均¥105", priceCny: 105, note: "Nefertiti酒店楼顶，直望卢克索神庙柱廊与尼罗河日落的骆驼肉陶罐", lat: 25.7019, lng: 32.6411 },
        { name: "Wolf Restaurant", query: "Wolf Restaurant, West Bank, Luxor, Egypt", type: "西岸口碑烤肉馆", price: "人均¥75", priceCny: 75, note: "西岸甘蔗田旁平价诚实小馆，逛完帝王谷吃现烤鸡肉与茄子泥极爽", lat: 25.7082, lng: 32.6256 },
        { name: "Marsam Hotel Restaurant", query: "Marsam Hotel, West Bank, Luxor, Egypt", type: "考古队传奇花园", price: "人均¥120", priceCny: 120, note: "百年芝加哥大学考古队旧基地，树荫下享现烤埃及大饼与传统炖菜", lat: 25.7204, lng: 32.6119 },
        { name: "1886 Restaurant at Winter Palace", query: "1886 Restaurant Sofitel Winter Palace, Luxor, Egypt", type: "历史殿堂正餐", price: "人均¥450", priceCny: 450, note: "维多利亚复古正装礼仪餐厅，重温《尼罗河上的惨案》黄金年代", lat: 25.6969, lng: 32.6366 }
      ],
      tip: "埃及核心景点（帝王谷、卡尔纳克、卢克索神庙）已全面实行仅支持刷银行卡购票不收现金；西岸帝王谷上午10点后酷热难耐，尽量早7点进谷。"
    }
  },

  melbourne: {
    stay: {
      districts: [
        { name: "墨尔本CBD核心（弗林德斯街至柯林斯街）", tag: "首推 · 免费电车区", why: "免费有轨电车（Free Tram Zone）覆盖全CBD，涂鸦小巷、咖啡馆与维多利亚美术馆步行皆达" },
        { name: "菲茨罗伊（Fitzroy）与南雅拉（South Yarra）", tag: "文艺独立小店 · 潮流食肆", why: "复古唱片店、全澳顶级咖啡烘焙与早午餐名店密集，感受真实墨尔本社区灵魂" }
      ],
      avoid: "墨尔本素有“一天四季”之称，任何季节出门必带防风外套；机场无火车直达，乘SkyBus直达南十字星车站或打车最省心。",
      priceTiers: { budget: "¥480–820/晚", mid: "¥1,200–2,100/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济青旅", name: "Space Hotel Melbourne", query: "Space Hotel, Russell Street, Melbourne, Australia", area: "CBD北侧", priceCny: 420, priceHint: "约¥300–580", note: "现代化精品青旅兼私密双人间，屋顶按摩池俯瞰城景", lat: -37.8079, lng: 144.9668 },
        { tier: "设计精品", name: "The StandardX, Melbourne", query: "The StandardX, Fitzroy, Melbourne, Australia", area: "菲茨罗伊", priceCny: 1380, priceHint: "约¥1,100–1,750", note: "藏身墨尔本最潮文艺社区的时髦设计酒店，露台望城际天际线", lat: -37.8023, lng: 144.9776 },
        { tier: "小巷潮奢", name: "QT Melbourne", query: "QT Melbourne, Russell Street, Melbourne, Australia", area: "CBD罗素街", priceCny: 1850, priceHint: "约¥1,480–2,400", note: "极具戏剧工业风的潮流奢华酒店，天台酒吧与法式小酒馆人气爆棚", lat: -37.8134, lng: 144.9683 },
        { tier: "经典奢华", name: "The Langham, Melbourne", query: "The Langham Melbourne, Southbank, Melbourne, Australia", area: "雅拉河南岸", priceCny: 2250, priceHint: "约¥1,800–3,000", note: "直面弗林德斯车站与雅拉河的英伦经典五星，下午茶享誉全澳", lat: -37.8203, lng: 144.9652 },
        { tier: "云端顶奢", name: "The Ritz-Carlton, Melbourne", query: "The Ritz-Carlton Melbourne, Melbourne, Australia", area: "CBD西侧云端", priceCny: 3600, priceHint: "约¥2,900–4,800", note: "80层高空空中大堂俯瞰菲利普港湾与整座花园之城", lat: -37.8141, lng: 144.9519 }
      ]
    },
    food: {
      budgetText: "简餐 ¥90–150 · 正餐 ¥240–480",
      dishes: [
        { name: "墨尔本精品澳白与魔法咖啡（Flat White & Magic）", price: "A$5–6.5（约¥24–32）", note: "比澳白更浓郁丝滑的双份精萃短拉奶咖Magic是墨尔本独创暗号" },
        { name: "澳式早午餐（Melbourne Brunch）", price: "A$22–32（约¥105–155）", note: "酸种面包配水波蛋、辣椒炒蛋或热松饼，世界早午餐之都的水准" },
        { name: "维多利亚炭烤羊肉与多元亚洲融合菜", price: "A$35–65（约¥170–310）", note: "兼具全澳顶尖海鲜、东南亚创意菜与纯正广式早茶" }
      ],
      spots: [
        { name: "Queen Victoria Market", query: "Queen Victoria Market, Melbourne, Australia", type: "1878年南半球大市集", price: "人均¥95", priceCny: 95, note: "必排队买American Doughnut Kitchen热果酱甜甜圈，逛熟食大厅吃新鲜生蚝", lat: -37.8076, lng: 144.9568 },
        { name: "Lune Croissanterie", query: "Lune Croissanterie, Fitzroy, Melbourne, Australia", type: "世界顶级可颂实验室", price: "人均¥80", priceCny: 80, note: "前F1空气动力学工程师打造的玻璃温控工坊，酥皮层次封神", lat: -37.7977, lng: 144.9803 },
        { name: "Patricia Coffee Brewers", query: "Patricia Coffee Brewers, Melbourne, Australia", type: "立饮传奇咖啡馆", price: "人均¥35", priceCny: 35, note: "CBD隐秘巷口仅立饮、只有黑白滤三种选择的朝圣级咖啡馆", lat: -37.8153, lng: 144.9598 },
        { name: "Chin Chin", query: "Chin Chin, Flinders Lane, Melbourne, Australia", type: "东南亚融合排队王", price: "人均¥320", priceCny: 320, note: "弗林德斯巷十余年不衰的沸腾名店，酥脆焦糖五花肉与生鱼沙拉惊艳", lat: 37.8156 * -1, lng: 144.9704 },
        { name: "Higher Ground", query: "Higher Ground, Little Bourke Street, Melbourne, Australia", type: "发电厂早午餐殿堂", price: "人均¥165", priceCny: 165, note: "1890年红砖旧发电站改造的挑高网红早午餐，招牌蓝莓乳清热松饼", lat: -37.8157, lng: 144.9531 }
      ],
      tip: "CBD免费电车区刷卡反而会被扣费，上下车留意站牌标识；周日与公众假期部分澳洲餐厅会加收10%–15%法定附加费（Surcharge）。"
    }
  }
};

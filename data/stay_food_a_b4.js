// Tier A+ 城市住宿与美食精选库 · Batch 4 (60 城)
// 每城包含 4–5 家独立真实酒店与 4–5 家独立真实食肆/市集，含参考坐标与地理编码 query

export const STAY_FOOD_A_B4 = {
  luangprabang: {
    stay: {
      districts: [
        { name: "历史半岛核心区 (Old Quarter)", tag: "首推 · 步行漫游", why: "夹在湄公河与南康河之间，清晨步行即看布施，法式老宅与寺庙林立。" },
        { name: "南康河畔 (Nam Khan Riverfront)", tag: "静谧河景", why: "比洋人街清净许多，竹桥过河即入古城，适合偏爱慢节奏的住客。" },
        { name: "普西山南麓 (Phousi South)", tag: "高性价比", why: "距夜市步行 5–10 分钟，青旅与口碑民宿密集，餐饮方便。" }
      ],
      avoid: "机场方向与城南主干道周边缺乏古城氛围且夜间照明较暗，不建议住离半岛过远。",
      priceTiers: { budget: "¥120–280/晚", mid: "¥450–950/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Downtown Backpackers Hostel 2", query: "Downtown Backpackers Hostel 2, Luang Prabang, Laos", area: "洋人街夜市旁", priceCny: 120, priceHint: "约¥90–160", note: "步行 2 分钟到夜市与邮局，氛围友好、含早的高分青旅", lat: 19.8886, lng: 102.1354 },
        { tier: "舒适/连锁", name: "Pullman Luang Prabang", query: "Pullman Luang Prabang, Luang Prabang, Laos", area: "城南稻田度假区", priceCny: 980, priceHint: "约¥850–1,250", note: "雅高旗下梯田园林度假村，泳池宽阔，配有免费古城班车", lat: 19.8559, lng: 102.1118 },
        { tier: "口碑精品", name: "Satri House", query: "Satri House, Luang Prabang, Laos", area: "历史半岛西侧", priceCny: 1450, priceHint: "约¥1,200–1,800", note: "老挝末代王室故居改建，柚木雕花与热带庭院极具殖民风华", lat: 19.8842, lng: 102.1301 },
        { tier: "传奇奢华", name: "Amantaka", query: "Amantaka, Luang Prabang, Laos", area: "普西山南麓", priceCny: 8800, priceHint: "约¥8,000+", note: "法式殖民医院改造的安缦杰作，纯白穹顶泳池与私人布施体验", lat: 19.8869, lng: 102.1378 }
      ]
    },
    food: {
      budgetText: "早市/夜市小吃 ¥25–55 · 河畔老挝正餐 ¥90–180",
      dishes: [
        { name: "老挝烤肉碎沙拉 (Laap)", price: "45,000–75,000 LAK", note: "老挝国菜，剁碎鸡肉或鱼肉拌薄荷、炒米粉、青柠与鱼露，配糯米饭手抓吃" },
        { name: "湄公河苔藓脆片 (Kaipen)", price: "35,000–55,000 LAK", note: "河藻晒干撒芝麻蒜片炸脆，蘸水牛皮番茄辣酱 (Jaew Bong) 极佳" },
        { name: "琅勃拉邦香料香肠 (Sai Oua)", price: "50,000–80,000 LAK", note: "香茅、柠檬叶与高良姜入馅炭烤，配冰镇 Beerlao 绝配" }
      ],
      spots: [
        { name: "Luang Prabang Night Market", query: "Luang Prabang Night Market, Luang Prabang, Laos", type: "核心夜市食巷", price: "人均¥25–50", priceCny: 38, note: "每晚 17 点开市，小巷内有炭烤湄公河鱼、椰子糕与老挝火锅", lat: 19.8902, lng: 102.1342 },
        { name: "Tamarind", query: "Tamarind Restaurant, Luang Prabang, Laos", type: "老挝风味口碑名店", price: "人均¥110–160", priceCny: 135, note: "南康河畔人气馆，拼盘一次尝遍香肠、河苔与糯米饭，亦办厨艺课", lat: 19.8935, lng: 102.1404 },
        { name: "Khaiphaen", query: "Khaiphaen, Luang Prabang, Laos", type: "公益创意老挝菜", price: "人均¥85–130", priceCny: 105, note: "社会企业培训青年厨师，老挝改良小菜与调酒品质稳定", lat: 19.8942, lng: 102.1391 },
        { name: "Saffron Coffee", query: "Saffron Coffee, Luang Prabang, Laos", type: "湄公河畔精品咖啡", price: "人均¥30–55", priceCny: 42, note: "选用老挝北部高地阿拉比卡豆，坐看湄公河慢船的早午餐名所", lat: 19.8951, lng: 102.1367 }
      ],
      tip: "在老挝喝自来水需谨慎，建议饮用瓶装水；早市 (Morning Market) 6:00–9:00 最热闹，看完布施正好顺路吃热腾腾的 Khao Soi 肉酱米线。"
    }
  },

  jaipur: {
    stay: {
      districts: [
        { name: "C-Scheme 与 MI Road", tag: "首推 · 安全时髦", why: "粉红城墙外侧的现代化中心区，高分精品酒店、咖啡馆与口碑餐厅集中，比老城清净卫生。" },
        { name: "巴尼公园区 (Bani Park)", tag: "遗产宅邸聚集", why: "树荫安静，分布大量拉贾斯坦贵族老宅改造的 Haveli 遗产酒店，去火车站方便。" },
        { name: "粉红老城内 (Pink City)", tag: "风宫步行圈", why: "紧邻风宫与城市宫殿，沉浸感极强，但巷道喧闹、出租车不便驶入。" }
      ],
      avoid: "斋浦尔火车站正门口和 Sindhi Camp 长途汽车站周边拉客严重、环境嘈杂，不建议图便宜住站前小巷。",
      priceTiers: { budget: "¥110–260/晚", mid: "¥450–1,050/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Jaipur", query: "Zostel Jaipur, Jaipur, India", area: "粉红老城风宫旁", priceCny: 110, priceHint: "约¥80–160", note: "印度口碑最稳的连锁青旅，天台视野开阔，步行直达风宫", lat: 26.9219, lng: 75.8266 },
        { tier: "舒适/连锁", name: "Hilton Jaipur", query: "Hilton Jaipur, Jaipur, India", area: "Hawa Sadak 商业区", priceCny: 720, priceHint: "约¥600–950", note: "设施现代整洁、安保规范，适合初访印度追求稳定舒适的旅客", lat: 26.9016, lng: 75.7929 },
        { tier: "口碑精品", name: "Samode Haveli", query: "Samode Haveli, Jaipur, India", area: "老城东侧庭院", priceCny: 1680, priceHint: "约¥1,400–2,200", note: "175 年历史的彩绘王室宅邸，马赛克泳池与手绘壁画餐厅惊艳", lat: 26.9317, lng: 75.8388 },
        { tier: "传奇奢华", name: "Rambagh Palace", query: "Rambagh Palace, Jaipur, India", area: "巴瓦尼辛格大道", priceCny: 5800, priceHint: "约¥5,000+", note: "昔日斋浦尔土邦王真宫殿，孔雀漫步花园的泰姬集团旗舰传奇", lat: 26.8982, lng: 75.8081 }
      ]
    },
    food: {
      budgetText: "街头拉西与小吃 ¥20–45 · 遗产餐厅正餐 ¥90–220",
      dishes: [
        { name: "达尔巴蒂烤麦球 (Dal Baati Churma)", price: "₹280–450", note: "拉贾斯坦代表主食：炭烤酥麦球浇酥油配浓香扁豆汤与甜碎麦" },
        { name: "焦糖洋葱酥饼 (Pyaaz Kachori)", price: "₹45–70", note: "金黄酥脆的香料洋葱馅油炸饼，斋浦尔国民早餐" },
        { name: "拉贾斯坦红咖喱羊肉 (Laal Maas)", price: "₹550–850", note: "用当地玛塔尼亚红辣椒与酸奶慢炖的烈焰风味羊肉" }
      ],
      spots: [
        { name: "Lassiwala", query: "Lassiwala MI Road, Jaipur, India", type: "1944 年陶杯酸奶老店", price: "人均₹60–100", priceCny: 8, note: "MI Road 312 号正宗老店，冰凉浓稠的陶杯拉西常在下午售罄", lat: 26.9154, lng: 75.8153 },
        { name: "Laxmi Misthan Bhandar", query: "Laxmi Misthan Bhandar, Jaipur, India", type: "粉红老城百年素食名店", price: "人均₹450–750", priceCny: 55, note: "Johari 巴扎内老字号，皇家拉贾斯坦素食塔利与 Ghewar 甜点闻名", lat: 26.9194, lng: 75.8266 },
        { name: "Rawat Mishtan Bhandar", query: "Rawat Mishtan Bhandar, Jaipur, India", type: "国民洋葱酥饼名所", price: "人均₹150–300", priceCny: 20, note: "全城最火的现炸 Pyaaz Kachori 与印度传统甜点铺", lat: 26.9209, lng: 75.7966 },
        { name: "Bar Palladio Jaipur", query: "Bar Palladio Jaipur, Jaipur, India", type: "蓝白孔雀宫廷餐酒馆", price: "人均₹1,800–2,800", priceCny: 195, note: "Narain Niwas 宫殿内的标志性莫卧儿蓝室，适合傍晚小酌与意式晚餐", lat: 26.8998, lng: 75.8117 }
      ],
      tip: "老城街头切勿轻信突突车司机推荐的「免费宝石工坊」或换店餐厅；肠胃敏感者尽量避开生切水果摊，选择现炸热食与口碑餐馆。"
    }
  },

  stockholm: {
    stay: {
      districts: [
        { name: "北城与奥斯特马尔姆 (Norrmalm & Östermalm)", tag: "首推 · 交通枢纽", why: "阿兰达快线直达中央车站，步行可达老城、王宫与高雅购物区，衔接各岛最顺。" },
        { name: "南岛 (Södermalm)", tag: "北欧设计潮区", why: "复古买手店、独立咖啡馆与全景悬崖步道云集，居住氛围年轻松弛。" },
        { name: "老城 (Gamla Stan)", tag: "中世纪水巷", why: "石板巷与彩墙建筑极具童话感，但房型偏紧凑、夏季略嘈杂。" }
      ],
      avoid: "郊区外环地铁末端虽房价便宜，但单程通勤耗时长且错过清晨漫步水岸的精髓。",
      priceTiers: { budget: "¥520–950/晚", mid: "¥1,350–2,300/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "STF af Chapman & Skeppsholmen", query: "STF af Chapman Hostel, Stockholm, Sweden", area: "船岛水岸", priceCny: 540, priceHint: "约¥420–750", note: "停泊在王宫对面的 1888 年三桅帆船青旅，性价比与景观堪称北欧一绝", lat: 59.3254, lng: 18.0802 },
        { tier: "舒适/连锁", name: "Downtown Camper by Scandic", query: "Downtown Camper by Scandic, Stockholm, Sweden", area: "北城中央广场", priceCny: 1450, priceHint: "约¥1,200–1,850", note: "斯堪迪克潮牌旗舰，步行至中央车站 6 分钟，顶楼恒温泳池人气极高", lat: 59.3316, lng: 18.0658 },
        { tier: "口碑精品", name: "Ett Hem", query: "Ett Hem, Stockholm, Sweden", area: "拉尔克斯坦使馆区", priceCny: 4200, priceHint: "约¥3,600–5,200", note: "1910 年红砖私邸改建的全球设计酒店朝圣地，如归北欧美学之家", lat: 59.3447, lng: 18.0677 },
        { tier: "传奇奢华", name: "Grand Hôtel Stockholm", query: "Grand Hotel Stockholm, Stockholm, Sweden", area: "布拉西岛水岸", priceCny: 5200, priceHint: "约¥4,500+", note: "1874 年开业，诺贝尔奖得主下榻地，正对斯德哥尔摩王宫与老城", lat: 59.3297, lng: 18.0755 }
      ]
    },
    food: {
      budgetText: "市场简餐/Fika ¥100–170 · 北欧正餐 ¥280–520",
      dishes: [
        { name: "瑞典肉丸配越橘酱 (Köttbullar)", price: "225–285 SEK", note: "手打肉丸配细腻土豆泥、奶油肉汁、糖醋黄瓜与酸甜越橘酱" },
        { name: "北欧鲜虾开口三明治 (Räksmörgås)", price: "195–265 SEK", note: "堆成小山的北极甜虾铺在黑麦面包与蛋黄酱、莳萝之上" },
        { name: "肉桂卷与豆蔻卷 (Kanelbulle & Kardemummabulle)", price: "45–65 SEK", note: "瑞典下午茶文化 Fika 的绝对灵魂，配浅烘手冲黑咖啡" }
      ],
      spots: [
        { name: "Östermalms Saluhall", query: "Ostermalms Saluhall, Stockholm, Sweden", type: "1888 年红砖美食大厅", price: "人均220–380 SEK", priceCny: 210, note: "北欧最美室内食集，Lisa Elmqvist 鲜虾三明治与海鲜汤必点", lat: 59.336, lng: 18.078 },
        { name: "Stockholms Gästabud", query: "Stockholms Gastabud, Stockholm, Sweden", type: "老城人气瑞典小馆", price: "人均260–400 SEK", priceCny: 230, note: "不接受预约的老城口碑馆，传统肉丸、驯鹿肉与腌鲱鱼分量实在", lat: 59.3242, lng: 18.0736 },
        { name: "Fabrique Stenugnsbageri", query: "Fabrique Götgatan, Stockholm, Sweden", type: "石炉酸种烘焙名店", price: "人均75–120 SEK", priceCny: 68, note: "全城公认顶级的豆蔻卷与肉桂卷，清晨出炉香气扑鼻", lat: 59.3173, lng: 18.0715 },
        { name: "Meatballs for the People", query: "Meatballs for the People, Stockholm, Sweden", type: "南岛肉丸专门店", price: "人均230–340 SEK", priceCny: 195, note: "主打野猪、驼鹿、驯鹿等十余种风味手工肉丸，南岛人气极旺", lat: 59.3142, lng: 18.0762 }
      ],
      tip: "瑞典几乎全面无现金化，绝大多数餐厅和咖啡馆拒收纸币，务必准备支持免密感应的 Visa/Mastercard；工作日 11:30–14:00 的「Dagens Lunch」午市套餐最划算。"
    }
  },

  oslo: {
    stay: {
      districts: [
        { name: "比约维卡与中央车站 (Bjørvika & Sentrum)", tag: "首推 · 峡湾新地标", why: "紧邻歌剧院、蒙克美术馆与机场快线，坐船游峡湾与转乘火车最省时。" },
        { name: "阿克布里格 (Aker Brygge)", tag: "海滨质感区", why: "木栈道餐厅、海滨桑拿与现代建筑林立，傍晚峡湾日落极美。" },
        { name: "格吕纳勒卡 (Grünerløkka)", tag: "文艺青年聚落", why: "阿克河畔的精品咖啡、二手店与食集中心，房价略低于海滨核心。" }
      ],
      avoid: "格伦兰区 (Grønland) 夜间局部街角治安口碑较弱，独行旅客晚归优先选卡尔约翰大道以西或海滨新区。",
      priceTiers: { budget: "¥600–1,050/晚", mid: "¥1,500–2,500/晚", luxury: "¥4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Citybox Oslo", query: "Citybox Oslo, Oslo, Norway", area: "中央车站西侧", priceCny: 760, priceHint: "约¥620–980", note: "北欧极简自助入住设计酒店，距中央车站步行 3 分钟，性价比出众", lat: 59.9102, lng: 10.7469 },
        { tier: "舒适/连锁", name: "Clarion Hotel The Hub", query: "Clarion Hotel The Hub, Oslo, Norway", area: "中央车站北侧", priceCny: 1650, priceHint: "约¥1,400–2,100", note: "奥斯陆口碑第一的丰盛北欧自助早餐，交通换乘零距离", lat: 59.9125, lng: 10.7501 },
        { tier: "口碑精品", name: "Amerikalinjen", query: "Amerikalinjen, Oslo, Norway", area: "铁路广场旁", priceCny: 2350, priceHint: "约¥1,950–2,900", note: "1919 年挪威美利坚航运总部改建，自带爵士俱乐部与玻璃中庭", lat: 59.9114, lng: 10.7495 },
        { tier: "传奇奢华", name: "Sommerro", query: "Sommerro, Oslo, Norway", area: "索利广场西区", priceCny: 3600, priceHint: "约¥3,100+", note: "1930 年代装饰艺术电力大楼改造，拥有奥斯陆罕见的屋顶恒温泳池与古罗马式浴场", lat: 59.9154, lng: 10.7196 }
      ]
    },
    food: {
      budgetText: "食集/烘焙简餐 ¥110–190 · 峡湾海鲜正餐 ¥320–600",
      dishes: [
        { name: "挪威棕色焦糖奶酪配华夫饼 (Brunost)", price: "65–110 NOK", note: "山羊奶熬出的焦糖咸甜风味奶酪，配热华夫饼与覆盆子果酱" },
        { name: "北极奶油鱼汤 (Fiskesuppe)", price: "245–315 NOK", note: "三文鱼、鳕鱼、北极虾与根茎蔬菜炖出的浓白海鲜汤" },
        { name: "挪威峡湾烟熏三文鱼与北极虾", price: "220–350 NOK", note: "码头直供新鲜渔获，油脂丰润清甜" }
      ],
      spots: [
        { name: "Mathallen Oslo", query: "Mathallen Oslo, Oslo, Norway", type: "旧厂房室内美食市集", price: "人均180–320 NOK", priceCny: 165, note: "阿克河畔老工厂改建，汇集挪威海鲜、驯鹿汉堡与精酿啤酒摊", lat: 59.9222, lng: 10.752 },
        { name: "Fiskeriet Youngstorget", query: "Fiskeriet Youngstorget, Oslo, Norway", type: "人气海鲜鱼铺餐吧", price: "人均240–380 NOK", priceCny: 210, note: "奥斯陆公认最美味的鱼汤与炸鱼薯条，海鲜柜台现点现烹", lat: 59.9143, lng: 10.7491 },
        { name: "Tim Wendelboe", query: "Tim Wendelboe, Oslo, Norway", type: "世界咖啡冠军烘焙吧", price: "人均60–95 NOK", priceCny: 52, note: "精品咖啡朝圣地，浅烘单一产地手冲与意式浓缩水准天花板", lat: 59.9234, lng: 10.7556 },
        { name: "Vippa", query: "Vippa Oslo, Oslo, Norway", type: "海滨码头街头食集", price: "人均160–260 NOK", priceCny: 140, note: "阿克斯胡斯城堡尖端临海大厅，视野正对奥斯陆峡湾渡轮", lat: 59.9032, lng: 10.7412 }
      ],
      tip: "挪威物价高昂，酒店若含早餐强烈建议充分利用；酒类受国家专卖管制，超市晚上 8 点后（周六 6 点后）停售啤酒。"
    }
  },

  bukhara: {
    stay: {
      districts: [
        { name: "利亚比豪兹水池周边 (Lyabi-Hauz)", tag: "首推 · 丝路老城心脏", why: "千年古桑树与倒影水池环绕，步行 5–10 分钟覆盖全部经学院、穹顶集市与雅克城堡。" },
        { name: "波伊卡扬宣礼塔巷区 (Poi Kalyan)", tag: "绝美建筑夜景", why: "古丝路商队驿站改建的精品民宿集中，夜晚推窗或上天台即望见灯火辉煌的宣礼塔。" }
      ],
      avoid: "布哈拉高铁站位于郊区卡甘 (Kagan) 约 12 公里外，千万别住在火车站附近，打车 20 分钟进老城住体验才完整。",
      priceTiers: { budget: "¥100–220/晚", mid: "¥350–750/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Rumi Hostel Bukhara", query: "Rumi Hostel Bukhara, Bukhara, Uzbekistan", area: "利亚比豪兹东侧", priceCny: 110, priceHint: "约¥80–160", note: "干净温馨的庭院青旅与双人间，含丰富乌兹别克早餐，口碑极稳", lat: 39.7728, lng: 64.4227 },
        { tier: "舒适/连锁", name: "Wyndham Bukhara", query: "Wyndham Bukhara, Bukhara, Uzbekistan", area: "老城外围绿化带", priceCny: 620, priceHint: "约¥500–820", note: "国际连锁标准，带室内泳池与空调大房，适合注重硬件稳定的游客", lat: 39.7705, lng: 64.4322 },
        { tier: "口碑精品", name: "Komil Bukhara Boutique Hotel", query: "Komil Bukhara Boutique Hotel, Bukhara, Uzbekistan", area: "老犹太区石巷", priceCny: 580, priceHint: "约¥450–780", note: "19 世纪丝绸商人大宅，保存完好的彩绘木雕客厅令人惊叹", lat: 39.7712, lng: 64.4212 },
        { tier: "传奇奢华", name: "Mercure Bukhara Old Town", query: "Mercure Bukhara Old Town, Bukhara, Uzbekistan", area: "老城核心西侧", priceCny: 1150, priceHint: "约¥950–1,450", note: "融合传统土坯砖雕与现代法式精奢的布哈拉旗舰酒店，带庭院泳池", lat: 39.7736, lng: 64.4161 }
      ]
    },
    food: {
      budgetText: "茶馆烤串/抓饭 ¥35–65 · 景观露台正餐 ¥80–160",
      dishes: [
        { name: "布哈拉手抓饭 (Oshi Sofi)", price: "45,000–70,000 UZS", note: "布哈拉独有的铜锅分层蒸制抓饭，不油腻，加葡萄干与嫩牛肉，通常仅午间供应" },
        { name: "馕坑烤包子 (Samsa)", price: "12,000–25,000 UZS", note: "酥皮裹羊肉丁与洋葱，贴在炽热土炉壁烤出焦香" },
        { name: "红肉大烤串 (Shashlik)", price: "25,000–40,000 UZS/串", note: "炭火现烤羊排与牛肉糜串，配醋渍洋葱丝与热馕" }
      ],
      spots: [
        { name: "Chinar Restaurant", query: "Chinar Restaurant, Bukhara, Uzbekistan", type: "老城高口碑烤肉馆", price: "人均¥65–110", priceCny: 85, note: "烤羊排、南瓜饺子与石榴沙拉广受好评，服务利落", lat: 39.7733, lng: 64.4193 },
        { name: "Old Bukhara Restaurant", query: "Old Bukhara Restaurant, Bukhara, Uzbekistan", type: "传统庭院风味餐厅", price: "人均¥70–120", priceCny: 95, note: "距水池步行 3 分钟，陶罐焖肉与烤茄子卷口碑常年在线", lat: 39.7745, lng: 64.4209 },
        { name: "Silk Road Tea House", query: "Silk Road Tea House, Bukhara, Uzbekistan", type: "百年香料茶馆", price: "人均¥30–50", priceCny: 40, note: "专营番红花、肉桂与姜味丝路香料茶，配坚果与哈瓦酥糖极惬意", lat: 39.7748, lng: 64.4191 },
        { name: "Chayxona Chorbakr", query: "Chayxona Chorbakr, Bukhara, Uzbekistan", type: "本地烤羊腿名店", price: "人均¥80–130", priceCny: 105, note: "位于老城西郊，专做土炉慢烤全羊腿，本地老饕聚餐圣地", lat: 39.7749, lng: 64.3428 }
      ],
      tip: "正宗布哈拉抓饭 Oshi Sofi 通常在 11:30–14:00 出锅售完即止，晚上吃不到；结账时餐厅普遍加收 10–15% 服务费，账单内已列明。"
    }
  },

  almaty: {
    stay: {
      districts: [
        { name: "潘菲洛夫公园与阿尔巴特步行街 (Medeu / Almaly)", tag: "首推 · 苏联美学核心", why: "升天大教堂、绿巴扎与步行街近在咫尺，绿树成荫且地铁便利。" },
        { name: "多斯提克大道上城 (Dostyk & Samal)", tag: "雪山景与现代商圈", why: "海拔更高空气更清新，直望天山雪峰，去科克托别缆车与琼布拉克雪场最顺路。" }
      ],
      avoid: "阿拉木图一车站 (Almaty-1) 位于城北远郊，订酒店务必认准市中心或二车站 (Almaty-2) 以南区域。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥550–1,150/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Wanderlust Boutique Hostel", query: "Wanderlust Boutique Hostel, Almaty, Kazakhstan", area: "阿尔巴特步行街南侧", priceCny: 160, priceHint: "约¥110–220", note: "设计感极强的现代化青旅，床位私密且步行可达地铁与咖啡馆", lat: 43.2555, lng: 76.9412 },
        { tier: "舒适/连锁", name: "Novotel Almaty City Center", query: "Novotel Almaty City Center, Almaty, Kazakhstan", area: "多斯提克大道核心", priceCny: 880, priceHint: "约¥720–1,150", note: "出门即科克托别缆车站与共和国宫，高楼层可直望天山雪山", lat: 43.2414, lng: 76.9569 },
        { tier: "口碑精品", name: "Hotel Kazakhstan", query: "Hotel Kazakhstan, Almaty, Kazakhstan", area: "共和国宫对面", priceCny: 720, priceHint: "约¥580–950", note: "1977 年落成的苏联现代主义皇冠地标建筑，历史情怀与雪山视野兼具", lat: 43.2451, lng: 76.9577 },
        { tier: "传奇奢华", name: "The Ritz-Carlton, Almaty", query: "The Ritz-Carlton Almaty, Almaty, Kazakhstan", area: "Esentai 高端塔楼", priceCny: 2650, priceHint: "约¥2,200+", note: "雄踞艾森泰塔高层，落地窗将外伊犁阿拉套雪峰全景收入房中", lat: 43.2185, lng: 76.9277 }
      ]
    },
    food: {
      budgetText: "巴扎小吃/咖啡馆 ¥40–80 · 哈萨克大餐 ¥120–240",
      dishes: [
        { name: "哈萨克手抓马肉宽面 (Beshbarmak)", price: "4,500–7,500 KZT", note: "国宴级招牌：慢煮马肉与熏马肠铺在薄面片上，浇浓洋葱肉汤" },
        { name: "油炸空心小面果 (Baursak)", price: "800–1,500 KZT", note: "外酥内软的哈萨克传统面点，配浓酸奶油与野花蜂蜜" },
        { name: "炭烤羊排与大盘手抓饭 (Shashlik & Plov)", price: "3,000–5,500 KZT", note: "草原优质羊肉毫无膻味，配当地苹果汁或发酵马奶 (Kumis)" }
      ],
      spots: [
        { name: "Green Bazaar", query: "Green Bazaar, Almaty, Kazakhstan", type: "百年中央大巴扎", price: "人均¥35–70", priceCny: 50, note: "体验熏马肉、干果坚果与中亚香料的最佳窗口，可先尝后买", lat: 43.2642, lng: 76.9535 },
        { name: "Navat", query: "Navat Dostyk, Almaty, Kazakhstan", type: "民族风情连锁名馆", price: "人均¥95–150", priceCny: 120, note: "花毡壁饰极富氛围，手抓肉、烤包子和拉面稳定且菜单带英文图片", lat: 43.2478, lng: 76.9571 },
        { name: "Auyl", query: "Auyl Restaurant, Almaty, Kazakhstan", type: "麦迪奥山谷新派游牧餐", price: "人均¥220–350", priceCny: 280, note: "藏在天山脚下的前卫蒙古包美学餐厅，明火烹制新哈萨克料理", lat: 43.1645, lng: 77.0566 },
        { name: "Sandyq", query: "Sandyq Restaurant, Almaty, Kazakhstan", type: "传统哈萨克器皿宴", price: "人均¥130–210", priceCny: 165, note: "木雕大盘端上桌的正宗 Beshbarmak 与传统烤肉，仪式感拉满", lat: 43.2498, lng: 76.9491 }
      ],
      tip: "阿拉木图打车用 Yandex Go 极便宜且明码标价；咖啡文化极为发达，市区精品咖啡馆密集，刷 Visa/Mastercard 或 Apple Pay 通畅。"
    }
  },

  nairobi: {
    stay: {
      districts: [
        { name: "西区 (Westlands)", tag: "首推 · 安全时髦商圈", why: "内罗毕治安最好、餐厅与国际酒店最集中的现代区域，夜生活与购物最安心。" },
        { name: "凯伦区 (Karen)", tag: "花园庄园 · 长颈鹿庄园", why: "绿树掩映的英式郊区，紧邻内罗毕国家公园、大象孤儿院与凯伦故居。" },
        { name: "吉吉里使馆区 (Gigiri)", tag: "联合国绿洲", why: "联合国驻肯尼亚总部与各国使馆所在，安保等级全城最高。" }
      ],
      avoid: "强烈避开市中心 CBD 火车站及 River Road 东侧廉价旅馆，天黑后切勿在 CBD 街头步行，出行全程使用 Uber。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥850–1,650/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Wildebeest Eco Camp", query: "Wildebeest Eco Camp, Nairobi, Kenya", area: "兰加塔花园郊区", priceCny: 360, priceHint: "约¥260–520", note: "热带花园中的高分轻奢帐篷营地与木屋，出发马赛马拉前的经典落脚点", lat: -1.3471, lng: 36.7582 },
        { tier: "舒适/连锁", name: "Hyatt Regency Nairobi Westlands", query: "Hyatt Regency Nairobi Westlands, Nairobi, Kenya", area: "西区核心", priceCny: 1280, priceHint: "约¥1,050–1,600", note: "凯悦新近落成的现代化旗舰，紧邻 Sarit 商圈与餐厅，安保严谨", lat: -1.2643, lng: 36.8017 },
        { tier: "口碑精品", name: "Hemingways Nairobi", query: "Hemingways Nairobi, Nairobi, Kenya", area: "凯伦区恩贡山景", priceCny: 3400, priceHint: "约¥2,900–4,200", note: "面向恩贡山的白色殖民风格精品庄园，配专属管家服务", lat: -1.3347, lng: 36.7051 },
        { tier: "传奇奢华", name: "Giraffe Manor", query: "Giraffe Manor, Nairobi, Kenya", area: "凯伦长颈鹿保护区", priceCny: 9500, priceHint: "约¥8,500+", note: "全球网红传奇庄园，早餐时罗斯柴尔德长颈鹿将头伸进窗内共餐（需提前一年订）", lat: -1.3756, lng: 36.7443 }
      ]
    },
    food: {
      budgetText: "本地简餐/咖啡馆 ¥60–110 · 烤肉与庄园正餐 ¥180–360",
      dishes: [
        { name: "肯尼亚炭烤肉 (Nyama Choma)", price: "1,400–2,400 KES", note: "粗盐慢烤山羊肉或牛肉，配番茄洋葱凉拌沙拉 (Kachumbari) 与玉米糕 (Ugali)" },
        { name: "东非香料烩饭 (Swahili Pilau)", price: "800–1,400 KES", note: "丁香、肉桂、豆蔻与牛肉共焖的沿海斯瓦希里风味抓饭" },
        { name: "肯尼亚 AA 精品咖啡与香料奶茶 (Masala Chai)", price: "350–600 KES", note: "原产地高酸浆果风味单品手冲，世界咖啡迷必尝" }
      ],
      spots: [
        { name: "Carnivore Restaurant", query: "Carnivore Restaurant, Nairobi, Kenya", type: "传奇明火剑烤肉圣殿", price: "人均4,500–5,800 KES", priceCny: 280, note: "1980 年开业的内罗毕必打卡烤肉场，侍者持长剑逐桌切分鳄鱼、鸵鸟与牛羊烤肉", lat: -1.3292, lng: 36.7988 },
        { name: "Talisman Restaurant", query: "Talisman Restaurant, Nairobi, Kenya", type: "凯伦区花园融合名馆", price: "人均3,000–4,800 KES", priceCny: 210, note: "内罗毕公认最佳口碑庭院餐馆，融合欧陆、东非与亚洲风味", lat: -1.3446, lng: 36.7124 },
        { name: "Java House Westgate", query: "Java House Westgate, Nairobi, Kenya", type: "国民精品咖啡餐馆", price: "人均1,200–2,000 KES", priceCny: 85, note: "肯尼亚最具代表性的本土连锁咖啡与早午餐品牌，品质卫生放心", lat: -1.2569, lng: 36.8035 },
        { name: "Mama Oliech Restaurant", query: "Mama Oliech Restaurant, Nairobi, Kenya", type: "本地整条炸罗非鱼老店", price: "人均1,500–2,400 KES", priceCny: 105, note: "连扎克伯格都光顾过的草根名店，维多利亚湖酥炸罗非鱼配玉米糕一绝", lat: -1.2927, lng: 36.7879 }
      ],
      tip: "在肯尼亚切勿饮用未煮沸自来水，尽量不吃路边生冷凉拌菜；赴马赛马拉游猎期间三餐通常已含在营地套餐内，回内罗毕可留一晚吃 Carnivore 或 Talisman。"
    }
  },

  casablanca: {
    stay: {
      districts: [
        { name: "蓝门周边老麦地那 (Bab Bou Jeloud)", tag: "首推 · 进出最便利", why: "菲斯古城九千条迷宫小巷的西侧大门，靠近出租车停靠点，免去拖大箱深陷迷宫之苦。" },
        { name: "巴塔与塔拉大街沿线 (Batha & Talaa Kebira)", tag: "庭院 Riad 精华", why: "由数百年历史的马赛克中庭贵族宅邸改建的传统 Riad 密集，露台尽览古城尖塔。" },
        { name: "新城 (Ville Nouvelle)", tag: "法式林荫大道", why: "宽阔整洁、车辆直达酒店门口，适合住不惯老城迷宫的旅客。" }
      ],
      avoid: "老城核心深处无法通车且手机信号弱，若订麦地那内 Riad 务必提前让房东派行李员到蓝门或巴塔广场接站，切勿理会街头主动带路索费的假向导。",
      priceTiers: { budget: "¥160–340/晚", mid: "¥550–1,200/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Funky Fes Hostel", query: "Funky Fes Hostel, Fez, Morocco", area: "麦地那西缘", priceCny: 165, priceHint: "约¥120–240", note: "彩色马赛克庭院配全景天台，社交氛围好且离大路不远", lat: 34.0617, lng: -4.9838 },
        { tier: "舒适/连锁", name: "Barceló Fès Medina", query: "Barcelo Fes Medina, Fez, Morocco", area: "哈桑二世大道新城", priceCny: 680, priceHint: "约¥560–880", note: "新城宽敞现代的四星连锁，带泳池且出租车 10 分钟直达蓝门", lat: 34.0355, lng: -4.9999 },
        { tier: "口碑精品", name: "Riad Fes", query: "Riad Fes, Fez, Morocco", area: "麦地那核心", priceCny: 2350, priceHint: "约¥1,900–2,900", note: "罗莱夏朵成员，融合安达卢西亚雕花庭院与阿特拉斯山景天台泳池", lat: 34.0609, lng: -4.9794 },
        { tier: "传奇奢华", name: "Hotel Sahrai", query: "Hotel Sahrai, Fez, Morocco", area: "古城南山巅", priceCny: 2950, priceHint: "约¥2,500+", note: "法国建筑大师 Christophe Pillet 操刀，无边泳池居高俯瞰整座千年菲斯古城", lat: 34.0488, lng: -4.9885 }
      ]
    },
    food: {
      budgetText: "麦地那简餐/薄荷茶 ¥35–75 · 庭院摩洛哥宴 ¥130–260",
      dishes: [
        { name: "菲斯皇家鸽肉酥派 (Pastilla)", price: "85–145 MAD", note: "菲斯美食王冠：千层脆皮包慢炖鸽肉或鸡肉、烤杏仁，表面撒糖粉肉桂，咸甜交织" },
        { name: "李子杏仁牛肉塔吉锅 (Beef & Prune Tagine)", price: "80–130 MAD", note: "圆锥陶锅小火焖出焦糖蜜枣与酥烂牛肉，配手撕圆面包沾汁" },
        { name: "摩洛哥香料番茄浓汤 (Harira)", price: "25–45 MAD", note: "鹰嘴豆、扁豆、番茄与香菜慢煮的国民暖胃汤，配椰枣绝妙" }
      ],
      spots: [
        { name: "Cafe Clock", query: "Cafe Clock, Fez, Morocco", type: "古城文艺地标餐吧", price: "人均90–160 MAD", priceCny: 90, note: "蓝门附近 250 年老宅，招牌骆驼肉汉堡、薄荷柠檬冰沙与晚间乌德琴演出", lat: 34.0619, lng: -4.9815 },
        { name: "The Ruined Garden", query: "The Ruined Garden, Fez, Morocco", type: "遗址花园庭院餐厅", price: "人均140–240 MAD", priceCny: 135, note: "藏在老城古宅废墟中的秘密橘子树花园，慢炖羊肉与无花果派极佳", lat: 34.0625, lng: -4.9792 },
        { name: "Dar Roumana", query: "Dar Roumana, Fez, Morocco", type: "菲斯天花板法摩融合", price: "人均350–500 MAD", priceCny: 310, note: "蓝瓷庭院内仅数张餐桌的预约制名馆，主厨以法餐技法演绎菲斯时令食材", lat: 34.0663, lng: -4.9765 },
        { name: "Nagham Cafe", query: "Nagham Cafe, Fez, Morocco", type: "蓝门全景天台餐馆", price: "人均70–130 MAD", priceCny: 72, note: "正对蓝门与清真寺尖塔的高人气露台，夕阳下喝薄荷茶吃塔吉锅很惬意", lat: 34.0616, lng: -4.9841 }
      ],
      tip: "菲斯老城内餐厅普遍不售酒精饮品，想小酌可前往新城餐馆或高级 Riad；周五中午许多麦地那商户关门礼拜，规划午餐时留意营业时间。"
    }
  },

  washingtondc: {
    stay: {
      districts: [
        { name: "潘恩区与市中心 (Penn Quarter / Downtown)", tag: "首推 · 博物馆步行圈", why: "紧邻国家广场、史密森尼各大免费博物馆与白宫，地铁多线换乘零压力。" },
        { name: "杜邦环岛 (Dupont Circle)", tag: "使馆区人文气质", why: "林荫红砖联排宅、独立书店与多国餐馆密布，治安优良且夜生活舒适。" },
        { name: "乔治城 (Georgetown)", tag: "历史运河风情", why: "十八世纪鹅卵石街与河畔风景极美，但没有地铁站，出入需靠公交或打车。" }
      ],
      avoid: "安纳科斯蒂亚河以东及城东北偏远住宅区夜间治安相对薄弱，优先锁定西北区 (NW) 或西南水岸 (The Wharf)。",
      priceTiers: { budget: "¥580–1,050/晚", mid: "¥1,550–2,700/晚", luxury: "¥4,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI Washington, DC Hostel", query: "HI Washington DC Hostel, Washington D.C., USA", area: "市中心第 11 街", priceCny: 420, priceHint: "约¥320–560", note: "国际青年旅舍旗舰，步行 10 分钟到白宫，设施整洁管理严谨", lat: 38.9029, lng: -77.0268 },
        { tier: "舒适/连锁", name: "Motto by Hilton Washington DC City Center", query: "Motto by Hilton Washington DC City Center, Washington D.C., USA", area: "潘恩区中国城旁", priceCny: 1450, priceHint: "约¥1,150–1,850", note: "希尔顿紧凑潮牌，下楼即地铁站，步行直达国家美术馆", lat: 38.8981, lng: -77.0209 },
        { tier: "口碑精品", name: "Riggs Washington DC", query: "Riggs Washington DC, Washington D.C., USA", area: "潘恩区 F 街", priceCny: 2650, priceHint: "约¥2,200–3,400", note: "1891 年历史银行金库大楼改造，地下金库鸡尾酒吧极具特色", lat: 38.8975, lng: -77.0241 },
        { tier: "传奇奢华", name: "The Hay-Adams", query: "The Hay-Adams, Washington D.C., USA", area: "拉斐特广场", priceCny: 5400, priceHint: "约¥4,600+", note: "推窗直面草坪与白宫正门的百年政要传奇酒店，奥巴马就任前曾下榻于此", lat: 38.9003, lng: -77.0369 }
      ]
    },
    food: {
      budgetText: "市场简餐 ¥110–180 · 华府特色正餐 ¥280–520",
      dishes: [
        { name: "半烟熏辣椒辣酱热狗 (Half-Smoke)", price: "$8–12", note: "华盛顿专属街头灵魂，猪牛混合粗熏肠浇浓辣肉酱与洋葱" },
        { name: "切萨皮克湾蓝蟹饼 (Maryland Crab Cake)", price: "$24–36", note: "大块厚实蟹肉几乎不掺面粉，配蛋黄酱与柠檬汁" },
        { name: "埃塞俄比亚英杰拉拼盘 (Injera Platter)", price: "$20–30", note: "华府拥有全美最大埃塞俄比亚社区，酸香发酵薄饼卷炖牛肉极其地道" }
      ],
      spots: [
        { name: "Ben's Chili Bowl", query: "Ben's Chili Bowl, Washington D.C., USA", type: "1958 年传奇辣酱热狗店", price: "人均$12–18", priceCny: 105, note: "U 街历史地标，奥巴马与马丁·路德·金都曾光顾的半烟熏热狗鼻祖", lat: 38.9173, lng: -77.0289 },
        { name: "Old Ebbitt Grill", query: "Old Ebbitt Grill, Washington D.C., USA", type: "1856 年白宫旁百年酒馆", price: "人均$38–60", priceCny: 340, note: "华府最古老餐吧，生蚝拼盘与蟹饼口碑极稳，夜宵时段生蚝半价", lat: 38.898, lng: -77.0334 },
        { name: "Union Market", query: "Union Market, Washington D.C., USA", type: "工业风美食大厅", price: "人均$18–30", priceCny: 170, note: "汇集生蚝吧、韩式玉米饼、精酿与手工冰淇淋的本地人周末食集", lat: 38.9087, lng: -76.9979 },
        { name: "Founding Farmers DC", query: "Founding Farmers DC, Washington D.C., USA", type: "农场直供美式人气店", price: "人均$30–48", priceCny: 275, note: "由美国农民合作社持股，炸鸡华夫饼、烤玉米面包与早午餐极火，须提前订座", lat: 38.9003, lng: -77.0445 }
      ],
      tip: "国家广场博物馆群内部餐饮偏贵且选择有限，建议步行 10 分钟到潘恩区用餐，或去国立美国印第安人博物馆一楼 Mitsitam Cafe 尝地道原住民料理；堂食需留 18–20% 小费。"
    }
  },

  strasbourg: {
    stay: {
      districts: [
        { name: "大岛历史中心 (Grande Île)", tag: "首推 · 世遗步行核心", why: "伊尔河环抱的世界遗产岛，斯特拉斯堡大教堂与圣诞集市就在门前。" },
        { name: "小法兰西区 (Petite France)", tag: "童话运河木筋屋", why: "十六世纪磨坊、水闸与半木结构彩屋倒映河面，清晨拍照无敌。" },
        { name: "火车站与克鲁特瑙区 (Gare / Krutenau)", tag: "高性价比与青春活力", why: "高铁到达拖箱轻松，克鲁特瑙则聚集学生酒馆与平价口碑小店。" }
      ],
      avoid: "每年 11 月底至 12 月底圣诞集市季房价暴涨 2–3 倍且一房难求，至少提前 3–5 个月预订。",
      priceTiers: { budget: "¥420–760/晚", mid: "¥1,050–1,850/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "CIARUS", query: "CIARUS, Strasbourg, France", area: "大岛北侧", priceCny: 420, priceHint: "约¥320–580", note: "管理极其规范的现代化青旅与平价单间，含早餐，步行 10 分钟到大教堂", lat: 48.5878, lng: 7.7463 },
        { tier: "舒适/连锁", name: "OKKO Hotels Strasbourg Centre", query: "OKKO Hotels Strasbourg Centre, Strasbourg, France", area: "马尔罗半岛水岸", priceCny: 1080, priceHint: "约¥880–1,400", note: "法式现代四星，每晚赠送酒水开胃点心 Aperitivo，性价比出众", lat: 48.5736, lng: 7.7586 },
        { tier: "口碑精品", name: "Hôtel Cour du Corbeau", query: "Hotel Cour du Corbeau, Strasbourg, France", area: "大岛南侧伊尔河畔", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "1528 年历史驿站改建，全木回廊庭院堪称阿尔萨斯建筑活化石", lat: 48.579, lng: 7.7512 },
        { tier: "传奇奢华", name: "Maison Rouge Strasbourg Hotel & Spa", query: "Maison Rouge Strasbourg, Strasbourg, France", area: "克莱贝尔广场旁", priceCny: 2850, priceHint: "约¥2,400+", note: "始于 1387 年的城中老牌奢华地标，融合装饰艺术格调与葡萄疗愈水疗", lat: 48.5829, lng: 7.7453 }
      ]
    },
    food: {
      budgetText: "火焰薄饼/面包房 ¥80–140 · 阿尔萨斯酒馆 Winstub ¥210–360",
      dishes: [
        { name: "阿尔萨斯火焰薄饼 (Tarte Flambée)", price: "€10–15", note: "比披萨更薄脆的面底抹白奶酪、烟熏培根与甜洋葱，木炉速烤焦香" },
        { name: "阿尔萨斯酸菜炖肉 (Choucroute Garnie)", price: "€22–29", note: "雷司令白酒炖发酵酸菜配猪肘、熏肠与土豆，法德交融硬菜" },
        { name: "三肉红酒陶锅炖 (Baeckeoffe)", price: "€23–30", note: "牛羊猪三肉与土豆白葡萄酒密封慢焗三小时，冬季暖心经典" }
      ],
      spots: [
        { name: "Maison Kammerzell", query: "Maison Kammerzell, Strasbourg, France", type: "1427 年木雕国宝餐厅", price: "人均€35–55", priceCny: 340, note: "紧贴大教堂的十五世纪雕花木屋，招牌海鲜酸菜与古风彩色玻璃窗闻名", lat: 48.5821, lng: 7.7499 },
        { name: "La Corde à Linge", query: "La Corde a Linge, Strasbourg, France", type: "小法兰西运河人气馆", price: "人均€20–32", priceCny: 205, note: "运河畔木筋屋露天座，主打手工阿尔萨斯面疙瘩 Spätzle 与火焰薄饼", lat: 48.5813, lng: 7.7409 },
        { name: "Au Brasseur", query: "Au Brasseur, Strasbourg, France", type: "自酿精酿与平价薄饼", price: "人均€15–24", priceCny: 150, note: "本地人最爱的老派啤酒馆，自酿生啤配火焰薄饼性价比极高", lat: 48.5807, lng: 7.7544 },
        { name: "Pâtisserie Christian", query: "Patisserie Christian, Strasbourg, France", type: "百年皇家甜点茶室", price: "人均€10–18", priceCny: 105, note: "大教堂旁老字号，热巧克力、蒙布朗与阿尔萨斯皇冠蛋糕 Kougelhopf 绝赞", lat: 48.5818, lng: 7.7484 }
      ],
      tip: "在斯特拉斯堡用餐务必认准传统小酒馆「Winstub」，配一杯当地干型雷司令 (Riesling) 或琼瑶浆 (Gewürztraminer) 白葡萄酒最解腻。"
    }
  },

  bordeaux: {
    stay: {
      districts: [
        { name: "黄金三角与大剧院区 (Triangle d'Or)", tag: "首推 · 十八世纪优雅核心", why: "古典石灰岩广场、交易所水镜与电车枢纽交汇，安全大气且步行体验极佳。" },
        { name: "沙尔特龙区 (Chartrons)", tag: "红酒商人与古董巷", why: "昔日酒商酒窖集聚地，如今遍布独立葡萄酒吧、古董店与河岸早市。" },
        { name: "圣皮埃尔老城 (Saint-Pierre)", tag: "餐饮烟火中心", why: "石板巷广场餐馆云集，夜生活热闹，但临街低楼层晚上较吵。" }
      ],
      avoid: "圣让火车站 (Gare Saint-Jean) 正门一带夜色偏杂，有轨电车 C/D 线 10 分钟即达老城，不必拘泥住站前。",
      priceTiers: { budget: "¥400–720/晚", mid: "¥1,050–1,850/晚", luxury: "¥3,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Central Hostel Bordeaux", query: "Central Hostel Bordeaux, Bordeaux, France", area: "圣安德烈大教堂旁", priceCny: 380, priceHint: "约¥280–520", note: "历史广场旁的精品设计青旅与双人间，楼下餐吧氛围极佳", lat: 44.8384, lng: -0.5761 },
        { tier: "舒适/连锁", name: "Mama Shelter Bordeaux", query: "Mama Shelter Bordeaux, Bordeaux, France", area: "老城核心", priceCny: 980, priceHint: "约¥800–1,250", note: "菲利普·斯塔克操刀设计，天台酒吧可俯瞰波尔多大教堂尖顶", lat: 44.8385, lng: -0.5752 },
        { tier: "口碑精品", name: "Yndo Hôtel", query: "Yndo Hotel, Bordeaux, France", area: "黄金三角西侧", priceCny: 2600, priceHint: "约¥2,100–3,300", note: "仅 12 间客房的十九世纪私人府邸改建，艺术家具与私密庭院独一无二", lat: 44.8439, lng: -0.5811 },
        { tier: "传奇奢华", name: "InterContinental Bordeaux - Le Grand Hôtel", query: "InterContinental Bordeaux Le Grand Hotel, Bordeaux, France", area: "喜剧广场正对大剧院", priceCny: 3800, priceHint: "约¥3,200+", note: "十八世纪宫殿级建筑，拥有戈登·拉姆齐米其林二星餐厅与屋顶水疗", lat: 44.8423, lng: -0.5746 }
      ]
    },
    food: {
      budgetText: "市场生蚝/小馆 ¥100–170 · 西南法餐正餐 ¥240–420",
      dishes: [
        { name: "波尔多可露丽 (Canelé)", price: "€1.5–3.5/个", note: "蜂蜡铜模烤出焦糖脆壳，内芯是朗姆酒与香草籽软心，波尔多头号名片" },
        { name: "红酒红葱烤牛排 (Entrecôte à la Bordelaise)", price: "€26–38", note: "巴扎斯牛肉配波尔多红酒、骨髓与红葱头慢熬浓汁" },
        { name: "阿卡雄湾生蚝配小肉肠 (Huîtres & Crépinettes)", price: "€16–25", note: "波尔多独特吃法：冰镇咸甜生蚝配热煎香料小肉肠与干白葡萄酒" }
      ],
      spots: [
        { name: "Marché des Capucins", query: "Marche des Capucins, Bordeaux, France", type: "波尔多之胃百年早市", price: "人均€12–22", priceCny: 135, note: "Chez Jean-Mi 摊位站着吃现开生蚝配一杯两海之间白葡萄酒极爽", lat: 44.8313, lng: -0.5691 },
        { name: "La Tupina", query: "La Tupina, Bordeaux, France", type: "1968 年西南法餐殿堂", price: "人均€45–70", priceCny: 440, note: "明火壁炉炭烤鸡鸭、鸭油薯条与鹅肝闻名全法，酒单极其深厚", lat: 44.8339, lng: -0.5637 },
        { name: "Le Bar à Vin", query: "Le Bar a Vin, Bordeaux, France", type: "波尔多葡萄酒行业协会官方酒廊", price: "人均€10–25", priceCny: 130, note: "按杯以极良心价格品鉴左岸右岸各大产区精选佳酿，建筑典雅", lat: 44.8434, lng: -0.5746 },
        { name: "Baillardran", query: "Baillardran Cours de l'Intendance, Bordeaux, France", type: "传统可露丽名店", price: "人均€6–15", priceCny: 75, note: "大剧院旁旗舰店，现烤焦脆度与香草酒香平衡，礼盒装便携", lat: 44.8421, lng: -0.5763 }
      ],
      tip: "波尔多葡萄酒博物馆 (La Cité du Vin) 与圣埃美隆酒庄之旅建议提前预约酒庄品酒位；买可露丽记得当天现吃，隔夜外皮会变软。"
    }
  },

  verona: {
    stay: {
      districts: [
        { name: "古城核心区 (Città Antica)", tag: "首推 · 竞技场与百草广场", why: "阿迪杰河 U 型河湾内的千年罗马古城，步行串完竞技场、朱丽叶故居与老城堡。" },
        { name: "圣扎诺与博尔戈特伦托 (San Zeno / Borgo Trento)", tag: "静谧河岸高性价比", why: "跨桥即入老城，房价低 20–30%，停车与自驾进出比 ZTL 老城省心。" }
      ],
      avoid: "维罗纳夏季歌剧节（6–8 月）竞技场周边房价翻倍，务必提前锁房；老城严格实行 ZTL 限行，自驾勿误入。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥980–1,750/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Hostello", query: "The Hostello, Verona, Italy", area: "维罗内塔大学区", priceCny: 310, priceHint: "约¥240–450", note: "带清新庭院的口碑青年旅舍，步行 12 分钟到老城核心，氛围温馨", lat: 45.4422, lng: 11.0061 },
        { tier: "舒适/连锁", name: "Hotel Milano & SPA", query: "Hotel Milano & SPA, Verona, Italy", area: "布拉广场旁", priceCny: 1250, priceHint: "约¥1,000–1,650", note: "距离罗马圆形竞技场仅 50 米，屋顶露台酒吧可近距离直望竞技场古墙", lat: 45.4395, lng: 10.9927 },
        { tier: "口碑精品", name: "Hotel Gabbia d'Oro", query: "Hotel Gabbia d'Oro, Verona, Italy", area: "百草广场核心", priceCny: 2450, priceHint: "约¥2,000–3,200", note: "十八世纪贵族府邸，古董油画、丝绸壁布与私密冬季花园充满戏剧美感", lat: 45.4437, lng: 10.9977 },
        { tier: "传奇奢华", name: "Hotel Due Torri", query: "Hotel Due Torri, Verona, Italy", area: "圣阿纳斯塔西亚教堂旁", priceCny: 3400, priceHint: "约¥2,900+", note: "莫扎特与歌德曾下榻的十四世纪贵族官邸，屋顶全景露台俯瞰红瓦古城", lat: 45.445, lng: 10.9992 }
      ]
    },
    food: {
      budgetText: "意式开胃酒小食 ¥70–130 · 威尼托正餐 ¥200–360",
      dishes: [
        { name: "阿玛罗尼红酒烩饭 (Risotto all'Amarone)", price: "€16–22", note: "维罗纳招牌：用当地顶级瓦尔波利切拉阿玛罗尼红酒慢烩紫红色米饭，酒香浓郁" },
        { name: "维罗纳炖马肉/牛肉配玉米糊 (Pastissada de Caval)", price: "€18–25", note: "传承千年的红酒香料慢炖肉，配热腾腾的金黄玉米糊 (Polenta)" },
        { name: "黄油鼠尾草饺子 (Tortellini di Valeggio)", price: "€14–18", note: "面皮薄如丝绸的「爱之结」小肉饺，配融化山地黄油与帕玛森干酪" }
      ],
      spots: [
        { name: "Osteria del Bugiardo", query: "Osteria del Bugiardo, Verona, Italy", type: "瓦尔波利切拉酒庄直营吧", price: "人均€18–30", priceCny: 185, note: "喝一杯顶级 Ripasso 与 Amarone 红酒配手工火腿奶酪拼盘的最佳去处", lat: 45.4426, lng: 10.9949 },
        { name: "Antica Bottega del Vino", query: "Antica Bottega del Vino, Verona, Italy", type: "十六世纪传奇葡萄酒餐馆", price: "人均€45–70", priceCny: 440, note: "酒窖藏酒逾三千款，红酒烩饭与经典威尼托菜水准极高", lat: 45.4419, lng: 10.9964 },
        { name: "Trattoria al Pompiere", query: "Trattoria al Pompiere, Verona, Italy", type: "百年冷切奶酪与老派餐馆", price: "人均€35–55", priceCny: 340, note: "推车展示数十种意大利熟成奶酪与火腿，传统手工意面极具口碑", lat: 45.4428, lng: 10.9957 },
        { name: "Pasticceria Flego", query: "Pasticceria Flego, Verona, Italy", type: "老城人气手工甜品铺", price: "人均€5–10", priceCny: 55, note: "本地人最爱的晨间卡布奇诺、意式千层酥与圣诞黄金面包 Pandoro", lat: 45.4424, lng: 10.9941 }
      ],
      tip: "维罗纳盛产世界名酒 Amarone 与 Soave 白酒，傍晚 18:00 在百草广场周边来一杯 Aperitivo 开胃酒配小点是融入当地节奏的绝佳方式。"
    }
  },

  valencia: {
    stay: {
      districts: [
        { name: "老城与卡门区 (Ciutat Vella / El Carmen)", tag: "首推 · 中世纪与街头艺术", why: "中央市场、丝绸交易所与大教堂步行可达，石巷广场餐吧密布。" },
        { name: "鲁萨法区 (Ruzafa)", tag: "美食潮流心脏", why: "瓦伦西亚最时髦的街区，精品咖啡馆、买手店与新派 Tapas 餐厅扎堆，离北站近。" },
        { name: "艺术科学城周边 (Camins al Grau)", tag: "现代建筑与海滩折中", why: "步行可看卡拉特拉瓦未来建筑群，且去马尔瓦罗萨海滩很近。" }
      ],
      avoid: "老城最繁华的酒吧街周末午夜后声音极大，睡眠浅者选老城外缘的扩展区 (Eixample) 或鲁萨法安静支路。",
      priceTiers: { budget: "¥320–600/晚", mid: "¥850–1,550/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The River Hostel", query: "The River Hostel, Valencia, Spain", area: "图里亚花园旁", priceCny: 260, priceHint: "约¥190–380", note: "紧邻旧河床绿带与老城边缘，干净整洁、活动丰富的口碑青旅", lat: 39.4765, lng: -0.3717 },
        { tier: "舒适/连锁", name: "AC Hotel Colón Valencia", query: "AC Hotel Colon Valencia, Valencia, Spain", area: "北站与扩展区核心", priceCny: 1050, priceHint: "约¥850–1,350", note: "万豪旗下现代简约酒店，步行 3 分钟达火车北站与鲁萨法商圈", lat: 39.4675, lng: -0.3738 },
        { tier: "口碑精品", name: "Caro Hotel", query: "Caro Hotel, Valencia, Spain", area: "大教堂北侧老城", priceCny: 1750, priceHint: "约¥1,450–2,300", note: "由十九世纪宫殿改造，大堂与客房内直接保留古罗马马赛克与阿拉伯城墙遗迹", lat: 39.4773, lng: -0.3742 },
        { tier: "传奇奢华", name: "Hotel Las Arenas Balneario Resort", query: "Hotel Las Arenas Balneario Resort, Valencia, Spain", area: "马尔瓦罗萨海滨", priceCny: 2550, priceHint: "约¥2,100+", note: "1898 年海滨疗养宫殿改建的立鼎世五星度假村，直面地中海沙滩", lat: 39.4648, lng: -0.3243 }
      ]
    },
    food: {
      budgetText: "市场小吃/油莎豆饮 ¥55–100 · 海鲜饭正餐 ¥170–310",
      dishes: [
        { name: "正宗瓦伦西亚烩饭 (Paella Valenciana)", price: "€16–24/人", note: "发源地正统版不含海鲜，用兔肉、鸡肉、大白扁豆与番红花柴火浅锅焖出香脆锅巴" },
        { name: "油莎豆坚果冰饮配长条甜包 (Horchata & Fartons)", price: "€4.5–7", note: "瓦伦西亚夏日国民特饮，清甜奶香的植物坚果饮配蘸食糖霜软包" },
        { name: "蒜香煎鳗鱼或海鲜面锅 (Fideuà)", price: "€17–24", note: "以细短意面替代米饭吸收浓郁鱼虾高汤，口感比海鲜饭更弹滑" }
      ],
      spots: [
        { name: "Mercado Central de Valencia", query: "Mercado Central de Valencia, Valencia, Spain", type: "欧洲最大现代主义农贸市场", price: "人均€8–16", priceCny: 95, note: "彩色穹顶下逛鲜榨橙汁、伊比利亚火腿与 Central Bar 名厨吧台小菜", lat: 39.4736, lng: -0.3789 },
        { name: "Casa Carmela", query: "Casa Carmela, Valencia, Spain", type: "1922 年柑橘木柴火烩饭名店", price: "人均€30–45", priceCny: 280, note: "海滨老字号，坚持用橘子树柴明火烧制锅巴饭，须提前数周预订", lat: 39.4767, lng: -0.3246 },
        { name: "Horchatería Santa Catalina", query: "Horchateria Santa Catalina, Valencia, Spain", type: "两百年彩砖油莎豆冰饮老铺", price: "人均€5–9", priceCny: 55, note: "圣卡塔琳娜钟楼旁，满墙瓷砖画里喝一杯冰爽 Horchata 配 Fartons", lat: 39.4743, lng: -0.3765 },
        { name: "La Pepica", query: "La Pepica, Valencia, Spain", type: "海明威最爱的百年海滨饭馆", price: "人均€28–42", priceCny: 265, note: "1898 年开业于沙滩边，看地中海海浪吃海鲜饭与蔬菜烩饭的经典地标", lat: 39.4694, lng: -0.3237 }
      ],
      tip: "当地人只在午餐时段 (13:30–16:00) 吃正宗 Paella，晚餐菜单上卖单人份 Paella 的多为冷冻加热的游客店；中央市场周日及下午 15:00 后闭市。"
    }
  },

  bilbao: {
    stay: {
      districts: [
        { name: "阿万多与古根海姆河岸 (Abando / Abandoibarra)", tag: "首推 · 艺术与摩登核心", why: "步行即达古根海姆美术馆、内尔维翁河步道与各大精品店，街道宽阔安全。" },
        { name: "老城七街区 (Casco Viejo)", tag: "巴斯克 Pintxos 天堂", why: "圣地亚哥大教堂与新广场环绕，下楼就是最密集的巴斯克小食酒吧街。" }
      ],
      avoid: "老城河对岸的 San Francisco 区夜间局部治安偏弱，住宿优先锁定阿万多、因道楚 (Indautxu) 或老城七街内。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥980–1,750/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Latroupe La Granja", query: "Latroupe La Granja, Bilbao, Spain", area: "阿万多圆环广场", priceCny: 360, priceHint: "约¥260–500", note: "百年历史咖啡馆大楼改建的设计型青旅与双人间，距火车站 2 分钟", lat: 43.2612, lng: -2.9277 },
        { tier: "舒适/连锁", name: "NYX Hotel Bilbao by Leonardo Hotels", query: "NYX Hotel Bilbao, Bilbao, Spain", area: "老城阿雷纳尔桥头", priceCny: 1020, priceHint: "约¥820–1,350", note: "街头艺术主题潮牌酒店，跨桥即入老城吃 Pintxos，轻轨直达古根海姆", lat: 43.2602, lng: -2.9242 },
        { tier: "口碑精品", name: "Hotel Miró", query: "Hotel Miro, Bilbao, Spain", area: "古根海姆美术馆正对面", priceCny: 1650, priceHint: "约¥1,350–2,150", note: "时尚大师安东尼奥·米罗设计，窗外正对钛金属波浪曲线与鲜花小狗雕塑", lat: 43.2673, lng: -2.9355 },
        { tier: "传奇奢华", name: "Gran Hotel Domine Bilbao", query: "Gran Hotel Domine Bilbao, Bilbao, Spain", area: "古根海姆正门对面", priceCny: 2450, priceHint: "约¥2,050+", note: "巴斯克设计旗舰五星，屋顶露台边吃早餐边俯瞰古根海姆美术馆全景", lat: 43.2678, lng: -2.9347 }
      ]
    },
    food: {
      budgetText: "串场吃 Pintxos ¥90–160 · 巴斯克烧烤正餐 ¥240–450",
      dishes: [
        { name: "巴斯克吧台串签小食 (Pintxos)", price: "€2.5–4.5/个", note: "吉尔达腌椒凤尾鱼串、鹅肝牛排与蟹肉挞，配微起泡 Txakoli 白酒" },
        { name: "蒜香橄榄油嫩鳗或绿酱鳕鱼 (Bacalao al Pil-Pil)", price: "€20–28", note: "大西洋盐渍鳕鱼用橄榄油蒜片摇晃乳化出丝滑奶白浓汁" },
        { name: "巴斯克焦香芝士蛋糕 (Tarta de Queso)", price: "€6–8", note: "表层焦糖微苦、内芯半熟流心的全网爆红甜品原乡风味" }
      ],
      spots: [
        { name: "Mercado de la Ribera", query: "Mercado de la Ribera, Bilbao, Spain", type: "欧洲最大临河室内市场", price: "人均€12–22", priceCny: 130, note: "河畔装饰艺术建筑，一楼聚集十余家高水准 Pintxos 吧台与爵士现场", lat: 43.2557, lng: -2.9243 },
        { name: "Café Iruña", query: "Cafe Iruna, Bilbao, Spain", type: "1903 年摩尔彩砖百年名馆", price: "人均€15–28", priceCny: 165, note: "阿尔比亚花园旁，炭火现烤香料羊肉串 (Pincho Moruno) 堪称一绝", lat: 43.2624, lng: -2.9285 },
        { name: "Gure Toki", query: "Gure Toki, Bilbao, Spain", type: "新广场获奖创意 Pintxos", price: "人均€15–25", priceCny: 155, note: "老城 Plaza Nueva 内口碑第一的创新吧台，热食现点现做水准惊人", lat: 43.2591, lng: -2.9228 },
        { name: "El Globo", query: "Bar El Globo, Bilbao, Spain", type: "阿万多传奇蟹肉焗小食吧", price: "人均€14–22", priceCny: 140, note: "本地人挤满吧台的名店，招牌焗蜘蛛蟹肉 (Txangurro) 鲜甜浓郁", lat: 43.2633, lng: -2.9317 }
      ],
      tip: "在毕尔巴鄂体验 Pintxos 讲究「Txikiteo」串店文化：每家只点 1–2 个招牌小食配一小杯 Txakoli 白酒或 Zurito 小杯生啤，一晚连逛三四家最地道。"
    }
  },

  geneva: {
    stay: {
      districts: [
        { name: "老城与右岸湖滨 (Vieille Ville / Pâquis 南端)", tag: "首推 · 湖景与大喷泉", why: "推窗即莱芒湖大喷泉，步行可达圣皮埃尔大教堂与罗纳河畔，且含免费公交卡。" },
        { name: "卡鲁日区 (Carouge)", tag: "意式撒丁文艺小镇", why: "电车 10 分钟直达市中心，彩墙庭院、工匠工坊与平价小酒馆氛围迷人。" },
        { name: "科尔纳万火车站周边 (Cornavin)", tag: "高效中转", why: "7 分钟火车直达日内瓦机场，去洛桑、蒙特勒与霞慕尼大巴换乘最省事。" }
      ],
      avoid: "帕基区 (Pâquis) 北段部分红灯区小巷夜间略显杂乱，独行旅客尽量选择靠湖滨大道一侧或老城南岸。",
      priceTiers: { budget: "¥680–1,200/晚", mid: "¥1,750–3,000/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Geneva Hostel", query: "Geneva Hostel, Geneva, Switzerland", area: "莱芒湖西岸帕基", priceCny: 480, priceHint: "约¥380–680", note: "步行 3 分钟到湖畔，含自助早餐与日内瓦全城免费交通卡，物价救星", lat: 46.2143, lng: 6.1489 },
        { tier: "舒适/连锁", name: "CitizenM Geneva", query: "CitizenM Geneva, Geneva, Switzerland", area: "旧城商业核心", priceCny: 1750, priceHint: "约¥1,450–2,250", note: "距花钟与莱芒湖仅数步，极客智能客房与高颜值设计大堂体验流畅", lat: 46.2031, lng: 6.1463 },
        { tier: "口碑精品", name: "Hôtel Les Armures", query: "Hotel Les Armures, Geneva, Switzerland", area: "日内瓦老城山巅", priceCny: 3600, priceHint: "约¥3,000–4,500", note: "十七世纪古宅改造的五星精品酒店，毗邻圣皮埃尔大教堂，古典静谧", lat: 46.2014, lng: 6.1476 },
        { tier: "传奇奢华", name: "Beau-Rivage Genève", query: "Beau-Rivage Geneve, Geneva, Switzerland", area: "勃朗峰湖滨大道", priceCny: 6200, priceHint: "约¥5,500+", note: "1865 年家族经营湖畔传奇，茜茜公主曾下榻，直面大喷泉与勃朗峰雪影", lat: 46.2089, lng: 6.1497 }
      ]
    },
    food: {
      budgetText: "超市/简餐 ¥120–210 · 瑞士奶酪火锅正餐 ¥320–560",
      dishes: [
        { name: "瑞士半半奶酪火锅 (Fondue Moitié-Moitié)", price: "28–36 CHF/人", note: "格吕耶尔与瓦什兰奶酪加白葡萄酒融化，插长叉蘸法棍块拉丝食用" },
        { name: "莱芒湖黄油煎鲈鱼片 (Filets de Perche)", price: "36–48 CHF", note: "日内瓦湖区招牌河鲜，小巧嫩滑的鲈鱼柳配柠檬黄油汁与薯条" },
        { name: "手工瑞士黑松露巧克力", price: "12–25 CHF", note: "日内瓦本土老字号手工可可匠艺，丝滑浓郁" }
      ],
      spots: [
        { name: "Buvette des Bains des Pâquis", query: "Bains des Paquis, Geneva, Switzerland", type: "湖心堤坝国民奶酪火锅", price: "人均25–38 CHF", priceCny: 250, note: "全城最具氛围且最亲民的露天湖景食堂，看着大喷泉吃奶酪火锅绝赞", lat: 46.2107, lng: 6.1544 },
        { name: "Café du Soleil", query: "Cafe du Soleil, Geneva, Switzerland", type: "400 年奶酪火锅传奇老店", price: "人均35–50 CHF", priceCny: 340, note: "日内瓦公认最正宗的 Fondue 圣地，配脆皮火腿与红酒梨极佳", lat: 46.2189, lng: 6.1292 },
        { name: "Halle de Rive", query: "Halle de Rive, Geneva, Switzerland", type: "本地室内食材市集", price: "人均15–28 CHF", priceCny: 175, note: "汇集瑞士奶酪、阿尔卑斯熏肉、烘焙与法式熟食，午间买简餐很省钱", lat: 46.2016, lng: 6.1544 },
        { name: "Auer Chocolatier", query: "Auer Chocolatier, Geneva, Switzerland", type: "1939 年传奇手工巧克力铺", price: "人均15–30 CHF", priceCny: 180, note: "招牌杏仁公主巧克力 (Amandes Princesses) 历经五代，伴手礼首选", lat: 46.2022, lng: 6.1526 }
      ],
      tip: "所有合法入住日内瓦酒店或青旅的旅客均可免费获赠「Geneva Transport Card」，覆盖全市电车、公交、湖上黄色小渡轮 (Mouettes) 与机场火车。"
    }
  },

  oxford: {
    stay: {
      districts: [
        { name: "历史学院核心区 (City Centre)", tag: "首推 · 梦幻尖塔步行圈", why: "博德利图书馆、拉德克利夫穹顶与基督教堂学院近在咫尺，纯步行游览零通勤。" },
        { name: "杰里科区 (Jericho)", tag: "运河书香街区", why: "独立影院、手冲咖啡馆与运河小酒馆密布，从市中心步行 12 分钟即达且安静雅致。" }
      ],
      avoid: "牛津老城停车费极贵且实行严格限行，自驾旅客建议用外围 Park & Ride 换乘公交，勿把车开进高街 (High Street)。",
      priceTiers: { budget: "¥450–820/晚", mid: "¥1,250–2,200/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "YHA Oxford", query: "YHA Oxford, Oxford, United Kingdom", area: "牛津火车站旁", priceCny: 360, priceHint: "约¥260–520", note: "紧靠火车站出口的英格兰老牌连锁青旅，干净便捷，步行 10 分钟入核心", lat: 51.7536, lng: -1.2695 },
        { tier: "舒适/连锁", name: "Courtyard by Marriott Oxford City Centre", query: "Courtyard by Marriott Oxford City Centre, Oxford, United Kingdom", area: "牛津城堡西侧", priceCny: 1380, priceHint: "约¥1,100–1,750", note: "万豪旗下现代四星，位置极佳，屋顶露台可远眺牛津学院尖塔群", lat: 51.7513, lng: -1.2646 },
        { tier: "口碑精品", name: "Malmaison Oxford", query: "Malmaison Oxford, Oxford, United Kingdom", area: "牛津中世纪古堡内", priceCny: 1950, priceHint: "约¥1,600–2,550", note: "由维多利亚时代真实监狱牢房改建的传奇暗黑风精品酒店，体验独一无二", lat: 51.7517, lng: -1.2627 },
        { tier: "传奇奢华", name: "The Randolph Hotel Oxford", query: "The Randolph Hotel Oxford, Oxford, United Kingdom", area: "阿什莫林博物馆正对面", priceCny: 3350, priceHint: "约¥2,800+", note: "1866 年新哥特式传奇地标，《摩斯探长》拍摄地，下午茶与酒吧久负盛名", lat: 51.7556, lng: -1.2606 }
      ]
    },
    food: {
      budgetText: "市场简餐/酒馆 ¥95–160 · 英式学院风正餐 ¥240–420",
      dishes: [
        { name: "牛津香肠配土豆泥 (Oxford Sausages)", price: "£14–19", note: "柠檬皮与鼠尾草调味的传统猪肉小牛肉香肠，浇浓洋葱肉汁" },
        { name: "传统英式肉派与黑啤炖牛肉 (Steak & Ale Pie)", price: "£16–22", note: "酥皮金黄、内馅浓醇，在百年木梁低矮酒馆配一品脱生啤最正宗" },
        { name: "英式手工饼干与司康下午茶", price: "£10–35", note: "现烤温热黄油司康配德文郡凝脂奶油与草莓果酱" }
      ],
      spots: [
        { name: "The Covered Market", query: "The Covered Market, Oxford, United Kingdom", type: "1774 年历史室内市集", price: "人均£10–18", priceCny: 125, note: "Ben's Cookies 创始总店与 Pieminister 传统肉派均藏于此", lat: 51.7529, lng: -1.2564 },
        { name: "The Turf Tavern", query: "The Turf Tavern, Oxford, United Kingdom", type: "十四世纪隐巷传奇酒馆", price: "人均£18–28", priceCny: 210, note: "藏在叹息桥旁中世纪城墙小巷中，克林顿与霍金学生时代常客", lat: 51.7549, lng: -1.2528 },
        { name: "The Eagle and Child", query: "The Eagle and Child, Oxford, United Kingdom", type: "托尔金与刘易斯文学酒馆", price: "人均£18–28", priceCny: 210, note: "《魔戒》与《纳尼亚》作者「迹象文学社」聚会圣地，充满文学史记忆", lat: 51.7573, lng: -1.2602 },
        { name: "The Grand Café", query: "The Grand Cafe, Oxford, United Kingdom", type: "英格兰最古老咖啡馆旧址", price: "人均£15–32", priceCny: 215, note: "1650 年英格兰第一家咖啡馆所在地，华丽镀金大厅享古典下午茶", lat: 51.7523, lng: -1.2504 }
      ],
      tip: "牛津部分百年酒馆仅在吧台点餐付款再报桌号；著名老酒馆 The Eagle and Child 偶尔翻修，出行前建议核对当日营业状态。"
    }
  },

  tallinn: {
    stay: {
      districts: [
        { name: "中世纪老城 (Vanalinn)", tag: "首推 · 童话红瓦石巷", why: "欧洲保存最完整的中世纪汉萨古城，市政厅广场、座堂山与城墙全靠步行。" },
        { name: "罗特曼区 (Rotermann Quarter)", tag: "工业美学新地标", why: "十九世纪红砖工厂与现代玻璃建筑融合，紧贴老城门外，精品餐厅与买手店林立。" },
        { name: "卡拉马亚与特利斯基维 (Kalamaja / Telliskivi)", tag: "木屋文创区", why: "彩色北欧老木屋与铁道创意园区，房价亲民且遍布独立咖啡与精酿吧。" }
      ],
      avoid: "老城内鹅卵石坡道极颠簸，拖大行李箱住座堂山 (Toompea) 山顶酒店会非常吃力，选下城靠维鲁门或罗特曼区更轻松。",
      priceTiers: { budget: "¥260–520/晚", mid: "¥780–1,400/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Monk's Bunk Hostel & Bar", query: "The Monk's Bunk Hostel, Tallinn, Estonia", area: "老城南缘", priceCny: 230, priceHint: "约¥160–320", note: "塔林人气最高的口碑青旅，位置紧邻市政厅广场与酒吧街", lat: 59.4357, lng: 24.7484 },
        { tier: "舒适/连锁", name: "Nordic Hotel Forum", query: "Nordic Hotel Forum, Tallinn, Estonia", area: "维鲁门对面", priceCny: 980, priceHint: "约¥780–1,300", note: "过马路即进老城，顶楼设有俯瞰老城尖塔的泳池与正宗爱沙尼亚桑拿", lat: 59.4375, lng: 24.7565 },
        { tier: "口碑精品", name: "Hotel Telegraaf, Autograph Collection", query: "Hotel Telegraaf, Tallinn, Estonia", area: "老城威尼斯街", priceCny: 1950, priceHint: "约¥1,600–2,500", note: "1878 年爱沙尼亚电报总局改造，距市政厅仅几步，俄式风味餐厅 Tchaikovsky 极负盛名", lat: 59.4376, lng: 24.7483 },
        { tier: "传奇奢华", name: "Schlössle Hotel", query: "Schlossle Hotel, Tallinn, Estonia", area: "老城圣灵教堂旁", priceCny: 2550, priceHint: "约¥2,150+", note: "十三世纪商人石宅改建的立鼎世五星，木梁壁炉与庭院烛光极具中世纪贵族感", lat: 59.4384, lng: 24.7469 }
      ]
    },
    food: {
      budgetText: "市场简餐/肉桂杏仁 ¥65–115 · 中世纪或新北欧正餐 ¥180–340",
      dishes: [
        { name: "黑麦面包配波罗的海腌鲱鱼 (Kiluvõileib)", price: "€5–9", note: "爱沙尼亚国民风味：微甜深色黑麦面包抹黄油、银鱼柳与水煮蛋" },
        { name: "中世纪香料炖野味或驼鹿汤 (Elk Soup)", price: "€7–26", note: "肉桂、杜松子慢炖野猪肉、熊肉或鹿肉，配蜂蜜啤酒体验汉萨时代" },
        { name: "酸甜黑麦奶油甜点 (Kama Mousse)", price: "€6–9", note: "烘烤混合谷物粉调入酸奶与森林浆果，清爽带坚果香气" }
      ],
      spots: [
        { name: "Olde Hansa", query: "Olde Hansa, Tallinn, Estonia", type: "中世纪烛光沉浸式名馆", price: "人均€28–45", priceCny: 280, note: "全店仅燃蜂蜡烛、侍者穿古装，招牌肉桂蜂蜜啤酒与慢炖野猪腿极具戏剧感", lat: 59.4366, lng: 24.7461 },
        { name: "III Draakon", query: "III Draakon, Tallinn, Estonia", type: "市政厅拱廊平价古风酒馆", price: "人均€7–12", priceCny: 72, note: "用陶碗不配勺子直接端着喝热腾腾驼鹿汤与现烤野味派，免费自助捞酸黄瓜", lat: 59.437, lng: 24.7453 },
        { name: "Rataskaevu 16", query: "Rataskaevu 16, Tallinn, Estonia", type: "全城常年第一口碑餐馆", price: "人均€28–42", priceCny: 270, note: "爱沙尼亚现代家庭料理典范，烤南瓜黑麦面包与炖鹿肉几乎零差评，须预约", lat: 59.4373, lng: 24.7426 },
        { name: "Balti Jaama Turg", query: "Balti Jaama Turg, Tallinn, Estonia", type: "三层摩登火车站大市集", price: "人均€10–18", priceCny: 108, note: "从爱沙尼亚传统鱼汤、手工格鲁吉亚奶酪饼到复古古董摊一站逛完", lat: 59.4408, lng: 24.7351 }
      ],
      tip: "塔林往返赫尔辛基的豪华渡轮仅需 2 小时，港口距老城步行 15 分钟；老城外特利斯基维创意园的 F-Hoone 也是极佳的平价新潮餐厅。"
    }
  },

  warsaw: {
    stay: {
      districts: [
        { name: "市中心与新世界大街 (Śródmieście / Nowy Świat)", tag: "首推 · 皇家之路核心", why: "连接老城、肖邦博物馆与文化科学宫的中轴线，交通与高分餐厅最密集。" },
        { name: "华沙老城 (Stare Miasto)", tag: "战后奇迹重建彩墙", why: "从废墟逐砖复原的世遗广场，清晨人少时宛如油画。" },
        { name: "波维希莱河滨区 (Powiśle)", tag: "文艺电厂与维斯瓦河岸", why: "肖邦博物馆与发电厂文创商场所在，咖啡馆和年轻生活气息浓厚。" }
      ],
      avoid: "维斯瓦河东岸旧普拉加区 (Praga-Północ) 深巷夜间灯光较暗，初访游客选河西市中心或老城周边更省心。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥680–1,280/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Oki Doki Old Town Hostel", query: "Oki Doki Old Town Hostel, Warsaw, Poland", area: "老城门外", priceCny: 195, priceHint: "约¥140–280", note: "华沙老牌艺术家主题青旅，紧邻老城入口，每间客房风格各异", lat: 52.2499, lng: 21.0079 },
        { tier: "舒适/连锁", name: "NYX Hotel Warsaw by Leonardo Hotels", query: "NYX Hotel Warsaw, Warsaw, Poland", area: "中央火车站西侧", priceCny: 880, priceHint: "约¥700–1,150", note: "位于现代摩天大楼高层，房间俯瞰文化科学宫天际线，距火车站步行 3 分钟", lat: 52.2292, lng: 20.9978 },
        { tier: "口碑精品", name: "H15 Boutique Hotel", query: "H15 Boutique Hotel, Warsaw, Poland", area: "市中心波兹南街", priceCny: 1550, priceHint: "约¥1,250–2,050", note: "1892 年战前历史外交建筑改造，设计前卫大气，获评米其林推荐餐厅驻店", lat: 52.2248, lng: 21.0123 },
        { tier: "传奇奢华", name: "Hotel Bristol, a Luxury Collection Hotel, Warsaw", query: "Hotel Bristol Warsaw, Warsaw, Poland", area: "皇家之路总统府旁", priceCny: 2450, priceHint: "约¥2,050+", note: "1901 年由钢琴家帕德雷夫斯基创立，历经二战屹立不倒的华沙国宝级传奇酒店", lat: 52.2423, lng: 21.0156 }
      ]
    },
    food: {
      budgetText: "牛奶吧简餐 ¥35–65 · 波兰传统正餐 ¥130–240",
      dishes: [
        { name: "波兰手工饺子 (Pierogi)", price: "28–42 PLN", note: "经典馅料为土豆芝士煎洋葱 (Ruskie)、野蘑菇酸菜与炖鸭肉，可水煮或煎脆" },
        { name: "发酵黑麦酸汤配白肠 (Żurek)", price: "22–34 PLN", note: "盛在挖空圆面包碗里的酸香浓汤，含烟熏白香肠、水煮蛋与马郁兰香料" },
        { name: "波兰脆皮炸猪排与猎人炖菜 (Schabowy & Bigos)", price: "45–68 PLN", note: "厚实香脆猪排配酸菜土豆泥，波兰人周日家宴标配" }
      ],
      spots: [
        { name: "Bar Prasowy", query: "Bar Prasowy, Warsaw, Poland", type: "传奇国营风牛奶吧食堂", price: "人均20–35 PLN", priceCny: 48, note: "1954 年创办的国民平价食堂，极低价格吃现做饺子、番茄汤与炸猪排", lat: 52.2192, lng: 21.0191 },
        { name: "Zapiecek", query: "Zapiecek Stare Miasto, Warsaw, Poland", type: "老城人气手工饺子名店", price: "人均45–70 PLN", priceCny: 105, note: "全城最受欢迎的波兰饺子专门店，拼盘可一次尝遍十余种咸甜口味", lat: 52.2484, lng: 21.0124 },
        { name: "Hala Koszyki", query: "Hala Koszyki, Warsaw, Poland", type: "百年新艺术铁艺美食大厅", price: "人均55–95 PLN", priceCny: 135, note: "1908 年老菜市场活化改建，汇聚精酿、波兰新派小食与亚洲餐吧", lat: 52.2224, lng: 21.0114 },
        { name: "U Fukiera", query: "U Fukiera, Warsaw, Poland", type: "老城广场历史贵族餐馆", price: "人均130–210 PLN", priceCny: 300, note: "老城集市广场最负盛名的传统波兰菜殿堂，古董油画与烤鸭、酸汤极讲究", lat: 52.2496, lng: 21.0119 }
      ],
      tip: "来波兰一定要体验至少一次「牛奶吧 (Bar Mleczny)」——社会主义时期留下的亲民食堂，好吃便宜极接地气；记得在 Blikle 买一只玫瑰果酱甜甜圈 (Pączek)。"
    }
  },

  fukuoka: {
    stay: {
      districts: [
        { name: "博多站周边 (Hakata)", tag: "首推 · 新干线与机场 5 分钟", why: "地铁 2 站（5 分钟）直达福冈机场，坐 JR 去由布院、长崎、熊本无缝衔接。" },
        { name: "天神与大名区 (Tenjin / Daimyo)", tag: "购物美食潮牌核心", why: "百货地下街、潮牌买手店与独立咖啡馆密集，步行可达中洲屋台。" },
        { name: "中洲川端 (Nakasu-Kawabata)", tag: "河畔屋台夜生活", why: "夹在博多与天神正中间，下楼就是那珂川夜景与屋台拉面摊。" }
      ],
      avoid: "中洲核心红灯区巷内深夜偏吵且有揽客酒吧，带家人或女生独行建议住中洲川端站北侧、博多站筑紫口或天神西侧。",
      priceTiers: { budget: "¥280–550/晚", mid: "¥750–1,450/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Millennials Fukuoka", query: "The Millennials Fukuoka, Fukuoka, Japan", area: "中洲川端核心", priceCny: 320, priceHint: "约¥240–450", note: "高科技智能电动床舱设计青旅，傍晚供应免费生啤，社交与洁净度满分", lat: 33.5936, lng: 130.4055 },
        { tier: "舒适/连锁", name: "Mitsui Garden Hotel Fukuoka Gion", query: "Mitsui Garden Hotel Fukuoka Gion, Fukuoka, Japan", area: "博多站步行 7 分钟", priceCny: 980, priceHint: "约¥780–1,350", note: "带顶楼露天大浴场与丰盛九州特色自助早餐的高口碑日系酒店", lat: 33.5917, lng: 130.4139 },
        { tier: "口碑精品", name: "The Lively Fukuoka Hakata", query: "The Lively Fukuoka Hakata, Fukuoka, Japan", area: "中洲川端地铁口", priceCny: 1080, priceHint: "约¥850–1,450", note: "霓虹赛博美学的摩登设计精品馆，挑高酒吧大堂极受年轻旅人欢迎", lat: 33.5936, lng: 130.4056 },
        { tier: "传奇奢华", name: "The Ritz-Carlton, Fukuoka", query: "The Ritz-Carlton Fukuoka, Fukuoka, Japan", area: "天神大名花园城顶层", priceCny: 4600, priceHint: "约¥4,000+", note: "雄踞大名新地标高层，融入博多织布艺美学，俯瞰博多湾与福冈全景", lat: 33.5892, lng: 130.3958 }
      ]
    },
    food: {
      budgetText: "豚骨拉面/屋台 ¥55–100 · 牛肠锅与九州海鲜 ¥160–320",
      dishes: [
        { name: "博多浓厚豚骨拉面 (Hakata Tonkotsu Ramen)", price: "¥850–1,200 JPY", note: "猪骨大火熬出乳白浓汤配极细直面，可自选面条硬度并加点替玉续面" },
        { name: "博多牛肠锅 (Motsunabe)", price: "¥1,800–2,600 JPY/人", note: "肥嫩牛小肠与大量韭菜、包菜、蒜片同煮味噌或酱油汤底，鲜香不腻" },
        { name: "辛子明太子与烤鸡皮串 (Mentaiko & Torikawa)", price: "¥1,200–2,200 JPY", note: "福冈招牌辣腌鳕鱼子与经六天反复烤制外脆内糯的螺旋鸡皮串" }
      ],
      spots: [
        { name: "Shin-Shin Hakata Ramen", query: "Hakata Ramen Shin-Shin Tenjin, Fukuoka, Japan", type: "天神排队王豚骨拉面", price: "人均¥1,000–1,500 JPY", priceCny: 62, note: "汤头浓醇却无重猪腥味，极细面挂汤一流，煎饺同样惊艳", lat: 33.5924, lng: 130.3976 },
        { name: "Motsunabe Rakutenchi", query: "Motsunabe Rakutenchi Tenjin, Fukuoka, Japan", type: "1977 年元祖牛肠锅老铺", price: "人均¥2,500–3,800 JPY", priceCny: 155, note: "韭菜堆成小山的经典酱油蒜香牛肠锅，收尾必加粗拉面吸饱汤汁", lat: 33.591, lng: 130.3988 },
        { name: "Nakasu Yatai Street", query: "Nakasu Yatai Street, Fukuoka, Japan", type: "那珂川畔屋台路边摊群", price: "人均¥1,800–3,000 JPY", priceCny: 120, note: "日落出摊的福冈城市名片，十余个暖帘摊位吃拉面、关东煮与明太子玉子烧", lat: 33.5905, lng: 130.4058 },
        { name: "Ganso Hakata Mentaiju", query: "Ganso Hakata Mentaiju, Fukuoka, Japan", type: "日本首家明太子重箱专门店", price: "人均¥1,900–3,000 JPY", priceCny: 125, note: "整条海带昆布卷腌制明太子铺满漆盒热米饭，西中洲高颜值排队长龙名店", lat: 33.5913, lng: 130.4034 }
      ],
      tip: "中洲屋台游客较多且偶有高价现象，点单前先确认菜单标价；想吃更地道便宜的屋台可以去天神昭和通沿线或长滨海鲜市场周边。"
    }
  },

  ulaanbaatar: {
    stay: {
      districts: [
        { name: "成吉思汗广场周边 (Sukhbaatar Square)", tag: "首推 · 城市绝对中心", why: "国家博物馆、政府宫、国营百货与高分餐厅全在步行 10 分钟内，避开全城大堵车。" },
        { name: "和平大道与国营百货区 (Peace Avenue)", tag: "生活便利 · 换汇补给", why: "买羊绒、办电话卡、订草原包车与吃韩餐/蒙餐最顺手。" }
      ],
      avoid: "乌兰巴托早晚高峰极其拥堵（1 公里可堵半小时），千万别住偏远郊区或机场附近，市中心步行圈省下大量时间。",
      priceTiers: { budget: "¥140–300/晚", mid: "¥580–1,150/晚", luxury: "¥1,900+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Danista Nomads Tour Hostel", query: "Danista Nomads Tour Hostel, Ulaanbaatar, Mongolia", area: "甘丹寺与国营百货间", priceCny: 135, priceHint: "约¥95–190", note: "背包客口碑极稳，可一站拼团前往特勒吉国家公园与戈壁沙漠", lat: 47.9219, lng: 106.9016 },
        { tier: "舒适/连锁", name: "Novotel Ulaanbaatar", query: "Novotel Ulaanbaatar, Ulaanbaatar, Mongolia", area: "广场北侧核心", priceCny: 880, priceHint: "约¥720–1,150", note: "雅高现代四星，步行 5 分钟到苏赫巴托尔广场，设施新净带暖气泳池", lat: 47.9219, lng: 106.9213 },
        { tier: "口碑精品", name: "The Blue Sky Hotel and Tower", query: "The Blue Sky Hotel and Tower, Ulaanbaatar, Mongolia", area: "广场正南侧", priceCny: 1180, priceHint: "约¥980–1,500", note: "标志性风帆形蓝色玻璃摩天大楼，高楼层直瞰成吉思汗广场与远山", lat: 47.9163, lng: 106.9177 },
        { tier: "传奇奢华", name: "Shangri-La Ulaanbaatar", query: "Shangri-La Ulaanbaatar, Ulaanbaatar, Mongolia", area: "市中心奥林匹克街", priceCny: 2150, priceHint: "约¥1,850+", note: "全蒙古硬件与服务断层第一的香格里拉旗舰，内设高水准中餐与自助餐", lat: 47.9136, lng: 106.9242 }
      ]
    },
    food: {
      budgetText: "蒙式包子/简餐 ¥30–60 · 草原烤羊与精品蒙餐 ¥95–190",
      dishes: [
        { name: "石头焖烤羊肉 (Khorkhog)", price: "45,000–75,000 MNT", note: "蒙古草原国宴：灼热鹅卵石与带骨羊肉、土豆、胡萝卜密封铁桶焖熟，肉香扑鼻" },
        { name: "手抓羊肉大蒸包与油炸肉馅饼 (Buuz & Khuushuur)", price: "12,000–22,000 MNT", note: "纯鲜羊肉洋葱馅，油炸 Khuushuur 外皮滚烫酥脆，那达慕大会必吃" },
        { name: "咸奶茶与炒羊肉条面 (Suutei Tsai & Tsuivan)", price: "15,000–28,000 MNT", note: "热咸砖茶配蒸炒手工宽面条与手撕羊肉，最扎实的游牧主食" }
      ],
      spots: [
        { name: "Modern Nomads", query: "Modern Nomads, Ulaanbaatar, Mongolia", type: "蒙古国民传统菜名店", price: "人均¥85–140", priceCny: 110, note: "初到蒙古必去，一次性体面吃全石头烤羊、蒸包、炒面与马奶酒", lat: 47.9215, lng: 106.9169 },
        { name: "BD's Mongolian Barbeque", query: "BD's Mongolian Barbeque, Ulaanbaatar, Mongolia", type: "人气铁板自选烤肉", price: "人均¥80–130", priceCny: 105, note: "自选牛羊蔬菜酱料交由厨师在巨型圆铁板上爆炒，分量豪迈", lat: 47.9175, lng: 106.9158 },
        { name: "Hazara Restaurant", query: "Hazara Restaurant, Ulaanbaatar, Mongolia", type: "外籍旅人最爱风味名馆", price: "人均¥90–145", priceCny: 115, note: "若吃腻纯肉蒙餐，这家乌兰巴托口碑顶尖的北印炭炉烤肉与咖喱极佳", lat: 47.9154, lng: 106.9355 },
        { name: "Veranda Restaurant", query: "Veranda Restaurant, Ulaanbaatar, Mongolia", type: "博格达山景露台餐吧", price: "人均¥140–220", priceCny: 175, note: "紧邻乔金拉玛寺，现代融合风格，牛排与地中海料理水准在蒙领先", lat: 47.915, lng: 106.9195 }
      ],
      tip: "蒙古餐饮偏重牛羊肉且蔬菜较少，出发去特勒吉或戈壁草原前可在国营百货 (State Department Store) 一楼大超市补足水果、饮用水与零食。"
    }
  },

  muscat: {
    stay: {
      districts: [
        { name: "沙提库鲁姆海滨区 (Shatti Al Qurum)", tag: "首推 · 歌剧院与海滩核心", why: "皇家歌剧院、大使馆、海滨步道与高分咖啡馆云集，安全摩登且打车去各景点均衡。" },
        { name: "马特拉海滨老城 (Muttrah Corniche)", tag: "百年港口与集市风情", why: "面对传统木帆船码头与马特拉大巴扎，清晨和黄昏最具阿拉伯古港气息。" },
        { name: "阿尔穆吉新区 (Al Mouj)", tag: "游艇码头与近机场", why: "现代化滨海社区，步行友好、餐厅密集，距机场仅 10 分钟。" }
      ],
      avoid: "马斯喀特沿海岸线狭长绵延 40 多公里且几乎无轨道交通，酷暑季节（5–9 月）不适合步行赶路，建议租车自驾或用 Otaxi 叫车。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥950–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Mutrah Hotel", query: "Mutrah Hotel, Muscat, Oman", area: "马特拉老城", priceCny: 360, priceHint: "约¥280–480", note: "1970 年开业的阿曼最早历史旅馆之一，整洁亲民，近马特拉集市", lat: 23.6111, lng: 58.5628 },
        { tier: "舒适/连锁", name: "InterContinental Muscat", query: "InterContinental Muscat, Muscat, Oman", area: "沙提库鲁姆海滩", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "直通细沙滩与棕榈花园的经典老牌五星，邻近皇家歌剧院，性价比极佳", lat: 23.6152, lng: 58.4648 },
        { tier: "口碑精品", name: "The Chedi Muscat", query: "The Chedi Muscat, Muscat, Oman", area: "阿尔古布拉海滨", priceCny: 3900, priceHint: "约¥3,300–5,200", note: "建筑大师 Jean-Michel Gathy 杰作，坐拥中东最长 103 米极简镜像海景泳池", lat: 23.6001, lng: 58.4126 },
        { tier: "传奇奢华", name: "Al Bustan Palace, a Ritz-Carlton Hotel", query: "Al Bustan Palace Ritz-Carlton, Muscat, Oman", area: "群山环抱私家海湾", priceCny: 4600, priceHint: "约¥3,900+", note: "昔日苏丹接待元首的 38 米八角穹顶宫殿，背靠哈贾尔山脉面朝阿曼湾", lat: 23.5681, lng: 58.6134 }
      ]
    },
    food: {
      budgetText: "沙威玛/茶馆 ¥35–70 · 阿曼正餐 ¥120–240",
      dishes: [
        { name: "地窖蕉叶慢烤羊肉 (Shuwa)", price: "6–10 OMR", note: "阿曼最高规格国菜：香料腌制羊肉包蕉叶埋入沙坑余烬慢焖 24 小时，酥烂脱骨" },
        { name: "阿曼香料鲨鱼肉饭或鸡肉抓饭 (Majboos)", price: "4–7 OMR", note: "番红花、黑柠檬干 (Loomi) 与肉桂焖出的阿拉伯海湾风味香米饭" },
        { name: "阿曼热甜糕配豆蔻咖啡 (Halwa & Kahwa)", price: "2–4 OMR", note: "番红花玫瑰水熬制的琥珀色软糕，配苦香豆蔻阿拉伯咖啡绝妙" }
      ],
      spots: [
        { name: "Bait Al Luban", query: "Bait Al Luban, Muscat, Oman", type: "马特拉海滨阿曼宫廷菜", price: "人均8–14 OMR", priceCny: 195, note: "俯瞰马特拉港口的历史宅邸，乳香冰水迎宾，Shuwa 烤羊与红米甜布丁顶尖", lat: 23.6213, lng: 58.5637 },
        { name: "Rozna Restaurant", query: "Rozna Restaurant, Muscat, Oman", type: "古堡建筑地标阿曼餐厅", price: "人均7–12 OMR", priceCny: 170, note: "仿阿曼传统泥砖城堡建成，宽敞震撼且本地家庭云集，烤骆驼肉与抓饭口碑极佳", lat: 23.5754, lng: 58.3746 },
        { name: "Kargeen Cafe", query: "Kargeen Cafe, Muscat, Oman", type: "灯笼棕榈庭院餐吧", price: "人均6–11 OMR", priceCny: 150, note: "满园树影灯笼的经典阿曼露台，烤肉拼盘、鲜榨薄荷柠檬汁与水烟氛围极佳", lat: 23.6042, lng: 58.4581 },
        { name: "Mutrah Souq", query: "Mutrah Souq, Muscat, Oman", type: "百年乳香与香料集市", price: "人均2–5 OMR", priceCny: 60, note: "在迷宫般木顶老市集淘乳香、尝刚出炉的 Karak 豆蔻奶茶与椰枣甜糕", lat: 23.6203, lng: 58.5641 }
      ],
      tip: "阿曼仅允许持牌高星级酒店内餐厅售酒，街头本地餐馆一律无酒精；1 阿曼里亚尔 (OMR) 约合 ¥18.5，看菜单价格别误当低价数字。"
    }
  },

  philadelphia: {
    stay: {
      districts: [
        { name: "里滕豪斯广场与市中心 (Rittenhouse Square / Center City)", tag: "首推 · 安全优雅核心", why: "费城最精致宜步行的林荫广场区，顶级餐厅与市政厅近在咫尺。" },
        { name: "老城区 (Old City)", tag: "美国独立诞生地", why: "独立厅、自由钟与鹅卵石小巷围绕，白天极具历史代入感，晚上清净。" }
      ],
      avoid: "切勿前往北费城肯辛顿区 (Kensington)，夜间尽量避开非核心地铁站偏僻出入口；核心区 Center City 与老城白天夜晚均相对规范。",
      priceTiers: { budget: "¥480–850/晚", mid: "¥1,300–2,300/晚", luxury: "¥4,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Apple Hostels of Philadelphia", query: "Apple Hostels of Philadelphia, Philadelphia, USA", area: "老城核心", priceCny: 340, priceHint: "约¥260–460", note: "步行 5 分钟到自由钟与独立厅，全美评分最高的口碑老城青旅之一", lat: 39.9493, lng: -75.1462 },
        { tier: "舒适/连锁", name: "Canopy by Hilton Philadelphia Center City", query: "Canopy by Hilton Philadelphia Center City, Philadelphia, USA", area: "中城阅读市场旁", priceCny: 1450, priceHint: "约¥1,180–1,880", note: "步行 3 分钟达雷丁总站市场与市政厅，工业砖墙复古设计极有质感", lat: 39.9511, lng: -75.1597 },
        { tier: "口碑精品", name: "The Rittenhouse Hotel", query: "The Rittenhouse Hotel, Philadelphia, USA", area: "里滕豪斯广场西侧", priceCny: 3100, priceHint: "约¥2,600–3,900", note: "直面城市绿洲广场的老派优雅五星，英式下午茶与 Lacroix 餐厅久负盛名", lat: 39.9496, lng: -75.1737 },
        { tier: "传奇奢华", name: "Four Seasons Hotel Philadelphia at Comcast Center", query: "Four Seasons Hotel Philadelphia at Comcast Center, Philadelphia, USA", area: "市中心摩天塔顶", priceCny: 5400, priceHint: "约¥4,600+", note: "占据 60 层云端天际线，拥有无边际高空泳池与米其林星厨主理云端餐厅", lat: 39.9547, lng: -75.1707 }
      ]
    },
    food: {
      budgetText: "市场简餐/牛肉包 ¥95–155 · 正餐 ¥240–460",
      dishes: [
        { name: "费城芝士牛肉三明治 (Philly Cheesesteak)", price: "$13–17", note: "铁板快炒薄切肋眼牛肉配炒洋葱与浓融普罗卧干酪或芝士酱夹 Amoroso 软法棍" },
        { name: "意式慢烤猪肉西兰花三明治 (Roast Pork Sandwich)", price: "$12–16", note: "许多本地老饕认为比牛肉包更惊艳的隐藏王者：蒜香烤猪肩配微苦油菜薹与尖锐芝士" },
        { name: "宾州阿米什软椒盐卷饼与苹果派", price: "$4–9", note: "手工现拧热乎软面包结，配黄芥末蘸食" }
      ],
      spots: [
        { name: "Reading Terminal Market", query: "Reading Terminal Market, Philadelphia, USA", type: "1893 年百年铁路美食大厅", price: "人均$15–25", priceCny: 145, note: "全美最棒室内市场之一：DiNic's 烤猪肉包、Beiler's 阿米什甜甜圈与 Hershel's 熏牛肉必吃", lat: 39.9532, lng: -75.1589 },
        { name: "Angelo's Pizzeria", query: "Angelo's Pizzeria South Philly, Philadelphia, USA", type: "南费城封神现烤芝士牛肉包", price: "人均$15–22", priceCny: 135, note: "自烤芝麻硬壳面包夹现切热炒肋眼与库珀芝士，公认当今费城天花板（仅现金）", lat: 39.9403, lng: -75.1581 },
        { name: "Pat's King of Steaks", query: "Pat's King of Steaks, Philadelphia, USA", type: "1930 年芝士牛肉包发源老摊", price: "人均$14–18", priceCny: 115, note: "24 小时亮灯的南费城街角传奇，与斜对面 Geno's 隔街百年争锋", lat: 39.9332, lng: -75.1592 },
        { name: "Zahav", query: "Zahav, Philadelphia, USA", type: "全美最佳以色列炭烤名馆", price: "人均$85–115", priceCny: 720, note: "詹姆斯·比尔德大奖得主，石榴慢烤羊肩与热皮塔饼配鹰嘴豆泥封神（极难订座）", lat: 39.9462, lng: -75.1453 }
      ],
      tip: "在老牌摊位点 Philly Cheesesteak 有行话：「Wit」表示要炒洋葱，「Wit-out」不要洋葱，芝士可选 Whiz（液态芝士酱）、Provolone 或 American。"
    }
  },

  banff: {
    stay: {
      districts: [
        { name: "班夫镇大道核心 (Banff Avenue)", tag: "首推 · 雪山主街步行圈", why: "推门直望喀斯喀特雪峰，餐馆、徒步装备店与去露易丝湖/梦莲湖接驳巴士全在脚下。" },
        { name: "坎莫尔小镇 (Canmore)", tag: "高性价比落基山门户", why: "距班夫镇仅 20 分钟车程，房价通常低 30–40%，三姐妹峰景色同样壮丽且不需每晚住园内。" },
        { name: "露易丝湖区 (Lake Louise)", tag: "湖光山色沉浸", why: "紧贴翡翠冰川湖，清晨免抢车位独享镜面日出，但住宿选择少且贵。" }
      ],
      avoid: "班夫旺季（6–9 月与圣诞滑雪季）房价极高，若未提前 3–6 个月预订容易无房；梦莲湖已禁止私家车驶入，务必提前抢官方 Parks Canada 接驳巴士票。",
      priceTiers: { budget: "¥580–1,150/晚", mid: "¥1,800–3,200/晚", luxury: "¥5,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI Banff Alpine Centre", query: "HI Banff Alpine Centre, Banff, Canada", area: "隧道山坡林区", priceCny: 420, priceHint: "约¥300–620", note: "加拿大落基山传奇高山木屋青旅，免费附赠班夫镇 Roam 公交卡", lat: 51.1835, lng: -115.5538 },
        { tier: "舒适/连锁", name: "Moose Hotel & Suites", query: "Moose Hotel and Suites, Banff, Canada", area: "班夫大道北段", priceCny: 2150, priceHint: "约¥1,650–2,900", note: "原木高山现代风四星，顶楼露天雪山温泉泡池正对落基山群峰", lat: 51.1818, lng: -115.5681 },
        { tier: "口碑精品", name: "Mount Royal Hotel", query: "Mount Royal Hotel, Banff, Canada", area: "班夫大道绝对中心", priceCny: 1950, priceHint: "约¥1,500–2,650", note: "1908 年百年历史酒店翻新，楼下即核心商圈，屋顶露台雪景极佳", lat: 51.1766, lng: -115.5707 },
        { tier: "传奇奢华", name: "Fairmont Banff Springs", query: "Fairmont Banff Springs, Banff, Canada", area: "弓河瀑布松林山巅", priceCny: 5900, priceHint: "约¥5,000+", note: "1888 年落成的苏格兰古堡式「落基山城堡」，全球最具辨识度的传奇山岳酒店", lat: 51.1643, lng: -115.5619 }
      ]
    },
    food: {
      budgetText: "轻食/肉汁薯条 ¥100–170 · 阿尔伯塔牛排与野味正餐 ¥280–520",
      dishes: [
        { name: "阿尔伯塔 AAA 炭烤牛排与北美野牛肉 (Alberta Beef & Bison)", price: "$38–62 CAD", note: "加拿大顶级草原谷饲牛肉，野牛肉低脂鲜甜，碳烤五分熟最嫩" },
        { name: "经典肉汁奶酪薯条 (Poutine)", price: "$14–19 CAD", note: "徒步归来高热量救星：金脆薯条淋滚烫牛肉浓汁与咯吱响的凝乳奶酪" },
        { name: "海狸尾油炸甜饼 (BeaverTails)", price: "$8–12 CAD", note: "加拿大国民街头甜点，拉成海狸尾状的面饼现炸抹肉桂糖或枫糖奶油" }
      ],
      spots: [
        { name: "The Grizzly House", query: "The Grizzly House, Banff, Canada", type: "1967 年复古石板与火锅名店", price: "人均$55–85 CAD", priceCny: 365, note: "桌边保留 60 年代老式内线电话，主打瑞士奶酪火锅与野牛/麋鹿石板烤肉", lat: 51.1774, lng: -115.5712 },
        { name: "Park Distillery Restaurant + Bar", query: "Park Distillery, Banff, Canada", type: "国家公园冰川水手工酒厂餐厅", price: "人均$32–52 CAD", priceCny: 225, note: "用落基山冰川融水酿造杜松子酒与伏特加，配柴火炭烤鸡与牛排极火", lat: 51.1778, lng: -115.5705 },
        { name: "The Bison Restaurant", query: "The Bison Restaurant, Banff, Canada", type: "雪山视野农场直供名馆", price: "人均$48–75 CAD", priceCny: 325, note: "二楼木质露台远眺落基山峰，慢炖野牛短肋骨与时令菜水准稳居全镇前列", lat: 51.1779, lng: -115.5718 },
        { name: "COWS Banff", query: "COWS Banff, Banff, Canada", type: "加拿大第一手工冰淇淋", price: "人均$7–11 CAD", priceCny: 48, note: "源自爱德华王子岛的高乳脂冰淇淋，现烤华夫筒香气弥漫半条街", lat: 51.1763, lng: -115.5708 }
      ],
      tip: "阿尔伯塔省仅收 5% 联邦消费税 GST（无省税），是全加拿大餐饮购物税负最低的省份；徒步前可在 IGA 超市备齐干粮与防熊喷雾。"
    }
  },

  cairns: {
    stay: {
      districts: [
        { name: "滨海大道与礁湖泳池区 (Cairns Esplanade)", tag: "首推 · 出海码头零距离", why: "步行 5–10 分钟即达大堡礁 Reef Fleet Terminal 出海码头、免费人工礁湖泳池与夜市。" },
        { name: "棕榈湾 (Palm Cove)", tag: "热带椰林度假沙滩", why: "凯恩斯以北 25 分钟车程的静谧海滩小镇，精品度假村与沙滩餐厅排开，适合躺平。" }
      ],
      avoid: "凯恩斯市中心海滩实为潮汐泥滩且有鳄鱼与箱形水母风险，切勿下海野泳；游泳请去市区免费 Esplanade Lagoon 泳池或乘船出海至外堡礁。",
      priceTiers: { budget: "¥340–620/晚", mid: "¥980–1,750/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Gilligan's Hotel & Resort Cairns", query: "Gilligan's Hotel and Resort, Cairns, Australia", area: "市中心拉斯蒂市场旁", priceCny: 290, priceHint: "约¥210–420", note: "澳洲最著名的热带泳池派对青旅兼平价酒店，位置极其便利", lat: -16.9234, lng: 145.7745 },
        { tier: "舒适/连锁", name: "Hilton Cairns", query: "Hilton Cairns, Cairns, Australia", area: "出海码头正旁水岸", priceCny: 1280, priceHint: "约¥1,020–1,680", note: "距大堡礁登船码头步行 2 分钟，海景阳台可看清晨游艇启航", lat: -16.9245, lng: 145.7812 },
        { tier: "口碑精品", name: "Crystalbrook Riley", query: "Crystalbrook Riley, Cairns, Australia", area: "滨海大道北段", priceCny: 1650, priceHint: "约¥1,350–2,150", note: "拥有 1,000 平米人造白沙礁湖泳池与城中最高 Rocco 地中海屋顶酒吧", lat: -16.9145, lng: 145.7717 },
        { tier: "传奇奢华", name: "Shangri-La The Marina, Cairns", query: "Shangri-La The Marina Cairns, Cairns, Australia", area: "马林游艇码头核心", priceCny: 2150, priceHint: "约¥1,800+", note: "雄踞出海游艇港正上方，出海浮潜下楼即登船，三面环海视野通透", lat: -16.9209, lng: 145.7814 }
      ]
    },
    food: {
      budgetText: "市场热带果昔/简餐 ¥70–130 · 海鲜码头正餐 ¥220–400",
      dishes: [
        { name: "昆士兰现捕肺鱼/盲曹鱼 (Barramundi)", price: "$32–44 AUD", note: "热带澳洲标志性海鱼，鱼皮煎脆、肉质雪白弹嫩，配热带芒果莎莎" },
        { name: "冰镇珊瑚海海鲜大拼盘 (Seafood Platter)", price: "$95–150 AUD/2人", note: "泥蟹、莫顿湾小龙虾 (Moreton Bay Bug)、大老虎虾与生蚝满盘" },
        { name: "热带动植物野味拼盘 (袋鼠肉/鳄鱼肉)", price: "$36–48 AUD", note: "北昆士兰特色体验，鳄鱼肉口感似鸡肉与鱼肉之间，嫩滑清爽" }
      ],
      spots: [
        { name: "Prawn Star Cairns", query: "Prawn Star Cairns, Cairns, Australia", type: "渔船甲板直供海鲜吧", price: "人均$40–65 AUD", priceCny: 245, note: "停泊在码头的退役捕虾拖网船上现剥冰镇鲜虾、泥蟹与生蚝，氛围无敌", lat: -16.9222, lng: 145.7817 },
        { name: "Rusty's Markets", query: "Rusty's Markets, Cairns, Australia", type: "周五至周日热带鲜果早市", price: "人均$10–18 AUD", priceCny: 65, note: "180 多个摊位集齐罕见热带水果、越式法棍与本地咖啡，物美价廉", lat: -16.924, lng: 145.7736 },
        { name: "Ochre Restaurant", query: "Ochre Restaurant, Cairns, Australia", type: "澳洲原住民食材海滨名馆", price: "人均$55–85 AUD", priceCny: 330, note: "擅长以手指青柠、瓦特籽等澳洲原生香料烹制海鲜与袋鼠肉，海港景极佳", lat: -16.9231, lng: 145.7805 },
        { name: "Dundee's Restaurant on the Waterfront", query: "Dundee's on the Waterfront, Cairns, Australia", type: "码头传奇海鲜与野味餐厅", price: "人均$48–75 AUD", priceCny: 290, note: "就在出海码头旁，澳大利亚特色烤肉与海鲜意面分量扎实", lat: -16.9212, lng: 145.7812 }
      ],
      tip: "澳大利亚部分餐厅在周日及公众假期会加收 10–15% 假日附加费 (Surcharge)，属合法惯例；不需要强制给高额小费。"
    }
  },

  qingdao: {
    stay: {
      districts: [
        { name: "五四广场与奥帆中心 (市南现代海岸)", tag: "首推 · 海景与地铁枢纽", why: "浮山湾灯光秀、海滨木栈道与大型商圈集中，地铁 2/3 号线去老城和崂山均方便。" },
        { name: "八大关与栈桥老城区 (市南历史风貌区)", tag: "红瓦绿树德式风情", why: "漫步欧洲万国别墅群、大学路红墙与信号山，清晨听海鸥看日出极浪漫。" }
      ],
      avoid: "7–8 月啤酒节和暑期旺季海景房暴涨，且老城单行道多极易堵车，尽量选靠近地铁 2 号线或 3 号线站点的酒店。",
      priceTiers: { budget: "¥180–380/晚", mid: "¥550–1,100/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "青岛凯越国际青年旅舍", query: "Qingdao Kaiyue International Youth Hostel, Qingdao, China", area: "市南老城济宁路", priceCny: 160, priceHint: "约¥110–240", note: "由百年基督教老教堂改造的传奇青旅，步行可达天主教堂与栈桥", lat: 36.0686, lng: 120.3204 },
        { tier: "舒适/连锁", name: "青岛威斯汀酒店", query: "The Westin Qingdao, Qingdao, China", area: "五四广场香港中路", priceCny: 880, priceHint: "约¥720–1,180", note: "市中心地标高塔，高层尽揽浮山湾山海城景，地铁口直达", lat: 36.0663, lng: 120.3827 },
        { tier: "口碑精品", name: "青岛涵碧楼酒店", query: "The Lalu Qingdao, Qingdao, China", area: "黄岛凤凰山半岛", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "建筑大师 Kerry Hill 操刀的极简禅意海崖杰作，私享三面环海与深海温泉", lat: 35.9324, lng: 120.2337 },
        { tier: "传奇奢华", name: "青岛海尔洲际酒店", query: "InterContinental Qingdao, Qingdao, China", area: "奥帆中心海滨", priceCny: 1650, priceHint: "约¥1,350–2,300", note: "坐拥奥帆基地与情人坝一线无遮挡海景，傍晚看帆船归港极震撼", lat: 36.0596, lng: 120.3919 }
      ]
    },
    food: {
      budgetText: "市场海鲜加工/大排档 ¥60–110 · 鲁菜海鲜正餐 ¥140–260",
      dishes: [
        { name: "辣炒蛤蜊配塑料袋散打原浆啤酒", price: "¥35–58", note: "青岛夜宵灵魂：肥嫩红岛小蛤蜊猛火炝炒，配冰爽当日鲜打青啤一厂原浆" },
        { name: "海肠捞饭与油焖大虾", price: "¥88–138", note: "脆弹胶东海肠与韭菜肉末勾浓汁浇热米饭，鲜掉眉毛" },
        { name: "鲅鱼水饺与戳子肉", price: "¥42–68", note: "胶东大个头鲅鱼肉馅配韭菜，嫩滑多汁，配大蒜一口爆鲜" }
      ],
      spots: [
        { name: "营口路农贸市场与啤酒街加工店", query: "Yingkou Road Market, Qingdao, China", type: "本地人海鲜自选加工江湖", price: "人均¥85–140", priceCny: 110, note: "先在市场自挑活虾蟹蛤蜊，交由周边啤酒屋清蒸辣炒，配塑料袋打鲜啤最地道", lat: 36.0825, lng: 120.3435 },
        { name: "船歌鱼水饺", query: "Chuange Fish Dumplings Minjiang Road, Qingdao, China", type: "胶东海鲜水饺名片", price: "人均¥85–130", priceCny: 105, note: "墨鱼黑水饺、黄花鱼金水饺与鲅鱼水饺个头扎实，闽江路店品质稳定", lat: 36.0668, lng: 120.3915 },
        { name: "开海红岛海鲜虾水饺", query: "Kaihai Seafood Restaurant, Qingdao, China", type: "本地口碑海鲜正餐馆", price: "人均¥130–200", priceCny: 165, note: "明码标价不宰客的老牌海鲜名店，大虾水饺与葱烧海参极受本地人认可", lat: 36.0686, lng: 120.3883 },
        { name: "春和楼", query: "Chunhelou Restaurant Zhongshan Road, Qingdao, China", type: "1891 年青岛最古老鲁菜馆", price: "人均¥100–160", priceCny: 130, note: "中山路百年老字号，香酥鸡、蒸饺与九转大肠传承地道老胶东鲁菜", lat: 36.0679, lng: 120.3145 }
      ],
      tip: "吃青岛生啤请认准青啤「一厂」原浆或纯生，避开劈柴院或台东景区门口主动拉客的海鲜大排档，去明码标价的本地口碑馆或营口路市场最踏实。"
    }
  },

  nagasaki: {
    stay: {
      districts: [
        { name: "长崎站与出岛海滨区 (Nagasaki Station / Dejima)", tag: "首推 · 新干线与海港夜景", why: "西九州新干线直达，出岛码头、军舰岛乘船点与稻佐山巴士全在周边，平地好推箱。" },
        { name: "新地中华街与思案桥 (Shinchi / Shianbashi)", tag: "路面电车与美食中心", why: "紧邻日本三大中华街、荷兰坡与哥拉巴园，夜晚吃强棒面与居酒屋最方便。" }
      ],
      avoid: "长崎是著名「坂道之城」，山坡上民宿虽看海美但拖行李爬长石阶极累，订房务必确认位于路面电车沿线平地。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥780–1,480/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Casa Noda Nagasaki", query: "Hostel Casa Noda, Nagasaki, Japan", area: "出岛与长崎站间", priceCny: 240, priceHint: "约¥180–340", note: "步行 3 分钟达出岛与电车站，极干净温馨且老板热情的满分小青旅", lat: 32.7453, lng: 129.8726 },
        { tier: "舒适/连锁", name: "Hilton Nagasaki", query: "Hilton Nagasaki, Nagasaki, Japan", area: "JR 长崎站西口直连", priceCny: 1180, priceHint: "约¥920–1,580", note: "紧贴新干线车站的现代五星，配有大浴场、桑拿与宽敞客房", lat: 32.7528, lng: 129.8685 },
        { tier: "口碑精品", name: "Hotel Indigo Nagasaki Glover Street", query: "Hotel Indigo Nagasaki Glover Street, Nagasaki, Japan", area: "南山手哥拉巴园旁", priceCny: 1750, priceHint: "约¥1,400–2,350", note: "由 1898 年明治红砖修道院改造，彩绘玻璃教堂餐厅美轮美奂", lat: 32.7351, lng: 129.8707 },
        { tier: "传奇奢华", name: "Nagasaki Marriott Hotel", query: "Nagasaki Marriott Hotel, Nagasaki, Japan", area: "长崎站新地标顶层", priceCny: 2250, priceHint: "约¥1,850+", note: "2024 年新开旗舰，落地阳台直望稻佐山与长崎港「世界新三大夜景」", lat: 32.7524, lng: 129.8706 }
      ]
    },
    food: {
      budgetText: "强棒面/角煮包 ¥50–90 · 卓袱料理与海鲜 ¥160–320",
      dishes: [
        { name: "长崎强棒面与皿乌冬 (Champon & Sara Udon)", price: "¥1,100–1,500 JPY", note: "猪骨鸡骨白汤烩海鲜蔬菜与弹牙碱水面，清末福建移民创造的长崎灵魂面食" },
        { name: "土耳其饭 (Toruko Rice)", price: "¥1,300–1,800 JPY", note: "大人版儿童餐：一盘集齐炸猪排、咖喱酱、抓饭与拿坡里番茄意面，长崎独有" },
        { name: "长崎蜂蜜蛋糕与角煮刈包 (Castella & Kakuni Manju)", price: "¥550–1,800 JPY", note: "16 世纪葡萄牙传来的双目糖底松软蛋糕与软糯东坡肉刈包" }
      ],
      spots: [
        { name: "Shikairo", query: "Shikairo, Nagasaki, Japan", type: "1899 年强棒面发源名楼", price: "人均¥1,500–2,500 JPY", priceCny: 95, note: "紧邻大浦天主堂，顶楼观海餐厅吃正宗元祖强棒面与皿乌冬", lat: 32.7366, lng: 129.8712 },
        { name: "Tsuruchan", query: "Tsuruchan, Nagasaki, Japan", type: "1925 年九州最古老洋食喫茶", price: "人均¥1,500–2,400 JPY", priceCny: 92, note: "土耳其饭与长崎风味奶昔 (Milk Shake) 鼻祖，昭和复古氛围极浓", lat: 32.7426, lng: 129.8794 },
        { name: "Fukusaya Main Store", query: "Fukusaya Main Store, Nagasaki, Japan", type: "1624 年四百年蜂蜜蛋糕总店", price: "人均¥1,200–2,500 JPY", priceCny: 85, note: "坚持手工打蛋搅拌、底部带酥脆粗砂糖粒的国宝级长崎 Castella 老铺", lat: 32.7405, lng: 129.8798 },
        { name: "Yossou", query: "Yossou, Nagasaki, Japan", type: "1866 年元祖茶碗蒸百年料亭", price: "人均¥1,600–2,800 JPY", priceCny: 105, note: "大碗滑嫩海鲜茶碗蒸配三色蒸寿司，百年木造老屋满满历史沉淀", lat: 32.7438, lng: 129.8781 }
      ],
      tip: "长崎市内交通买一张路面电车一日券 (¥600 JPY) 就能无限次畅行几乎所有核心景点与食肆；买福砂屋蛋糕注意保质期通常仅 7–10 天。"
    }
  },

  malacca: {
    stay: {
      districts: [
        { name: "鸡场街与荷兰红屋老城 (Jonker Street / Old Town)", tag: "首推 · 南洋世遗漫步", why: "步行 5 分钟覆盖鸡场街夜市、荷兰红屋、马六甲河壁画与娘惹博物馆。" },
        { name: "马六甲河畔北段 (Melaka Riverfront)", tag: "静谧水岸精品馆", why: "避开周末鸡场街的喧嚣人潮，沿河步栈道走 8 分钟即入老城核心。" }
      ],
      avoid: "周五至周日晚鸡场街封路变身超热闹夜市，住正街临街老屋楼下极吵，喜静者选荷兰街 (Heeren Street) 或河对岸精品馆。",
      priceTiers: { budget: "¥130–280/晚", mid: "¥420–880/晚", luxury: "¥1,350+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Rucksack Caratel - Jonker Wing", query: "The Rucksack Caratel, Malacca, Malaysia", area: "荷兰红屋南侧", priceCny: 260, priceHint: "约¥190–380", note: "带热带泳池与设计感客房的超高性价比潮流旅馆，近红屋与古炮台", lat: 2.1924, lng: 102.2498 },
        { tier: "舒适/连锁", name: "DoubleTree by Hilton Melaka", query: "DoubleTree by Hilton Melaka, Malacca, Malaysia", area: "马六甲海峡新区", priceCny: 620, priceHint: "约¥480–820", note: "直望马六甲海峡日落与无边泳池，硬件新净，打 Grab 进老城 8 分钟", lat: 2.1825, lng: 102.2649 },
        { tier: "口碑精品", name: "Liu Men Melaka", query: "Liu Men Melaka, Malacca, Malaysia", area: "鸡场街西缘", priceCny: 880, priceHint: "约¥700–1,180", note: "优雅南洋装饰艺术与娘惹元素完美结合的精品大宅，静谧高颜值", lat: 2.1981, lng: 102.2449 },
        { tier: "传奇奢华", name: "The Majestic Malacca", query: "The Majestic Malacca, Malacca, Malaysia", area: "马六甲河畔", priceCny: 1380, priceHint: "约¥1,150+", note: "1929 年华商豪宅修复的百年娘惹奢华地标，拥有全球唯一的峇峇娘惹水疗", lat: 2.2016, lng: 102.2528 }
      ]
    },
    food: {
      budgetText: "鸡饭粒/煎蕊小吃 ¥25–55 · 娘惹正餐 ¥85–160",
      dishes: [
        { name: "海南鸡饭粒 (Chicken Rice Balls)", price: "12–18 MYR", note: "鸡汤香油米饭手捏成乒乓球大小，配滑嫩白斩鸡与蒜蓉辣椒酱" },
        { name: "马六甲椰糖煎蕊 (Gula Melaka Cendol)", price: "6–10 MYR", note: "刨冰淋上浓醇手工棕榈椰糖与鲜榨椰浆，配斑斓粉条与红豆，解暑神器" },
        { name: "娘惹亚参鱼与黑果焖鸡 (Asam Pedas & Ayam Buah Keluak)", price: "28–48 MYR", note: "峇峇娘惹私房精髓：酸辣罗望子香料汤鱼与独特坚果酱焖鸡" }
      ],
      spots: [
        { name: "Nancy's Kitchen", query: "Nancy's Kitchen, Malacca, Malaysia", type: "口碑第一娘惹私房菜", price: "人均35–55 MYR", priceCny: 72, note: "小金杯 (Pie Tee)、娘惹晶露、黑果鸡与亚参鱼样样地道，建议错峰排队", lat: 2.1966, lng: 102.2442 },
        { name: "Chung Wah Chicken Rice Ball", query: "Kedai Kopi Chung Wah, Malacca, Malaysia", type: "桥头老字号鸡饭粒", price: "人均15–25 MYR", priceCny: 32, note: "就在鸡场街桥头入口，几十年的嫩滑白切鸡配手工米饭粒，常在下午售罄", lat: 2.1948, lng: 102.2484 },
        { name: "Capitol Satay Celup", query: "Capitol Satay Celup, Malacca, Malaysia", type: "马六甲传奇沙爹朱律", price: "人均30–50 MYR", priceCny: 65, note: "滚沸浓香花生香料沙爹酱锅里自选串串涮煮，马六甲夜宵头号排队王", lat: 2.1972, lng: 102.2525 },
        { name: "Jonker 88", query: "Jonker 88, Malacca, Malaysia", type: "古董店里吃顶级椰糖煎蕊", price: "人均12–22 MYR", priceCny: 28, note: "鸡场街正中，浓稠椰浆榴莲煎蕊与娘惹叻沙双绝，满墙南洋老物件", lat: 2.1962, lng: 102.2468 }
      ],
      tip: "鸡场街夜市仅在周五、周六、周日 18:00–24:00 开放；老城内许多老字号周一或周二公休，出行前留意营业日。"
    }
  },

  kotakinabalu: {
    stay: {
      districts: [
        { name: "加雅街与海滨中心 (Gaya Street / Waterfront)", tag: "首推 · 美食跳岛最便利", why: "步行可达加雅街茶室、哲斯顿出海码头与海鲜排档，城市游与出海无缝衔接。" },
        { name: "丹绒亚路海滩区 (Tanjung Aru)", tag: "世界三大日落度假区", why: "紧邻机场与丹绒亚路日落海滩，适合纯度假躺平看火烧云晚霞。" }
      ],
      avoid: "若计划从亚庇飞斗湖再去仙本那，注意亚庇市区打 Grab 去机场仅 15 分钟，最后回程住市区更方便买伴手礼与吃海鲜。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥520–1,150/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Faloe Hostel", query: "Faloe Hostel, Kota Kinabalu, Malaysia", area: "市中心甘榜阿逸", priceCny: 155, priceHint: "约¥110–220", note: "极简原木工业风精品青旅，干净度远超常规青旅，近夜市与海鲜街", lat: 5.9788, lng: 116.0748 },
        { tier: "舒适/连锁", name: "Hyatt Centric Kota Kinabalu", query: "Hyatt Centric Kota Kinabalu, Kota Kinabalu, Malaysia", area: "加雅街海滨核心", priceCny: 1050, priceHint: "约¥850–1,400", note: "建筑大师隈研吾设计，顶楼无边泳池直面东姑阿都拉曼海岛与落日", lat: 5.9857, lng: 116.0764 },
        { tier: "口碑精品", name: "Le Méridien Kota Kinabalu", query: "Le Meridien Kota Kinabalu, Kota Kinabalu, Malaysia", area: "海滨大道中央市场对面", priceCny: 880, priceHint: "约¥720–1,180", note: "下楼即海滨日落酒吧与海鲜夜市，海景房宽敞舒适且性价比极高", lat: 5.9794, lng: 116.0715 },
        { tier: "传奇奢华", name: "Shangri-La Tanjung Aru, Kota Kinabalu", query: "Shangri-La Tanjung Aru, Kota Kinabalu, Malaysia", area: "丹绒亚路半岛尖端", priceCny: 2450, priceHint: "约¥2,050+", note: "私享世界级绝美日落吧 Sunset Bar，自带游艇码头与大型热带水上乐园", lat: 5.9571, lng: 116.0405 }
      ]
    },
    food: {
      budgetText: "加雅街茶室 ¥25–50 · 现捞海鲜大餐 ¥110–220",
      dishes: [
        { name: "奶油老虎虾与咸蛋黄炒蟹", price: "65–120 MYR", note: "沙巴海域巨型活老虎虾裹金黄蛋丝奶香浓郁，配橘子冰解腻无敌" },
        { name: "生肉面与叻沙 (Sang Nyuk Mee & Laksa)", price: "12–18 MYR", note: "嫩滑猪杂瘦肉汤配猪油拌干捞面，沙巴华人最引以为傲的国民早餐" },
        { name: "佑记药材肉骨茶与烤鸡翅", price: "18–32 MYR", note: "深色福建药材风味分碗现熬，猪腰、排骨、油条配米饭" }
      ],
      spots: [
        { name: "Welcome Seafood Restaurant", query: "Welcome Seafood Restaurant, Kota Kinabalu, Malaysia", type: "大茄来传奇海鲜大排档", price: "人均55–95 MYR", priceCny: 120, note: "亚庇人气第一平价现捞海鲜城，湿奶油老虎虾、东风螺与椰子布丁必点", lat: 5.9756, lng: 116.0718 },
        { name: "Yee Fung Laksa", query: "Kedai Kopi Yee Fung, Kota Kinabalu, Malaysia", type: "加雅街排队王叻沙老茶室", price: "人均15–25 MYR", priceCny: 32, note: "椰浆浓香微辣的沙巴叻沙与砂煲鸡饭堪称一绝，配冰镇三色奶茶", lat: 5.9822, lng: 116.0769 },
        { name: "Yu Kee Bak Kut Teh", query: "Yu Kee Bak Kut Teh Gaya Street, Kota Kinabalu, Malaysia", type: "佑记百年风味晚市肉骨茶", price: "人均22–38 MYR", priceCny: 48, note: "仅傍晚营业的加雅街名店，每样食材独立小碗盛装，汤浓不腻", lat: 5.9838, lng: 116.0777 },
        { name: "Fook Yuen Cafe & Bakery", query: "Fook Yuen Gaya Street, Kota Kinabalu, Malaysia", type: "国民烤吐司与拉茶老店", price: "人均12–22 MYR", priceCny: 28, note: "招牌牛油咖椰烤白面包松软香甜，从早餐开到深夜的沙巴生活缩影", lat: 5.9841, lng: 116.0778 }
      ],
      tip: "丹绒亚路海滩看日落切记提前 1 小时占座（或直接订香格里拉日落吧）；周日上午加雅街有热闹的露天周日市集，顺路吃怡丰叻沙最惬意。"
    }
  },

  amritsar: {
    stay: {
      districts: [
        { name: "黄金圣殿遗产步行街 (Heritage Street / Golden Temple)", tag: "首推 · 日夜朝圣步行", why: "清晨 4 点看圣典巡游与夜晚观金色倒影仅需步行 5 分钟，整修后的遗产大道干净漂亮。" },
        { name: "兰吉特大道与劳伦斯路 (Ranjit Avenue / Lawrence Road)", tag: "现代安全高质感", why: "新城区绿化好、国际连锁与旁遮普口碑餐馆林立，安静舒适，打车去金庙 15 分钟。" }
      ],
      avoid: "老城核心以外窄巷晚间灯光较暗且突突车极拥堵，若住金庙附近务必挑紧靠 Heritage Street 步行主轴的高分酒店。",
      priceTiers: { budget: "¥100–240/晚", mid: "¥420–950/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Gostops Amritsar", query: "goSTOPS Amritsar, Amritsar, India", area: "黄金圣殿东侧", priceCny: 105, priceHint: "约¥75–150", note: "步行 6 分钟到黄金圣殿，彩色设计感公共区、干净卫生且可拼车去印巴降旗礼", lat: 31.6223, lng: 74.8814 },
        { tier: "舒适/连锁", name: "Hyatt Regency Amritsar", query: "Hyatt Regency Amritsar, Amritsar, India", area: "GT Road 商圈", priceCny: 720, priceHint: "约¥580–950", note: "设施宽敞大气，带大泳池与高水准自助早餐，免费班车往返黄金圣殿", lat: 31.6279, lng: 74.9182 },
        { tier: "口碑精品", name: "The Earth Amritsar, Trademark Collection by Wyndham", query: "The Earth Amritsar, Amritsar, India", area: "维多利亚历史花园宅邸", priceCny: 950, priceHint: "约¥760–1,250", note: "由 130 年历史维多利亚殖民时期医院改建的绿荫遗产精品酒店，古雅宁静", lat: 31.6443, lng: 74.8685 },
        { tier: "传奇奢华", name: "Taj Swarna, Amritsar", query: "Taj Swarna Amritsar, Amritsar, India", area: "郊外高端绿洲区", priceCny: 1580, priceHint: "约¥1,300+", note: "泰姬集团在旁遮普的旗舰地标，融合锡克建筑美学与极致水疗餐饮服务", lat: 31.6531, lng: 74.8442 }
      ]
    },
    food: {
      budgetText: "老城脆饼/大食堂 ¥15–35 · 旁遮普烤肉正餐 ¥65–130",
      dishes: [
        { name: "阿姆利则酥油烤馅饼 (Amritsari Kulcha)", price: "₹90–160", note: "塞满香料土豆与奶酪的面团贴泥炉烤至千层酥脆，抹一大块白黄油配鹰嘴豆咖喱" },
        { name: "旁遮普黄油鸡与炭炉炸鱼 (Butter Chicken & Amritsari Fish)", price: "₹320–550", note: "阿姆利则是印度烤肉与浓郁番茄奶油咖喱的美食麦加，鲜嫩多汁" },
        { name: "浓奶皮陶杯甜拉西 (Peda Lassi)", price: "₹60–100", note: "用传统木搅棒手打的冰凉酸奶，顶层盖满厚实奶皮与甜奶糕" }
      ],
      spots: [
        { name: "Guru Ka Langar at Golden Temple", query: "Golden Temple Langar Hall, Amritsar, India", type: "全球最大免费公益大食堂", price: "免费（欢迎随喜捐赠）", priceCny: 0, note: "24 小时运转日供十万人素食热餐，不分宗教阶层席地共餐，震撼人心的精神体验", lat: 31.6194, lng: 74.8781 },
        { name: "Kesar Da Dhaba", query: "Kesar Da Dhaba, Amritsar, India", type: "1916 年百年巷弄素食传奇", price: "人均₹300–500", priceCny: 34, note: "藏在老城窄巷里的百年名店，慢炖一夜的黑扁豆咖喱 (Dal Makhani) 浇满酥油封神", lat: 31.6213, lng: 74.8732 },
        { name: "Bharawan Da Dhaba", query: "Bharawan Da Dhaba, Amritsar, India", type: "市政厅旁国民旁遮普老铺", price: "人均₹350–550", priceCny: 38, note: "距黄金圣殿步行 5 分钟，干净宽敞，酥油 Kulcha 烤饼与菜花咖喱全城闻名", lat: 31.6246, lng: 74.8794 },
        { name: "Makhan Fish and Chicken Corner", query: "Makhan Fish and Chicken Corner, Amritsar, India", type: "1962 年传奇香炸河鱼名店", price: "人均₹450–750", priceCny: 52, note: "劳伦斯路非素食食客朝圣地，阿姆利则炸无刺河鱼与炭炉鸡肉串香气绝伦", lat: 31.6448, lng: 74.8768 }
      ],
      tip: "进入黄金圣殿必须脱鞋、洗脚并用头巾遮盖头发（入口免费提供橘色头巾与免费存鞋），殿内严禁携带烟草与酒精。"
    }
  },

  marseille: {
    stay: {
      districts: [
        { name: "老港南岸与歌剧院区 (Vieux-Port South / Opéra)", tag: "首推 · 地中海帆船核心", why: "乘船去伊夫岛与卡朗格峡湾最便利，餐馆酒吧密集且治安远优于北侧。" },
        { name: "勒帕尼耶老城 (Le Panier)", tag: "彩墙涂鸦百年山城", why: "马赛最古老的渔民丘陵街区，艺术涂鸦、手工肥皂店与小广场极具南法风情。" },
        { name: "昂杜姆与肯尼迪海滨 (Endoume / Corniche)", tag: "绝美海崖与渔港", why: "贴近瓦隆小渔港与地中海礁石海景，本地中产居住区，安静安全。" }
      ],
      avoid: "严避圣查尔斯火车站以北街区及诺阿耶区 (Noailles) 深夜偏巷，扒手与治安问题较突出；夜间活动尽量集中在老港南岸与滨海区。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥1,020–1,850/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The People Marseille", query: "The People Marseille, Marseille, France", area: "老城北缘若利埃特", priceCny: 340, priceHint: "约¥240–480", note: "现代化法式设计青旅与独立房，步行 10 分钟达老港与欧洲地中海博物馆", lat: 43.3046, lng: 5.3694 },
        { tier: "舒适/连锁", name: "Maisons du Monde Hôtel & Suites - Marseille Vieux Port", query: "Maisons du Monde Hotel Marseille Vieux Port, Marseille, France", area: "老港码头正中心", priceCny: 1250, priceHint: "约¥1,020–1,650", note: "法国家居美学品牌打造，推窗直望老港万千帆船与守护圣母圣殿", lat: 43.295, lng: 5.3741 },
        { tier: "口碑精品", name: "Les Bords de Mer", query: "Les Bords de Mer, Marseille, France", area: "加泰罗尼亚海滩礁石畔", priceCny: 2350, priceHint: "约¥1,900–3,100", note: "1930 年代白色海崖建筑，每间房均直面蔚蓝地中海，带屋顶泳池与洞穴水疗", lat: 43.2901, lng: 5.3547 },
        { tier: "传奇奢华", name: "InterContinental Marseille - Hotel Dieu", query: "InterContinental Marseille Hotel Dieu, Marseille, France", area: "老城高地俯瞰老港", priceCny: 3450, priceHint: "约¥2,900+", note: "由十八世纪皇家医院宏伟建筑改建，巨幅石柱露台正对山顶圣母院夜景", lat: 43.2988, lng: 5.3696 }
      ]
    },
    food: {
      budgetText: "海鲜集市/披萨 ¥80–140 · 马赛鱼汤正餐 ¥260–550",
      dishes: [
        { name: "正宗马赛鱼汤 (Bouillabaisse)", price: "€55–85/人", note: "五种以上地中海岩礁鱼加番红花、茴香熬出金红浓汤，配蒜味辣酱 (Rouille) 与烤面包" },
        { name: "普罗旺斯鹰嘴豆炸条 (Panisses)", price: "€6–10", note: "外脆内糯的鹰嘴豆粉条，配一杯冰镇茴香酒 (Pastis) 堪称老港标配" },
        { name: "橙花风味船形硬饼干 (Navettes de Marseille)", price: "€6–12", note: "小船造型的橙花香传统脆饼，马赛两百年烘焙手信" }
      ],
      spots: [
        { name: "Chez Fonfon", query: "Chez Fonfon, Marseille, France", type: "瓦隆小渔港传奇鱼汤老店", price: "人均€65–95", priceCny: 620, note: "1952 年开业于如画渔港桥下，获官方正宗马赛鱼汤宪章认证，务必提前订位", lat: 43.2856, lng: 5.3504 },
        { name: "Le Miramar", query: "Le Miramar, Marseille, France", type: "老港正宗鱼汤殿堂", price: "人均€75–110", priceCny: 720, note: "老港边最负盛名的 Bouillabaisse 名馆，推车现场切分海鱼仪式感十足", lat: 43.2952, lng: 5.374 },
        { name: "Chez Étienne", query: "Chez Etienne, Marseille, France", type: "1943 年老城木炉披萨传奇", price: "人均€22–36", priceCny: 225, note: "勒帕尼耶老城家族老馆，薄脆凤尾鱼披萨与蒜香煎鱿鱼全城追捧", lat: 43.2982, lng: 5.3688 },
        { name: "Four des Navettes", query: "Four des Navettes, Marseille, France", type: "1781 年马赛最古老面包坊", price: "人均€6–15", priceCny: 80, note: "圣维克多修道院旁，两百余年原址古炉现烤热腾腾橙花船形饼干", lat: 43.2903, lng: 5.3652 }
      ],
      tip: "真正按宪章烹制的马赛鱼汤成本高昂（€55+/人）且通常需两人起订；老港门口卖 €18–25 的多为罐头浓缩杂鱼汤，切勿贪便宜踩雷。"
    }
  }
};

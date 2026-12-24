// Tier A 城市住宿与美食精选库 · Batch R3 (45 城)
// 每城包含 4–5 家独立真实酒店与 4–5 家独立真实食肆/市集，含参考坐标与地理编码 query

export const STAY_FOOD_A_R3 = {
  ioannina: {
    stay: {
      districts: [
        { name: "约阿尼纳城堡老城 (Kastro)", tag: "首推 · 湖畔古堡", why: "奥斯曼与拜占庭遗迹交织的围墙老城，清晨漫步帕姆沃蒂斯湖岸与伊茨卡莱堡极有氛围。" },
        { name: "莫洛斯湖滨大道 (Molos)", tag: "湖景夜生活", why: "游船去湖心岛的码头所在，餐馆、酒吧与湖景精品酒店集中。" },
        { name: "市中心商业区 (City Center)", tag: "高性价比", why: "靠近长途车站与商业步行街，现代商务酒店与公寓选择丰富。" }
      ],
      avoid: "机场周边的城北公路带和远郊工业区缺乏湖城韵味，夜间步行不便。",
      priceTiers: { budget: "¥260–460/晚", mid: "¥580–1,150/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Kastro Guesthouse", query: "Kastro Guesthouse, Ioannina, Greece", area: "城堡老城内", priceCny: 360, priceHint: "约¥300–450", note: "藏身古堡石巷的温馨家族客栈，步行可达湖岸码头与清真寺博物馆", lat: 39.6712, lng: 20.8618 },
        { tier: "舒适/连锁", name: "Hotel Du Lac Congress Center & Spa", query: "Hotel Du Lac Congress Center & Spa, Ioannina, Greece", area: "帕姆沃蒂斯湖南岸", priceCny: 980, priceHint: "约¥820–1,250", note: "直面湖光山色的全服务五星酒店，配水疗中心与宽敞泳池，自驾停车便利", lat: 39.6624, lng: 20.8673 },
        { tier: "口碑精品", name: "Its Kale Boutique Hotel", query: "Its Kale Boutique Hotel, Ioannina, Greece", area: "城堡南麓", priceCny: 880, priceHint: "约¥720–1,100", note: "奥斯曼石砌老宅改造的设计精品，露台可远眺城墙与湖面晨雾", lat: 39.6701, lng: 20.8602 },
        { tier: "高端度假", name: "The Lake Hotel", query: "The Lake Hotel, Ioannina, Greece", area: "莫洛斯湖滨区", priceCny: 1680, priceHint: "约¥1,400–2,100", note: "现代极简美学湖畔五星酒店，套房宽敞且早餐供应伊庇鲁斯手工派", lat: 39.6728, lng: 20.8559 }
      ]
    },
    food: {
      budgetText: "手工派与烤肉卷 ¥35–70 · 湖畔酒馆正餐 ¥120–240",
      dishes: [
        { name: "伊庇鲁斯手工酥皮派 (Epirus Pita)", price: "€3.5–6", note: "当地招牌美食，薄如蝉翼的手擀千层酥皮夹羊奶酪、菠菜或慢炖羊肉" },
        { name: "炭烤湖鳗与青蛙腿 (Kastoriana & Frog Legs)", price: "€12–18", note: "帕姆沃蒂斯湖心岛独有的传统湖鲜，蒜香黄油煎制或炭火微烤" },
        { name: "约阿尼纳糖浆果仁酥 (Baklava Gianniotiko)", price: "€4–7", note: "传承奥斯曼宫廷工艺，核桃与杏仁馅配肉桂蜂蜜糖浆，甜香酥脆" }
      ],
      spots: [
        { name: "Balsamico", query: "Balsamico, Ioannina, Greece", type: "老城口碑创意希腊菜", price: "人均¥140–210", priceCny: 175, note: "城堡附近的人气小馆，将伊庇鲁斯山野食材与现代地中海烹法结合", lat: 39.6694, lng: 20.8576 },
        { name: "To Mantani", query: "To Mantani, Ioannina, Greece", type: "传统家庭小酒馆", price: "人均¥110–160", priceCny: 135, note: "本地人极爱的经典 Taverna，慢炖羊膝、野山菌与梅措沃烤奶酪必点", lat: 39.6672, lng: 20.8548 },
        { name: "Ta 40", query: "Ta 40, Ioannina, Greece", type: "湖心岛传统湖鲜馆", price: "人均¥120–180", priceCny: 150, note: "乘船登湖心岛后的老字号餐馆，招牌烤湖鳗与酥炸青蛙腿风味独特", lat: 39.6778, lng: 20.8752 },
        { name: "Noutsos Pastry Shop", query: "Noutsos Pastry Shop, Ioannina, Greece", type: "百年甜点老铺", price: "人均¥35–60", priceCny: 48, note: "专营约阿尼纳传统糖浆果仁酥与手工冰淇淋，伴手礼首选", lat: 39.6661, lng: 20.8531 }
      ],
      tip: "前往湖心岛 (Nisos Ioanninon) 游船每半小时一班，建议午后上岛逛完阿里帕夏故居后直接在岛上吃湖鲜晚餐；本地产的 Zitsa 气泡白葡萄酒清爽解腻。"
    }
  },

  naxos: {
    stay: {
      districts: [
        { name: "纳克索斯镇与圣乔治海滩 (Chora & Agios Georgios)", tag: "首推 · 步行全能", why: "紧邻阿波罗神庙大门与威尼斯城堡，步行 5 分钟即达浅滩细沙海滩，无车也能玩转全岛。" },
        { name: "阿吉奥斯普罗科皮奥斯 (Agios Prokopios)", tag: "绝美金沙海滩", why: "公认爱琴海最美细沙滩之一，海水清澈湛蓝，精品海景酒店林立。" },
        { name: "普拉卡海滩 (Plaka)", tag: "静谧度假长滩", why: "绵延数公里的细腻白沙与沙丘，氛围比圣乔治清静，适合放空度假。" }
      ],
      avoid: "旺季（7–8月）不建议住进内陆山村且不租车，岛上晚间公交班次稀少，往返海滩与港口颇为折腾。",
      priceTiers: { budget: "¥350–620/晚", mid: "¥850–1,750/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Soula Naxos", query: "Soula Naxos, Naxos, Greece", area: "圣乔治海滩", priceCny: 460, priceHint: "约¥380–600", note: "步行 1 分钟下海的高口碑基克拉泽斯白屋旅馆，性价比出众", lat: 37.0992, lng: 25.3748 },
        { tier: "舒适/连锁", name: "Naxos Resort Beach Hotel", query: "Naxos Resort Beach Hotel, Naxos, Greece", area: "圣乔治海滩南端", priceCny: 1180, priceHint: "约¥950–1,550", note: "传统岛屿风格度假酒店，大泳池紧邻沙滩，适合家庭出游", lat: 37.0975, lng: 25.3742 },
        { tier: "口碑精品", name: "Nissaki Beach Hotel", query: "Nissaki Beach Hotel, Naxos, Greece", area: "圣乔治海滩一线", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "坐拥绝佳海滨位置的精品名宿，海景餐厅与白色极简客房口碑极佳", lat: 37.0987, lng: 25.3739 },
        { tier: "高端度假", name: "18 Grapes Hotel", query: "18 Grapes Hotel, Naxos, Greece", area: "阿吉奥斯普罗科皮奥斯", priceCny: 2950, priceHint: "约¥2,400–3,800", note: "仅 18 间套房的奢华设计酒店，带私人泳池房型与全景屋顶日落吧", lat: 37.0751, lng: 25.3526 }
      ]
    },
    food: {
      budgetText: "烤肉卷与奶酪派 ¥45–80 · 渔港酒馆正餐 ¥160–300",
      dishes: [
        { name: "纳克索斯土豆与山羊炖菜 (Naxos Potatoes & Goat)", price: "€14–20", note: "全希腊最负盛名的本地沙地土豆，金黄香甜，配番茄红酒慢炖山羊肉一绝" },
        { name: "格拉维拉陈年硬奶酪 (Graviera Naxou)", price: "€7–11", note: "欧盟原产地保护奶酪，煎成 Saganaki 淋本地百里香蜂蜜咸甜浓郁" },
        { name: "香橼利口酒 (Kitron)", price: "€4–6", note: "纳克索斯独产的香橼叶蒸馏酒，绿色微甜、黄色烈香，餐后助消化佳品" }
      ],
      spots: [
        { name: "To Elliniko", query: "To Elliniko, Naxos, Greece", type: "花园口碑希腊酒馆", price: "人均¥160–240", priceCny: 200, note: "主镇人气最高的花园餐厅之一，传统木炭烤肉与红酒炖牛肉极地道", lat: 37.1016, lng: 25.3765 },
        { name: "Scirocco", query: "Scirocco, Naxos, Greece", type: "老城广场经典名店", price: "人均¥150–230", priceCny: 190, note: "1970 年代开业的老牌餐馆，招牌羊排、章鱼与海鲜意面水准稳定", lat: 37.1041, lng: 25.3752 },
        { name: "Doukato", query: "Doukato, Naxos, Greece", type: "威尼斯修道院庭院餐馆", price: "人均¥170–260", priceCny: 215, note: "藏于老城历史修道院中庭，环境雅致浪漫，创意改良基克拉泽斯菜", lat: 37.1054, lng: 25.3762 },
        { name: "Waffle House", query: "Waffle House, Naxos, Greece", type: "人气手工冰淇淋华夫", price: "人均¥45–75", priceCny: 60, note: "全岛最火的甜品屋，用本地鲜奶现制意式冰淇淋配现烤华夫饼", lat: 37.1032, lng: 25.3746 }
      ],
      tip: "纳克索斯是基克拉泽斯群岛的农业与奶酪大岛，食材自给自足、性价比远高于圣托里尼和米科诺斯；去内陆山村 Chalki 别忘了参观百年 Vallindras 香橼酒厂。"
    }
  },

  jodhpur: {
    stay: {
      districts: [
        { name: "钟楼与蓝色老城 (Clock Tower & Old City)", tag: "首推 · 蓝城沉浸", why: "抬头即见梅兰加尔堡巍峨山崖，蓝白老宅露台民宿林立，步行逛集市最地道。" },
        { name: "拉塔纳达区 (Ratanada)", tag: "宽敞安静 · 宫殿近旁", why: "靠近乌麦巴旺皇宫与机场，道路整洁安静，高端酒店与度假村集中。" },
        { name: "保塔与火车站周边 (Paota)", tag: "交通便利", why: "进出火车站与汽车站方便，中端连锁酒店与现代商旅住宿较多。" }
      ],
      avoid: "老城深处极窄小巷汽车无法进入，携带大件行李入住前务必确认酒店是否提供突突车接驳。",
      priceTiers: { budget: "¥90–220/晚", mid: "¥420–980/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Jodhpur", query: "Zostel Jodhpur, Jodhpur, India", area: "钟楼旁老城", priceCny: 100, priceHint: "约¥75–150", note: "天台咖啡厅直面梅兰加尔堡灯光夜景，社交氛围好、干净整洁", lat: 26.2948, lng: 73.0247 },
        { tier: "舒适/连锁", name: "Welcomhotel by ITC Hotels Jodhpur", query: "Welcomhotel by ITC Hotels Jodhpur, Jodhpur, India", area: "城东度假区", priceCny: 820, priceHint: "约¥680–1,050", note: "拉贾斯坦堡垒风格园林酒店，服务规范、餐饮卫生有保障", lat: 26.2452, lng: 73.0764 },
        { tier: "口碑精品", name: "RAAS Jodhpur", query: "RAAS Jodhpur, Jodhpur, India", area: "梅兰加尔堡脚下", priceCny: 2250, priceHint: "约¥1,900–2,800", note: "18 世纪红砂岩哈维里宅邸与当代极简建筑的完美融合，仰望古堡视角全城无双", lat: 26.2974, lng: 73.0218 },
        { tier: "传奇奢华", name: "Umaid Bhawan Palace", query: "Umaid Bhawan Palace, Jodhpur, India", area: "奇塔尔山丘", priceCny: 7200, priceHint: "约¥6,200+", note: "世界最大私人皇宫之一，由泰姬集团运营的印度顶级传奇宫殿酒店", lat: 26.2809, lng: 73.0471 }
      ]
    },
    food: {
      budgetText: "街头拉西与小吃 ¥15–35 · 古堡景正餐 ¥80–180",
      dishes: [
        { name: "焦特布尔青椒酥炸球 (Mirchi Vada)", price: "₹30–50", note: "大青椒填入香料土豆泥裹鹰嘴豆粉炸至金黄，外酥微辣的国民小吃" },
        { name: "藏红花酸奶拉西 (Makhaniya Lassi)", price: "₹50–80", note: "以凝乳、藏红花、豆蔻与坚果搅打而成的丝滑浓郁拉西，钟楼旁最负盛名" },
        { name: "玛瓦甜馅酥饼 (Mawa Kachori)", price: "₹45–70", note: "油炸酥饼内填浓缩奶酪与开心果，浇热糖浆食用的焦特布尔名点" }
      ],
      spots: [
        { name: "Shri Mishrilal Hotel", query: "Shri Mishrilal Hotel, Jodhpur, India", type: "百年拉西老字号", price: "人均¥15–30", priceCny: 22, note: "钟楼南门旁 1927 年创立的传奇小店，招牌藏红花 Makhaniya Lassi 必喝", lat: 26.2943, lng: 73.0241 },
        { name: "Janta Sweet Home", query: "Janta Sweet Home, Jodhpur, India", type: "老牌小吃甜品名店", price: "人均¥25–50", priceCny: 35, note: "本地人排队的国民甜品小吃馆，青椒酥球、洋葱饼与玛瓦酥饼一站吃齐", lat: 26.2838, lng: 73.0195 },
        { name: "Indique", query: "Indique, Jodhpur, India", type: "古堡夜景天台餐厅", price: "人均¥110–170", priceCny: 140, note: "位于 Pal Haveli 屋顶，俯瞰钟楼并直面点灯后的梅兰加尔堡，北印咖喱水准稳健", lat: 26.2939, lng: 73.0235 },
        { name: "Stepwell Cafe", query: "Stepwell Cafe, Jodhpur, India", type: "阶梯井畔设计咖啡馆", price: "人均¥65–110", priceCny: 85, note: "正对 Toorji Ka Jhalra 百年阶梯井，西式简餐与冰咖啡极适合午后歇脚", lat: 26.2966, lng: 73.0226 }
      ],
      tip: "老城街头吃油炸小吃尽量选现炸出锅的热食，饮水认准密封瓶装水；傍晚 17:30 后上天台餐厅最适合看梅兰加尔堡从夕阳金光转入夜景亮灯。"
    }
  },

  kaifeng: {
    stay: {
      districts: [
        { name: "鼓楼与书店街老城区", tag: "首推 · 夜市核心", why: "紧邻鼓楼夜市、大相国寺与书店街，步行即吃老字号灌汤包，古城烟火气最浓。" },
        { name: "龙亭湖与清明上河园片区", tag: "景观点集中", why: "环绕龙亭、清明上河园、翰园碑林与万岁山，带娃或主刷宋风景区最省腿力。" },
        { name: "开封西湖与郑开大道新区", tag: "现代高星", why: "高铁开封北站近旁，湖景开阔、酒店崭新，适合自驾或偏好新设施的住客。" }
      ],
      avoid: "节假日（如清明、菊花文化节）清明上河园门口拥堵严重，建议选老城步行圈或骑共享电单车出行。",
      priceTiers: { budget: "¥110–220/晚", mid: "¥280–580/晚", luxury: "¥950+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "汉庭酒店(开封鼓楼广场店)", query: "汉庭酒店(开封鼓楼广场店) 开封", area: "鼓楼广场核心", priceCny: 180, priceHint: "约¥140–230", note: "步行 3 分钟达鼓楼夜市与大相国寺，干净标准、性价比高", lat: 34.7958, lng: 114.3492 },
        { tier: "舒适/连锁", name: "全季酒店(开封清明上河园店)", query: "全季酒店(开封清明上河园店) 开封", area: "龙亭西路", priceCny: 360, priceHint: "约¥290–480", note: "靠近清明上河园与龙亭公园，禅意简约风，早餐供应胡辣汤", lat: 34.8122, lng: 114.3371 },
        { tier: "口碑精品", name: "开封开元名都大酒店", query: "开封开元名都大酒店 开封", area: "金明大道", priceCny: 540, priceHint: "约¥450–700", note: "老牌五星服务稳健，客房宽敞，往返高铁站与老城均顺畅", lat: 34.8012, lng: 114.2876 },
        { tier: "高端度假", name: "开封建业铂尔曼酒店", query: "开封建业铂尔曼酒店 开封", area: "龙亭北路", priceCny: 1080, priceHint: "约¥880–1,450", note: "雅高旗下中式宋韵园林奢华酒店，毗邻城墙与龙亭湖，静谧雅致", lat: 34.8168, lng: 114.3474 }
      ]
    },
    food: {
      budgetText: "早点与夜市小吃 ¥25–55 · 豫菜老字号正餐 ¥75–140",
      dishes: [
        { name: "开封小笼灌汤包", price: "¥25–38/笼", note: "提起像灯笼、放下像菊花，薄皮兜满鲜香猪肉冻汤汁，先开窗喝汤" },
        { name: "鲤鱼焙面", price: "¥98–158/份", note: "糖醋软溜黄河鲤鱼盖上细如发丝的油炸龙须焙面，豫菜头牌名肴" },
        { name: "开封炒凉粉与杏仁茶", price: "¥10–15/份", note: "红薯凉粉配豆酱葱花焦香铁板炒制，再配一碗桂花花生杏仁茶绝佳" }
      ],
      spots: [
        { name: "第一楼(寺后街总店)", query: "第一楼 寺后街总店 开封", type: "百年灌汤包老字号", price: "人均¥65–100", priceCny: 82, note: "创始于 1922 年的中华老字号，小笼灌汤包与鲤鱼焙面均为招牌", lat: 34.7955, lng: 114.3516 },
        { name: "黄家老店(包公祠店)", query: "黄家老店 包公祠店 开封", type: "本地人气豫菜馆", price: "人均¥60–95", priceCny: 78, note: "灌汤包皮薄馅足，桶子鸡、套四宝与锅贴水准极稳，本地食客多", lat: 34.7918, lng: 114.3372 },
        { name: "老河大西门夜市", query: "老河大西门夜市 开封", type: "本地口碑烟火夜市", price: "人均¥30–55", priceCny: 42, note: "比鼓楼夜市更受本地人与大学生偏爱，炒凉粉、羊肉炕馍、杏仁茶物美价廉", lat: 34.8152, lng: 114.3645 },
        { name: "邢家锅贴老店", query: "邢家锅贴老店 开封", type: "地道市井老铺", price: "人均¥30–50", priceCny: 40, note: "焦底酥脆多汁的传统开封锅贴，配一碗清爽鸡蛋汤极满足", lat: 34.7978, lng: 114.3455 }
      ],
      tip: "开封早餐不可错过四味菜（面筋、黄花菜、牛羊肉配焦炸丸子）配锅盔；逛夜市推荐西司夜市与老河大西门夜市，分量实在、踩雷率低。"
    }
  },

  shenyang: {
    stay: {
      districts: [
        { name: "中街与沈阳故宫片区", tag: "首推 · 逛吃核心", why: "步行可达沈阳故宫、张学良旧居与中街步行街，老字号小吃与地铁 1 号线近在咫尺。" },
        { name: "青年大街与彩电塔金廊", tag: "高星云集 · 交通枢纽", why: "沈阳 CBD 中轴线，康莱德、君悦等顶级酒店林立，紧邻地铁 2 号线。" },
        { name: "西塔朝鲜族风情街与太原街", tag: "夜宵天堂", why: "下楼即是全国顶尖的朝鲜族烤肉、冷面与洗浴中心，适合纯逛吃玩家。" }
      ],
      avoid: "桃仙机场和浑南远郊距老城景点较远，仅建议早班机或看演唱会时入住。",
      priceTiers: { budget: "¥130–260/晚", mid: "¥350–720/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "全季酒店(沈阳中街故宫店)", query: "全季酒店(沈阳中街故宫店) 沈阳", area: "中街步行街旁", priceCny: 260, priceHint: "约¥210–330", note: "步行即达沈阳故宫与中街，干净安静，冬日暖气充足", lat: 41.7995, lng: 123.4614 },
        { tier: "舒适/连锁", name: "沈阳香格里拉大酒店", query: "沈阳香格里拉大酒店 沈阳", area: "青年大街青年公园旁", priceCny: 680, priceHint: "约¥580–850", note: "俯瞰青年公园湖景，老牌五星餐饮口碑出色，位置四通八达", lat: 41.7848, lng: 123.4398 },
        { tier: "口碑精品", name: "沈阳君悦酒店", query: "沈阳君悦酒店 沈阳", area: "万象城青年大街", priceCny: 1050, priceHint: "约¥880–1,300", note: "直通万象城商圈，客房设计大气沉稳，高空泳池与意餐厅水准一流", lat: 41.7736, lng: 123.4368 },
        { tier: "传奇奢华", name: "沈阳康莱德酒店", query: "沈阳康莱德酒店 沈阳", area: "市府恒隆广场顶层", priceCny: 1480, priceHint: "约¥1,250–1,850", note: "盘踞沈阳第一高楼 66–88 层云端，全景落地窗俯瞰盛京天际线", lat: 41.8058, lng: 123.4328 }
      ]
    },
    food: {
      budgetText: "早市与老四季 ¥20–45 · 烤肉与东北菜 ¥75–150",
      dishes: [
        { name: "沈阳老式锅包肉", price: "¥48–68/份", note: "猪里脊挂浆炸至金黄酥脆，糖醋汁激香挂芡，外酥里嫩酸甜不腻" },
        { name: "沈阳鸡架与抻面", price: "¥15–30/份", note: "炭烤、熏酱、铁板、烀煮百般做法，配老四季热鸡汤抻面是沈阳魂" },
        { name: "西塔炭火烤肉与大冷面", price: "¥90–140/人", note: "炭火烤肥牛护心肉配秘制麻酱小料，再来一碗冰碴酸甜荞麦冷面" }
      ],
      spots: [
        { name: "老四季抻面馆(十三纬路总店)", query: "老四季抻面馆 十三纬路总店 沈阳", type: "国民抻面老店", price: "人均¥20–35", priceCny: 28, note: "沈阳人从小吃到大的鸡汤抻面，必点烀鸡架浇辣椒油榨菜", lat: 41.7852, lng: 123.4285 },
        { name: "西塔大冷面(西塔总店)", query: "西塔大冷面 西塔总店 沈阳", type: "朝鲜族冷面名店", price: "人均¥30–50", priceCny: 40, note: "现压荞麦面筋道爽滑，牛肉清汤冰爽酸甜，拌干豆腐丝与辣白菜绝配", lat: 41.8086, lng: 123.4136 },
        { name: "宝发园名菜馆(小什字街店)", query: "宝发园名菜馆 小什字街店 沈阳", type: "百年东北菜老字号", price: "人均¥85–125", priceCny: 105, note: "创立于 1909 年，“四绝菜”溜腰花、溜肝尖、煎丸子、溜黄菜功力深厚", lat: 41.8045, lng: 123.4678 },
        { name: "小河沿早市", query: "小河沿早市 沈阳", type: "东北顶流烟火早市", price: "人均¥25–45", priceCny: 35, note: "清晨 5:30–9:00 开市，驴打滚、羊杂汤、油茶面与牛肉火勺热闹非凡", lat: 41.7862, lng: 123.4682 },
        { name: "师任堂打糕烤肉(西塔店)", query: "师任堂打糕烤肉 西塔店 沈阳", type: "西塔人气韩式烤肉", price: "人均¥95–135", priceCny: 115, note: "西塔街高人气烤肉馆，炭烤牛肋条配手工现打打糕风味极佳", lat: 41.8074, lng: 123.4148 }
      ],
      tip: "沈阳洗浴文化堪称全国天花板（如清河半岛、泡泡森林等），若行程宽松可留半天体验洗浴+水果自助；逛小河沿早市建议 7:30 前到场。"
    }
  },

  sintra: {
    stay: {
      districts: [
        { name: "辛特拉历史老城 (Sintra Vila)", tag: "首推 · 宫殿步行圈", why: "紧邻辛特拉宫与雷加莱拉庄园，傍晚一日游散客退去后，迷雾山城静谧如童话。" },
        { name: "圣佩德罗 (São Pedro de Sintra)", tag: "本地生活感", why: "距老城步行 15 分钟，传统葡式小餐馆与古董集市所在，房价更亲民。" },
        { name: "科拉雷斯与山谷庄园 (Colares)", tag: "山林奢华隐居", why: "通往罗卡角与大西洋海滩的绿荫山谷，顶级历史宫殿与葡萄园度假酒店集中。" }
      ],
      avoid: "旺季驾车直入辛特拉老城核心极易堵车且几乎无停车位，推荐乘火车从里斯本 Rossio 站直达或选带车位的山腰酒店。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥980–1,950/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Moon Hill Hostel", query: "Moon Hill Hostel, Sintra, Portugal", area: "辛特拉老城中心", priceCny: 420, priceHint: "约¥320–560", note: "步行 3 分钟达辛特拉宫，清爽整洁且含丰盛葡式早餐的口碑青旅", lat: 38.7971, lng: -9.3908 },
        { tier: "舒适/连锁", name: "Pestana Sintra Golf Resort & Spa Hotel", query: "Pestana Sintra Golf Resort & Spa Hotel, Sintra, Portugal", area: "金塔达贝卢拉", priceCny: 1080, priceHint: "约¥880–1,400", note: "葡萄牙国民品牌佩斯塔纳旗下度假酒店，配双泳池与高尔夫球场", lat: 38.7654, lng: -9.3738 },
        { tier: "口碑精品", name: "Lawrence's Hotel", query: "Lawrence's Hotel, Sintra, Portugal", area: "辛特拉老城西缘", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "1764 年开业的伊比利亚最古老酒店，诗人拜伦曾下榻于此，古典浪漫", lat: 38.7972, lng: -9.3932 },
        { tier: "传奇奢华", name: "Tivoli Palácio de Seteais", query: "Tivoli Palacio de Seteais, Sintra, Portugal", area: "塞泰艾什山坡", priceCny: 4600, priceHint: "约¥3,800–6,000", note: "18 世纪新古典主义贵族宫殿，凯旋门框住佩纳宫山景，壁画与花园绝美", lat: 38.7963, lng: -9.3999 }
      ]
    },
    food: {
      budgetText: "招牌糕点与咖啡 ¥35–70 · 葡式小馆正餐 ¥150–280",
      dishes: [
        { name: "辛特拉枕头酥 (Travesseiro de Sintra)", price: "€2–3/个", note: "蓬松千层酥皮包裹杏仁鸡蛋甜馅，外撒细砂糖，出炉温热时酥香无比" },
        { name: "辛特拉奶酪挞 (Queijada de Sintra)", price: "€1.5–2.5/个", note: "中世纪流传至今的传统肉桂鲜奶酪甜挞，外皮微脆、内馅绵密" },
        { name: "葡式炭烤章鱼与鳕鱼 (Polvo à Lagareiro)", price: "€18–26", note: "橄榄油蒜香慢烤整条嫩章鱼配烤小土豆，搭一杯科拉雷斯沙地红酒" }
      ],
      spots: [
        { name: "Casa Piriquita", query: "Casa Piriquita, Sintra, Portugal", type: "1862 年糕点传奇", price: "人均¥35–60", priceCny: 48, note: "枕头酥的发源老店，百年炉火不熄，常年排队但周转极快", lat: 38.7974, lng: -9.3902 },
        { name: "Tascantiga", query: "Tascantiga, Sintra, Portugal", type: "老城人气葡式小酒馆", price: "人均¥140–210", priceCny: 175, note: "主打精致 Petiscos 葡式下酒小菜，烤猪颈肉、蒜蓉虾与鳕鱼饼口碑极佳", lat: 38.7982, lng: -9.3894 },
        { name: "Incomum by Luis Santos", query: "Incomum by Luis Santos, Sintra, Portugal", type: "主厨现代葡餐", price: "人均¥220–340", priceCny: 280, note: "紧邻火车站的高分创意餐厅，将大西洋海鲜与葡国传统味型精致演绎", lat: 38.7995, lng: -9.3861 },
        { name: "Metamorphosis", query: "Metamorphosis, Sintra, Portugal", type: "老城静谧家庭餐馆", price: "人均¥160–240", priceCny: 200, note: "避开主街喧嚣的口碑小馆，海鲜饭与烤章鱼分量扎实、服务热情", lat: 38.7976, lng: -9.3897 }
      ],
      tip: "辛特拉山顶微气候湿凉多雾，哪怕夏季也建议带防风外套；住一晚最大的福利是早起 9:00 前第一批进佩纳宫或雷加莱拉庄园，避开里斯本大巴团。"
    }
  },

  padua: {
    stay: {
      districts: [
        { name: "三广场老城核心 (Piazza delle Erbe & della Frutta)", tag: "首推 · 拱廊步行圈", why: "文艺复兴理性宫、佩德罗基咖啡馆与早市近在咫尺，傍晚满城都是大学生喝 Spritz 的活力。" },
        { name: "圣安东尼奥与河谷广场 (Prato della Valle)", tag: "静谧历史感", why: "欧洲最大广场之一与百年植物园旁，散步极美，高端精品与静谧客栈云集。" },
        { name: "帕多瓦火车站南侧 (Stazione)", tag: "跨城中转首选", why: "25 分钟火车直达威尼斯圣卢西亚站，适合以帕多瓦为据点玩威尼托大区。" }
      ],
      avoid: "火车站北侧 Arcella 片区夜间较杂乱且离核心景点较远，建议住在火车站以南的护城河内侧。",
      priceTiers: { budget: "¥350–600/晚", mid: "¥780–1,450/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Città di Padova", query: "Ostello Citta di Padova, Padua, Italy", area: "圣安东尼奥大教堂旁", priceCny: 320, priceHint: "约¥250–420", note: "步行即达河谷广场与植物园，清爽现代、性价比极高", lat: 45.4018, lng: 11.8825 },
        { tier: "舒适/连锁", name: "NH Padova", query: "NH Padova, Padua, Italy", area: "火车站东侧", priceCny: 880, priceHint: "约¥720–1,150", note: "高层现代商务酒店，12 楼早餐厅视野开阔，步行 8 分钟到火车站", lat: 45.4158, lng: 11.8886 },
        { tier: "口碑精品", name: "Hotel Majestic Toscanelli", query: "Hotel Majestic Toscanelli, Padua, Italy", area: "犹太老区广场旁", priceCny: 1380, priceHint: "约¥1,150–1,750", note: "身处无车老城核心的典雅四星精品，古典威尼托装潢、服务无可挑剔", lat: 45.4063, lng: 11.8756 },
        { tier: "高端度假", name: "Le Camp Suite & Spa", query: "Le Camp Suite & Spa, Padua, Italy", area: "老城核心商业街", priceCny: 1950, priceHint: "约¥1,600–2,500", note: "极简当代设计套房酒店，配私密水疗中心，步行 5 分钟至斯克罗威尼礼拜堂", lat: 45.4086, lng: 11.8774 }
      ]
    },
    food: {
      budgetText: "早市与 Cicchetti 小吃 ¥50–90 · 威尼托酒馆正餐 ¥160–280",
      dishes: [
        { name: "帕多瓦鸭肉宽面 (Bigoli al Ragù d'Anatra)", price: "€13–17", note: "威尼托标志性的手工粗长意面，裹满慢炖油封鸭肉酱与帕玛森芝士" },
        { name: "佩德罗基薄荷咖啡 (Caffè Pedrocchi)", price: "€4.5–6", note: "百年名店独创：浓缩咖啡顶层覆以冷制绿薄荷奶油与可可粉，无需搅拌直接喝" },
        { name: "威尼托阿佩罗开胃酒 (Spritz)", price: "€3.5–5", note: "帕多瓦被公认为 Spritz 发源地之一，傍晚在百草广场花几欧元就能融入全城欢聚" }
      ],
      spots: [
        { name: "Caffè Pedrocchi", query: "Caffe Pedrocchi, Padua, Italy", type: "1831 年历史名咖啡馆", price: "人均¥50–90", priceCny: 68, note: "昔日“无门咖啡馆”彻夜营业，新古典主义大厅极华丽，必尝招牌薄荷咖啡", lat: 45.4077, lng: 11.8771 },
        { name: "Sotto il Salone", query: "Sotto il Salone, Padua, Italy", type: "800 年拱廊美食市集", price: "人均¥55–95", priceCny: 75, note: "欧洲最古老的室内有顶市集，理性宫底层汇聚火腿、奶酪与威尼托熟食摊", lat: 45.4072, lng: 11.8755 },
        { name: "Osteria dei Fabbri", query: "Osteria dei Fabbri, Padua, Italy", type: "老城经典酒馆", price: "人均¥180–260", priceCny: 220, note: "本地食客推崇的传统 Osteria，鸭肉粗意面、威尼斯肝片与精选红酒均出色", lat: 45.4066, lng: 11.8742 },
        { name: "Trattoria al Fungo", query: "Trattoria al Fungo, Padua, Italy", type: "地道家庭餐馆", price: "人均¥150–230", priceCny: 190, note: "主打应季牛肝菌烩饭与帕多瓦传统农家菜，氛围温馨不做游客生意", lat: 45.4084, lng: 11.8732 }
      ],
      tip: "参观乔托壁画所在的斯克罗威尼礼拜堂 (Cappella degli Scrovegni) 必须提前在线预约时段；周二至周六上午百草广场与水果广场的露天鲜货集市极值得逛。"
    }
  },

  weimar: {
    stay: {
      districts: [
        { name: "歌德广场与剧院老城 (Altstadt)", tag: "首推 · 人文核心", why: "歌德故居、席勒故居、包豪斯起点与伊尔姆公园全部步行 10 分钟内可达。" },
        { name: "伊尔姆公园畔 (Park an der Ilm)", tag: "绿意静谧", why: "紧邻歌德参与设计的英式风景园林，晨跑散步极为惬意。" },
        { name: "魏玛火车站南侧 (Bahnhofsvorstadt)", tag: "便利务实", why: "靠近新包豪斯博物馆与火车站，适合串游埃尔福特、耶拿等图林根名城。" }
      ],
      avoid: "城北工业区及高速出入口旁缺乏古典气息，魏玛老城体量小，务必住进老城步行圈。",
      priceTiers: { budget: "¥340–580/晚", mid: "¥760–1,420/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "a&o Weimar", query: "a&o Weimar, Weimar, Germany", area: "火车站附近", priceCny: 320, priceHint: "约¥240–420", note: "德国连锁平价青旅与经济酒店，步行至包豪斯博物馆仅数分钟", lat: 50.9888, lng: 11.3264 },
        { tier: "舒适/连锁", name: "Leonardo Hotel Weimar", query: "Leonardo Hotel Weimar, Weimar, Germany", area: "伊尔姆公园东侧", priceCny: 780, priceHint: "约¥650–980", note: "毗邻公园绿地的舒适四星，带室内泳池与桑拿，适合自驾休闲", lat: 50.9678, lng: 11.3412 },
        { tier: "口碑精品", name: "Dorint Am Goethepark Weimar", query: "Dorint Am Goethepark Weimar, Weimar, Germany", area: "歌德公园正对", priceCny: 1180, priceHint: "约¥950–1,500", note: "坐落于老城与伊尔姆公园交界，典雅建筑融合现代水疗设施", lat: 50.9765, lng: 11.3315 },
        { tier: "传奇奢华", name: "Hotel Elephant Weimar", query: "Hotel Elephant Weimar, Weimar, Germany", area: "集市广场中心", priceCny: 1980, priceHint: "约¥1,650–2,600", note: "始于 1696 年的传奇名店，歌德、李斯特与托马斯·曼皆曾常驻，现为万豪傲途格精选", lat: 50.9794, lng: 11.3298 }
      ]
    },
    food: {
      budgetText: "街头烤肠与面包 ¥40–75 · 历史酒馆正餐 ¥150–270",
      dishes: [
        { name: "图林根炭烤香肠 (Thüringer Rostbratwurst)", price: "€4–5.5", note: "欧盟原产地保护名肠，配马郁兰香料木炭现烤，夹脆面包抹博恩芥末酱" },
        { name: "图林根烤鸭配土豆丸子 (Thüringer Klöße)", price: "€18–25", note: "手工生熟土豆泥搓制的弹糯大丸子，吸饱红酒烩紫甘蓝与脆皮鸭肉汁" },
        { name: "魏玛洋葱馅饼 (Weimarer Zwiebelkuchen)", price: "€6–9", note: "慢炒焦糖洋葱、培根与葛缕子烘烤的咸香暖饼，秋季配新葡萄酒绝佳" }
      ],
      spots: [
        { name: "Zum Weißen Schwan", query: "Zum Weissen Schwan, Weimar, Germany", type: "歌德常去百年酒馆", price: "人均¥180–260", priceCny: 220, note: "紧邻歌德故居的 16 世纪历史名店，地道图林根烤鹅与传统德餐功力扎实", lat: 50.9776, lng: 11.3292 },
        { name: "Köstritzer Schwarzbierhaus", query: "Kostritzer Schwarzbierhaus, Weimar, Germany", type: "黑啤酿造老酒馆", price: "人均¥140–210", priceCny: 175, note: "歌德生前挚爱的科斯特里茨黑啤专馆，鲜打黑啤配猪肘与烤肠大快朵颐", lat: 50.9806, lng: 11.3278 },
        { name: "Residenz-Café", query: "Residenz-Cafe, Weimar, Germany", type: "古典文学咖啡馆", price: "人均¥65–110", priceCny: 88, note: "1839 年创立的魏玛最老咖啡馆，手冲咖啡与德式奶油果塔极适合午后小憩", lat: 50.9801, lng: 11.3316 },
        { name: "Bratwurststand am Markt", query: "Marktplatz, Weimar, Germany", type: "集市广场烤肠摊", price: "人均¥35–55", priceCny: 45, note: "市政厅广场最正宗的图林根炭火烤肠摊，肉香四溢、本地人排长队", lat: 50.9796, lng: 11.3294 }
      ],
      tip: "参观安娜·阿玛利亚公爵夫人图书馆洛可可大厅务必提前数周在官网抢票；市中心不大，买张 Weimar Card 可串联多数故居与包豪斯博物馆。"
    }
  },

  ghent: {
    stay: {
      districts: [
        { name: "香草河岸与老城核心 (Graslei & Centrum)", tag: "首推 · 运河明信片", why: "圣米歇尔桥、钟楼与中世纪行会建筑环绕，入夜灯光倒映运河堪称全比最美。" },
        { name: "帕特斯霍尔老街区 (Patershol)", tag: "美食与鹅卵石小巷", why: "伯爵城堡北侧的中世纪迷宫街区，静谧文艺且全城最密集的口碑餐馆就在楼下。" },
        { name: "圣彼得火车站周边 (Gent-Sint-Pieters)", tag: "跨城顺游", why: "乘火车 30 分钟直达布鲁日与布鲁塞尔，电车 1 号线 10 分钟直入老城。" }
      ],
      avoid: "自驾切勿直接开进根特老城 LEZ 低排放区与无车循环圈，极易吃罚单，建议停在外围 P+R 或选带车库的酒店。",
      priceTiers: { budget: "¥420–720/晚", mid: "¥980–1,850/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Uppelink", query: "Hostel Uppelink, Ghent, Belgium", area: "圣米歇尔桥畔", priceCny: 360, priceHint: "约¥280–480", note: "占据全城最绝美机位的网红青旅，窗外即是香草河岸三塔全景", lat: 51.0539, lng: 3.7201 },
        { tier: "舒适/连锁", name: "NH Gent Belfort", query: "NH Gent Belfort, Ghent, Belgium", area: "市政厅与钟楼旁", priceCny: 1150, priceHint: "约¥950–1,480", note: "紧邻根特钟楼的现代四星，内部保留中世纪地窖酒吧，步行零压力", lat: 51.0545, lng: 3.7261 },
        { tier: "口碑精品", name: "Pillows Grand Boutique Hotel Reylof", query: "Pillows Grand Boutique Hotel Reylof, Ghent, Belgium", area: "老城西侧庭院", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "18 世纪路易十四风格贵族官邸改建，静谧私家花园与水疗馆口碑极高", lat: 51.0528, lng: 3.7158 },
        { tier: "传奇奢华", name: "1898 The Post", query: "1898 The Post, Ghent, Belgium", area: "谷物市场老邮局", priceCny: 2650, priceHint: "约¥2,200–3,500", note: "百年新哥特邮政大楼改造的殿堂级设计酒店，复古墨绿调与 The Cobbler 酒吧惊艳", lat: 51.0542, lng: 3.7212 }
      ]
    },
    food: {
      budgetText: "薯条与鼻糖小吃 ¥50–90 · 弗拉芒炖菜正餐 ¥180–320",
      dishes: [
        { name: "根特奶油炖鸡 (Gentse Waterzooi)", price: "€21–28", note: "根特头号名菜，鸡肉或白身鱼与胡萝卜、韭葱、土豆在丝滑奶油蛋黄浓汤中慢煨" },
        { name: "弗拉芒黑啤炖牛肉 (Stoverij)", price: "€20–27", note: "比利时修道院深色艾尔啤酒加芥末与香料面包慢炖数小时，配双炸薯条无敌" },
        { name: "根特紫鼻子软糖 (Cuberdon)", price: "€4–6/袋", note: "覆盆子味的圆锥形传统糖果，外脆内流心，谷物广场推车现买最经典" }
      ],
      spots: [
        { name: "De Graslei", query: "De Graslei, Ghent, Belgium", type: "运河畔经典弗拉芒菜", price: "人均¥210–300", priceCny: 255, note: "直面香草河岸的历史餐厅，黑啤炖牛肉、白葡萄酒青口与奶油炖鸡均正宗", lat: 51.0547, lng: 3.7206 },
        { name: "De Rechters", query: "De Rechters, Ghent, Belgium", type: "老城百年传统酒馆", price: "人均¥190–280", priceCny: 235, note: "圣巴夫大教堂旁的人气老馆，招牌奶油炖鸡与修道院精酿搭配极佳", lat: 51.0531, lng: 3.7259 },
        { name: "Du Progrès", query: "Du Progres, Ghent, Belgium", type: "谷物广场百年老店", price: "人均¥200–290", priceCny: 245, note: "1914 年开业的老字号，炖牛颊肉与海鲜可乐饼水准常年在线", lat: 51.0545, lng: 3.7222 },
        { name: "Dulle Griet", query: "Dulle Griet, Ghent, Belgium", type: "传奇精酿啤酒屋", price: "人均¥70–130", priceCny: 95, note: "藏有 500 余款比利时啤酒，点 1.2 升马车夫杯酒需押一只鞋子挂上天花板", lat: 51.0566, lng: 3.7252 },
        { name: "Frituur Bij Filip", query: "Frituur Bij Filip, Ghent, Belgium", type: "本地口碑薯条店", price: "人均¥45–75", priceCny: 60, note: "牛油现炸双脆比利时薯条配炖牛肉酱，帕特斯霍尔附近宵夜首选", lat: 51.0574, lng: 3.7228 }
      ],
      tip: "根特被誉为欧洲素食之都，周四是全城“无肉日”；圣巴夫大教堂的《根特祭坛画》真迹强烈建议提前线上购票并租用 AR 导览。"
    }
  },

  trabzon: {
    stay: {
      districts: [
        { name: "迈丹广场老城中心 (Meydan / Ortahisar)", tag: "首推 · 逛吃交通核心", why: "阿塔图尔克广场周边集市、烤肉馆与去苏梅拉修道院的拼车点全部集中于此。" },
        { name: "博兹特佩山坡 (Boztepe)", tag: "黑海全景视野", why: "居高临下俯瞰特拉布宗全城与黑海日落，茶园与观景酒店环境清静。" },
        { name: "约姆拉海滨新区 (Yomra)", tag: "海景高星度假", why: "位于机场东侧黑海沿岸，诺富特、雷迪森等国际品牌度假酒店林立。" }
      ],
      avoid: "城西港口货运路段车流喧闹、缺乏步行设施，建议选迈丹核心或东侧约姆拉海滨。",
      priceTiers: { budget: "¥180–340/晚", mid: "¥450–900/晚", luxury: "¥1,350+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Aksular Hotel", query: "Aksular Hotel, Trabzon, Turkey", area: "黑海滨海大道", priceCny: 310, priceHint: "约¥240–390", note: "紧邻黑海与老城西缘的经济海景酒店，干净务实、含丰盛土式早餐", lat: 41.0061, lng: 39.7068 },
        { tier: "舒适/连锁", name: "Novotel Trabzon", query: "Novotel Trabzon, Trabzon, Turkey", area: "约姆拉黑海海滨", priceCny: 720, priceHint: "约¥580–920", note: "雅高旗下海滨度假酒店，带私人海滩通道、大泳池与花园，距机场仅 10 分钟", lat: 40.9682, lng: 39.8398 },
        { tier: "口碑精品", name: "Zorlu Grand Hotel Trabzon", query: "Zorlu Grand Hotel Trabzon, Trabzon, Turkey", area: "迈丹广场核心", priceCny: 980, priceHint: "约¥820–1,250", note: "市中心地标级五星老牌酒店，融合本地石雕工艺，步行逛大巴扎最省心", lat: 41.0053, lng: 39.7294 },
        { tier: "高端度假", name: "Radisson Blu Hotel Trabzon", query: "Radisson Blu Hotel Trabzon, Trabzon, Turkey", area: "博兹特佩观景山坡", priceCny: 1280, priceHint: "约¥1,050–1,650", note: "坐拥无敌黑海与城市全景，泳池露台与现代客房水准领跑全城", lat: 40.9998, lng: 39.7346 }
      ]
    },
    food: {
      budgetText: "黑海早餐与烤肉饼 ¥40–75 · 海滨烤鱼正餐 ¥110–190",
      dishes: [
        { name: "阿克恰阿巴特烤肉饼 (Akçaabat Köftesi)", price: "₺240–360", note: "特拉布宗最负盛名的蒜香炭烤牛肉饼，多汁弹牙，配烤青椒与酸奶饮料" },
        { name: "黑海拉丝玉米奶酪糊 (Kuymak / Muhlama)", price: "₺180–260", note: "当地黄油、细玉米粉与特拉布宗拉丝奶酪现煮，热腾腾能拉出半米长丝" },
        { name: "黑海小凤尾鱼 (Hamsi)", price: "₺220–340", note: "秋冬季最肥美的黑海银鱼，裹玉米粉煎至焦香或做成凤尾鱼焖饭" }
      ],
      spots: [
        { name: "Nihat Usta", query: "Nihat Usta, Akcaabat, Trabzon, Turkey", type: "黑海烤肉饼传奇", price: "人均¥110–160", priceCny: 135, note: "位于西郊海滨的烤肉饼殿堂，直面黑海波涛，烤肉饼配黑海拉丝奶酪绝赞", lat: 41.0235, lng: 39.5692 },
        { name: "Cemilusta", query: "Cemilusta, Trabzon, Turkey", type: "市中心老字号烤肉馆", price: "人均¥95–145", priceCny: 120, note: "1972 年创立于迈丹广场旁，不用出城就能吃到正宗阿克恰阿巴特烤肉饼与米布丁", lat: 41.0056, lng: 39.7302 },
        { name: "Bordo Mavi Balık", query: "Bordo Mavi Balik, Trabzon, Turkey", type: "人气黑海海鲜馆", price: "人均¥120–185", priceCny: 155, note: "专攻黑海现捕海鲜，香煎凤尾鱼、烤多宝鱼与鱼汤鲜度拉满", lat: 41.0074, lng: 39.6982 },
        { name: "Tarihi Kalkanoğlu Pilavcısı", query: "Tarihi Kalkanoglu Pilavcisi, Trabzon, Turkey", type: "1856 年黄油炖肉饭老铺", price: "人均¥55–85", priceCny: 70, note: "五代传承的百年小馆，菜单极简却凭借一碗黑海黄油牛肉焖饭风靡全国", lat: 41.0064, lng: 39.7268 }
      ],
      tip: "前往悬崖奇观苏梅拉修道院 (Sumela Monastery) 约 1 小时车程，建议上午尽早出发避开山雾；傍晚一定去博兹特佩茶园喝杯黑海红茶看海城亮灯。"
    }
  },

  sanmiguel_allende: {
    stay: {
      districts: [
        { name: "历史中心区 (Centro Histórico)", tag: "首推 · 粉红教堂步行圈", why: "鹅卵石巷弄与殖民庭院围绕圣米格尔大教堂，屋顶酒吧与画廊出门即达。" },
        { name: "瓜达卢佩艺术区 (Colonia Guadalupe)", tag: "壁画与咖啡文艺区", why: "距中心广场步行 10 分钟，满街彩色壁画与独立精品咖啡馆，更清静有格调。" },
        { name: "圣安东尼奥区 (Colonia San Antonio)", tag: "旅居高性价比", why: "本地人与欧美旅居者聚居区，有机市集与温馨民宿多，价格比核心区温和。" }
      ],
      avoid: "老城外围环城公路旁缺乏殖民风情且上下坡陡峭，建议选 Centro 或相邻的 Guadalupe 步行入住。",
      priceTiers: { budget: "¥320–620/晚", mid: "¥980–1,950/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostal La Catrina", query: "Hostal La Catrina, San Miguel de Allende, Mexico", area: "历史中心区", priceCny: 280, priceHint: "约¥200–380", note: "步行 5 分钟至主广场，色彩明快的墨西哥亡灵节风情高分青旅", lat: 20.9162, lng: -100.7438 },
        { tier: "舒适/连锁", name: "Live Aqua Urban Resort San Miguel de Allende", query: "Live Aqua Urban Resort San Miguel de Allende, San Miguel de Allende, Mexico", area: "老城北缘大坝旁", priceCny: 2450, priceHint: "约¥2,000–3,200", note: "墨西哥高端度假品牌，当代雕塑感建筑与恒温泳池极具设计气场", lat: 20.9206, lng: -100.7478 },
        { tier: "口碑精品", name: "Hotel Matilda", query: "Hotel Matilda, San Miguel de Allende, Mexico", area: "历史中心南侧", priceCny: 2680, priceHint: "约¥2,200–3,500", note: "全城最具先锋艺术气息的精品酒店，当代画作满廊，Moxi 餐厅口碑极佳", lat: 20.9114, lng: -100.7445 },
        { tier: "传奇奢华", name: "Rosewood San Miguel de Allende", query: "Rosewood San Miguel de Allende, San Miguel de Allende, Mexico", area: "华雷斯公园旁", priceCny: 5400, priceHint: "约¥4,500+", note: "殖民庄园建筑群典范，Luna 屋顶露台直面粉红大教堂日落，服务天花板", lat: 20.9098, lng: -100.7462 }
      ]
    },
    food: {
      budgetText: "街头塔可与市集 ¥35–75 · 屋顶景观正餐 ¥180–360",
      dishes: [
        { name: "墨西哥青酱酥炸辣椒玉米片 (Chilaquiles)", price: "MX$160–240", note: "国民早午餐灵魂：炸玉米片淋青番茄辣酱、酸奶油、洋葱丝与流心煎蛋" },
        { name: "瓜纳华托矿工卷饼 (Enchiladas Mineras)", price: "MX$180–260", note: "红辣椒酱浸润玉米饼卷鲜奶酪，配煎土豆丁、胡萝卜与烤鸡腿" },
        { name: "炭烤玉米与油条热巧 (Churros & Chocolate)", price: "MX$90–140", note: "现炸肉桂糖霜油条蘸浓郁墨西哥香料热巧克力，微凉高原夜晚绝配" }
      ],
      spots: [
        { name: "Café San Agustín", query: "Cafe San Agustin, San Miguel de Allende, Mexico", type: "传奇油条热巧老店", price: "人均¥55–90", priceCny: 72, note: "主广场旁人气爆棚的复古甜品馆，现炸肉桂油条配浓稠热巧克力必吃", lat: 20.9148, lng: -100.7429 },
        { name: "Áperi", query: "Aperi, San Miguel de Allende, Mexico", type: "高口碑精致墨式料理", price: "人均¥320–480", priceCny: 400, note: "藏于 Dos Casas 精品酒店内，选用瓜纳华托农场食材的精致品鉴菜单", lat: 20.9102, lng: -100.7424 },
        { name: "El Pegaso", query: "El Pegaso, San Miguel de Allende, Mexico", type: "老城经典家庭餐馆", price: "人均¥140–220", priceCny: 180, note: "1990 年代起备受推崇的艺术风餐馆，传统墨西哥菜与创意简餐皆稳健", lat: 20.9145, lng: -100.7434 },
        { name: "Quince Rooftop", query: "Quince Rooftop, San Miguel de Allende, Mexico", type: "粉红教堂日落天台", price: "人均¥240–380", priceCny: 310, note: "全城视野最震撼的屋顶餐厅酒吧，正面定格圣米格尔大教堂尖顶晚霞", lat: 20.9135, lng: -100.7441 },
        { name: "Mercado Ignacio Ramírez", query: "Mercado Ignacio Ramirez, San Miguel de Allende, Mexico", type: "本地烟火大市场", price: "人均¥35–65", priceCny: 50, note: "最接地气的本地市集，鲜榨果汁、手拍玉米饼塔可与猪皮卷饼物美价廉", lat: 20.9178, lng: -100.7422 }
      ],
      tip: "圣米格尔海拔约 1,900 米，昼夜温差大，晚间露台用餐需备薄外套；镇内遍布高低不平的鹅卵石路，务必穿防滑平底鞋。"
    }
  },

  salvador_bahia: {
    stay: {
      districts: [
        { name: "巴拉海滨区 (Barra)", tag: "首推 · 安全海景", why: "灯塔日落、海滨步道与海滩近在咫尺，治安与餐饮配套均优于老城，打车去佩洛里尼奥仅 15 分钟。" },
        { name: "圣安东尼奥阿莱姆杜卡尔莫 (Santo Antônio Além do Carmo)", tag: "文艺海湾高地", why: "紧邻老城北侧的彩色殖民老街，氛围比佩洛里尼奥更从容安全，海湾日落餐厅极多。" },
        { name: "红河区 (Rio Vermelho)", tag: "夜生活与美食核心", why: "萨尔瓦多最具波西米亚风情的滨海社区，全城最地道的 Acarajé 油炸豆饼摊与酒吧云集。" }
      ],
      avoid: "佩洛里尼奥老城 (Pelourinho) 偏僻小巷入夜后治安风险较高，如住老城切勿夜间独自走小巷，出行尽量用 Uber。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥520–1,080/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Hostel Salvador", query: "The Hostel Salvador, Salvador, Brazil", area: "巴拉海滩旁", priceCny: 190, priceHint: "约¥140–260", note: "步行 3 分钟达巴拉灯塔与海滩，带泳池花园的高人气社交青旅", lat: -13.0074, lng: -38.5298 },
        { tier: "舒适/连锁", name: "Mercure Salvador Rio Vermelho", query: "Mercure Salvador Rio Vermelho, Salvador, Brazil", area: "红河海滨", priceCny: 680, priceHint: "约¥540–880", note: "雅高旗下海景无边泳池酒店，直面大西洋浪花，下楼即逛美食夜市", lat: -13.0145, lng: -38.4912 },
        { tier: "口碑精品", name: "Casa do Amarelindo", query: "Casa do Amarelindo, Salvador, Brazil", area: "佩洛里尼奥核心", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "19 世纪殖民宅邸改建的明星精品酒店，屋顶泳池俯瞰万圣湾全景", lat: -12.9718, lng: -38.5092 },
        { tier: "传奇奢华", name: "Fera Palace Hotel", query: "Fera Palace Hotel, Salvador, Brazil", area: "智利大街老城高地", priceCny: 2480, priceHint: "约¥2,000–3,200", note: "1934 年装饰艺术传奇地标复兴，顶层无边泳池俯瞰拉塞尔达电梯与万圣湾", lat: -12.9756, lng: -38.5136 }
      ]
    },
    food: {
      budgetText: "街头豆饼与小吃 ¥25–50 · 巴伊亚海鲜正餐 ¥110–220",
      dishes: [
        { name: "巴伊亚椰奶棕榈油海鲜炖锅 (Moqueca Baiana)", price: "R$130–210/双人锅", note: "非裔巴西料理之魂：鲜鱼与大虾以椰奶、红棕榈油、甜椒与香菜陶锅慢煨" },
        { name: "阿卡拉热油炸黑眼豆饼 (Acarajé)", price: "R$15–25", note: "穿白裙的巴伊亚阿妈现炸黑眼豆泥饼，剖开夹虾米腰果糊 Vatapá 与辣酱" },
        { name: "木薯椰奶虾仁煲 (Bobó de Camarão)", price: "R$110–170", note: "绵密木薯泥、椰奶与棕榈油慢煮鲜虾，浓香顺滑极下饭" }
      ],
      spots: [
        { name: "Acarajé da Dinha", query: "Acaraje da Dinha, Salvador, Brazil", type: "全城最著名豆饼摊", price: "人均¥25–45", priceCny: 35, note: "红河广场的传奇露天摊位，几十年口碑不倒，傍晚排长队吃现炸豆饼配冰啤", lat: -13.0128, lng: -38.4882 },
        { name: "Casa de Tereza", query: "Casa de Tereza, Salvador, Brazil", type: "巴伊亚风味名厨殿堂", price: "人均¥150–240", priceCny: 195, note: "红河区最具艺术氛围的本土菜名店，海鲜炖锅与木薯虾煲水准顶尖", lat: -13.0119, lng: -38.4906 },
        { name: "Restaurante do Senac", query: "Restaurante do Senac Pelourinho, Salvador, Brazil", type: "老城巴伊亚菜自助", price: "人均¥110–150", priceCny: 130, note: "位于佩洛里尼奥广场，一次性尝遍 40 余道正宗巴伊亚传统热菜与甜点", lat: -12.9714, lng: -38.5083 },
        { name: "Amado", query: "Amado, Salvador, Brazil", type: "万圣湾一线海景高端餐厅", price: "人均¥260–420", priceCny: 340, note: "坐落于私家码头畔，日落海景绝佳，当代巴西海鲜与牛排精致考究", lat: -12.9822, lng: -38.5186 }
      ],
      tip: "吃 Acarajé 时摊主会问“Quente ou Frio”（要辣还是不辣），巴伊亚红辣椒极辣，初尝建议选微辣；在老城请婉拒街头强行系手绳或索要拍照费的人员。"
    }
  },

  brussels: {
    stay: {
      districts: [
        { name: "大广场与圣凯瑟琳区 (Grand-Place & Sainte-Catherine)", tag: "首推 · 核心步行圈", why: "大广场、撒尿小童、圣于贝尔长廊与老渔港海鲜街均在步行 10 分钟内，餐饮与地铁极便。" },
        { name: "萨布隆与艺术山 (Sablon & Mont des Arts)", tag: "古董与美术馆高地", why: "比利时皇家美术馆、古董广场与顶级巧克力旗舰店聚集，氛围优雅静谧。" },
        { name: "路易斯大道与伊克塞尔 (Avenue Louise & Ixelles)", tag: "新艺术建筑与精品商圈", why: "靠近奥尔塔美术馆与潮流设计店，治安良好且高端酒店选择多。" }
      ],
      avoid: "布鲁塞尔北站 (Gare du Nord) 与南站 (Midi) 周边街区入夜后人员复杂、治安偏弱，除非极早赶欧洲之星，不建议住车站正门口。",
      priceTiers: { budget: "¥420–780/晚", mid: "¥1,050–1,950/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Meininger Hotel Bruxelles City Center", query: "Meininger Hotel Bruxelles City Center, Brussels, Belgium", area: "布鲁塞尔运河畔", priceCny: 420, priceHint: "约¥320–560", note: "百年老啤酒厂改造的工业风青旅与经济酒店，空间开阔、距圣凯瑟琳步行 10 分钟", lat: 50.8535, lng: 4.3396 },
        { tier: "舒适/连锁", name: "Hilton Brussels Grand Place", query: "Hilton Brussels Grand Place, Brussels, Belgium", area: "中央车站与大广场之间", priceCny: 1380, priceHint: "约¥1,150–1,780", note: "出布鲁塞尔中央车站过马路即达，步行 3 分钟至大广场，商旅与观光皆宜", lat: 50.8458, lng: 4.3562 },
        { tier: "口碑精品", name: "The Dominican", query: "The Dominican, Brussels, Belgium", area: "皇家铸币局剧院旁", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "昔日 15 世纪多明我会修道院旧址，中庭酒廊高挑神秘，设计酒店成员", lat: 50.8492, lng: 4.3532 },
        { tier: "传奇奢华", name: "Hotel Amigo", query: "Hotel Amigo, Brussels, Belgium", area: "大广场拐角", priceCny: 4200, priceHint: "约¥3,500+", note: "Rocco Forte 旗下全比头牌奢华名店，距大广场仅几步之遥，丁丁元素与皇室级服务", lat: 50.8458, lng: 4.3511 }
      ]
    },
    food: {
      budgetText: "华夫饼与薯条 ¥45–90 · 青口炖菜正餐 ¥190–340",
      dishes: [
        { name: "白葡萄酒焖北海青口配薯条 (Moules-Frites)", price: "€24–32", note: "比利时国民名菜，新鲜青口加芹菜洋葱白葡萄酒现煮，配双炸脆薯条与蛋黄酱" },
        { name: "列日焦糖华夫饼 (Liège Waffle)", price: "€4–6.5", note: "厚实发酵面团裹入珍珠糖现烤，外层焦糖脆壳香甜，比布鲁塞尔华夫更有嚼劲" },
        { name: "北极灰虾可乐饼 (Croquettes aux Crevettes Grises)", price: "€16–22", note: "酥脆金黄面衣裹满浓滑鲜甜的北海小灰虾白酱，挤柠檬汁配炸欧芹绝佳" }
      ],
      spots: [
        { name: "Noordzee Mer du Nord", query: "Noordzee Mer du Nord, Brussels, Belgium", type: "圣凯瑟琳露天海鲜吧", price: "人均¥110–170", priceCny: 140, note: "本地人最爱的站食海鲜摊，鲜熬鱼汤、炸灰虾饼、烤蛏子配干白葡萄酒极鲜", lat: 50.8511, lng: 4.3484 },
        { name: "Fin de Siècle", query: "Fin de Siecle, Brussels, Belgium", type: "老城人气弗拉芒酒馆", price: "人均¥190–280", priceCny: 235, note: "不接受预约却常年爆满的经典名馆，黑啤炖牛肉与白兰地酱猪膝分量十足", lat: 50.8496, lng: 4.3471 },
        { name: "Maison Antoine", query: "Maison Antoine, Brussels, Belgium", type: "1948 年传奇薯条亭", price: "人均¥45–70", priceCny: 55, note: "欧盟区茹尔丹广场的牛油双炸薯条名摊，可买完直接带进周边合作酒吧配啤酒", lat: 50.8369, lng: 4.3806 },
        { name: "Delirium Café", query: "Delirium Cafe, Brussels, Belgium", type: "吉尼斯纪录精酿酒窖", price: "人均¥80–140", priceCny: 110, note: "藏于大广场旁死胡同，酒单超 2,000 款世界啤酒，粉红大象生啤必尝", lat: 50.8485, lng: 4.3539 },
        { name: "Maison Dandoy", query: "Maison Dandoy, Brussels, Belgium", type: "1829 年华夫与焦糖饼干名店", price: "人均¥55–95", priceCny: 75, note: "大广场旁的百年甜品屋，现烤列日华夫与手工 Speculoos 肉桂饼干品质一流", lat: 50.8473, lng: 4.3531 }
      ],
      tip: "大广场北侧的屠夫街 (Rue des Bouchers) 多数拉客餐厅性价比偏低，吃正餐建议避开拉客店，转向圣凯瑟琳广场或萨布隆区；买巧克力认准 Pierre Marcolini、Neuhaus 或 Mary。"
    }
  },

  khiva: {
    stay: {
      districts: [
        { name: "伊钦卡拉内城 (Itchan Kala)", tag: "首推 · 世界遗产城墙内", why: "整座泥砖古城即露天博物馆，住进古经学院或传统庭院客栈，清晨与深夜独享空无一人的土黄宣礼塔。" },
        { name: "西门外缘 (West Gate / Ata Darvoza)", tag: "行李最省心", why: "紧邻古城主入口，汽车可直接停在门口，无需拖箱走石板路，步行 2 分钟即入内城。" },
        { name: "迪尚卡拉外城东侧 (Dishan Kala)", tag: "静谧现代酒店", why: "靠近希瓦火车站，新建的现代四星与精品酒店集中，设施比老宅宽敞。" }
      ],
      avoid: "乌尔根奇 (Urgench) 虽有机场但距希瓦 35 公里且毫无古城韵味，务必直接住进希瓦古城。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥380–780/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Laliopa Hostel", query: "Laliopa Hostel, Khiva, Uzbekistan", area: "伊钦卡拉内城", priceCny: 160, priceHint: "约¥120–220", note: "内城口碑极佳的家庭客栈与青旅，木雕小院温馨、老板热情且含手工早餐", lat: 41.3788, lng: 60.3596 },
        { tier: "舒适/连锁", name: "Farovon Khiva Hotel", query: "Farovon Khiva Hotel, Khiva, Uzbekistan", area: "外城西侧新城区", priceCny: 980, priceHint: "约¥820–1,250", note: "希瓦最现代化的豪华五星酒店，配大泳池与水疗，距西门车程 5 分钟", lat: 41.3852, lng: 60.3418 },
        { tier: "口碑精品", name: "Orient Star Khiva Hotel", query: "Orient Star Khiva Hotel, Khiva, Uzbekistan", area: "内城核心", priceCny: 620, priceHint: "约¥480–820", note: "由 1851 年穆罕默德阿明汗经学院原址改建，睡在历史穹顶僧房中体验独一无二", lat: 41.3782, lng: 60.3578 },
        { tier: "高端度假", name: "Hotel Asia Khiva", query: "Hotel Asia Khiva, Khiva, Uzbekistan", area: "西门外侧", priceCny: 780, priceHint: "约¥620–980", note: "紧贴古城墙外侧的成熟园林酒店，泳池与空调设施稳定，免去拖箱进城困扰", lat: 41.3779, lng: 60.3542 }
      ]
    },
    food: {
      budgetText: "拉面与烤包子 ¥25–50 · 露台花剌子模正餐 ¥75–140",
      dishes: [
        { name: "花剌子模翡翠绿面 (Shivit Oshi)", price: "35,000–55,000 UZS", note: "希瓦独有招牌面：新鲜莳萝汁和面压成翠绿细面，浇浓郁牛肉蔬菜炖卤与酸奶" },
        { name: "鸡蛋灌饺 (Tukhum Barak)", price: "40,000–60,000 UZS", note: "花剌子模传统手工大饺子，将调味蛋液灌入面皮迅速下锅煮熟，滑嫩咸香" },
        { name: "希瓦手抓饭 (Khiva Plov)", price: "45,000–70,000 UZS", note: "比塔什干抓饭更清淡少油，以黄胡萝卜、大块炖牛肉与当地稻米慢焖而成" }
      ],
      spots: [
        { name: "Terrassa Cafe & Restaurant", query: "Terrassa Cafe, Khiva, Uzbekistan", type: "古城全景露台名店", price: "人均¥85–135", priceCny: 110, note: "希瓦最火的屋顶餐厅，正对库尼亚阿尔克城堡日落，绿面、烤肉与鸡蛋饺俱佳", lat: 41.3787, lng: 60.3577 },
        { name: "Khorezm Art Restaurant", query: "Khorezm Art Restaurant, Khiva, Uzbekistan", type: "古经学院庭院餐馆", price: "人均¥75–120", priceCny: 98, note: "设于历史庭院内的传统餐馆，花剌子模民俗表演伴餐，南瓜烤包子与抓饭出色", lat: 41.3773, lng: 60.3602 },
        { name: "Mirzaboshi", query: "Mirzaboshi, Khiva, Uzbekistan", type: "本地口碑传统馆", price: "人均¥60–100", priceCny: 80, note: "内城中心人气老店，服务爽利、价格实在，招牌炭火羊肉串与绿面水准稳定", lat: 41.3778, lng: 60.3589 },
        { name: "Tea House Mirza Boshi", query: "Tea House Mirza Boshi, Khiva, Uzbekistan", type: "丝路香料茶室", price: "人均¥35–65", priceCny: 50, note: "午后躲避沙漠烈日的绝佳茶亭，藏红花生姜茶配干果坚果与手工甜点", lat: 41.3776, lng: 60.3594 }
      ],
      tip: "Terrassa 等热门露台餐厅在日落前 1 小时座无虚席，建议中午路过时顺手预约当晚露台位；古城清晨 7 点前免票且光线金黄，最适合拍空镜。"
    }
  },

  naoshima: {
    stay: {
      districts: [
        { name: "本村地区 (Honmura)", tag: "首推 · 家计划古民居", why: "直岛传统渔村聚落，步行遍览家计划与安藤博物馆，口碑民宿与小酒馆最集中。" },
        { name: "倍乐生之家南岸 (Benesse House Area)", tag: "艺术圣地住进美术馆", why: "安藤忠雄建筑群与黄南瓜、地中美术馆近在咫尺，住客享专属接驳车与夜间观展特权。" },
        { name: "宫浦港周边 (Miyanoura)", tag: "轮渡与租车枢纽", why: "往返高松/宇野的渡轮码头所在，红南瓜、直岛钱汤“I♥湯”与自行车行出门即达。" }
      ],
      avoid: "岛上夜间几乎没有出租车且巴士停运早，若未订到岛上住宿，建议住高松港或宇野港，次日乘早班渡轮当日往返。",
      priceTiers: { budget: "¥380–750/晚", mid: "¥1,100–2,200/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "My Lodge Naoshima", query: "My Lodge Naoshima, Naoshima, Japan", area: "宫浦港步行圈", priceCny: 480, priceHint: "约¥380–620", note: "极简原木风格高口碑旅舍，距宫浦码头步行 5 分钟，干净安静", lat: 34.4631, lng: 133.9788 },
        { tier: "舒适/连锁", name: "Wright Style", query: "Wright Style, Naoshima, Japan", area: "宫浦港北侧", priceCny: 980, priceHint: "约¥820–1,250", note: "现代舒适型海岛旅馆，房间宽敞且楼下自带高分咖啡餐吧", lat: 34.4648, lng: 133.9781 },
        { tier: "口碑精品", name: "Roka Ryokan Naoshima", query: "Naoshima Ryokan Roka, Naoshima, Japan", area: "本村古村落", priceCny: 3600, priceHint: "约¥3,000–4,500", note: "全套房皆带露天温泉风吕的当代艺术旅馆，融合青年艺术展与濑户内会席料理", lat: 34.4606, lng: 133.9974 },
        { tier: "传奇奢华", name: "Benesse House", query: "Benesse House, Naoshima, Japan", area: "直岛南岸海岬", priceCny: 4200, priceHint: "约¥3,400–6,500", note: "安藤忠雄设计的传奇美术馆酒店（Museum/Oval/Park/Beach），住客可独享深夜美术馆", lat: 34.4488, lng: 133.9879 }
      ]
    },
    food: {
      budgetText: "咖啡简餐与乌冬 ¥60–110 · 濑户内海鲜晚餐 ¥180–350",
      dishes: [
        { name: "濑户内海鲜盖饭与真鲷茶泡饭", price: "¥1,600–2,600 JPY", note: "当日渔获的濑户内海真鲷、章鱼与小沙丁鱼，肉质紧实清甜" },
        { name: "直岛海盐焦糖咖啡与手工甜点", price: "¥700–1,200 JPY", note: "古民居咖啡馆招牌，以直岛海盐提味的手工布丁、芝士蛋糕与手冲咖啡" },
        { name: "直岛咖喱与炸鸡定食", price: "¥1,100–1,600 JPY", note: "骑行环岛午间最受欢迎的能量餐，浓郁慢炖洋葱香料咖喱配本地米饭" }
      ],
      spots: [
        { name: "Cafe Konichiwa", query: "Cafe Konichiwa, Naoshima, Japan", type: "本村海景网红咖啡馆", price: "人均¥85–130", priceCny: 105, note: "直面濑户内海的木屋咖啡馆，招牌直岛咖喱饭与海盐焦糖拿铁极受欢迎", lat: 34.4622, lng: 133.9979 },
        { name: "Naka-Oku", query: "Naka-Oku, Naoshima, Japan", type: "百年古民居咖喱餐厅", price: "人均¥95–150", priceCny: 120, note: "藏身本村幽静小巷的百年老宅，蛋包饭与鸡肉咖喱人气极高，晚餐需预约", lat: 34.4596, lng: 133.9958 },
        { name: "Shioya Diner", query: "Shioya Diner, Naoshima, Japan", type: "宫浦港美式复古餐吧", price: "人均¥80–130", priceCny: 105, note: "码头附近难得营业至较晚的洋食汉堡与啤酒屋，氛围轻松", lat: 34.4636, lng: 133.9776 },
        { name: "Issen Restaurant", query: "Benesse House Issen, Naoshima, Japan", type: "倍乐生之家日料餐厅", price: "人均¥280–450", priceCny: 360, note: "位于倍乐生之家内，精选濑户内应季海产与赞岐食材的精致会席料理", lat: 34.4486, lng: 133.9882 }
      ],
      tip: "直岛周一多数美术馆闭馆，且岛上餐厅晚间座位极少、极易客满，务必提前数日预约晚餐；地中美术馆门票需严格按官网预约时段入场。"
    }
  },

  bern: {
    stay: {
      districts: [
        { name: "阿勒河弯老城核心 (Altstadt)", tag: "首推 · 世界遗产拱廊", why: "6 公里中世纪有顶拱廊、钟楼、爱因斯坦故居与大教堂全在门外，步行雨雪无忧。" },
        { name: "火车站与联邦广场周边 (Bahnhof & Bundesplatz)", tag: "高效交通枢纽", why: "瑞士铁路黄金节点，1 小时直达因特拉肯与苏黎世，商旅酒店与超市最密集。" },
        { name: "基尔兴费尔德使馆区 (Kirchenfeld)", tag: "绿荫静谧博物馆区", why: "过基尔兴费尔德桥即达，靠近伯尔尼历史博物馆与阿勒河谷，安静高雅。" }
      ],
      avoid: "城西工业郊区往返老城需多次换乘电车，入住伯尔尼市区酒店均赠送 Bern Ticket 全城免费公交卡，务必优先选老城或火车站圈。",
      priceTiers: { budget: "¥750–1,250/晚", mid: "¥1,650–2,800/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Bern Backpackers Hotel Glocke", query: "Bern Backpackers Hotel Glocke, Bern, Switzerland", area: "老城钟楼旁", priceCny: 680, priceHint: "约¥520–880", note: "地处老城中心拱廊街，步行 2 分钟至钟楼，干净有序的瑞士标杆青旅", lat: 46.9484, lng: 7.4508 },
        { tier: "舒适/连锁", name: "Hotel Bristol Bern", query: "Hotel Bristol Bern, Bern, Switzerland", area: "火车站东侧", priceCny: 1850, priceHint: "约¥1,550–2,300", note: "步行 3 分钟达中央火车站与老城入口，现代英伦风舒适四星", lat: 46.9491, lng: 7.4426 },
        { tier: "口碑精品", name: "Hotel Bären am Bundesplatz", query: "Hotel Baren am Bundesplatz, Bern, Switzerland", area: "联邦广场旁", priceCny: 2150, priceHint: "约¥1,800–2,700", note: "紧邻瑞士联邦宫，设计明快、早餐丰盛，步行逛老城零距离", lat: 46.9476, lng: 7.4438 },
        { tier: "传奇奢华", name: "Bellevue Palace Bern", query: "Bellevue Palace Bern, Bern, Switzerland", area: "联邦宫旁悬崖露台", priceCny: 4900, priceHint: "约¥4,200+", note: "瑞士联邦政府官方国宾馆，露台俯瞰阿勒河弯与伯尔尼阿尔卑斯雪峰", lat: 46.9467, lng: 7.4468 }
      ]
    },
    food: {
      budgetText: "超市熟食与简餐 ¥110–180 · 传统瑞餐正餐 ¥320–550",
      dishes: [
        { name: "伯尔尼拼盘 (Berner Platte)", price: "CHF 38–48", note: "丰盛的传统肉食大餐：烟熏猪肋排、牛舌、香肠配酸菜、青豆与煮土豆" },
        { name: "金黄土豆丝煎饼 (Rösti)", price: "CHF 22–32", note: "瑞士德语区灵魂主食，刨丝土豆慢煎至外焦里嫩，常盖融化格鲁耶尔奶酪与煎蛋" },
        { name: "奶酪火锅 (Käsefondue)", price: "CHF 30–38/人", note: "格鲁耶尔与艾门塔尔奶酪加白葡萄酒、樱桃白兰地融煮，蘸酥脆面包块吃" }
      ],
      spots: [
        { name: "Kornhauskeller", query: "Kornhauskeller, Bern, Switzerland", type: "18 世纪巴洛克粮仓地窖", price: "人均¥360–520", priceCny: 440, note: "全城最震撼的穹顶壁画地下大厅，供应精致伯尔尼传统菜与意式料理", lat: 46.9488, lng: 7.4472 },
        { name: "Altes Tramdepot", query: "Altes Tramdepot, Bern, Switzerland", type: "熊苑旁自酿啤酒馆", price: "人均¥240–360", priceCny: 300, note: "老电车库改建的人气酿酒厂餐厅，俯瞰阿勒河与老城全景，土豆饼与鲜啤绝佳", lat: 46.9481, lng: 7.4596 },
        { name: "Restaurant Rosengarten", query: "Restaurant Rosengarten, Bern, Switzerland", type: "玫瑰园全景山顶餐厅", price: "人均¥280–420", priceCny: 350, note: "坐拥伯尔尼老城明信片级制高点视野，露台早午餐与日落晚餐人气极高", lat: 46.9522, lng: 7.4601 },
        { name: "Lötschberg", query: "Lotschberg, Bern, Switzerland", type: "正宗瑞士奶酪酒馆", price: "人均¥260–380", priceCny: 320, note: "老城内口碑极稳的瑞士本土餐馆，专注高品质奶酪火锅、烤奶酪与瑞士葡萄酒", lat: 46.9489, lng: 7.4452 }
      ],
      tip: "伯尔尼老城街头有百余座文艺复兴彩绘喷泉，流出的阿尔卑斯山泉水均可直接饮用；夏季可在阿勒河与本地人一起体验顺流漂浮游泳。"
    }
  },

  zagreb: {
    stay: {
      districts: [
        { name: "下城与耶拉契奇广场 (Donji Grad)", tag: "首推 · 奥匈大道核心", why: "马蹄形绿色公园带、主广场与电车枢纽交汇，精品酒店与露天咖啡街出门即达。" },
        { name: "上城与特卡尔契奇街 (Gornji Grad & Tkalčićeva)", tag: "中世纪古城夜生活", why: "圣马可教堂彩色屋顶、石门与失恋博物馆近在咫尺，入夜酒吧街热闹温馨。" },
        { name: "中央火车站与托米斯拉夫广场 (Glavni Kolodvor)", tag: "典雅古典酒店带", why: "奥匈帝国风貌广场与艺术馆正对，去长途汽车站乘车游十六湖极为方便。" }
      ],
      avoid: "萨瓦河以南的新萨格勒布 (Novi Zagreb) 主要是大型住宅区，虽房价低但距老城景点较远。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥680–1,320/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Swanky Mint Hostel", query: "Swanky Mint Hostel, Zagreb, Croatia", area: "伊利卡主街内院", priceCny: 260, priceHint: "约¥190–360", note: "19 世纪老干洗厂改建的获奖设计青旅，带露台泳池与人气精酿酒吧", lat: 45.8131, lng: 15.9688 },
        { tier: "舒适/连锁", name: "Canopy by Hilton Zagreb City Centre", query: "Canopy by Hilton Zagreb City Centre, Zagreb, Croatia", area: "布拉尼米尔中心", priceCny: 1080, priceHint: "约¥880–1,400", note: "融入本地工业遗产美学的希尔顿生活方式酒店，步行 5 分钟至火车站", lat: 45.8058, lng: 15.9838 },
        { tier: "口碑精品", name: "Hotel Jägerhorn", query: "Hotel Jagerhorn, Zagreb, Croatia", area: "伊利卡老城通道", priceCny: 1180, priceHint: "约¥950–1,500", note: "1827 年开业的萨格勒布最古老酒店，秘境花园咖啡厅直通上城缆车", lat: 45.8132, lng: 15.9739 },
        { tier: "传奇奢华", name: "Esplanade Zagreb Hotel", query: "Esplanade Zagreb Hotel, Zagreb, Croatia", area: "中央火车站西侧", priceCny: 2250, priceHint: "约¥1,850–3,000", note: "1925 年为东方快车乘客兴建的装饰艺术传奇宫殿，Zinfandel's 餐厅冠绝全城", lat: 45.8051, lng: 15.9756 }
      ]
    },
    food: {
      budgetText: "多拉克市集与烤肉卷 ¥45–85 · 克罗地亚酒馆正餐 ¥150–260",
      dishes: [
        { name: "焗奶酪面皮卷 (Zagrebački Štrukli)", price: "€9–14", note: "萨格勒布灵魂名菜：薄面皮卷入新鲜农家干酪与酸奶油烤至金黄冒泡，咸甜皆有" },
        { name: "萨格勒布芝士火腿炸牛排 (Zagrebački Odrezak)", price: "€16–22", note: "小牛肉排夹火腿与融化奶酪裹面包糠炸酥，类似蓝带猪排的本地豪爽版" },
        { name: "巴尔干炭烤肉肠配红椒酱 (Ćevapi)", price: "€8–12", note: "炭烤牛羊肉小肠塞进松软烤大饼，配 Ajvar 烤甜椒酱与生洋葱丁" }
      ],
      spots: [
        { name: "La Štruk", query: "La Struk, Zagreb, Croatia", type: "人气奶酪面卷专营店", price: "人均¥70–110", priceCny: 90, note: "藏于老城迷人庭院，专做松露、蓝莓、蜂蜜核桃与经典咸味 Štrukli，现点现烤", lat: 45.8148, lng: 15.9776 },
        { name: "Vinodol", query: "Vinodol, Zagreb, Croatia", type: "老牌传统克罗地亚名馆", price: "人均¥190–290", priceCny: 240, note: "下城百年拱廊院落内的标杆餐厅，慢烤羊膝、亚得里亚海鲜与本地佳酿皆稳健", lat: 45.8118, lng: 15.9752 },
        { name: "Dolac Market", query: "Dolac Market, Zagreb, Croatia", type: "红伞露天大市集", price: "人均¥35–70", priceCny: 50, note: "“萨格勒布之胃”，清晨满广场标志性红阳伞下售卖鲜果、手工奶酪与蜂蜜", lat: 45.8138, lng: 15.9772 },
        { name: "Otto & Frank", query: "Otto & Frank, Zagreb, Croatia", type: "特卡尔契奇街人气餐酒馆", price: "人均¥130–200", priceCny: 165, note: "萨格勒布早午餐与晚餐人气王，创意汉堡、炖牛肉与克罗地亚精酿口碑极佳", lat: 45.8152, lng: 15.9768 }
      ],
      tip: "萨格勒布人极爱周六上午的“Špica”咖啡社交仪式，坐在主广场周边的露天咖啡馆晒太阳看街景是最地道的打开方式；前往十六湖可从 Autobusni Kolodvor 乘早班大巴。"
    }
  },

  wroclaw: {
    stay: {
      districts: [
        { name: "老城中央集市广场 (Rynek & Stare Miasto)", tag: "首推 · 彩色山墙核心", why: "欧洲最美中世纪广场之一就在窗下，寻访街头小矮人铜像与晚间逛吃全靠步行。" },
        { name: "奥得河座堂岛周边 (Ostrów Tumski)", tag: "煤气灯浪漫历史感", why: "弗罗茨瓦夫最古老的发源地，每晚黄昏有专人手点 100 多盏复古煤气路灯，极其宁静。" },
        { name: "四教派文艺区 (Dzielnica Czterech Wyznań)", tag: "潮流餐酒与设计民宿", why: "距主广场步行 5 分钟，霓虹庭院、独立咖啡馆与文艺精品酒店林立。" }
      ],
      avoid: "城南及机场周边住宅新区离奥得河老城较远，弗罗茨瓦夫精华全在护城河环线内，建议住进老城圈。",
      priceTiers: { budget: "¥240–450/晚", mid: "¥580–1,180/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Grampa's Hostel", query: "Grampa's Hostel, Wroclaw, Poland", area: "奥得河北岸近座堂岛", priceCny: 210, priceHint: "约¥150–290", note: "波兰常年高分口碑青旅，氛围温暖有设计感，步行过桥即达座堂岛与老城", lat: 51.1168, lng: 17.0398 },
        { tier: "舒适/连锁", name: "PURO Wrocław Stare Miasto", query: "PURO Wroclaw Stare Miasto, Wroclaw, Poland", area: "四教派文艺区", priceCny: 780, priceHint: "约¥620–1,020", note: "波兰本土顶尖设计连锁酒店，免费咖啡茶饮、智能客控与私密花园极受好评", lat: 51.1088, lng: 17.0268 },
        { tier: "口碑精品", name: "Art Hotel Wrocław", query: "Art Hotel Wroclaw, Wroclaw, Poland", area: "老城主广场北侧", priceCny: 980, priceHint: "约¥800–1,280", note: "16 世纪文艺复兴联排宅邸改建，手绘木梁与古典家具韵味十足，步行 3 分钟至广场", lat: 51.1119, lng: 17.0318 },
        { tier: "传奇奢华", name: "The Bridge Wrocław MGallery", query: "The Bridge Wroclaw MGallery, Wroclaw, Poland", area: "座堂岛核心", priceCny: 1680, priceHint: "约¥1,350–2,200", note: "雅高美憬阁旗下奢华名宿，坐落于历史座堂岛上，极简现代与哥特红砖教堂相映成趣", lat: 51.1154, lng: 17.0442 }
      ]
    },
    food: {
      budgetText: "牛奶吧与饺子 ¥35–65 · 波兰传统正餐 ¥110–210",
      dishes: [
        { name: "波兰手工饺子 (Pierogi)", price: "28–42 PLN", note: "经典奶酪洋葱土豆馅 (Ruskie)、慢炖鸭肉馅与野山菌酸菜馅，油煎焦脆更香" },
        { name: "酸裸麦黑面包碗浓汤 (Żurek)", price: "24–35 PLN", note: "发酵裸麦酸汤配波兰白香肠、熏培根与水煮蛋，盛在挖空的脆皮圆面包里" },
        { name: "西里西亚土豆丸子炖牛肉 (Kluski Śląskie)", price: "48–68 PLN", note: "带小凹窝的软糯土豆淀粉丸子，盛满浓郁红酒炖牛肉汁与烩紫甘蓝" }
      ],
      spots: [
        { name: "Konspira", query: "Konspira, Wroclaw, Poland", type: "团结工会主题口碑波兰菜", price: "人均¥110–170", priceCny: 140, note: "充满 1980 年代历史情怀的人气名馆，炸猪排、酸汤与手工饺子分量惊人", lat: 51.1095, lng: 17.0289 },
        { name: "Pierogarnia Stary Młyn", query: "Pierogarnia Stary Mlyn, Wroclaw, Poland", type: "老城最火手工饺子馆", price: "人均¥75–120", priceCny: 98, note: "主广场北侧人气名店，主打烤箱烘焙酥皮饺与传统水煮饺，口味多达几十种", lat: 51.1107, lng: 17.0312 },
        { name: "Bar Mleczny Miś", query: "Bar Mleczny Mis, Wroclaw, Poland", type: "国民怀旧牛奶吧", price: "人均¥25–45", priceCny: 35, note: "大学区旁的国营风平价食堂，几十块人民币就能吃齐地道红菜汤、肉丸与饺子", lat: 51.1126, lng: 17.0342 },
        { name: "Piwnica Świdnicka", query: "Piwnica Swidnicka, Wroclaw, Poland", type: "1273 年欧洲最古老地窖餐馆", price: "人均¥150–240", priceCny: 195, note: "藏于哥特市政厅地下室的传奇名店，肖邦与歌德曾光顾，自酿啤酒与烤鸭出色", lat: 51.1096, lng: 17.0322 }
      ],
      tip: "老城街头藏有超过 600 个形态各异的小矮人铜像 (Krasnale)，可以在游客中心买张地图边逛边收集；日落时分记得去座堂岛看穿黑斗篷的点灯人手点煤气路灯。"
    }
  },

  dushanbe: {
    stay: {
      districts: [
        { name: "鲁达基大道核心区 (Rudaki Avenue)", tag: "首推 · 绿荫礼仪中轴", why: "索莫尼广场、国家博物馆、鲁达基公园与顶级茶馆餐馆沿林荫大道排布，步行安全舒适。" },
        { name: "伊斯莫伊尔索莫尼湖滨 (Ismoil Somoni)", tag: "高端国际酒店带", why: "靠近少年湖公园与希尔顿、凯悦等国际五星酒店，环境开阔现代。" },
        { name: "艾尼大街与歌剧院周边 (Ayni Street)", tag: "商旅与美食便利", why: "靠近火车站与老牌商旅酒店，周边中亚烤肉馆与俄式面包房密集。" }
      ],
      avoid: "城郊远端集市带夜间灯光较暗且语言沟通不便，建议住在鲁达基大道两侧 2 公里核心圈。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥520–1,050/晚", luxury: "¥1,450+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Green House Hostel", query: "Green House Hostel, Dushanbe, Tajikistan", area: "城东安静街区", priceCny: 140, priceHint: "约¥100–200", note: "帕米尔公路摩旅与背包客公认的集结大本营，提供拼车信息、干净整洁且带泳池", lat: 38.5678, lng: 68.8142 },
        { tier: "舒适/连锁", name: "Hilton Dushanbe", query: "Hilton Dushanbe, Dushanbe, Tajikistan", area: "艾尼大街", priceCny: 1080, priceHint: "约¥880–1,380", note: "距机场仅 10 分钟车程的现代五星，带室内恒温泳池与可靠西餐早餐厅", lat: 38.5624, lng: 68.8092 },
        { tier: "口碑精品", name: "Dushanbe Serena Hotel", query: "Dushanbe Serena Hotel, Dushanbe, Tajikistan", area: "鲁达基大道南段", priceCny: 1280, priceHint: "约¥1,050–1,650", note: "阿迦汗旗下融合塔吉克雕花美学的精品五星，服务细腻、安保严格", lat: 38.5642, lng: 68.7958 },
        { tier: "传奇奢华", name: "Hyatt Regency Dushanbe", query: "Hyatt Regency Dushanbe, Dushanbe, Tajikistan", area: "少年湖畔", priceCny: 1650, priceHint: "约¥1,350–2,150", note: "杜尚别标杆级湖景奢华酒店，宽敞客房与水疗中心是帕米尔探险前后的休整天堂", lat: 38.5798, lng: 68.7746 }
      ]
    },
    food: {
      budgetText: "路边抓饭与烤包子 ¥25–50 · 雕花茶馆正餐 ¥80–150",
      dishes: [
        { name: "塔吉克酸奶撕饼烩肉 (Qurutob)", price: "45–75 TJS", note: "塔吉克国菜：酥脆油馕撕块浸泡温热咸酸奶酪汁，铺满炒洋葱、番茄、香菜与嫩牛肉" },
        { name: "杜尚别手抓饭 (Osh / Plov)", price: "35–60 TJS", note: "传统大铁锅慢焖黄胡萝卜、鹰嘴豆、大蒜头与羊肉，撒上石榴籽解腻" },
        { name: "烤羊肉包子 (Sambusa)", price: "8–15 TJS/个", note: "馕坑现烤的酥皮羊肉洋葱大包子，汁水充盈，街头最香的便携碳水" }
      ],
      spots: [
        { name: "Chaykhona Rohat", query: "Chaykhona Rohat, Dushanbe, Tajikistan", type: "1958 年传奇彩绘茶馆", price: "人均¥65–110", priceCny: 88, note: "杜尚别地标级苏式彩绘天花板露天茶馆，喝绿茶吃手抓饭与烤串极具中亚风情", lat: 38.5754, lng: 68.7868 },
        { name: "Qurutobkhona Olim", query: "Qurutobkhona Olim, Dushanbe, Tajikistan", type: "本地人气酸奶烩饼名店", price: "人均¥45–75", priceCny: 60, note: "专攻塔吉克国菜 Qurutob 的口碑老店，木盆端上桌手抓或勺舀极过瘾", lat: 38.5832, lng: 68.7842 },
        { name: "Traktir", query: "Traktir, Dushanbe, Tajikistan", type: "俄式与高加索风味酒馆", price: "人均¥95–155", priceCny: 125, note: "帕米尔归来犒劳胃口的好去处，罗宋汤、基辅炸鸡与炭烤肉串水准稳定", lat: 38.5712, lng: 68.7915 },
        { name: "Mehrgon Market", query: "Mehrgon Market, Dushanbe, Tajikistan", type: "宫殿级现代大巴扎", price: "人均¥30–60", priceCny: 45, note: "宏伟的丝路宫殿式农贸市场，盛产香甜干果、核桃、甜瓜与新鲜烤馕", lat: 38.6062, lng: 68.7938 }
      ],
      tip: "若计划从杜尚别出发走帕米尔公路前往霍罗格，需提前办好 GBAO 戈尔诺-巴达赫尚自治州通行证；在杜尚别打车可使用 Rakhsh Taxi 等本地网约车软件。"
    }
  },

  ilulissat: {
    stay: {
      districts: [
        { name: "迪斯科湾北岸悬崖 (North Coast / Icefjord View)", tag: "首推 · 窗外巨型冰山", why: "直面世界遗产伊卢利萨特冰峡湾出海口，躺在床上看午夜阳光照耀百米冰山漂浮。" },
        { name: "伊卢利萨特镇中心 (Town Center / Harbor)", tag: "出海与餐饮最便", why: "步行可达港口游船码头、教堂、超市与餐厅，无需在冰雪中长距离爬坡。" },
        { name: "冰峡湾步道起点南侧 (Sermermiut Trailhead)", tag: "徒步与极光静谧区", why: "远离镇区光污染，清晨与黄昏步行即达木栈道俯瞰巨冰墙与冰河入海。" }
      ],
      avoid: "格陵兰旺季（6–9 月午夜太阳与 2–3 月极光狗拉雪橇）全镇房源极度紧张，切勿临时到店找房，至少提前 3–6 个月锁定。",
      priceTiers: { budget: "¥850–1,450/晚", mid: "¥1,850–3,200/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ilulissat Hostel", query: "Ilulissat Hostel, Ilulissat, Greenland", area: "镇中心南侧", priceCny: 980, priceHint: "约¥780–1,350", note: "极地难得的干净温馨平价旅舍，共用厨房设施齐全，可自己买北极甜虾烹煮", lat: 69.2164, lng: -51.1018 },
        { tier: "舒适/连锁", name: "Hotel Hvide Falk", query: "Hotel Hvide Falk, Ilulissat, Greenland", area: "海湾中心坡地", priceCny: 2150, priceHint: "约¥1,750–2,800", note: "老牌格陵兰观景酒店，直面迪斯科湾浮冰群，餐厅供应北极海鲜自助", lat: 69.2189, lng: -51.1032 },
        { tier: "口碑精品", name: "Hotel Icefiord", query: "Hotel Icefiord, Ilulissat, Greenland", area: "海岸一线", priceCny: 2680, priceHint: "约¥2,200–3,500", note: "所有客房均面向迪斯科湾，翻新后的北欧极简落地窗直对巨型冰山", lat: 69.2135, lng: -51.1088 },
        { tier: "传奇奢华", name: "Hotel Arctic", query: "Hotel Arctic, Ilulissat, Greenland", area: "冰峡湾悬崖北端", priceCny: 3650, priceHint: "约¥2,900–5,200", note: "世界最北端的四星级旗舰酒店，独创悬崖铝制冰屋套房 (Igloo Lodge) 与全镇顶级餐厅", lat: 69.2248, lng: -51.0976 }
      ]
    },
    food: {
      budgetText: "超市自炊与咖啡简餐 ¥140–240 · 北极风味正餐 ¥360–680",
      dishes: [
        { name: "格陵兰大比目鱼与北极甜虾 (Greenland Halibut & Prawns)", price: "DKK 220–340", note: "迪斯科湾冰冷海域现捕，肉质雪白肥嫩，配香草黄油或直接白灼鲜甜至极" },
        { name: "慢炖麝牛肉与驯鹿排 (Musk Ox & Reindeer)", price: "DKK 280–420", note: "格陵兰陆地珍馐，麝牛肉质紧实微带野味，配北极浆果酱与根茎烤蔬" },
        { name: "格陵兰传统海鲜鱼汤 (Suaasat)", price: "DKK 140–210", note: "因纽特传统浓汤，以海产或陆地肉类配土豆、洋葱与大麦慢熬，极地暖身佳品" }
      ],
      spots: [
        { name: "Restaurant Ulo", query: "Restaurant Ulo Hotel Arctic, Ilulissat, Greenland", type: "北极圈殿堂级精致餐厅", price: "人均¥520–850", priceCny: 680, note: "位于 Hotel Arctic 内，以新北欧技法演绎格陵兰雪蟹、比目鱼与麝牛，落地窗直面冰山", lat: 69.2249, lng: -51.0974 },
        { name: "Inuit Café", query: "Inuit Cafe, Ilulissat, Greenland", type: "镇中心温暖人气餐馆", price: "人均¥190–320", priceCny: 255, note: "镇内最受欢迎的休闲餐吧，麝牛肉汉堡、格陵兰鱼汤与意面水准稳健", lat: 69.2186, lng: -51.1011 },
        { name: "Restaurant Mamartut", query: "Restaurant Mamartut, Ilulissat, Greenland", type: "本地口碑创意格陵兰菜", price: "人均¥360–560", priceCny: 460, note: "主厨严选本地应季食材，烤驯鹿肉、烟熏鲸肉拼盘与比目鱼口碑极佳", lat: 69.2162, lng: -51.0968 },
        { name: "Café Iluliaq", query: "Cafe Iluliaq, Ilulissat, Greenland", type: "温馨海湾咖啡甜品屋", price: "人均¥95–160", priceCny: 125, note: "徒步冰峡湾归来喝热巧克力、吃现烤丹麦酥与三明治的歇脚好去处", lat: 69.2192, lng: -51.0998 }
      ],
      tip: "小镇有大型 Pisiffik 与 Brugseni 超市，可买到极便宜的新鲜北极甜虾；切勿随意靠近或抚摸镇外的格陵兰雪橇犬（它们属于工作犬而非宠物狗）；冰山游船务必提前预订。"
    }
  },

  anchorage: {
    stay: {
      districts: [
        { name: "市中心核心区 (Downtown Anchorage)", tag: "首推 · 铁路与步行核心", why: "阿拉斯加铁路总站、库克船长纪念碑、海岸步道与口碑餐厅集中，无车也能轻松起程。" },
        { name: "中城商业区 (Midtown)", tag: "自驾高性价比", why: "距机场与市中心均约 10 分钟车程，免费停车、品牌连锁酒店与大型户外装备店密集。" },
        { name: "胡德湖水上飞机基地 (Lake Hood / Spenard)", tag: "航空迷与转机首选", why: "世界最繁忙的水上飞机基地旁，起飞去卡特迈看棕熊捕鲑鱼极为便利。" }
      ],
      avoid: "东侧 Fairview 与 Mountain View 部分街区夜间治安偏弱，住宿建议集中在 4th–9th Ave 市中心西段或 Midtown。",
      priceTiers: { budget: "¥750–1,300/晚", mid: "¥1,650–2,850/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Anchorage Downtown Hotel", query: "Anchorage Downtown Hotel, Anchorage, USA", area: "市中心 5th Ave 旁", priceCny: 880, priceHint: "约¥720–1,250", note: "步行可达市中心餐厅与铁路站，简洁干净、旺季性价比相对友好", lat: 61.2169, lng: -149.8938 },
        { tier: "舒适/连锁", name: "Hilton Anchorage", query: "Hilton Anchorage, Anchorage, USA", area: "市中心核心", priceCny: 1980, priceHint: "约¥1,550–2,800", note: "步行 5 分钟至阿拉斯加铁路站，视野可眺望库克湾与楚加奇山脉", lat: 61.2196, lng: -149.8886 },
        { tier: "口碑精品", name: "The Lakefront Anchorage", query: "The Lakefront Anchorage, Anchorage, USA", area: "胡德湖畔", priceCny: 1850, priceHint: "约¥1,450–2,500", note: "木屋狩猎风格地标酒店，后院甲板直接看水上飞机在斯佩纳德湖面起降", lat: 61.1816, lng: -149.9562 },
        { tier: "传奇奢华", name: "The Hotel Captain Cook", query: "The Hotel Captain Cook, Anchorage, USA", area: "市中心 4th Ave 西端", priceCny: 2850, priceHint: "约¥2,300–4,200", note: "阿拉斯加最具历史声望的独立奢华地标，顶层 Crow's Nest 餐厅俯瞰雪山与海湾", lat: 61.2178, lng: -149.9006 }
      ]
    },
    food: {
      budgetText: "驯鹿热狗与啤酒屋 ¥110–190 · 帝王蟹与鲑鱼正餐 ¥320–620",
      dishes: [
        { name: "阿拉斯加帝王蟹腿与雪蟹 (Alaskan King Crab)", price: "$55–95/磅", note: "冰冷白令海珍馐，清蒸蘸融化蒜香黄油，蟹肉饱满清甜弹牙" },
        { name: "野生帝王鲑与香煎大比目鱼 (Wild King Salmon & Halibut)", price: "$32–48", note: "阿拉斯加夏季当季鲜捕，雪松木板炭烤鲑鱼或啤酒面糊炸比目鱼柳极鲜嫩" },
        { name: "驯鹿肉香肠热狗 (Reindeer Sausage)", price: "$8–12", note: "安克雷奇街头标志性快餐，配焦糖炒洋葱与芥末酱，香气浓而不膻" }
      ],
      spots: [
        { name: "Moose's Tooth Pub & Pizzeria", query: "Moose's Tooth Pub & Pizzeria, Anchorage, USA", type: "全美闻名精酿披萨屋", price: "人均¥150–240", priceCny: 195, note: "阿拉斯加排队神话，自酿 Broken Tooth 精酿配驯鹿香肠披萨与海鲜披萨绝佳", lat: 61.1904, lng: -149.8688 },
        { name: "Simon & Seafort's Saloon & Grill", query: "Simon & Seafort's Saloon & Grill, Anchorage, USA", type: "库克湾海景老牌海鲜馆", price: "人均¥360–580", priceCny: 470, note: "1978 年开业的城市名片，帝王蟹、烤野生鲑鱼配库克湾落日与麦金利山远景", lat: 61.2183, lng: -149.9044 },
        { name: "Snow City Cafe", query: "Snow City Cafe, Anchorage, USA", type: "全城第一人气早午餐", price: "人均¥130–200", priceCny: 165, note: "市中心排队王，招牌帝王蟹肉班尼迪克蛋与驯鹿香肠煎蛋卷开启一天行程", lat: 61.2181, lng: -149.9032 },
        { name: "Glacier Brewhouse", query: "Glacier Brewhouse, Anchorage, USA", type: "市中心木火烤肉精酿馆", price: "人均¥240–380", priceCny: 310, note: "桤木炭火现烤阿拉斯加海鲜与牛排，配店内自酿精酿啤酒，晚餐务必预约", lat: 61.2175, lng: -149.8966 }
      ],
      tip: "阿拉斯加夏季（6–8 月）酒店与租车价格较冬季翻倍，务必提前数月预订；市中心租辆自行车骑行 Tony Knowles Coastal Trail 海岸步道常能偶遇野生驼鹿。"
    }
  },

  tainan: {
    stay: {
      districts: [
        { name: "中西区与国华街老城 (West Central District)", tag: "首推 · 美食古迹密度最高", why: "赤崁楼、神农街、国华街、保安路与林百货全在步行 10 分钟圈，出门即开吃。" },
        { name: "台南车站与成大周边 (East District)", tag: "铁路中转便利", why: "搭台铁直达台南站即可入住，周边咖啡馆与大学商圈安静整洁。" },
        { name: "安平老街与运河海滨 (Anping)", tag: "滨海古堡慢度假", why: "靠近安平古堡、树屋与渔光岛看日落，高端度假酒店与宽敞民宿选择多。" }
      ],
      avoid: "高铁台南站位于偏远的归仁区，务必转乘台铁沙仑线（约 25 分钟）进入台南市区入住，切勿住高铁站旁。",
      priceTiers: { budget: "¥240–480/晚", mid: "¥620–1,250/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "U.I.J Hotel & Hostel", query: "U.I.J Hotel & Hostel, Tainan, Taiwan", area: "中西区友爱街", priceCny: 420, priceHint: "约¥300–650", note: "黑胶唱片、24 小时书店与设计共享厨房兼具的亚洲顶流青旅兼设计旅馆", lat: 22.9912, lng: 120.2008 },
        { tier: "舒适/连锁", name: "Shangri-La Far Eastern Tainan", query: "Shangri-La Far Eastern Tainan, Tainan, Taiwan", area: "台南火车站后站", priceCny: 1180, priceHint: "约¥950–1,500", note: "台南第一高楼圆筒地标五星，交通极便，高空俯瞰全城、餐饮水准一流", lat: 22.9968, lng: 120.2141 },
        { tier: "口碑精品", name: "Silks Place Tainan", query: "Silks Place Tainan, Tainan, Taiwan", area: "中西区和意路", priceCny: 1480, priceHint: "约¥1,200–1,950", note: "融合儒风书院美学的晶英旗舰，楼下即新光三越与蓝晒图文创区，早餐供应现冲牛肉汤", lat: 22.9896, lng: 120.1986 },
        { tier: "高端度假", name: "Crowne Plaza Tainan", query: "Crowne Plaza Tainan, Tainan, Taiwan", area: "安平运河入海口", priceCny: 1350, priceHint: "约¥1,080–1,800", note: "安平港畔度假五星，挑高鱼篓天井震撼，看渔光岛日落与亲子泳池皆宜", lat: 22.9985, lng: 120.1552 }
      ]
    },
    food: {
      budgetText: "老街小吃巡礼 ¥40–90 · 老字号台菜正餐 ¥140–280",
      dishes: [
        { name: "现冲温体牛肉汤", price: "NT$120–180", note: "台南美食灵魂：当日屠宰温体黄牛肉片淋入滚烫牛骨蔬果清汤，粉嫩鲜甜配肉燥饭" },
        { name: "虱目鱼肚粥与咸粥", price: "NT$120–190", note: "肥美无刺虱目鱼肚搭配鲜蚵、蒜酥与芹菜熬煮的半汤饭，清鲜回甘" },
        { name: "碗粿、米糕与鳝鱼意面", price: "NT$50–150", note: "大火爆炒酸甜脆弹的生炒鳝鱼意面与淋满甜辣蒜蓉酱的古早味黑碗粿" }
      ],
      spots: [
        { name: "六千泓佐土产牛肉", query: "Liuqian Beef Soup, Tainan, Taiwan", type: "清晨排队温体牛传奇", price: "人均¥45–75", priceCny: 60, note: "海安路现象级老摊，头锅牛肉汤鲜甜醇厚；如不想凌晨排队可换文章或阿村牛肉汤", lat: 22.9899, lng: 120.1965 },
        { name: "阿霞饭店", query: "A-Sha Restaurant, Tainan, Taiwan", type: "60 年古早味台菜殿堂", price: "人均¥220–360", priceCny: 290, note: "台南宴客天花板，招牌红蟳米糕、乌鱼子与炭烤野生乌鱼腱功力深厚，务必提前订位", lat: 22.9936, lng: 120.2039 },
        { name: "阿明猪心冬粉", query: "A-Ming Pig Heart Vermicelli, Tainan, Taiwan", type: "米其林必比登宵夜名店", price: "人均¥45–80", priceCny: 62, note: "保安路人气神店，老板现切温体猪心隔水汆烫，脆嫩无腥，蒜头猪脚同样必点", lat: 22.9901, lng: 120.1972 },
        { name: "富盛号碗粿", query: "Fu Sheng Hao, Tainan, Taiwan", type: "永乐市场 70 年老铺", price: "人均¥20–35", priceCny: 28, note: "国华街永乐市场核心，老在来米蒸出绵密酱香黑碗粿，配一碗弹牙鱼羹绝配", lat: 22.9975, lng: 120.1984 },
        { name: "花园夜市", query: "Garden Night Market, Tainan, Taiwan", type: "南台湾最大人气夜市", price: "人均¥50–100", priceCny: 75, note: "每周四、六、日开市，数百摊位汇聚蚵仔煎、木瓜牛奶与麻油鸡，热闹非凡", lat: 23.0108, lng: 120.1998 }
      ],
      tip: "台南经典夜市口诀为“大大武花大武花”（周一二五大东、周三六武圣、周四六日花园）；全城小吃偏清甜口，建议每家只点一份分食，留胃口多刷几家老店。"
    }
  },

  kamakura: {
    stay: {
      districts: [
        { name: "镰仓站与小町通周边 (Kamakura Station)", tag: "首推 · 古都交通核心", why: "鹤冈八幡宫、小町通与江之电起点近在咫尺，早晚游览古刹避开东京一日游人潮。" },
        { name: "由比滨与长谷海滨 (Yuigahama & Hase)", tag: "海风慢生活与高德院", why: "紧邻镰仓大佛、长谷寺与沙滩，精品咖啡馆与海滨设计旅馆林立。" },
        { name: "七里滨与稻村崎 (Shichirigahama)", tag: "富士山与相模湾日落", why: "《灌篮高手》湘南海岸一线海景，晴日清晨与黄昏直面富士雪顶与江之岛。" }
      ],
      avoid: "镰仓晚间 20:00 后多数小店与景点即打烊，若偏好夜生活可当日往返东京；若想静享清晨无人的湘南海岸与竹林寺庙，强烈建议住一晚。",
      priceTiers: { budget: "¥380–720/晚", mid: "¥1,080–2,100/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "WeBase Kamakura", query: "WeBase Kamakura, Kamakura, Japan", area: "由比滨海滩旁", priceCny: 420, priceHint: "约¥320–580", note: "步行 3 分钟达海滩的高品质设计青旅兼酒店，配共享书廊与瑜伽空间", lat: 35.3118, lng: 139.5416 },
        { tier: "舒适/连锁", name: "Hotel Metropolitan Kamakura", query: "Hotel Metropolitan Kamakura, Kamakura, Japan", area: "镰仓站东口若宫大路", priceCny: 1380, priceHint: "约¥1,100–1,850", note: "JR 东日本旗下现代精品四星，步行 2 分钟至车站，一楼即无印良品与 Café&Meal MUJI", lat: 35.3196, lng: 139.5522 },
        { tier: "口碑精品", name: "Kamakura Prince Hotel", query: "Kamakura Prince Hotel, Kamakura, Japan", area: "七里滨山海坡地", priceCny: 1850, priceHint: "约¥1,450–2,600", note: "全海景客房俯瞰相模湾、江之岛与富士山，浪漫湘南海岸经典度假名宿", lat: 35.3054, lng: 139.5068 },
        { tier: "高端度假", name: "MALIBU HOTEL", query: "MALIBU HOTEL, Zushi, Kanagawa, Japan", area: "逗子游艇码头旁", priceCny: 3650, priceHint: "约¥2,900–5,200", note: "仅 11 间全套房的加州风海滨奢华隐居酒店，棕榈树、游艇港与富士山海景同框", lat: 35.2982, lng: 139.5528 }
      ]
    },
    food: {
      budgetText: "小町通小吃与咖喱 ¥60–110 · 海景早午餐与日料 ¥160–320",
      dishes: [
        { name: "湘南生吻仔鱼盖饭 (Shirasu-don)", price: "¥1,300–1,900 JPY", note: "相模湾当日捕捞的晶莹小银鱼，生熟双拼盖在热米饭上配姜蓉葱花（1–3 月禁渔期供熟鱼）" },
        { name: "镰仓欧风咖喱与本地蔬菜", price: "¥1,400–2,000 JPY", note: "镰仓极具人气的慢炖醇厚咖喱，搭配色彩缤纷的镰仓农贸市场时令蔬菜" },
        { name: "抹茶冰淇淋与鸽子黄油饼干 (Hato Sabure)", price: "¥500–1,200 JPY", note: "小町通现制分级浓抹茶义式冰激凌，伴手礼必买丰岛屋百年黄油鸽子酥" }
      ],
      spots: [
        { name: "Bills Shichirigahama", query: "Bills Shichirigahama, Kamakura, Japan", type: "湘南海景早午餐圣地", price: "人均¥160–240", priceCny: 200, note: "直面七里滨冲浪海滩的澳洲名店，招牌瑞可塔芝士松饼与炒蛋堪称世界第一早餐", lat: 35.3065, lng: 139.5096 },
        { name: "OXYMORON komachi", query: "OXYMORON komachi, Kamakura, Japan", type: "小町通人气和风咖喱", price: "人均¥110–160", priceCny: 135, note: "排队极长的网红小馆，招牌和风肉末咖喱堆满香菜葱花，配手工布丁极佳", lat: 35.3224, lng: 139.5528 },
        { name: "Kamasada", query: "Kamasada, Kamakura, Japan", type: "百年古民居怀石与釜饭", price: "人均¥220–380", priceCny: 300, note: "由比滨老牌精致日料，现焖吻仔鱼釜饭与应季湘南刺身雅致美味", lat: 35.3136, lng: 139.5468 },
        { name: "Coral Reef", query: "Coral Reef Main Store, Kamakura, Japan", type: "湘南海岸传奇咖喱屋", price: "人均¥130–190", priceCny: 160, note: "1972 年创立的度假风浓香咖喱名店，海鲜咖喱配大份蒜香炸土豆口碑极高", lat: 35.3061, lng: 139.5122 }
      ],
      tip: "买一张江之电一日券 (Noriorikun) 最适合串游镰仓、长谷、七里滨、镰仓高校前与江之岛；周末江之电极易拥挤，建议平日或清晨 9 点前错峰出行。"
    }
  },

  annecy: {
    stay: {
      districts: [
        { name: "安纳西运河老城 (Vieille Ville)", tag: "首推 · 阿尔卑斯威尼斯", why: "岛宫、恋爱桥与鲜花运河小巷环绕，晨雾与黄昏最如画，步行即达火车站与码头。" },
        { name: "阿尔比尼湖畔与东岸 (Albigny / Annecy-le-Vieux)", tag: "湖景奢华度假", why: "毗邻安纳西湖清澈碧水与草坪，帝国皇宫酒店与高尔夫度假村集中，适合慢度假。" },
        { name: "塔卢瓦尔湖湾 (Talloires)", tag: "米其林隐世湖村", why: "位于湖东南岸 13 公里处，背靠阿尔卑斯绝壁，是品尝顶级法餐与划船的世外桃源。" }
      ],
      avoid: "夏季 7–8 月与环湖骑行旺季老城停车位极其稀缺且昂贵，自驾游客建议订带私人车位的湖岸酒店。",
      priceTiers: { budget: "¥520–880/晚", mid: "¥1,250–2,350/晚", luxury: "¥3,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Annecy Hostel", query: "Annecy Hostel, Annecy, France", area: "运河老城核心", priceCny: 460, priceHint: "约¥350–620", note: "坐落于老城中心步行街，出门即见运河与集市，设施现代、适合独行背包客", lat: 45.8998, lng: 6.1258 },
        { tier: "舒适/连锁", name: "Novotel Annecy Centre", query: "Novotel Annecy Centre, Annecy, France", area: "安纳西火车站旁", priceCny: 1280, priceHint: "约¥1,020–1,680", note: "步行 3 分钟达火车站、8 分钟进老城，家庭房宽敞且交通无忧", lat: 45.9016, lng: 6.1218 },
        { tier: "口碑精品", name: "Hôtel du Palais de l'Isle", query: "Hotel du Palais de l'Isle, Annecy, France", area: "岛宫运河正畔", priceCny: 1750, priceHint: "约¥1,400–2,300", note: "18 世纪老城石宅改建，部分客房推窗即见标志性船形岛宫与鲜花运河", lat: 45.8986, lng: 6.1282 },
        { tier: "传奇奢华", name: "Impérial Palace", query: "Imperial Palace, Annecy, France", area: "安纳西湖北岸半岛", priceCny: 3250, priceHint: "约¥2,600–4,500", note: "1913 年美好年代湖滨宫殿地标，独享碧湖公园半岛与私人沙滩，视野绝美", lat: 45.9041, lng: 6.1442 }
      ]
    },
    food: {
      budgetText: "早市与可丽饼 ¥65–110 · 萨瓦奶酪正餐 ¥210–380",
      dishes: [
        { name: "萨瓦烤奶酪土豆培根焗锅 (Tartiflette)", price: "€20–26", note: "上萨瓦省灵魂硬菜：雷布洛雄软奶酪整块铺在煎土豆、洋葱与烟熏培根上烤至融化" },
        { name: "萨瓦白葡萄酒奶酪火锅 (Fondue Savoyarde)", price: "€24–30/人", note: "博福特、孔泰与阿邦当斯三种高山奶酪加萨瓦白葡萄酒慢融，蘸蒜香法棍吃" },
        { name: "安纳西湖烤白鲑鱼 (Féra du Lac d'Annecy)", price: "€26–35", note: "清冽冰川湖泊独产的鲜美淡水白鲑，黄油柠檬煎烤至皮脆肉嫩" }
      ],
      spots: [
        { name: "Le Fréti", query: "Le Freti, Annecy, France", type: "40 年传奇萨瓦奶酪馆", price: "人均¥220–320", priceCny: 270, note: "老城石巷内最地道的高山奶酪屋，热烤奶酪 Raclette 与萨瓦火锅香气扑鼻，务必预订", lat: 45.8993, lng: 6.1251 },
        { name: "L'Étage", query: "L'Etage, Annecy, France", type: "老城二楼口碑法餐", price: "人均¥210–310", priceCny: 260, note: "隐于老城二层的温馨小馆，土豆培根焗奶酪与安纳西湖鱼水准极稳", lat: 45.8991, lng: 6.1268 },
        { name: "Glacier des Alpes", query: "Glacier des Alpes, Annecy, France", type: "全城最火手工冰淇淋", price: "人均¥35–60", priceCny: 48, note: "老城运河边常年排长队的百年工艺冰屋，开心果、黑巧克力与阿尔卑斯蓝莓味必试", lat: 45.8989, lng: 6.1274 },
        { name: "Le Belvédère", query: "Le Belvedere, Annecy, France", type: "半山俯瞰碧湖精致餐厅", price: "人均¥350–520", priceCny: 435, note: "坐落于 Semnoz 山腰，拥有俯瞰安纳西湖与雪峰的绝佳露台，创意法餐精致考究", lat: 45.8878, lng: 6.1356 }
      ],
      tip: "每周二、五、日上午安纳西老城运河两岸举办大型露天农夫市集，可一站买齐萨瓦奶酪、山野蜂蜜与现烤面包；强烈推荐租辆单车沿西岸绿道环湖骑行。"
    }
  },

  nuremberg: {
    stay: {
      districts: [
        { name: "佩格尼茨河老城墙内 (Altstadt / St. Lorenz & St. Sebald)", tag: "首推 · 中世纪古堡步行圈", why: "皇帝堡、美泉、主集市广场、丢勒故居与红顶半木结构老屋全在城墙步行圈内。" },
        { name: "中央火车站与工匠广场 (Hauptbahnhof / Handwerkerhof)", tag: "铁路枢纽极便", why: "乘 ICE 高铁 1 小时达慕尼黑、半小时达班贝格，进出老城城门仅步程 3 分钟。" },
        { name: "古斯滕霍夫文艺区 (Gostenhof)", tag: "独立咖啡与高性价比", why: "老城西侧一墙之隔的潮流街区，复古小店、精酿酒吧与实惠精品酒店集中。" }
      ],
      avoid: "12 月圣诞集市 (Christkindlesmarkt) 与大型展会期间老城房价暴涨，若未提前预订可考虑坐地铁 10 分钟车程的菲尔特 (Fürth)。",
      priceTiers: { budget: "¥380–680/晚", mid: "¥880–1,680/晚", luxury: "¥2,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Five Reasons Hostel & Hotel", query: "Five Reasons Hostel & Hotel, Nuremberg, Germany", area: "老城南门旁", priceCny: 360, priceHint: "约¥280–480", note: "口碑极佳的现代设计青旅与经济房，步行 5 分钟达火车站与日耳曼国家博物馆", lat: 49.4486, lng: 11.0748 },
        { tier: "舒适/连锁", name: "Park Plaza Nuremberg", query: "Park Plaza Nuremberg, Nuremberg, Germany", area: "中央火车站正对", priceCny: 1150, priceHint: "约¥920–1,480", note: "融入阿尔布雷希特·丢勒艺术元素的时髦四星，地段无敌、隔音出色", lat: 49.4466, lng: 11.0806 },
        { tier: "口碑精品", name: "Sorat Hotel Saxx Nürnberg", query: "Sorat Hotel Saxx Nurnberg, Nuremberg, Germany", area: "主集市广场正面", priceCny: 1280, priceHint: "约¥1,020–1,680", note: "直面圣母教堂与圣诞集市核心广场，推窗即见美泉与广场节庆盛景", lat: 49.4541, lng: 11.0764 },
        { tier: "传奇奢华", name: "Le Méridien Grand Hotel Nürnberg", query: "Le Meridien Grand Hotel Nurnberg, Nuremberg, Germany", area: "火车站对面", priceCny: 1850, priceHint: "约¥1,500–2,400", note: "1896 年落成的新艺术派百年传奇大酒店，古典华贵与万豪现代服务兼具", lat: 49.4465, lng: 11.0816 }
      ]
    },
    food: {
      budgetText: "街头小烤肠包 ¥35–65 · 弗兰肯酒馆正餐 ¥150–260",
      dishes: [
        { name: "纽伦堡炭烤小香肠 (Nürnberger Rostbratwürste)", price: "€4–12", note: "欧盟原产地保护名肠，仅拇指粗细，山毛榉木炭现烤，街头夹面包“Drei im Weggla”最经典" },
        { name: "弗兰肯脆皮烤猪肩 (Fränkisches Schäufele)", price: "€19–25", note: "带骨猪肩肉慢烤至表皮如玻璃般酥脆、内里酥烂脱骨，配土豆丸子与黑啤酱汁" },
        { name: "纽伦堡香料姜饼 (Elisenlebkuchen)", price: "€3.5–8", note: "高比例榛子杏仁粉与肉桂丁香烘焙的软润姜饼，淋黑巧克力或糖霜，全德最负盛名" }
      ],
      spots: [
        { name: "Bratwursthäusle bei St. Sebald", query: "Bratwursthausle bei St. Sebald, Nuremberg, Germany", type: "1313 年传奇烤肠老馆", price: "人均¥140–210", priceCny: 175, note: "圣塞巴尔德教堂旁的百年锡盘烤肠店，山毛榉明火现烤配酸菜与土豆沙拉", lat: 49.4552, lng: 11.0768 },
        { name: "Zum Gulden Stern", query: "Zum Gulden Stern, Nuremberg, Germany", type: "1419 年世界最古老烤肠屋", price: "人均¥150–220", priceCny: 185, note: "拥有 600 年历史的半木结构小楼，氛围古朴温暖，烤小肠与本地生啤绝配", lat: 49.4508, lng: 11.0736 },
        { name: "Albrecht Dürer Stube", query: "Albrecht Durer Stube, Nuremberg, Germany", type: "皇帝堡下口碑弗兰肯菜", price: "人均¥170–250", priceCny: 210, note: "木质古风酒馆，全城公认最顶级的脆皮烤猪肩 Schäufele，建议提前预约", lat: 49.4566, lng: 11.0734 },
        { name: "Hausbrauerei Altstadthof", query: "Hausbrauerei Altstadthof, Nuremberg, Germany", type: "红啤自酿酒厂与酒馆", price: "人均¥140–210", priceCny: 175, note: "老城北侧百年地下岩石酒窖之上，独产纽伦堡传统有机红啤酒 (Rotbier) 与威士忌", lat: 49.4568, lng: 11.0748 }
      ],
      tip: "买纽伦堡姜饼认准高坚果含量的“Elisenlebkuchen”等级（推荐 Lebkuchen-Schmidt 或手工铺 Fraunholz）；对二战历史感兴趣的游客别忘了去城南的纽伦堡审判纪念馆。"
    }
  },

  gaziantep: {
    stay: {
      districts: [
        { name: "加济安泰普城堡与老巴扎 (Kalealtı & Bey Mahallesi)", tag: "首推 · 美食与石宅核心", why: "铜匠集市、开心果巴克拉瓦百年老店与烤肉名馆全在步行 10 分钟圈，出门即吃遍联合国美食之都。" },
        { name: "泽乌玛马赛克博物馆周边 (Mithatpaşa / Şehitkamil)", tag: "现代五星酒店带", why: "靠近世界最大的罗马马赛克博物馆，诺富特、希尔顿等现代酒店集中，设施崭新。" },
        { name: "伊布拉欣利新区 (İbrahimli)", tag: "宽敞时髦居住区", why: "新兴中产社区，现代精品咖啡馆、甜品店与自驾友好酒店多。" }
      ],
      avoid: "加济安泰普主刷美食与老城石巷，尽量住在城堡老城或马赛克博物馆步行/短打车圈内，避开城东工业区。",
      priceTiers: { budget: "¥200–380/晚", mid: "¥480–920/晚", luxury: "¥1,350+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hampton by Hilton Gaziantep", query: "Hampton by Hilton Gaziantep, Gaziantep, Turkey", area: "市中心马赛克博物馆南侧", priceCny: 460, priceHint: "约¥380–580", note: "干净标准的希尔顿欢朋，含土式热早，打车 5 分钟直达老城吃烤肉", lat: 37.0706, lng: 37.3812 },
        { tier: "舒适/连锁", name: "Novotel Gaziantep", query: "Novotel Gaziantep, Gaziantep, Turkey", area: "市中心商务区", priceCny: 680, priceHint: "约¥540–860", note: "雅高旗下舒适四星，配户外泳池，步行至老城城堡约 15 分钟", lat: 37.0715, lng: 37.3792 },
        { tier: "口碑精品", name: "Hışvahan Hotel", query: "Hisvahan Hotel, Gaziantep, Turkey", area: "城堡脚下历史驿站", priceCny: 1080, priceHint: "约¥880–1,400", note: "16 世纪奥斯曼商队驿站石砌古宅改造的精品名宿，中庭餐厅本身就是全城名店", lat: 37.0652, lng: 37.3834 },
        { tier: "传奇奢华", name: "Tugcan Hotel", query: "Tugcan Hotel, Gaziantep, Turkey", area: "市中心核心大道", priceCny: 1180, priceHint: "约¥950–1,500", note: "本地声誉极高的老牌豪华五星，服务热情、泳池水疗与自助早餐水准出众", lat: 37.0694, lng: 37.3754 }
      ]
    },
    food: {
      budgetText: "早汤与薄饼 ¥30–60 · 烤肉与果仁蜜饼 ¥90–180",
      dishes: [
        { name: "安泰普开心果果仁蜜饼 (Gaziantep Baklavası)", price: "₺220–350/份", note: "全土耳其公认天花板，40 层薄酥皮夹满翠绿安泰普新季开心果碎，清甜酥脆不齁" },
        { name: "清晨蒜辣羊脖肉汤泡饭 (Beyran Çorbası)", price: "₺220–320", note: "加济安泰普硬核早餐：慢炖 12 小时手撕羊脖肉配米饭、羊骨浓汤、红椒油与大蒜大火沸煮" },
        { name: "茄子烤肉串与开心果烤肉 (Patlıcan Kebabı & Ali Nazik)", price: "₺320–480", note: "炭烤烟熏茄子泥拌蒜香酸奶盖上嫩羊肉块 (Ali Nazik)，风味浓郁层次惊人" }
      ],
      spots: [
        { name: "İmam Çağdaş", query: "Imam Cagdas, Gaziantep, Turkey", type: "1887 年美食殿堂", price: "人均¥120–190", priceCny: 155, note: "全城最具传奇色彩的百年老字号，Ali Nazik 茄泥酸奶烤肉与开心果巴克拉瓦皆为标杆", lat: 37.0636, lng: 37.3862 },
        { name: "Metanet Lokantası", query: "Metanet Lokantasi, Gaziantep, Turkey", type: "1976 年 Beyran 早餐传奇", price: "人均¥65–105", priceCny: 85, note: "清晨 6 点即排队的羊汤名店，一碗滚烫鲜辣的 Beyran 配现烤辣肉薄饼 Lahmacun 极震撼", lat: 37.0628, lng: 37.3854 },
        { name: "Koçak Baklava", query: "Kocak Baklava, Gaziantep, Turkey", type: "本地人最推崇甜品名店", price: "人均¥55–95", priceCny: 75, note: "烤炉热气腾腾的开心果蜜饼与现烤热奶酪开心果酥 Katmer，甜度克制、果香炸裂", lat: 37.0718, lng: 37.3712 },
        { name: "Tahmis Kahvesi", query: "Tahmis Kahvesi, Gaziantep, Turkey", type: "1635 年百年咖啡馆", price: "人均¥25–45", priceCny: 35, note: "近四百年历史的老茶馆，必尝本地独有的野开心果仁煮制的 Menengiç 奶香咖啡", lat: 37.0632, lng: 37.3878 }
      ],
      tip: "加济安泰普是联合国教科文组织认证的“世界美食之都”，建议按“清晨 Beyran 羊汤→上午 Katmer 开心果酥→中午烤肉→午后 Tahmis 咖啡→晚餐再来一轮烤肉”的节奏安排。"
    }
  },

  essaouira: {
    stay: {
      districts: [
        { name: "世界遗产老城麦地那 (Medina)", tag: "首推 · 蓝白海风巷弄", why: "比马拉喀什清净友好的纯步行古城，海鸥盘旋、工坊画廊与精美摩洛哥庭院 Riad 云集。" },
        { name: "索维拉海滨大道 (Corniche / Beachfront)", tag: "冲浪与大西洋海景", why: "直面数公里金色海滩与风筝冲浪海域，现代海景酒店与泳池度假村集中，进出用车方便。" },
        { name: "迪亚巴特高尔夫乡村 (Diabat)", tag: "奢华隐居度假", why: "距老城南侧 4 公里，阿甘树林与沙丘环抱，索菲特等顶级海滨度假村所在。" }
      ],
      avoid: "索维拉常年被称为“非洲风城”，海滩一线冬季与午后海风极劲，不喜吹风沙的住客建议住麦地那老城墙内避风的 Riad 庭院。",
      priceTiers: { budget: "¥180–380/晚", mid: "¥580–1,250/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Chill Art Hostel", query: "The Chill Art Hostel, Essaouira, Morocco", area: "麦地那核心", priceCny: 160, priceHint: "约¥110–230", note: "充满彩绘壁画与音乐氛围的人气艺术青旅，屋顶露台看大西洋落日极惬意", lat: 31.5132, lng: -9.7694 },
        { tier: "舒适/连锁", name: "Atlas Essaouira Riad Resort", query: "Atlas Essaouira Riad Resort, Essaouira, Morocco", area: "海滨大道一线", priceCny: 980, priceHint: "约¥780–1,280", note: "直面金色沙滩的大型五星度假酒店，带宽阔泳池与水疗，适合家庭休闲", lat: 31.5038, lng: -9.7632 },
        { tier: "口碑精品", name: "Salut Maroc!", query: "Salut Maroc, Essaouira, Morocco", area: "城墙海景一线", priceCny: 1580, priceHint: "约¥1,250–2,100", note: "18 世纪历史海景老宅，以绚丽摩洛哥马赛克瓷砖与直面巨浪的露台闻名全网", lat: 31.5146, lng: -9.7728 },
        { tier: "传奇奢华", name: "Heure Bleue Palais", query: "Heure Bleue Palais, Essaouira, Morocco", area: "老城入口旁", priceCny: 2650, priceHint: "约¥2,200–3,500", note: "罗莱夏朵旗下老城唯一五星宫殿，顶层恒温无边泳池俯瞰麦地那与大西洋", lat: 31.5114, lng: -9.7686 }
      ]
    },
    food: {
      budgetText: "渔港现烤海鲜 ¥50–95 · 庭院摩洛哥正餐 ¥130–240",
      dishes: [
        { name: "渔港炭烤沙丁鱼与海鲜拼盘 (Grilled Seafood)", price: "80–160 MAD", note: "大西洋当日上岸的肥美沙丁鱼、海鲷、鱿鱼与龙虾，简单撒海盐孜然炭火直烤" },
        { name: "柠檬橄榄炖鸡塔吉锅 (Chicken Tagine with Preserved Lemon)", price: "85–130 MAD", note: "索维拉盛产阿甘油与腌渍咸柠檬，陶锅慢煨鸡肉鲜嫩开胃" },
        { name: "阿甘油蜂蜜坚果蘸酱 (Amlou)", price: "40–70 MAD", note: "摩洛哥“液体黄金”烤阿甘油、烤杏仁与野花蜂蜜研磨而成，早餐蘸现烤圆饼绝佳" }
      ],
      spots: [
        { name: "Essaouira Fish Port Stalls", query: "Port of Essaouira, Essaouira, Morocco", type: "大西洋渔港露天烤摊", price: "人均¥65–110", priceCny: 88, note: "蓝色木渔船旁现挑现烤的露天摊位，务必先谈好总价再入座，氛围生猛鲜活", lat: 31.5096, lng: -9.7738 },
        { name: "La Table by Madada", query: "La Table by Madada, Essaouira, Morocco", type: "老城顶流海鲜法摩餐厅", price: "人均¥210–320", priceCny: 265, note: "昔日杏仁仓库改建的优雅餐厅，海鲜帕斯蒂拉酥饼与香煎海鲈鱼水准全城数一数二", lat: 31.5112, lng: -9.7712 },
        { name: "Taros", query: "Taros, Essaouira, Morocco", type: "渔港日落天台餐酒馆", price: "人均¥140–220", priceCny: 180, note: "老城主广场旁最具人气的白色露台酒吧餐厅，俯瞰大西洋日落听现场音乐", lat: 31.5118, lng: -9.7716 },
        { name: "Mega Loft by Othman", query: "Mega Loft by Othman, Essaouira, Morocco", type: "复古摩登创意餐馆", price: "人均¥120–185", priceCny: 150, note: "藏于老城巷内的复古潮店，羊膝塔吉锅与烤章鱼风味极佳，氛围轻松", lat: 31.5138, lng: -9.7706 }
      ],
      tip: "索维拉是摩洛哥阿甘油核心产区，路边选购食用或护肤阿甘油建议去正规妇女合作社；老城海风大且早晚清凉，四季都建议备一件防风外套。"
    }
  },

  kairouan: {
    stay: {
      districts: [
        { name: "凯鲁万麦地那老城 (Medina)", tag: "首推 · 圣城蓝白巷弄", why: "步行可达凯鲁万大清真寺、老地毯工坊与阿格拉比蓄水池，沉浸感极强。" },
        { name: "古堡城墙南侧 (Bab El Jelladine)", tag: "豪华卡斯巴酒店带", why: "老城唯一豪华五星历史堡垒酒店所在，汽车直达门口，兼顾舒适度与古韵。" }
      ],
      avoid: "凯鲁万夜生活极少且周边郊区荒凉，建议精选老城内口碑 Riad 或 La Kasbah 酒店，尽量避免偏远公路旅馆。",
      priceTiers: { budget: "¥150–290/晚", mid: "¥420–780/晚", luxury: "¥950+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hôtel Splendid Kairouan", query: "Hotel Splendid Kairouan, Kairouan, Tunisia", area: "老城门外主街", priceCny: 190, priceHint: "约¥150–260", note: "紧邻麦地那城门的怀旧经济旅馆，干净务实、步行进老城仅 2 分钟", lat: 35.6762, lng: 10.1004 },
        { tier: "舒适/连锁", name: "Hôtel Continental Kairouan", query: "Hotel Continental Kairouan, Kairouan, Tunisia", area: "阿格拉比蓄水池旁", priceCny: 420, priceHint: "约¥340–550", note: "老牌花园式泳池酒店，距大清真寺与理发师清真寺均车程 5 分钟", lat: 35.6876, lng: 10.1012 },
        { tier: "口碑精品", name: "Dar Alouini", query: "Dar Alouini, Kairouan, Tunisia", area: "麦地那核心", priceCny: 580, priceHint: "约¥450–760", note: "精美修复的传统突尼斯彩瓷庭院老宅，老板热情好客、手工早餐丰盛", lat: 35.6778, lng: 10.1018 },
        { tier: "传奇奢华", name: "Hotel La Kasbah", query: "Hotel La Kasbah, Kairouan, Tunisia", area: "古城墙内堡垒遗址", priceCny: 980, priceHint: "约¥800–1,280", note: "利用古城墙卡斯巴遗址改造的凯鲁万唯一五星酒店，泳池庭院宏伟、历史感拉满", lat: 35.6754, lng: 10.1028 }
      ]
    },
    food: {
      budgetText: "街头甜点与炸蛋饺 ¥20–40 · 传统突尼斯正餐 ¥65–120",
      dishes: [
        { name: "凯鲁万枣泥蜂蜜粗麦酥 (Makroudh)", price: "5–12 TND", note: "凯鲁万发明并风靡全北非的招牌甜点：粗麦粉裹满椰枣泥油炸后浸橘花蜂蜜糖浆" },
        { name: "脆皮流心蛋金枪鱼饺 (Brik)", price: "4–7 TND", note: "极薄春卷皮包入金枪鱼、欧芹、刺山柑与整颗生鸡蛋现炸，咬开蛋黄流心" },
        { name: "突尼斯哈里萨辣酱库斯库斯 (Couscous)", price: "18–30 TND", note: "细粒蒸粗麦粉淋番茄鹰嘴豆炖羊肉汤，配本地灵魂红椒蒜蓉辣酱 Harissa" }
      ],
      spots: [
        { name: "Restaurant El Brija", query: "Restaurant El Brija, Kairouan, Tunisia", type: "老城口碑传统餐馆", price: "人均¥65–110", priceCny: 88, note: "凯鲁万游客与本地人都认可的传统馆，羊肉库斯库斯、烤羊排与 Brik 出品稳健", lat: 35.6768, lng: 10.0982 },
        { name: "Dar Abderrahman Zarrouk", query: "Dar Abderrahman Zarrouk, Kairouan, Tunisia", type: "百年豪宅庭院餐厅", price: "人均¥85–135", priceCny: 110, note: "18 世纪彩色瓷砖官邸内用餐，环境华美典雅，供应地道突尼斯宫廷风味菜", lat: 35.6774, lng: 10.1022 },
        { name: "Pâtisserie El Ouni", query: "Patisserie El Ouni, Kairouan, Tunisia", type: "人气枣泥酥老铺", price: "人均¥20–35", priceCny: 28, note: "老城主街必打卡的 Makroudh 专卖店，刚出锅浸满橙花糖浆的温热枣泥酥极香", lat: 35.6769, lng: 10.1008 },
        { name: "Café El Barouta", query: "Bir Barouta, Kairouan, Tunisia", type: "圣井旁传统薄荷茶馆", price: "人均¥15–30", priceCny: 22, note: "逛完老城巴鲁塔骆驼古井后歇脚，喝一杯撒满松子仁的突尼斯热薄荷茶", lat: 35.6776, lng: 10.1016 }
      ],
      tip: "凯鲁万大清真寺（奥克巴清真寺）非穆斯林仅可在上午 8:00–14:00 参观中庭与外廊（周五提前关闭），进入需衣着得体遮住肩膝；买手工地毯认准政府质检印章。"
    }
  },

  valparaiso: {
    stay: {
      districts: [
        { name: "阿莱格雷山与康塞普西翁山 (Cerro Alegre & Cerro Concepción)", tag: "首推 · 壁画与海湾露台", why: "世界遗产核心双山丘，彩色铁皮屋、百年登山缆车、设计精品酒店与顶级海景餐厅全部集中于此。" },
        { name: "贝拉维斯塔山 (Cerro Bellavista)", tag: "聂鲁达故居文艺坡", why: "紧邻诗人聂鲁达故居“拉塞瓦斯蒂亚纳”与露天壁画博物馆，视角开阔且相对静谧。" }
      ],
      avoid: "山下平地港口区 (El Plan / Puerto) 及夜间偏僻山坡阶梯治安隐患较高，强烈建议只住 Cerro Alegre 或 Cerro Concepción 核心片区，入夜出行尽量用 Uber。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥680–1,350/晚", luxury: "¥1,950+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostal La Casa Verde Lime", query: "Hostal La Casa Verde Lime, Valparaiso, Chile", area: "康塞普西翁山", priceCny: 260, priceHint: "约¥190–350", note: "步行即达海景步道与登山缆车，色彩明快的温馨高口碑旅舍", lat: -33.0422, lng: -71.6272 },
        { tier: "舒适/连锁", name: "Ibis Valparaíso", query: "Ibis Valparaiso, Valparaiso, Chile", area: "索托马约尔广场旁", priceCny: 560, priceHint: "约¥450–720", note: "雅高旗下标准舒适酒店，近海军纪念碑与缆车站，行李搬运免爬陡坡", lat: -33.0389, lng: -71.6288 },
        { tier: "口碑精品", name: "Hotel Fauna", query: "Hotel Fauna, Valparaiso, Chile", area: "阿莱格雷山顶步道", priceCny: 1180, priceHint: "约¥950–1,550", note: "占据迪马洛斯步道黄金位置，极简木质客房与全景屋顶餐厅俯瞰太平洋港湾", lat: -33.0434, lng: -71.6264 },
        { tier: "传奇奢华", name: "Casa Higueras", query: "Casa Higueras, Valparaiso, Chile", area: "阿莱格雷山高地", priceCny: 1980, priceHint: "约¥1,650–2,600", note: "1920 年代优雅洋房改造的全城头牌精品酒店，带恒温海湾景观泳池与顶级酒窖", lat: -33.0428, lng: -71.6295 }
      ]
    },
    food: {
      budgetText: "国民油炸海鲜饺 ¥35–70 · 山顶海景正餐 ¥150–280",
      dishes: [
        { name: "瓦尔帕莱索高热量肉蛋薯条盘 (Chorrillana)", price: "CLP 12,000–18,000", note: "发源于本城的传奇下酒硬菜：大盘现炸薯条堆满嫩炒牛肉条、焦糖洋葱与流心煎蛋" },
        { name: "智利芝士海鲜炸饺 (Empanada de Mariscos)", price: "CLP 3,500–5,500", note: "酥脆金黄大饺子里填满鲜甜螃蟹肉、蛤蜊、大虾与拉丝奶酪" },
        { name: "太平洋海鳗汤与酸橘汁腌鱼 (Caldillo de Congrio & Ceviche)", price: "CLP 14,000–22,000", note: "聂鲁达曾专门写诗赞颂的智利海鳗鲜汤，配卡萨布兰卡山谷长相思白葡萄酒绝佳" }
      ],
      spots: [
        { name: "J. Cruz M.", query: "J. Cruz M., Valparaiso, Chile", type: "Chorrillana 发明者老店", price: "人均¥85–130", priceCny: 108, note: "藏于老巷内的 1970 年代古董杂货风酒馆，全城最正宗的牛肉洋葱薯条盘发源地", lat: -33.0458, lng: -71.6226 },
        { name: "Café Turri", query: "Cafe Turri, Valparaiso, Chile", type: "悬崖缆车站全景名店", price: "人均¥190–290", priceCny: 240, note: "紧邻康塞普西翁百年缆车顶站，正对港口货轮与彩色山城，海鲜炖汤与皮斯科酸酒极佳", lat: -33.0416, lng: -71.6274 },
        { name: "Alegre Restaurant", query: "Restaurant Alegre, Valparaiso, Chile", type: "山顶精致当代智利菜", price: "人均¥220–340", priceCny: 280, note: "位于 Palacio Astoreca 精品酒店内，严选太平洋海鲜与卡萨布兰卡佳酿，露台绝美", lat: -33.0439, lng: -71.6279 },
        { name: "Empanadas Famosas Las Deliciosas", query: "Empanadas Famosas Las Deliciosas, Valparaiso, Chile", type: "山丘排队海鲜饺小铺", price: "人均¥35–60", priceCny: 48, note: "几十年口碑的手工现炸海鲜与牛肉芝士饺，爬山看壁画途中的绝佳能量补给", lat: -33.0452, lng: -71.6291 }
      ],
      tip: "瓦尔帕莱索的灵魂是穿行于山丘间的百年木制斜坡缆车 (Ascensores，如 Reina Victoria 与 Concepción) 与满街涂鸦；游览时手机相机挂绳注意防抢，不要露富。"
    }
  },

  interlaken: {
    stay: {
      districts: [
        { name: "荷黑威格大道与东站之间 (Höheweg & Ost)", tag: "首推 · 少女峰铁道门户", why: "东站是乘火车直奔劳特布龙嫩、格林德瓦与少女峰的枢纽，荷黑威格大草坪直面雪山与滑翔伞降落。" },
        { name: "因特拉肯西站老城 (Interlaken West & Unterseen)", tag: "本地烟火与游船码头", why: "图恩湖游船起点与传统木屋老街所在，餐厅与高性价比旅馆比东站更密集。" },
        { name: "维尔德斯维尔 (Wilderswil)", tag: "雪山脚下静谧高性价比", why: "距因特拉肯东站仅 4 分钟火车，传统木屋酒店价格温和且直通施尼格普拉特山铁路。" }
      ],
      avoid: "若主要目标是深度徒步少女峰山区，也可将 1–2 晚直接拆去格林德瓦或文根，避免每天重复往返山谷交通。",
      priceTiers: { budget: "¥720–1,280/晚", mid: "¥1,680–2,950/晚", luxury: "¥4,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Interlaken Youth Hostel", query: "Interlaken Youth Hostel, Interlaken, Switzerland", area: "因特拉肯东站正旁", priceCny: 720, priceHint: "约¥520–950", note: "全瑞士最抢手的现代设计青旅，出东站步行 1 分钟即达，干净明亮且含早", lat: 46.6902, lng: 7.8686 },
        { tier: "舒适/连锁", name: "Hotel Krebs Interlaken", query: "Hotel Krebs Interlaken, Interlaken, Switzerland", area: "西站与中心大道间", priceCny: 1880, priceHint: "约¥1,500–2,450", note: "1875 年创立的传统四星老牌酒店，部分阳台直面少女峰，餐厅口碑出色", lat: 46.6844, lng: 7.8528 },
        { tier: "口碑精品", name: "Hotel Royal St. Georges Interlaken MGallery", query: "Hotel Royal St. Georges Interlaken, Interlaken, Switzerland", area: "荷黑威格大道东段", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "1908 年美好年代复古宫殿建筑，大堂水晶吊灯典雅，步行 8 分钟至东站", lat: 46.6881, lng: 7.8618 },
        { tier: "传奇奢华", name: "Victoria-Jungfrau Grand Hotel & Spa", query: "Victoria-Jungfrau Grand Hotel & Spa, Interlaken, Switzerland", area: "荷黑威格草坪正对", priceCny: 5800, priceHint: "约¥4,800+", note: "1865 年开业的瑞士阿尔卑斯传奇大饭店，正对少女峰雪顶与 5,500 平米顶级水疗中心", lat: 46.6868, lng: 7.8569 }
      ]
    },
    food: {
      budgetText: "Coop 超市与简餐 ¥110–180 · 瑞式奶酪正餐 ¥280–480",
      dishes: [
        { name: "瑞士高山奶酪火锅 (Swiss Cheese Fondue)", price: "CHF 30–38/人", note: "伯尔尼高地高山牧场奶酪加白葡萄酒现融，蘸面包与小土豆，雪山归来暖胃绝佳" },
        { name: "苏黎世奶油蘑菇小牛肉配土豆饼 (Zürcher Geschnetzeltes)", price: "CHF 36–46", note: "白葡萄酒奶油蘑菇酱嫩滑小牛肉条，搭配煎至金黄酥脆的瑞士土豆丝饼 Rösti" },
        { name: "阿尔卑斯鲜奶与手工巧克力", price: "CHF 8–18", note: "本地乳品厂鲜奶与 Funky Chocolate Club 现制手工黑巧及坚果巧克力" }
      ],
      spots: [
        { name: "Husi Bierhaus", query: "Husi Bierhaus, Interlaken, Switzerland", type: "木屋自酿精酿啤酒馆", price: "人均¥220–340", priceCny: 280, note: "气氛热闹的阿尔卑斯精酿酒馆，烤猪肋排、汉堡配本地 Rugenbräu 生啤口碑极高", lat: 46.6852, lng: 7.8536 },
        { name: "Bebbis Restaurant", query: "Bebbis Restaurant, Interlaken, Switzerland", type: "老牌传统瑞士奶酪馆", price: "人均¥260–380", priceCny: 320, note: "荷黑威格大道旁的经典木屋餐馆，奶酪火锅、烤奶酪与阿尔卑斯长号氛围极具趣味", lat: 46.6857, lng: 7.8548 },
        { name: "Restaurant Taverne", query: "Restaurant Taverne Interlaken, Interlaken, Switzerland", type: "口碑精致瑞餐", price: "人均¥280–420", priceCny: 350, note: "隶属 Hotel Interlaken 的百年花园餐厅，奶油小牛肉、烤湖鱼与土豆饼水准稳健", lat: 46.6884, lng: 7.8632 },
        { name: "Harder Kulm Panorama Restaurant", query: "Harder Kulm Panorama Restaurant, Interlaken, Switzerland", type: "两湖全景山顶餐厅", price: "人均¥220–340", priceCny: 280, note: "乘 10 分钟登山缆车直达海拔 1,322 米尖塔城堡，同时俯瞰图恩湖、布里恩茨湖与雪山三峰", lat: 46.6981, lng: 7.8511 }
      ],
      tip: "入住因特拉肯酒店免费获赠 Interlaken Guest Card，可免费乘坐镇内公交；东站对面有大型 Coop 超市，上雪山徒步前可顺手采购补给；夏季滑翔伞建议预约上午场次气流最稳。"
    }
  },

  hoian: {
    stay: {
      districts: [
        { name: "会安古镇与安会岛 (Ancient Town & An Hoi)", tag: "首推 · 灯笼夜景步行圈", why: "日本廊桥、秋盆河灯笼夜市与黄色法式老屋出门即达，清晨 6 点独享无人古街。" },
        { name: "锦州稻田村落 (Cam Chau)", tag: "田园泳池精品民宿", why: "夹在古镇与海滩之间，骑车 10 分钟两头兼顾，满眼翠绿稻田与超高性价比泳池别墅。" },
        { name: "安邦海滩 (An Bang Beach)", tag: "细沙海风慢度假", why: "距古镇车程 12 分钟，海滨沙滩酒吧与大型度假村林立，适合白天玩海、傍晚进城逛夜市。" }
      ],
      avoid: "古镇核心区白天禁止机动车通行，住深巷内拉大箱子不便，优先选秋盆河畔或锦州稻田外缘车辆可直达的精品酒店。",
      priceTiers: { budget: "¥120–280/晚", mid: "¥450–980/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Mad Monkey Hoi An", query: "Mad Monkey Hoi An, Hoi An, Vietnam", area: "锦州近古镇", priceCny: 110, priceHint: "约¥80–160", note: "带热带泳池与社交酒吧的人气青旅，租单车骑去古镇与海滩均极便", lat: 15.8812, lng: 108.3422 },
        { tier: "舒适/连锁", name: "Hotel Royal Hoi An - MGallery", query: "Hotel Royal Hoi An MGallery, Hoi An, Vietnam", area: "秋盆河北岸西端", priceCny: 1080, priceHint: "约¥880–1,450", note: "雅高美憬阁旗下融合越日美学的高级精品，顶层无边泳池俯瞰古镇红瓦与河景", lat: 15.8768, lng: 108.3218 },
        { tier: "口碑精品", name: "Anantara Hoi An Resort", query: "Anantara Hoi An Resort, Hoi An, Vietnam", area: "秋盆河畔东侧", priceCny: 1850, priceHint: "约¥1,450–2,400", note: "法式殖民风情河畔花园度假村，步行 5 分钟即达古镇核心，清静优雅", lat: 15.8762, lng: 108.3342 },
        { tier: "传奇奢华", name: "Four Seasons Resort The Nam Hai", query: "Four Seasons Resort The Nam Hai, Hoi An, Vietnam", area: "哈美海滩一线", priceCny: 6800, priceHint: "约¥5,800+", note: "越南海滨奢华天花板，三层无边泳池直入南海，独栋庭院别墅与风水建筑美学震撼", lat: 15.9228, lng: 108.3278 }
      ]
    },
    food: {
      budgetText: "法棍与高楼面 ¥20–45 · 河畔越菜正餐 ¥85–160",
      dishes: [
        { name: "会安高楼面 (Cao Lầu)", price: "40,000–65,000 VND", note: "会安独有古井水草木灰碱面，粗韧弹牙，配五香叉烧、酥脆面片、香草与浓郁肉汁" },
        { name: "白玫瑰鲜虾饺 (White Rose / Bánh Bao Bánh Vạc)", price: "70,000–90,000 VND", note: "晶莹半透明米皮捏成白玫瑰花瓣状，裹鲜虾肉馅蒸熟，撒炸蒜酥蘸酸甜鱼露" },
        { name: "会安烤肉法棍 (Bánh Mì Hội An)", price: "30,000–45,000 VND", note: "炭烤脆皮法棍夹入秘制肝酱、炭烤五花肉、腌萝卜丝与辣椒酱，一口酥脆爆汁" }
      ],
      spots: [
        { name: "Bánh Mì Phượng", query: "Banh Mi Phuong, Hoi An, Vietnam", type: "安东尼波登盛赞法棍传奇", price: "人均¥15–28", priceCny: 22, note: "全越最著名的烤肉法棍老铺，十余种内馅与独家酱汁层次惊人，现烤出炉绝佳", lat: 15.8788, lng: 108.3318 },
        { name: "Morning Glory Original", query: "Morning Glory Original, Hoi An, Vietnam", type: "古镇标杆越南菜馆", price: "人均¥95–145", priceCny: 120, note: "名厨 Ms. Vy 创立的古镇常青树，高楼面、白玫瑰、脆皮烤鸭与焦糖鱼锅一站吃齐", lat: 15.8764, lng: 108.3272 },
        { name: "White Rose Restaurant", query: "White Rose Restaurant, Hoi An, Vietnam", type: "白玫瑰发源家族作坊", price: "人均¥45–75", priceCny: 60, note: "全会安几乎所有餐厅的白玫瑰均由该家族供应，现场看阿姨手捏花瓣饺子配炸云吞", lat: 15.8814, lng: 108.3282 },
        { name: "Faifo Coffee", query: "Faifo Coffee, Hoi An, Vietnam", type: "古镇红瓦屋顶网红咖啡", price: "人均¥30–55", priceCny: 42, note: "三层老木楼天台俯瞰整片会安古镇赭黄色老屋顶，冰滴炼乳咖啡与鸡蛋咖啡均佳", lat: 15.8774, lng: 108.3292 }
      ],
      tip: "会安古镇以量身定制裁缝店闻名，订做奥黛或西装通常需 24–48 小时试身修改，建议抵城第一天就去量体；农历每月初一、十五晚上举办灯笼节，全城熄灭电灯改点烛光灯笼。"
    }
  },

  cartagena: {
    stay: {
      districts: [
        { name: "城墙老城中心 (Centro Histórico / San Diego)", tag: "首推 · 殖民彩墙精品宅", why: "500 年加勒比海防城墙内，三角梅垂满彩色阳台，几乎所有顶级精品酒店与餐厅都在步行圈。" },
        { name: "赫塞马尼文艺区 (Getsemaní)", tag: "壁画街头与高性价比", why: "老城钟楼门外一街之隔，满街涂鸦、彩伞巷与萨尔萨舞广场，年轻活力十足。" },
        { name: "博卡格兰德半岛 (Bocagrande)", tag: "现代高楼海滨度假", why: "酷似迈阿密的狭长海景摩天楼半岛，国际连锁五星与泳池海滩集中，距老城打车 10 分钟。" }
      ],
      avoid: "城外拉波帕山周边及偏远非旅游社区治安偏弱，住宿务必锁定城墙老城、Getsemaní 或 Bocagrande 三大片区。",
      priceTiers: { budget: "¥220–450/晚", mid: "¥780–1,650/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Viajero Cartagena Hostel", query: "Viajero Cartagena Hostel, Cartagena, Colombia", area: "圣迭戈老城内", priceCny: 240, priceHint: "约¥180–340", note: "藏于老城殖民老宅的南美标杆青旅，配庭院酒吧与免费萨尔萨舞课程", lat: 10.4272, lng: -75.5484 },
        { tier: "舒适/连锁", name: "Hyatt Regency Cartagena", query: "Hyatt Regency Cartagena, Cartagena, Colombia", area: "博卡格兰德北端", priceCny: 1450, priceHint: "约¥1,180–1,900", note: "无边海景泳池直面加勒比海与老城天际线，距城墙老城仅 5 分钟车程", lat: 10.4106, lng: -75.5522 },
        { tier: "口碑精品", name: "Casa San Agustín", query: "Casa San Agustin, Cartagena, Colombia", area: "城墙老城核心", priceCny: 3600, priceHint: "约¥3,000–4,800", note: "三栋 17 世纪殖民豪宅连通改建，穿越百年古水道拱门的泳池堪称全城最美", lat: 10.4258, lng: -75.5494 },
        { tier: "传奇奢华", name: "Sofitel Legend Santa Clara Cartagena", query: "Sofitel Legend Santa Clara Cartagena, Cartagena, Colombia", area: "圣迭戈老城北缘", priceCny: 3900, priceHint: "约¥3,200–5,200", note: "1621 年圣克拉拉修道院改建的索菲特传奇旗舰，热带棕榈中庭泳池与法式奢华典范", lat: 10.4288, lng: -75.5468 }
      ]
    },
    food: {
      budgetText: "街头玉米饼与果汁 ¥25–55 · 加勒比海鲜正餐 ¥150–320",
      dishes: [
        { name: "加勒比酸橘汁腌海鲜 (Ceviche Caribeño)", price: "COP 45,000–75,000", note: "新鲜红鲷鱼、章鱼与大虾以青柠、椰奶、红洋葱与辣椒腌制，酷暑消暑头牌" },
        { name: "哥伦比亚蛋馅油炸玉米饼 (Arepa de Huevo)", price: "COP 6,000–10,000", note: "卡塔赫纳街头灵魂小吃：厚玉米饼炸鼓后划口灌入生鸡蛋与牛肉末复炸至酥香" },
        { name: "椰香焦糖饭配整条炸红鲷鱼 (Pargo Rojo con Arroz con Coco)", price: "COP 55,000–85,000", note: "加勒比海岸标配硬菜：香酥整条海鱼搭配葡萄干椰奶焖饭与压扁炸芭蕉片 Patacones" }
      ],
      spots: [
        { name: "La Cevichería", query: "La Cevicheria, Cartagena, Colombia", type: "老城最火海鲜腌鱼馆", price: "人均¥150–240", priceCny: 195, note: "因波登打卡闻名全球的圣迭戈小馆，椰奶芒果腌虾、海鲜饭与龙虾卷鲜度爆表", lat: 10.4279, lng: -75.5481 },
        { name: "Carmen Cartagena", query: "Carmen Cartagena, Cartagena, Colombia", type: "殖民庭院精致创意菜", price: "人均¥280–420", priceCny: 350, note: "哥伦比亚顶尖现代料理，将加勒比海产、热带水果与高端鸡尾酒演绎得极富层次", lat: 10.4239, lng: -75.5518 },
        { name: "Café del Mar", query: "Cafe del Mar, Cartagena, Colombia", type: "古城墙日落传奇露天吧", price: "人均¥120–210", priceCny: 165, note: "占据 16 世纪圣多明各海防棱堡城墙顶，吹海风喝莫吉托看加勒比海落日必打卡", lat: 10.4244, lng: -75.5542 },
        { name: "Celele", query: "Celele, Cartagena, Colombia", type: "拉美 50 佳先锋餐厅", price: "人均¥260–400", priceCny: 330, note: "藏于 Getsemaní 的南美明星餐馆，深入挖掘哥伦比亚加勒比土著食材与古老风味", lat: 10.4216, lng: -75.5469 }
      ],
      tip: "卡塔赫纳全年湿热，白天逛老城防晒补水极重要；出海去罗萨里奥群岛 (Islas del Rosario) 建议提前预订口碑船司；街头穿彩裙水果阿姨合影前务必先礼貌询价并给小费。"
    }
  },

  yangshuo: {
    stay: {
      districts: [
        { name: "十里画廊与遇龙河畔", tag: "首推 · 推窗即喀斯特山水", why: "避开西街喧嚣，稻田、竹筏与孤峰环绕，全阳朔最顶尖的山水设计民宿与度假酒店全在此。" },
        { name: "西街与县城核心", tag: "餐饮夜生活最便利", why: "步行即逛西街、啤酒鱼老店与漓江码头，预算型客栈与快捷酒店选择极多。" },
        { name: "兴坪古镇（20元人民币背景）", tag: "漓江精华段摄影圣地", why: "距阳朔县城 40 分钟车程，清晨独享九马画山与黄布倒影晨雾，适合拆 1 晚慢住。" }
      ],
      avoid: "旺季与黄金周十里画廊主干道易拥堵，强烈建议在酒店租电动车穿行遇龙河乡村绿道，切勿依赖自驾进景区。",
      priceTiers: { budget: "¥150–320/晚", mid: "¥520–1,250/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "阳朔懒猫青年旅舍", query: "阳朔懒猫青年旅舍 阳朔", area: "阳朔县城近西街", priceCny: 130, priceHint: "约¥90–190", note: "步行可达西街与车站，干净温馨、拼车漂流与骑行信息齐全", lat: 24.7768, lng: 110.4952 },
        { tier: "舒适/连锁", name: "阳朔丽怡酒店(西街十里画廊店)", query: "阳朔丽怡酒店 阳朔", area: "县城南缘近十里画廊", priceCny: 380, priceHint: "约¥300–520", note: "锦江旗下现代舒适型酒店，兼顾西街逛吃与遇龙河骑行起点，带停车场", lat: 24.7692, lng: 110.4938 },
        { tier: "口碑精品", name: "阳朔画山云舍", query: "阳朔画山云舍 阳朔", area: "兴坪相公山畔山顶", priceCny: 1980, priceHint: "约¥1,600–2,800", note: "坐落于海拔 400 米漓江云端之巅，无边镜面水池倒映千峰云海，摄影级隐居体验", lat: 24.9182, lng: 110.5068 },
        { tier: "传奇奢华", name: "阳朔糖舍度假酒店", query: "阳朔糖舍度假酒店 阳朔", area: "漓江东岸老糖厂旧址", priceCny: 3200, priceHint: "约¥2,600–4,500", note: "1960 年代老糖厂工业遗迹与山水美学融合的中国顶级设计奢华酒店，泳池直面喀斯特群峰", lat: 24.7736, lng: 110.5172 }
      ]
    },
    food: {
      budgetText: "桂林米粉与艾叶粑粑 ¥15–35 · 啤酒鱼与农家菜 ¥75–140",
      dishes: [
        { name: "阳朔漓江啤酒鱼", price: "¥88–158/锅", note: "鲜活漓江剑骨鱼或毛骨鱼带鳞油煎，加番茄、青红椒与漓泉啤酒焖煮至浓香入味" },
        { name: "桂林卤菜干捞米粉", price: "¥6–12/碗", note: "二两圆粉拌秘制卤水、锅烧脆肉、卤牛肉与酥黄豆，自由加酸豆角酸笋，最后冲骨汤" },
        { name: "阳朔田螺酿与竹筒鸡", price: "¥48–88/份", note: "大田螺肉剁碎拌猪肉薄荷叶塞回螺壳焖熟，鲜香清凉极具桂北特色" }
      ],
      spots: [
        { name: "大师傅啤酒鱼(西街总店)", query: "大师傅啤酒鱼 西街总店 阳朔", type: "本地老牌啤酒鱼名店", price: "人均¥85–125", priceCny: 105, note: "阳朔知名度最高的啤酒鱼标杆，明码标价现杀剑骨鱼，口味稳定不踩雷", lat: 24.7782, lng: 110.4988 },
        { name: "谢三姐啤酒鱼(叠翠路店)", query: "谢三姐啤酒鱼 叠翠路店 阳朔", type: "老字号桂北农家菜", price: "人均¥80–120", priceCny: 100, note: "除招牌啤酒鱼外，阳朔田螺酿、荔浦芋头扣肉与炒山笋口碑同样出色", lat: 24.7794, lng: 110.4962 },
        { name: "崇善米粉(阳朔店)", query: "崇善米粉 阳朔", type: "地道桂林米粉连锁", price: "人均¥15–25", priceCny: 20, note: "卫生规范的老牌米粉店，锅烧配卤牛肉干捞粉加酸笋是阳朔最稳妥的早餐", lat: 24.7776, lng: 110.4958 },
        { name: "老油茶(城中路店)", query: "老油茶 城中路店 阳朔", type: "桂北恭城油茶体验馆", price: "人均¥45–75", priceCny: 60, note: "本地人爱去的油茶馆，老姜茶叶现捶熬煮配炒米酥花生与各色船上糕、艾叶粑粑", lat: 24.7758, lng: 110.4945 }
      ],
      tip: "遇龙河人工竹筏漂流最经典段为“金龙桥—旧县”或“水厄底—综合码头”，务必提前通过官方小程序预约；吃啤酒鱼选剑骨鱼或毛骨鱼肉质最嫩且刺少，点单前先确认斤数与单价。"
    }
  },

  shangrila: {
    stay: {
      districts: [
        { name: "独克宗古城（月光广场周边）", tag: "首推 · 转经筒夜景步行圈", why: "步行即达龟山公园世界最大转经筒、藏餐馆与大巴集散点，供氧地暖精品民宿极密集。" },
        { name: "纳帕海依拉草原环湖路", tag: "绝美高原湿地牧场", why: "距古城车程 15 分钟，推窗见雪山、黑颈鹤与成群牦牛，高端野奢民宿集中。" },
        { name: "松赞林寺周边", tag: "圣殿晨雾静谧禅居", why: "紧邻云南最大藏传佛教寺院，清晨独享金顶佛光与拉姆央措湖倒影，松赞林卡所在。" }
      ],
      avoid: "香格里拉海拔约 3,300 米，初次进藏区切忌贪便宜订无地暖/无供氧的老旧木屋，夜间寒冷易诱发高反。",
      priceTiers: { budget: "¥160–340/晚", mid: "¥520–1,200/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "香格里拉独克宗古城全季酒店", query: "全季酒店 香格里拉独克宗古城 迪庆", area: "古城北门外", priceCny: 360, priceHint: "约¥280–480", note: "配备弥散式供氧与地暖的标准连锁，拖行李免走石板路，高反友好度高", lat: 27.8208, lng: 99.7082 },
        { tier: "舒适/连锁", name: "迪庆香格里拉大酒店", query: "迪庆香格里拉大酒店 香格里拉", area: "长征大道核心", priceCny: 720, priceHint: "约¥580–950", note: "本地老牌豪华五星，藏汉融合大气装潢、房间宽敞暖气足，餐饮稳健", lat: 27.8262, lng: 99.7024 },
        { tier: "口碑精品", name: "香格里拉十里雪山依拉草原观景美宿", query: "十里雪山依拉草原观景美宿 香格里拉", area: "纳帕海环湖东线", priceCny: 1280, priceHint: "约¥980–1,750", note: "坐拥无遮挡纳帕海草原与石卡雪山全景，藏式极简美学配全屋地暖与供氧", lat: 27.8824, lng: 99.6486 },
        { tier: "传奇奢华", name: "香格里拉松赞林卡酒店", query: "香格里拉松赞林卡酒店 香格里拉", area: "松赞林寺对面藏族村落", priceCny: 2850, priceHint: "约¥2,300–4,200", note: "松赞集团旗舰传奇，传统藏式夯土碉楼建筑群与松赞林寺隔谷相望，文化体验天花板", lat: 27.8618, lng: 99.7072 }
      ]
    },
    food: {
      budgetText: "酥油茶与青稞饼 ¥25–50 · 牦牛肉火锅正餐 ¥85–160",
      dishes: [
        { name: "香格里拉土锅牦牛肉火锅", price: "¥138–228/锅", note: "尼西黑陶土锅慢炖高原放养牦牛肉与野生菌，汤头醇厚鲜甜、高原御寒首选" },
        { name: "炭烤藏香猪与青稞饼", price: "¥68–98/份", note: "高原散养小藏香猪皮脆肉香不腻，配现烤微甜酥脆的青稞面饼与酥油茶" },
        { name: "松茸炖土鸡（7–9月限定）", price: "¥168–268/锅", note: "迪庆核心产区当日采摘的新鲜松茸，仅用清水与土鸡慢炖即清香四溢" }
      ],
      spots: [
        { name: "静静的嘛呢石藏餐吧", query: "静静的嘛呢石藏餐吧 香格里拉", type: "古城高人气口碑藏餐", price: "人均¥95–140", priceCny: 118, note: "独克宗古城老牌网红但不踩雷，招牌牦牛肉火锅、青稞酸奶与酥油茶水准在线", lat: 27.8136, lng: 99.7074 },
        { name: "老字号阿妈酥油茶", query: "阿妈酥油茶 独克宗古城 香格里拉", type: "地道藏式早午茶铺", price: "人均¥35–60", priceCny: 48, note: "热腾腾咸香浓郁的手打酥油茶配烤青稞饼与牦牛酸奶，缓解初上高原的疲惫", lat: 27.8148, lng: 99.7068 },
        { name: "藏家牦牛肉火锅(月光广场店)", query: "藏家牦牛肉火锅 月光广场 香格里拉", type: "本地人气土锅牛肉", price: "人均¥85–130", priceCny: 108, note: "分量实在、牛肉鲜嫩无腥，蘸本地秘制辣椒腐乳油碟极为满足", lat: 27.8129, lng: 99.7062 },
        { name: "巴拉格宗藏餐体验馆", query: "巴拉格宗藏餐 香格里拉", type: "精致尼西黑陶藏餐", price: "人均¥110–165", priceCny: 138, note: "主打尼西黑陶土锅鸡与高原山珍菌菇，环境雅致且融合藏族待客礼仪", lat: 27.8185, lng: 99.7058 }
      ],
      tip: "抵城首日行动放缓、少喝酒不剧烈运动，切忌在高原受凉感冒；纳帕海免费环湖导航搜“纳帕海环湖路”而非某马场名称，避免被路边非正规骑马摊误导。"
    }
  },

  kanas: {
    stay: {
      districts: [
        { name: "喀纳斯景区内（老村与新村）", tag: "首推 · 晨雾三湾独享", why: "住进图瓦人原木小村，清晨 7 点搭头班区间车去神仙湾看绝美晨雾，免去每日往返贾登峪 1 小时折腾。" },
        { name: "禾木村（老村与新村）", tag: "童话木屋炊烟与雪景", why: "中国最美图瓦村落，清晨登哈登平台俯瞰白桦林晨雾与炊烟，冬季更是吉克普林滑雪胜地。" },
        { name: "贾登峪景区大门周边", tag: "高星连锁与自驾大本营", why: "位于喀纳斯景区售票口外，适合自驾停放车辆、对现代酒店设施要求较高的旅客。" }
      ],
      avoid: "9 月中下旬金秋赏叶与国庆期间景区内木屋一房难求且溢价数倍，务必提前 1–2 个月锁定；景区内禁止自驾车驶入（冬季除外），大件行李建议寄存贾登峪只背随身包进村。",
      priceTiers: { budget: "¥320–680/晚", mid: "¥950–1,950/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "喀纳斯小白羊青年旅舍", query: "喀纳斯小白羊青年旅舍 布尔津", area: "喀纳斯新村", priceCny: 380, priceHint: "约¥260–550", note: "景区内口碑稳健的原木小院青旅，适合徒步与摄影独行客，氛围温暖", lat: 48.6986, lng: 87.0188 },
        { tier: "舒适/连锁", name: "喀纳斯鸿福生态度假酒店", query: "喀纳斯鸿福生态度假酒店 布尔津", area: "贾登峪景区入口", priceCny: 880, priceHint: "约¥680–1,350", note: "贾登峪片区设施成熟的生态度假大酒店，距景区大巴中心极近、停车便利", lat: 48.5162, lng: 87.1318 },
        { tier: "口碑精品", name: "禾木桃源山庄", query: "禾木桃源山庄 布尔津", area: "禾木村河畔", priceCny: 1680, priceHint: "约¥1,250–2,600", note: "坐落于禾木河白桦林畔的精品原木民宿，地暖充足、观星与拍晨雾位置极佳", lat: 48.5678, lng: 87.4452 },
        { tier: "高端度假", name: "喀纳斯鉴苑山庄", query: "喀纳斯鉴苑山庄 布尔津", area: "喀纳斯湖畔核心", priceCny: 2680, priceHint: "约¥1,950–3,800", note: "喀纳斯景区内位置最顶级的林间木屋度假酒店，步行即达喀纳斯湖岸码头与游船", lat: 48.7058, lng: 87.0246 }
      ]
    },
    food: {
      budgetText: "拌面与烤包子 ¥35–65 · 烤狗鱼与手抓肉 ¥110–210",
      dishes: [
        { name: "阿勒泰冷水烤狗鱼", price: "¥98–168/条", note: "额尔齐斯河与阿勒泰冷水域特产肉食鱼，肉质蒜瓣紧实无小刺，炭火撒孜然烤至焦香" },
        { name: "图瓦风味土火锅与手抓羊肉", price: "¥158–268/锅", note: "高原天然草场阿勒泰大尾羊清水慢炖，配野生黑蘑菇与酸菜，鲜嫩不膻、极度暖身" },
        { name: "布尔津格瓦斯与包尔萨克配奶茶", price: "¥25–45/份", note: "本地手工酿造蜂蜜啤酒花格瓦斯清爽解腻，热咸奶茶配金黄油炸小面枕是牧区早餐魂" }
      ],
      spots: [
        { name: "布尔津河堤夜市", query: "布尔津河堤夜市 布尔津", type: "冷水烤鱼烟火夜市", price: "人均¥85–140", priceCny: 112, note: "进出喀纳斯必经中转县城的招牌夜市，额尔齐斯河畔吃炭烤狗鱼、五道黑配冰格瓦斯", lat: 47.7048, lng: 86.8592 },
        { name: "禾木百年老屋", query: "禾木百年老屋 布尔津", type: "图瓦呼麦音乐木屋餐馆", price: "人均¥110–170", priceCny: 140, note: "百年松木老宅，一边品尝热气腾腾的图瓦土火锅，一边听旱獭乐队现场演奏呼麦与苏尔", lat: 48.5692, lng: 87.4426 },
        { name: "喀纳斯老村图瓦家访餐馆", query: "喀纳斯老村 布尔津", type: "景区内传统牧民餐", price: "人均¥95–150", priceCny: 120, note: "老村内原住民经营的实惠木屋餐馆，手抓肉、大盘鸡与现煮咸奶茶温暖扎实", lat: 48.6938, lng: 87.0156 },
        { name: "禾木桃源雪山咖啡馆", query: "禾木村 布尔津", type: "白桦林雪景网红咖啡", price: "人均¥45–75", priceCny: 60, note: "禾木村口伴河而建的木屋咖啡厅，徒步观景台归来喝杯热拿铁看远山雪峰极惬意", lat: 48.5684, lng: 87.4441 }
      ],
      tip: "喀纳斯景区内餐饮物价普遍高于布尔津县城，建议在布尔津提前备些水果与便携干粮；拍摄神仙湾、月亮湾与卧龙湾三湾晨雾建议徒步木栈道串联，全程约 5 公里风景绝佳。"
    }
  },

  york: {
    stay: {
      districts: [
        { name: "罗马城墙内老城核心 (Inside the City Walls)", tag: "首推 · 肉铺街与大教堂步行圈", why: "约克大教堂、肉铺街 (The Shambles)、贝蒂茶室与中世纪城墙步道出门即达。" },
        { name: "约克火车站与米克尔门 (Station & Micklegate)", tag: "铁路中转与潮流酒馆", why: "伦敦至爱丁堡东海岸干线黄金中转站，步行 5 分钟进老城，周边高端酒店与独立小店密集。" },
        { name: "布瑟姆林荫区 (Bootham)", tag: "静谧乔治亚联排别墅", why: "大教堂北侧城门外，树荫优雅安静，精品家庭旅馆与高口碑 B&B 集中。" }
      ],
      avoid: "约克老城停车极贵且几乎全为步行街，乘火车抵达最为省心；自驾游客建议停在外围 Park & Ride 或选城墙外带车位的酒店。",
      priceTiers: { budget: "¥580–980/晚", mid: "¥1,350–2,450/晚", luxury: "¥3,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Safestay York Micklegate", query: "Safestay York Micklegate, York, United Kingdom", area: "米克尔门老街", priceCny: 420, priceHint: "约¥300–580", note: "18 世纪二级保护乔治亚古宅改造的设计青旅，距火车站仅步行 5 分钟", lat: 53.9566, lng: -1.0872 },
        { tier: "舒适/连锁", name: "Principal York", query: "The Milner York, York, United Kingdom", area: "约克火车站正旁", priceCny: 1680, priceHint: "约¥1,350–2,200", note: "1878 年维多利亚火车站大酒店，红砖花园直面约克大教堂远景，历史感十足", lat: 53.9591, lng: -1.0918 },
        { tier: "口碑精品", name: "No.1 by GuestHouse York", query: "No.1 by GuestHouse York, York, United Kingdom", area: "布瑟姆林荫大道", priceCny: 2250, priceHint: "约¥1,850–2,950", note: "乔治亚联排豪宅打造的英伦设计精品，24 小时免费零食储藏室与地下温泉水疗极受好评", lat: 53.9646, lng: -1.0882 },
        { tier: "传奇奢华", name: "The Grand, York", query: "The Grand York, York, United Kingdom", area: "城墙内车站东侧", priceCny: 3150, priceHint: "约¥2,600–4,200", note: "爱德华时期东北铁路公司总部改造的约克唯一五星酒店，附设知名烹饪学校与顶配下午茶", lat: 53.9582, lng: -1.0878 }
      ]
    },
    food: {
      budgetText: "约克郡布丁卷与市集 ¥75–130 · 英式酒馆与下午茶 ¥220–420",
      dishes: [
        { name: "约克郡烤牛肉布丁卷 (Yorkshire Pudding Wrap)", price: "£9–12", note: "把整张现烤蓬松约克郡布丁铺平，卷入慢烤牛肉、肉汁、鼠尾草洋葱馅与烤时蔬" },
        { name: "传统英式三层下午茶 (Bettys Afternoon Tea)", price: "£42–55/人", note: "百年名店银器呈上的手指三明治、现烤温热司康配凝脂奶油与果酱、精致法式甜点" },
        { name: "英式周日烤肉与肉馅派 (Sunday Roast & Ale Pie)", price: "£18–26", note: "约克郡本地艾尔啤酒慢炖牛肉派，配土豆泥、豌豆与浓郁肉汁，冬日最暖胃" }
      ],
      spots: [
        { name: "Bettys Café Tea Rooms", query: "Bettys Cafe Tea Rooms, York, United Kingdom", type: "1919 年全英传奇茶室", price: "人均¥220–380", priceCny: 300, note: "圣海伦广场地标名店，现烤胖流氓干果司康 Fat Rascal 与传统下午茶必体验", lat: 53.9598, lng: -1.0836 },
        { name: "The York Roast Co.", query: "The York Roast Co., York, United Kingdom", type: "网红约克郡布丁卷发源地", price: "人均¥85–125", priceCny: 105, note: "石门街与肉铺街旁人气极旺的小店，手握热腾腾烤牛肉布丁卷边走边吃绝佳", lat: 53.9604, lng: -1.0818 },
        { name: "Ye Olde Starre Inne", query: "Ye Olde Starre Inne, York, United Kingdom", type: "1644 年约克最古老持牌酒馆", price: "人均¥140–220", priceCny: 180, note: "藏于石门街小巷的历史名馆，英国内战时期曾作野战医院，本地鲜啤配传统派极地道", lat: 53.9606, lng: -1.0825 },
        { name: "Skosh", query: "Skosh, York, United Kingdom", type: "米其林必比登现代创意小馆", price: "人均¥320–480", priceCny: 400, note: "米克尔门街上全城最难订的明星餐厅，以亚洲香料与英伦时令食材碰撞惊艳味蕾", lat: 53.9571, lng: -1.0868 }
      ],
      tip: "肉铺街 (The Shambles) 酷似《哈利波特》对角巷，上午 9 点前拍照人最少；贝蒂茶室一楼茶室不接受预约需排队，若想省时间可提前在官网预订楼上 Belmont Room 下午茶。"
    }
  },

  brasov: {
    stay: {
      districts: [
        { name: "议会广场与黑教堂老城 (Piața Sfatului / Centrul Vechi)", tag: "首推 · 坦帕山脚彩色中世纪", why: "萨克森彩墙建筑、黑教堂、绳索街与坦帕山缆车全在步行 10 分钟圈，出门即享古镇氛围。" },
        { name: "斯凯老区 (Șcheii Brașovului)", tag: "静谧红瓦山谷老街", why: "紧邻老城西南侧的传统罗马尼亚老聚落，鹅卵石小巷安静优雅，精品别墅民宿多。" }
      ],
      avoid: "火车站与特拉克托鲁尔新区 (Tractorul) 距老城约 3–4 公里，除赶早班火车外不建议远离老城中心。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥580–1,180/晚", luxury: "¥1,650+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Secret Boutique Hostel", query: "Secret Boutique Hostel, Brasov, Romania", area: "老城核心旁", priceCny: 210, priceHint: "约¥150–290", note: "干净温暖的高口碑精品青旅，距议会广场仅步行 5 分钟，提供布兰城堡拼团资讯", lat: 45.6438, lng: 25.5868 },
        { tier: "舒适/连锁", name: "Radisson Blu Aurum Hotel, Brașov", query: "Radisson Blu Aurum Hotel Brasov, Brasov, Romania", area: "中央公园旁", priceCny: 1080, priceHint: "约¥880–1,450", note: "老城边缘崭新的丽笙蓝标五星，带屋顶恒温泳池与全景露台，步行 6 分钟至主广场", lat: 45.6462, lng: 25.5924 },
        { tier: "口碑精品", name: "Casa Wagner Brașov", query: "Casa Wagner Brasov, Brasov, Romania", area: "议会广场正面", priceCny: 780, priceHint: "约¥620–1,020", note: "1477 年历史建筑改造的复古精品酒店，推窗直望黑教堂与山顶“BRASOV”巨字标志", lat: 45.6424, lng: 25.5892 },
        { tier: "传奇奢华", name: "Hotel Aro Palace", query: "Hotel Aro Palace, Brasov, Romania", area: "老城中央公园正对", priceCny: 1280, priceHint: "约¥1,020–1,680", note: "1939 年落成的布拉索夫传奇老牌五星，顶层 Belvedere 酒吧俯瞰全城雪峰与红瓦", lat: 45.6448, lng: 25.5906 }
      ]
    },
    food: {
      budgetText: "烟囱卷与街边烤肉 ¥30–60 · 特兰西瓦尼亚正餐 ¥110–210",
      dishes: [
        { name: "酸菜肉卷配玉米粥 (Sarmale cu Mămăligă)", price: "45–65 RON", note: "罗马尼亚国民硬菜：腌卷心菜叶裹猪肉大米慢炖，配金黄玉米糊、酸奶油与青椒" },
        { name: "油炸奶酪甜甜圈 (Papanași)", price: "32–48 RON", note: "罗马尼亚必吃甜点：现炸外酥内软的农家干酪大圆环，淋满浓厚酸奶油与蓝莓/樱桃果酱" },
        { name: "牛肉酸汤面包碗 (Ciorbă de Văcuță / de Burtă)", price: "28–40 RON", note: "特兰西瓦尼亚特色微酸牛肉蔬果汤或蒜香奶油牛肚汤，配现烤圆面包极暖胃" }
      ],
      spots: [
        { name: "Sergiana", query: "Sergiana, Brasov, Romania", type: "老城地窖传奇罗餐", price: "人均¥110–170", priceCny: 140, note: "布拉索夫最负盛名的传统砖拱地窖餐馆，酸菜肉卷、猪油脆渣开胃菜与 Papanași 必点", lat: 45.6435, lng: 25.5914 },
        { name: "La Ceaun", query: "La Ceaun, Brasov, Romania", type: "黑教堂旁人气铁锅菜", price: "人均¥100–160", priceCny: 130, note: "主打明火大铁锅慢炖的传统炖肉与浓郁牛肚汤，分量扎实、位置极佳", lat: 45.6416, lng: 25.5889 },
        { name: "Bistro de l'Arte", query: "Bistro de l'Arte, Brasov, Romania", type: "文艺庭院新派罗餐", price: "人均¥150–230", priceCny: 190, note: "16 世纪石屋改建的先锋慢食餐厅，用特兰西瓦尼亚本地小农食材演绎精致料理", lat: 45.6431, lng: 25.5876 },
        { name: "CH9 Specialty Coffee", query: "CH9 Specialty Coffee, Brasov, Romania", type: "黑教堂正面精品咖啡", price: "人均¥35–60", priceCny: 48, note: "直面哥特黑教堂的独立烘焙咖啡馆，手冲单品与现烤牛角包堪称全城最佳", lat: 45.6411, lng: 25.5878 }
      ],
      tip: "布拉索夫是游览“吸血鬼城堡”布兰城堡 (Bran Castle，车程 40 分钟) 与佩莱什宫 (Peleș Castle) 的黄金据点；喀尔巴阡山区野生棕熊出没频繁，徒步坦帕山务必走主道并在天黑前下山。"
    }
  },

  tekapo: {
    stay: {
      districts: [
        { name: "蒂卡波湖畔与镇中心 (Lakefront & Village)", tag: "首推 · 观星与好牧羊人教堂步行圈", why: "步行 5–10 分钟即达好牧羊人教堂、蒂卡波温泉与湖滨餐厅，半夜拍银河最省心。" },
        { name: "东岸山坡度假别墅区 (East Hill / Lochinver)", tag: "无遮挡雪山碧湖全景", why: "地势稍高且远离公路车灯，独栋玻璃屋与奢华观星别墅集中，适合家庭与自驾情侣。" }
      ],
      avoid: "蒂卡波湖全镇房源稀少且属于国际暗夜星空保护区核心，旺季（11–4 月鲁冰花与观星季）至少提前 3–5 个月订房；如满房可退居 45 分钟车程的 Twizel。",
      priceTiers: { budget: "¥580–1,080/晚", mid: "¥1,550–2,850/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Haka House Lake Tekapo", query: "Haka House Lake Tekapo, Lake Tekapo, New Zealand", area: "湖畔西侧一线", priceCny: 560, priceHint: "约¥380–820", note: "坐拥全镇最绝美湖景大厅的标杆青旅（原 YHA），落地大窗直面冰川碧湖与雪峰", lat: -44.0038, lng: 170.4742 },
        { tier: "舒适/连锁", name: "Peppers Bluewater Resort", query: "Peppers Bluewater Resort, Lake Tekapo, New Zealand", area: "镇中心西侧坡地", priceCny: 1780, priceHint: "约¥1,400–2,400", note: "蒂卡波湖规模最大的成熟度假村，湖景套房与联排别墅宽敞舒适，餐厅水准稳健", lat: -44.0046, lng: 170.4728 },
        { tier: "口碑精品", name: "The Godley Hotel", query: "The Godley Hotel, Lake Tekapo, New Zealand", area: "镇中心湖岸核心", priceCny: 1380, priceHint: "约¥1,080–1,850", note: "占据镇中心黄金湖滨位置的老牌酒店，楼下即超市与餐厅，步行 6 分钟至教堂", lat: -44.0045, lng: 170.4776 },
        { tier: "高端度假", name: "Ranginui Retreat", query: "Ranginui Retreat, Lake Tekapo, New Zealand", area: "约翰山北麓秘境", priceCny: 4200, priceHint: "约¥3,500–5,500", note: "背靠雪山直面蒂卡波湖的顶级奢华隐居庄园，零光污染私家露台观银河体验无双", lat: -43.9886, lng: 170.4642 }
      ]
    },
    food: {
      budgetText: "湖畔派与咖啡 ¥70–130 · 冰川三文鱼正餐 ¥190–360",
      dishes: [
        { name: "库克山高山冰川三文鱼刺身 (Aoraki Mt Cook Alpine Salmon)", price: "NZ$32–48", note: "周边冰川融水运河冷泉养殖，鱼肉橘红紧实、油脂甘甜毫无土腥味，全南岛头牌" },
        { name: "新西兰高地烤羊排与鹿肉 (High Country Lamb & Venison)", price: "NZ$42–58", note: "麦肯齐盆地天然草饲小羊排，炭火煎至五分熟配薄荷迷迭香红酒汁" },
        { name: "新西兰酥皮肉派与长黑咖啡 (Meat Pie & Flat White)", price: "NZ$12–18", note: "鹿肉红酒派或培根芝士蛋派，配一杯丝滑澳白咖啡，环湖公路自驾最佳补给" }
      ],
      spots: [
        { name: "Kohan Restaurant", query: "Kohan Restaurant, Lake Tekapo, New Zealand", type: "现象级湖景日料三文鱼名店", price: "人均¥180–280", priceCny: 230, note: "蒂卡波湖排队王，招牌冰川三文鱼刺身与日式便当极鲜，落地窗直面碧湖，务必提前订位", lat: -44.0046, lng: 170.4784 },
        { name: "Astro Cafe", query: "Astro Cafe Mount John, Lake Tekapo, New Zealand", type: "约翰山天文台玻璃穹顶咖啡", price: "人均¥75–130", priceCny: 100, note: "Lonely Planet 盛赞的“地球与天堂之间”山顶咖啡馆，360° 俯瞰牛奶蓝湖泊与南阿尔卑斯雪峰", lat: -43.9856, lng: 170.4649 },
        { name: "Dark Sky Diner", query: "Dark Sky Diner, Lake Tekapo, New Zealand", type: "暗夜星空主题湖景餐厅", price: "人均¥190–300", priceCny: 245, note: "与暗夜星空观星中心相连的现代湖景餐馆，新西兰鹿肉、羊排与精酿啤酒水准出色", lat: -44.0042, lng: 170.4788 },
        { name: "TLV Restaurant & Bar", query: "TLV Restaurant and Bar, Lake Tekapo, New Zealand", type: "镇中心二楼湖景西餐", price: "人均¥210–330", priceCny: 270, note: "坐拥开阔阳台与壁炉的优雅餐厅，碳烤牛排、青口贝与中奥塔哥黑皮诺搭配极佳", lat: -44.0048, lng: 170.4774 }
      ],
      tip: "在好牧羊人教堂夜间拍银河请严格关闭汽车远光灯与手机手电筒，尊重暗夜保护区礼仪；镇上 Four Square 超市商品齐全，11 月底至 12 月中旬为湖畔野生鲁冰花盛花期。"
    }
  },

  saranda: {
    stay: {
      districts: [
        { name: "萨兰达海滨大道与中心港 (Promenade & Port)", tag: "首推 · 渡轮与海鲜步行圈", why: "直通希腊科孚岛的渡轮码头、棕榈海滨步道与海鲜餐馆近在咫尺，无车也能玩转。" },
        { name: "科德拉与城南新海滩 (Kodrra / South Beach)", tag: "海景泳池酒店集中", why: "沿通往克萨米尔的海岸线分布大量现代海景精品酒店，海水比港口更清澈。" },
        { name: "克萨米尔白沙滩 (Ksamil)", tag: "巴尔干马尔代夫", why: "距萨兰达南侧 15 公里，松石蓝浅海与四座无人小岛绝美，适合专程住 1–2 晚玩海。" }
      ],
      avoid: "7–8 月旺季克萨米尔海滩人满为患且遮阳伞收费高昂，5–6 月或 9 月初前往水温宜人且体验极佳。",
      priceTiers: { budget: "¥180–360/晚", mid: "¥520–1,080/晚", luxury: "¥1,650+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Saranda Backpackers", query: "Saranda Backpackers, Sarande, Albania", area: "老城海滨西侧", priceCny: 160, priceHint: "约¥110–220", note: "步行即达海滩与渡轮码头，露台吊床直面爱奥尼亚海日落的口碑青旅", lat: 39.8726, lng: 20.0018 },
        { tier: "舒适/连锁", name: "Bougainville Bay Hotel", query: "Bougainville Bay Hotel, Sarande, Albania", area: "城南三角梅海湾", priceCny: 980, priceHint: "约¥780–1,450", note: "带私家沙滩、无边泳池与水疗的大型海滨度假酒店，视野直望科孚岛", lat: 39.8654, lng: 20.0148 },
        { tier: "口碑精品", name: "Hotel Demi", query: "Hotel Demi, Sarande, Albania", area: "城南海滨一线", priceCny: 1180, priceHint: "约¥920–1,680", note: "设计摩登精致的一线海景精品酒店，私家海滩躺椅与海景早餐口碑极佳", lat: 39.8672, lng: 20.0124 },
        { tier: "高端度假", name: "Santa Quaranta Premium Resort", query: "Santa Quaranta Premium Resort, Sarande, Albania", area: "城南海湾半岛", priceCny: 1450, priceHint: "约¥1,150–2,100", note: "萨兰达最具名气的五星海滨度假村，碧海白沙泳池池畔氛围松弛度假感拉满", lat: 39.8588, lng: 20.0196 }
      ]
    },
    food: {
      budgetText: "酥皮馅饼与烤肉 ¥30–60 · 爱奥尼亚海鲜正餐 ¥110–210",
      dishes: [
        { name: "布特林特泻湖青口贝 (Butrint Mussels)", price: "900–1,400 ALL", note: "邻近世界遗产布特林特咸淡水湖盛产的极肥美青口贝，白葡萄酒大蒜清煮鲜掉眉毛" },
        { name: "炭烤爱奥尼亚海鲜拼盘 (Grilled Seafood Platter)", price: "2,200–3,500 ALL", note: "现捕海鲷、烤章鱼须、大虾与鱿鱼淋橄榄油柠檬汁，价格仅为对岸希腊的一半" },
        { name: "阿尔巴尼亚酸奶陶锅烤羊肉 (Tavë Kosi)", price: "1,000–1,500 ALL", note: "国民传统硬菜：嫩羊肉与大米裹以鸡蛋酸奶糊入陶钵烤至表皮金黄微焦" }
      ],
      spots: [
        { name: "Haxhi", query: "Restaurant Haxhi, Sarande, Albania", type: "老牌复古人气海鲜馆", price: "人均¥110–175", priceCny: 142, note: "满屋航海复古装饰的传奇小馆，大虾意面、烤章鱼与布特林特青口分量豪爽", lat: 39.8734, lng: 20.0086 },
        { name: "Mare Nostrum Cuisine", query: "Mare Nostrum Cuisine, Sarande, Albania", type: "高口碑精致地中海菜", price: "人均¥140–220", priceCny: 180, note: "萨兰达公认品质最稳的创意海鲜餐厅，金枪鱼鞑靼、烤海鲈鱼与本地白葡萄酒极佳", lat: 39.8712, lng: 20.0098 },
        { name: "The Mussel House", query: "The Mussel House, Ksamil, Albania", type: "布特林特湖畔青口专营店", price: "人均¥120–190", priceCny: 155, note: "建在泻湖养殖场旁的绝美水景餐厅，十余种做法现捞现煮青口贝，夕阳绝美", lat: 39.7962, lng: 20.0234 },
        { name: "Lekursi Castle Restaurant", query: "Lekursi Castle, Sarande, Albania", type: "山顶古堡日落全景餐厅", price: "人均¥120–185", priceCny: 150, note: "坐落于 16 世纪山顶古堡遗址，360° 俯瞰萨兰达海湾、科孚岛与布特林特湖晚霞", lat: 39.8664, lng: 20.0258 }
      ],
      tip: "从萨兰达乘高速水翼船仅 30 分钟即可直达希腊科孚岛，且往返世界遗产布特林特古城遗址与蓝眼睛泉 (Blue Eye) 均在半小时车程内；部分小馆仅收现金（列克或欧元），建议随身备现钞。"
    }
  },

  sibiu: {
    stay: {
      districts: [
        { name: "上城三大广场核心 (Piața Mare & Piața Mică)", tag: "首推 · 屋顶之眼古镇中心", why: "标志性“睁眼屋顶”老宅、谎言桥、布鲁肯塔尔博物馆与露天咖啡座出门即达。" },
        { name: "下城老手工艺街区 (Orașul de Jos)", tag: "静谧历史与高性价比", why: "经阶梯通道下坡即达，中世纪彩墙民居更有生活烟火气，精品民宿安静实惠。" }
      ],
      avoid: "城郊工业带及机场公路旁缺乏中世纪风情，锡比乌老城体量紧凑，务必住进上下城步行圈。",
      priceTiers: { budget: "¥210–390/晚", mid: "¥520–1,050/晚", luxury: "¥1,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "PanGeea Hostel", query: "PanGeea Hostel, Sibiu, Romania", area: "下城近小广场", priceCny: 180, priceHint: "约¥130–250", note: "步行 5 分钟至谎言桥的温馨花园青旅，厨房宽敞、社交氛围极友好", lat: 45.7998, lng: 24.1516 },
        { tier: "舒适/连锁", name: "Mercure Sibiu Arsenal", query: "Mercure Sibiu Arsenal, Sibiu, Romania", area: "南城门绿荫区", priceCny: 680, priceHint: "约¥540–880", note: "雅高旗下现代四星，设计融入复古工业元素，步行 10 分钟入老城且停车方便", lat: 45.7882, lng: 24.1496 },
        { tier: "口碑精品", name: "Art Hotel Sibiu", query: "Art Hotel Sibiu, Sibiu, Romania", area: "上城老城核心", priceCny: 880, priceHint: "约¥720–1,150", note: "紧邻大广场的优雅四星精品，保留历史木梁与拱顶，早餐品质全城领先", lat: 45.7964, lng: 24.1492 },
        { tier: "传奇奢华", name: "Noblesse Boutique Resort", query: "Noblesse Boutique Resort, Sibiu, Romania", area: "老城西缘安静街区", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "锡比乌顶流五星精品奢华酒店，古典巴洛克与现代舒适结合，带精致花园与水疗", lat: 45.7942, lng: 24.1418 }
      ]
    },
    food: {
      budgetText: "集市糕点与酸汤 ¥30–55 · 特兰西瓦尼亚正餐 ¥105–195",
      dishes: [
        { name: "锡比乌山羊奶酪玉米糊 (Bulz Ciobănesc)", price: "38–55 RON", note: "喀尔巴阡牧羊人招牌硬菜：热玉米粥包入烟熏绵羊奶酪烤至拉丝，顶放焦香培根与荷包蛋" },
        { name: "熏肉豆子酸汤 (Ciorbă de Fasole cu Afumătură)", price: "26–38 RON", note: "慢炖烟熏猪肘肉与白芸豆配紫洋葱丝，盛在掏空的酥脆酸种面包碗里" },
        { name: "萨克森苹果卷与热干酪甜甜圈 (Ștrudel & Papanași)", price: "28–42 RON", note: "融合奥匈帝国与罗马尼亚传统的肉桂苹果酥卷配香草酱，以及现炸干酪甜甜圈" }
      ],
      spots: [
        { name: "Crama Sibiul Vechi", query: "Crama Sibiul Vechi, Sibiu, Romania", type: "老城地窖传统罗餐标杆", price: "人均¥100–160", priceCny: 130, note: "砖砌酒窖氛围极佳，酸菜肉卷、牧羊人奶酪玉米糊与自酿李子白兰地 Țuică 必试", lat: 45.7949, lng: 24.1526 },
        { name: "Kulinarium", query: "Kulinarium, Sibiu, Romania", type: "小广场口碑精致餐馆", price: "人均¥140–220", priceCny: 180, note: "直面谎言桥与大教堂钟楼的露天位极美，慢烤鸭腿与创意特兰西瓦尼亚菜俱佳", lat: 45.7982, lng: 24.1511 },
        { name: "La Turn", query: "La Turn, Sibiu, Romania", type: "议会塔下经典露台餐厅", price: "人均¥130–200", priceCny: 165, note: "占据大广场与议会塔交界黄金位，传统牛排、酸汤与罗马尼亚本土红酒水准稳健", lat: 45.7975, lng: 24.1518 },
        { name: "Arhiva de Cafea și Ceai", query: "Arhiva de Cafea si Ceai, Sibiu, Romania", type: "复古阁楼精品咖啡馆", price: "人均¥35–55", priceCny: 45, note: "藏于老城中庭的静谧咖啡馆，现烘单品手冲与老城屋顶窗景相得益彰", lat: 45.7956, lng: 24.1502 }
      ],
      tip: "锡比乌是 2019 年“欧洲美食之都”，且是自驾世界最美盘山公路——特兰斯法格拉山公路 (Transfăgărășan，通常 6 月底至 10 月底通车) 的绝佳出发基地。"
    }
  },

  bolzano: {
    stay: {
      districts: [
        { name: "瓦尔特广场与拱廊老城 (Piazza Walther & Portici)", tag: "首推 · 多洛米蒂门户核心", why: "冰人奥茨考古博物馆、中世纪拱廊购物街、火车站与去雷农高原的缆车全部步行 8 分钟内可达。" },
        { name: "格里斯葡萄园住宅区 (Gries)", tag: "静谧酒庄与雪山视野", why: "塔尔韦拉河西岸，拉格瑞葡萄园环绕着优雅的奥匈别墅酒店，清静高雅。" }
      ],
      avoid: "城南博尔扎诺工业区 (Zona Industriale) 距老城较远且毫无阿尔卑斯风情，建议选老城广场周边或河畔格里斯区。",
      priceTiers: { budget: "¥580–980/晚", mid: "¥1,350–2,450/晚", luxury: "¥3,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "B&B Hotel Bolzano", query: "B&B Hotel Bolzano, Bolzano, Italy", area: "城南交通枢纽", priceCny: 680, priceHint: "约¥540–880", note: "干净标准的欧洲平价连锁，自驾进出多洛米蒂高速口方便，性价比在南蒂罗尔极难得", lat: 46.4768, lng: 11.3316 },
        { tier: "舒适/连锁", name: "Stadt Hotel Città", query: "Stadt Hotel Citta, Bolzano, Italy", area: "瓦尔特广场正面", priceCny: 1680, priceHint: "约¥1,350–2,200", note: "1913 年创立的广场地标四星，推窗即见哥特大教堂彩色瓦顶与多洛米蒂玫瑰峰", lat: 46.4981, lng: 11.3542 },
        { tier: "口碑精品", name: "Parkhotel Laurin", query: "Parkhotel Laurin, Bolzano, Italy", area: "火车站与老城间私家公园", priceCny: 2350, priceHint: "约¥1,900–3,200", note: "1910 年新艺术运动传奇名店，百年私家花园藏着泳池，Laurin Bar 爵士壁画酒吧闻名全意", lat: 46.4976, lng: 11.3568 },
        { tier: "传奇奢华", name: "Castel Hörtenberg", query: "Castel Hortenberg, Bolzano, Italy", area: "老城北侧百年古堡", priceCny: 3450, priceHint: "约¥2,800–4,600", note: "16 世纪文艺复兴贵族古堡改造的五星奢华隐居，葡萄园、恒温泳池与水疗极尽优雅", lat: 46.5016, lng: 11.3586 }
      ]
    },
    food: {
      budgetText: "农夫市集与苹果卷 ¥65–110 · 南蒂罗尔德意融合正餐 ¥210–360",
      dishes: [
        { name: "蒂罗尔三色面包丸子 (Canederli / Knödel)", price: "€13–18", note: "南蒂罗尔灵魂主食：菠菜、甜菜根与熏火腿风味手工面包团，浇棕色黄油与帕玛森芝士" },
        { name: "半月形菠菜芝士饺 (Schlutzkrapfen)", price: "€14–19", note: "裸麦面皮包入高山菠菜与农家干酪，淋香葱融化黄油，德意边境美食完美结晶" },
        { name: "南蒂罗尔烟熏火腿与拉格瑞红酒 (Speck & Lagrein)", price: "€16–24", note: "阿尔卑斯冷杉轻熏风干火腿配脆黑麦饼 Schüttelbrot，搭一杯本地深宝石红 Lagrein 佳酿" }
      ],
      spots: [
        { name: "Vögele", query: "Vogele, Bolzano, Italy", type: "1277 年历史酒馆名店", price: "人均¥210–320", priceCny: 265, note: "歌德曾下榻光顾的百年木镶板老馆，菠菜饺、面包丸子与炖鹿肉水准堪称南蒂罗尔标杆", lat: 46.5002, lng: 11.3524 },
        { name: "Hopfen & Co. - Wirtshaus Bozner Bier", query: "Hopfen & Co, Bolzano, Italy", type: "百草广场自酿啤酒屋", price: "人均¥160–240", priceCny: 200, note: "博尔扎诺最热闹的自酿精酿酒馆，脆皮烤猪肘、香肠拼盘与鲜打拉格啤酒极畅快", lat: 46.5001, lng: 11.3532 },
        { name: "Forsterbräu Central", query: "Forsterbrau Central, Bolzano, Italy", type: "老城百年福斯特酒馆", price: "人均¥180–270", priceCny: 225, note: "南蒂罗尔国民啤酒品牌旗舰餐馆，德式硬菜与意式烩饭兼备，氛围温暖热情", lat: 46.4994, lng: 11.3521 },
        { name: "Piazza delle Erbe Market", query: "Piazza delle Erbe, Bolzano, Italy", type: "百年阿尔卑斯露天集市", price: "人均¥45–85", priceCny: 65, note: "周一至周六摆满鲜脆南蒂罗尔苹果、烟熏火腿、高山奶酪与现烤黑麦面包的宝藏市集", lat: 46.5001, lng: 11.3529 }
      ],
      tip: "博尔扎诺德意双语并行，是前往多洛米蒂富内斯山谷与奥蒂塞伊的黄金铁路门户；看 5,300 年前的冰人奥茨木乃伊 (South Tyrol Museum of Archaeology) 务必提前网购免排队票。"
    }
  },

  issyk_kul: {
    stay: {
      districts: [
        { name: "卡拉科尔镇中心 (Karakol Town Center)", tag: "首推 · 天山徒步大本营", why: "东干清真寺、木制圣三一大教堂、户外装备租赁与去阿拉库尔高山湖的越野车集散点全在此。" },
        { name: "乔尔蓬阿塔北岸湖滨 (Cholpon-Ata)", tag: "伊塞克湖海滨度假", why: "伊塞克湖最热闹的夏季湖滨度假带，岩画公园与大型湖景温泉度假村集中。" },
        { name: "杰季奥古兹与南岸毡房营地 (Jeti-Oguz / South Shore)", tag: "红岩峡谷与星空毡房", why: "南岸比北岸原始野性，适合住进草原毡房 Yurt Camp 体验游牧慢生活与无敌银河。" }
      ],
      avoid: "若核心目标是天山徒步（如阿拉库尔湖 Ala-Kul 或阿尔滕阿拉善温泉谷），务必住卡拉科尔镇内，切勿误住湖西端或北岸远离登山口的城镇。",
      priceTiers: { budget: "¥130–280/晚", mid: "¥420–850/晚", luxury: "¥1,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Duuet Hostel", query: "Duuet Hostel, Karakol, Kyrgyzstan", area: "卡拉科尔镇中心", priceCny: 130, priceHint: "约¥90–190", note: "全吉尔吉斯斯坦口碑最顶的徒步客青旅，自带人气精品咖啡馆与完整拼车向导信息", lat: 42.4908, lng: 78.3964 },
        { tier: "舒适/连锁", name: "Green Yard Boutique Hotel", query: "Green Yard Boutique Hotel, Karakol, Kyrgyzstan", area: "卡拉科尔西侧安静街区", priceCny: 540, priceHint: "约¥420–720", note: "绿荫庭院与整洁现代客房兼备的口碑四星，热淋浴充足、徒步归来休整极舒适", lat: 42.4876, lng: 78.3824 },
        { tier: "口碑精品", name: "Karagat Hotel", query: "Karagat Hotel, Karakol, Kyrgyzstan", area: "卡拉科尔主干道旁", priceCny: 680, priceHint: "约¥540–880", note: "镇上设施最现代完善的四星级酒店，滑雪季与徒步季服务规范、早餐丰盛", lat: 42.4932, lng: 78.3992 },
        { tier: "高端度假", name: "Karakol Yurt Camp by Matsunoki", query: "Karakol, Issyk-Kul, Kyrgyzstan", area: "卡拉科尔城郊山谷", priceCny: 1180, priceHint: "约¥950–1,600", note: "精致奢华风改良游牧毡房营地，兼具独立暖气卫浴与雪山草原星空体验", lat: 42.4682, lng: 78.4126 }
      ]
    },
    food: {
      budgetText: "东干凉粉与烤串 ¥20–45 · 游牧烤肉正餐 ¥65–120",
      dishes: [
        { name: "卡拉科尔东干醋辣凉粉面 (Ashlan-Fu)", price: "100–160 KGS", note: "卡拉科尔全国闻名的灵魂小吃：手工拉面配豌豆凉粉、韭菜醋辣冷汤与酥炸油饼" },
        { name: "吉尔吉斯手抓羊肉面 (Beshbarmak)", price: "350–500 KGS", note: "游牧国菜“五指饭”：清水慢炖马肉或羊肉手撕铺在宽面片上，浇热洋葱肉汤" },
        { name: "天山拉条子拌面与大烤串 (Lagman & Shashlik)", price: "280–420 KGS", note: "筋道手工扯面配炒牛肉甜椒蔬菜，再来几串炭火肥瘦相间的绵羊肉大串" }
      ],
      spots: [
        { name: "Café Zarina", query: "Cafe Zarina, Karakol, Kyrgyzstan", type: "老牌人气中亚融合馆", price: "人均¥55–90", priceCny: 72, note: "卡拉科尔最受背包客与本地人欢迎的温暖小馆，拌面、饺子与东干凉粉水准稳定", lat: 42.4926, lng: 78.3942 },
        { name: "Dastorkon", query: "Dastorkon, Karakol, Kyrgyzstan", type: "高口碑传统吉尔吉斯餐厅", price: "人均¥75–125", priceCny: 100, note: "装潢充满游牧织毯风情，必点手抓羊肉面、烤羊排与传统发酵马奶酒 Kymyz", lat: 42.4892, lng: 78.3968 },
        { name: "Fat Cat Cafe", query: "Fat Cat Cafe, Karakol, Kyrgyzstan", type: "徒步客最爱精品咖啡早午餐", price: "人均¥45–80", priceCny: 62, note: "全镇最像样的现磨咖啡、法式吐司与三明治店，出山后补充咖啡因首选", lat: 42.4911, lng: 78.3956 },
        { name: "Karakol Ashlan-Fu Alley", query: "Buguu Bazaar, Karakol, Kyrgyzstan", type: "巴扎东干凉粉食巷", price: "人均¥15–30", priceCny: 22, note: "大巴扎旁一整条专卖 Ashlan-Fu 的东干摊位，十块钱人民币吃到最地道的酸辣爽口", lat: 42.4958, lng: 78.3932 }
      ],
      tip: "每周日清晨 6:00–10:00 镇郊举办中亚最壮观的卡拉科尔牲畜大巴扎 (Animal Market)，牧民赶着牛羊马匹现场交易极富冲击力；徒步阿拉库尔湖海拔近 3,900 米，仅限 6 月底至 9 月中旬无雪期通行。"
    }
  },

  khorog: {
    stay: {
      districts: [
        { name: "列宁大街与中央公园周边 (Lenin Street / Central Park)", tag: "首推 · 帕米尔补给核心", why: "银行取现、帕米尔旅游信息中心 (PECTA)、中央公园与绝大部分餐馆都在这条河谷主街上。" },
        { name: "贡特河畔植物园高地 (Botanical Garden / Upper Khorog)", tag: "雪山峡谷全景静谧区", why: "背靠帕米尔峭壁，毗邻世界第二高海拔植物园，空气清冽且俯瞰整座山谷小城。" }
      ],
      avoid: "霍罗格夹在狭窄险峻的喷赤河谷中且紧邻阿富汗边境，切勿未经许可擅自越界拍照或夜间独行偏僻河岸。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥420–820/晚", luxury: "¥1,100+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Pamir Lodge", query: "Pamir Lodge, Khorog, Tajikistan", area: "霍罗格山坡", priceCny: 150, priceHint: "约¥110–210", note: "帕米尔公路摩旅、骑行与背包客几十年口口相传的传奇据点，拼车去瓦罕走廊信息最灵通", lat: 37.4932, lng: 71.5564 },
        { tier: "舒适/连锁", name: "Lal Hotel", query: "Lal Hotel, Khorog, Tajikistan", area: "列宁大街西段", priceCny: 540, priceHint: "约¥420–720", note: "全镇最干净现代的精品商务酒店之一，热水强劲、Wi-Fi 稳定，配俯瞰河谷的早餐厅", lat: 37.4892, lng: 71.5476 },
        { tier: "口碑精品", name: "Khorog Serena Inn", query: "Khorog Serena Inn, Khorog, Tajikistan", area: "帕米尔河谷西端", priceCny: 1180, priceHint: "约¥950–1,550", note: "阿迦汗旗下帕米尔唯一高端精品度假客栈，仅 6 间融合巴达赫尚木柱建筑美学的精致客房", lat: 37.4846, lng: 71.5248 },
        { tier: "高端度假", name: "Kive Hotel", query: "Kive Hotel, Khorog, Tajikistan", area: "列宁大街核心", priceCny: 460, priceHint: "约¥360–600", note: "位置极佳的现代舒适旅馆，步行 2 分钟即达中央公园与餐馆，自驾越野车停放安全", lat: 37.4902, lng: 71.5538 }
      ]
    },
    food: {
      budgetText: "高原咸奶茶与抓饭 ¥20–40 · 河谷餐馆正餐 ¥55–110",
      dishes: [
        { name: "帕米尔黄油咸奶茶 (Shirchoy)", price: "10–18 TJS", note: "巴达赫尚山区每日必喝：红茶加鲜奶、黄油、海盐与黑胡椒熬煮，泡入脆烤馕极耐饥" },
        { name: "巴达赫尚手工蒸饺与拉面 (Mantu & Lagman)", price: "30–50 TJS", note: "帕米尔高山羊肉洋葱馅大蒸饺配酸奶，以及热汤浓郁的手工拉面" },
        { name: "阿富汗香料手抓饭与烤肉串 (Kabuli Pulao & Shashlik)", price: "45–75 TJS", note: "隔河相邻的阿富汗巴达赫尚风味，长粒米焖葡萄干、胡萝卜丝与嫩羊肉，香气扑鼻" }
      ],
      spots: [
        { name: "Chaykhona Chor-Bogh", query: "Central Park, Khorog, Tajikistan", type: "中央公园河畔露天茶馆", price: "人均¥55–90", priceCny: 72, note: "建在咆哮贡特河岸大树下的传统凉亭茶馆，一边听水声一边吃烤肉串、手抓饭与冷啤", lat: 37.4906, lng: 71.5554 },
        { name: "Delhi Darbar", query: "Delhi Darbar, Khorog, Tajikistan", type: "帕米尔公路传奇印度菜", price: "人均¥65–110", priceCny: 88, note: "开在帕米尔深山里的神奇正宗北印餐馆，黄油鸡、蒜香馕与香料奶茶拯救厌倦羊肉的胃", lat: 37.4896, lng: 71.5512 },
        { name: "World Roof Cafe", query: "World Roof Cafe, Khorog, Tajikistan", type: "帕米尔探险者咖啡简餐", price: "人均¥50–85", priceCny: 68, note: "中央公园旁的现代温馨小馆，意式咖啡、手工披萨、汉堡与帕米尔当地菜均有提供", lat: 37.4904, lng: 71.5546 },
        { name: "Khorog Bazaar", query: "Khorog Bazaar, Khorog, Tajikistan", type: "高原河谷大集市", price: "人均¥20–40", priceCny: 30, note: "购买高原甜杏干、桑葚干、现烤厚馕与帕米尔手工羊毛袜 (Jurab) 的绝佳去处", lat: 37.4914, lng: 71.5608 }
      ],
      tip: "进入霍罗格及帕米尔地区必须提前办理 GBAO 许可；霍罗格是走 M41 帕米尔公路或南下瓦罕走廊前最后一座拥有可靠 ATM、诊所与全面物资补给的城市，建议在此休整 1–2 天适应海拔。"
    }
  },

  thimphu: {
    stay: {
      districts: [
        { name: "诺布林大街市中心 (Norzin Lam)", tag: "首推 · 无红绿灯首都步行圈", why: "纪念佛塔、手工艺品街、百年农夫市集与本地咖啡馆全在步行 10 分钟圈。" },
        { name: "莫提唐松林高地 (Motithang)", tag: "静谧松林奢华隐居", why: "背靠不丹国兽羚牛保护区与松树山谷，安缦喀拉、六善与泰姬塔什等顶级酒店云集。" },
        { name: "扎西却宗北侧河谷 (Tashichho Dzong Area)", tag: "庄严寺堡与河景", why: "紧邻不丹国家政教中心扎西却宗与旺楚河，环境庄严开阔、安保静谧。" }
      ],
      avoid: "不丹对国际游客征收每日可持续发展费 (SDF) 且需由持牌渠道或合规行程安排，预订奢华隐居酒店前务必核对是否含接送与餐食包价。",
      priceTiers: { budget: "¥380–750/晚", mid: "¥1,150–2,400/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hotel Phuntsho Pelri", query: "Hotel Phuntsho Pelri, Thimphu, Bhutan", area: "市中心近体育场", priceCny: 580, priceHint: "约¥450–780", note: "传统不丹彩绘木构风情的温馨三星老牌旅馆，步行可达诺布林大街与佛塔", lat: 27.4688, lng: 89.6402 },
        { tier: "舒适/连锁", name: "Le Méridien Thimphu", query: "Le Meridien Thimphu, Thimphu, Bhutan", area: "市中心核心", priceCny: 1980, priceHint: "约¥1,600–2,650", note: "万豪旗下市中心最具现代国际水准的五星酒店，配室内恒温泳池与全天候餐厅", lat: 27.4702, lng: 89.6396 },
        { tier: "口碑精品", name: "Taj Tashi Thimphu", query: "Taj Tashi, Thimphu, Bhutan", area: "旺楚河畔市中心", priceCny: 3650, priceHint: "约¥3,000–4,800", note: "泰姬集团代表作，宏伟宗堡式建筑搭配手绘佛教壁画，Chig-Ja-Gye 餐厅享誉全国", lat: 27.4768, lng: 89.6378 },
        { tier: "传奇奢华", name: "Six Senses Thimphu", query: "Six Senses Thimphu, Thimphu, Bhutan", area: "山顶苹果园“天空宫殿”", priceCny: 10800, priceHint: "约¥9,500+", note: "盘踞山巅俯瞰廷布山谷与世界最大释迦牟尼青铜坐佛，极简镜面水池倒映喜马拉雅云雾", lat: 27.4526, lng: 89.6542 }
      ]
    },
    food: {
      budgetText: "藏式饺子与茶馆 ¥35–70 · 传统不丹正餐 ¥120–260",
      dishes: [
        { name: "辣椒炖奶酪 (Ema Datshi)", price: "BTN 250–450", note: "不丹国菜之魂：新鲜或晒干的当地高山辣椒与浓郁耗牛奶酪慢炖，拌喜马拉雅红米饭极香辣" },
        { name: "腊猪肉炖萝卜干 (Phaksha Paa)", price: "BTN 380–580", note: "烟熏不丹猪肉片与红辣椒、干萝卜片同炒炖煮，咸香微辣极具山谷烟火气" },
        { name: "不丹手包蒸饺与酥油茶 (Momo & Suja)", price: "BTN 180–300", note: "牛肉、猪肉或奶酪白菜馅手工蒸饺，蘸火辣番茄花椒酱 Ezay，配咸香酥油茶" }
      ],
      spots: [
        { name: "Babesa Village Restaurant", query: "Babesa Village Restaurant, Thimphu, Bhutan", type: "600 年夯土古宅不丹菜", price: "人均¥130–210", priceCny: 170, note: "在 600 年历史的传统不丹农家老宅里席地而坐，品尝最原汁原味的辣椒奶酪与荞麦面", lat: 27.4342, lng: 89.6562 },
        { name: "Folk Heritage Museum Restaurant", query: "Folk Heritage Museum Restaurant, Thimphu, Bhutan", type: "民俗博物馆农家私房菜", price: "人均¥140–220", priceCny: 180, note: "午间供应极精致的不丹有机乡土套餐，配本地自酿热甜米酒 Ara，口碑极佳", lat: 27.4822, lng: 89.6318 },
        { name: "Ambient Café", query: "Ambient Cafe, Thimphu, Bhutan", type: "诺布林大街人气精品咖啡", price: "人均¥45–80", priceCny: 62, note: "廷布最受旅人与本地文艺青年喜爱的二楼咖啡馆，现磨手冲、胡萝卜蛋糕与早午餐均稳健", lat: 27.4729, lng: 89.6388 },
        { name: "Zombala 2", query: "Zombala 2, Thimphu, Bhutan", type: "本地人最爱国民饺子馆", price: "人均¥35–60", priceCny: 48, note: "市中心人气极旺的平价小馆，奶酪 Momo、牛肉蒸饺与面汤地道实惠", lat: 27.4712, lng: 89.6392 }
      ],
      tip: "不丹辣椒奶酪默认辣度极高，怕辣务必提前叮嘱“Less spicy / Mild”；廷布是世界上唯一没有红绿灯的首都，市中心路口由穿白手套的交警优雅指挥交通，周末别错过旺楚河畔的 Centenary Farmers' Market 农夫市集。"
    }
  },

  islamabad: {
    stay: {
      districts: [
        { name: "F-6 与 F-7 核心扇区 (Super Market & Jinnah Super)", tag: "首推 · 安全绿荫与商圈中心", why: "伊斯兰堡最成熟繁华的规划扇区，背靠马尔加拉山，精品咖啡馆、餐厅与高分精品酒店密集。" },
        { name: "G-5 外交与高星区 (Diplomatic Enclave / Serena Area)", tag: "最高安保顶级酒店", why: "紧邻拉瓦尔湖与使馆区，塞雷纳酒店与万豪酒店所在，环境静谧、安保严密。" },
        { name: "F-8 与蓝色商业区 (Blue Area)", tag: "现代商旅中轴", why: "紧邻费萨尔清真寺与中心人马座商场，交通笔直高效，商旅出行便捷。" }
      ],
      avoid: "姐妹城拉瓦尔品第 (Rawalpindi) 虽更具老城烟火气但交通极度拥堵、环境嘈杂，建议住伊斯兰堡 F-6/F-7/G-5 区，白天打车去拉瓦尔品第逛老巴扎即可。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥650–1,350/晚", luxury: "¥1,850+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Backpackers Hostel Islamabad", query: "Backpackers Hostel Islamabad, Islamabad, Pakistan", area: "F-6 扇区安静街区", priceCny: 180, priceHint: "约¥120–260", note: "喀喇昆仑公路北上罕萨与斯卡杜前的背包客首选落脚点，干净友好、拼车信息全", lat: 33.7292, lng: 73.0764 },
        { tier: "舒适/连锁", name: "Islamabad Marriott Hotel", query: "Islamabad Marriott Hotel, Islamabad, Pakistan", area: "Agha Khan 路 G-5 区", priceCny: 1380, priceHint: "约¥1,100–1,780", note: "紧邻马尔加拉山脚的老牌国际五星，设施完善、安保严谨且多国餐饮选择丰富", lat: 33.7318, lng: 73.0882 },
        { tier: "口碑精品", name: "Hotel Hill View Islamabad", query: "Hotel Hill View Islamabad, Islamabad, Pakistan", area: "F-7 Jinnah Super 中心", priceCny: 720, priceHint: "约¥580–920", note: "步行即达全城最热闹的 F-7 商圈与咖啡馆，干净舒适、本地商旅口碑极佳", lat: 33.7214, lng: 73.0568 },
        { tier: "传奇奢华", name: "Islamabad Serena Hotel", query: "Islamabad Serena Hotel, Islamabad, Pakistan", area: "G-5 外交区绿荫园林", priceCny: 2150, priceHint: "约¥1,750–2,850", note: "巴基斯坦最具声望的莫卧儿建筑美学殿堂五星，热带喷泉庭院、安保与服务全巴天花板", lat: 33.7146, lng: 73.1038 }
      ]
    },
    food: {
      budgetText: "铁锅炖肉与烤馕 ¥30–60 · 山顶观景与高端巴餐 ¥100–220",
      dishes: [
        { name: "白沙瓦铁锅炖羊肉 (Mutton Karahi)", price: "PKR 2,200–3,600/公斤", note: "巴基斯坦国民头牌硬菜：新鲜小羊肉加番茄、生姜、青椒与酥油在铁锅里大火猛炒收汁" },
        { name: "炭烤孜然肉串与酸奶烤鸡 (Seekh Kabab & Chicken Tikka)", price: "PKR 900–1,600", note: "明火炭烤香气四溢，配现烤蒜香黄油馕 Garlic Naan 与薄荷酸奶酱 Raita" },
        { name: "喀布尔葡萄干手抓羊肉饭 (Kabuli Pulao)", price: "PKR 1,200–1,900", note: "北方丝路风味代表，香料长粒巴斯马蒂米配软烂羊膝、焦糖胡萝卜丝与甜葡萄干" }
      ],
      spots: [
        { name: "Monal Restaurant", query: "The Monal Restaurant, Pir Sohawa, Islamabad, Pakistan", type: "马尔加拉山巅传奇全景餐厅", price: "人均¥110–180", priceCny: 145, note: "盘踞海拔千余米山顶俯瞰伊斯兰堡璀璨夜景，铁锅羊肉与炭烤拼盘气势非凡（出行前建议确认开放状态）", lat: 33.7492, lng: 73.0576 },
        { name: "Kabul Restaurant", query: "Kabul Restaurant, F-7 Markaz, Islamabad, Pakistan", type: "F-7 老牌阿富汗烤肉传奇", price: "人均¥75–125", priceCny: 100, note: "金纳超级市场几十年口碑老店，喀布尔羊肉抓饭、烤羊排与传统肉馅大饺 Mantu 极正宗", lat: 33.7218, lng: 73.0559 },
        { name: "Des Pardes", query: "Des Pardes, Saidpur Village, Islamabad, Pakistan", type: "百年萨伊德普尔古村庭院", price: "人均¥100–160", priceCny: 130, note: "坐落于山脚历史古村落内，融合莫卧儿复古庭院氛围与全套巴基斯坦宫廷烧烤炖菜", lat: 33.7426, lng: 73.0684 },
        { name: "Burning Brownie", query: "Burning Brownie, F-6 Markaz, Islamabad, Pakistan", type: "F-6 顶流精品咖啡甜品屋", price: "人均¥45–80", priceCny: 62, note: "伊斯兰堡年轻人的时髦聚集地，纽约芝士蛋糕、热布朗尼与精品拿铁品质一流", lat: 33.7304, lng: 73.0752 }
      ],
      tip: "参观震撼的纯白费萨尔清真寺 (Faisal Mosque) 建议在傍晚日落前后前往，灯光亮起极为神圣；在伊斯兰堡市内出行推荐使用 InDrive 或 Careem 网约车，明码标价免去议价烦恼。"
    }
  }
};

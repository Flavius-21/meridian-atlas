// 旅行知识库 · Tier A+ 精选城市酒店与美食扩展库 (Batch 2: 60 城)
// 所有酒店、餐厅、市集与咖啡馆均为真实可核验的原子化单店条目，含地理编码查询词与坐标

export const STAY_FOOD_A_B2 = {
  // 1. 拉韦纳 (Ravenna)
  ravenna: {
    stay: {
      districts: [
        { name: "历史中心步行区 (Centro Storico)", tag: "首推 · 马赛克教堂步行圈", why: "圣维塔莱教堂、加拉·普拉奇迪亚陵墓与但丁墓均在 800 米内，清晨独享空巷。" },
        { name: "火车站与波波洛广场东侧 (Zona Stazione)", tag: "高性价比换乘", why: "步行 8 分钟即达老城核心，拖大行李往返博洛尼亚最省力。" }
      ],
      avoid: "切勿订在偏远的 Marina di Ravenna 海滨度假区，若无自驾进老城看古迹通勤极不便。",
      priceTiers: { budget: "¥380–650/晚", mid: "¥850–1,450/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Galletti Abbiosi", query: "Ostello Galletti Abbiosi, Ravenna, Italy", area: "老城东南侧", priceCny: 360, priceHint: "约¥300–450", note: "18世纪修道院改建的传奇历史建筑平价旅舍，带私密套间", lat: 44.4152, lng: 12.2039 },
        { tier: "舒适/连锁", name: "NH Ravenna", query: "NH Ravenna, Ravenna, Italy", area: "人民广场与火车站之间", priceCny: 880, priceHint: "约¥780–1,050", note: "稳定可靠的国际四星连锁，步行 5 分钟至老城核心与车站", lat: 44.4191, lng: 12.2054 },
        { tier: "口碑精品", name: "Albergo Cappello", query: "Albergo Cappello, Ravenna, Italy", area: "圣维塔莱教堂旁", priceCny: 1350, priceHint: "约¥1,150–1,650", note: "14世纪文艺复兴贵族宅邸改建，仅有七间高雅古董套房", lat: 44.4189, lng: 12.1981 },
        { tier: "传奇奢华", name: "Palazzo Bezzi Hotel", query: "Palazzo Bezzi Hotel, Ravenna, Italy", area: "老城南缘运河畔", priceCny: 1950, priceHint: "约¥1,600–2,400", note: "拉韦纳公认顶配设计四星奢华馆，配水疗中心与屋顶花园", lat: 44.4143, lng: 12.2007 }
      ]
    },
    food: {
      budgetText: "皮亚迪纳薄饼 ¥45–80 · 罗马涅小馆正餐 ¥180–310",
      dishes: [
        { name: "罗马涅馅饼卷 (Piadina Romagnola)", price: "€5–8", note: "现烙无酵麦饼夹帕尔马火腿、丝滑软奶酪 Squacquerone 与芝麻菜" },
        { name: "意式肉酱帽形饺 (Cappelletti al Ragù)", price: "€13–17", note: "手工蛋面裹奶酪馅配慢炖肉酱，艾米利亚-罗马涅灵魂主食" },
        { name: "桑娇维塞红酒炖牛肉 (Stracotto al Sangiovese)", price: "€18–24", note: "本地桑娇维塞红酒慢火煨煮，配玉米糊极其温润" }
      ],
      spots: [
        { name: "Ca' de Vèn", query: "Ca' de Ven, Ravenna, Italy", type: "百年拱顶酒馆与老派餐厅", price: "人均€28–42", priceCny: 270, note: "15世纪壁画酒窖改造的传奇罗马涅餐厅，烤薄饼配本地红酒必点", lat: 44.4184, lng: 12.2003 },
        { name: "Osteria Passatelli 1962", query: "Osteria Passatelli 1962, Ravenna, Italy", type: "老剧院改建传统小馆", price: "人均€30–45", priceCny: 290, note: "设在历史悠久的 Mariani 影院建筑内，手工意面与肉酱极稳", lat: 44.4176, lng: 12.2017 },
        { name: "Mercato Coperto Ravenna", query: "Mercato Coperto, Ravenna, Italy", type: "1922年历史室内美食市集", price: "人均€15–28", priceCny: 170, note: "修缮一新的城市粮仓，可一站式品尝手工意面、奶酪与海鲜炸物", lat: 44.4178, lng: 12.1992 },
        { name: "La Gardèla", query: "Trattoria La Gardela, Ravenna, Italy", type: "家庭式罗马涅老馆", price: "人均€25–38", priceCny: 245, note: "1964年开业，深受本地食客推崇的帽形饺与烤肉小馆", lat: 44.4193, lng: 12.2025 }
      ],
      tip: "罗马涅地区的 Piadina 街头小亭（Chiosco）最地道，认准现擀现烙、加 Squacquerone 软奶酪的组合。"
    }
  },

  // 2. 马泰拉 (Matera)
  matera: {
    stay: {
      districts: [
        { name: "萨西洞穴古城 (Sassi di Matera)", tag: "首推 · 世界遗产洞穴体验", why: "直接睡在千年凝灰岩窑洞改建的精品石屋中，推窗即见峡谷灯火。" },
        { name: "皮亚诺上城区 (Il Piano / Piazza Vittorio Veneto)", tag: "平路少爬梯", why: "位于洞穴古城上方平地，带大箱子无需攀爬陡峭石阶，步行下萨西仅 5 分钟。" }
      ],
      avoid: "萨西古城内全部为陡峭石阶且禁止机动车进入，大件行李务必联系酒店接驳车或寄存在上城区。",
      priceTiers: { budget: "¥450–780/晚", mid: "¥1,100–2,000/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Rock Hostel Matera", query: "The Rock Hostel, Matera, Italy", area: "萨西入口旁", priceCny: 320, priceHint: "约¥260–420", note: "位置极佳的干净设计师青旅，步行即达观景台与车站", lat: 40.6669, lng: 16.6078 },
        { tier: "舒适/连锁", name: "Hotel Nazionale Matera", query: "Hotel Nazionale, Matera, Italy", area: "上城区车站旁", priceCny: 790, priceHint: "约¥680–950", note: "平路直达免扛箱，房间宽敞现代，步行 10 分钟入古城", lat: 40.6695, lng: 16.6012 },
        { tier: "口碑精品", name: "Locanda di San Martino Hotel & Thermae Romanae", query: "Locanda di San Martino, Matera, Italy", area: "巴里萨诺洞穴区", priceCny: 1450, priceHint: "约¥1,200–1,850", note: "凿刻于山体内的古罗马浴场泳池洞穴酒店，性价比极高", lat: 40.6677, lng: 16.6105 },
        { tier: "传奇奢华", name: "Sextantio Le Grotte della Civita", query: "Sextantio Le Grotte della Civita, Matera, Italy", area: "奇维塔悬崖端", priceCny: 4600, priceHint: "约¥3,800–6,200", note: "全球最具传奇色彩的极简原始洞穴奢华酒店，在13世纪岩窟教堂享用烛光早餐", lat: 40.6656, lng: 16.6134 }
      ]
    },
    food: {
      budgetText: "面包烘焙/街头 ¥45–80 · 卢卡尼亚岩洞正餐 ¥200–350",
      dishes: [
        { name: "酥脆甜椒配手工意面 (Strascinati con Peperoni Cruschi)", price: "€12–16", note: "巴西利卡塔灵魂风味：晒干塞尼塞甜椒快炸至酥脆配面包屑拌面" },
        { name: "马泰拉老面硬壳面包 (Pane di Matera IGP)", price: "€4–6", note: "杜兰小麦发酵烤制的金黄高顶农家面包，外皮酥脆麦香浓郁" },
        { name: "瓦罐慢炖羊肉 (Pignata di Pecora)", price: "€16–22", note: "陶罐封口以柴火慢煨羊肉与土豆番茄，昔日牧羊人名菜" }
      ],
      spots: [
        { name: "Trattoria Lucana", query: "Trattoria Lucana, Matera, Italy", type: "上城区老牌家常馆", price: "人均€28–40", priceCny: 265, note: "几十年口碑如一的卢卡尼亚传统菜，蚕豆泥配苦苣与羊肉极地道", lat: 40.6648, lng: 16.6054 },
        { name: "Osteria Pico", query: "Osteria Pico, Matera, Italy", type: "萨西洞穴口碑餐馆", price: "人均€32–48", priceCny: 310, note: "藏于巴里萨诺岩洞内的精致小馆，炸甜椒意面与本地红酒口碑极佳", lat: 40.6673, lng: 16.6109 },
        { name: "Antico Forno a Legna Santa Lucia", query: "Antico Forno a Legna Santa Lucia, Matera, Italy", type: "百年柴火面包坊", price: "人均€5–10", priceCny: 60, note: "每日新鲜出炉马泰拉 IGP 认证面包与番茄佛卡夏，边走边啃极香", lat: 40.6651, lng: 16.6083 },
        { name: "Ristorante Baccanti", query: "Ristorante Baccanti, Matera, Italy", type: "米其林推荐岩洞餐厅", price: "人均€55–75", priceCny: 510, note: "在天然洞窟中以现代手法诠释南意乡土食材，仪式感拉满", lat: 40.6634, lng: 16.6119 }
      ],
      tip: "萨西观景台沿线不少餐馆偏游客向，建议提前预约洞穴内高分家庭小馆，必点 Peperoni Cruschi 酥脆红椒。"
    }
  },

  // 3. 亚兹德 (Yazd)
  yazd: {
    stay: {
      districts: [
        { name: "法哈丹泥砖古城 (Fahadan Old Town)", tag: "首推 · 风塔迷宫核心", why: "紧邻聚礼清真寺与亚历山大监狱，传统波斯中庭老宅改建的酒店最有韵味。" },
        { name: "阿米尔·恰赫马格广场周边 (Amir Chakhmaq)", tag: "交通与夜市便利", why: "打车直达门口无需拖箱钻窄巷，夜晚看拱门灯光与买波斯甜点最方便。" }
      ],
      avoid: "老城巷道极窄且相似，夜间偏暗，尽量选择提供大门接送或步行 5 分钟可达主路的老宅酒店。",
      priceTiers: { budget: "¥120–240/晚", mid: "¥350–680/晚", luxury: "¥950+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Yazd Friendly Hotel", query: "Yazd Friendly Hotel, Yazd, Iran", area: "老城聚礼清真寺附近", priceCny: 160, priceHint: "约¥120–220", note: "背包客口碑极佳的传统庭院青旅，屋顶露台正望清真寺宣礼塔", lat: 31.9012, lng: 54.3694 },
        { tier: "舒适/连锁", name: "Dad Hotel Yazd", query: "Dad Hotel, Yazd, Iran", area: "老城西侧主街", priceCny: 560, priceHint: "约¥450–700", note: "1928年泥砖商行改建的四星标杆酒店，带室内泳池与屋顶酒吧", lat: 31.8944, lng: 54.3647 },
        { tier: "口碑精品", name: "Moshir al-Mamalek Garden Hotel", query: "Moshir al-Mamalek Garden Hotel, Yazd, Iran", area: "老城西北波斯园林内", priceCny: 720, priceHint: "约¥580–900", note: "伊朗首座历史波斯水渠园林酒店，石榴树影与喷泉中庭令人沉醉", lat: 31.9056, lng: 54.3519 },
        { tier: "传奇奢华", name: "Laleh Yazd Hotel", query: "Laleh Yazd Hotel, Yazd, Iran", area: "古尔尚历史宅邸区", priceCny: 980, priceHint: "约¥820–1,250", note: "卡扎尔王朝贵族府邸修复的顶配传统奢华酒店，三进中庭与地下风塔厅堪称建筑教科书", lat: 31.8979, lng: 54.3652 }
      ]
    },
    food: {
      budgetText: "街头饼与茶点 ¥15–35 · 波斯庭院正餐 ¥65–130",
      dishes: [
        { name: "骆驼肉炖菜 (Khoresh-e Gheymeh Shotor)", price: "约¥35–55", note: "沙漠绿洲亚兹德特色，骆驼肉与黄豌豆、干青柠慢炖配藏红花米饭" },
        { name: "亚兹德传统甜点 (Baklava & Qottab)", price: "约¥15–30/盒", note: "全伊朗最著名的甜品之都，玫瑰水开心果巴克拉瓦与炸杏仁馅饼" },
        { name: "波斯石榴核桃炖鸡 (Fesenjan)", price: "约¥40–60", note: "酸甜浓郁的黑石榴糖浆与烤核桃碎慢炖鸡肉，配焦香锅巴饭 Tahdig" }
      ],
      spots: [
        { name: "Haj Khalifeh Ali Rahbar", query: "Haj Khalifeh Ali Rahbar Confectionery, Yazd, Iran", type: "百年皇家波斯甜点老字号", price: "人均¥20–45", priceCny: 30, note: "阿米尔·恰赫马格广场旁 1916 年创立，买正宗亚兹德巴克拉瓦与玫瑰水糕点的唯一圣地", lat: 31.8939, lng: 54.3698 },
        { name: "Silk Road Hotel Restaurant", query: "Silk Road Hotel Restaurant, Yazd, Iran", type: "老城传奇中庭餐馆", price: "人均¥60–95", priceCny: 75, note: "聚礼清真寺旁，坐在波斯地毯坐榻上吃骆驼肉炖菜与石榴炖鸡的经典名店", lat: 31.9016, lng: 54.3692 },
        { name: "Malek-o-Tojjar Traditional Restaurant", query: "Malek-o-Tojjar Restaurant, Yazd, Iran", type: "贵族老宅地下酒窖餐厅", price: "人均¥85–135", priceCny: 110, note: "19世纪大商人府邸改建，传统烤肉串与藏红花饭极具氛围", lat: 31.8987, lng: 54.3688 },
        { name: "Fooka Cafe", query: "Fooka Cafe, Yazd, Iran", type: "老城屋顶风塔咖啡馆", price: "人均¥25–45", priceCny: 35, note: "傍晚登顶边喝藏红花茶与冰饮，边俯瞰整片亚兹德泥砖穹顶与风塔日落", lat: 31.9022, lng: 54.3684 }
      ],
      tip: "伊朗无法使用 Visa/Mastercard 国际信用卡，全程需携带足额欧元或美元现金在正规钱庄兑换里亚尔，并注意本地人标价常以「托曼」(去掉一个零) 口述。"
    }
  },

  // 4. 塞尔丘克 (Selcuk)
  selcuk: {
    stay: {
      districts: [
        { name: "塞尔丘克老城 (圣约翰教堂脚下)", tag: "首推 · 以弗所门户", why: "步行可达阿耳忒弥斯神庙遗址与火车站，坐小巴 5 分钟即达以弗所古城。" },
        { name: "希林杰山村 (Şirince)", tag: "静谧希腊风山居", why: "距塞尔丘克 8 公里的橄榄林山村，白墙红瓦老宅民宿与果酒体验极佳。" }
      ],
      avoid: "不必特意住到偏远的库萨达斯邮轮港，塞尔丘克镇中心去以弗所既省时间又能躲开大型邮轮团。",
      priceTiers: { budget: "¥220–400/晚", mid: "¥550–980/晚", luxury: "¥1,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Boomerang Guesthouse", query: "Boomerang Guesthouse, Selcuk, Turkey", area: "圣约翰教堂下方", priceCny: 240, priceHint: "约¥180–320", note: "热情家族经营的干净平价旅舍，露台直望古堡与鹳鸟巢", lat: 37.9511, lng: 27.3676 },
        { tier: "舒适/连锁", name: "Akanthus Hotel Ephesus", query: "Akanthus Hotel Ephesus, Selcuk, Turkey", area: "塞尔丘克镇中心", priceCny: 540, priceHint: "约¥450–680", note: "设施整洁现代、距以弗所博物馆仅几步之遥的高分四星馆", lat: 37.9491, lng: 27.3684 },
        { tier: "口碑精品", name: "Cella Boutique Hotel & SPA", query: "Cella Boutique Hotel, Selcuk, Turkey", area: "阿耳忒弥斯神庙旁", priceCny: 960, priceHint: "约¥800–1,200", note: "极具爱琴海艺术美感的石砌精品馆，配花园泳池与土耳其浴", lat: 37.9499, lng: 27.3638 },
        { tier: "传奇奢华", name: "Nişanyan Hotel", query: "Nisanyan Hotel, Sirince, Selcuk, Turkey", area: "希林杰山谷高处", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "由建筑学者修复的希林杰传奇石头庄园，无边泳池与壁炉套房俯瞰整片山谷", lat: 37.9436, lng: 27.4342 }
      ]
    },
    food: {
      budgetText: "烤肉卷/炖菜 ¥35–65 · 爱琴海小馆正餐 ¥110–190",
      dishes: [
        { name: "塞尔丘克炭烤肉丸 (Çöp Şiş & Köfte)", price: "TRY 220–350", note: "爱琴海地区招牌迷你炭烤小羊肉串配烤青椒与酸奶" },
        { name: "橄榄油凉拌菜 (Zeytinyağlı Meze)", price: "TRY 120–200", note: "橄榄油焖洋蓟、酿茄子与酸奶黄瓜，爱琴海饮食精华" },
        { name: "土耳其现摊薄饼 (Gözleme)", price: "TRY 130–200", note: "希林杰村口老奶奶现擀菠菜羊奶酪煎饼，配一杯果酒极绝" }
      ],
      spots: [
        { name: "Ejder Restaurant", query: "Ejder Restaurant, Selcuk, Turkey", type: "本地人气土耳其烤肉老馆", price: "人均TRY 350–550", priceCny: 105, note: "火车站主街口碑老店，瓦罐焖肉、烤小羊串与现烤鼓包馕分量实在", lat: 37.9502, lng: 27.3697 },
        { name: "Mehmet and Ali Baba Kebab House", query: "Mehmet and Ali Baba Kebab House, Selcuk, Turkey", type: "炭火烤肉家庭小馆", price: "人均TRY 300–480", priceCny: 90, note: "几十年父子经营，阿达纳烤肉与酸奶烤肉香气四溢且绝不宰客", lat: 37.9488, lng: 27.3693 },
        { name: "Selçuk Köftecisi", query: "Selcuk Koftecisi, Selcuk, Turkey", type: "本地人最爱肉丸小店", price: "人均TRY 220–320", priceCny: 65, note: "开在集市旁，仅卖几样经典烤肉丸与白豆沙拉，午间座无虚席", lat: 37.9506, lng: 27.3688 },
        { name: "Artemis Restaurant & Wine House", query: "Artemis Restaurant, Sirince, Turkey", type: "希林杰老校舍景观餐厅", price: "人均TRY 550–850", priceCny: 165, note: "原希腊学校改建，俯瞰希林杰山谷品尝桑葚果酒与爱琴海烤羊腿", lat: 37.9439, lng: 27.4357 }
      ],
      tip: "以弗所古城进出口周边餐厅溢价极高，游览完直接坐 10 分钟小巴回塞尔丘克镇中心或上希林杰山村用餐性价比翻倍。"
    }
  },

  // 5. 奇琴伊察（巴利亚多利德） (Chichen Itza / Valladolid)
  chichenitza: {
    stay: {
      districts: [
        { name: "巴利亚多利德殖民老城 (Valladolid Centro)", tag: "首推 · 彩城美食与天然井枢纽", why: "距奇琴伊察仅 45 分钟车程，色彩斑斓、餐馆选择极多且夜晚极具墨西哥风情。" },
        { name: "奇琴伊察景区入口丛林带 (Pisté / Ruins Gate)", tag: "抢早入园零人群", why: "步行 5 分钟直达遗址侧门，早上 8 点开门第一批冲进羽蛇神金字塔拍照。" }
      ],
      avoid: "切勿从坎昆当日往返跟大巴团，往返 6 小时车程且正午暴晒人海，在巴利亚多利德或景区旁住一晚体验天差地别。",
      priceTiers: { budget: "¥300–550/晚", mid: "¥950–1,750/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostel Candelaria", query: "Hostel Candelaria, Valladolid, Mexico", area: "巴利亚多利德坎德拉里亚广场", priceCny: 260, priceHint: "约¥180–340", note: "带热带吊床庭院与免费早餐的高口碑精品青旅", lat: 20.6921, lng: -88.2039 },
        { tier: "舒适/连锁", name: "Hotel Mesón del Marqués", query: "Hotel Meson del Marques, Valladolid, Mexico", area: "巴利亚多利德主广场", priceCny: 980, priceHint: "约¥820–1,250", note: "17世纪殖民贵族大宅改建，庭院泳池与自带尤卡坦名餐厅均一流", lat: 20.6901, lng: -88.2016 },
        { tier: "口碑精品", name: "Mayaland Hotel & Bungalows", query: "Mayaland Hotel and Bungalows, Chichen Itza, Mexico", area: "奇琴伊察遗址私密入口", priceCny: 1680, priceHint: "约¥1,350–2,100", note: "1923年创立的传奇丛林度假村，拥有直通古迹的私密后门", lat: 20.6789, lng: -88.5679 },
        { tier: "传奇奢华", name: "Coqui Coqui Mesón de Malleville", query: "Coqui Coqui Meson de Malleville, Valladolid, Mexico", area: "卡萨达德洛斯弗莱雷斯街", priceCny: 3600, priceHint: "约¥3,000–4,500", note: "香氛传奇品牌 Coqui Coqui 打造的极致殖民美学私人公馆，仅数间套房", lat: 20.6869, lng: -88.2067 }
      ]
    },
    food: {
      budgetText: "市场玉米卷 ¥30–60 · 尤卡坦正餐 ¥130–240",
      dishes: [
        { name: "香蕉叶慢烤手撕猪肉 (Cochinita Pibil)", price: "MXN 90–160", note: "胭脂树红酱与苦橙汁腌渍猪肉，地坑慢烤至入口即化，配腌紫洋葱绝了" },
        { name: "尤卡坦酸橙鸡汤 (Sopa de Lima)", price: "MXN 110–150", note: "清香当地青柠炖鸡丝配酥脆玉米片，炎热午后极度开胃" },
        { name: "巴利亚多利德烟熏香肠 (Longaniza de Valladolid)", price: "MXN 130–190", note: "本地特有的胭脂树籽烟熏猪肉肠，炭烤后蘸辣椒酱风味浓郁" }
      ],
      spots: [
        { name: "Mercado Municipal Donato Bates", query: "Mercado Municipal Donato Bates, Valladolid, Mexico", type: "本地百年烟火农贸市场", price: "人均MXN 80–150", priceCny: 45, note: "早间来吃现做 Cochinita Pibil 玉米卷与鲜榨热带果汁，最地道的市井早饭", lat: 20.6905, lng: -88.1973 },
        { name: "El Atrio del Mayab", query: "El Atrio del Mayab, Valladolid, Mexico", type: "教堂旁热带庭院餐厅", price: "人均MXN 320–500", priceCny: 165, note: "隐藏在主广场旁的茂密花园中，现烤黑豆玉米饼与尤卡坦拼盘极其惊艳", lat: 20.6892, lng: -88.2015 },
        { name: "Yerbabuena del Sisal", query: "Yerbabuena del Sisal, Valladolid, Mexico", type: "网红人气健康风味馆", price: "人均MXN 250–400", priceCny: 130, note: "紧邻圣贝纳迪诺修道院，传统尤卡坦风味与现代早午餐结合得恰到好处", lat: 20.6859, lng: -88.2089 },
        { name: "IX CAT IK Tradición Maya", query: "IX CAT IK Tradicion Maya, Valladolid, Mexico", type: "玛雅土灶古法餐厅", price: "人均MXN 420–650", priceCny: 210, note: "坚持使用地坑柴火与古代玛雅香料烹制黑酱炖鸡与烟熏肉，文化深度拉满", lat: 20.6968, lng: -88.2028 }
      ],
      tip: "巴利亚多利德市中心主广场傍晚有大量卖 Marquesita（现烤脆蛋卷夹荷兰奶酪与榛子酱）的小推车，花 45 比索必尝。"
    }
  },

  // 6. 平遥 (Pingyao)
  pingyao: {
    stay: {
      districts: [
        { name: "古城南大街与西大街周边 (明清核心)", tag: "首推 · 票号商街步行圈", why: "日昇昌票号、县衙与城墙均在步行 10 分钟内，清晨 7 点前独享青石板街。" },
        { name: "古城北门 / 西门内侧街巷", tag: "安静好拖箱", why: "避开南大街主干道酒吧嘈杂，且距电瓶车接驳口近，大宅院落静谧雅致。" }
      ],
      avoid: "避开南大街正中临街的二楼临街房，夜间游客脚步与音乐声较吵；古城内禁用私家车，提前约客栈电瓶车接站。",
      priceTiers: { budget: "¥150–280/晚", mid: "¥380–750/晚", luxury: "¥1,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "平遥郑家国际青年旅舍", query: "Pingyao Zhengjia International Youth Hostel, Pingyao, China", area: "衙门街古城核心", priceCny: 160, priceHint: "约¥110–220", note: "青砖灰瓦老院落改建的口碑青旅，土炕房与天井氛围极佳", lat: 37.2008, lng: 112.1771 },
        { tier: "舒适/连锁", name: "平遥德居源客栈", query: "Pingyao Dejuyuan Inn, Pingyao, China", area: "西大街日昇昌旁", priceCny: 420, priceHint: "约¥340–550", note: "百年晋商三进老院保护完好，古朴木雕床与现代卫浴兼得", lat: 37.2022, lng: 112.1749 },
        { tier: "口碑精品", name: "平遥会馆", query: "Pingyao Huiguan Hotel, Pingyao, China", area: "城隍庙街", priceCny: 680, priceHint: "约¥520–880", note: "原明清票号大院修复的大型晋商文化主题精品酒店，戏台与园景气派", lat: 37.2016, lng: 112.1812 },
        { tier: "传奇奢华", name: "平遥印迹·慢生活民宿", query: "Pingyao Yinji Slow Life Boutique Hotel, Pingyao, China", area: "东大街安静巷内", priceCny: 1280, priceHint: "约¥980–1,680", note: "极简东方美学与明清老砖墙完美融合，配茶室与私密庭院", lat: 37.2031, lng: 112.1824 }
      ]
    },
    food: {
      budgetText: "碗托面食 ¥25–45 · 晋菜正餐 ¥80–140",
      dishes: [
        { name: "平遥牛肉", price: "¥48–78/份", note: "相传始于明清的老汤卤制，色泽红润、肉丝绵软不塞牙，蘸老陈醋极香" },
        { name: "平遥碗托 (炒碗托/凉拌碗托)", price: "¥12–20", note: "荞麦面蒸制凉糕状，可浇蒜醋辣油冷吃，也可配麻花火腿大火炒制" },
        { name: "栲栳栳配西红柿羊肉臊子", price: "¥28–42", note: "莜面搓成蜂窝卷蒸熟，挂满酸香羊肉卤汁，三晋面食代表作" }
      ],
      spots: [
        { name: "洪武记饭店", query: "Hongwuji Restaurant, Pingyao, China", type: "古城排队王晋菜馆", price: "人均¥75–110", priceCny: 90, note: "南大街口碑老馆，老陈醋焖牛肉、黄米凉糕与酸汤莜面必点", lat: 37.2001, lng: 112.1782 },
        { name: "天元奎饭店", query: "Tianyuankui Restaurant, Pingyao, China", type: "百年明清老宅晋菜馆", price: "人均¥80–120", priceCny: 98, note: "1896年老宅院落，长龙茄子、过油肉与手工牛肉铜火锅极具晋商味", lat: 37.1995, lng: 112.1783 },
        { name: "董记炒碗托", query: "Dongji Chao Wantuo, Pingyao, China", type: "本地人气小吃老店", price: "人均¥20–35", priceCny: 28, note: "南大街老牌碗托专门店，现炒牛肉肠炒碗托锅气十足", lat: 37.1984, lng: 112.1786 },
        { name: "冠云平遥牛肉博物馆店", query: "Guanyun Pingyao Beef, Pingyao, China", type: "中华老字号伴手礼与品鉴店", price: "人均¥50–120", priceCny: 75, note: "认准正规冠云专卖店现切热卤牛肉，真空包装适合带回", lat: 37.2019, lng: 112.1763 }
      ],
      tip: "古城街边散装「手工老陈醋」和极低价「散装牛肉」套路多，买伴手礼认准冠云、宁化府或东湖等正规品牌门店。"
    }
  },

  // 7. 拉利贝拉 (Lalibela)
  lalibela: {
    stay: {
      districts: [
        { name: "岩石教堂东侧山脊 (Church Ridge)", tag: "首推 · 步行直达十一教堂", why: "海拔 2500 米清凉视野绝佳，步行 5–10 分钟即可赶清晨白袍礼拜。" },
        { name: "阿贝巴镇中心主街 (Town Center)", tag: "补给与包车便利", why: "靠近咖啡馆、药店与本地向导集合点，出行和用餐选择更集中。" }
      ],
      avoid: "拉利贝拉山路起伏大且夜间照明有限，务必预订含机场接送（机场距镇上 25 公里盘山路）的口碑酒店。",
      priceTiers: { budget: "¥180–340/晚", mid: "¥520–980/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Tukul Village Hotel", query: "Tukul Village Hotel, Lalibela, Ethiopia", area: "教堂北侧缓坡", priceCny: 360, priceHint: "约¥280–460", note: "按埃塞俄比亚北部传统圆锥石屋图库尔打造的特色庭院旅馆", lat: 12.0338, lng: 39.0441 },
        { tier: "舒适/连锁", name: "Sora Lodge Lalibela", query: "Sora Lodge, Lalibela, Ethiopia", area: "镇南观景台坡地", priceCny: 680, priceHint: "约¥540–850", note: "水电热水稳定、服务专业、露台直望拉利贝拉高原落日", lat: 12.0265, lng: 39.0459 },
        { tier: "口碑精品", name: "Maribela Hotel", query: "Maribela Hotel, Lalibela, Ethiopia", area: "山脊高处观景区", priceCny: 880, priceHint: "约¥720–1,100", note: "设计感极佳的现代山崖精品酒店，早餐露台风景堪称全镇第一梯队", lat: 12.0289, lng: 39.0488 },
        { tier: "传奇奢华", name: "Mezena Resort & Spa", query: "Mezena Resort and Spa, Lalibela, Ethiopia", area: "西侧高原花园", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "拉利贝拉硬件最顶配的石木别墅度假村，配恒温泳池与水疗馆", lat: 12.0241, lng: 39.0398 }
      ]
    },
    food: {
      budgetText: "本地英吉拉简餐 ¥25–50 · 悬崖景观正餐 ¥90–170",
      dishes: [
        { name: "埃塞酸饼拼盘 (Injera & Beyaynetu)", price: "ETB 300–550", note: "苔麸发酵大软饼铺满红扁豆糊、鹰嘴豆泥与慢炖辣鸡 Doro Wat，手抓分享" },
        { name: "铁板香料炒牛肉 (Shekla Tibs)", price: "ETB 450–700", note: "炭火陶盆端上滋滋作响的迷迭香黄油炒牛肉，极其合亚洲人口味" },
        { name: "埃塞蜂蜜酒与现烘咖啡仪式 (Tej & Buna)", price: "ETB 150–300", note: "烧瓶盛装的传统蜂蜜发酵酒，以及碳炉现场烘焙研磨的三道咖啡仪式" }
      ],
      spots: [
        { name: "Ben Abeba", query: "Ben Abeba Restaurant, Lalibela, Ethiopia", type: "苏格兰建筑师打造的奇幻悬崖餐厅", price: "人均ETB 800–1400", priceCny: 120, note: "形似外星树冠的标志性山崖建筑，日落俯瞰高原吃埃塞料理与苏格兰牧羊人派", lat: 12.0273, lng: 39.0467 },
        { name: "Seven Olives Restaurant", query: "Seven Olives Hotel Restaurant, Lalibela, Ethiopia", type: "镇中心历史口碑餐馆", price: "人均ETB 550–900", priceCny: 80, note: "就在教堂区步行范围，花园环境舒适，炒牛肉 Tibs 与意面品质极稳", lat: 12.0319, lng: 39.0448 },
        { name: "Torpido Tej House", query: "Torpido Tej House, Lalibela, Ethiopia", type: "百年传统蜂蜜酒馆", price: "人均ETB 200–400", priceCny: 35, note: "与当地人同坐木凳喝玻璃烧瓶装 Tej 蜂蜜酒，常有传统单弦琴 Masinko 现场弹唱", lat: 12.0298, lng: 39.0462 },
        { name: "Unique Restaurant Lalibela", query: "Unique Restaurant, Lalibela, Ethiopia", type: "本地人气传统菜小馆", price: "人均ETB 400–650", priceCny: 60, note: "老板娘手艺绝佳的斋戒素拼盘与传统咖啡仪式，干净实惠", lat: 12.0306, lng: 39.0474 }
      ],
      tip: "高原早晚温差极大（夜晚可降至 8°C），且务必只喝密封瓶装水；每周三与周五为埃塞正教斋戒日，全城素食拼盘最为丰富。"
    }
  },

  // 8. 旧金山 (San Francisco)
  sanfrancisco: {
    stay: {
      districts: [
        { name: "诺布山 / 联合广场北侧 (Nob Hill)", tag: "首推 · 叮当车高雅核心", why: "地势高、治安远胜下方街区，门口即是百年缆车线与唐人街，视野与安全感兼备。" },
        { name: "渔人码头 / 北海滩 (Fisherman's Wharf / North Beach)", tag: "海湾漫步亲子友好", why: "街道开阔干净，去恶魔岛、金门大桥骑行与意大利老城吃大餐最顺路。" },
        { name: "日本城 / 太平洋高地 (Japantown / Pacific Heights)", tag: "安静本地质感", why: "避开市中心喧嚣，治安优良且日料与独立咖啡馆云集。" }
      ],
      avoid: "绝对避开田德隆区 (Tenderloin) 与市政中心 (Civic Center) 周边（Market St 以北、O'Farrell 至 Eddy St 一带），治安较差且露宿者密集。",
      priceTiers: { budget: "¥750–1,250/晚", mid: "¥1,800–3,200/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI San Francisco Fisherman's Wharf Hostel", query: "HI San Francisco Fisherman's Wharf Hostel, San Francisco, USA", area: "梅森堡公园内", priceCny: 560, priceHint: "约¥420–780", note: "坐落于国家公园绿地内、窗外直望金门大桥的安全高分青旅", lat: 37.8065, lng: -122.4272 },
        { tier: "舒适/连锁", name: "Hotel Kabuki", query: "Hotel Kabuki, San Francisco, USA", area: "日本城核心", priceCny: 1750, priceHint: "约¥1,450–2,200", note: "凯悦旗下禅意设计潮牌酒店，周边安静安全且美食扎堆", lat: 37.7856, lng: -122.4326 },
        { tier: "口碑精品", name: "Hotel Drisco", query: "Hotel Drisco, San Francisco, USA", area: "太平洋高地富人区", priceCny: 3400, priceHint: "约¥2,800–4,200", note: "1903年爱德华风格传奇精品馆，含丰盛免费早餐与傍晚葡萄酒品鉴", lat: 37.7916, lng: -122.4419 },
        { tier: "传奇奢华", name: "Fairmont San Francisco", query: "Fairmont San Francisco, San Francisco, USA", area: "诺布山顶", priceCny: 4800, priceHint: "约¥3,800–6,800", note: "1907年开业、联合国宪章起草地，坐拥海湾天际线与传奇汤加房酒吧", lat: 37.7924, lng: -122.4105 }
      ]
    },
    food: {
      budgetText: "酸面包/塔可简餐 ¥110–180 · 海鲜与多元正餐 ¥280–520",
      dishes: [
        { name: "酸面包碗蛤蜊浓汤 (Clam Chowder in Sourdough)", price: "$12–16", note: "淘金热流传至今的天然发酵酸面团掏空盛装滚烫奶油蛤蜊汤" },
        { name: "珍宝蟹与意式海鲜炖锅 (Dungeness Crab & Cioppino)", price: "$38–58", note: "旧金山独创的意式番茄红酒炖海鲜锅，配烤蒜香酸面包蘸汤汁封神" },
        { name: "使命区巨型卷饼 (Mission-Style Burrito)", price: "$13–17", note: "铝箔紧裹烤肉、豆泥、牛油果酱与米饭，旧金山街头餐饮图腾" }
      ],
      spots: [
        { name: "Ferry Building Marketplace", query: "Ferry Building Marketplace, San Francisco, USA", type: "百年渡轮大厦美食大厅", price: "人均$20–35", priceCny: 200, note: "蓝瓶咖啡发源地、Hog Island 现开生蚝与周六农夫市集一站打卡", lat: 37.7955, lng: -122.3937 },
        { name: "Swan Oyster Depot", query: "Swan Oyster Depot, San Francisco, USA", type: "1912年传奇海鲜吧台", price: "人均$45–70", priceCny: 410, note: "仅有18个大理石吧台座位的百年老店，只收现金，珍宝蟹沙拉与生蚝全城封神", lat: 37.7909, lng: -122.4209 },
        { name: "Tartine Bakery", query: "Tartine Bakery, San Francisco, USA", type: "全美殿堂级酸面包坊", price: "人均$15–25", priceCny: 145, note: "使命区排队传奇，晨烤肉桂橘皮卷 Morning Bun 与乡村酸面包天花板", lat: 37.7615, lng: -122.4241 },
        { name: "La Taqueria", query: "La Taqueria, San Francisco, USA", type: "詹姆斯·比尔德奖卷饼老店", price: "人均$15–22", priceCny: 135, note: "坚持不加米饭只塞满炭烤牛肉与牛油果的脆煎 Dorado 卷饼，使命区传奇", lat: 37.7509, lng: -122.4181 },
        { name: "Sotto Mare", query: "Sotto Mare, San Francisco, USA", type: "北海滩老派意式海鲜馆", price: "人均$45–65", priceCny: 390, note: "号称全城最壕 Cioppino 番茄海鲜锅，蟹脚青口蛤蜊堆成山", lat: 37.7998, lng: -122.4083 }
      ],
      tip: "旧金山车内盗窃高发，租车车内绝不可留任何包袋甚至充电线；夏季海雾冰冷，哪怕7月也需带防风外套。"
    }
  },

  // 9. 墨西哥城 (Mexico City)
  mexicocity: {
    stay: {
      districts: [
        { name: "罗马北区与康德萨区 (Roma Norte / Condesa)", tag: "首推 · 林荫文艺最安全", why: "百年蓝花楹大道、独立咖啡馆、世界级餐厅与精品店林立，步行极其惬意安全。" },
        { name: "波兰科区 (Polanco)", tag: "使馆区高端静谧", why: "紧邻查普尔特佩克公园与人类学博物馆，高端酒店与顶级餐厅云集。" },
        { name: "历史中心区 (Centro Histórico)", tag: "古迹步行直达", why: "宪法广场与艺术宫脚下，适合短途紧扣历史建筑的游客，夜间建议打 Uber。" }
      ],
      avoid: "避开特皮托 (Tepito) 与拉梅塞德 (La Merced) 周边偏僻街巷；打车优先使用 Uber 或 DiDi，避免路边随意拦无牌出租车。",
      priceTiers: { budget: "¥240–460/晚", mid: "¥850–1,650/晚", luxury: "¥3,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Casa Pepe", query: "Casa Pepe, Mexico City, Mexico", area: "历史中心宪法广场旁", priceCny: 280, priceHint: "约¥190–420", note: "带屋顶塔可酒吧与文化沙龙的超高颜值精品青旅", lat: 19.4307, lng: -99.1345 },
        { tier: "舒适/连锁", name: "Hotel Carlota", query: "Hotel Carlota, Mexico City, Mexico", area: "夸乌特莫克改革大道旁", priceCny: 1180, priceHint: "约¥950–1,480", note: "工业混凝土艺术风格，玻璃墙泳池与极佳早餐口碑爆棚", lat: 19.4293, lng: -99.1645 },
        { tier: "口碑精品", name: "Ignacia Guest House", query: "Ignacia Guest House, Mexico City, Mexico", area: "罗马北区核心", priceCny: 2600, priceHint: "约¥2,100–3,200", note: "1913年古宅改造的建筑杂志封面级五房精品官邸，含现做墨式早餐与傍晚鸡尾酒", lat: 19.4184, lng: -99.1636 },
        { tier: "传奇奢华", name: "Four Seasons Hotel Mexico City", query: "Four Seasons Hotel Mexico City, Mexico City, Mexico", area: "改革大道近查普尔特佩克公园", priceCny: 5400, priceHint: "约¥4,200–7,200", note: "城市中心闹中取静的欧式喷泉大中庭，Fifty Mils 酒吧位列全球五十佳", lat: 19.4241, lng: -99.1749 }
      ]
    },
    food: {
      budgetText: "街头塔可 ¥30–60 · 新派墨餐正餐 ¥180–360",
      dishes: [
        { name: "旋转烤猪肉塔可 (Tacos al Pastor)", price: "MXN 20–35/个", note: "黎巴嫩移民融合墨式香料的旋转烤肉削片，必配现削烤菠萝与香菜洋葱" },
        { name: "瓦哈卡黑莫雷酱炖鸡 (Mole Negro)", price: "MXN 240–360", note: "三十余种辣椒、香料与黑巧克力慢熬的灵魂酱汁，层次深邃" },
        { name: "现炸吉事果配热巧 (Churros con Chocolate)", price: "MXN 65–110", note: "肉桂砂糖酥脆油条蘸浓郁墨西哥香料热可可" }
      ],
      spots: [
        { name: "Contramar", query: "Contramar, Mexico City, Mexico", type: "罗马区传奇海鲜名店", price: "人均MXN 800–1200", priceCny: 390, note: "金枪鱼脆饼 Tostada 与红绿双色烤鲷鱼 Pescado a la Talla 全城封神，务必提前订午餐", lat: 19.4196, lng: -99.1671 },
        { name: "Taquería Orinoco", query: "Taqueria Orinoco, Roma Norte, Mexico City, Mexico", type: "罗马区爆火塔可店", price: "人均MXN 180–280", priceCny: 90, note: "来自蒙特雷的炭烤牛肉、烤猪皮与红酱肉卷，深夜依然排长队", lat: 19.4188, lng: -99.1649 },
        { name: "Churrería El Moro", query: "Churreria El Moro, Centro Historico, Mexico City, Mexico", type: "1935年24小时吉事果老字号", price: "人均MXN 100–160", priceCny: 50, note: "近百年蓝白瓷砖老店，现炸吉事果配法式或墨式热巧克力永不踩雷", lat: 19.4316, lng: -99.1411 },
        { name: "El Califa de León", query: "El Califa de Leon, Mexico City, Mexico", type: "全球首家米其林一星街头塔可摊", price: "人均MXN 150–250", priceCny: 80, note: "仅卖四种铁板鲜切牛排塔可的传奇小店，现压玉米饼配青红双椒酱封神", lat: 19.4395, lng: -99.1566 },
        { name: "Panadería Rosetta", query: "Panaderia Rosetta, Mexico City, Mexico", type: "世界名厨烘焙咖啡馆", price: "人均MXN 150–240", priceCny: 75, note: "Elena Reygadas 主理的罗马区传奇面包坊，番石榴芝士卷 Rol de Guayaba 必抢", lat: 19.4199, lng: -99.1599 }
      ],
      tip: "墨西哥城海拔 2240 米，初到注意补水防晒；街头塔可摊认准「人多排长队、案板干净、肉现切现烤」的本地名店，肠胃更稳。"
    }
  },

  // 10. 圣彼得堡 (Saint Petersburg)
  st_petersburg: {
    stay: {
      districts: [
        { name: "海军部与冬宫周边 (Admiralteysky / Palace Square)", tag: "首推 · 帝俄黄金步行圈", why: "冬宫、圣以撒大教堂与青铜骑士像全在步行 10 分钟内，夏夜看涅瓦河开桥极其震撼。" },
        { name: "涅瓦大街中段与喀山教堂区 (Nevsky Prospekt)", tag: "交通与食肆核心", why: "地铁密布、24小时书店与百年甜品咖啡馆近在咫尺，购物逛街最便利。" }
      ],
      avoid: "避开瓦西里岛偏西侧或彼得格勒岛北侧，夏季午夜涅瓦河各大桥梁升起通航后（约 01:25–04:50）会被困在河对岸无法回酒店。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥750–1,450/晚", luxury: "¥3,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Soul Kitchen Hostel", query: "Soul Kitchen Hostel, Saint Petersburg, Russia", area: "莫伊卡河畔近圣以撒教堂", priceCny: 260, priceHint: "约¥180–380", note: "屡获欧洲最佳设计青旅殊荣的150年河畔老宅，干净温暖且提供双人私密房", lat: 59.9318, lng: 30.3119 },
        { tier: "舒适/连锁", name: "Domina St. Petersburg", query: "Domina St. Petersburg, Saint Petersburg, Russia", area: "莫伊卡运河畔", priceCny: 980, priceHint: "约¥800–1,250", note: "意式明艳美学设计的五星标准酒店，步行 7 分钟至圣以撒大教堂", lat: 59.9297, lng: 30.2994 },
        { tier: "口碑精品", name: "Dom Boutique Hotel", query: "Dom Boutique Hotel, Saint Petersburg, Russia", area: "夏园与米哈伊洛夫斯基城堡旁", priceCny: 1380, priceHint: "约¥1,100–1,750", note: "19世纪官邸改建的英俄复古美学精品馆，闹中取静极受好评", lat: 59.9412, lng: 30.3418 },
        { tier: "传奇奢华", name: "Belmond Grand Hotel Europe", query: "Grand Hotel Europe, Saint Petersburg, Russia", area: "涅瓦大街与俄罗斯博物馆旁", priceCny: 3600, priceHint: "约¥2,800–5,200", note: "1875年开业的沙俄宫殿传奇，柴可夫斯基曾下榻，新艺术彩绘玻璃早餐大厅堪称奇迹", lat: 59.9355, lng: 30.3304 }
      ]
    },
    food: {
      budgetText: "食堂/甜甜圈 ¥35–75 · 帝俄风情正餐 ¥150–320",
      dishes: [
        { name: "俄式红菜汤配酸奶油 (Borscht)", price: "RUB 450–750", note: "甜菜根牛肉慢炖，佐大勺冷酸奶油与蒜香黑麦面包" },
        { name: "斯特罗加诺夫牛肉 (Beef Stroganoff)", price: "RUB 950–1500", note: "源自圣彼得堡贵族府邸的名菜，嫩牛柳配蘑菇酸奶油酱与土豆泥" },
        { name: "圣彼得堡炸甜甜圈 (Pyshki)", price: "RUB 40–60/个", note: "撒满厚糖粉的热呼呼苏联风味空心油圈，配炼乳咖啡是本地人集体记忆" }
      ],
      spots: [
        { name: "Pyshechnaya on Bolshaya Konyushennaya", query: "Pyshechnaya Bolshaya Konyushennaya 25, Saint Petersburg, Russia", type: "1958年传奇甜甜圈老店", price: "人均RUB 250–400", priceCny: 30, note: "圣彼得堡文化地标，几十年不变的现炸糖粉甜甜圈与大锅炼乳咖啡", lat: 59.9371, lng: 30.3247 },
        { name: "Literaturnoe Cafe", query: "Literaturnoe Cafe, Nevsky Prospekt, Saint Petersburg, Russia", type: "普希金决斗前最后一餐咖啡馆", price: "人均RUB 1800–2800", priceCny: 210, note: "涅瓦大街百年文学圣殿，晚间常有钢琴与大提琴演绎俄罗斯古典小品", lat: 59.9363, lng: 30.3176 },
        { name: "Birch", query: "Birch Restaurant, Saint Petersburg, Russia", type: "俄罗斯排名第一新派创意餐厅", price: "人均RUB 4500–6500", priceCny: 480, note: "全俄最难预约的当代俄餐殿堂，以惊人性价比呈现顶级品鉴菜单", lat: 59.9441, lng: 30.3547 },
        { name: "Eliseyev Emporium", query: "Eliseyev Emporium, Saint Petersburg, Russia", type: "1903年新艺术风格贵族食品殿堂", price: "人均RUB 1200–2500", priceCny: 160, note: "华丽到像宫殿的百年食品百货，买鱼子酱、俄式甜点或坐树下喝下午茶绝佳", lat: 59.9341, lng: 30.3381 },
        { name: "Teremok", query: "Teremok, Nevsky Prospekt, Saint Petersburg, Russia", type: "国民现摊薄饼连锁", price: "人均RUB 500–800", priceCny: 55, note: "遍布全城的高品质俄式薄饼 Blini 与红菜汤快餐，红鱼子酱薄饼必尝", lat: 59.9333, lng: 30.3264 }
      ],
      tip: "俄罗斯境内目前暂不支持境外发行的 Visa/Mastercard，出行前务必准备足额卢布现金或银联卡（需提前确认适用范围）及本地电子支付方案。"
    }
  },
  // 11. 大理 (Dali)
  dali: {
    stay: {
      districts: [
        { name: "大理古城南门与苍山脚下 (古城核心)", tag: "首推 · 吃喝逛夜最便利", why: "步行可达人民路、洋人街与床单厂艺术区，上苍山索道与打车环洱海都顺路。" },
        { name: "才村 / 龙龛码头洱海西岸生态廊道", tag: "晨看日出骑行环海", why: "推窗即洱海与红杉林，沿零机动车生态廊道骑行发呆极其治愈。" },
        { name: "双廊古镇海东亲水带", tag: "苍山倒影全景度假", why: "正对苍山十九峰与南诏风情岛，高端海景设计师民宿最集中。" }
      ],
      avoid: "避开古城人民路与复兴路正中临酒吧街的木结构客栈（隔音差）；双廊距大理高铁站约 1 小时车程，赶早班高铁不建议最后一晚住海东。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥450–980/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "大理四季客栈国际青年旅舍", query: "Dali Four Seasons Youth Hostel, Dali, China", area: "大理古城博爱路", priceCny: 150, priceHint: "约¥90–220", note: "白族庭院风格的老牌口碑青旅，屋顶观景台正望苍山云海", lat: 25.6915, lng: 100.1612 },
        { tier: "舒适/连锁", name: "大理实力希尔顿酒店", query: "Hilton Dali Resort and Spa, Dali, China", area: "苍山感通寺脚下", priceCny: 760, priceHint: "约¥620–980", note: "背靠苍山面朝洱海的国际五星度假标杆，俯瞰全城无遮挡", lat: 25.6611, lng: 100.1743 },
        { tier: "口碑精品", name: "大理既下山·拾山房", query: "Sunyata Hotel Dali, Dali, China", area: "大理古城南门安静巷", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "知名设计师打造的东方侘寂白族庭院，顶楼露台看苍山晚霞极美", lat: 25.6894, lng: 100.1638 },
        { tier: "传奇奢华", name: "大理松云悬崖酒店", query: "Dali Songyun Cliff Hotel, Dali, China", area: "海东理想邦悬崖畔", priceCny: 2600, priceHint: "约¥2,100–3,500", note: "坐落于洱海东岸悬崖洞穴泳池地标，将苍山洱海日落尽收眼底", lat: 25.6689, lng: 100.2896 }
      ]
    },
    food: {
      budgetText: "饵丝乳扇 ¥20–40 · 白族私房/菌火锅 ¥90–180",
      dishes: [
        { name: "大理烤乳扇与玫瑰糖", price: "¥8–15", note: "新鲜牛奶拉制薄片炭火微烤卷玫瑰酱，白族奶香街头名物" },
        { name: "白族酸辣鱼与雕梅扣肉", price: "¥68–110", note: "木瓜干与糟辣椒炖洱海鲫鱼，酸辣鲜香极其下饭" },
        { name: "巍山扒肉饵丝", price: "¥15–22", note: "慢火炖至脱骨的猪蹄扒肉盖在筋道米饵丝上，大理早餐天花板" }
      ],
      spots: [
        { name: "再回首凉鸡米线", query: "Zaihuishou Liangji Mixian, Dali, China", type: "大理古城人民路百年老店", price: "人均¥20–35", priceCny: 28, note: "清真风味卤鸡丝配酸甜核桃卤汁凉米线，几十年不变的本地人食堂", lat: 25.6939, lng: 100.1647 },
        { name: "段公子·天龙八部特色体验店", query: "Duan Gongzi Restaurant, Dali, China", type: "武侠主题口碑白族菜馆", price: "人均¥85–125", priceCny: 105, note: "古城人气白族融合菜，鲜花醉鱼、菌菇汽锅鸡与青梅酒口碑极佳", lat: 25.6927, lng: 100.1628 },
        { name: "喜洲四方街破酥粑粑", query: "Xizhou Baba, Sifang Street, Dali, China", type: "喜洲古镇炭火烤饼老铺", price: "人均¥12–25", priceCny: 18, note: "上下炭火双面烘烤的玫瑰红糖甜口与葱花肉末咸口喜洲粑粑，外酥里嫩", lat: 25.8548, lng: 100.1328 },
        { name: "北门菜市场", query: "Beimen Market, Dali Ancient City, China", type: "古城烟火早市与小吃集合", price: "人均¥20–45", priceCny: 30, note: "清晨买现烤乳扇、稀豆粉油条、野生菌与当季高原蓝莓树莓的宝藏市场", lat: 25.7024, lng: 100.1604 }
      ],
      tip: "洱海生态廊道严禁机动车进入，租共享单车或扫码电动车慢骑龙龛码头至喜洲段最惬意；紫外线极强务必全天候物理防晒。"
    }
  },

  // 12. 加德满都 (Kathmandu)
  kathmandu: {
    stay: {
      districts: [
        { name: "泰米尔区北缘与拉津帕特 (Thamel / Lazimpat)", tag: "首推 · 户外补给与使馆区", why: "泰米尔买徒步装备、换汇吃喝极便，往北走几分钟至 Lazimpat 则安静整洁得多。" },
        { name: "帕坦杜巴广场周边 (Patan)", tag: "古典木雕建筑慢生活", why: "隔巴格马蒂河远离泰米尔喧嚣，纽瓦丽砖雕老宅民宿与精品咖啡馆遍布。" },
        { name: "博达哈大佛塔周边 (Boudhanath)", tag: "藏传佛教静心氛围", why: "清晨听转经筒与诵经声醒来，非常适合偏爱人文摄影与冥想的旅人。" }
      ],
      avoid: "避开泰米尔中心酒吧街正上方的临街廉价房，夜间驻唱摇滚与喇叭声常持续至凌晨。",
      priceTiers: { budget: "¥110–220/晚", mid: "¥450–950/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Kathmandu", query: "Zostel Kathmandu, Kathmandu, Nepal", area: "泰米尔北侧安静巷", priceCny: 120, priceHint: "约¥80–180", note: "带花园咖啡与屋顶社交区的全球徒步客大本营，干净靠谱", lat: 27.7186, lng: 85.3112 },
        { tier: "舒适/连锁", name: "Kathmandu Guest House", query: "Kathmandu Guest House, Thamel, Kathmandu, Nepal", area: "泰米尔核心静谧大花园", priceCny: 540, priceHint: "约¥420–720", note: "1967年开业的喜马拉雅传奇起点，披头士与无数登山家曾下榻的绿洲庭院", lat: 27.7151, lng: 85.3117 },
        { tier: "口碑精品", name: "The Inn Patan", query: "The Inn Patan, Patan, Kathmandu, Nepal", area: "帕坦杜巴广场旁", priceCny: 980, priceHint: "约¥800–1,250", note: "纽瓦丽红砖雕花百年古宅修复的静谧十房精品馆，建筑美学堪称一绝", lat: 27.6744, lng: 85.3245 },
        { tier: "传奇奢华", name: "Dwarika's Hotel", query: "Dwarika's Hotel, Kathmandu, Nepal", area: "巴蒂斯普塔利区", priceCny: 2800, priceHint: "约¥2,200–3,800", note: "收复挽救数百件13世纪纽瓦丽木雕砌成的活态博物馆宫殿，尼泊尔国宝级传奇酒店", lat: 27.7049, lng: 85.3422 }
      ]
    },
    food: {
      budgetText: "街头蒸饺/奶茶 ¥15–35 · 纽瓦丽/尼泊尔正餐 ¥75–160",
      dishes: [
        { name: "尼泊尔国民扁豆饭 (Dal Bhat Tarkari)", price: "NPR 350–650", note: "黄扁豆汤、米饭、咖喱时蔬、腌菜与酸奶组合，可无限续添米饭与豆汤" },
        { name: "喜马拉雅蒸饺 (Momo)", price: "NPR 180–320", note: "水牛肉、鸡肉或蔬菜馅薄皮饺子，灵魂在于蘸烤番茄芝麻辣椒酱 Achar" },
        { name: "纽瓦丽传统大拼盘 (Newari Khaja Set)", price: "NPR 550–900", note: "压扁脆米 Chiura 配香料烤水牛肉 Choila、黑豆与土豆竹笋汤" }
      ],
      spots: [
        { name: "OR2K", query: "OR2K, Thamel, Kathmandu, Nepal", type: "泰米尔传奇中东与素食地垫餐厅", price: "人均NPR 900–1500", priceCny: 65, note: "席地而坐的霓虹艺术空间，鹰嘴豆泥、炸豆丸子拼盘与鲜榨薄荷柠檬水全城闻名", lat: 27.7156, lng: 85.3122 },
        { name: "Krishnarpan", query: "Krishnarpan Restaurant, Dwarika's Hotel, Kathmandu, Nepal", type: "殿堂级尼泊尔皇室多道式晚宴", price: "人均NPR 6500–9500", priceCny: 420, note: "设在 Dwarika's 酒店内，6至22道慢食仪式完整呈现喜马拉雅各民族饮食史", lat: 27.7049, lng: 85.3422 },
        { name: "Yangling Tibetan Restaurant", query: "Yangling Tibetan Restaurant, Thamel, Kathmandu, Nepal", type: "本地口碑藏式蒸饺老店", price: "人均NPR 400–650", priceCny: 28, note: "简朴干净但永远爆满，现包水牛蒸饺 Momo、拉面 Thukpa 与酸辣蘸料一绝", lat: 27.7168, lng: 85.3106 },
        { name: "Roadhouse Cafe Boudha", query: "Roadhouse Cafe, Boudhanath, Kathmandu, Nepal", type: "大佛塔景观柴火披萨屋顶馆", price: "人均NPR 1200–1800", priceCny: 80, note: "坐在三楼露台正对博达哈大佛塔佛眼，柴火烤披萨与咖啡品质极稳", lat: 27.7212, lng: 85.3616 },
        { name: "Himalayan Java Coffee", query: "Himalayan Java Coffee, Thamel, Kathmandu, Nepal", type: "尼泊尔精品咖啡先驱", price: "人均NPR 450–800", priceCny: 32, note: "1999年创立，精选尼泊尔高海拔有机阿拉比卡豆，徒步前后小憩首选", lat: 27.7147, lng: 85.3119 }
      ],
      tip: "加德满都干季道路尘土较大，备好口罩；严禁直饮自来水，冰块也建议仅在口碑高档餐厅食用。"
    }
  },

  // 13. 格拉纳达 (Granada)
  granada: {
    stay: {
      districts: [
        { name: "大教堂与新广场老城核心 (Centro / Plaza Nueva)", tag: "首推 · 步行上阿尔罕布拉", why: "平路多好拖箱，步行 15 分钟即登阿尔罕布拉宫，出门全是免费送 Tapas 的小酒馆。" },
        { name: "阿尔拜辛摩尔人山丘 (Albaicín)", tag: "千巷白屋正望红宫", why: "世界遗产阿拉伯老城，众多带橘子花园与露台直眺阿尔罕布拉宫的精品老宅。" },
        { name: "雷阿莱霍老犹太区 (Realejo)", tag: "文艺静谧美食密集", why: "坐落在红宫山脚南侧，涂鸦巷弄与本地人最爱的 Tapas 广场环绕。" }
      ],
      avoid: "阿尔拜辛高处全部是狭窄卵石陡坡且普通出租车难进，拖大箱子务必确认接驳方式或选择山脚 Carrera del Darro 沿线。",
      priceTiers: { budget: "¥340–600/晚", mid: "¥880–1,650/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "TOC Hostel Granada", query: "TOC Hostel Granada, Granada, Spain", area: "大教堂旁老城核心", priceCny: 320, priceHint: "约¥240–460", note: "指纹门禁、极简现代设计的高口碑精品青旅，带独立私密双人间", lat: 37.1763, lng: -3.5997 },
        { tier: "舒适/连锁", name: "Room Mate Leo", query: "Room Mate Leo, Granada, Spain", area: "梅索内斯步行购物街", priceCny: 890, priceHint: "约¥720–1,150", note: "西班牙潮流设计连锁，顶楼露台远眺阿尔罕布拉宫与雪山", lat: 37.1749, lng: -3.5999 },
        { tier: "口碑精品", name: "Hotel Casa 1800 Granada", query: "Hotel Casa 1800 Granada, Granada, Spain", area: "新广场达罗河畔", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "16世纪摩尔风格庭院古宅改建，部分套房阳台直望阿尔罕布拉红宫城墙", lat: 37.1779, lng: -3.5944 },
        { tier: "传奇奢华", name: "Parador de Granada", query: "Parador de Granada, Granada, Spain", area: "阿尔罕布拉宫建筑群内", priceCny: 3800, priceHint: "约¥3,000–5,200", note: "直接建在15世纪修道院与纳斯里德宫殿遗址之上，世界罕见的红宫园内国营古堡酒店", lat: 37.1759, lng: -3.5877 }
      ]
    },
    food: {
      budgetText: "免费 Tapas 串吧 ¥60–110 · 安达卢西亚正餐 ¥180–320",
      dishes: [
        { name: "格拉纳达点酒送小菜 (Tapas Gratis)", price: "€2.5–3.5/杯酒", note: "全西班牙最后的免费 Tapas 圣地，点一杯啤酒或红酒直接赠送热菜或火腿" },
        { name: "安达卢西亚炸茄子浇甘蔗蜜 (Berenjenas con Miel)", price: "€8–12", note: "摩尔人遗风：薄切茄片炸至酥脆淋上当地深棕甘蔗黑蜜，咸甜焦香" },
        { name: "萨克罗蒙特蛋饼与伊比利亚火腿 (Tortilla del Sacromonte)", price: "€12–18", note: "本地传统特色煎蛋饼配特雷韦莱斯高山风干火腿" }
      ],
      spots: [
        { name: "Bar Los Diamantes", query: "Bar Los Diamantes, Calle Navas, Granada, Spain", type: "1942年海鲜炸物 Tapas 传奇老店", price: "人均€12–20", priceCny: 125, note: "格拉纳达最具名气的站立式 Tapas 小酒馆，现炸小银鱼与蒜油虾鲜到掉眉毛", lat: 37.1738, lng: -3.5985 },
        { name: "Bodegas Castañeda", query: "Bodegas Castaneda, Granada, Spain", type: "百年橡木桶苦艾酒老酒馆", price: "人均€15–25", priceCny: 155, note: "新广场旁挂满伊比利亚火腿的经典木桶酒馆，招牌 Calicasas 调制酒配冷肉拼盘", lat: 37.1771, lng: -3.5968 },
        { name: "Restaurante Ruta del Azafrán", query: "Restaurante Ruta del Azafran, Granada, Spain", type: "摩尔与安达卢西亚融合景观馆", price: "人均€35–50", priceCny: 330, note: "紧邻达罗河畔石桥，露天座抬头便是亮灯的阿尔罕布拉宫，塔吉羊肉极佳", lat: 37.1786, lng: -3.5908 },
        { name: "Tetería Abaco Té", query: "Abaco Te, Granada, Spain", type: "阿尔拜辛山坡摩尔茶馆", price: "人均€8–14", priceCny: 85, note: "隐藏在16世纪老宅内，坐在彩色灯笼下喝摩洛哥薄荷茶与现烤可丽饼俯瞰红宫", lat: 37.1795, lng: -3.5959 }
      ],
      tip: "阿尔罕布拉宫纳斯里德宫殿门票常提前 2–3 个月售罄，务必第一时间在官网锁票；吃 Tapas 建议逛 Navas 街与 Elvira 街每家喝一杯换一家。"
    }
  },

  // 14. 莫斯科 (Moscow)
  moscow: {
    stay: {
      districts: [
        { name: "特维尔大街与红场北侧 (Tverskoy / Kitay-Gorod)", tag: "首推 · 步行直达红场与大剧院", why: "克里姆林宫、莫斯科大剧院与古姆百货尽在脚下，多条地铁环线交汇。" },
        { name: "阿尔巴特老街与牧首池塘 (Arbat / Patriarch's Ponds)", tag: "文艺优雅高质感", why: "莫斯科最具格调的精品餐厅、咖啡馆与作家旧居街区，闹中取静。" }
      ],
      avoid: "莫斯科尺度极其宏大，切勿贪便宜住到三环外或远离地铁站的区域，否则每天通勤轻松耗掉两小时。",
      priceTiers: { budget: "¥280–520/晚", mid: "¥850–1,650/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Godzillas Hostel Moscow", query: "Godzillas Hostel, Moscow, Russia", area: "特维尔区彩色大道", priceCny: 240, priceHint: "约¥170–350", note: "历史老建筑内运营多年的口碑国际青旅，步行 20 分钟直达红场", lat: 55.7695, lng: 37.6143 },
        { tier: "舒适/连锁", name: "Radisson Collection Hotel Moscow", query: "Radisson Collection Hotel Moscow, Moscow, Russia", area: "莫斯科河畔斯大林七姐妹建筑", priceCny: 1450, priceHint: "约¥1,150–1,850", note: "直接入住传奇「乌克兰饭店」哥特摩天地标，大堂内藏巨型莫斯科微缩沙盘", lat: 55.7515, lng: 37.5656 },
        { tier: "口碑精品", name: "StandArt Hotel Moscow", query: "StandArt Hotel Moscow, Moscow, Russia", area: "普希金广场旁", priceCny: 1680, priceHint: "约¥1,350–2,100", note: "复古未来主义艺术设计五星精品馆，楼下即特维尔核心商圈与多线地铁", lat: 55.7654, lng: 37.6061 },
        { tier: "传奇奢华", name: "Hotel Metropol Moscow", query: "Hotel Metropol Moscow, Moscow, Russia", area: "莫斯科大剧院正对面", priceCny: 3400, priceHint: "约¥2,700–4,800", note: "1905年落成的新艺术派瑰宝，马赛克外墙与竖琴伴奏的传奇彩绘穹顶早餐厅举世闻名", lat: 55.7581, lng: 37.6215 }
      ]
    },
    food: {
      budgetText: "国民食堂/格鲁吉亚小吃 ¥45–90 · 贵族俄餐正餐 ¥220–450",
      dishes: [
        { name: "莫斯科风味煎小牛肉与鱼子酱薄饼 (Blini with Caviar)", price: "RUB 900–2500", note: "热乎荞麦薄饼抹酸奶油卷红鱼子酱，搭配冰镇伏特加是俄式经典" },
        { name: "格鲁吉亚大灌汤包与奶酪船 (Khinkali & Khachapuri)", price: "RUB 500–950", note: "莫斯科拥有俄罗斯本土之外最顶级的格鲁吉亚菜，爆汁羊肉包与流心芝士饼必点" },
        { name: "古姆百货复古脆筒冰淇淋 (GUM Plombir)", price: "RUB 150", note: "沿用苏联时期全脂奶配方的标志性华夫蛋筒，游红场人手一支" }
      ],
      spots: [
        { name: "Café Pushkin", query: "Cafe Pushkin, Tverskoy Boulevard, Moscow, Russia", type: "19世纪巴洛克贵族图书馆餐厅", price: "人均RUB 3500–5500", priceCny: 360, note: "24小时营业的传奇俄餐殿堂，古董书架间享用红菜汤、鹅肝饺与拿破仑蛋糕", lat: 55.7638, lng: 37.6048 },
        { name: "White Rabbit", query: "White Rabbit Restaurant, Smolenskaya Square, Moscow, Russia", type: "玻璃穹顶世界五十佳新俄餐", price: "人均RUB 5000–7500", priceCny: 500, note: "16楼全景玻璃穹顶俯瞰外交部摩天楼，现代俄国时令品鉴菜的巅峰代表", lat: 55.7475, lng: 37.5815 },
        { name: "Danilovsky Market", query: "Danilovsky Market, Moscow, Russia", type: "苏联飞碟穹顶网红美食市集", price: "人均RUB 900–1600", priceCny: 100, note: "莫斯科最具活力的室内市集，汇集越南河粉、达吉斯坦薄饼、格鲁吉亚烤肉与海鲜", lat: 55.7109, lng: 37.6203 },
        { name: "Stolovaya No. 57", query: "Stolovaya 57, GUM, Red Square, Moscow, Russia", type: "古姆百货三楼复古苏联食堂", price: "人均RUB 600–950", priceCny: 65, note: "红场核心极具性价比的自选国民食堂，奥利维耶沙拉、红菜汤与酸梅汁平价正宗", lat: 55.7547, lng: 37.6215 },
        { name: "Khachapuri", query: "Khachapuri Cafe, Bolshoy Gnezdnikovsky, Moscow, Russia", type: "高口碑格鲁吉亚暖心餐馆", price: "人均RUB 1400–2200", priceCny: 145, note: "船形流心芝士面包、核桃酱炖鸡与石榴红酒口碑长盛不衰", lat: 55.7629, lng: 37.6041 }
      ],
      tip: "莫斯科红场与地铁站安检频繁，预留充足出行时间；下载 Yandex Go 用于叫车、查地铁及俄语菜单拍照翻译最顺手。"
    }
  },

  // 15. 洛杉矶 (Los Angeles)
  losangeles: {
    stay: {
      districts: [
        { name: "圣莫尼卡 / 威尼斯海滩 (Santa Monica)", tag: "首推 · 阳光海风安全宜步", why: "66号公路终点海滩、第三街步行街与精品餐馆齐聚，气候清爽且适合步行。" },
        { name: "西好莱坞 / 比佛利山庄周边 (West Hollywood)", tag: "时尚中枢不偏不倚", why: "处于海滩与市区格里菲斯天文台正中，治安远胜好莱坞星光大道主街，去盖蒂中心与梅尔罗斯极顺。" },
        { name: "帕萨迪纳 / 韩国城 (Pasadena / Koreatown)", tag: "美食与高性价比之选", why: "韩国城 24 小时炭火烤肉与日料云集且近地铁；帕萨迪纳绿树成荫极安全。" }
      ],
      avoid: "避开市中心 Skid Row 区域及好莱坞大道西段偏僻支路夜间独行；洛杉矶公共交通极分散，自驾或结合 Uber 分片区住最省时间。",
      priceTiers: { budget: "¥720–1,200/晚", mid: "¥1,750–3,000/晚", luxury: "¥5,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI Los Angeles Santa Monica Hostel", query: "HI Los Angeles Santa Monica Hostel, Santa Monica, USA", area: "圣莫尼卡码头旁两条街", priceCny: 540, priceHint: "约¥420–750", note: "步行 3 分钟到海滩的传奇五星好评青旅，含宽敞露台庭院与免费早餐", lat: 34.0138, lng: -118.4962 },
        { tier: "舒适/连锁", name: "The Line LA", query: "The Line Hotel LA, Koreatown, Los Angeles, USA", area: "韩国城威尔希尔大道", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "粗犷混凝土工业风潮牌酒店，楼下温室玻璃屋早午餐与周边顶级韩烤极爽", lat: 34.0618, lng: -118.3007 },
        { tier: "口碑精品", name: "Shutters on the Beach", query: "Shutters on the Beach, Santa Monica, USA", area: "圣莫尼卡沙滩一线", priceCny: 4200, priceHint: "约¥3,500–5,500", note: "东海岸汉普顿别墅风情直面太平洋，踩出门就是细沙滩与海滨自行车道", lat: 34.0067, lng: -118.4904 },
        { tier: "传奇奢华", name: "The Beverly Hills Hotel", query: "The Beverly Hills Hotel, Beverly Hills, USA", area: "日落大道棕榈树林", priceCny: 7200, priceHint: "约¥5,800–9,500", note: "1912年开业的「粉红宫殿」，好莱坞黄金时代传奇地标与香蕉叶壁纸鼻祖", lat: 34.0815, lng: -118.4139 }
      ]
    },
    food: {
      budgetText: "塔可/汉堡简餐 ¥95–160 · 全球移民正餐 ¥260–480",
      dishes: [
        { name: "加州现烤街头塔可 (Al Pastor & Birria Tacos)", price: "$3–5/个", note: "美国本土最正宗的墨西哥玉米卷，必试沾浓汤的芝士炖牛肉 Birria 脆塔可" },
        { name: "法式蘸汁牛肉三明治 (French Dip Sandwich)", price: "$16–22", note: "洛杉矶百年原创经典：烤牛肉夹法棍配热牛肉原汁蘸着吃" },
        { name: "韩国城炭火烤牛小排 (LA Galbi & KBBQ)", price: "$38–55", note: "首尔之外全球最顶级的韩式烤肉，半夜 1 点依旧烟火缭绕" }
      ],
      spots: [
        { name: "Grand Central Market", query: "Grand Central Market, Los Angeles, USA", type: "1917年市中心百年美食大厅", price: "人均$18–30", priceCny: 175, note: "Eggslut 滑蛋汉堡、Villa Moreliana 炖猪肉塔可与手工拉面一站吃遍", lat: 34.0507, lng: -118.2489 },
        { name: "In-N-Out Burger", query: "In-N-Out Burger, Sepulveda Blvd, Los Angeles, USA", type: "加州灵魂汉堡朝圣店", price: "人均$10–15", priceCny: 90, note: "机场跑道头分店边看巨型客机低空掠过边吃隐藏菜单 Animal Style 双层芝士堡", lat: 33.9537, lng: -118.3965 },
        { name: "Philippe The Original", query: "Philippe The Original, Los Angeles, USA", type: "1908年蘸汁三明治发明老店", price: "人均$16–24", priceCny: 145, note: "唐人街旁锯末铺地的百年老食堂，烤牛肉蘸汁法棍配呛辣黄芥末极具历史感", lat: 34.0598, lng: -118.2371 },
        { name: "Park's BBQ", query: "Park's BBQ, Koreatown, Los Angeles, USA", type: "韩国城殿堂级炭火烤肉", price: "人均$55–80", priceCny: 480, note: "名厨与球星常光顾的顶级和牛与腌牛小排烤肉店，小菜水准极高", lat: 34.0528, lng: -118.2918 },
        { name: "Gjelina", query: "Gjelina, Abbot Kinney Blvd, Venice, USA", type: "威尼斯潮街新加州料理标杆", price: "人均$50–75", priceCny: 440, note: "Abbot Kinney 步行街顶流，柴火烤酸面披萨与碳烤时蔬定义了当代加州菜", lat: 33.9906, lng: -118.4694 }
      ],
      tip: "洛杉矶早晚高峰高速堵车极惨，跨区行程尽量错开 07:30–09:30 与 16:00–19:30，并把同片区景点（如西区海滩+盖蒂）排在同一天。"
    }
  },

  // 16. 圣地亚哥（智利） (Santiago)
  santiago: {
    stay: {
      districts: [
        { name: "普罗维登西亚与拉斯孔德斯 (Providencia / Las Condes)", tag: "首推 · 安第斯雪山现代安全区", why: "绿树成荫、治安全城最佳，高空观景塔 Costanera 与高分餐厅酒吧云集。" },
        { name: "拉斯塔里亚文艺区 (Barrio Lastarria)", tag: "欧陆石板街人文核心", why: "紧邻圣卢西亚山与美术馆，独立书店、葡萄酒吧与精品设计酒店林立。" }
      ],
      avoid: "避开老城武器广场 (Plaza de Armas) 周边及长途汽车站一带夜间步行，手机切忌在路边掏出久看，防飞车抢夺。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥780–1,450/晚", luxury: "¥2,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hostal Providencia", query: "Hostal Providencia, Santiago, Chile", area: "普罗维登西亚西侧", priceCny: 240, priceHint: "约¥170–340", note: "历史洋房改建的南美老牌口碑青旅，带花园烧烤区与私密大床房", lat: -33.4384, lng: -70.6305 },
        { tier: "舒适/连锁", name: "Luciano K Hotel", query: "Luciano K Hotel, Lastarria, Santiago, Chile", area: "拉斯塔里亚核心", priceCny: 980, priceHint: "约¥800–1,250", note: "1920年代装饰艺术建筑改建，顶楼泳池露台直眺圣卢西亚山与安第斯峰峦", lat: -33.4389, lng: -70.6401 },
        { tier: "口碑精品", name: "The Singular Santiago", query: "The Singular Santiago, Lastarria, Santiago, Chile", area: "拉斯塔里亚步行街", priceCny: 1950, priceHint: "约¥1,600–2,500", note: "立鼎世成员精品地标，融合20世纪初古典庄重与顶尖智利法式料理", lat: -33.4375, lng: -70.6416 },
        { tier: "传奇奢华", name: "Mandarin Oriental Santiago", query: "Mandarin Oriental Santiago, Las Condes, Santiago, Chile", area: "拉斯孔德斯高雅区", priceCny: 2950, priceHint: "约¥2,400–3,900", note: "拥有震撼瀑布泄湖泳池花园的南美顶奢酒店，高层直望雪峰日照金山", lat: -33.4011, lng: -70.5769 }
      ]
    },
    food: {
      budgetText: "国民热狗/馅饼 ¥35–70 · 海鲜与智利酒正餐 ¥180–360",
      dishes: [
        { name: "智利牛肉玉米派 (Pastel de Choclo)", price: "CLP 9,000–14,000", note: "陶碗底层铺香料炖牛肉、鸡块、橄榄与水煮蛋，覆焦糖甜玉米泥烤至金黄" },
        { name: "海鲜锅与智利鲍鱼 (Paila Marina & Locos)", price: "CLP 12,000–19,000", note: "南太平洋冷流孕育的鲜甜海贝、鱼块与大蟹钳熬制热汤，解酒暖胃" },
        { name: "智利巨型牛油果热狗 (Completo Italiano)", price: "CLP 3,500–5,500", note: "堆满厚厚牛油果泥、切丁番茄与蛋黄酱（形似意大利国旗色）的国民街头小吃" }
      ],
      spots: [
        { name: "Boragó", query: "Borago Restaurant, Vitacura, Santiago, Chile", type: "世界五十佳拉美先锋料理", price: "人均CLP 130,000+", priceCny: 1050, note: "主厨 Rodolfo Guzmán 发掘巴塔哥尼亚与阿塔卡马本土野生食材，南美餐饮高峰", lat: -33.3824, lng: -70.5858 },
        { name: "Mercado Central de Santiago", query: "Mercado Central de Santiago, Santiago, Chile", type: "1872年铸铁大厅海鲜市场", price: "人均CLP 18,000–30,000", priceCny: 180, note: "百年钢构穹顶下直击巨型帝王蟹、海胆与现熬 Paila Marina 海鲜汤（留心比价）", lat: -33.4332, lng: -70.6510 },
        { name: "Bocanariz", query: "Bocanariz, Lastarria, Santiago, Chile", type: "拉斯塔里亚殿堂级智利酒馆", price: "人均CLP 25,000–40,000", priceCny: 245, note: "精选超 300 款智利全境佳酿，可按套点杯装品鉴配烤羊肉与生腌鱼", lat: -33.4378, lng: -70.6414 },
        { name: "Fuente Alemana", query: "Fuente Alemana, Providencia, Santiago, Chile", type: "百年传奇智利三明治老店", price: "人均CLP 8,000–13,000", priceCny: 80, note: "坐在铁板吧台看阿姨现铲满山薄切烤猪肉与牛油果酱塞进热圆包 Lomito", lat: -33.4371, lng: -70.6345 },
        { name: "Liguria", query: "Bar Liguria, Providencia, Santiago, Chile", type: "知识分子最爱复古智利老酒馆", price: "人均CLP 18,000–30,000", priceCny: 180, note: "满墙海报与黑胶的复古空间，传统玉米派、牛肉馅饼与皮斯科酸酒氛围拉满", lat: -33.4316, lng: -70.6251 }
      ],
      tip: "外国游客凭护照与入境单 (PDI) 在智利正规酒店以外币或国际信用卡结算，可依法免除 19% 住宿增值税 (IVA)。"
    }
  },

  // 17. 里昂 (Lyon)
  lyon: {
    stay: {
      districts: [
        { name: "半岛区贝勒库尔广场周边 (Presqu'île / Bellecour)", tag: "首推 · 双河夹岸优雅核心", why: "罗讷河与索恩河之间，步行可达里昂老城、美术馆与绝大部分百年小酒馆。" },
        { name: "里昂老城 (Vieux Lyon)", tag: "文艺复兴串廊古城", why: "索恩河西岸中世纪红瓦石街，紧邻富维耶山缆车与秘密穿楼通道 Traboules。" },
        { name: "红十字山丘 (Croix-Rousse)", tag: "丝绸工匠文艺高地", why: "昔日织绸工人聚集区，如今遍布独立咖啡、手工市集与俯瞰全城的坡道。" }
      ],
      avoid: "避开 Part-Dieu 高铁站东侧纯商务区与 Guillotière 广场夜间偏僻巷口，前者晚上冷清，后者鱼龙混杂。",
      priceTiers: { budget: "¥420–720/晚", mid: "¥1,050–1,850/晚", luxury: "¥3,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Slo Living Hostel", query: "Slo Living Hostel, Lyon, France", area: "罗讷河东岸近吉约蒂埃", priceCny: 360, priceHint: "约¥260–480", note: "极简法式设计师口碑青旅，干净温馨且咖啡吧氛围极佳", lat: 45.7568, lng: 4.8439 },
        { tier: "舒适/连锁", name: "Mama Shelter Lyon", query: "Mama Shelter Lyon, Lyon, France", area: "让·马塞广场附近", priceCny: 980, priceHint: "约¥800–1,250", note: "菲利普·斯塔克操刀的法式玩味潮牌酒店，交通方便且餐厅活力十足", lat: 45.7478, lng: 4.8414 },
        { tier: "口碑精品", name: "Cour des Loges Lyon", query: "Cour des Loges, Vieux Lyon, Lyon, France", area: "里昂老城核心", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "四座14–17世纪文艺复兴古宅合璧打造的佛罗伦萨式中庭精品传奇", lat: 45.7634, lng: 4.8271 },
        { tier: "传奇奢华", name: "InterContinental Lyon Hotel Dieu", query: "InterContinental Lyon Hotel Dieu, Lyon, France", area: "罗讷河畔主宫医院古迹", priceCny: 3400, priceHint: "约¥2,700–4,800", note: "18世纪宏伟穹顶历史地标改建的法式宫殿级酒店，32米高穹顶酒吧震撼全欧", lat: 45.7586, lng: 4.8369 }
      ]
    },
    food: {
      budgetText: "美食市集/甜点 ¥70–130 · 传统 Bouchon 正餐 ¥240–420",
      dishes: [
        { name: "梭子鱼丸配小龙虾奶油酱 (Quenelle de Brochet)", price: "€18–25", note: "里昂头号名菜：轻盈如舒芙蕾的鱼肉慕斯淋浓香南图阿螯虾酱" },
        { name: "里昂红酒水波蛋与内脏香肠 (Œufs en Meurette & Andouillette)", price: "€14–22", note: "法餐之都传统工人小酒馆 Bouchon 的硬核老派风味" },
        { name: "粉红果仁糖派 (Tarte aux Pralines Roses)", price: "€5–8", note: "里昂标志性胭脂红焦糖杏仁碎烤制的香甜果馅挞" }
      ],
      spots: [
        { name: "Les Halles de Lyon Paul Bocuse", query: "Les Halles de Lyon Paul Bocuse, Lyon, France", type: "法餐教父命名的顶级室内食集", price: "人均€20–40", priceCny: 230, note: "50余家顶级食材名铺云集：生蚝吧、圣马塞兰奶酪与里昂香肠一站朝圣", lat: 45.7633, lng: 4.8505 },
        { name: "Daniel et Denise", query: "Daniel et Denise, Rue de Crequi, Lyon, France", type: "法国最佳工匠 MOF 传统小酒馆", price: "人均€38–52", priceCny: 345, note: "获官方 Bouchon Lyonnais 认证的标杆名店，招牌鹅肝肉派 Pâté en Croûte 拿过世界冠军", lat: 45.7635, lng: 4.8477 },
        { name: "Brasserie Georges", query: "Brasserie Georges, Lyon, France", type: "1836年巨型装饰艺术百年啤酒馆", price: "人均€32–48", priceCny: 310, note: "佩拉什车站旁传奇老店，自酿啤酒、酸菜猪肘与火焰冰淇淋仪式感十足", lat: 45.7485, lng: 4.8286 },
        { name: "Café Comptoir Abel", query: "Cafe Comptoir Abel, Lyon, France", type: "1928年最古老正宗 Bouchon", price: "人均€40–55", priceCny: 365, note: "暗木镶板与老式地砖封存百年时光，羊肚菌奶油嫩鸡与梭子鱼丸地道至极", lat: 45.7547, lng: 4.8277 },
        { name: "Boulangerie du Palais", query: "Boulangerie du Palais, Vieux Lyon, Lyon, France", type: "老城网红粉红果仁糖布里欧修坊", price: "人均€6–12", priceCny: 70, note: "买一条热乎满载粉红杏仁糖的里昂布里欧修面包边逛老城边吃", lat: 45.7623, lng: 4.8276 }
      ],
      tip: "在里昂老城选小酒馆认准门口贴有「Les Bouchons Lyonnais」金色官方认证徽章的店铺，避开只做游客团餐的假冒店。"
    }
  },

  // 18. 博洛尼亚 (Bologna)
  bologna: {
    stay: {
      districts: [
        { name: "马焦雷广场与双塔柱廊老城 (Centro Storico)", tag: "首推 · 世界遗产长廊雨天不湿鞋", why: "38公里拱廊串起大学区、肉铺街 Quadrilatero 与双塔，全程步行体验极佳。" },
        { name: "圣斯特凡诺广场区 (Santo Stefano)", tag: "静谧红砖贵族区", why: "避开独立大道喧闹，红砖七教堂广场周边精品老宅与顶级小酒馆密布。" }
      ],
      avoid: "避开博洛尼亚中央火车站广场紧贴夜店的小巷，往南沿独立大道走 10 分钟进入老城内居住体验与安全感高出一大截。",
      priceTiers: { budget: "¥400–700/晚", mid: "¥980–1,750/晚", luxury: "¥3,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Dopa Hostel", query: "Dopa Hostel, Bologna, Italy", area: "大学区东侧", priceCny: 350, priceHint: "约¥260–460", note: "极受欧洲年轻人欢迎的整洁温暖设计青旅，紧邻博洛尼亚大学老校区", lat: 44.4998, lng: 11.3516 },
        { tier: "舒适/连锁", name: "Art Hotel Orologio", query: "Art Hotel Orologio, Bologna, Italy", area: "马焦雷广场正侧", priceCny: 1250, priceHint: "约¥980–1,580", note: "推窗俯瞰钟楼与市政广场，步行 2 分钟即扎进老城美食街区", lat: 44.4941, lng: 11.3422 },
        { tier: "口碑精品", name: "Hotel Corona d'Oro", query: "Hotel Corona d'Oro, Bologna, Italy", area: "双塔斜塔脚下", priceCny: 1850, priceHint: "约¥1,450–2,400", note: "14世纪贵族府邸改建的新艺术中庭精品馆，木雕天花与服务水准堪称典范", lat: 44.4956, lng: 11.3455 },
        { tier: "传奇奢华", name: "Grand Hotel Majestic già Baglioni", query: "Grand Hotel Majestic gia Baglioni, Bologna, Italy", area: "独立大道近大广场", priceCny: 3900, priceHint: "约¥3,100–5,500", note: "博洛尼亚唯一五星宫殿级传奇酒店，18世纪宫殿内竟保存着古罗马石路与壁画", lat: 44.4964, lng: 11.3432 }
      ]
    },
    food: {
      budgetText: "熟食市集/面包 ¥55–100 · 艾米利亚意面正餐 ¥200–350",
      dishes: [
        { name: "正宗肉酱手工宽面 (Tagliatelle al Ragù)", price: "€13–17", note: "博洛尼亚没有意大利细面配肉酱！只用宽蛋面挂满慢炖4小时牛猪肉红酒酱" },
        { name: "清鸡汤手工小馄饨 (Tortellini in Brodo)", price: "€14–18", note: "传闻以维纳斯肚脐为型的微型肉馅饺，浸在澄澈金黄的老母鸡阉鸡高汤里" },
        { name: "开心果大肉肠与意式火腿拼盘 (Mortadella & Crescentine)", price: "€12–18", note: "博洛尼亚原产 Mortadella 肉肠配现炸蓬松面枕，佐冰镇微起泡红酒 Lambrusco" }
      ],
      spots: [
        { name: "Mercato di Mezzo", query: "Mercato di Mezzo, Bologna, Italy", type: "中世纪肉铺区历史美食大厅", price: "人均€14–24", priceCny: 150, note: "Quadrilatero 美食迷宫核心，现做手工饺、意式冷切火腿与本地精酿一应俱全", lat: 44.4939, lng: 11.3446 },
        { name: "Osteria del Sole", query: "Osteria del Sole, Bologna, Italy", type: "1465年全球最古老酒馆之一", price: "人均€8–15", priceCny: 90, note: "五百多年只卖酒不卖菜！从隔壁肉铺买满帕尔马火腿奶酪带进来配红酒畅饮", lat: 44.4943, lng: 11.3448 },
        { name: "Trattoria da Gianni", query: "Trattoria da Gianni, Bologna, Italy", type: "本地口碑百年肉酱宽面馆", price: "人均€28–40", priceCny: 265, note: "隐于马焦雷广场旁暗巷，传统宽面、炸肉排 Cotoletta alla Bolognese 极正宗", lat: 44.4929, lng: 11.3442 },
        { name: "Sfoglia Rina", query: "Sfoglia Rina, Bologna, Italy", type: "1963年现擀手工意面网红工坊", price: "人均€18–28", priceCny: 185, note: "透过橱窗看老奶奶现场擀蛋面，午间永远排长队的超高性价比意面圣地", lat: 44.4931, lng: 11.3465 },
        { name: "Cremeria Santo Stefano", query: "Cremeria Santo Stefano, Bologna, Italy", type: "全意天花板级手工冰淇淋店", price: "人均€4–6", priceCny: 40, note: "西西里开心果与马斯卡彭无花果口味绵密到令人失语", lat: 44.4908, lng: 11.3496 }
      ],
      tip: "千万别在博洛尼亚点「Spaghetti Bolognese」，本地只认 Tagliatelle al Ragù（手擀宽蛋面）或千层面 Lasagne Verde。"
    }
  },

  // 19. 蒲甘（缅甸） (Bagan)
  bagan: {
    stay: {
      districts: [
        { name: "良乌镇 (Nyaung-U)", tag: "首推 · 餐馆密集高性价比", why: "机场与长途车站所在地，夜市、租电动摩托、旅行社与平价美食最集中。" },
        { name: "新蒲甘 (New Bagan)", tag: "伊洛瓦底江日落度假区", why: "酒店更安静新净、泳池度假村多，傍晚看江面落日与逛漆器工坊极佳。" },
        { name: "旧蒲甘古城墙内 (Old Bagan)", tag: "推窗见千塔顶配体验", why: "紧邻阿难陀寺与核心塔林，热气球季清晨在酒店花园即可仰望满天热气球。" }
      ],
      avoid: "蒲甘平原广阔且午间酷热，切勿靠纯步行逛塔林；务必选可代租电动自行车 (E-Bike) 或包马车/司机的正规酒店。",
      priceTiers: { budget: "¥140–280/晚", mid: "¥450–980/晚", luxury: "¥2,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Ostello Bello Bagan", query: "Ostello Bello Bagan, New Bagan, Myanmar", area: "新蒲甘核心", priceCny: 160, priceHint: "约¥110–220", note: "意大利团队打造的高口碑社交青旅，含屋顶泳池与免费意面宵夜", lat: 21.1328, lng: 94.8594 },
        { tier: "舒适/连锁", name: "Bagan Lodge", query: "Bagan Lodge, New Bagan, Myanmar", area: "新蒲甘主干道旁", priceCny: 680, priceHint: "约¥520–880", note: "宽敞殖民风情别墅房与双大泳池，午间暴晒时回来躲暑极其舒爽", lat: 21.1376, lng: 94.8648 },
        { tier: "口碑精品", name: "The Hotel @ Tharabar Gate", query: "The Hotel at Tharabar Gate, Old Bagan, Myanmar", area: "旧蒲甘沙拉巴门外", priceCny: 1080, priceHint: "约¥850–1,400", note: "紧靠阿难陀寺与旧城城门的柚木花园精品度假酒店，位置无敌", lat: 21.1714, lng: 94.8627 },
        { tier: "传奇奢华", name: "Aureum Palace Hotel & Resort Bagan", query: "Aureum Palace Hotel and Resort, Bagan, Myanmar", area: "蒲甘核心塔林正中", priceCny: 2100, priceHint: "约¥1,650–2,800", note: "缅甸独一无二坐落于佛塔群包围之中的皇家湖畔奢华别墅度假村", lat: 21.1642, lng: 94.8886 }
      ]
    },
    food: {
      budgetText: "茶铺鱼汤粉 ¥15–35 · 缅式花园正餐 ¥75–150",
      dishes: [
        { name: "缅甸茶叶沙拉 (Lahpet Thoke)", price: "MMK 4,000–7,000", note: "发酵嫩茶叶拌炸花生、烤芝麻、脆豆、虾米与番茄，酸脆微苦极度上瘾" },
        { name: "缅甸国民鱼汤粉 (Mohinga)", price: "MMK 2,500–4,500", note: "香茅、香蕉茎与鲶鱼慢熬浓汤浇细米粉，加酥脆豆饼与溏心蛋" },
        { name: "蒲甘传统咖喱拼盘 (Burmese Curry Set)", price: "MMK 8,000–15,000", note: "点一份慢炖鸡/猪/虾咖喱即免费送上七八碟小菜、清汤、生蔬蘸酱与米饭" }
      ],
      spots: [
        { name: "Weather Spoon's", query: "Weather Spoon's Restaurant, Nyaung-U, Bagan, Myanmar", type: "良乌镇常年第一人气餐厅", price: "人均MMK 12,000–22,000", priceCny: 55, note: "茶叶沙拉、罗望子鸡肉与现榨牛油果奶昔口碑爆棚，卫生可靠", lat: 21.1966, lng: 94.9062 },
        { name: "Sharky's Bagan", query: "Sharky's, Nyaung-U, Bagan, Myanmar", type: "缅甸手工有机农场料理名店", price: "人均MMK 25,000–40,000", priceCny: 110, note: "自制山羊奶酪、风干火腿、柴火酸面包与本地特色手工冰淇淋全缅独一份", lat: 21.1945, lng: 94.8998 },
        { name: "Be Kind to Animals The Moon", query: "Be Kind to Animals The Moon, Old Bagan, Myanmar", type: "阿难陀寺旁竹林素食老店", price: "人均MMK 10,000–18,000", priceCny: 45, note: "树荫竹棚下的素食天堂，现烤蒜香馕配鹰嘴豆咖喱与芒果沙拉清爽解暑", lat: 21.1706, lng: 94.8685 },
        { name: "Sunset Garden Restaurant", query: "Sunset Garden Restaurant, New Bagan, Myanmar", type: "伊洛瓦底江畔落日餐馆", price: "人均MMK 18,000–30,000", priceCny: 80, note: "傍晚江风徐来，喝冰镇缅甸啤酒配烤江鱼与炒空心菜看金红晚霞", lat: 21.1322, lng: 94.8549 }
      ],
      tip: "出行前务必核查缅甸当地最新安全局势与交通开放状态；进所有佛塔必须赤脚脱袜，自备湿纸巾与收纳袋，并备崭新无折痕美元现金以防刷卡受限。"
    }
  },

  // 20. 瓦拉纳西 (Varanasi)
  varanasi: {
    stay: {
      districts: [
        { name: "阿西河坛至达萨瓦梅朵河坛一线 (Assi Ghat – Dashashwamedh)", tag: "首推 · 步出即恒河晨雾与夜祭", why: "阿西河坛偏南相对宽阔干净、书店咖啡多；达萨瓦梅朵最热闹，看晚间恒河夜祭 Ganga Aarti 最近。" },
        { name: "坎顿门特新城花园酒店区 (Cantonment)", tag: "宽敞安静避开喧嚣", why: "距恒河老城 15–20 分钟车程，国际五星与花园度假酒店集中，适合高洁癖或家庭客。" }
      ],
      avoid: "老城河坛窄巷极窄且牛羊穿行，汽车无法直达门口；初次到访务必提前联系酒店派人到主路口接应，勿轻信路边陌生「热心带路人」。",
      priceTiers: { budget: "¥110–240/晚", mid: "¥520–1,150/晚", luxury: "¥2,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Zostel Varanasi", query: "Zostel Varanasi, Varanasi, India", area: "老城核心拉克萨路", priceCny: 120, priceHint: "约¥80–180", note: "干净明快的高口碑连锁青旅，顶楼露台安全好社交且距主河坛步行可达", lat: 25.3089, lng: 83.0007 },
        { tier: "舒适/连锁", name: "Ganges View Hotel", query: "Hotel Ganges View, Assi Ghat, Varanasi, India", area: "阿西河坛正前方", priceCny: 680, priceHint: "约¥520–880", note: "充满古董画作、古典音乐沙龙与诗意的阿西河畔文艺传奇宅邸", lat: 25.2896, lng: 83.0067 },
        { tier: "口碑精品", name: "BrijRama Palace", query: "BrijRama Palace, Darbhanga Ghat, Varanasi, India", area: "达尔邦加河坛古堡", priceCny: 2800, priceHint: "约¥2,200–3,800", note: "1812年马拉地王公砂岩宫殿改建，乘私人木船靠岸登堂，晚间庭院有西塔琴演奏", lat: 25.3054, lng: 83.0102 },
        { tier: "传奇奢华", name: "Taj Ganges Varanasi", query: "Taj Ganges, Varanasi, India", area: "坎顿门特40英亩私家园林", priceCny: 2400, priceHint: "约¥1,900–3,200", note: "塔塔泰姬集团绿洲级五星酒店，游完喧嚣恒河归来瞬间切入宁静泳池花园", lat: 25.3335, lng: 82.9879 }
      ]
    },
    food: {
      budgetText: "酸奶/街头小吃 ¥15–35 · 北印素食与河景正餐 ¥70–150",
      dishes: [
        { name: "陶碗手工浓酸奶 (Banarasi Lassi)", price: "INR 80–150", note: "瓦拉纳西石臼现捣浓缩酸奶，覆厚奶皮、石榴籽与开心果，装在一次性红陶碗中" },
        { name: "老城炸酥球酸辣脆饼 (Tamatar Chaat)", price: "INR 60–120", note: "瓦拉纳西独有热番茄香料泥配腰果酥脆条，酸辣暖香令人惊艳" },
        { name: "冬季晨露奶泡甜品 (Malaiyyo)", price: "INR 60–100", note: "仅在11月–2月清晨出摊的藏红花云朵奶泡，入口即化如空气" }
      ],
      spots: [
        { name: "Blue Lassi Shop", query: "Blue Lassi Shop, Varanasi, India", type: "1925年百年陶碗酸奶传奇", price: "人均INR 120–200", priceCny: 15, note: "贴满全球旅人护照照的狭小老铺，石榴椰子苹果现捣手工拉西酸奶全印知名", lat: 25.3114, lng: 83.0124 },
        { name: "Kashi Chat Bhandar", query: "Kashi Chat Bhandar, Godowlia, Varanasi, India", type: "全城第一网红北印小吃殿堂", price: "人均INR 150–280", priceCny: 20, note: "哥多利亚主街老字号，招牌热番茄 Chaat 与脆炸菠菜叶 Palak Patta 必点", lat: 25.3091, lng: 83.0056 },
        { name: "Pizzeria Vaatika Cafe", query: "Pizzeria Vaatika Cafe, Assi Ghat, Varanasi, India", type: "阿西河坛老牌柴火披萨花园", price: "人均INR 500–850", priceCny: 60, note: "正对恒河树荫露台，薄脆柴火披萨与现烤温热苹果派配冰淇淋治愈一切水土不服", lat: 25.2899, lng: 83.0068 },
        { name: "Brown Bread Bakery", query: "Brown Bread Bakery, Dashashwamedh, Varanasi, India", type: "老城有机烘焙与屋顶音乐餐厅", price: "人均INR 450–750", priceCny: 55, note: "提供全城难得的干净有机早午餐、德国碱水包与晚间印度古典西塔琴现场演出", lat: 25.3042, lng: 83.0098 }
      ],
      tip: "瓦拉纳西老城内大多为纯素食区，注重肠胃安全尽量只喝密封矿泉水、吃现做滚烫食物或口碑名店酸奶；拍摄马尼卡尼卡火葬河坛严禁近距离直拍逝者与家属。"
    }
  },
  // 21. 安塔利亚（D400海岸） (Antalya)
  antalya: {
    stay: {
      districts: [
        { name: "卡莱伊奇奥斯曼老城 (Kaleiçi)", tag: "首推 · 哈德良门红瓦古港", why: "石板巷、罗马古港与百年橘子树庭院精品酒店密布，漫步氛围全地中海一流。" },
        { name: "康雅尔蒂海滩长廊 (Konyaaltı)", tag: "雪山背倚砾石海滩", why: "7公里蓝旗海滩配现代咖啡步道，紧邻安塔利亚考古博物馆与电车站，性价比极佳。" },
        { name: "拉拉海滩悬崖区 (Lara / Düden)", tag: "一价全包躺平度假", why: "紧邻机场与杜登瀑布入海口，大型全包式五星海景度假村聚集。" }
      ],
      avoid: "老城卡莱伊奇为车辆限行区且石板坡道窄，自驾需提前询问酒店代客泊车点，避免盲目开车冲进单行窄巷。",
      priceTiers: { budget: "¥260–480/晚", mid: "¥680–1,350/晚", luxury: "¥2,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Flamingo Residence", query: "Flamingo Residence, Konyaalti, Antalya, Turkey", area: "康雅尔蒂海滩西侧", priceCny: 310, priceHint: "约¥240–420", note: "自带小厨房与泳池的高分平价公寓酒店，步行即达蓝旗海滩", lat: 36.8548, lng: 30.6194 },
        { tier: "舒适/连锁", name: "Akra Antalya", query: "Akra Hotel, Antalya, Turkey", area: "拉拉悬崖海滨", priceCny: 1380, priceHint: "约¥1,100–1,800", note: "坐拥托罗斯山脉与地中海无敌海崖平台的五星标杆，海崖无边泳池极震撼", lat: 36.8669, lng: 30.7289 },
        { tier: "口碑精品", name: "Alp Paşa Boutique Hotel", query: "Alp Pasa Boutique Hotel, Kaleici, Antalya, Turkey", area: "卡莱伊奇哈德良门内", priceCny: 880, priceHint: "约¥700–1,150", note: "18世纪奥斯曼总督大宅修复，自带露天古罗马遗迹博物馆与庭院泳池", lat: 36.8851, lng: 30.7069 },
        { tier: "传奇奢华", name: "Tuvana Hotel", query: "Tuvana Hotel, Kaleici, Antalya, Turkey", area: "卡莱伊奇老城中心", priceCny: 1650, priceHint: "约¥1,350–2,200", note: "百年奥斯曼木结构庄园，被橘子树、喷泉泳池与知名 Seraser 餐厅环抱", lat: 36.8842, lng: 30.7063 }
      ]
    },
    food: {
      budgetText: "芝麻酱豆沙拉/烤肉 ¥40–75 · 地中海海鲜正餐 ¥150–280",
      dishes: [
        { name: "安塔利亚芝麻酱白豆沙拉 (Antalya Piyazı)", price: "TRY 130–200", note: "地理标志名菜：煮白芸豆浇浓郁芝麻酱、蒜泥醋汁、熟蛋与烤肉丸绝配" },
        { name: "炭烤地中海海鲈鱼与冷前菜 (Levrek & Meze)", price: "TRY 450–700", note: "海港新鲜渔获炭烤挤柠檬，配章鱼沙拉与烤茄泥" },
        { name: "卡布克焦糖南瓜甜点 (Kabak Tatlısı)", price: "TRY 150–220", note: "慢煮蜜渍南瓜浇浓厚芝麻酱与碎核桃，安塔利亚餐后灵魂" }
      ],
      spots: [
        { name: "7 Mehmet", query: "7 Mehmet Restaurant, Antalya, Turkey", type: "1937年三代传承全土顶级名店", price: "人均TRY 900–1500", priceCny: 260, note: "俯瞰康雅尔蒂海岸的山顶花园殿堂，烤羊肩肉配米饭与数十种时令 Meze 封神", lat: 36.8834, lng: 30.6789 },
        { name: "Piyazcı Sami", query: "Piyazci Sami, Antalya, Turkey", type: "本地百年芝麻酱白豆与烤肉丸老铺", price: "人均TRY 280–420", priceCny: 85, note: "老城北侧极其简朴的传奇小店，一盘正宗芝麻酱白豆沙拉配烤肉丸香到上头", lat: 36.8902, lng: 30.7052 },
        { name: "Seraser Fine Dining Restaurant", query: "Seraser Fine Dining Restaurant, Kaleici, Antalya, Turkey", type: "奥斯曼庭院烛光精致餐厅", price: "人均TRY 1100–1700", priceCny: 310, note: "藏在300年老宅绿意庭院中，以现代法土融合技法演绎地中海烤羊肉与海鲜", lat: 36.8841, lng: 30.7062 },
        { name: "Can Can Pide Yemek Salonu", query: "Can Can Pide, Antalya, Turkey", type: "本地人气船形披萨老店", price: "人均TRY 250–380", priceCny: 75, note: "柴火石炉现烤薄脆肉碎芝士土耳其 Pide 与扁豆汤，物美价廉绝不踩雷", lat: 36.8891, lng: 30.7024 }
      ],
      tip: "从安塔利亚沿 D400 公路向西自驾至卡什 (Kaş) 和费特希耶被誉为世界最美海滨公路之一，建议提前在安塔利亚机场取车。"
    }
  },

  // 22. 伊斯法罕 (Isfahan)
  isfahan: {
    stay: {
      districts: [
        { name: "伊玛目广场与查哈尔巴格林荫道 (Naqsh-e Jahan / Chahar Bagh)", tag: "首推 · 世界半壁江山步行圈", why: "步行即可反复逛伊玛目广场清晨与夜灯、大巴扎与阿巴斯古桥群。" },
        { name: "焦勒法亚美尼亚老区 (New Julfa)", tag: "文艺教堂咖啡街区", why: "扎因代河南岸，紧邻旺克大教堂，聚集了全城最时髦的精品咖啡馆与餐馆。" }
      ],
      avoid: "伊朗酒店不接入主流境外订房网，提前通过伊朗本地代理或邮件/WhatsApp 与酒店确认保留与欧元现金价格。",
      priceTiers: { budget: "¥130–250/晚", mid: "¥420–850/晚", luxury: "¥1,400+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Rag Rug Hostel", query: "Rag Rug Hostel, Isfahan, Iran", area: "焦勒法亚美尼亚区旁", priceCny: 150, priceHint: "约¥110–200", note: "年轻设计师打造的温馨庭院青旅，手工织毯装饰极具品味", lat: 32.6348, lng: 51.6562 },
        { tier: "舒适/连锁", name: "Kowsar Hotel Isfahan", query: "Parsian Kowsar Hotel, Isfahan, Iran", area: "三十三孔桥南岸", priceCny: 680, priceHint: "约¥540–880", note: "紧邻三十三孔桥河岸绿荫，设施成熟稳重且有泳池", lat: 32.6419, lng: 51.6675 },
        { tier: "口碑精品", name: "Ghasr Monshi Hotel", query: "Ghasr Monshi Hotel, Isfahan, Iran", area: "伊玛目广场东侧老巷", priceCny: 980, priceHint: "约¥780–1,250", note: "卡扎尔时期贵族书吏官邸修复，蓝瓷镜厅、下沉庭院与波斯浴场极美", lat: 32.6567, lng: 51.6819 },
        { tier: "传奇奢华", name: "Abbasi Hotel", query: "Abbasi Hotel, Isfahan, Iran", area: "查哈尔巴格大道核心", priceCny: 1650, priceHint: "约¥1,300–2,300", note: "1716年萨法维王朝皇家商队旅馆改建，号称世界最古老且最美的中庭花园传奇酒店", lat: 32.6552, lng: 51.6708 }
      ]
    },
    food: {
      budgetText: "烤肉卷/波斯茶点 ¥20–40 · 宫廷烤肉正餐 ¥75–150",
      dishes: [
        { name: "伊斯法罕香料羊肉饼 (Beryani)", price: "约¥30–45", note: "城中独有！慢煮羊脖肉与羊肺切碎加肉桂藏红花铁盘烙煎，铺在烤馕上配嫩薄荷叶" },
        { name: "甜味羊脖藏红花布丁 (Khoresh-e Mast)", price: "约¥20–35", note: "酸奶、拉丝羊脖肉、藏红花与糖浆打发至绵密凉吃，撒开心果与小檗果，惊艳甜咸前菜" },
        { name: "伊斯法罕牛轧糖与红萝卜冰淇淋 (Gaz & Bastani)", price: "约¥15–30", note: "含天然波斯甘露与满满开心果仁的软牛轧糖 Gaz，必买伴手礼" }
      ],
      spots: [
        { name: "Shahrzad Restaurant", query: "Shahrzad Restaurant, Isfahan, Iran", type: "1967年萨法维彩绘壁画殿堂名店", price: "人均¥85–140", priceCny: 110, note: "满墙彩色玻璃与波斯细密画，招牌羊颈肉饭、烤肉串与 Khoresh-e Mast 全城第一口碑", lat: 32.6545, lng: 51.6691 },
        { name: "Azadegan Tea House", query: "Azadegan Tea House, Naqsh-e Jahan Square, Isfahan, Iran", type: "伊玛目广场古董奇趣茶馆", price: "人均¥25–45", priceCny: 35, note: "屋顶挂满数千件百年油灯、铜壶与老照片，喝一壶藏红花红茶配水烟与薄荷糖", lat: 32.6598, lng: 51.6776 },
        { name: "Beryani Azam", query: "Beryani Azam, Isfahan, Iran", type: "百年专注单一传统羊肉饼老铺", price: "人均¥35–55", priceCny: 42, note: "伊斯法罕本地人排队的正宗 Beryani 鼻祖，午间卖完即收摊", lat: 32.6531, lng: 51.6673 },
        { name: "Abbasi Hotel Courtyard Tea House", query: "Abbasi Hotel Tea House, Isfahan, Iran", type: "萨法维百年商队花园茶座", price: "人均¥40–70", priceCny: 55, note: "即使不住阿巴斯酒店也必来其波斯花园喝茶吃胡萝卜泥冰淇淋配法鲁达粉条", lat: 32.6552, lng: 51.6708 }
      ],
      tip: "傍晚一定要去哈柱桥 (Khaju Bridge) 桥洞下听当地老人自发吟唱波斯古典诗歌；买 Gaz 牛轧糖认准 Kermani 百年老字号。"
    }
  },

  // 23. 新奥尔良 (New Orleans)
  neworleans: {
    stay: {
      districts: [
        { name: "法国区安静东段与皇家街 (French Quarter / Royal St)", tag: "首推 · 百年铁艺阳台爵士核心", why: "紧邻杰克逊广场、复古古董街与法兰西人街现场音乐酒吧，步行体验拉满。" },
        { name: "仓库艺术区 (Warehouse / Arts District)", tag: "安静摩登美食聚集", why: "距法国区步行 10 分钟，旧红砖仓库改造的精品酒店与顶尖新派南方餐厅扎堆。" },
        { name: "花园区 (Garden District)", tag: "百年橡树与复古绿皮电车", why: "远离波旁街喧嚣，沿圣查尔斯大道坐叮当绿电车直进老城。" }
      ],
      avoid: "切勿预订正对着波旁街 (Bourbon St) 霓虹酒吧的临街低楼层房间，狂欢彻夜难眠；夜间切勿独行至法国区以北或偏僻支巷。",
      priceTiers: { budget: "¥580–1,050/晚", mid: "¥1,550–2,650/晚", luxury: "¥4,500+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "HI New Orleans Hostel", query: "HI New Orleans Hostel, New Orleans, USA", area: "运河街近法国区入口", priceCny: 420, priceHint: "约¥300–580", note: "极具设计感的百年老楼改造高分青旅，安全现代且步行 3 分钟入法国区", lat: 29.9547, lng: -90.0725 },
        { tier: "舒适/连锁", name: "Ace Hotel New Orleans", query: "Ace Hotel New Orleans, New Orleans, USA", area: "仓库艺术区核心", priceCny: 1650, priceHint: "约¥1,350–2,100", note: "1928年装饰艺术老楼，带顶楼泳池、黑胶唱片机房与顶级现场爵士厅", lat: 29.9482, lng: -90.0715 },
        { tier: "口碑精品", name: "Hotel Monteleone", query: "Hotel Monteleone, French Quarter, New Orleans, USA", area: "法国区皇家街核心", priceCny: 2450, priceHint: "约¥1,950–3,200", note: "1886年家族传承文学传奇酒店，大堂拥有百年旋转木马鸡尾酒吧 Carousel Bar", lat: 29.9541, lng: -90.0686 },
        { tier: "传奇奢华", name: "The Roosevelt New Orleans", query: "The Roosevelt New Orleans, New Orleans, USA", area: "法国区边缘运河街旁", priceCny: 3600, priceHint: "约¥2,800–4,900", note: "华尔道夫旗下鎏金水晶长廊地标，内藏诞生了传奇拉莫斯金菲士鸡尾酒的 Sazerac Bar", lat: 29.9545, lng: -90.0731 }
      ]
    },
    food: {
      budgetText: "法式油条/三明治 ¥80–140 · 克里奥尔正餐 ¥260–480",
      dishes: [
        { name: "秋葵海鲜浓汤与什锦饭 (Gumbo & Jambalaya)", price: "$14–24", note: "深棕色炒面糊 Roux 熬制的海鲜香肠浓汤配白饭，路易斯安那克里奥尔料理魂魄" },
        { name: "现炸脆虾/烤牛肉潜艇包 (Po' Boy)", price: "$13–18", note: "酥脆轻盈的本地法棍塞满炸海湾大虾、生菜番茄与辣味蛋黄酱" },
        { name: "法式糖粉方油条配菊苣咖啡 (Beignets & Café au Lait)", price: "$8–12", note: "滚烫蓬松现炸面枕盖满雪白糖粉，配热奶菊苣咖啡是每日必修课" }
      ],
      spots: [
        { name: "Café du Monde", query: "Cafe du Monde, Decatur Street, New Orleans, USA", type: "1862年24小时法式甜甜圈地标", price: "人均$8–14", priceCny: 75, note: "杰克逊广场对面百年露天凉棚，只卖现炸糖粉 Beignets 与菊苣牛奶咖啡，只收现金", lat: 29.9574, lng: -90.0618 },
        { name: "Commander's Palace", query: "Commander's Palace, Garden District, New Orleans, USA", type: "1893年花园区蓝白宫殿传奇名店", price: "人均$65–110", priceCny: 620, note: "孕育无数美国名厨的克里奥尔圣殿，海龟汤与平日午餐 25 美分马提尼举世闻名（须正装预约）", lat: 29.9288, lng: -90.0842 },
        { name: "Parkway Bakery and Tavern", query: "Parkway Bakery and Tavern, New Orleans, USA", type: "1911年全城第一 Po' Boy 潜艇包", price: "人均$16–24", priceCny: 145, note: "慢炖手撕烤牛肉蘸肉汁 Surf & Turf 炸虾牛肉双拼潜艇包堪称全城封神", lat: 29.9737, lng: -90.0955 },
        { name: "Acme Oyster House", query: "Acme Oyster House, Iberville Street, New Orleans, USA", type: "1910年炭烤芝士蒜蓉生蚝老馆", price: "人均$32–48", priceCny: 285, note: "法国区排队传奇，铁架明火烤得滋滋冒油的黄油蒜蓉帕玛森生蚝一口入魂", lat: 29.9539, lng: -90.0699 },
        { name: "Coop's Place", query: "Coop's Place, Decatur Street, New Orleans, USA", type: "卡津风味深夜硬核小酒馆", price: "人均$22–34", priceCny: 200, note: "兔肉香肠什锦饭 Jambalaya 与辣味炸鸡地道粗犷，仅限21岁以上入内", lat: 29.9613, lng: -90.0596 }
      ],
      tip: "听正宗新奥尔良爵士乐别只挤喧闹的波旁街，直接去法国区东北侧的 Frenchmen Street 爵士一条街或提前抢购 Preservation Hall 百年木屋演出票。"
    }
  },

  // 24. 檀香山（夏威夷） (Honolulu)
  honolulu: {
    stay: {
      districts: [
        { name: "威基基海滩中段与西段 (Waikiki Beach)", tag: "首推 · 冲浪美食零开车度假", why: "世界级平缓沙滩、ABC 便利店、日料名店与环岛公交集散地全在脚下。" },
        { name: "卡哈拉静谧海湾 (Kahala)", tag: "避世私密海滩顶奢区", why: "绕过钻石头山背面的富人海湾，彻底隔绝威基基人潮，静谧海滩极美。" }
      ],
      avoid: "预订威基基酒店务必核查隐藏的「度假村费 (Resort Fee $35–55/晚)」以及高昂的代客泊车费（常达 $45–60/天），预算需提前算入。",
      priceTiers: { budget: "¥850–1,350/晚", mid: "¥2,000–3,400/晚", luxury: "¥6,000+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "The Beach Waikiki Boutique Hostel", query: "The Beach Waikiki Boutique Hostel, Honolulu, USA", area: "威基基东侧近钻石头山", priceCny: 540, priceHint: "约¥400–750", note: "步行 3 分钟到海滩，免费借冲浪板与屋顶夕阳派对的超高性价比青旅", lat: 21.2725, lng: -157.8219 },
        { tier: "舒适/连锁", name: "The Surfjack Hotel & Swim Club", query: "The Surfjack Hotel and Swim Club, Honolulu, USA", area: "威基基中心静街", priceCny: 1750, priceHint: "约¥1,450–2,200", note: "复古60年代夏威夷冲浪美学潮牌馆，不收隐藏度假村费且网红文字泳池极出片", lat: 21.2810, lng: -157.8287 },
        { tier: "口碑精品", name: "The Royal Hawaiian", query: "The Royal Hawaiian, Waikiki, Honolulu, USA", area: "威基基沙滩黄金C位", priceCny: 3800, priceHint: "约¥3,100–5,200", note: "1927年落成的「太平洋粉红宫殿」，热带椰林花园与复古历史氛围全岛独步", lat: 21.2777, lng: -157.8291 },
        { tier: "传奇奢华", name: "Halekulani", query: "Halekulani Hotel, Waikiki, Honolulu, USA", area: "威基基正望钻石头山一线", priceCny: 6800, priceHint: "约¥5,500–9,000", note: "夏威夷无争议的「天国之宅」顶奢天花板，兰花马赛克泳池与 House Without a Key 日落草裙舞闻名全球", lat: 21.2783, lng: -157.8318 }
      ]
    },
    food: {
      budgetText: "盖饭/生鱼碗 ¥100–160 · 夏威夷融合海鲜正餐 ¥280–520",
      dishes: [
        { name: "夏威夷鲜金枪鱼波奇碗 (Ahi Poke Bowl)", price: "$14–20", note: "当天出海的野生大目金枪鱼拌酱油、芝麻油、海藻与洋葱铺在热米饭上" },
        { name: "夏威夷蒜蓉黄油烤虾与米饭肉饼 (Garlic Shrimp & Loco Moco)", price: "$16–22", note: "北海岸招牌爆蒜黄油虾，以及汉堡牛肉饼盖溏心蛋淋肉汁的国民快餐 Loco Moco" },
        { name: "现炸葡式空心糖球 (Malasada)", price: "$2–3/个", note: "葡裔移民传入的蓬松炸面团，裹肉桂糖或注入百香果/芋头卡仕达馅" }
      ],
      spots: [
        { name: "Ono Seafood", query: "Ono Seafood, Kapahulu Ave, Honolulu, USA", type: "全岛公认殿堂级波奇碗小铺", price: "人均$15–22", priceCny: 130, note: "绝非连锁改良版，只用新鲜未冷冻本地金枪鱼现拌，酱油与辣味蛋黄酱双拼封神", lat: 21.2819, lng: -157.8139 },
        { name: "Leonard's Bakery", query: "Leonard's Bakery, Kapahulu Ave, Honolulu, USA", type: "1952年传奇粉红霓虹糖球老店", price: "人均$8–14", priceCny: 75, note: "夏威夷最著名的现炸 Malasada 面包店，刚出锅烫手的椰奶 Haupia 夹心球必买", lat: 21.2849, lng: -157.8135 },
        { name: "Marugame Udon Waikiki", query: "Marugame Udon, Kuhio Ave, Honolulu, USA", type: "威基基高性价比现制乌冬排队王", price: "人均$12–18", priceCny: 110, note: "在昂贵的威基基吃一碗明太子釜玉乌冬配现炸天妇罗最实惠的治愈之选", lat: 21.2797, lng: -157.8260 },
        { name: "Helena's Hawaiian Food", query: "Helena's Hawaiian Food, Honolulu, USA", type: "1946年詹姆斯·比尔德奖原住民老馆", price: "人均$22–32", priceCny: 195, note: "吃最纯正夏威夷传统手撕烟熏猪肉 Kalua Pig、芋泥 Poi 与焦香炸牛小排 Pipikaula", lat: 21.3313, lng: -157.8655 },
        { name: "Giovanni's Shrimp Truck", query: "Giovanni's Shrimp Truck, Kahuku, Oahu, USA", type: "北海岸鼻祖蒜蓉虾餐车", price: "人均$18–24", priceCny: 150, note: "环欧胡岛北岸必停涂鸦餐车，满盘浓香黄油蒜泥裹大虾配两球白米饭", lat: 21.6796, lng: -157.9499 }
      ],
      tip: "欧胡岛只逛威基基太可惜，务必抽 1 天租车环岛打卡恐龙湾浮潜（需提前两天官网抢票）、古兰尼牧场与北海岸巨浪餐车。"
    }
  },

  // 25. 利马 (Lima)
  lima: {
    stay: {
      districts: [
        { name: "米拉弗洛雷斯悬崖海滨区 (Miraflores)", tag: "首推 · 安全优雅公园与美食中心", why: "太平洋高崖草坪滑翔伞、肯尼迪公园与大多数顶级餐厅安全集中，首次来利马首选。" },
        { name: "巴兰科波西米亚艺术区 (Barranco)", tag: "百年涂鸦壁画与设计酒店", why: "紧邻米拉弗洛雷斯南侧，叹息桥、独立画廊、鸡尾酒吧与顶配精品酒店云集。" }
      ],
      avoid: "利马老城历史中心 (Centro Histórico) 白天逛武器广场即可，傍晚后治安转差，强烈建议住米拉弗洛雷斯或巴兰科并全程用 Uber 往返。",
      priceTiers: { budget: "¥220–420/晚", mid: "¥780–1,550/晚", luxury: "¥3,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Pariwana Hostel Lima", query: "Pariwana Hostel, Miraflores, Lima, Peru", area: "米拉弗洛雷斯核心", priceCny: 190, priceHint: "约¥140–280", note: "干净明快、活动丰富的南美连锁口碑青旅，步行可达海崖公园", lat: -12.1219, lng: -77.0289 },
        { tier: "舒适/连锁", name: "INNSiDE by Meliá Lima Miraflores", query: "INNSiDE by Melia Lima Miraflores, Lima, Peru", area: "米拉弗洛雷斯中心", priceCny: 880, priceHint: "约¥720–1,100", note: "现代明快高分四星连锁，带屋顶恒温泳池与极佳早餐", lat: -12.1251, lng: -77.0309 },
        { tier: "口碑精品", name: "Hotel B", query: "Hotel B, Barranco, Lima, Peru", area: "巴兰科艺术区核心", priceCny: 2650, priceHint: "约¥2,100–3,400", note: "罗莱夏朵成员，1914年美好年代海滨贵族洋房改建的艺术馆级精品酒店", lat: -12.1489, lng: -77.0221 },
        { tier: "传奇奢华", name: "Miraflores Park, A Belmond Hotel", query: "Miraflores Park A Belmond Hotel, Lima, Peru", area: "米拉弗洛雷斯太平洋悬崖一线", priceCny: 4200, priceHint: "约¥3,400–5,600", note: "独享太平洋全景高崖落日、顶楼无边泳池与秘鲁顶级早餐的传奇奢华地标", lat: -12.1319, lng: -77.0305 }
      ]
    },
    food: {
      budgetText: "街头生腌/烤串 ¥40–80 · 世界美食之都正餐 ¥220–480",
      dishes: [
        { name: "秘鲁酸橘汁腌鱼 (Ceviche Clásico)", price: "PEN 45–75", note: "南美美食皇冠明珠：海鲈鱼以现榨酸橙汁、秘鲁黄辣椒与紫洋葱瞬间熟成，配巨粒甜玉米与红薯" },
        { name: "秘鲁中式爆炒牛柳 (Lomo Saltado)", price: "PEN 48–72", note: "19世纪广东移民融合安第斯食材的奇迹：酱油大火爆炒嫩牛柳配番茄洋葱、脆薯条与白米饭" },
        { name: "酸橙汁虎奶与皮斯科酸酒 (Leche de Tigre & Pisco Sour)", price: "PEN 25–45", note: "浓缩酸辣开胃的腌鱼灵魂原汁，搭配蛋白绵密泡沫的秘鲁国酒皮斯科酸" }
      ],
      spots: [
        { name: "Central", query: "Central Restaurante, Barranco, Lima, Peru", type: "曾登顶世界第一的生态海拔品鉴殿堂", price: "人均PEN 1100+", priceCny: 2150, note: "Virgilio Martínez 以秘鲁海平面下至海拔4000米生态带为线索谱写史诗菜单，须提前数月抢位", lat: -12.1526, lng: -77.0223 },
        { name: "Maido", query: "Maido Restaurant, Miraflores, Lima, Peru", type: "拉美第一日秘融合料理 Nikkei", price: "人均PEN 850+", priceCny: 1650, note: "津村光晴将京都怀石精髓与秘鲁海洋食材结合，50小时慢炖牛小排令人终生难忘", lat: -12.1255, lng: -77.0306 },
        { name: "La Mar Cebichería", query: "La Mar Cebicheria, Miraflores, Lima, Peru", type: "秘鲁厨神 Gastón 午市海鲜传奇", price: "人均PEN 130–200", priceCny: 310, note: "仅做午餐且不接受预约！早 11:45 去排队吃全城最鲜活多样的 Ceviche 与海胆饭", lat: -12.1132, lng: -77.0454 },
        { name: "Isolina Taberna Peruana", query: "Isolina Taberna Peruana, Barranco, Lima, Peru", type: "巴兰科老宅怀旧大份秘鲁家常菜", price: "人均PEN 110–170", priceCny: 265, note: "回归祖母厨房传统，慢炖牛舌、秘鲁炒牛柳与海鲜炖饭分量巨足适合分享", lat: -12.1480, lng: -77.0218 },
        { name: "El Pan de la Chola", query: "El Pan de la Chola, Miraflores, Lima, Peru", type: "全城最火酸面烘焙咖啡馆", price: "人均PEN 40–65", priceCny: 98, note: "清晨来吃手工现烤酸面包配牛油果水波蛋与秘鲁单品手冲咖啡", lat: -12.1128, lng: -77.0445 }
      ],
      tip: "秘鲁传统 Ceviche 餐厅大多只在午间（12:00–16:30）营业以保证鱼生极度新鲜，千万别晚上才去找正宗酸橘汁腌鱼！"
    }
  },

  // 26. 拉巴斯（乌尤尼天空之镜） (La Paz)
  lapaz: {
    stay: {
      districts: [
        { name: "索波卡奇使馆文艺区 (Sopocachi)", tag: "首推 · 绿树咖啡安全且略低海拔", why: "比老城低约 200 米呼吸略轻松，独立餐厅、精酿酒吧与安全步街集中，坐缆车极方便。" },
        { name: "圣弗朗西斯科与女巫市场老城 (Centro / Rosario)", tag: "文化核心与参团接送便利", why: "紧邻女巫市场、缆车站与去乌尤尼大巴/包车集合点，适合紧凑打卡。" },
        { name: "南区卡拉科托 (Zona Sur / Calacoto)", tag: "海拔最低3200米缓高反", why: "海拔比机场足足低 800 米，富人区高端酒店集中，高反敏感者首选落脚点。" }
      ],
      avoid: "拉巴斯市中心海拔高达 3650 米（机场高达 4061 米！），落地第一天切忌剧烈爬坡奔跑、饮酒或泡热水澡；严选带电梯与供氧支持的酒店。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥520–1,050/晚", luxury: "¥1,800+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Selina La Paz", query: "Selina La Paz, Sopocachi, La Paz, Bolivia", area: "索波卡奇中心", priceCny: 210, priceHint: "约¥150–320", note: "设计摩登、安全洁净且有温暖公区与共享办公的高分旅舍", lat: -16.5101, lng: -68.1268 },
        { tier: "舒适/连锁", name: "Stannum Boutique Hotel & Spa", query: "Stannum Boutique Hotel and Spa, La Paz, Bolivia", area: "索波卡奇普拉多大道", priceCny: 720, priceHint: "约¥580–920", note: "工业艺术风格精品四星，高层大落地窗直面拉巴斯盆地夜景与伊利马尼雪峰", lat: -16.5063, lng: -68.1292 },
        { tier: "口碑精品", name: "Atix Hotel", query: "Atix Hotel, Calacoto, La Paz, Bolivia", area: "南区卡拉科托", priceCny: 1280, priceHint: "约¥1,000–1,650", note: "玻利维亚首家 Design Hotels 成员，海拔较低极助缓解高反，屋顶酒吧与原生艺术收藏惊艳", lat: -16.5404, lng: -68.0811 },
        { tier: "传奇奢华", name: "Casa Grande Hotel", query: "Casa Grande Hotel, Zona Sur, La Paz, Bolivia", area: "南区卡拉科托", priceCny: 1680, priceHint: "约¥1,350–2,200", note: "拉巴斯顶级五星标杆，玻璃中庭、恒温室内泳池与24小时医疗级供氧保障", lat: -16.5416, lng: -68.0793 }
      ]
    },
    food: {
      budgetText: "国民肉馅饼/市场餐 ¥25–55 · 安第斯先锋正餐 ¥150–320",
      dishes: [
        { name: "玻利维亚爆汁烤肉馅饼 (Salteña)", price: "BOB 8–14", note: "上午必吃！金黄微甜酥皮内藏滚烫微辣炖牛肉或鸡肉高汤冻、土豆与橄榄，咬开小心烫嘴" },
        { name: "高原羊驼肉排与藜麦饭 (Llama Steak & Quinoa)", price: "BOB 75–130", note: "低脂嫩滑的安第斯高原羊驼肉炭烤配彩色有机三色藜麦与本地奶酪" },
        { name: "古柯叶茶与热玉米肉桂饮 (Mate de Coca & Api con Pastel)", price: "BOB 10–22", note: "缓解高反必备的古柯叶热茶，以及深紫色热紫玉米浆配巨型空心炸奶酪饼" }
      ],
      spots: [
        { name: "Gustu", query: "Gustu Restaurant, Calacoto, La Paz, Bolivia", type: "Noma 创始人孵化的拉美五十佳先锋名店", price: "人均BOB 450–750", priceCny: 580, note: "100%只用玻利维亚本土食材（亚马逊鳄鱼、安第斯野果与羊驼），性价比惊人的世界级味觉奇旅", lat: -16.5349, lng: -68.0882 },
        { name: "Popular Cocina Boliviana", query: "Popular Cocina Boliviana, La Paz, Bolivia", type: "老城极难抢座的平价新派午市小馆", price: "人均BOB 90–140", priceCny: 115, note: "仅做午餐且现场排队领号，三道式精致现代玻利维亚套餐物超所值", lat: -16.4959, lng: -68.1381 },
        { name: "Salteñería Paceña", query: "Salteneria Pacena, La Paz, Bolivia", type: "本地口碑爆汁肉馅饼名铺", price: "人均BOB 25–45", priceCny: 35, note: "拉巴斯早晨烟火气精华，牛肉辣味与鸡肉微甜两种 Salteña 趁热咬开满口浓汤", lat: -16.5105, lng: -68.1264 },
        { name: "Mercado Lanza", query: "Mercado Lanza, La Paz, Bolivia", type: "圣弗朗西斯科广场旁立体烟火市场", price: "人均BOB 20–40", priceCny: 30, note: "体验现榨巨杯安第斯果汁摊、鳄梨蛋三明治与本地紫玉米热饮的魔幻立体市集", lat: -16.4957, lng: -68.1363 }
      ],
      tip: "在拉巴斯一定要坐全世界最壮观的空中城市缆车网 Mi Teleférico（仅 BOB 3/程），推荐红线+黄线+绿线高空俯瞰魔幻峡谷红砖城；前往乌尤尼盐湖可从拉巴斯夜班卧铺大巴或 1 小时早班机直达。"
    }
  },

  // 27. 长沙 (Changsha)
  changsha: {
    stay: {
      districts: [
        { name: "五一广场与国金中心核心 (芙蓉/天心交界)", tag: "首推 · 不夜城吃喝零步行", why: "地铁 1/2 号线十字换乘中心，步行直达黄兴路、坡子街、太平老街与湘江杜甫江阁。" },
        { name: "岳麓山与橘子洲湘江西岸 (岳麓区)", tag: "山水书香安静舒适", why: "避开河东凌晨喧嚣，清晨爬岳麓山逛岳麓书院与湖大美食街极其顺手。" },
        { name: "梅溪湖与滨江金融中心 (湘江北段)", tag: "高端江景新奢酒店", why: "扎哈建筑梅溪湖大剧院与湘江无敌天际线，设施全新宽敞。" }
      ],
      avoid: "五一广场解放西酒吧街正楼上的网红公寓电梯排队极慢且夜间低音炮震耳欲聋，选周边隔一条街的正规品牌酒店体验好得多。",
      priceTiers: { budget: "¥160–320/晚", mid: "¥450–880/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "长沙岳麓山下国际青年旅舍", query: "Changsha Yuelu Mountain International Youth Hostel, Changsha, China", area: "岳麓山南麓湖大旁", priceCny: 130, priceHint: "约¥85–190", note: "绿树掩映的学院派口碑青旅，步行即达岳麓书院与天马牛肉饼夜市", lat: 28.1812, lng: 112.9442 },
        { tier: "舒适/连锁", name: "长沙国金中心亚朵S酒店", query: "Atour S Hotel Changsha IFS, Changsha, China", area: "五一广场IFS步行5分钟", priceCny: 540, priceHint: "约¥420–680", note: "隔音优秀、床品极稳且下楼即是茶颜悦色与湘菜核心圈", lat: 28.1945, lng: 112.9788 },
        { tier: "口碑精品", name: "长沙君悦酒店", query: "Grand Hyatt Changsha, Changsha, China", area: "湘江中路坡子街口", priceCny: 1450, priceHint: "约¥1,150–1,900", note: "高空落地窗正望橘子洲头与岳麓山全景，湘江边位置天花板", lat: 28.1886, lng: 112.9718 },
        { tier: "传奇奢华", name: "长沙尼依格罗酒店", query: "Niccolo Changsha, Changsha, China", area: "长沙IFS国金中心云端93楼", priceCny: 1950, priceHint: "约¥1,600–2,600", note: "矗立于452米天际云端，俯瞰湘江与星城霓虹的顶流摩登奢华地标", lat: 28.1924, lng: 112.9773 }
      ]
    },
    food: {
      budgetText: "米粉/茶颜/臭豆腐 ¥30–60 · 正宗湘菜/小龙虾 ¥95–180",
      dishes: [
        { name: "长沙手工扁粉配辣椒炒肉码子", price: "¥15–25", note: "大骨原汤煮爽滑扁米粉，浇现炒辣椒肉丝或煨码猪脚，加免费酸豆角与剁辣椒" },
        { name: "口味虾与黑色经典臭豆腐", price: "¥12–168", note: "紫苏蒜蓉香辣爆汁的夏夜灵魂小龙虾，以及灌满蒜蓉辣萝卜丁的酥脆黑臭豆腐" },
        { name: "辣椒炒肉与小炒黄牛肉", price: "¥58–78", note: "樟树港或螺丝青椒大火猛煸土猪肉，锅气冲天一口两碗米饭" }
      ],
      spots: [
        { name: "费大厨辣椒炒肉", query: "Fei Dachu Restaurant, IFS, Changsha, China", type: "长沙头牌现炒湘菜标杆", price: "人均¥75–105", priceCny: 90, note: "带炭火小炉保温上桌的招牌辣椒炒肉、香芋蒸排骨与皮蛋青椒擂茄子稳居口碑榜首", lat: 28.1925, lng: 112.9771 },
        { name: "笨萝卜浏阳菜馆", query: "Benluobo Liuyang Cuisine, Changsha, China", type: "现象级高性价比浏阳蒸炒菜", price: "人均¥55–80", priceCny: 68, note: "酸菜炒粉皮、醋蒸鸡与碎红椒炒肉锅气炸裂且人均极亲民，建议错峰线上取号", lat: 28.1965, lng: 112.9818 },
        { name: "天宝兄弟", query: "Tianbao Xiongdi, Changsha, China", type: "长沙口味虾天花板级排档", price: "人均¥150–220", priceCny: 185, note: "虾肉饱满弹牙、紫苏汤底鲜辣回甜，罗氏虾与臭豆腐亦是全城顶级水准", lat: 28.1802, lng: 112.9721 },
        { name: "肆姐面粉馆", query: "Sijie Noodle Shop, Pozi Street, Changsha, China", type: "坡子街老字号明星手工粉店", price: "人均¥22–38", priceCny: 30, note: "张艺兴同款老派长沙粉店，现炒辣牛肉码子配猪油拌粉或汤粉全天营业", lat: 28.1904, lng: 112.9746 },
        { name: "东瓜山夜市", query: "Dongguashan Night Market, Changsha, China", type: "本地夜猫子灵魂宵夜一条街", price: "人均¥45–80", priceCny: 60, note: "盟重烧烤、东瓜山肉肠、紫苏桃子姜与丹丹热卤齐聚，体验最生猛的长沙凌晨烟火", lat: 28.1743, lng: 112.9748 }
      ],
      tip: "湖南省博物院（马王堆汉墓辛追夫人与素纱单衣）和橘子洲小火车/岳麓山务必提前 7 天在官方小程序实名预约；喝茶颜悦色可点「幽兰拿铁」「声声乌龙」少冰少糖。"
    }
  },

  // 28. 桂林 (Guilin)
  guilin: {
    stay: {
      districts: [
        { name: "两江四湖与象鼻山核心区 (秀峰/象山区)", tag: "首推 · 桂林城景夜游中心", why: "步行即可串游日月双塔、象鼻山、东西巷与正阳步行街，且距漓江游船发船接驳点近。" },
        { name: "阳朔十里画廊与遇龙河畔 (阳朔县)", tag: "山水田园终极沉浸", why: "游桂林精髓必住 2 晚阳朔！避开西街喧嚣，住在遇龙河稻田与喀斯特峰林之间骑行如画。" }
      ],
      avoid: "阳朔西街正核心酒吧区低楼层极吵，且街头拉客低价「野竹筏」套路多；住遇龙河或十里画廊骑小电驴进西街吃饭仅 10 分钟最舒服。",
      priceTiers: { budget: "¥150–300/晚", mid: "¥480–1,050/晚", luxury: "¥2,200+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "桂林花满楼国际青年旅舍", query: "Guilin Cyan Box Hostel, Guilin, China", area: "两江四湖榕湖畔", priceCny: 150, priceHint: "约¥100–220", note: "绿树古桥旁口碑常青青旅，环境清爽且离东西巷步行可达", lat: 25.2721, lng: 110.2891 },
        { tier: "舒适/连锁", name: "桂林香格里拉大酒店", query: "Shangri-La Guilin, Guilin, China", area: "漓江上游私家滨江园林", priceCny: 720, priceHint: "约¥580–950", note: "私享漓江江景与超大热带园林草坪，亲子与家庭出行极其省心", lat: 25.2994, lng: 110.3036 },
        { tier: "口碑精品", name: "阳朔画山云舍", query: "Huashan Yunshe Hotel, Yangshuo, Guilin, China", area: "兴坪20元人民币背景山顶", priceCny: 1850, priceHint: "约¥1,450–2,400", note: "海拔398米山崖之上俯瞰漓江第一湾与清晨云海日出的无敌观景精品馆", lat: 24.9182, lng: 110.5065 },
        { tier: "传奇奢华", name: "阳朔糖舍度假酒店", query: "Yangshuo Sugar House, Yangshuo, Guilin, China", area: "漓江畔老糖厂工业遗迹", priceCny: 2950, priceHint: "约¥2,400–4,200", note: "1960年代老糖厂桁架与现代建筑诗意共生，江畔无边泳池堪称中国设计酒店里程碑", lat: 24.7568, lng: 110.5179 }
      ]
    },
    food: {
      budgetText: "桂林米粉 ¥10–20 · 啤酒鱼与桂北菜 ¥80–150",
      dishes: [
        { name: "正宗干捞卤菜粉 (桂林米粉)", price: "¥6–12", note: "千万先干拌后喝汤！秘制香料卤水配锅烧脆皮五花肉、卤牛肉、酸豆角与炸黄豆，最后舀一勺骨头清汤" },
        { name: "阳朔漓江啤酒鱼", price: "¥98–148/份", note: "带鳞煎香的漓江剑骨鱼或毛骨鱼，加番茄青红椒与本地漓泉啤酒大火焖炖" },
        { name: "荔浦芋头扣肉与恭城油茶", price: "¥38–68", note: "粉糯绵密的荔浦芋夹肥而不腻的五花肉蒸透，配微苦回甘的现打生姜花生油茶" }
      ],
      spots: [
        { name: "老东江米粉", query: "Lao Dongjiang Rice Noodles, Guilin, China", type: "桂林本地人心头好卤菜粉老店", price: "人均¥10–18", priceCny: 14, note: "龙隐桥旁永远排队的地道老铺，卤水醇厚、锅烧酥脆，二两粉加卤蛋百吃不腻", lat: 25.2741, lng: 110.3039 },
        { name: "椿记烧鹅", query: "Chunji Roast Goose, Guilin, China", type: "桂林国民宴客老字号正餐馆", price: "人均¥80–115", priceCny: 98, note: "中山中路核心店品质极稳，皮脆多汁烧鹅、榴莲酥与桂花酸奶几乎零差评", lat: 25.2759, lng: 110.2901 },
        { name: "阿甘酒家", query: "Agan Restaurant, Guilin, China", type: "地道桂北家常菜连锁老牌", price: "人均¥70–100", priceCny: 85, note: "环境明净且价格实惠，荔浦芋扣肉、油茶鸡与清炒漓江虾极具地方特色", lat: 25.2788, lng: 110.2914 },
        { name: "大师傅金奖啤酒鱼", query: "Master Chef Beer Fish, West Street, Yangshuo, China", type: "阳朔西街老牌啤酒鱼名店", price: "人均¥95–135", priceCny: 115, note: "明码标价现杀活鱼，选剑骨鱼配竹筒鸡与酿田螺是阳朔经典晚餐", lat: 24.7775, lng: 110.4959 }
      ],
      tip: "漓江精华段建议乘正规三星或四星游船（磨盘山/竹江码头至阳朔龙头山），遇龙河人工竹筏必选「金龙桥–旧县」或「水厄底–综合码头」两段，认准官方码扫码购票。"
    }
  },

  // 29. 景德镇 (Jingdezhen)
  jingdezhen: {
    stay: {
      districts: [
        { name: "陶溪川文创街区周边 (珠山区东部)", tag: "首推 · 夜市陶瓷市集与红砖美学", why: "周五至周日晚间陶溪川创意市集步行即达，餐饮咖啡配套最新潮，打车去雕塑瓷厂 10 分钟。" },
        { name: "御窑博物馆与珠山老城中心", tag: "千年窑址烟火老街", why: "抚州弄早餐一条街、御窑厂红砖拱券夜色与古戏台就在门口，最贴近本地市井。" },
        { name: "三宝国际陶艺村 (三宝路山谷)", tag: "隐世陶艺家山居", why: "青山溪流间散落着建筑大师与独立陶艺工作室，适合租小电驴慢游发呆。" }
      ],
      avoid: "景德镇景点极其分散（市区到瑶里古镇/寒溪村需 1 小时），且旺季打车难，建议在市区租共享电单车逛雕塑瓷厂与三宝村最自由。",
      priceTiers: { budget: "¥150–280/晚", mid: "¥450–950/晚", luxury: "¥1,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "景德镇陶溪川国贸青旅", query: "Jingdezhen Taoxichuan Hostel, Jingdezhen, China", area: "陶溪川文创街区旁", priceCny: 150, priceHint: "约¥100–210", note: "紧靠陶溪川与雕塑瓷厂的干净文艺青年旅舍，逛完集市走回最省心", lat: 29.2912, lng: 117.2275 },
        { tier: "舒适/连锁", name: "景德镇陶溪川凯悦嘉轩酒店", query: "Hyatt Place Jingdezhen Taoxichuan, Jingdezhen, China", area: "陶溪川二期园区内", priceCny: 620, priceHint: "约¥480–820", note: "国际连锁品质稳定，红砖工业风设计，下楼即逛周末手作市集", lat: 29.2932, lng: 117.2298 },
        { tier: "口碑精品", name: "景德镇陶溪川酒店（凯悦臻选）", query: "Taoxichuan Hotel, The Unbound Collection by Hyatt, Jingdezhen, China", area: "陶溪川核心红砖美术馆旁", priceCny: 1450, priceHint: "约¥1,150–1,950", note: "大卫·奇普菲尔德建筑大师操刀，窑砖纹理与青瓷艺术品贯穿每寸空间", lat: 29.2921, lng: 117.2268 },
        { tier: "传奇奢华", name: "景德镇三宝蓬艺术聚落民宿", query: "Sanbaopeng Art Village, Jingdezhen, China", area: "三宝村竹林山谷", priceCny: 1850, priceHint: "约¥1,450–2,500", note: "藏在山溪窑房与美术馆之间的顶级陶艺隐奢居所，可预约私享拉坯与柴窑体验", lat: 29.2571, lng: 117.2594 }
      ]
    },
    food: {
      budgetText: "冷粉/油条包麻糍 ¥15–35 · 江西鲜辣正餐 ¥70–130",
      dishes: [
        { name: "景德镇冷粉与油条包麻糍", price: "¥10–18", note: "粗如筷子的爽滑米粉拌鲜辣橘皮酱、酸萝卜与榨菜；现炸酥油条夹黑芝麻糯米糍" },
        { name: "景德镇碱水粑炒鸡蛋与饺子粑", price: "¥15–28", note: "草木灰碱水制成的金黄米糕切薄片配烟熏腊肉辣椒爆炒；透明米皮包萝卜丝辣椒蒸制" },
        { name: "瓷泥煨鸡与豆冲鱼头", price: "¥68–118", note: "昔日窑工用湿陶泥裹荷叶鸡借窑炉余温焖熟的名菜，鲜嫩脱骨" }
      ],
      spots: [
        { name: "抚州弄口油条包麻糍", query: "Fuzhou Alley Youtiao Bao Maci, Jingdezhen, China", type: "老城晨间排队碳水老摊", price: "人均¥12–20", priceCny: 16, note: "配一碗现打滚烫清汤或瓦罐汤，抚州弄早市的灵魂开场", lat: 29.2951, lng: 117.2071 },
        { name: "回家吃饭（陶溪川店）", query: "Huijia Chifan Restaurant, Taoxichuan, Jingdezhen, China", type: "全城常年排队人气赣菜馆", price: "人均¥70–100", priceCny: 85, note: "小黄鱼、窑工鸡、炒碱水粑与绿豆汤几乎桌桌必点，鲜辣下饭", lat: 29.2929, lng: 117.2265 },
        { name: "欧记大排档", query: "Ouji Dapaidang, Jingdezhen, China", type: "本地夜宵天花板辣炒排档", price: "人均¥80–115", priceCny: 98, note: "招牌蟹脚捞粉、辣炒花甲与牛骨粉辣得酣畅淋漓，记得提前线上面取号", lat: 29.2869, lng: 117.2116 },
        { name: "乐乐大排档", query: "Lele Dapaidang, Jingdezhen, China", type: "浙江路老牌人气宵夜馆", price: "人均¥75–110", priceCny: 92, note: "香辣蟹脚、冷水塘鱼与炒田螺锅气十足，景德镇本地食客深夜据点", lat: 29.2916, lng: 117.2134 },
        { name: "世外陶源（三宝村）", query: "Shiwai Taoyuan Restaurant, Sanbao Village, Jingdezhen, China", type: "山谷农家土菜与瓷艺餐桌", price: "人均¥85–130", priceCny: 105, note: "在三宝陶艺村古树溪畔用手工柴窑器皿品尝清炖土鸡与山野笋干", lat: 29.2592, lng: 117.2568 }
      ],
      tip: "江西菜默认极辣，外地游客点餐务必主动要求「江西微辣」甚至「免辣」；逛雕塑瓷厂周六上午乐天陶社市集与陶溪川周五六日晚市是淘独立设计师器物的黄金时间，周一凌晨还可赶鬼市。"
    }
  },

  // 30. 圣米歇尔山 (Mont-Saint-Michel)
  montsaintmichel: {
    stay: {
      districts: [
        { name: "圣米歇尔山岛内主街 (Intra-Muros)", tag: "首推 · 独享涨潮孤岛夜色与清晨", why: "傍晚大巴游客散尽后，整座中世纪修道院孤岛宛如魔幻异界，听海浪入眠极其难忘。" },
        { name: "拉卡塞纳接驳枢纽区 (La Caserne)", tag: "免费摆渡车直达 · 停车省心", why: "位于跨海栈桥陆地端，自驾停车与拖大箱最方便，每 10 分钟一班免费摆渡车上岛，且可远眺整座山岛夜景。" }
      ],
      avoid: "岛内酒店全部为窄楼梯百年石屋且无电梯，严禁大箱上岛，建议只背过夜轻包乘免费摆渡车进岛，大箱锁在停车场或陆地酒店。",
      priceTiers: { budget: "¥580–950/晚", mid: "¥1,350–2,300/晚", luxury: "¥3,600+/晚" },
      hotels: [
        { tier: "经济/青旅", name: "Hôtel Vert", query: "Hotel Vert, La Caserne, Mont-Saint-Michel, France", area: "拉卡塞纳接驳区", priceCny: 760, priceHint: "约¥600–980", note: "步行 3 分钟至免费上岛摆渡车站的高性价比整洁酒店，停车方便", lat: 48.6132, lng: -1.5105 },
        { tier: "舒适/连锁", name: "Mercure Mont Saint Michel", query: "Mercure Mont Saint Michel, La Caserne, France", area: "拉卡塞纳接驳区", priceCny: 1250, priceHint: "约¥980–1,650", note: "雅高旗下宽敞稳妥的四星标准馆，适合家庭与带大件行李的自驾客", lat: 48.6139, lng: -1.5112 },
        { tier: "口碑精品", name: "Auberge Saint-Pierre", query: "Auberge Saint-Pierre, Mont-Saint-Michel, France", area: "圣米歇尔山岛内中世纪主街", priceCny: 1750, priceHint: "约¥1,400–2,350", note: "15世纪半木结构国家历史古迹旅馆，直接住在修道院脚下的中世纪童话里", lat: 48.6353, lng: -1.5108 },
        { tier: "传奇奢华", name: "La Mère Poulard", query: "La Mere Poulard Hotel, Mont-Saint-Michel, France", area: "圣米歇尔山岛门入口地标", priceCny: 2850, priceHint: "约¥2,200–3,900", note: "1888年开业的孤岛最传奇历史名宿，海湾海景套房直望潮汐起落与修道院尖顶", lat: 48.6352, lng: -1.5104 }
      ]
    },
    food: {
      budgetText: "布列塔尼可丽饼 ¥95–150 · 诺曼底正餐 ¥280–520",
      dishes: [
        { name: "咸草滩烤羔羊肉 (Agneau de Pré-Salé)", price: "€28–38", note: "吃圣米歇尔海湾咸水草长大的 AOC 地理标志小羊，肉质自带清鲜海盐香且毫无膻味" },
        { name: "普拉妈妈舒芙蕾煎蛋卷 (Omelette de la Mère Poulard)", price: "€38–48", note: "1888年传世铜碗猛打蛋液、柴火壁炉慢烘而成的巨型云朵泡沫煎蛋卷" },
        { name: "荞麦咸可丽饼配苹果西打酒 (Galette & Cidre Normand)", price: "€12–18", note: "诺曼底与布列塔尼交界招牌，火腿蛋芝士荞麦饼配陶碗冰苹果酒" }
      ],
      spots: [
        { name: "La Mère Poulard Restaurant", query: "La Mere Poulard Restaurant, Mont-Saint-Michel, France", type: "1888年百年传奇柴火煎蛋名店", price: "人均€55–85", priceCny: 540, note: "站在门口就能听见厨师铜盆打蛋的韵律节奏，仪式感拉满的历史圣殿（定价偏高，重在百年体验）", lat: 48.6352, lng: -1.5104 },
        { name: "La Sirène Lochet", query: "La Sirene Lochet, Mont-Saint-Michel, France", type: "岛内高口碑老派可丽饼屋", price: "人均€18–28", priceCny: 185, note: "避开岛内劣质快餐的首选！咸味荞麦可丽饼、焦糖苹果甜饼与现开生蚝品质扎实", lat: 48.6355, lng: -1.5109 },
        { name: "Le Pré Salé", query: "Restaurant Le Pre Sale, La Caserne, Mont-Saint-Michel, France", type: "陆地端口碑咸草羔羊专门馆", price: "人均€35–52", priceCny: 345, note: "比岛内餐厅性价比高出一截，招牌烤咸草羊腿与海湾青口贝锅极受好评", lat: 48.6134, lng: -1.5107 },
        { name: "La Ferme Saint-Michel", query: "La Ferme Saint-Michel, Beauvoir, France", type: "牧场直供正宗诺曼底农庄餐厅", price: "人均€32–48", priceCny: 315, note: "自家牧场饲养海湾咸草羊，诺曼底奶油炖苹果酱与烤羊排风味极纯正", lat: 48.6042, lng: -1.5117 }
      ],
      tip: "务必提前在官网查「圣米歇尔山潮汐表」(Coefficient ≥ 100 时会有壮观大潮淹没堤道成孤岛)，清晨 8:30 修道院开门第一波入内完全避开巴黎一日游大巴团。"
    }
  }
};

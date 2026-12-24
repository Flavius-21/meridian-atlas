// Meridian Atlas — 公共交通指南 Batch 2 (86 座 A 级及以上城市)
export const TRANSIT_A_B2 = {
  washingtondc: {
    modeTag: "地铁+步行友好",
    fareHint: "地铁 $2.25–6.75 · 公交 $2.25",
    pass: "SmarTrip 卡可直接加入 Apple/Google 钱包刷手机进站，亦支持 1 日通票（$13.50）与 3 日通票（$33.75）。",
    airport: "DCA 机场乘蓝/黄线地铁 15 分钟直达市区；IAD 机场乘银线地铁约 50 分钟进城；BWI 机场乘 MARC 城际列车约 35 分钟达 Union Station。",
    network: "Metrorail 6 条地铁线覆盖国家广场与主要商圈，搭配 Metrobus 接驳，国家广场及史密森尼博物馆群适合步行串联。",
    apps: "MetroPulse · Transit · Google Maps · Uber",
    tip: "地铁按里程分峰谷计费，进出站均需刷同一张卡/手机；周末及晚间 9:30 后全网统一低价。"
  },
  chicago: {
    modeTag: "高架地铁+公交",
    fareHint: "地铁 $2.50 · 1 日票 $5",
    pass: "支持 Apple Pay/信用卡直接拍闸机（按单次扣费），建议在 Ventra App 购 1 日（$5）或 3 日（$15）无限通票更划算。",
    airport: "ORD 奥黑尔机场乘 CTA 蓝线 24 小时直达 Loop 市中心（约 45 分钟，$5 机场附加价）；MDW 中途机场乘橙线约 30 分钟（$2.50）。",
    network: "CTA 'L' 8 条地铁/高架线以市中心 The Loop 为环线枢纽，配合棋盘状 CTA 公交覆盖全城，密歇根大道及河滨区步行极佳。",
    apps: "Ventra · Transit · Google Maps · Uber",
    tip: "ORD 蓝线单程高达 $5，出发前在 Ventra 买一张 $5 的 1 日票即可直接抵扣机场进城并畅坐当天全网。"
  },
  losangeles: {
    modeTag: "网约车为主·地铁辅助",
    fareHint: "地铁/公交 $1.75 · 日封顶 $5",
    pass: "TAP 卡可直接绑定 Apple/Google 钱包，Metro 系统内置自动封顶机制（当日满 $5、7 日满 $18 后免费）。",
    airport: "LAX 机场可乘 FlyAway 专线巴士直达 Union Station 或 Van Nuys（约 35–50 分钟，$9.75），或乘免费接驳车换乘 Metro 轨道交通。",
    network: "城市极度分散，Metro 轨道（A/B/C/D/E/K 线）仅适合串联市中心、好莱坞与圣莫尼卡等节点，跨区出行主力仍为自驾或网约车。",
    apps: "TAP LA · Transit · Uber · Waymo One",
    tip: "LAX 打车须先乘免费 LAX-it 接驳车到指定上车点；夜间乘坐地铁红/蓝线注意避开空旷车厢，优先选车头。"
  },
  seattle: {
    modeTag: "轻轨+公交+渡轮",
    fareHint: "轻轨统一 $3 · 公交 $2.75",
    pass: "ORCA 卡支持实体卡及 Google 钱包（2 小时内跨线路免费换乘），iPhone 用户可用 Transit GO Ticket App 购电子票。",
    airport: "SEA 塔科马机场乘 Link 1 号轻轨约 38 分钟直达市中心 Westlake 站，票价统一 $3，避开 I-5 高速拥堵。",
    network: "Link 轻轨贯通南北主轴，辅以密集的 King County Metro 公交、市中心单轨电车及华盛顿州立渡轮（可往返班布里奇岛）。",
    apps: "myORCA · Transit GO · OneBusAway · Google Maps",
    tip: "Link 轻轨实行开放式月台无闸机检票，上车前务必在站台黄柱刷 ORCA 卡或激活电子票，查票罚款高昂。"
  },
  havana: {
    modeTag: "无地铁·老爷车/巴士",
    fareHint: "公交极廉 · 旅游巴士 $10/日",
    pass: "无统一电子交通卡，全程高度依赖现金（当地比索 CUP 乘公交/拼车，美元或欧元付观光巴士与包车）。",
    airport: "HAV 何塞·马蒂机场无轨道交通，建议在航站楼外谈妥官方黄色出租车进老城（约 30 分钟，$25–30 美元）。",
    network: "无地铁；游客主力为 T1 敞篷双层观光巴士、老城步行及街边招手即停的复古美式拼车（Almendrón）或三轮 Coco Taxi。",
    apps: "Maps.me · Organic Maps · La Nave（本地打车）",
    tip: "古巴离线地图必备；上出租车或老爷车前务必先用西语或手势敲定总价与币种，避免下车产生汇率纠纷。"
  },
  santiago: {
    modeTag: "地铁极密+公交",
    fareHint: "地铁 CLP 690–840（约¥5–6）",
    pass: "必须购买 Bip! 实体卡（地铁站售卖，工本费约 CLP 1,550）或使用 Bip!QR 扫码，地铁与 Red 公交均不收现金。",
    airport: "SCL 机场尚无地铁直达，可乘 Turbus 或 Centropuerto 机场大巴约 30 分钟至 Pajaritos 地铁站换乘（约 CLP 2,000）。",
    network: "圣地亚哥地铁拥有 7 条现代化线路（南美最发达之一），覆盖历史中心、普罗维登西亚与拉斯孔德斯，辅以 Red 公交。",
    apps: "Red Movilidad · Metro de Santiago · Google Maps · Uber",
    tip: "地铁 2/4/5 号线高峰期实行红绿快慢车（Ruta Expresa），不同车站只停对应颜色列车，上车前先看站台色标。"
  },
  melbourne: {
    modeTag: "有轨电车+市郊铁路",
    fareHint: "2 小时 $5.50 · 日封顶 $11",
    pass: "使用 myki 卡（支持实体卡或 Android Google 钱包），全城统一计费，工作日封顶 $11、周末及节假日封顶 $7.60。",
    airport: "MEL 图拉马林机场暂无直达列车，主力为 SkyBus 机场快巴约 25–35 分钟直达南十字星车站（单程约 $24.60）；预算党可乘 901 路转火车。",
    network: "拥有全球最大有轨电车网，CBD 设免费电车区（Free Tram Zone）；中远郊依赖 Metro Trains 市郊铁路与公交。",
    apps: "PTV · TramTracker · Google Maps · Uber",
    tip: "仅在 CBD 免费电车区内乘车无需刷 myki 卡（刷了反而扣费），跨出边界站前记得刷卡，下电车一般无需刷下车。"
  },
  fiji: {
    modeTag: "无地铁·公交/渡轮/打车",
    fareHint: "公交 FJ$1–3 · 出租车起步 FJ$2",
    pass: "乘公交须在沃达丰门店或机场柜台购一次性/可充值 eTransport 卡（公交不收现金）；出租车多收现金（斐济元 FJ$）。",
    airport: "NAN 楠迪机场打黄色打表出租车至楠迪镇约 15 分钟（FJ$15–20）、至丹娜拉港约 25 分钟（FJ$35–40），亦可订酒店接机。",
    network: "无地铁；主岛陆路靠黄牌出租车与城际大巴（Sunbeam/Pacific Transport），跳岛游全部经丹娜拉港（Port Denarau）乘高速双体船。",
    apps: "Google Maps · South Sea Cruises（船务预订）",
    tip: "认准车牌以 LT 开头的正规黄色出租车并要求打表（Meter）；前往玛玛努卡/亚萨瓦群岛的渡轮建议提前网上锁票。"
  },
  lyon: {
    modeTag: "地铁+有轨电车+缆车",
    fareHint: "单程 €2.10 · 24h票 €6.70",
    pass: "全网支持 Visa/Mastercard 非接触式银行卡直接拍红色读卡器扣费，也可买 TCL 卡或按天购 24h/48h/72h 通票。",
    airport: "LYS 圣埃克絮佩里机场乘 Rhônexpress 机场快轨 30 分钟直达 Part-Dieu 火车站（约 €16.70）；省钱可乘 47 路公交转 T3 电车（€2.10）。",
    network: "TCL 体系含 4 条地铁、7 条有轨电车及 2 条富维耶山登山缆车（F1/F2，含在普通票内），老城与半岛区极适合步行。",
    apps: "TCL · SNCF Connect · Google Maps · Uber",
    tip: "单程票 1 小时内可无限次免费换乘地铁、电车、公交与缆车；直接拍银行卡乘车自动享受最优日封顶计费。"
  },
  nice: {
    modeTag: "有轨电车+城际铁路",
    fareHint: "单程 €1.70 · 日票 €7",
    pass: "在站台自动机购 La Carte 充值卡（押金 €2 可退）或用 Lignes d'Azur Tickets App（NFC 刷机），不接受车内现金购票。",
    airport: "NCE 蓝色海岸机场乘 T2 有轨电车 25 分钟直达市中心 Jean Médecin；机场专用票 €10，步行 1 站至 Grand Arénas 上车仅 €1.70。",
    network: "无地铁；市内靠 T1/T2/T3 三条有轨电车与公交，前往摩纳哥、戛纳、昂蒂布及埃兹小镇则高频依赖 TER 沿海城际列车。",
    apps: "Lignes d'Azur · SNCF Connect · Google Maps · Uber",
    tip: "蔚蓝海岸沿线坐 TER 火车比公交快且不堵车，去摩纳哥往返仅约 25 分钟；上电车务必在车门旁机具刷卡激活。"
  },
  strasbourg: {
    modeTag: "有轨电车+步行/骑行",
    fareHint: "单程 €1.90 · 24h票 €4.60",
    pass: "使用 CTS App 买电子票或在电车站台购纸质/充值卡，上车前在站台橙色验票机打卡，24 小时通票仅 €4.60 性价比极高。",
    airport: "SXB 机场乘 TER 接驳列车仅 9 分钟直达斯特拉斯堡中央车站（每小时多班，车票含市内电车联运约 €5.30）。",
    network: "无地铁；CTS 6 条现代有轨电车网极其高效，其中 D 线直接跨莱茵河开进德国凯尔（Kehl），大岛老城区全境步行即可。",
    apps: "CTS Strasbourg · SNCF Connect · Google Maps",
    tip: "斯特拉斯堡大岛（Grande Île）历史核心区面积紧凑且多步行街，住车站或大岛附近基本靠双脚配偶尔电车即可。"
  },
  bordeaux: {
    modeTag: "有轨电车+水上巴士",
    fareHint: "单程 €1.90 · 24h票 €5",
    pass: "支持非接触式银行卡直接上车拍卡，或通过 TBM App 购买单次/10 次/24h/48h/72h 通票，1 小时内免费换乘。",
    airport: "BOD 梅里尼亚克机场已通 TBM A 线有轨电车，35–40 分钟直达市中心（仅需普通票 €1.90，性价比远超机场大巴）。",
    network: "无地铁；A/B/C/D 四条地面供电有轨电车（老城无架空电线）串联全城景点，普通车票还可直接乘坐加龙河 Bat3 水上巴士。",
    apps: "TBM · SNCF Connect · Google Maps · Uber",
    tip: "在波尔多圣让火车站（Gare Saint-Jean）门口即可搭 C/D 线电车直进市中心；去葡萄酒城坐 B 线直达 Cité du Vin 站。"
  },
  bologna: {
    modeTag: "步行拱廊+公交为主",
    fareHint: "单程 €2.30 · 日票 €9",
    pass: "公交车内直接拍 Visa/Mastercard 非接触式银行卡（绿色验票机，75 分钟内换乘免重复扣费），或用 Roger App 购票。",
    airport: "BLQ 机场乘 Marconi Express 高架单轨仅 7 分钟直达博洛尼亚中央车站（€12.80）；省钱可乘 944 路或 Q 线公交。",
    network: "无地铁；老城被 60 多公里中世纪拱廊覆盖，绝大多数景点步行 20 分钟内可达，外围及圣卢卡朝圣地靠 TPER 公交与小火车。",
    apps: "Roger · Trenitalia · Google Maps · FreeNow",
    tip: "博洛尼亚是意大利高铁十字路口，去佛罗伦萨仅 37 分钟、威尼斯 1.5 小时，适合作为住一地辐射北意的铁路大本营。"
  },
  verona: {
    modeTag: "老城步行+公交接驳",
    fareHint: "单程 €1.50 · 日票 €5",
    pass: "在烟草店（Tabaccheria）或 Ticket Bus Verona App 购票，部分公交支持车内刷非接触式银行卡（上车买现金票贵至 €2）。",
    airport: "VRN 机场乘 Airlink 199 机场快巴每 20 分钟一班，15 分钟直达维罗纳 Porta Nuova 火车站（票价 €7）。",
    network: "无地铁；历史老城（竞技场、朱丽叶故居、老城堡）集中紧凑，全靠步行游览，仅火车站往返老城需搭 ATV 11/12/13 路公交。",
    apps: "Ticket Bus Verona · Trenitalia · Google Maps",
    tip: "从 Porta Nuova 火车站步行到维罗纳圆形竞技场也仅约 20 分钟，轻装旅客可步行进城，拖行李再搭公交。"
  },
  palermo: {
    modeTag: "步行+市郊铁路/公交",
    fareHint: "公交 €1.40 · 机场火车 €6.80",
    pass: "AMAT 公交/有轨电车票需在烟草店、报刊亭或 Palermobilità / DropTicket App 购买，上车务必打票；市郊铁路用 Trenitalia。",
    airport: "PMO 法尔科内机场乘 Trinacria Express 火车约 55 分钟直达巴勒莫中央车站（€6.80），或乘 Prestia e Comandè 机场大巴（€6）。",
    network: "无真正地下地铁，但有 Passante Ferroviario 城市铁路与 4 条外围有轨电车；历史中心窄巷密布，步行是绝对主力。",
    apps: "DropTicket · Trenitalia · Google Maps · FreeNow",
    tip: "去蒙雷阿莱大教堂（Monreale）在独立广场搭 AMAT 389 路公交仅需普通市区票；老城 ZTL 限行严格，自驾切勿乱闯。"
  },
  porto: {
    modeTag: "轻轨地铁+老电车+步行",
    fareHint: "Z2单程 €1.40 · 24h票 €7.50",
    pass: "购蓝卡 Andante（工本费 €0.60 按区充值，支持单人一卡）或 Andante Tour 24h/72h 无限卡；Android 可用 Anda App 刷手机。",
    airport: "OPO 机场乘紫线 Metro E 线约 27 分钟直达市中心 Trindade 站（需买 Z4 区票约 €2.25 + €0.60 卡费）。",
    network: "Metro do Porto 6 条轻轨/地铁线连接机场与新城，历史老城坡陡巷密靠步行与 STCP 公交，另有复古 1 号电车沿杜罗河开往海边。",
    apps: "Anda · Move-me.AMP · Google Maps · Bolt/Uber",
    tip: "波尔图地铁实行开放式月台，进站与换乘均须在黄柱刷 Andante 卡，切记一人一卡不可多人混刷；复古电车不包含在普通 Andante 内。"
  },
  valencia: {
    modeTag: "地铁+公交+骑行友好",
    fareHint: "10次卡 €8（折€0.8/次）",
    pass: "强烈推荐在地铁站买 SUMA 10 充值卡（工本费 €1–2，支持多人轮流刷卡，通乘地铁、电车、EMT 公交及近郊火车）。",
    airport: "VLC 机场乘地铁 3 号线或 5 号线约 20 分钟直达市中心 Xàtiva/Colón 站（AB+ 区单程约 €4.80+卡费）；省钱可坐 150 路公交。",
    network: "Metrovalencia 地铁与有轨电车覆盖机场、老城与海滩，EMT 公交直达艺术科学城，图里亚河床公园贯穿全城极适合骑行。",
    apps: "EMT Valencia · Metrovalencia · Google Maps · Cabify",
    tip: "SUMA 10 卡（AB 区）是游客神器，1 张卡可多人共用且覆盖机场外绝大多数区域；EMT 红色公交亦支持直接刷银行卡。"
  },
  bilbao: {
    modeTag: "地铁+有轨电车+缆车",
    fareHint: "刷卡单程 €0.95–1.95",
    pass: "强烈建议在地铁站自助机买匿名 Barik 卡（工本费 €3），票价比单程纸票便宜近半，且支持最多 10 人共用一张卡轮流刷。",
    airport: "BIO 机场乘 Bizkaibus A3247 专线大巴约 15–20 分钟直达市中心 Moyúa 广场及长途车站（约 €4.50，刷 Barik 卡更省）。",
    network: "Metro Bilbao 3 条地铁线（诺曼·福斯特设计的标志性玻璃入口）串联海边与市区，Euskotren 绿电车直达古根海姆与老城。",
    apps: "Metro Bilbao · Barik NFC · Google Maps · Uber",
    tip: "用 Barik 卡还可直接刷比斯开吊桥（Vizcaya Bridge）与阿特克桑达登山缆车；下地铁和电车均需记得刷卡出站。"
  },
  dresden: {
    modeTag: "有轨电车极密+S-Bahn",
    fareHint: "单程 €3.20 · 日票 €8.60",
    pass: "可用德国 €58 月票（Deutschlandticket），或在 DVB App / FAIRTIQ App 购单程与日票，电车上售票机也支持刷银行卡。",
    airport: "DRS 机场地下直通 S-Bahn S2 线，15 分钟达新城站、21 分钟达中央火车站（仅需市内 10 区普通票 €3.20）。",
    network: "无地铁；DVB 12 条黄色有轨电车 24 小时高频运行，串联老城巴洛克建筑群与新城艺术区，普通票还可乘易北河渡轮。",
    apps: "DVB mobil · DB Navigator · FAIRTIQ · Google Maps",
    tip: "去萨克森小瑞士（Bastei 巴斯泰桥）直接从中央火车站坐 S-Bahn S1 线约 40 分钟到 Kurort Rathen 站再渡河，持德国通票全免费。"
  },
  salzburg: {
    modeTag: "无轨电车+步行老城",
    fareHint: "预购单程 €2.40 · 24h票 €4.90",
    pass: "通过 Salzburg Verkehr App 或站台机器买票比车上跟司机买便宜；若计划逛城堡与缆车，直接买萨尔茨堡卡（含全网公交）。",
    airport: "SZG 机场出站即乘 2 路无轨电车（20 分钟达中央火车站）或 10 路（15 分钟达老城中心），仅需普通市内票。",
    network: "无地铁；市内以 Obus 无轨电车与 Albus 公交为主力，老城历史区极紧凑全靠步行，近郊及国王湖方向靠区域巴士（840 路）。",
    apps: "Salzburg Verkehr · ÖBB Scotty · Google Maps",
    tip: "2025 年起入住萨尔茨堡州正规酒店的住客可免费获赠 Guest Mobility Ticket，入住期间全省公交、火车与市区电车全免费！"
  },
  geneva: {
    modeTag: "电车+湖上巴士·住店免票",
    fareHint: "住酒店免费 · 单程 CHF 3",
    pass: "入住日内瓦正规酒店/青旅可免费领取 Geneva Transport Card（含机场火车、电车、公交及黄色湖上渡轮），离店当天依然有效。",
    airport: "GVA 机场地下即火车站，乘 SBB 列车仅 7 分钟直达市中心 Genève-Cornavin 站，凭酒店预订单或电子交通卡免费乘坐。",
    network: "无地铁；TPG 有轨电车、无轨电车与 Léman Express 城铁高度准点，湖面有 Mouettes 黄色小渡轮穿梭两岸，步行体验极佳。",
    apps: "TPG+ · SBB Mobile · Google Maps · Uber",
    tip: "机场到达行李提取处已取消免费纸票机，务必提前联系酒店邮箱获取电子版 Geneva Transport Card，落地直接免票进城。"
  },
  zermatt: {
    modeTag: "无车小镇·电动巴士+缆车",
    fareHint: "镇内免费/持通票 · 登山半价",
    pass: "镇内绿色/红色电动巴士凭瑞士旅行通票（Swiss Travel Pass）或滑雪卡免费；上戈尔内格拉特等登山铁路凭通票/半价卡享 5 折。",
    airport: "无机场且全镇禁私家车；从苏黎世/日内瓦机场乘 SBB 火车至 Visp 换乘 MGB 窄轨火车直达镇中心（全程约 3.5 小时）；自驾须停 Täsch 转 12 分钟接驳火车。",
    network: "无地铁无燃油车；镇内全靠步行、两条电动公交线与复古方盒子电动出租车，观马特洪峰依赖齿轮火车与三段高空缆车。",
    apps: "SBB Mobile · Matterhorn App · Google Maps",
    tip: "去马特洪峰冰川天堂或戈尔内格拉特观景台前，务必在 Matterhorn App 查看实时山顶摄像头，晴天再买昂贵的登山票。"
  },
  oxford: {
    modeTag: "老城步行+公交+城际大巴",
    fareHint: "公交单程 £2–3 · 日票 £5",
    pass: "公交全线支持 Visa/Mastercard/Apple Pay 非接触拍卡（Tap-on Tap-off 自动封顶），牛津城内短途也可买 SmartZone 日票。",
    airport: "无民航机场；从伦敦帕丁顿乘 GWR 火车约 55 分钟直达，或乘 24 小时 Oxford Tube 大巴；希思罗/盖特威克机场有 The Airline 专线大巴直达（约 90 分钟）。",
    network: "无地铁；学院核心区极紧凑全靠步行，外围及 Park & Ride 停车场由 Oxford Bus 与 Stagecoach 公交覆盖。",
    apps: "Oxford Bus · Trainline · Google Maps · Uber",
    tip: "自驾切勿直接开进牛津老城（单行道与限行严苛且停车极贵），务必停在外围 Park & Ride 停车场转乘接驳公交。"
  },
  bruges: {
    modeTag: "中世纪步行城+公交",
    fareHint: "公交单程 €3 · 10次票 €21",
    pass: "在 De Lijn 公交上车直接拍非接触式银行卡（60 分钟内免费换乘），或通过 De Lijn App 购电子票。",
    airport: "从布鲁塞尔机场（BRU）乘 IC 城际直达火车约 1.5 小时至布鲁日火车站；出站步行 15–20 分钟或乘 1/2 路公交 8 分钟即达市集广场。",
    network: "无地铁；历史运河老城面积小、全境石板路步行游览最惬意，仅火车站往返老城或去海边港口需乘 De Lijn 公交。",
    apps: "De Lijn · SNCB · Google Maps",
    tip: "布鲁日火车站内有自助行李寄存柜，若从布鲁塞尔或根特当日往返，轻装步行即可逛遍所有主景点，无需买公交日票。"
  },
  tromso: {
    modeTag: "无地铁·极地公交+缆车",
    fareHint: "单程 NOK 45 · 24h票 NOK 125",
    pass: "下载 Svipper App 绑定信用卡购单程、24 小时或 7 日票（车上向司机买票贵近 50%），所有公交均不收现金。",
    airport: "TOS 朗内斯机场乘 40 路或 42 路普通公交约 15 分钟直达市中心（仅 NOK 45）；也可乘 Flybussen 机场快巴直达酒店区（约 NOK 125）。",
    network: "无地铁；市区 Sentrum 极小适合步行，跨海前往北极大教堂与 Fjellheisen 观景缆车站乘 26 路公交即可。",
    apps: "Svipper · Google Maps · Tromsø Taxi",
    tip: "冬季极光季路面结冰极滑，出机场首选 40/42 路公交性价比远高于快巴，但记得提前在 Svipper App 里买好票再上车。"
  },
  tallinn: {
    modeTag: "有轨电车+公交+老城步行",
    fareHint: "单程 €2 · 24h票 €5.50",
    pass: "直接在前门橙色读卡器拍非接触式银行卡（单程 €2/小时，同卡当日满 €5.50 自动封顶），或买绿卡 Ühiskaart（押金 €2）。",
    airport: "TLL 伦纳特·梅里机场距市中心仅 4 公里，乘 2 路公交或有轨电车约 15 分钟直达中心商业区（普通票 €2），打 Bolt 也仅约 €7–10。",
    network: "无地铁；有轨电车与公交覆盖新城、卡德里奥宫与海港码头，中世纪老城全境石板路步行游览，Bolt 网约车发源地打车极廉。",
    apps: "Bolt · Pilet.ee · Google Maps",
    tip: "拍银行卡乘车仅限前门橙色读卡器（且一卡仅限一人）；乘波罗的海游轮往返赫尔辛基在 A/D 码头，电车或步行即可衔接。"
  },
  warsaw: {
    modeTag: "地铁+有轨电车+城铁",
    fareHint: "75分票 4.4 PLN · 24h票 15 PLN",
    pass: "在 Jakdojade App 或站台机器（支持刷卡）购 WTP 电子/纸质票，20 分钟票（3.4 PLN）、75 分钟票（4.4 PLN）与 24h/72h 通票通乘全网。",
    airport: "WAW 肖邦机场地下火车站乘 SKM S2/S3 或 KM 列车约 20 分钟直达市中心（仅需 1 区普通票 4.4 PLN），或乘 175 路公交。",
    network: "2 条地铁（M1 南北向、M2 东西向）+ 密集有轨电车与公交覆盖全城，老城与皇家大道适合步行，换乘体验极佳。",
    apps: "Jakdojade · Google Maps · Bolt/Uber",
    tip: "纸质车票首次上车/进闸机必须插入黄色打票机打上时间戳，否则等同逃票；Jakdojade App 买票需扫描车内二维码激活。"
  },
  belgrade: {
    modeTag: "无地铁·全城公交免费",
    fareHint: "公交/电车全免费（2025起）",
    pass: "2025 年 1 月起贝尔格莱德全城公共交通（公交、有轨电车、无轨电车、BG:Voz 市郊铁路）对居民与游客一律免费，直接上车即可。",
    airport: "BEG 尼古拉·特斯拉机场乘免费 72 路或 600 路公交进城（约 40 分钟），或乘 A1 专线小巴（400 第纳尔），打车建议在到达厅柜台领固定价凭证。",
    network: "无地铁；依赖高频公交与复古有轨电车串联卡莱梅格丹城堡、泽蒙与新贝尔格莱德，米哈伊洛大公街及老城核心适合步行。",
    apps: "BeogradPlus · Google Maps · Yandex Go · Car:Go",
    tip: "机场出口切勿搭私下揽客的黑车，认准航站楼内官方 Taxi Info 柜台领取分区固定价单据，或用 Yandex Go 叫车。"
  },
  sarajevo: {
    modeTag: "复古有轨电车+老城步行",
    fareHint: "电车 1.8 BAM · 机场巴 5 BAM",
    pass: "无电子交通卡，在路边报刊亭（Trafika）用当地现金波黑马克（BAM）买纸票 1.8 BAM（上车向司机买 2.2 BAM），上车须插机打票。",
    airport: "SJJ 机场乘 Centrotrans 机场大巴约 30 分钟直达老城巴什察尔希亚（5 BAM，收现金），或打正规打表出租车约 20–25 BAM。",
    network: "无地铁；欧洲最早的有轨电车之一沿米里雅茨河东西贯穿全城（3 号线最常用），老城集市与拉丁桥一带全靠步行。",
    apps: "Google Maps · Maps.me · Žuti Taxi",
    tip: "老城电车站台经常有便衣查票员，上车后务必第一时间把纸票塞进黄色打卡机；萨拉热窝打车现金为主，备好小额波黑马克。"
  },
  tbilisi: {
    modeTag: "苏联深层地铁+公交+缆车",
    fareHint: "单程 1 GEL（约¥2.7）",
    pass: "可直接用 Visa/Mastercard 非接触银行卡拍闸机（1 GEL/次），或购蓝卡 Metromoney（押金 2 GEL 可退，90 分钟内免费换乘地铁与公交）。",
    airport: "TBS 机场乘 337 路公交约 45–55 分钟直达自由广场与火车站（仅 1 GEL，可刷卡），夜间建议用 Bolt 或 Yandex Go 打车（约 25–35 GEL）。",
    network: "2 条苏联时期深层地铁（红线与绿线）+ 密集公交覆盖全城，老城配 Rike–纳里卡拉要塞观光缆车（刷 Metromoney 约 2.5 GEL）。",
    apps: "Bolt · Yandex Go · Tbilisi Transport · Google Maps",
    tip: "第比利斯打车极便宜（市区跨区常仅 ¥10–20），优先用 Bolt 绑定外卡；乘小巴（Marshrutka）需提前跟司机说下车点。"
  },
  yerevan: {
    modeTag: "单线地铁+公交+步行",
    fareHint: "单程 150 AMD（约¥2.8）",
    pass: "2025 年已全面取消投币，支持 Telcell Wallet 扫码、非接触银行卡直刷或购多日交通卡（1 日通票约 900 AMD）。",
    airport: "EVN 兹瓦尔特诺茨机场乘 201 路或 100 路机场专线约 30 分钟达共和国广场（300 AMD），用 GG 或 Yandex Go 打车约 2,000–3,000 AMD。",
    network: "1 条 10 站地铁线贯穿南北主轴，辅以公交与无轨电车；“粉红之城”市中心（共和国广场至大阶梯）尺度宜人，步行体验极好。",
    apps: "GG · Yandex Go · Telcell Wallet · Google Maps",
    tip: "埃里温早晚高峰地面拥堵严重，南北跨区优先坐地铁；前往加尼神庙、塞凡湖等郊外景点建议直接用 GG/Yandex Go 包车往返。"
  },
  ljubljana: {
    modeTag: "无车老城步行+电动接驳",
    fareHint: "公交 €1.30 · Kavalir 免费",
    pass: "在 LPP 公交上可直接拍 Visa/Mastercard 非接触银行卡，或用 Urbana 卡/App（单程 €1.30，90 分钟内免费无限换乘）。",
    airport: "LJU 机场乘 Arriva 公共大巴约 45–50 分钟直达市中心汽车总站（€4.10）；也可预订 Nomago/GoOpti 拼车小巴（约 €12）。",
    network: "无地铁；老城全境设为无车步行区，内置免费的 Kavalir 敞篷电动小车招手即停接送，外围靠 LPP 绿色公交与 BicikeLJ 共享单车。",
    apps: "Urbana · Arriva Slovenia · Google Maps",
    tip: "去布莱德湖（Lake Bled）直接从市中心汽车站乘 Arriva 班车（约 75 分钟，单程约 €6），班次密集无需提前高价报团。"
  },
  nara: {
    modeTag: "城际电铁+老城步行/循环巴",
    fareHint: "公交 ¥220 · 1日券 ¥600",
    pass: "支持 Suica/ICOCA/PASMO（含 Apple 钱包）通刷近铁、JR 与奈良交通公交；若多趟逛春日大社与唐招提寺可买奈良公园 1 日券。",
    airport: "无机场；从关西机场（KIX）乘机场利木津大巴直达奈良约 90 分钟（¥2,400）；从京都/大阪乘近铁电车 35–45 分钟直达核心区。",
    network: "无地铁；奈良公园、东大寺、兴福寺与奈良町高度集中，从近铁奈良站出发全程步行即可，远郊法隆寺/西之京靠奈良交通巴士。",
    apps: "Google Maps · 换乘案内（Jorudan） · Nara Kotsu",
    tip: "务必优先坐到“近铁奈良站”而非“JR 奈良站”——近铁站出站步行 5 分钟即达喂鹿核心区，比 JR 站少走近 15 分钟。"
  },
  kanazawa: {
    modeTag: "无地铁·周游巴士+步行",
    fareHint: "市内巴士 ¥210 · 1日券 ¥800",
    pass: "强烈建议在金泽站东口买北铁巴士 1 日券（¥800），或直接使用带感应标志的 Visa/JCB 信用卡拍卡；注意北铁巴士不支持 Suica/ICOCA！",
    airport: "KMQ 小松机场乘北铁大巴约 40 分钟直达金泽站（¥1,300）；从东京乘北陆新干线约 2.5 小时直达金泽站。",
    network: "无地铁；观光全靠金泽站始发的城下町周游巴士（RL 右回/LL 左回）串联兼六园、21 世纪美术馆、近江町市场与东茶屋街。",
    apps: "Google Maps · 换乘案内 · Norimasshi Kanazawa",
    tip: "最大避坑：Suica/ICOCA 仅能坐 JR 巴士，不能刷主力北铁巴士！备好 ¥800 买 1 日纸券/电子券，或带实体 Visa 非接触卡直接刷。"
  },
  fukuoka: {
    modeTag: "地铁极便+西铁公交",
    fareHint: "地铁 ¥210–380 · 日封顶 ¥640",
    pass: "福冈地铁全线支持 Visa/Mastercard/JCB 非接触银行卡直拍进站，且同卡当日自动 ¥640 封顶；亦通用 Suica/ICOCA/Hayakaken。",
    airport: "FUK 福冈机场为全日本距市区最近机场，地下直通地铁空港线，5 分钟达博多站、11 分钟达天神（仅 ¥260）。",
    network: "3 条地铁线（空港线、箱崎线、七隈线）精准串联机场、博多与天神商圈，辅以西铁巴士与西铁电车（前往太宰府、柳川）。",
    apps: "Google Maps · 换乘案内 · my route",
    tip: "国际航站楼落地后须先乘免费接驳巴士（约 10 分钟）到国内航站楼才能进地铁站；用非接触外卡刷地铁自带 ¥640 日封顶，无需再买纸质 1 日券。"
  },
  okinawa: {
    modeTag: "单轨电车+公交/包车自驾",
    fareHint: "单轨 ¥250–400 · 24h票 ¥1,000",
    pass: "那霸单轨（Yui Rail）支持 Suica/ICOCA 及 Visa/JCB 信用卡直拍；24 小时通票 ¥1,000（按小时计非自然日）；跨区巴士多用 OKICA 或现金。",
    airport: "OKA 那霸机场国内航站楼 2 楼连廊直通单轨“那霸机场站”，15 分钟直达国际通县厅前站（¥290）。",
    network: "那霸市内靠 Yui Rail 单轨电车（19 站）串联机场、国际通与首里城；冲绳中北部（美丽海水族馆、万座毛）无轨道，须乘高速巴士、包车或自驾。",
    apps: "Google Maps · 换乘案内 · DiDi（日本打车）",
    tip: "去美丽海水族馆从那霸可乘“山原急行巴士”直达（约 2 小时，约 ¥2,000），无需在名护换车；单轨 24h 票按首次刷卡起算满 24 小时超划算。"
  },
  jeju: {
    modeTag: "无地铁·环岛公交/包车自驾",
    fareHint: "干线公交 ₩1,150 · 急行 ₩2,000+",
    pass: "在机场便利店购 T-money 卡（或 WOWPASS）充值使用，公交上车与下车均须刷卡（享 40 分钟内免费换乘，漏刷下车扣最高里程费）。",
    airport: "CJU 济州机场紧邻济州市区，打车进城仅 10–15 分钟（约 ₩6,000）；往中文旅游区/西归浦乘 600 路机场大巴（50–80 分钟，₩4,500–5,500）。",
    network: "全岛无地铁与铁路；景点分散在东西南三岸，公共交通依赖四色环岛公交网（蓝干线/红急行/绿支线/黄循环），家庭或多人强烈建议包车或自驾。",
    apps: "Naver Map · KakaoMap · Kakao T（打车）",
    tip: "Google Maps 在韩国无法正常导航路线，务必用 Naver Map 或 KakaoMap 查公交实时到站；部分偏远海边公交末班车早至 20:00，留意返程时间。"
  },
  danang: {
    modeTag: "无地铁·Grab网约车极廉",
    fareHint: "Grab 市区 3万–8万 VND（约¥10–25）",
    pass: "无需交通卡，全程以 Grab App（支持绑国际信用卡或现金）叫汽车或摩托为主，市内亦有少量橙色公交车（现金 6,000–8,000 VND）。",
    airport: "DAD 岘港机场就在市中心旁，出站用 Grab 打车到龙桥或美溪海滩仅 10–15 分钟（约 70,000–120,000 VND，约 ¥20–35）。",
    network: "无地铁；城市沿汉江与美溪海岸展开，核心区打 Grab 既快又便宜，去会安古镇（45 分钟）或巴拿山（50 分钟）同样可直接 Grab 或拼车。",
    apps: "Grab · Xanh SM（绿色电动打车） · Google Maps",
    tip: "机场出口切勿轻信主动凑上来的“Grab 司机”私下报价，务必在 App 内下单并核对车牌号上车；去巴拿山建议谈好往返包车更省心。"
  },
  yogyakarta: {
    modeTag: "BRT公交+机场快轨+网约车",
    fareHint: "公交 Rp 3,600 · 机场铁路 Rp 20k",
    pass: "Trans Jogja 公交需用印尼电子钱包卡（Mandiri e-Money / BCA Flazz）或 QRIS 扫码；日常点对点直接用 Grab 或 Gojek 绑卡最省心。",
    airport: "YIA 日惹新机场距市区约 45 公里，强烈推荐乘 YIA 机场快轨 35 分钟直达市中心 Tugu 火车站（Rp 20,000–50,000），远快于堵车的公路。",
    network: "无地铁；市内由 Trans Jogja 空调公交网、Grab/Gojek 网约车与马里奥波罗大街步行构成，去普兰巴南可坐公交 1A 或 KRL 城铁。",
    apps: "Grab · Gojek · KAI Access（铁路） · Google Maps",
    tip: "去婆罗浮屠（距市区约 1 小时）建议直接 Grab/包车或参加日出拼车，公共交通需多次换乘耗时极长；YIA 机场火车票务必在 KAI Access 提前买。"
  },
  bagan: {
    modeTag: "无公交·电动摩托/包车",
    fareHint: "租电摩 8k–15k MMK/天",
    pass: "无公共交通卡，全程需准备缅币（MMK）现金，用于租电动摩托、包车或付马车/突突车费用。",
    airport: "NYU 良乌机场距良乌镇、老蒲甘与新蒲甘约 15–25 分钟车程，出口有明码标价的官方出租车柜台或提前让酒店安排接机。",
    network: "无地铁无市内公交；蒲甘佛塔平原地势平坦开阔，租一辆电动摩托（E-bike，无需驾照）自由穿梭千塔土路是唯一王道，不骑车则包私家车。",
    apps: "Maps.me · Organic Maps · Google Maps",
    tip: "租电摩前务必试骑并检查满电续航及刹车，土路沙地极易打滑需低速行驶；日出日落出行带好手电筒与防尘口罩，记住租车行救援电话。"
  },
  varanasi: {
    modeTag: "无地铁·突突车+老城步行+游船",
    fareHint: "突突车 ₹20–150 · 渡船按次议价",
    pass: "无公交卡，全靠卢比（INR）小额现金与路边砍价；往返外围火车站或酒店区可用 Ola/Uber 锁定一口价。",
    airport: "VNS 拉尔·巴哈杜尔·沙斯特里机场距老城约 25 公里，建议在到达厅订官方预付计程车或用 Uber/Ola（约 50–70 分钟，₹700–1,000）。",
    network: "无地铁；老城恒河河坛（Ghats）核心区窄巷密布严禁机动四轮车进入，只能乘电动三轮（E-rickshaw）到外围路口后步行或沿恒河坐手划船移动。",
    apps: "Uber · Ola · Google Maps · RailYatri",
    tip: "老城路口常有热心人声称“你订的酒店关门/修路”试图拉客，一概无视直接跟着地图步行；电动三轮与手划船上车/上船前必须先谈定总价。"
  },
  mumbai: {
    modeTag: "市郊铁路+新地铁+黑黄出租",
    fareHint: "地铁 ₹10–50 · 出租起步 ₹28",
    pass: "支持 NCMC 国家通用交通卡或在 WhatsApp/Paytm 直接买孟买地铁二维码票；市郊火车用 UTS App 购电子票（避免窗口排长队）。",
    airport: "BOM 孟买机场已接入全地下地铁 3 号线（Aqua Line），也可在官方柜台叫预付计程车或 Uber/Ola 进南孟买/班德拉（视拥堵 30–75 分钟）。",
    network: "庞大繁忙的西部/中部市郊铁路（Local Train）+ 逐步成网的孟买地铁（1/2A/3/7 号线）+ BEST 红色公交 + 全城打表的黑黄出租车。",
    apps: "m-Indicator · Uber · Ola · Google Maps",
    tip: "强烈避免早晚高峰（8:00–11:00、17:30–21:00）挤市郊火车，非高峰期可买一等座（First Class）车厢体验；孟买黑黄出租车普遍规矩打表。"
  },
  male: {
    modeTag: "无地铁·跨海公交+快艇/水飞",
    fareHint: "公交 10–15 MVR · 渡轮 15 MVR",
    pass: "乘 MTCC 公共渡轮与 RTL 巴士可用 RTL Travel App 扫码、非接触银行卡或拉菲亚（MVR）现金，度假村接送由酒店统一安排记账。",
    airport: "MLE 维拉纳国际机场位于独立机场岛，前往各度假村直接凭酒店指引转乘水上飞机或快艇；去马累市区乘公共渡轮 10 分钟或乘公交经中马友谊大桥。",
    network: "无地铁；马累本岛仅约 2 平方公里全程步行即可，连接机场岛与胡鲁马累（Hulhumalé）靠中马友谊大桥上的 RTL 空调巴士与出租车，居民岛间靠 RTL 快艇。",
    apps: "RTL Travel · Google Maps · Avas Ride（本地打车）",
    tip: "周五上午（伊斯兰主麻日礼拜时段）部分公共渡轮会停航或大幅减班；如住居民岛（如马富士），提前查好公共轮渡与拼船快艇时刻表。"
  },
  ulaanbaatar: {
    modeTag: "无地铁·公交+本地打车App",
    fareHint: "公交 500 MNT（约¥1）",
    pass: "在 CU、GS25 等便利店购 U Money 实体交通卡（工本费约 3,600 MNT）充值乘公交，统一票价仅 500 蒙图，换乘 30 分钟内免费。",
    airport: "UBN 成吉思汗国际机场距市区约 50 公里，可乘 UBUS 机场大巴（约 60–90 分钟，约 30,000 MNT）或用 UBCab 叫车（约 100,000 MNT）。",
    network: "无地铁；市区交通全靠地面公交与出租车，但和平大道一带常年严重堵车，苏赫巴托广场周边核心景点步行反倒比坐车快得多。",
    apps: "UBCab · UB Smart Bus · Google Maps",
    tip: "乌兰巴托早晚高峰堵车堪称灾难，赶飞机务必预留至少 2–2.5 小时路上时间；前往特勒吉国家公园或大草原需包越野车，无常规公交直达。"
  },
  antalya: {
    modeTag: "轻轨电车+怀旧电车+公交",
    fareHint: "单程约 20–27 TRY（约¥5）",
    pass: "全网支持 Visa/Mastercard 非接触式银行卡直接拍闸机/刷卡机（单次略贵 2–3 里拉），长住可办 Antalyakart 实体卡。",
    airport: "AYT 安塔利亚机场 T1/国内航站楼外直通 AntRay T1A 现代轻轨，35–40 分钟直达卡莱伊奇老城（约 27 里拉），亦可乘 Havaş 机场大巴。",
    network: "无地下地铁；AntRay 轻轨（T1A/T1B/T3）与沿悬崖运行的 T2 复古有轨电车串联机场、老城与海滩，长途沿 D400 公路去卡什/费特希耶从 Otogar 坐大巴。",
    apps: "Antalyakart · Moovit · Google Maps · BiTaksi",
    tip: "国际航班若降落 AYT 机场 T2 航站楼，需乘短驳车或打车至 T1 航站楼外才能搭上轻轨；自驾 D400 海岸线建议直接在机场提车。"
  },
  abudhabi: {
    modeTag: "无地铁·空调公交+免费旅游巴",
    fareHint: "公交 AED 2 起 · 观光专线免费",
    pass: "乘公共巴士须在车站或超市购 Hafilat 智能卡（不支持车内现金）；强烈推荐利用官方免费的 Experience Abu Dhabi 旅游穿梭巴。",
    airport: "AUH 扎耶德国际机场乘 A1/A2 路 24 小时公交进市区约 45 分钟（AED 4），或直接打正规银色打表出租车（约 30 分钟，AED 75–90）。",
    network: "无地铁；城市跨岛分散，公共空调巴士覆盖主干道，免费的 Experience Abu Dhabi Shuttle 精准串联亚斯岛、卢浮宫、大清真寺与总统府；打车性价比极高。",
    apps: "Darbi · Careem · Uber · Google Maps",
    tip: "阿布扎比正规银色出租车全部打表且空调充足，2–4 人同行打车比换乘公交省时得多；往返迪拜可在中央汽车站乘 E100/E101 城际大巴（AED 25）。"
  },
  muscat: {
    modeTag: "无地铁·自驾/网约车为主",
    fareHint: "公交 OMR 0.2–0.5 · 打车 OMR 2–6",
    pass: "市内 Mwasalat 公交支持现金或公交卡；打车务必用 Otaxi App 锁价（支持绑卡或现金），远优于路边漫天要价的橙白出租车。",
    airport: "MCT 马斯喀特国际机场乘 Mwasalat 1A/1B/8 路公交进城约 40 分钟（约 0.5–1 里亚尔），或直接用 Otaxi 叫车（约 25 分钟，6–10 里亚尔）。",
    network: "无地铁；城市沿海岸线狭长延伸逾 40 公里，仅苏丹卡布斯大道与马托拉老城有少量 Mwasalat 公交，深度游览大清真寺、老城与周边瓦迪强烈建议租车自驾。",
    apps: "Otaxi · Mwasalat · Google Maps",
    tip: "马斯喀特日照酷热且各片区极度分散，切勿指望步行跨区；路边招手出租车几乎不打表，一律通过 Otaxi 下单省心省钱。"
  },
  isfahan: {
    modeTag: "单线地铁+BRT+本土网约车",
    fareHint: "地铁极廉（约¥1内）· Snapp ¥5–15",
    pass: "国际信用卡（Visa/Mastercard）在伊朗境内完全无法使用，全程须持当地现金里亚尔/托曼（IRR/Toman）在地铁站买单程票或伊斯法罕交通卡。",
    airport: "IFN 伊斯法罕机场距市区约 25 公里，无轨道交通，落地可在到达厅官方柜台叫机场出租车或用 Snapp! 叫车进城（约 30–40 分钟）。",
    network: "1 条南北向地铁（1 号线）精准串联卡韦长途汽车站、伊玛目广场周边、三十三孔桥与索菲长途站，辅以 BRT 公交与极便宜的 Snapp! 网约车。",
    apps: "Snapp!（伊朗版Uber） · Neshan（本地地图） · Organic Maps",
    tip: "伊朗网络受限且现金贬值快，问价时务必确认对方说的是 Toman（托曼，少一个零）还是 Rial（里亚尔）；Snapp! 需用本地 SIM 卡注册。"
  },
  tashkent: {
    modeTag: "艺术地铁+极廉网约车",
    fareHint: "地铁/公交 1,700–2,000 UZS（约¥1）",
    pass: "地铁闸机与公交直接支持 Visa/Mastercard 非接触银行卡拍卡进站（1,700 索姆），亦可在站口买 ATTO 实体交通卡或纸质二维码单程票。",
    airport: "TAS 塔什干机场距市中心仅 6–8 公里，强烈建议用 Yandex Go 叫车（约 15–20 分钟，25,000–40,000 索姆，约 ¥15–25），亦可乘 40/67 路公交。",
    network: "4 条华丽的苏联风格地下艺术地铁（每站主题迥异且允许拍照）+ 现代公交，配合单程常仅 ¥8–15 的 Yandex Go，全城出行极其丝滑。",
    apps: "Yandex Go · 2GIS · Google Maps · ATTO",
    tip: "不要在机场到达大厅外理会围堵拉客的私车司机，直接打开 Yandex Go 绑卡或付现金；去撒马尔罕/布哈拉务必提前 2–4 周在铁路官网抢高铁 Afrosiyob 票。"
  },
  tunis: {
    modeTag: "轻轨+TGM海滨小火车+出租",
    fareHint: "轻轨/TGM 0.5–1 TND（约¥1–2.5）",
    pass: "无统一电子交通卡，轻轨（Métro Léger）与 TGM 市郊列车均在站口亭子用突尼斯第纳尔（TND）现金买纸票；打车可用 Bolt 锁价。",
    airport: "TUN 突尼斯-迦太基机场距市区仅 8 公里，出站打黄色打表出租车约 15–20 分钟（约 15–25 TND，防宰客优先走上层出发层或用 Bolt），省钱可坐 635 路公交。",
    network: "无地下地铁；6 条地面轻轨覆盖市区，最具标志性的 TGM 沿海列车从 Tunis Marine 站直达迦太基遗址、蓝白小镇（Sidi Bou Said）与拉马尔萨。",
    apps: "Bolt · Google Maps · Maps.me",
    tip: "从老城去迦太基与蓝白小镇，TGM 列车偶有分段维护停运，出行前可先在站口确认，或直接用 Bolt 打车（单程仅约 20–30 TND，多人平摊超划算）。"
  },
  alexandria: {
    modeTag: "百年蓝黄电车+网约车",
    fareHint: "电车 1–5 EGP · Uber ¥10–25",
    pass: "百年有轨电车与小巴仅收埃镑（EGP）小额现金（车上人工售票）；日常跨区强烈推荐用 Uber、Careem 或 InDrive 绑卡/现金锁价。",
    airport: "HBE 博格埃尔阿拉伯机场距市区约 45 公里，建议直接 Uber 或预付接机（约 1 小时）；绝大多数游客系从开罗乘火车约 2.5 小时直达亚历山大 Misr 站或 Sidi Gaber 站。",
    network: "无地铁（在建）；非洲最古老的蓝/黄双色有轨电车（Ramleh 线）沿滨海与老城穿行，海滨大道（Corniche）靠打车、小巴与步行衔接。",
    apps: "Uber · InDrive · Careem · Google Maps",
    tip: "亚历山大滨海大道沿线打路边黑黄出租车极易绕路加价，一律优先用 Uber；体验百年蓝电车时注意部分车厢为女性专用车厢，上车前看清标识。"
  },
  zanzibar: {
    modeTag: "无地铁·包车/出租+老城步行",
    fareHint: "Dala-dala 500–2,000 TZS · 跨岛出租 $40+",
    pass: "无交通卡，全岛以坦桑尼亚先令（TZS）或美元现金交易为主；石镇内全靠步行，跨岛去南北东海岸海滩须提前约好私家包车。",
    airport: "ZNZ 桑给巴尔机场距石镇（Stone Town）仅 15 分钟车程，官方出租车约 $15–20 美元；直奔北部 Nungwi 或东部 Paje 海滩约 1–1.5 小时（$40–55 美元）。",
    network: "无地铁；石镇窄巷密布严禁汽车通行全靠步行，岛内公路有当地极廉的 Dala-dala 敞篷小卡车/小巴，但拥挤且停靠随意，游客主力为包车/拼车。",
    apps: "Google Maps · Maps.me · WhatsApp（约本地司机）",
    tip: "从达累斯萨拉姆乘 Azam Marine 高速渡轮进出石镇码头（约 2 小时）务必认准官方售票厅，无视码头外拉客黄牛；在桑岛打车上车前必须敲定总价与币种。"
  },
  windhoek: {
    modeTag: "无地铁·网约车+越野自驾门户",
    fareHint: "LEFA 市区 NAD 40–100",
    pass: "无游客友好型公共交通卡；市内短途一律用本地网约车 LEFA / Yango / inDrive 绑卡或现金（纳米比亚元 NAD 与南非兰特 ZAR 1:1 通用）。",
    airport: "WDH 霍齐亚·库塔科国际机场距市区约 42 公里，无公交直达，须提前在 LEFA App 订接机或约酒店/租车行接驳（约 45 分钟，约 NAD 350–450）。",
    network: "无地铁无成体系游客公交；温得和克是纳米比亚红沙漠/埃托沙国家公园自驾大本营，几乎所有深度游客均在此提 4x4 越野车开启环线。",
    apps: "LEFA · Yango · Maps.me · Google Maps",
    tip: "温得和克独立大道周边白天可步行，天黑后切勿独自步行穿行，务必用 LEFA 叫车门到门接送；提越野车前务必仔细检查双备胎与油箱。"
  },
  mauritius: {
    modeTag: "轻轨+环岛公交/包车自驾",
    fareHint: "轻轨 Rs 20–55 · 公交 Rs 25–45",
    pass: "乘 Metro Express 轻轨可在站台自动机买单程纸票或 ME 充值卡；公共巴士一律上车用毛里求斯卢比（MUR）现金向售票员买票。",
    airport: "MRU 西沃萨古尔·拉姆古兰机场距路易港约 45 公里，可乘 198 路公交（约 80 分钟，约 Rs 45），或直接提租车/预付接机赴东西海岸酒店（约 50–70 分钟）。",
    network: "Metro Express 现代轻轨贯通路易港、罗斯希尔至居尔皮普，环岛有密集公共巴士网；但去七色土、鹿岛码头与南部海滩靠右舵自驾或全天包车效率最高。",
    apps: "Google Maps · MauriBus · MoTaxi",
    tip: "毛里求斯公共巴士多于 18:30–19:30 早早收班且周末班次稀疏，住海边度假村若不租车，建议通过酒店或靠谱本地司机预订全天包车（约 Rs 3,000–4,500/天）。"
  },
  philadelphia: {
    modeTag: "地铁+区域铁路+步行老城",
    fareHint: "地铁/公交统一 $2.50",
    pass: "SEPTA 地铁、有轨电车与公交均支持直接拍 Apple Pay / 非接触式银行卡（统一 $2.50，2 小时内免费换乘 2 次），无需特意办 SEPTA Key 卡。",
    airport: "PHL 费城机场乘 SEPTA Airport Line 区域铁路每 30 分钟一班，约 25 分钟直达市中心 30th St / Suburban / Jefferson 站（$6.75，支持拍卡）。",
    network: "十字形核心地铁（南北 B 线、东西 L 线）+ 地下有轨电车 + 密集公交覆盖全城；独立宫、自由钟与博物馆大道之间步行体验极佳。",
    apps: "SEPTA · Transit · Google Maps · Uber",
    tip: "费城 30th Street Station 是美国东北走廊高铁大枢纽（Amtrak 到纽约仅 1.5 小时、华盛顿 1.8 小时）；深夜乘 L 线（蓝线）注意选择靠前车厢。"
  },
  neworleans: {
    modeTag: "百年有轨电车+法语区步行",
    fareHint: "单程 $1.25 · 24h通票 $3",
    pass: "下载 RTA 官方 Le Pass App 买票最省心，单程仅 $1.25、24 小时无限次 Jazzy Pass 仅 $3（通乘全城有轨电车、公交与密西西比河渡轮）。",
    airport: "MSY 机场打出租车进法语区/CBD 实行官方一口价 $36（1–2 人，约 25 分钟）；省钱党可乘 RTA 202 路机场快巴直达市中心（约 40 分钟，仅 $1.25）。",
    network: "无地铁；全美最古老仍在运营的圣查尔斯绿线等 4 条历史有轨电车串联花园街区、运河街与河滨，法语区（French Quarter）全境步行最佳。",
    apps: "Le Pass · Transit · Google Maps · Uber",
    tip: "圣查尔斯绿线老电车无空调且速度极慢（更像观光体验），赶时间请坐公交或打车；狂欢节（Mardi Gras）期间电车大面积停运绕行，全靠步行。"
  },
  lasvegas: {
    modeTag: "大道双层巴+单轨+自驾大环线",
    fareHint: "Deuce 2h票 $6 · 24h票 $8",
    pass: "用 rideRTC App 买 Deuce 公交通票（2 小时 $6、24 小时 $8、3 日 $20），支持全天候畅坐长街与老城；Las Vegas Monorail 单轨需单独购票（$5.50/次）。",
    airport: "LAS 哈里·里德机场距长街（The Strip）仅 10–15 分钟，出租车实行分区固定价（$22–30），也可用 Uber/Lyft 或乘 RTC CX/108 路公交进城。",
    network: "无覆盖全城的地铁；长街主力靠 24 小时 Deuce 双层巴士、东侧单轨电车及赌场间免费轻轨（如 Aria–Bellagio），探索大峡谷/羚羊谷美西环线须在机场租车中心提车。",
    apps: "rideRTC · Uber · Lyft · Google Maps",
    tip: "长街看着酒店紧挨实则尺度巨大（单走两家大酒店常需 15 分钟+），切勿低估步行距离；机场网约车须按指示牌去专属停车楼层上车。"
  },
  honolulu: {
    modeTag: "环岛公交+新轻轨+自驾",
    fareHint: "单程 $3 · 日封顶 $7.50",
    pass: "在威基基 ABC Stores 或超市购 HOLO 交通卡（卡费 $2），乘 TheBus 与 Skyline 轻轨单程 $3（2.5 小时免费换乘），当日刷满 $7.50 自动封顶。",
    airport: "HNL 檀香山机场打车/Uber 到威基基约 25 分钟（$35–50）；乘 TheBus 20 路或 W 线约 50 分钟（仅 $3），但公交严禁携带超出腿部可放尺寸的大号行李箱！",
    network: "全美口碑极佳的 TheBus 环岛公交网覆盖欧胡岛几乎所有海滩与珍珠港，配合高架无人驾驶 Skyline 轻轨（西区线）；深度环岛游北岸与恐龙湾建议租车 1–2 天。",
    apps: "DaBus2 · Transit · HOLO Card · Uber",
    tip: "最大避坑：TheBus 严格执行行李尺寸限制，带 24 寸以上托运行李箱进出机场不要指望坐公交，直接打车或订 Charley's Taxi 固定价接机。"
  },
  banff: {
    modeTag: "无地铁·景区接驳巴+自驾",
    fareHint: "Roam 镇内 $2 · 至露易丝湖 $10",
    pass: "卡尔加里市区用 My Fare App/拍卡（市中心 7th Ave 轻轨免费区）；班夫镇内及去露易丝湖用 Roam Public Transit（Token Transit App 或现金）。",
    airport: "YYC 卡尔加里机场乘 300 路公交进卡尔加里市区（$11.60），或乘 Banff Airporter / Brewster Express 机场大巴约 2 小时直达班夫镇（约 CAD $75–85）；多数游客直接机场租车自驾。",
    network: "班夫国家公园无铁路客运与地铁；旺季强烈依赖 Roam 公交与加拿大公园局（Parks Canada）官方接驳车，自驾+官方摆渡车组合最灵活。",
    apps: "Roam Transit · Token Transit · Parks Canada · Google Maps",
    tip: "铁律提醒：梦莲湖（Moraine Lake）已永久禁止私家车进入！务必提前在 Parks Canada 官网抢订官方接驳车票，或预订 Roam 8X 路+换乘票。"
  },
  cancun: {
    modeTag: "无地铁·酒店区24h公交+大巴",
    fareHint: "R1/R2 统一 12 MXN（约¥4.5）",
    pass: "酒店区 R1/R2 公交一律上车付墨西哥比索（MXN）现金（不收卡，付美元汇率极差）；跨城去图卢姆/奇琴伊察用 ADO App 购长途大巴票。",
    airport: "CUN 坎昆国际机场严禁 Uber 在航站楼接单且现场出租车极贵！经济首选航站楼外 ADO 机场大巴赴市区/卡门海滩（130–250 比索），去酒店区务必提前网订正规接机包车。",
    network: "无地铁；细长 7 字形酒店区全靠 24 小时高频发车的 R1/R2 红色/蓝色公交贯穿，往返坎昆市区、渡轮码头（女人岛）极其方便，远郊玛雅遗址靠 ADO 大巴或玛雅列车（Tren Maya）。",
    apps: "ADO Móvil · Google Maps · DiDi（市区可用）",
    tip: "在酒店区坐 R1/R2 公交几乎每 2 分钟一班且安全便宜，随身多备 10/20 比索小额纸币与硬币；去女人岛（Isla Mujeres）坐 R1 到 Puerto Juárez 码头换 Ultramar 渡轮。"
  },
  guanajuato: {
    modeTag: "山城步行+地下隧道+缆车",
    fareHint: "公交 8–10 MXN · 缆车约 40 MXN",
    pass: "无电子交通卡，市内公交、皮皮拉山观光缆车（Funicular）均需备墨西哥比索现金；往返长途汽车站与木乃伊博物馆可用 Uber。",
    airport: "BJX 巴希奥国际机场距瓜纳华托约 30 公里，可乘 Unebus 机场大巴至长途车站（约 45 分钟，约 80–100 比索），或订机场官方出租车直达老城（约 550–700 比索）。",
    network: "无地铁；老城建于山谷之中、石阶小巷密布且主干道全部修在地下矿道隧道内，核心区完全靠双脚探索，上下皮皮拉观景台可搭缆车或步行台阶。",
    apps: "Uber · Google Maps · Maps.me",
    tip: "由于老城车辆行驶在纵横交错的地下隧道里，GPS 信号在隧道内经常漂移，打 Uber 或步行导航时请尽量在地面广场（如胡亚雷斯剧院门口）定位上下车。"
  },
  lima: {
    modeTag: "BRT快巴为主+网约车",
    fareHint: "Metropolitano S/ 3.20（约¥6）",
    pass: "在站口购 Tarjeta Lima Pass / Metropolitano 卡（卡费 S/ 4.50）充值乘坐专用道 BRT 巴士；跨区或晚间出行首选 Uber/Cabify 绑卡。",
    airport: "LIM 豪尔赫·查韦斯机场无轨道交通，去米拉弗洛雷斯（Miraflores）首选 Airport Express Lima 豪华机场大巴（约 60 分钟，$5–6 美元），或航站楼内官方出租车/Uber。",
    network: "虽有 1 号/2 号地铁线但远离主要游客区；游客最实用的是拥有独立路权的 Metropolitano BRT 专用道大巴，可避开拥堵直连历史中心、米拉弗洛雷斯与巴兰科艺术区。",
    apps: "Uber · Cabify · Moovit · Google Maps",
    tip: "利马早晚高峰全城大堵车且路边无牌出租车存在安全隐患，切勿在街头随意招手打车，务必使用 Uber/Cabify 并核对车牌；赶机场至少预留 1.5 小时车程。"
  },
  lapaz: {
    modeTag: "世界最大城市缆车网",
    fareHint: "缆车单程 Bs 3（约¥3.2）",
    pass: "在任一缆车站购 Mi Teleférico 实体卡（含工本费与余额 Bs 30，换乘别线仅 Bs 2）或直接现金买单程票（Bs 3），高效又观景。",
    airport: "LPB 埃尔阿尔托机场海拔 4,061 米，可乘官方无线电出租车下山进城（30–45 分钟，约 Bs 60–70），轻装旅客也可就近接入银线/紫线/红线缆车凌空俯冲进城！",
    network: "无地下地铁，取而代之的是全球规模最大的 10 条彩色高空城市缆车网（Mi Teleférico），彻底跨越峡谷高差与拥堵，地面辅以干净规范的 PumaKatari 市政巴士。",
    apps: "Mi Teleférico · Google Maps · Yango / Uber",
    tip: "拉巴斯海拔极高且坡度惊人，切勿逞强长距离爬坡步行，善用缆车网代步既防高反又能俯瞰雪山峡谷全景；去乌尤尼盐沼可从长途站乘夜巴（约 9 小时）或飞 UYU 机场。"
  },
  bogota: {
    modeTag: "无地铁·BRT快速公交+网约车",
    fareHint: "TransMilenio 约 COP 3,200（约¥5.5）",
    pass: "在站台售票窗口购 TuLlave 交通卡（工本费 COP 8,000），一卡可多人轮流刷卡乘坐 TransMilenio 红色快速公交与 SITP 蓝色公交。",
    airport: "BOG 埃尔多拉多机场进老城/北区建议直接在航站楼外官方排队点打黄色打表出租车或用 Uber（约 30–50 分钟，COP 35,000–50,000），省钱可乘 K86 接驳车转 BRT。",
    network: "暂无运营地铁（1 号线在建）；核心骨架为全球知名的 TransMilenio 专用道双节快速公交，辅以蓝巴士与上蒙塞拉特山的缆车/齿轮火车。",
    apps: "TransMiApp · Uber · Cabify · Google Maps",
    tip: "波哥大高峰期 TransMilenio 极度拥挤且扒手频发，背包务必背在胸前、手机切勿在门口把玩；夜间及拖大件行李一律用 Uber 或酒店代叫正规出租车。"
  },
  quito: {
    modeTag: "新地铁+BRT快巴+网约车",
    fareHint: "地铁 $0.45 · BRT $0.35",
    pass: "厄瓜多尔通用美元；乘基多地铁可在站口现金购二维码纸票（$0.45）、办 Tarjeta Ciudad 卡或用 Metro de Quito App 扫码进站。",
    airport: "UIO 苏克雷元帅机场距市区约 40 公里，可乘 Aeroservicios 机场快巴至北郊 Bicentenario 站再换乘（约 50 分钟，$8），或直接打 Uber/官方出租车直达酒店（$25–30）。",
    network: "2023 年底开通的基多地铁 1 号线（15 站，34 分钟纵贯南北）直达老城圣弗朗西斯科广场与新城卡罗莱纳公园，彻底改善出行，辅以 Trolebús/Ecovía 专用道快巴。",
    apps: "Metro de Quito · Uber · Google Maps",
    tip: "基多老城坐地铁在 San Francisco 站下车即达核心广场，安全快捷且避开地面堵车；前往赤道纪念碑（Mitad del Mundo）或加拉帕戈斯转机，直接 Uber 最省心。"
  },
  ushuaia: {
    modeTag: "无地铁·小镇步行+公园摆渡车",
    fareHint: "公交约 ARS 800–1,000 · 公园往返约 $20–25",
    pass: "乘市内少量公交需用阿根廷全国通用的 SUBE 卡；镇内步行加出租车/Remís 与景区拼车摆渡车（支持现金或刷卡）是游客主力。",
    airport: "USH 马尔维纳斯群岛机场距市中心仅 5 公里，无公共巴士进航站楼，出站打出租车或 Uber 约 10–15 分钟即达主街（约 $8–12 美元等值）。",
    network: "无地铁；“世界尽头”镇中心沿比格尔海峡展开，圣马丁主街与码头全靠步行即可；去火地岛国家公园与马蒂亚尔冰川在码头/主街附近乘定时小巴拼车往返。",
    apps: "Uber · Google Maps · Maps.me",
    tip: "火地岛国家公园摆渡车通常在上午整点从 Maipú 街与 Fadul 街口发车、下午固定时间接回，买往返票即可；前往南极游轮码头紧邻镇中心，步行可达。"
  },
  cairns: {
    modeTag: "无地铁·50分公交+游船/自驾",
    fareHint: "公交统一 0.5 AUD（约¥2.4）",
    pass: "昆士兰州已推行全网公交统一 50 澳分（AUD $0.50）惠民票价，凯恩斯 Sunbus 上车现金或刷卡买票极廉；但去远郊雨林仍以自驾或一日游接送为主。",
    airport: "CNS 凯恩斯机场距市中心仅 7 公里，航站楼外无直达公交，首选打车或 Uber 约 15 分钟进城（约 AUD $25–30），或乘机场拼车接驳巴士。",
    network: "无地铁；CBD 与滨海大道（Esplanade）步行极佳，出海大堡礁均在 Reef Fleet 码头登船，上库兰达雨林乘观光火车/高空缆车，北去道格拉斯港/丹翠雨林建议租车。",
    apps: "Translink · Uber · Google Maps",
    tip: "绝大多数大堡礁出海船公司与热气球、跳伞项目均提供凯恩斯市区酒店免费或低价门到门接送，住 Esplanade 或码头步行圈最省心。"
  },
  hobart: {
    modeTag: "无地铁·公交+渡轮+环岛自驾",
    fareHint: "公交约 AUD $2–4 · MONA渡轮 $28+",
    pass: "乘 Metro Tasmania 公交可上车刷卡/现金或办 Greencard 享折扣；但游览塔斯马尼亚全岛（摇篮山、酒杯湾、亚瑟港）自驾是绝对主力。",
    airport: "HBA 霍巴特机场乘 SkyBus Hobart Express 约 25 分钟直达市中心（约 AUD $22），或打 Uber/出租车约 20 分钟（AUD $45–55）；自驾旅客直接机场提车。",
    network: "无地铁无客运火车；霍巴特市中心、萨拉曼卡市集与海滨码头适合步行，前往 MONA 美术馆强推从码头乘专属高速渡轮（约 25 分钟），上威灵顿山有观光专线巴。",
    apps: "Metro Tas · Uber · Google Maps",
    tip: "塔斯马尼亚右舵自驾路况良好但夜间野生动物（袋熊、沙袋鼠）频频窜出，强烈建议避免日落后在非市区公路驾驶，并购买全险。"
  },
  tahiti: {
    modeTag: "无地铁·公交+跳岛渡轮/内飞",
    fareHint: "公交 200–400 XPF · 茉莉雅渡轮约 1,200 XPF",
    pass: "无交通卡，Tere Tahiti 公共巴士与出租车以太平洋法郎（XPF）现金为主；帕皮提码头往返茉莉雅岛乘 Aremiti 或 Terevau 高速渡轮（可现场刷卡）。",
    airport: "PPT 法阿国际机场距帕皮提市中心仅 5 公里，打固定价出租车约 15 分钟（2,000–2,500 XPF），步行出机场到主路也可搭 Tere Tahiti 公交。",
    network: "无地铁；帕皮提市区可步行，环大溪地本岛建议租车自驾（公交班次少且周日几乎停运）；去波拉波拉（Bora Bora）等外岛须乘大溪地航空（Air Tahiti）内陆螺旋桨航班。",
    apps: "Air Tahiti · Google Maps · Maps.me",
    tip: "大溪地出租车极贵且夜间（20:00 后）加收高额夜费，且无 Uber；去茉莉雅岛（Moorea）坐渡轮仅 30–45 分钟且班次多，性价比远超内陆机票。"
  },
  wuhan: {
    modeTag: "跨江地铁极密+轮渡+空轨",
    fareHint: "地铁 ¥2–10 · 轮渡 ¥1.5–2",
    pass: "支付宝/微信搜索“武汉地铁乘车码”或“武汉公交乘车码”直接扫码，亦支持 Apple Pay 交通联合卡与武汉通 NFC 刷手机。",
    airport: "WUH 天河国际机场直通地铁 2 号线（约 45–60 分钟达汉口/江汉路，¥7–8）；武汉站、汉口站、武昌站三大高铁站全部无缝衔接地铁（4/2/7 号线）。",
    network: "12 条以上地铁线纵横穿越长江与汉江（覆盖黄鹤楼、东湖、江汉路与光谷），搭配 ¥1.5 的武昌–汉口长江轮渡与光谷悬挂式空轨，公共交通极强。",
    apps: "高德地图 · Metro新时代 · 支付宝/微信乘车码 · 滴滴出行",
    tip: "体验武汉长江轮渡首选“武中线”（武汉关码头↔中华路码头，20 分钟一班仅 ¥1.5，日落时段绝美），切勿在码头被黄牛忽悠买高价观光船票。"
  },
  changsha: {
    modeTag: "地铁+磁浮快线+步行商圈",
    fareHint: "地铁 ¥2–7 · 磁浮 ¥20",
    pass: "支付宝/微信开通“长沙地铁乘车码”或“长沙公交乘车码”即扫即走，亦支持手机 NFC 交通联合卡与湘行一卡通。",
    airport: "CSX 黄花机场可乘地铁 6 号线约 50 分钟直达市中心（¥6–7），或乘长沙磁浮快线 19 分钟直达长沙南站（¥20）再换乘地铁 2/4 号线。",
    network: "地铁 1–6 号线及长株潭城际精准串联五一广场、橘子洲、岳麓山、湖南省博与高铁南站，核心网红商圈高度集中，地铁+步行即可玩转全城。",
    apps: "高德地图 · 长沙地铁 · 支付宝/微信乘车码 · 滴滴出行",
    tip: "节假日五一广场与橘子洲地铁站常实施临时跳站或限流，出游请提前预约橘子洲与湖南省博门票；去橘子洲在地铁 2 号线橘子洲站下车可直接在岛内乘观光小火车。"
  },
  qingdao: {
    modeTag: "看海地铁网+老城步行",
    fareHint: "地铁 ¥2–8 · 公交 ¥1–2",
    pass: "支付宝/微信开通“青岛地铁乘车码”与“青岛公交乘车码”，或用手机 NFC 交通联合卡/琴岛通（刷琴岛通享换乘优惠）。",
    airport: "TAO 胶东国际机场直通地铁 8 号线（约 45 分钟达青岛北站，¥7–8）及济青高铁；青岛站（老城海边）与青岛北站均无缝换乘地铁 1/3 号线。",
    network: "8 条以上地铁线跨胶州湾串联老城栈桥、五四广场、崂山与黄岛，11 号线与 13 号线可一路看山海；八大关与老城红瓦绿树区坡道多适合慢步。",
    apps: "高德地图 · 青岛地铁 · 支付宝/微信乘车码 · 滴滴出行",
    tip: "坐高铁进老城优先买到“青岛站”（出站步行 5 分钟即达栈桥海边）；夏季海滨一线极易堵车，跨区去崂山或金沙滩务必优先坐地铁（4 号线/1 号线）。"
  },
  luoyang: {
    modeTag: "双线地铁+公交/打车",
    fareHint: "地铁 ¥2–5 · 公交 ¥1–2",
    pass: "支付宝/微信开通“洛阳地铁乘车码”或“洛阳公交乘车码”，亦支持全国交通联合 NFC 卡直刷进站。",
    airport: "洛阳龙门高铁站地下直通地铁 2 号线（进市中心/应天门仅 20–30 分钟，且距龙门石窟极近）；LYA 北郊机场无地铁，打车进城约 25 分钟（¥30–40）。",
    network: "十字形 2 条地铁线（1 号线东西向、2 号线南北向）精准覆盖丽景门、洛邑古城、隋唐城遗址与龙门高铁站；去白马寺、老君山需乘公交（56/58 路）或景区直通车。",
    apps: "高德地图 · 洛易行 · 支付宝/微信乘车码 · 滴滴出行",
    tip: "游览龙门石窟直接坐地铁 2 号线到八里堂站或龙门高铁站转短途公交/打车仅 10 分钟；牡丹花会期间老城周边拥堵严重，一律地铁+共享单车最稳。"
  },
  datong: {
    modeTag: "无地铁·旅游公交+打车+电单车",
    fareHint: "公交 ¥1–2 · 市区打车 ¥10–20",
    pass: "支付宝/微信开通“大同公交乘车码”或刷交通联合卡；大同打车起步价低，多人拼车或城内骑共享电单车效率极高。",
    airport: "大同南高铁站距古城约 15–20 分钟车程（乘 31/61 路公交或打车约 ¥20）；DAT 云冈机场距市区约 25 分钟车程，有机场大巴与网约车。",
    network: "无地铁；古城内华严寺、善化寺、九龙壁与城墙全靠步行或共享电单车串联，去云冈石窟可坐 3 路公交直达（约 50 分钟）；去悬空寺/应县木塔强烈建议包车或乘旅游直通车。",
    apps: "高德地图 · 滴滴出行 · 支付宝/微信乘车码",
    tip: "恒山悬空寺与应县木塔距大同市区各约 70–80 公里，公交耗时极长且班次少，2–4 人强烈建议直接约当地正规包车或报纯玩直通车一日串联。"
  },
  quanzhou: {
    modeTag: "无地铁·古城小白车+电单车",
    fareHint: "小白车 ¥2 · 公交 ¥1–2",
    pass: "古城内招手即停的“小白”电动观光车仅 ¥2/人（支持微信/支付宝扫码），全市公交刷“泉州公交乘车码”或交通联合卡。",
    airport: "泉州高铁站距西街古城约 25 分钟（乘 K1/202 路或打车 ¥25–30）；JJN 晋江国际机场距古城约 30 分钟（乘 K602/K603 路或打车 ¥35–45）。",
    network: "无地铁；鲤城古城（开元寺、西街、关岳庙、清净寺）巷弄狭窄，主力靠“小白”观光车、步行与共享电单车；去浔埔村簪花或洛阳桥打网约车约 20–30 分钟。",
    apps: "高德地图 · 滴滴出行 · 泉州公交（查小白） · 支付宝",
    tip: "泉州古城内小巷极多且常有单行限行，切勿自驾开进西街核心区；在路边看到蓝色“小白”空车直接挥手即停，告诉师傅想去哪条街即可。"
  },
  guilin: {
    modeTag: "无地铁·公交+高铁+漓江游船",
    fareHint: "公交 ¥2 · 漓江游船 ¥200+",
    pass: "支付宝/微信开通“桂林公交乘车码”或刷交通联合卡；往返阳朔兴坪古镇/十里画廊则以高铁（桂林→阳朔站）、漓江游船或网约车为主。",
    airport: "KWL 两江国际机场距市区约 45 分钟，乘机场大巴（¥20）或打车约 ¥80–100；高铁优先选“桂林站”（就在市中心，出站即达两江四湖与象鼻山）。",
    network: "无地铁；桂林市区不大，象鼻山、东西巷、靖江王府步行加打车极方便；游览阳朔可在磨盘山/竹江码头乘三星/四星漓江游船顺流而下，阳朔当地租小电驴逛遇龙河最惬意。",
    apps: "高德地图 · 滴滴出行 · 铁路12306 · 支付宝/微信",
    tip: "注意区分“阳朔高铁站”（在兴坪镇，距阳朔西街还有约 45 分钟专线大巴）与桂林市区三站；桂林站最近市区，桂林北/西站进城需多留 25–35 分钟。"
  },
  lijiang: {
    modeTag: "无地铁·古城步行+雪山观光火车",
    fareHint: "公交 ¥1–2 · 雪山101路 ¥15",
    pass: "支付宝/微信刷“丽江公交乘车码”；大研古城与束河古镇内严禁机动车与共享单车进入，全靠石板路步行。",
    airport: "LJG 三义国际机场乘机场大巴（¥20，约 45 分钟）或打车至古城口（约 ¥80–100）；丽江火车站乘 4/18 路公交或打车约 20 分钟达大研古城。",
    network: "无地铁；去玉龙雪山可乘 101 路雪山专线公交（¥15）或体验新开通的玉龙雪山观光火车直达景区，往返束河/白沙古镇及拉市海用网约车极方便。",
    apps: "高德地图 · 滴滴出行 · 丽江旅游集团（抢索道票）",
    tip: "切勿轻信古城口或路边主动搭讪的“20 元拉你去玉龙雪山/拉市海”黑车（多为强制购物套路），一律走 101 路官方公交、雪山观光火车或正规网约车。"
  },
  macau: {
    modeTag: "轻轨+发财车+密集公交",
    fareHint: "公交 MOP 6 · 澳门通 MOP 3",
    pass: "强烈建议在便利店办“澳门通”卡（乘公交半价仅 MOP 3 且享 1 小时内免费换乘，覆盖轻轨与消费）；支付宝/微信乘车码亦可刷公交但按原价 MOP 6 扣费。",
    airport: "MFM 澳门机场无缝接驳澳门轻轨（氹仔线）及各大酒店免费“发财车”，亦可乘 AP1/MT1 公交；港珠澳大桥口岸 24 小时有金巴往返香港（HK$65）。",
    network: "澳门轻轨（氹仔线、横琴线、石排湾线并已跨海延伸至半岛妈阁站）+ 极密集公共巴士 + 免费酒店穿梭巴（发财车）覆盖全境，半岛老城历史区全靠步行。",
    apps: "巴士报站（澳门官方） · 高德地图 · 澳门电召（打车）",
    tip: "善用各大度假村的免费“发财车”往返关闸、机场、码头与路氹城（大多无需住店），但部分线路已要求出示消费/会员凭证，出行前可先用“巴士报站”查好备选公交。"
  },
  yili: {
    modeTag: "无地铁·自驾/包车游草原",
    fareHint: "伊宁公交 ¥1–2 · 景区区间车为主",
    pass: "伊宁市内公交用支付宝/微信乘车码或打网约车；但伊犁河谷各顶级景点间距动辄 100–300 公里，自驾租车或 4–6 人拼越野/商务包车是绝对刚需。",
    airport: "YIN 伊宁机场紧邻市区，打车进城仅 15 分钟（¥15–25）；伊宁火车站有城际动车与夕发朝至旅游卧铺专列直连乌鲁木齐（约 5–9 小时）。",
    network: "无地铁；伊宁市内逛喀赞其、六星街打车或步行即可，但前往赛里木湖、那拉提、喀拉峻、琼库什台、夏塔与独库公路缺乏高频旅游公交，几乎全靠自驾或包车。",
    apps: "高德地图 · 滴滴出行 · 铁路12306 · 游新疆",
    tip: "独库公路与伊昭公路通常仅在 6 月中旬至 9 月底开放且仅限 7 座及以下小客车通行，出发前务必查交警实时路况；旺季伊宁租车与那拉提自驾票需提前半月锁定。"
  },
  jingdezhen: {
    modeTag: "无地铁·共享电单车+网约车",
    fareHint: "公交 ¥2 · 市区打车 ¥10–25",
    pass: "支付宝/微信开通“景德镇公交乘车码”或刷交通联合卡；市区核心景点与市集间骑共享电单车（美团/哈啰/青桔）或打网约车最丝滑。",
    airport: "景德镇北高铁站距陶溪川、御窑博物馆仅 15–20 分钟车程（打车约 ¥18–25 或乘 903/K1 路公交）；JDZ 罗家机场打车进城约 20 分钟。",
    network: "无地铁；市区陶溪川、雕塑瓷厂、御窑厂、中国陶瓷博物馆与三宝村相对集中，打车加共享电单车即可串联；去瑶里古镇或寒溪村需打顺风车、包车或乘乡村班车。",
    apps: "高德地图 · 滴滴出行 · 美团/哈啰（电单车）",
    tip: "三宝村呈狭长山谷状且仅有一条双向两车道，节假日极易堵车，去三宝村逛窑厂与咖啡馆强烈建议骑共享电单车进去，比开车快得多且随时停靠。"
  },
  hiroshima: {
    modeTag: "日本最大有轨电车网+渡轮",
    fareHint: "电车统一 ¥240 · 1日券 ¥700",
    pass: "广岛电铁（广电）与公交全面支持 Suica/ICOCA/PASMO（含 Apple 钱包），市区电车实行均一票价 ¥240；一日多乘可买电子通票 MOBIRY DAYS 或电车+宫岛渡轮联票。",
    airport: "HIJ 广岛机场位于山中距市区约 50 公里且无轨道交通，须乘机场利木津大巴直达广岛站/巴士中心（约 45–55 分钟，¥1,450）；山阳新干线直达广岛站最方便。",
    network: "拥有全日本规模最大的有轨电车网络（广岛电铁，含部分历史老车），搭配 Astram 新交通线与 JR 山阳本线；去宫岛（严岛神社）乘 JR 至宫岛口站换 JR 西日本渡轮（仅 10 分钟）。",
    apps: "Google Maps · 换乘案内 · MOBIRY DAYS",
    tip: "去宫岛务必优先坐 JR 电车（约 28 分钟）比坐 2 号有轨电车（约 70 分钟）快一倍以上；若持 JR Pass，JR 宫岛口至宫岛的 JR 西日本渡轮也免费包含（需另付 ¥100 宫岛访问税）。"
  },
  nagasaki: {
    modeTag: "复古有轨电车+坡道步行+缆车",
    fareHint: "电车统一 ¥150 · 1日券 ¥600",
    pass: "长崎路面电车全线仅 ¥150 均一价，直接支持 Suica/ICOCA 及 Visa/JCB 非接触信用卡拍卡上下车！当日坐满 4 次即可在 App/车站买 ¥600 电子 1 日券。",
    airport: "NGS 长崎机场建在大村湾海岛上，乘机场利木津大巴约 43 分钟直达长崎站（¥1,200）；从福冈博多可乘接力海鸥号+西九州新干线约 1.5 小时直达长崎站。",
    network: "无地铁；5 条色彩鲜明的百年路面电车几乎串联和平公园、大浦天主堂、哥拉巴园、新地中华街与眼镜桥等全部精华景点，上稻佐山看百万夜景乘巴士转缆车。",
    apps: "Google Maps · 换乘案内 · my route（买电车1日券）",
    tip: "长崎电车实行“后门上车、前门下车付款”，用 Suica 或非接触信用卡时上下车均需刷卡；长崎山城台阶极多，哥拉巴园建议从上方斜行电梯入口进入、自上而下逛更省力。"
  },
  hakone: {
    modeTag: "登山电车+缆车+海贼船环线",
    fareHint: "箱根周游券 2日 ¥5,000起",
    pass: "来箱根必买“箱根周游券”（Hakone Freepass，分小田原出发 2 日 ¥5,000 / 新宿出发 2 日 ¥6,100），无限次畅坐登山电车、登山缆车、大涌谷空中缆车、芦之湖海贼船与箱根登山巴士！",
    airport: "无机场；从东京新宿乘小田急“浪漫特快”（Romancecar，需加购特快券）约 85 分钟直达箱根汤本，或乘东海道新干线 35 分钟达小田原站再换乘箱根登山电车。",
    network: "无地铁；专为观光设计的海陆空立体环线交通（电车→强罗缆车→大涌谷空中缆车→芦之湖海贼船→元箱根巴士回汤本）无缝衔接，全程几乎无需打车。",
    apps: "EMot（官方电子周游券） · Google Maps · 换乘案内",
    tip: "遇到大风或火山瓦斯超标时大涌谷空中缆车可能临时停运并改由替代巴士接驳，出行当天先查官网运行状态；箱根汤本站提供“行李托运服务”，可把大箱子直接寄到当晚温泉旅馆轻装环游。"
  },
  gyeongju: {
    modeTag: "无地铁·古都公交+骑行/步行",
    fareHint: "公交 ₩1,500 · 租单车约 ₩10,000/天",
    pass: "使用韩国通用的 T-money / Cashbee / WOWPASS 卡刷公交（30 分钟内免费换乘），市内公交多为无现金化趋势，务必提前充好交通卡。",
    airport: "无民航机场（最近为釜山金海机场 PUS，有机场直达大巴约 70 分钟）；KTX/SRT 高铁直达“庆州站”（原新庆州站，距市区约 25 分钟，乘 50/51/70/700 路公交或打车进城）。",
    network: "无地铁；皇理团路、大陵苑、瞻星台与东宫月池高度集中，步行或租自行车/电动滑板车最惬意；去佛国寺、石窟庵与普门湖从市区乘 10 路或 11 路循环公交即可。",
    apps: "Naver Map · KakaoMap · Kakao T（打车）",
    tip: "切记韩国禁用 Google Maps 导航，全程用 Naver Map 查庆州公交实时发车；佛国寺往返石窟庵的 12 路盘山公交每小时仅约 1 班，上山后务必先拍好返程时刻表。"
  },
  malacca: {
    modeTag: "无地铁·古城步行+Grab网约车",
    fareHint: "Grab 市区 MYR 6–15（约¥10–25）",
    pass: "无需交通卡，马六甲老城外出行几乎全靠 Grab App（支持绑信用卡、支付宝或马币现金），票价透明极便宜。",
    airport: "无常态国际商业航班亦无火车进市区；从吉隆坡 KLIA/KLIA2 机场或 TBS 巴士总站乘长途大巴约 2–2.5 小时至 Melaka Sentral 车站（约 MYR 15–25），再打 Grab 15 分钟（MYR 10–15）进鸡场街。",
    network: "无地铁；红屋荷兰广场、鸡场街、圣保罗山与马六甲河畔高度集中，全靠步行即可；去海峡清真寺看日落或往返长途车站直接叫 Grab 最快捷。",
    apps: "Grab · RedBus（订城际大巴） · Google Maps",
    tip: "周五至周日鸡场街夜市实行步行封路，晚间周边极易堵车，建议把 Grab 定位设在鸡场街外围大路或红屋旁；去海峡清真寺日落散场时打车难，建议提前一点叫车或约司机稍等。"
  },
  kotakinabalu: {
    modeTag: "无地铁·Grab网约车+跳岛快艇",
    fareHint: "Grab 市区 MYR 5–15（约¥8–25）",
    pass: "无需交通卡，全城打车高度依赖 Grab App（极便宜，市区内常仅 ¥10 左右），支持绑定国际卡、支付宝或马币现金。",
    airport: "BKI 亚庇国际机场紧邻市区，出站叫 Grab 到加雅街、丹绒亚路海滩或海滨酒店仅 15–20 分钟（MYR 12–20）；去仙本那须飞斗湖机场（TWU，约 55 分钟）再乘 1.5 小时接驳车。",
    network: "无地铁；亚庇市区加雅街、菲律宾市场与海滨栈道可步行，去水上清真寺、沙巴大学与丹绒亚路看日落全靠 Grab；跳岛东姑阿都拉曼公园在哲斯顿码头（Jesselton Point）买船票出发。",
    apps: "Grab · Google Maps · AirAsia MOVE（查内陆航班）",
    tip: "丹绒亚路海滩日落散场时（约 18:45–19:30）Grab 叫车排队极长且动态溢价，建议往海滩外侧主干道多走 300 米再叫车，或顺路在周边吃晚饭错峰返程。"
  },
};

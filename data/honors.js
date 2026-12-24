// Meridian Atlas · 全球城市与景点权威称号及真实榜单荣誉库
// 严格遵循真实可核查原则：每条外部排名均标注权威机构与年份（Euromonitor 2024 / Lonely Planet 2nd Ed. / UNESCO / New7Wonders / The Art Newspaper / 国务院名城）

export const CITY_HONORS = {
  // === Euromonitor 2024 全球百大旅游目的地城市 Top 20（已核实）+ 权威国际称号 ===
  paris: [
    { badge: "Euromonitor 全球百大旅游城市 第1名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·塞纳河畔", kind: "unesco", source: "UNESCO 1991" },
    { badge: "世界艺术与时尚之都", kind: "city_title", source: "国际公认文化称号" }
  ],
  madrid: [
    { badge: "Euromonitor 全球百大旅游城市 第2名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·普拉多光之大道", kind: "unesco", source: "UNESCO 2021" }
  ],
  tokyo: [
    { badge: "Euromonitor 全球百大旅游城市 第3名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "全球米其林星级餐厅最多城市", kind: "city_title", source: "Michelin Guide" }
  ],
  rome: [
    { badge: "Euromonitor 全球百大旅游城市 第4名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·罗马历史中心", kind: "unesco", source: "UNESCO 1980" },
    { badge: "永恒之城 · 世界四大古都", kind: "city_title", source: "历史文化称号" }
  ],
  milan: [
    { badge: "Euromonitor 全球百大旅游城市 第5名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 文学之都", kind: "unesco", source: "UNESCO 创意城市网络" }
  ],
  newyork: [
    { badge: "Euromonitor 全球百大旅游城市 第6名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·自由女神像", kind: "unesco", source: "UNESCO 1984" }
  ],
  amsterdam: [
    { badge: "Euromonitor 全球百大旅游城市 第7名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·十七世纪运河环", kind: "unesco", source: "UNESCO 2010" }
  ],
  sydney: [
    { badge: "Euromonitor 全球百大旅游城市 第8名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·悉尼歌剧院", kind: "unesco", source: "UNESCO 2007" }
  ],
  singapore: [
    { badge: "Euromonitor 全球百大旅游城市 第9名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 设计之都", kind: "unesco", source: "UNESCO 创意城市网络" }
  ],
  barcelona: [
    { badge: "Euromonitor 全球百大旅游城市 第10名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 文学之都 · 高迪建筑遗产之城", kind: "unesco", source: "UNESCO 1984 / 2015" }
  ],
  taipei: [
    { badge: "Euromonitor 全球百大旅游城市 第11名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "世界设计之都 (2016)", kind: "city_title", source: "WDO 世界设计组织" }
  ],
  seoul: [
    { badge: "Euromonitor 全球百大旅游城市 第12名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 设计之都", kind: "unesco", source: "UNESCO 创意城市网络" }
  ],
  london: [
    { badge: "Euromonitor 全球百大旅游城市 第13名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "坐拥 4 项 UNESCO 世界文化遗产", kind: "unesco", source: "UNESCO" }
  ],
  dubai: [
    { badge: "Euromonitor 全球百大旅游城市 第14名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 设计之都", kind: "unesco", source: "UNESCO 创意城市网络" }
  ],
  berlin: [
    { badge: "Euromonitor 全球百大旅游城市 第15名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 设计之都 · 博物馆岛遗产城", kind: "unesco", source: "UNESCO 1999 / 2005" }
  ],
  osaka: [
    { badge: "Euromonitor 全球百大旅游城市 第16名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "日本“天下厨房”美食之都", kind: "city_title", source: "历史文化称号" }
  ],
  bangkok: [
    { badge: "Euromonitor 全球百大旅游城市 第17名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "全球国际入境游客人次 第1名", kind: "rank", source: "Euromonitor 2024 国际客流榜" },
    { badge: "UNESCO 设计之都", kind: "unesco", source: "UNESCO 创意城市网络" }
  ],
  losangeles: [
    { badge: "Euromonitor 全球百大旅游城市 第18名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "世界电影工业之都", kind: "city_title", source: "文化产业称号" }
  ],
  istanbul: [
    { badge: "Euromonitor 全球百大旅游城市 第19名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 世界文化遗产·伊斯坦布尔历史区", kind: "unesco", source: "UNESCO 1985" },
    { badge: "UNESCO 设计之都 · 跨欧亚帝国古都", kind: "city_title", source: "UNESCO 创意城市网络" }
  ],
  melbourne: [
    { badge: "Euromonitor 全球百大旅游城市 第20名", kind: "rank", source: "Euromonitor International 2024" },
    { badge: "UNESCO 文学之都", kind: "unesco", source: "UNESCO 创意城市网络" }
  ],

  // === 全球历史文明名城 / UNESCO 遗产城 / 中国首批历史文化名城 ===
  nanjing: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界文学之都（中国唯一）", kind: "unesco", source: "UNESCO 2019" },
    { badge: "中国四大古都 · 六朝古都", kind: "city_title", source: "历史文化称号" }
  ],
  beijing: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "全球拥有 UNESCO 世界遗产最多城市（8 项）", kind: "unesco", source: "UNESCO（含2024中轴线）" },
    { badge: "UNESCO 设计之都 · 全球唯一双奥之城", kind: "city_title", source: "UNESCO / IOC" }
  ],
  xian: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "世界四大文明古都 · 十三朝古都", kind: "city_title", source: "历史文化称号" },
    { badge: "UNESCO 丝绸之路东方起点", kind: "unesco", source: "UNESCO 2014" }
  ],
  guangzhou: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "海上丝绸之路千年商都", kind: "city_title", source: "历史文化称号" }
  ],
  shanghai: [
    { badge: "国家历史文化名城", kind: "city_title", source: "国务院 1986 年" },
    { badge: "UNESCO 设计之都", kind: "unesco", source: "UNESCO 2010" }
  ],
  hangzhou: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "坐拥 3 项 UNESCO 世界文化遗产（西湖/大运河/良渚）", kind: "unesco", source: "UNESCO" },
    { badge: "UNESCO 工艺与民间艺术之都", kind: "city_title", source: "UNESCO 创意城市网络" }
  ],
  suzhou: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界文化遗产·苏州古典园林", kind: "unesco", source: "UNESCO 1997" },
    { badge: "UNESCO 工艺与民间艺术之都", kind: "city_title", source: "UNESCO 创意城市网络" }
  ],
  chengdu: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界美食之都（亚洲首个）", kind: "unesco", source: "UNESCO 2010" }
  ],
  luoyang: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "十三朝古都 · 3 项 UNESCO 遗产地", kind: "unesco", source: "龙门石窟/大运河/丝绸之路" }
  ],
  quanzhou: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界文化遗产·宋元中国的世界海洋商贸中心", kind: "unesco", source: "UNESCO 2021" }
  ],
  lhasa: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界文化遗产·布达拉宫历史建筑群", kind: "unesco", source: "UNESCO 1994" }
  ],
  dunhuang: [
    { badge: "国家历史文化名城", kind: "city_title", source: "国务院 1986 年" },
    { badge: "UNESCO 首批中国世界文化遗产·莫高窟", kind: "unesco", source: "UNESCO 1987" }
  ],
  lijiang: [
    { badge: "国家历史文化名城", kind: "city_title", source: "国务院 1986 年" },
    { badge: "UNESCO 世界文化遗产·丽江古城", kind: "unesco", source: "UNESCO 1997" }
  ],
  macau: [
    { badge: "UNESCO 世界文化遗产·澳门历史城区", kind: "unesco", source: "UNESCO 2005" },
    { badge: "UNESCO 世界美食之都", kind: "unesco", source: "UNESCO 2017" }
  ],
  yangzhou: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界美食之都", kind: "unesco", source: "UNESCO 2019" }
  ],
  jingdezhen: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 工艺与民间艺术之都 · 千年瓷都", kind: "unesco", source: "UNESCO 2014" }
  ],
  datong: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界文化遗产·云冈石窟", kind: "unesco", source: "UNESCO 2001" }
  ],
  changsha: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界媒体艺术之都（中国唯一）", kind: "unesco", source: "UNESCO 2017" }
  ],
  guilin: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" },
    { badge: "UNESCO 世界自然遗产·中国南方喀斯特", kind: "unesco", source: "UNESCO 2014" }
  ],
  dali: [
    { badge: "中国首批国家历史文化名城", kind: "city_title", source: "国务院 1982 年首批 24 城" }
  ],
  kyoto: [
    { badge: "UNESCO 世界文化遗产·古京都历史建筑（17处）", kind: "unesco", source: "UNESCO 1994" },
    { badge: "日本千年古都", kind: "city_title", source: "历史文化称号" }
  ],
  athens: [
    { badge: "世界四大文明古都 · 西方民主发源地", kind: "city_title", source: "历史文化称号" },
    { badge: "UNESCO 世界文化遗产·雅典卫城", kind: "unesco", source: "UNESCO 1987" },
    { badge: "首届欧洲文化之都 (1985)", kind: "city_title", source: "欧盟" }
  ],
  cairo: [
    { badge: "世界四大文明古都", kind: "city_title", source: "历史文化称号" },
    { badge: "UNESCO 世界文化遗产·历史开罗与孟菲斯金字塔群", kind: "unesco", source: "UNESCO 1979" }
  ],
  florence: [
    { badge: "UNESCO 世界文化遗产·佛罗伦萨历史中心", kind: "unesco", source: "UNESCO 1982" },
    { badge: "欧洲文艺复兴摇篮", kind: "city_title", source: "历史文化称号" }
  ],
  venice: [
    { badge: "UNESCO 世界文化遗产·威尼斯及其泻湖", kind: "unesco", source: "UNESCO 1987" },
    { badge: "亚得里亚海女王 · 世界双年展之都", kind: "city_title", source: "历史文化称号" }
  ],
  vienna: [
    { badge: "UNESCO 世界文化遗产·维也纳历史中心与美泉宫", kind: "unesco", source: "UNESCO 1996 / 2001" },
    { badge: "世界古典音乐之都 · 全球最宜居城市榜首常客", kind: "rank", source: "EIU 全球宜居指数 2022–2024 连续第1" }
  ],
  prague: [
    { badge: "UNESCO 世界文化遗产·布拉格历史中心", kind: "unesco", source: "UNESCO 1992" },
    { badge: "UNESCO 文学之都 · 百塔之城", kind: "unesco", source: "UNESCO 2014" }
  ],
  edinburgh: [
    { badge: "全球首个 UNESCO 世界文学之都", kind: "unesco", source: "UNESCO 2004" },
    { badge: "UNESCO 世界文化遗产·爱丁堡老城与新城", kind: "unesco", source: "UNESCO 1995" }
  ],
  krakow: [
    { badge: "UNESCO 全球首批12处世界文化遗产之一", kind: "unesco", source: "UNESCO 1978 首批" },
    { badge: "UNESCO 文学之都", kind: "unesco", source: "UNESCO 2013" }
  ],
  quito: [
    { badge: "UNESCO 全球首批12处世界文化遗产之一", kind: "unesco", source: "UNESCO 1978 首批" }
  ],
  galapagos: [
    { badge: "Lonely Planet 终极旅行清单 全球第2名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "UNESCO 全球第1号世界自然遗产", kind: "unesco", source: "UNESCO 1978 首批" }
  ],
  petra: [
    { badge: "Lonely Planet 终极旅行清单 全球第1名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "世界新七大奇迹之一", kind: "wonder", source: "New7Wonders 2007" },
    { badge: "UNESCO 世界文化遗产", kind: "unesco", source: "UNESCO 1985" }
  ],
  uluru: [
    { badge: "Lonely Planet 终极旅行清单 全球第3名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "UNESCO 世界文化与自然双遗产", kind: "unesco", source: "UNESCO 1987 / 1994" }
  ],
  siemreap: [
    { badge: "Lonely Planet 终极旅行清单 全球第8名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "UNESCO 世界文化遗产·吴哥古迹", kind: "unesco", source: "UNESCO 1992" }
  ],
  uyuni: [
    { badge: "Lonely Planet 终极旅行清单 全球第9名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "世界最大盐沼（天空之镜）", kind: "wonder", source: "自然地理之最" }
  ],
  iguazu: [
    { badge: "Lonely Planet 终极旅行清单 全球第7名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "世界新七大自然奇观之一", kind: "wonder", source: "New7Wonders of Nature 2011" },
    { badge: "UNESCO 世界自然遗产", kind: "unesco", source: "UNESCO 1984 / 1986" }
  ],
  ljubljana: [
    { badge: "UNESCO 文学之都", kind: "unesco", source: "UNESCO 2015" },
    { badge: "布莱德湖：Lonely Planet 终极旅行清单 全球第6名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." }
  ],
  pokhara: [
    { badge: "安纳普尔纳大环线：Lonely Planet 终极旅行清单 全球第10名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." }
  ],
  cusco: [
    { badge: "马丘比丘：世界新七大奇迹 & UNESCO 双遗产", kind: "wonder", source: "New7Wonders 2007 / UNESCO 1983" },
    { badge: "印加帝国古都 · UNESCO 世界遗产城", kind: "unesco", source: "UNESCO 1983" }
  ],
  rio: [
    { badge: "救世基督像：世界新七大奇迹之一", kind: "wonder", source: "New7Wonders 2007" },
    { badge: "UNESCO 世界文化遗产·山海之间的卡里奥卡景观", kind: "unesco", source: "UNESCO 2012" }
  ],
  samarkand: [
    { badge: "UNESCO 世界文化遗产·文明十字路口", kind: "unesco", source: "UNESCO 2001" }
  ],
  dubrovnik: [
    { badge: "UNESCO 世界文化遗产·亚得里亚海明珠", kind: "unesco", source: "UNESCO 1979" }
  ],
  laconia_sparta: [
    { badge: "古希腊城邦双雄 · 拉科尼亚历史中心", kind: "city_title", source: "古典文明史" }
  ],
  mystras: [
    { badge: "UNESCO 世界文化遗产·米斯特拉斯拜占庭废墟王城", kind: "unesco", source: "UNESCO 1989" },
    { badge: "拜占庭末代皇帝加冕圣城", kind: "city_title", source: "莫雷亚专制国古都" }
  ],
  argolis_mycenae: [
    { badge: "UNESCO 世界文化遗产·迈锡尼青铜文明王都", kind: "unesco", source: "UNESCO 1999" }
  ],
  epidaurus: [
    { badge: "UNESCO 世界文化遗产·阿斯克勒庇俄斯圣域", kind: "unesco", source: "UNESCO 1988" }
  ],
  yellowstone: [
    { badge: "Lonely Planet 终极旅行清单 全球第5名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
    { badge: "世界首座国家公园 (1872) · UNESCO 首批遗产", kind: "unesco", source: "UNESCO 1978 首批" }
  ],
  bled: [
    { badge: "Lonely Planet 终极旅行清单 全球第6名", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." }
  ],
  lalibela: [
    { badge: "UNESCO 全球首批12处世界文化遗产之一", kind: "unesco", source: "UNESCO 1978 首批" }
  ],
  chichenitza: [
    { badge: "世界新七大奇迹之一", kind: "wonder", source: "New7Wonders 2007" },
    { badge: "UNESCO 世界文化遗产·奇琴伊察古城", kind: "unesco", source: "UNESCO 1988" }
  ],
  hoian: [
    { badge: "UNESCO 世界文化遗产·会安古镇", kind: "unesco", source: "UNESCO 1999" }
  ],
  pingyao: [
    { badge: "UNESCO 世界文化遗产·平遥古城", kind: "unesco", source: "UNESCO 1997" },
    { badge: "国家历史文化名城 · 中国晋商金融发源地", kind: "city_title", source: "国务院 1986 年" }
  ],
  khiva: [
    { badge: "UNESCO 世界文化遗产·伊钦卡拉内城", kind: "unesco", source: "UNESCO 1990" }
  ],
  miyajima: [
    { badge: "日本三景之一 · UNESCO 世界文化遗产", kind: "unesco", source: "UNESCO 1996" }
  ],
  pamukkale: [
    { badge: "UNESCO 世界文化与自然双遗产", kind: "unesco", source: "UNESCO 1988" }
  ],
  tekapo: [
    { badge: "奥拉基麦肯齐国际黄金级暗夜星空保护区", kind: "city_title", source: "IDA 国际暗夜协会" }
  ],
  rila: [
    { badge: "UNESCO 世界文化遗产·里拉修道院", kind: "unesco", source: "UNESCO 1983" }
  ],
  baalbek_city: [
    { badge: "UNESCO 世界文化遗产·巴勒贝克巨石神庙群", kind: "unesco", source: "UNESCO 1984" }
  ],
  valdorcia: [
    { badge: "UNESCO 世界文化景观遗产·瓦尔多尔恰", kind: "unesco", source: "UNESCO 2004" }
  ],
  delos: [
    { badge: "UNESCO 世界文化遗产·古希腊阿波罗圣岛", kind: "unesco", source: "UNESCO 1990" }
  ],
  gjirokaster: [
    { badge: "UNESCO 世界文化遗产·奥斯曼石头城", kind: "unesco", source: "UNESCO 2005" }
  ],
  cartagena: [
    { badge: "UNESCO 世界文化遗产·加勒比殖民要塞城", kind: "unesco", source: "UNESCO 1984" }
  ],
  avignon: [
    { badge: "UNESCO 世界文化遗产·教皇宫历史中心", kind: "unesco", source: "UNESCO 1995" }
  ],
  bern: [
    { badge: "UNESCO 世界文化遗产·伯尔尼老城", kind: "unesco", source: "UNESCO 1983" }
  ],
  brussels: [
    { badge: "UNESCO 世界文化遗产·布鲁塞尔大广场", kind: "unesco", source: "UNESCO 1998" }
  ],
  olympia: [
    { badge: "UNESCO 世界文化遗产 · 古代奥林匹克发源地", kind: "unesco", source: "UNESCO 1989" }
  ],
  delphi: [
    { badge: "UNESCO 世界文化遗产 · 古希腊“世界肚脐”", kind: "unesco", source: "UNESCO 1987" }
  ],
  meteora: [
    { badge: "UNESCO 世界文化与自然双遗产", kind: "unesco", source: "UNESCO 1988" }
  ],
  capetown: [
    { badge: "桌山：世界新七大自然奇观之一", kind: "wonder", source: "New7Wonders of Nature 2011" },
    { badge: "UNESCO 设计之都", kind: "unesco", source: "UNESCO 2017" }
  ],
  halong: [
    { badge: "世界新七大自然奇观之一", kind: "wonder", source: "New7Wonders of Nature 2011" },
    { badge: "UNESCO 世界自然遗产", kind: "unesco", source: "UNESCO 1994" }
  ],
  jeju: [
    { badge: "世界新七大自然奇观之一", kind: "wonder", source: "New7Wonders of Nature 2011" },
    { badge: "UNESCO 世界自然遗产·火山岛与熔岩管", kind: "unesco", source: "UNESCO 2007" }
  ],
  christchurch: [
    { badge: "奥拉基麦肯齐国际黄金级暗夜星空保护区", kind: "city_title", source: "IDA 国际暗夜协会" }
  ],
  salzburg: [
    { badge: "UNESCO 世界文化遗产 · 莫扎特故乡", kind: "unesco", source: "UNESCO 1996" }
  ],
  bologna: [
    { badge: "UNESCO 世界音乐之都 · 欧洲最古老大学城(1088)", kind: "unesco", source: "UNESCO 2006" }
  ],
  seville: [
    { badge: "UNESCO 全球首个音乐之都", kind: "unesco", source: "UNESCO 2006" }
  ],
  granada: [
    { badge: "UNESCO 文学之都 · 阿尔罕布拉宫遗产城", kind: "unesco", source: "UNESCO 1984 / 2014" }
  ],
  cordoba: [
    { badge: "全球罕见 4 项 UNESCO 世界遗产城市", kind: "unesco", source: "UNESCO" }
  ],
  siena: [
    { badge: "UNESCO 世界文化遗产·锡耶纳历史中心", kind: "unesco", source: "UNESCO 1995" }
  ],
  cinqueterre: [
    { badge: "UNESCO 世界文化遗产·五渔村海岸景观", kind: "unesco", source: "UNESCO 1997" }
  ],
  tallinn: [
    { badge: "UNESCO 世界音乐之都 & 中世纪老城世界遗产", kind: "unesco", source: "UNESCO 1997 / 2021" }
  ],
  budapest: [
    { badge: "UNESCO 世界文化遗产·多瑙河岸与布达城堡", kind: "unesco", source: "UNESCO 1987" }
  ],
  jerusalem: [
    { badge: "UNESCO 世界文化遗产·三教圣城", kind: "unesco", source: "UNESCO 1981" }
  ],
  agra: [
    { badge: "泰姬陵：世界新七大奇迹之一", kind: "wonder", source: "New7Wonders 2007" },
    { badge: "坐拥 3 项 UNESCO 世界文化遗产", kind: "unesco", source: "UNESCO 1983 / 1986" }
  ],
  saltlakecity: [
    { badge: "黄石国家公园：全球首个国家公园 & Lonely Planet 第5名", kind: "rank", source: "UNESCO 1978 / Lonely Planet 2nd Ed." }
  ],
  huangshan: [
    { badge: "UNESCO 世界文化与自然双遗产·黄山", kind: "unesco", source: "UNESCO 1990" },
    { badge: "UNESCO 世界文化遗产·皖南古村落西递宏村", kind: "unesco", source: "UNESCO 2000" }
  ],
  zhangjiajie: [
    { badge: "UNESCO 世界自然遗产·武陵源风景名胜区", kind: "unesco", source: "UNESCO 1992" }
  ],
  shenyang: [
    { badge: "UNESCO 世界文化遗产·沈阳故宫与清昭陵福陵", kind: "unesco", source: "UNESCO 2004" }
  ],
  shaoxing: [
    { badge: "国家首批24座历史文化名城之一", kind: "city_title", source: "国务院 1982 年首批" }
  ],
  kaifeng: [
    { badge: "国家首批24座历史文化名城之一 · 八朝古都", kind: "city_title", source: "国务院 1982 年首批" }
  ],
  kunming: [
    { badge: "国家首批24座历史文化名城 · 中国南方喀斯特石林", kind: "unesco", source: "国务院 1982 / UNESCO 2007" }
  ],
  chaozhou: [
    { badge: "UNESCO 世界美食之都", kind: "unesco", source: "UNESCO 2023" }
  ],
  foshan: [
    { badge: "顺德：UNESCO 世界美食之都", kind: "unesco", source: "UNESCO 2014" }
  ],
  nikko: [
    { badge: "UNESCO 世界文化遗产·日光的社寺", kind: "unesco", source: "UNESCO 1999" }
  ],
  jeonju: [
    { badge: "UNESCO 世界美食之都", kind: "unesco", source: "UNESCO 2012" }
  ],
  toledo: [
    { badge: "UNESCO 世界文化遗产·托莱多历史古城", kind: "unesco", source: "UNESCO 1986" }
  ],
  segovia: [
    { badge: "UNESCO 世界文化遗产·塞戈维亚古城及输水道", kind: "unesco", source: "UNESCO 1985" }
  ],
  salamanca: [
    { badge: "UNESCO 世界文化遗产·萨拉曼卡古城", kind: "unesco", source: "UNESCO 1988" }
  ],
  santiago_compostela: [
    { badge: "UNESCO 世界文化遗产·朝圣之路圣地亚哥古城", kind: "unesco", source: "UNESCO 1985" }
  ],
  coimbra: [
    { badge: "UNESCO 世界文化遗产·科英布拉大学", kind: "unesco", source: "UNESCO 2013" }
  ],
  sintra: [
    { badge: "UNESCO 世界文化景观遗产·辛特拉", kind: "unesco", source: "UNESCO 1995" }
  ],
  carcassonne: [
    { badge: "UNESCO 世界文化遗产·卡尔卡松历史要塞城", kind: "unesco", source: "UNESCO 1997" }
  ],
  ravenna: [
    { badge: "8处 UNESCO 世界文化遗产·早期基督教马赛克古迹", kind: "unesco", source: "UNESCO 1996" }
  ],
  matera: [
    { badge: "UNESCO 世界文化遗产·马泰拉萨西石窟 · 2019欧洲文化之都", kind: "unesco", source: "UNESCO 1993" }
  ],
  assisi: [
    { badge: "UNESCO 世界文化遗产·圣方济各大教堂与阿西西", kind: "unesco", source: "UNESCO 2000" }
  ],
  padua: [
    { badge: "双项 UNESCO 世界遗产（乔托14世纪壁画 & 1545植物园）", kind: "unesco", source: "UNESCO 1997 / 2021" }
  ],
  bamberg: [
    { badge: "UNESCO 世界文化遗产·班贝格老城", kind: "unesco", source: "UNESCO 1993" }
  ],
  weimar: [
    { badge: "双项 UNESCO 世界遗产（古典魏玛 & 包豪斯发源地）", kind: "unesco", source: "UNESCO 1996 / 1998" }
  ],
  ghent: [
    { badge: "UNESCO 世界音乐之都 · 佛兰德斯钟楼世界遗产", kind: "unesco", source: "UNESCO 1999 / 2009" }
  ],
  graz: [
    { badge: "UNESCO 世界文化遗产·格拉茨历史中心 & 设计之都", kind: "unesco", source: "UNESCO 1999 / 2011" }
  ],
  hallstatt: [
    { badge: "UNESCO 世界文化遗产·哈尔施塔特-达赫斯坦文化景观", kind: "unesco", source: "UNESCO 1997" }
  ],
  ayutthaya: [
    { badge: "UNESCO 世界文化遗产·大城历史古城", kind: "unesco", source: "UNESCO 1991" }
  ],
  sukhothai: [
    { badge: "UNESCO 世界文化遗产·素可泰历史古城", kind: "unesco", source: "UNESCO 1991" }
  ],
  hue: [
    { badge: "UNESCO 世界文化遗产·顺化古迹建筑群", kind: "unesco", source: "UNESCO 1993" }
  ],
  galle: [
    { badge: "UNESCO 世界文化遗产·加勒古城及其要塞", kind: "unesco", source: "UNESCO 1988" }
  ],
  jaisalmer: [
    { badge: "UNESCO 世界文化遗产·拉贾斯坦山地堡垒", kind: "unesco", source: "UNESCO 2013" }
  ],
  yazd: [
    { badge: "UNESCO 世界文化遗产·亚兹德历史古城", kind: "unesco", source: "UNESCO 2017" }
  ],
  selcuk: [
    { badge: "UNESCO 世界文化遗产·以弗所古城", kind: "unesco", source: "UNESCO 2015" }
  ],
  gaziantep: [
    { badge: "UNESCO 世界美食之都", kind: "unesco", source: "UNESCO 2015" }
  ],
  essaouira: [
    { badge: "UNESCO 世界文化遗产·索维拉麦地那", kind: "unesco", source: "UNESCO 2001" }
  ],
  kairouan: [
    { badge: "UNESCO 世界文化遗产·凯鲁万圣城", kind: "unesco", source: "UNESCO 1988" }
  ],
  mombasa: [
    { badge: "UNESCO 世界文化遗产·蒙巴萨耶稣堡", kind: "unesco", source: "UNESCO 2011" }
  ],
  sanmiguel_allende: [
    { badge: "UNESCO 世界文化遗产·圣米格尔-德阿连德防卫镇", kind: "unesco", source: "UNESCO 2008" }
  ],
  valparaiso: [
    { badge: "UNESCO 世界文化遗产·瓦尔帕莱索港口老城", kind: "unesco", source: "UNESCO 2003" }
  ],
  salvador_bahia: [
    { badge: "UNESCO 世界文化遗产·萨尔瓦多历史中心", kind: "unesco", source: "UNESCO 1985" }
  ],
  lasvegas: [
    { badge: "大峡谷国家公园：Lonely Planet 终极旅行清单 Top 20", kind: "rank", source: "Lonely Planet 2nd Ed. / UNESCO 1979" }
  ],
  sanfrancisco: [
    { badge: "优胜美地国家公园：Lonely Planet 终极旅行清单 Top 20", kind: "rank", source: "Lonely Planet 2nd Ed. / UNESCO 1984" }
  ],
  addisababa: [
    { badge: "非洲联盟总部所在地 · 非洲外交之都", kind: "city_title", source: "非盟总部" }
  ]
};

// 景点级真实权威荣誉匹配表（支持精确地标名或正则关键字精准匹配）
export const ATTRACTION_HONORS_RULES = [
  // === 世界新七大奇迹 (2007) & 古代世界七大奇迹 ===
  { match: /长城|慕田峪|八达岭|金山岭/, badge: "世界新七大奇迹", kind: "wonder", source: "New7Wonders 2007 · UNESCO 1987" },
  { match: /佩特拉卡兹尼神殿|卡兹尼神殿/, badge: "世界新七大奇迹 · LP全球第1", kind: "wonder", source: "New7Wonders 2007 · Lonely Planet #1" },
  { match: /救世基督像|里约基督像/, badge: "世界新七大奇迹", kind: "wonder", source: "New7Wonders 2007" },
  { match: /马丘比丘/, badge: "世界新七大奇迹 · UNESCO双遗产", kind: "wonder", source: "New7Wonders 2007 · UNESCO 1983" },
  { match: /奇琴伊察/, badge: "世界新七大奇迹 · UNESCO遗产", kind: "wonder", source: "New7Wonders 2007 · UNESCO 1988" },
  { match: /^斗兽场$|罗马斗兽场/, badge: "世界新七大奇迹 · UNESCO遗产", kind: "wonder", source: "New7Wonders 2007 · UNESCO 1980" },
  { match: /^泰姬陵$|泰姬陵/, badge: "世界新七大奇迹 · UNESCO遗产", kind: "wonder", source: "New7Wonders 2007 · UNESCO 1983" },
  { match: /吉萨.*金字塔|胡夫金字塔/, badge: "古代世界七大奇迹唯一现存 · 荣誉奇迹", kind: "wonder", source: "古代七大奇迹 · UNESCO 1979" },
  { match: /古奥林匹亚宙斯神庙/, badge: "古代世界七大奇迹原址", kind: "wonder", source: "古代七大奇迹 · UNESCO 1989" },
  { match: /以弗所.*阿耳忒弥斯/, badge: "古代世界七大奇迹原址", kind: "wonder", source: "古代七大奇迹" },

  // === Lonely Planet《终极旅行清单 (2nd Ed.)》全球 Top 10 / Top 20 ===
  { match: /加拉帕戈斯|巴托洛梅|达尔文研究站/, badge: "LP 终极旅行清单 全球第2 · UNESCO第1号遗产", kind: "rank", source: "Lonely Planet 2nd Ed. / UNESCO 1978" },
  { match: /乌鲁鲁巨岩/, badge: "LP 终极旅行清单 全球第3 · UNESCO双遗产", kind: "rank", source: "Lonely Planet 2nd Ed. / UNESCO 1987" },
  { match: /黄石大棱镜|黄石老忠实/, badge: "LP 终极旅行清单 全球第5 · 世界首个国家公园", kind: "rank", source: "Lonely Planet 2nd Ed. / 1872年建园" },
  { match: /布莱德湖|布莱德悬崖城堡/, badge: "LP 终极旅行清单 全球第6", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
  { match: /伊瓜苏.*瀑布|魔鬼咽喉/, badge: "LP 全球第7 · 世界新七大自然奇观", kind: "wonder", source: "Lonely Planet #7 / New7Wonders 2011" },
  { match: /^吴哥窟$|小吴哥/, badge: "LP 终极旅行清单 全球第8 · 世界最大宗教古迹", kind: "rank", source: "Lonely Planet #8 / UNESCO 1992" },
  { match: /乌尤尼盐沼/, badge: "LP 终极旅行清单 全球第9 · 世界最大盐沼", kind: "rank", source: "Lonely Planet Ultimate Travel List 2nd Ed." },
  { match: /大峡谷国家公园/, badge: "LP 终极旅行清单 Top 20 · UNESCO遗产", kind: "rank", source: "Lonely Planet 2nd Ed. / UNESCO 1979" },
  { match: /优胜美地国家公园/, badge: "LP 终极旅行清单 Top 20 · UNESCO遗产", kind: "rank", source: "Lonely Planet 2nd Ed. / UNESCO 1984" },
  { match: /^下龙湾$/, badge: "世界新七大自然奇观 · UNESCO自然遗产", kind: "wonder", source: "New7Wonders 2011 / UNESCO 1994" },
  { match: /^桌山$/, badge: "世界新七大自然奇观", kind: "wonder", source: "New7Wonders of Nature 2011" },

  // === 全球参观人次 Top 博物馆（The Art Newspaper 2024 已核实）===
  { match: /卢浮宫/, badge: "全球参观人次 第1 艺术博物馆", kind: "museum", source: "The Art Newspaper 2024 (~870万人次/年)" },
  { match: /梵蒂冈博物馆/, badge: "全球参观人次 第2 艺术博物馆", kind: "museum", source: "The Art Newspaper 2024 (~680万人次/年)" },
  { match: /大英博物馆/, badge: "全球 Top 5 博物馆 · 世界三大博物馆", kind: "museum", source: "The Art Newspaper 2024 (~650万人次/年)" },
  { match: /大都会艺术博物馆/, badge: "全球 Top 5 · 北美第1 艺术博物馆", kind: "museum", source: "The Art Newspaper 2024 (~570万人次/年)" },
  { match: /泰特现代美术馆/, badge: "全球 Top 10 现当代艺术博物馆", kind: "museum", source: "The Art Newspaper 2024" },
  { match: /英国国家美术馆/, badge: "全球 Top 10 艺术博物馆", kind: "museum", source: "The Art Newspaper 2024" },
  { match: /韩国国立中央博物馆/, badge: "全球 Top 10 · 亚洲前列博物馆", kind: "museum", source: "The Art Newspaper 2024" },
  { match: /埃尔米塔日|冬宫博物馆/, badge: "世界四大博物馆之一 · UNESCO遗产", kind: "museum", source: "世界顶级艺术殿堂 / UNESCO 1990" },
  { match: /奥赛博物馆/, badge: "世界印象派艺术最高殿堂", kind: "museum", source: "全球 Top 15 艺术博物馆" },
  { match: /乌菲兹美术馆/, badge: "文艺复兴艺术最高殿堂", kind: "museum", source: "意大利参观人次榜首美术馆" },
  { match: /普拉多博物馆/, badge: "欧洲三大古典绘画殿堂 · UNESCO遗产", kind: "museum", source: "UNESCO 2021" },
  { match: /故宫博物院|北京故宫/, badge: "中国首批 5A · UNESCO 世界文化遗产", kind: "unesco", source: "UNESCO 1987 · 世界最大木构宫殿群" },
  { match: /南京博物院/, badge: "中国三大博物院 · 央地共建国家级重点馆", kind: "museum", source: "国家一级博物馆 · 中国最早创建的博物馆" },
  { match: /上海博物馆/, badge: "中国古代艺术殿堂 · 央地共建重点馆", kind: "museum", source: "国家一级博物馆" },
  { match: /陕西历史博物馆/, badge: "央地共建国家级重点博物馆", kind: "museum", source: "国家一级博物馆 · 首批 4A/重点馆" },
  { match: /广东省博物馆|湖南省博物馆|湖北省博物馆|河南博物院|浙江省博物馆|辽宁省博物馆|重庆中国三峡博物馆/, badge: "央地共建国家级重点博物馆", kind: "museum", source: "国家一级博物馆" },

  // === UNESCO 世界遗产标志性地标（真实入选年份）===
  { match: /^明孝陵$/, badge: "UNESCO 世界文化遗产 (2003) · 5A", kind: "unesco", source: "明清皇家陵寝 · 2003" },
  { match: /兵马俑/, badge: "UNESCO 首批中国世界遗产 (1987) · 世界第八大奇迹", kind: "unesco", source: "UNESCO 1987" },
  { match: /莫高窟/, badge: "UNESCO 首批中国世界遗产 (1987)", kind: "unesco", source: "UNESCO 1987" },
  { match: /布达拉宫/, badge: "UNESCO 世界文化遗产 (1994) · 5A", kind: "unesco", source: "UNESCO 1994" },
  { match: /天坛/, badge: "UNESCO 世界文化遗产 (1998) · 5A", kind: "unesco", source: "UNESCO 1998" },
  { match: /颐和园/, badge: "UNESCO 世界文化遗产 (1998) · 5A", kind: "unesco", source: "UNESCO 1998" },
  { match: /良渚/, badge: "UNESCO 世界文化遗产 (2019)", kind: "unesco", source: "中华五千年文明实证 · UNESCO 2019" },
  { match: /拙政园/, badge: "中国四大名园 · UNESCO 世界遗产 (1997)", kind: "unesco", source: "UNESCO 1997 · 5A" },
  { match: /云冈石窟|龙门石窟/, badge: "中国四大石窟 · UNESCO 世界遗产", kind: "unesco", source: "UNESCO 2000 / 2001" },
  { match: /雅典卫城|帕特农神庙/, badge: "UNESCO 世界文化遗产 (1987) · 西方建筑原点", kind: "unesco", source: "UNESCO 1987" },
  { match: /米斯特拉斯/, badge: "UNESCO 世界文化遗产 (1989)", kind: "unesco", source: "UNESCO 1989" },
  { match: /迈锡尼古城|阿特柔斯宝库/, badge: "UNESCO 世界文化遗产 (1999)", kind: "unesco", source: "UNESCO 1999" },
  { match: /埃皮达鲁斯/, badge: "UNESCO 世界文化遗产 (1988) · 古希腊声学奇迹", kind: "unesco", source: "UNESCO 1988" },
  { match: /迈泰奥拉/, badge: "UNESCO 世界文化与自然双遗产 (1988)", kind: "unesco", source: "UNESCO 1988" },
  { match: /凡尔赛宫/, badge: "UNESCO 世界文化遗产 (1979)", kind: "unesco", source: "UNESCO 1979" },
  { match: /圣家堂/, badge: "UNESCO 世界文化遗产 (2005)", kind: "unesco", source: "高迪建筑遗产 · UNESCO 2005" },
  { match: /阿尔罕布拉宫/, badge: "UNESCO 世界文化遗产 (1984)", kind: "unesco", source: "UNESCO 1984" },
  { match: /悉尼歌剧院/, badge: "UNESCO 世界文化遗产 (2007)", kind: "unesco", source: "20世纪建筑杰作 · UNESCO 2007" },
  { match: /圣索菲亚/, badge: "UNESCO 世界文化遗产 (1985)", kind: "unesco", source: "UNESCO 1985" },
  { match: /金阁寺|清水寺|二条城|龙安寺|天龙寺|平等院|银阁寺/, badge: "UNESCO 世界文化遗产·古京都 (1994)", kind: "unesco", source: "UNESCO 1994" },
  { match: /圣彼得大教堂|西斯廷礼拜堂/, badge: "UNESCO 世界文化遗产·梵蒂冈城 (1984)", kind: "unesco", source: "UNESCO 1984" },
  { match: /万神殿/, badge: "世界最大无钢筋混凝土穹顶 · UNESCO遗产", kind: "unesco", source: "公元125年建成 · UNESCO 1980" },
  { match: /自由女神像/, badge: "UNESCO 世界文化遗产 (1984)", kind: "unesco", source: "UNESCO 1984" },
  { match: /圣米歇尔山/, badge: "UNESCO 世界文化遗产 (1979)", kind: "unesco", source: "UNESCO 1979" },
  { match: /巨石阵/, badge: "UNESCO 世界文化遗产 (1986)", kind: "unesco", source: "UNESCO 1986" },
  { match: /维利奇卡盐矿/, badge: "UNESCO 全球首批12处世界遗产 (1978)", kind: "unesco", source: "UNESCO 1978 首批" },
  { match: /科隆大教堂/, badge: "UNESCO 世界文化遗产 (1996)", kind: "unesco", source: "UNESCO 1996" },
  { match: /拉利贝拉/, badge: "UNESCO 全球首批12处世界遗产 (1978)", kind: "unesco", source: "UNESCO 1978 首批" },
  { match: /拉诺拉拉库|摩艾石像/, badge: "UNESCO 世界文化遗产·拉帕努伊 (1995)", kind: "unesco", source: "UNESCO 1995" },
  { match: /严岛神社|宫岛严岛/, badge: "日本三景 · UNESCO 世界文化遗产 (1996)", kind: "unesco", source: "UNESCO 1996" },
  { match: /雷吉斯坦/, badge: "中亚伊斯兰建筑巅峰 · UNESCO 遗产 (2001)", kind: "unesco", source: "UNESCO 2001" },
  { match: /婆罗浮屠/, badge: "世界最大佛教佛塔 · UNESCO 遗产 (1991)", kind: "unesco", source: "UNESCO 1991" },
  { match: /莫斯塔尔古桥/, badge: "UNESCO 世界文化遗产 (2005)", kind: "unesco", source: "UNESCO 2005" }
];

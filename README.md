# 旅行知识库 · Meridian Atlas (World Travel Archive)

一款交互式全球旅行知识库与行程规划工具，集成了全球城市历史文化档案、景点坐标、酒店/餐厅数据、路线优化与多引擎实时机票比价功能。纯前端 + Python 标准库后端，**零第三方依赖**，开箱即用。

## 核心特性

- **交互式全球地图**：基于 Leaflet，支持多套底图切换（OSM / Bing 中文地形 / 卫星混合）与晨昏线显示，支持按历史时期、地区与关键词筛选。
- **427 座全球城市深度档案**：涵盖古典与轴心时代、中世纪与丝路、文艺复兴与大航海至近现代都市的历史文化脉络与景点导览。
- **3,000+ 酒店与食肆 POI 数据库**：覆盖 343 座 A 级及以上核心城市（1,525 家独立酒店 + 1,567 家口碑餐厅/市集），区分实测精确坐标与片区参考坐标。
- **智能行程规划与动线闭环**：支持多城与日期选择、设置下榻酒店，自动生成以酒店为起止锚点的每日 `宿 酒店 → 景点 → 顺路餐厅 → 宿 酒店` 动线及预算、航程与时差统计。
- **多引擎实时机票查价（本地服务模式）**：支持 Google Flights 免 Key 直连解析，并可选配置 SerpApi、RapidAPI (Skyscanner)、Amadeus API 作为备用级联引擎，内置按日缓存（`data/flight_cache.json`）与历史报价兜底。

## 快速开始

### 方式一：本地全栈模式（推荐，支持实时机票查价与瓦片缓存）

需要 Python 3.8+，无需安装任何第三方库：

```bash
python server.py
```

启动后在浏览器访问 `http://localhost:8765/`（Windows 用户也可以直接双击 `启动旅行知识库.bat`）。

### 方式二：纯静态模式（免后端，直接浏览知识库与规划行程）

直接双击打开 `index.html` 即可在浏览器中使用全部离线知识库与行程规划功能（通过预打包的 `bundle.js` 避免 `file://` CORS 限制）。

## 项目结构

```text
meridian-atlas/
├── index.html          # 主页面入口
├── styles.css          # 界面样式
├── bundle.js           # 预打包单脚本文件（支持纯静态 / GitHub Pages 直接打开）
├── build_bundle.py     # 将 data/ 与 js/ 打包为 bundle.js 的构建脚本
├── server.py           # 本地 Python 全栈服务（静态托管 + 瓦片缓存 + 机票查价 API）
├── data/               # 城市、景点、酒店/餐厅、交通、荣誉榜单等分片数据模块
└── js/                 # 前端交互主逻辑 (app.js)、行程优化器 (optimizer.js)、晨昏线 (terminator.js)
```

## 修改数据后重新打包

如果修改了 `data/` 或 `js/` 下的源码文件，运行以下命令重新生成 `bundle.js`：

```bash
python build_bundle.py
```

## 可选 API 配置

如需启用备用实时机票查价引擎，可在启动本地服务后通过页面设置面板配置 SerpApi / RapidAPI / Amadeus 密钥。配置仅保存在本地 `data/api_config.json`（已被 `.gitignore` 忽略，不会提交到版本库）。

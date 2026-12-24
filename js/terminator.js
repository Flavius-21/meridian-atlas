// Meridian Atlas · 实时天文昼夜晨昏线计算引擎（零外部依赖，基于当前 UTC 时间精确计算太阳直射点与晨昏圈）

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

/**
 * 计算当前时刻太阳直射点（subsolar point）的纬度和经度
 */
export function getSubsolarPoint(date = new Date()) {
  // 儒略日（Julian Date）
  const jd = date.getTime() / 86400000 + 2440587.5;
  const n = jd - 2451545.0;

  // 太阳平黄经与平近点角
  const L = (280.460 + 0.9856474 * n) % 360;
  const g = ((357.528 + 0.9856003 * n) % 360) * DEG;
  const lambda = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * DEG;
  const epsilon = (23.439 - 0.0000004 * n) * DEG;

  // 太阳赤纬（直射纬度）
  const decl = Math.asin(Math.sin(epsilon) * Math.sin(lambda)) * RAD;

  // 格林尼治恒星时与赤经差 -> 直射经度
  const ra = Math.atan2(Math.cos(epsilon) * Math.sin(lambda), Math.cos(lambda)) * RAD;
  const gmst = (18.697374558 + 24.06570982441908 * n) % 24;
  let subLon = ra - gmst * 15;
  while (subLon > 180) subLon -= 360;
  while (subLon < -180) subLon += 360;

  return { lat: decl, lng: subLon };
}

/**
 * 生成黑夜半球多边形与晨昏线折线坐标（支持 Leaflet 横向跨多屏世界渲染）
 */
export function computeTerminatorGeometry(date = new Date()) {
  const sun = getSubsolarPoint(date);
  const declRad = sun.lat * DEG;
  const linePts = [];

  // 覆盖 -360 到 +360 经度，保证用户左右拖动地图时晨昏线无缝衔接
  for (let lon = -360; lon <= 360; lon += 3) {
    const ha = (lon - sun.lng) * DEG;
    let lat;
    if (Math.abs(declRad) < 1e-5) {
      lat = Math.cos(ha) >= 0 ? 85 : -85;
    } else {
      lat = Math.atan(-Math.cos(ha) / Math.tan(declRad)) * RAD;
    }
    lat = Math.max(-85, Math.min(85, lat));
    linePts.push([lat, lon]);
  }

  // 黑夜多边形向极夜一侧闭合
  const nightPoleLat = sun.lat >= 0 ? -85 : 85;
  const polygonPts = [
    [nightPoleLat, -360],
    ...linePts,
    [nightPoleLat, 360]
  ];

  return { sun, linePts, polygonPts };
}

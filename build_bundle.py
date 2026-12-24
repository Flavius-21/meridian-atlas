#!/usr/bin/env python3
"""将 Meridian Atlas 模块打包为单个经典脚本 bundle.js，使其支持直接双击 index.html (file://) 无 CORS 阻碍秒开，同时也 100% 兼容 server.py (http://localhost:8765)"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FILES = [
    "data/cities_extra.js",
    "data/cities_world.js",
    "data/cities_eurasia.js",
    "data/cities_global_ext.js",
    "data/cities_balkans_east.js",
    "data/cities_world_deep.js",
    "data/cities_greece_splits.js",
    "data/cities_expansion_v3.js",
    "data/attractions_patch.js",
    "data/attractions_enriched.js",
    "data/attractions_enriched_v2.js",
    "data/attraction_guides.js",
    "data/attraction_guides_extra.js",
    "data/attraction_coords.js",
    "data/attractions_atomic_splits.js",
    "data/city_atomic_splits.js",
    "data/split_city_topups.js",
    "data/honors.js",
    "data/attraction_practical.js",
    "data/stay_food_base_expanded.js",
    "data/stay_food_a_b1.js",
    "data/stay_food_a_b2.js",
    "data/stay_food_a_b3.js",
    "data/stay_food_a_b4.js",
    "data/stay_food_a_b5.js",
    "data/stay_food_a_r1.js",
    "data/stay_food_a_r2.js",
    "data/stay_food_a_r3.js",
    "data/stay_food_coords.js",
    "data/city_stay_food.js",
    "data/transit_a_b1.js",
    "data/transit_a_b2.js",
    "data/transit_a_b3.js",
    "data/transit_a_b4.js",
    "data/airport_coords.js",
    "data/city_transit.js",
    "data/cities.js",
    "js/optimizer.js",
    "js/terminator.js",
    "js/app.js",
]

IMPORT_RE = re.compile(r"^\s*import\s+[\s\S]*?from\s+[\"'][^\"']+[\"'];?\s*$", re.M)
EXPORT_RE = re.compile(r"^(\s*)export\s+(?=(const|let|var|function|async\s+function|class)\b)", re.M)

parts = [
    "// Meridian Atlas · 自动生成的全量单脚本包 (兼容 file:// 直接双击打开与 http:// 本地后端)\n",
    "(function () {\n",
    '  "use strict";\n',
]

def compact_js(src: str, is_data: bool) -> str:
    """安全瘦身：移除纯注释行、空行与每行前导缩进，保留换行以确保 JS ASI 100% 安全"""
    out = []
    for line in src.splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("//"):
            continue
        if is_data and s.startswith("/*") and s.endswith("*/"):
            continue
        out.append(s)
    return "\n".join(out)


for rel in FILES:
    src = (ROOT / rel).read_text(encoding="utf-8")
    src = IMPORT_RE.sub("", src)
    src = EXPORT_RE.sub(r"\1", src)
    src = compact_js(src, rel.startswith("data/"))
    parts.append(f"\n// {rel}\n")
    parts.append(src)
    parts.append("\n")

parts.append("})();\n")

out_path = ROOT / "bundle.js"
out_path.write_text("".join(parts), encoding="utf-8")
print(f"Built {out_path} ({out_path.stat().st_size:,} bytes)")

# /// script
# dependencies = ["pyshp", "shapely"]
# ///
"""Writes src/data/comuni.json, the map of work/italian-places/.

The municipalities come from the public API, so from the package itself. Their
position comes from the boundaries of ISTAT (CC BY 4.0), which the package does not
have: https://www.istat.it/notizia/confini-delle-unita-amministrative-a-fini-statistici-al-1-gennaio-2018-2/

    uv run scripts/comuni.py <folder of the unzipped boundaries>
"""

import json
import sys
from pathlib import Path
from urllib.request import urlopen

import shapefile
from shapely.geometry import shape
from shapely.ops import unary_union

API = "https://djangoistat.koyeb.app/comuni_italiani/"
HEIGHT = 1000
# Municipalities merged after the date of the boundaries: the new code and the old ones.
MERGED = {"024129": ["024027", "024071"]}


def read(path):
    results, url = [], f"{API}{path}/?page_size=500"
    while url:
        with urlopen(url) as response:
            page = json.load(response)
        results += page["results"]
        url = page["next"]
    return results


[file] = Path(sys.argv[1]).rglob("Com*.shp")
shapes = {
    item.record["PRO_COM_T"]: shape(item.shape)
    for item in shapefile.Reader(file, encoding="utf-8").iterShapeRecords()
}
for code, old in MERGED.items():
    if code not in shapes:
        shapes[code] = unary_union([shapes.pop(c) for c in old])
points = {}
for code, area in shapes.items():
    point = area.representative_point()
    points[code] = (point.x, point.y)

left, top = min(x for x, _ in points.values()), max(y for _, y in points.values())
scale = HEIGHT / (top - min(y for _, y in points.values()))

regions = sorted(read("regioni"), key=lambda r: r["code"])
provinces = {}
for region in regions:
    for p in region["provinces"]:
        provinces[p["code"]] = {
            "name": p["denomination"], "sign": p["auto_code"], "code": p["code"],
            "region": region["denomination"], "comuni": [],
        }

for comune in sorted(read("comuni"), key=lambda c: c["code"]):
    x, y = points.pop(comune["code"])
    assert int(comune["code"][3:]) == comune["progressive"], comune
    provinces[comune["province"]["code"]]["comuni"].append(
        [comune["denomination"], comune["code"], round((x - left) * scale), round((top - y) * scale)]
    )
# The ones that joined another municipality after the date of the boundaries.
print("Not in the package:", *points)

target = Path(__file__).parent.parent / "src/data/comuni.json"
target.write_text(json.dumps(list(provinces.values()), ensure_ascii=False, separators=(",", ":")) + "\n")
print(sum(len(p["comuni"]) for p in provinces.values()), "municipalities,", target.stat().st_size // 1024, "kB")

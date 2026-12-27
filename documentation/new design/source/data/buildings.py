"""The 144 buildings around Marszalkowska 100/102: reference -> [footprint, base height, top height]."""
import json, os
import numpy as np, shapely


def load():
    raw = json.load(open(os.path.join(os.path.dirname(__file__), "buildings.json"), encoding="utf8"))
    return {k: [shapely.from_wkt(v[0]), *map(np.float32, v[1:])] for k, v in raw.items()}

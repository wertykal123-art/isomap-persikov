"""Zvířata (doplněk): stáda z assets/upresneni.json ("stada", jako v prep.py) pošle prohlížeči ve světových metrech
[x, y, poloměr, druh, počet, mláďata]; prep.py je pak do dlaždic nekreslí (assets/doplnky/zvirata.json je zapnutý).
Stromy na pastvinách a do 25 m od nich jdou po čtvercích do site/doplnky/zvirata/stromy_<i>_<j>.json (jako u doplňku sport),
aby zvíře za korunou zmizelo; data čtverců mají jen stromy u cest."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
from typing import Any


def druh(typ: str) -> str:
    """Druh stáda stejně jako prep.py (česky i anglicky)."""
    t = str(typ).lower()
    return ('horse' if any(k in t for k in ('kun', 'kone', 'horse')) else 'deer' if any(k in t for k in ('srn', 'deer'))
            else 'sheep' if any(k in t for k in ('ovc', 'ovec', 'sheep')) else 'boar' if any(k in t for k in ('pras', 'kanec', 'boar'))
            else 'cow')


def zapnuto(assets: Path) -> bool:
    """Kreslí stáda prohlížeč? (prep.py se ptá, jestli je má vynechat z dlaždic)"""
    f = Path(assets) / 'doplnky' / 'zvirata.json'
    try:
        return f.is_file() and json.loads(f.read_text(encoding='utf-8')).get('enabled', True) is not False
    except ValueError:
        return False


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False:
        return False
    assets = Path(ctx.get('assets_dir') or f.parent.parent)
    up = assets / 'upresneni.json'
    stada = json.loads(up.read_text(encoding='utf-8')).get('stada', []) if up.is_file() else []
    if not stada:
        return False
    import geo
    out = {'stada': [], 'stromy': {}}
    for h in stada:
        x, y = (round(float(v), 1) for v in geo.to_local(float(h['lon']), float(h['lat'])))
        out['stada'].append([x, y, float(h.get('radius', 30)), druh(h.get('typ', 'cow')), int(h.get('pocet', 8)), bool(h.get('mladata', True))])
    if ctx.get('site_dir'):
        import shapely
        oblast = shapely.union_all([shapely.Point(x, y).buffer(r + 25) for x, y, r, *_ in out['stada']])
        shapely.prepare(oblast)
        cil = Path(ctx['site_dir'], 'doplnky', ctx['plugin_id'])
        cil.mkdir(parents=True, exist_ok=True)
        for c in geo.CHUNKS:
            sf = Path(geo.chunk_dir(c), 'scene.json')
            if not sf.is_file():
                continue
            ox, oy = geo.chunk_center(c)
            t = [[round(t[0] + ox, 2), round(t[1] + oy, 2), round(t[2], 1), t[3], t[4], t[5] if len(t) > 5 else 0]
                 for t in json.loads(sf.read_text(encoding='utf-8')).get('trees') or []
                 if not (len(t) > 5 and t[5] == 2) and abs(t[0]) <= geo.HALF and abs(t[1]) <= geo.HALF
                 and oblast.contains(shapely.Point(t[0] + ox, t[1] + oy))]
            if t:
                txt = json.dumps(t, separators=(',', ':'))
                (cil / f'stromy_{c[0]}_{c[1]}.json').write_text(txt, encoding='utf-8')
                out['stromy'][f'{c[0]}_{c[1]}'] = hashlib.md5(txt.encode()).hexdigest()[:8]
        # u každého stáda čtverce, jejichž stromy potřebuje
        out['st'] = [[k for c in geo.CHUNKS if (k := f'{c[0]}_{c[1]}') in out['stromy']
                      and all(abs(geo.chunk_center(c)[d] - s[d]) < geo.HALF + s[2] + 25 for d in (0, 1))] for s in out['stada']]
    return out

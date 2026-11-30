"""Converte o resultado do QGIS (saida/ods11_campo_largo.gpkg) para o site: GeoJSON leve em data/ e SVGs da capa em img/.

Não faz análise nenhuma: só lê as camadas que o script do QGIS gerou e simplifica para a web."""
import json, math
import geopandas as gpd
import pandas as pd
from shapely.geometry import box, LineString, Polygon, MultiPolygon

G, O = 'saida/ods11_campo_largo.gpkg', 'data/'
L = lambda n: gpd.read_file(G, layer=n)
s, h, g, v, ex, mancha, mun = L('setores'), L('saude'), L('lazer'), L('vias'), L('excluidos'), L('mancha'), L('municipio')
s = s.rename(columns={'d_saude': 'd_health', 'd_lazer': 'd_green', 'c_saude': 'c_health', 'c_lazer': 'c_green'})
h['amenity'] = h['tipo']; g['leisure'] = g['tipo']
BBOX = (-49.5882, -25.5119, -49.4426, -25.3276)


def w(gdf, name, cols, tol=0, prec=5):
    x = gdf[cols + ['geometry']].copy()
    if tol: x['geometry'] = x.geometry.simplify(tol)
    d = json.loads(x.to_crs(4326).to_json(drop_id=True))
    def r(c): return [r(i) for i in c] if isinstance(c[0], list) else [round(c[0], prec), round(c[1], prec)]
    for f in d['features']: f['geometry']['coordinates'] = r(f['geometry']['coordinates'])
    json.dump(d, open(O + name, 'w'), separators=(',', ':'))


s['dens'] = s.dens.round(0); s['pop'] = s['pop'].astype(int)
s['d_health'] = s.d_health.round(1); s['d_green'] = s.d_green.round(1)
w(s, 'setores.geojson', ['CD_SETOR', 'pop', 'dens', 'AREA_KM2', 'd_health', 'd_green', 'c_health', 'c_green'], tol=8)
ex['pop'] = ex.v0001.fillna(0).astype(int)
w(ex, 'excluidos.geojson', ['NM_DIST', 'pop'], tol=15)
w(mancha, 'mancha.geojson', [], tol=10)

hp = h.copy(); hp['name'] = hp['name'].fillna(''); hp['tipo'] = hp.amenity
gp = g.copy(); gp['name'] = gp['name'].fillna(''); gp['tipo'] = gp.leisure
w(hp, 'saude.geojson', ['name', 'tipo']); w(gp, 'lazer.geojson', ['name', 'tipo'])
for pts, rs, n in [(hp, [500, 1000, 2000], 'buf_saude'), (gp, [400, 800, 1600], 'buf_lazer')]:
    b = gpd.GeoDataFrame({'r': rs}, geometry=[pts.buffer(r).union_all() for r in rs], crs=pts.crs)
    w(b, n + '.geojson', ['r'], tol=10)
area = box(*mancha.total_bounds).buffer(2500)
vv = v[v.intersects(area)].copy(); vv['geometry'] = vv.geometry.intersection(area)
w(vv, 'vias.geojson', ['highway'], tol=5)
aoi = gpd.GeoDataFrame(geometry=[box(*BBOX)], crs=4326).to_crs(31982)
w(aoi, 'aoi.geojson', [])

# linhas centroide -> equipamento mais próximo (lat, lon do centroide, da saúde e do lazer)
c = s.geometry.centroid
rows = []
for i, p in enumerate(c):
    a = hp.geometry.iloc[hp.distance(p).values.argmin()]; b = gp.geometry.iloc[gp.distance(p).values.argmin()]
    P, A, B = gpd.GeoSeries([p, a, b], crs=31982).to_crs(4326)
    rows.append([round(P.y, 5), round(P.x, 5), round(A.y, 5), round(A.x, 5), round(B.y, 5), round(B.x, 5)])
json.dump(rows, open(O + 'nearest.json', 'w'), separators=(',', ':'))

# grade UTM de 2 km sobre a área de estudo
x0, y0, x1, y1 = area.bounds
xs = range(math.ceil(x0 / 2000) * 2000, int(x1), 2000); ys = range(math.ceil(y0 / 2000) * 2000, int(y1), 2000)
lines = [(LineString([(x, y0), (x, y1)]), f'{x/1000:.0f} km E', 'x') for x in xs] + \
        [(LineString([(x0, y), (x1, y)]), f'{y/1000:.0f} km N', 'y') for y in ys]
gr = gpd.GeoDataFrame({'lbl': [l[1] for l in lines], 'ax': [l[2] for l in lines]}, geometry=[l[0] for l in lines], crs=31982)
open(O + 'grid.geojson', 'w').write(gr.to_crs(4326).to_json(drop_id=True))

# estatísticas
POP = int(s['pop'].sum())
st = {'pop': POP, 'n': len(s), 'nh': len(h), 'ng': len(g), 'area': round(float(s.AREA_KM2.sum()), 1),
      'dens_media': round(POP / s.AREA_KM2.sum()), 'dens_max': int(s.dens.max()),
      'excl': {d: [int(n), int(p)] for d, (n, p) in ex.groupby('NM_DIST')['pop'].agg(['count', 'sum']).iterrows()}}
for k, cl in [('saude', 'c_health'), ('lazer', 'c_green')]:
    st[k] = {a: int(b) for a, b in s.groupby(cl)['pop'].sum().items()}
json.dump(st, open(O + 'stats.json', 'w'), ensure_ascii=False, indent=1)
print(st)

# ---------- SVGs da capa: camadas reais desenhadas num quadrado ----------
X0, Y0, X1, Y1 = mancha.buffer(600).total_bounds
S = 400 / max(X1 - X0, Y1 - Y0)
ox, oy = (400 - (X1 - X0) * S) / 2, (400 - (Y1 - Y0) * S) / 2
pt = lambda x, y: f'{ox + (x - X0) * S:.1f} {oy + (Y1 - y) * S:.1f}'


def path(geom):
    out = []
    polys = [geom] if isinstance(geom, Polygon) else list(getattr(geom, 'geoms', []))
    for p in polys:
        if isinstance(p, Polygon):
            for ring in [p.exterior, *p.interiors]:
                out.append('M' + 'L'.join(pt(*c) for c in ring.coords) + 'Z')
        elif isinstance(p, LineString):
            out.append('M' + 'L'.join(pt(*c) for c in p.coords))
    if isinstance(geom, LineString): out.append('M' + 'L'.join(pt(*c) for c in geom.coords))
    return ''.join(out)


def svg(name, body):
    open(f'img/{name}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">{body}</svg>')


DENS = ['#f6ecd9', '#e9c99a', '#d89a5c', '#b8642a', '#7a3510']; BR = [1000, 2000, 3500, 6000]
ACC = ['#1f8a5b', '#9fd09a', '#f2b366', '#d6453a']
dcol = lambda d: DENS[sum(d >= b for b in BR)]
clip = mancha.buffer(600).iloc[0]
vs = v[v.intersects(clip)].copy(); vs['geometry'] = vs.geometry.intersection(clip).simplify(15)
svg('capa-vias', f'<path d="{"".join(path(x) for x in vs.geometry)}" fill="none" stroke="#5f6f76" stroke-width=".7" stroke-linecap="round"/>')
svg('capa-densidade', ''.join(f'<path d="{path(r.geometry.simplify(20))}" fill="{dcol(r.dens)}" stroke="#fff" stroke-width=".5"/>' for r in s.itertuples()))
bufs = ''.join(f'<path d="{path(hp.buffer(rr).union_all().intersection(clip).simplify(15))}" fill="#d6127e" fill-opacity="{op}" stroke="#d6127e" stroke-width="1.2"/>' for rr, op in [(1000, .18), (500, .35)])
bufs += ''.join(f'<circle cx="{pt(p.x, p.y).split()[0]}" cy="{pt(p.x, p.y).split()[1]}" r="4" fill="#d6127e" stroke="#fff" stroke-width="1.5"/>' for p in hp.geometry if clip.contains(p))
svg('capa-buffers', bufs)
labs = ['0-400 m', '400-800 m', '800-1600 m', '>1600 m']
svg('capa-lazer', ''.join(f'<path d="{path(r.geometry.simplify(20))}" fill="{ACC[labs.index(r.c_green)]}" stroke="#fff" stroke-width=".5"/>' for r in s.itertuples()))
print('svgs ok')

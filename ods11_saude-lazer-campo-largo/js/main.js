{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = {
  ink: '#13242e', paper: '#fbfbf2', mag: '#d6127e', green: '#1f8a5b', brown: '#a8551b', grey: '#d9d5c4', off: '#e7e2cf',
  dens: ['#f6ecd9', '#e9c99a', '#d89a5c', '#b8642a', '#7a3510'],
  acc: ['#1f8a5b', '#9fd09a', '#f2b366', '#d6453a']
};
const DENS_LB = ['até 1.000', '1.000 – 2.000', '2.000 – 3.500', '3.500 – 6.000', 'acima de 6.000'];
const CL_S = ['0-500 m', '500-1000 m', '1000-2000 m', '>2000 m'];
const CL_L = ['0-400 m', '400-800 m', '800-1600 m', '>1600 m'];
const CHAP = { 1: 'Mapa 1 · Densidade', 2: 'Mapa 2 · Saúde', 3: 'Mapa 3 · Lazer' };
const fmt = (n, d = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = k => 1 - (1 - k) ** 3;
const desk = () => innerWidth > 900;
const tween = (d, fn, done) => {
  if (reduce || !d) { fn(1); done && done(); return () => {}; }
  let stop = false; const t0 = performance.now();
  const step = t => { if (stop) return; const k = clamp((t - t0) / d); fn(ease(k)); k < 1 ? requestAnimationFrame(step) : done && done(); };
  requestAnimationFrame(step); return () => { stop = true; };
};

/* contadores */
const countUp = el => {
  if (el.dataset.done) return; el.dataset.done = 1;
  const end = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
  tween(1400, k => { el.textContent = fmt(end * k, dec) + suf; });
};
$$('.hero [data-count]').forEach(countUp);

/* capa: pilha de camadas acompanha o mouse */
const stack = $('#stack');
setTimeout(() => stack.classList.add('ready'), reduce ? 0 : 2300);
$('#hero').addEventListener('pointermove', e => {
  if (reduce) return;
  const r = stack.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  stack.style.setProperty('--rx', (x * 14).toFixed(2) + 'deg'); stack.style.setProperty('--ry', (-y * 10).toFixed(2) + 'deg');
});

/* lightbox */
const lb = $('#lightbox');
$$('.thumb').forEach(b => b.addEventListener('click', () => { const i = lb.querySelector('img'); i.src = b.dataset.img; i.alt = b.getAttribute('aria-label'); lb.hidden = false; lb.querySelector('.lb-close').focus(); }));
lb.addEventListener('click', () => { lb.hidden = true; });
addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });

/* geometria auxiliar */
const circle = (lon, lat, r, n = 72) => {
  const out = [], dy = r / 110574, dx = r / (111320 * Math.cos(lat * Math.PI / 180));
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; out.push([lon + dx * Math.cos(a), lat + dy * Math.sin(a)]); }
  return out;
};
const fc = features => ({ type: 'FeatureCollection', features });
const boundsOf = gj => {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  const walk = c => { if (typeof c[0] === 'number') { b[0] = Math.min(b[0], c[0]); b[1] = Math.min(b[1], c[1]); b[2] = Math.max(b[2], c[0]); b[3] = Math.max(b[3], c[1]); } else c.forEach(walk); };
  (gj.features || [gj]).forEach(f => walk(f.geometry.coordinates));
  return [[b[0], b[1]], [b[2], b[3]]];
};
const unionB = (a, b) => [[Math.min(a[0][0], b[0][0]), Math.min(a[0][1], b[0][1])], [Math.max(a[1][0], b[1][0]), Math.max(a[1][1], b[1][1])]];

const STYLE = { version: 8, sources: {}, layers: [{ id: 'bg', type: 'background', paint: { 'background-color': C.paper } }] };
const load = f => fetch('data/' + f).then(r => { if (!r.ok) throw new Error(f); return r.json(); });

Promise.all(['aoi.geojson', 'vias.geojson', 'setores.geojson', 'excluidos.geojson', 'mancha.geojson', 'saude.geojson', 'lazer.geojson',
  'buf_saude.geojson', 'buf_lazer.geojson', 'nearest.json', 'stats.json', 'grid.geojson'].map(load))
.then(([aoi, vias, set, exc, man, sau, laz, bS, bL, near, stats, grid]) => {
  set.features.forEach((f, i) => { f.id = i; f.properties.i = i; });
  const POP = stats.pop, maxPop = Math.max(...set.features.map(f => f.properties.pop));
  const ptsS = sau.features.map(f => f.geometry.coordinates), ptsL = laz.features.map(f => f.geometry.coordinates);
  const cover = (field, R) => set.features.reduce((a, f) => a + (f.properties[field] <= R ? f.properties.pop : 0), 0) / POP * 100;
  const B = { all: unionB(boundsOf(exc), boundsOf(set)), man: boundsOf(man), aoi: boundsOf(aoi) };
  const rings = [];
  man.features.forEach(f => { const g = f.geometry; (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(p => rings.push(p[0])); });
  const mask = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-52, -27], [-47, -27], [-47, -24], [-52, -24], [-52, -27]], ...rings] } };

  const densColor = ['step', ['get', 'dens'], C.dens[0], 1000, C.dens[1], 2000, C.dens[2], 3500, C.dens[3], 6000, C.dens[4]];
  const clsColor = (field, cls) => ['match', ['get', field], cls[0], C.acc[0], cls[1], C.acc[1], cls[2], C.acc[2], C.acc[3]];

  /* camadas comuns aos dois mapas */
  const addBase = (m, opts = {}) => {
    const src = (id, data) => m.addSource(id, { type: 'geojson', data });
    src('vias', vias); src('set', set); src('exc', exc); src('mancha', man); src('mask', mask); src('aoi', aoi); src('grid', grid);
    src('sau', sau); src('laz', laz); src('bS', bS); src('bL', bL); src('ring', fc([])); src('rays', fc([])); src('hl', fc([]));
    const L = (id, type, source, paint, extra = {}) => m.addLayer({ id, type, source, paint, layout: { visibility: 'none', ...(extra.layout || {}) }, ...(extra.filter ? { filter: extra.filter } : {}) });
    L('exc-fill', 'fill', 'exc', { 'fill-color': C.brown, 'fill-opacity': 0 });
    L('exc-line', 'line', 'exc', { 'line-color': C.brown, 'line-width': .7, 'line-opacity': 0 });
    L('set-fill', 'fill', 'set', { 'fill-color': C.brown, 'fill-opacity': 0 });
    L('dens-fill', 'fill', 'set', { 'fill-color': densColor, 'fill-opacity': 0 });
    L('cls-fill', 'fill', 'set', { 'fill-color': clsColor('c_health', CL_S), 'fill-opacity': 0 });
    L('live-fill', 'fill', 'set', { 'fill-color': C.off, 'fill-opacity': 0 });
    L('mask', 'fill', 'mask', { 'fill-color': C.ink, 'fill-opacity': 0 });
    L('vias', 'line', 'vias', { 'line-color': '#7f8b8f', 'line-opacity': 0,
      'line-width': ['match', ['get', 'highway'], ['primary', 'trunk', 'motorway', 'secondary'], 1.8, .55] });
    L('set-line', 'line', 'set', { 'line-color': ['case', ['boolean', ['feature-state', 'hover'], false], C.ink, '#ffffff'], 'line-width': ['case', ['boolean', ['feature-state', 'hover'], false], 2.5, .5], 'line-opacity': 0 });
    L('dens-3d', 'fill-extrusion', 'set', { 'fill-extrusion-color': densColor, 'fill-extrusion-opacity': 0, 'fill-extrusion-height': 0, 'fill-extrusion-vertical-gradient': true });
    L('pop-3d', 'fill-extrusion', 'set', { 'fill-extrusion-color': clsColor('c_health', CL_S), 'fill-extrusion-opacity': 0, 'fill-extrusion-height': 0, 'fill-extrusion-vertical-gradient': true });
    L('mancha', 'line', 'mancha', { 'line-color': C.mag, 'line-width': 3, 'line-opacity': 0 });
    L('aoi', 'line', 'aoi', { 'line-color': C.mag, 'line-width': 3, 'line-dasharray': [3, 2], 'line-opacity': 0 });
    L('grid', 'line', 'grid', { 'line-color': C.mag, 'line-width': 1, 'line-dasharray': [1, 3], 'line-opacity': 0 });
    L('ring-fill', 'fill', 'ring', { 'fill-color': ['get', 'c'], 'fill-opacity': 0 });
    L('ring-line', 'line', 'ring', { 'line-color': ['get', 'c'], 'line-width': 1.4, 'line-opacity': 0 });
    L('bS', 'line', 'bS', { 'line-color': C.ink, 'line-width': 1.6,  'line-dasharray': [4, 3], 'line-opacity': 0 });
    L('bL', 'line', 'bL', { 'line-color': C.ink, 'line-width': 1.6, 'line-opacity': 0 });
    L('rays', 'line', 'rays', { 'line-color': C.ink, 'line-width': 1.2, 'line-opacity': 0 });
    L('rays-pt', 'circle', 'rays', { 'circle-radius': 2.6, 'circle-color': C.ink, 'circle-opacity': 0 }, { filter: ['==', ['geometry-type'], 'Point'] });
    L('hl', 'line', 'hl', { 'line-color': C.ink, 'line-width': 2.5, 'line-dasharray': [2, 1.5], 'line-opacity': 0 });
    L('sau', 'circle', 'sau', { 'circle-radius': 0, 'circle-color': C.mag, 'circle-stroke-color': '#fff', 'circle-stroke-width': 2.2, 'circle-opacity': 0, 'circle-stroke-opacity': 0 });
    L('laz', 'circle', 'laz', { 'circle-radius': 0, 'circle-color': C.green, 'circle-stroke-color': '#fff', 'circle-stroke-width': 2.2, 'circle-opacity': 0, 'circle-stroke-opacity': 0 });
    m.setLight({ anchor: 'viewport', color: '#ffffff', intensity: .35, position: [1.4, 210, 35] });
  };
  const OP = { 'exc-fill': .1, 'exc-line': .8, 'set-fill': .08, 'dens-fill': .92, 'cls-fill': .9, 'live-fill': .9, mask: .2, vias: .85,
    'set-line': .9, 'dens-3d': .95, 'pop-3d': .95, mancha: 1, aoi: 1, grid: .7, 'ring-fill': .1, 'ring-line': .7, bS: .95, bL: .95,
    rays: .75, 'rays-pt': 1, hl: 1, sau: 1, laz: 1 };
  const opProp = { fill: ['fill-opacity'], line: ['line-opacity'], 'fill-extrusion': ['fill-extrusion-opacity'], circle: ['circle-opacity', 'circle-stroke-opacity'] };
  const setOp = (m, id, v) => { const t = m.getLayer(id).type; opProp[t].forEach(p => m.setPaintProperty(id, p, v)); };

  /* ---------------- mapa da história ---------------- */
  const map = new maplibregl.Map({ container: 'map', style: STYLE, bounds: B.all, fitBoundsOptions: { padding: 40 }, attributionControl: false,
    scrollZoom: false, dragRotate: true, pitchWithRotate: true, maxPitch: 70 });
  map.addControl(new maplibregl.AttributionControl({ customAttribution: '© OpenStreetMap · IBGE 2022 · processado no QGIS', compact: true }), 'bottom-right');
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-left');

  map.on('load', () => {
    addBase(map);
    const shown = new Set(), fades = {};
    const show = ids => {
      Object.keys(OP).forEach(id => {
        const want = ids.includes(id);
        if (want && !shown.has(id)) { shown.add(id); fades[id] && fades[id](); map.setLayoutProperty(id, 'visibility', 'visible'); fades[id] = tween(700, k => setOp(map, id, OP[id] * k)); }
        if (!want && shown.has(id)) { shown.delete(id); fades[id] && fades[id](); fades[id] = tween(300, k => setOp(map, id, OP[id] * (1 - k)), () => { if (!shown.has(id)) map.setLayoutProperty(id, 'visibility', 'none'); }); }
      });
    };
    const grow = (id, r) => tween(700, k => map.setPaintProperty(id, 'circle-radius', r * k));

    /* rótulos HTML (não dependem de fontes remotas) */
    const labels = {};
    const label = (key, lngLat, html, cls = 'mlabel') => {
      const el = document.createElement('div'); el.className = cls; el.innerHTML = html;
      labels[key] = new maplibregl.Marker({ element: el }).setLngLat(lngLat);
    };
    const groups = {};
    exc.features.forEach(f => { const d = f.properties.NM_DIST; if (d === 'Bateias' || d === 'Ferraria') (groups[d] = groups[d] || []).push(f); });
    Object.entries(groups).forEach(([d, fs]) => {
      const b = boundsOf(fc(fs)), pop = fs.reduce((a, f) => a + f.properties.pop, 0);
      label('x' + d, [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2], `${esc(d)} ✕<small>${fs.length} setores · ${fmt(pop)} hab.</small>`);
    });
    let gx = 0;
    grid.features.forEach((f, i) => { const isX = f.properties.ax === 'x'; if (isX && gx++ % 2) return;
      label('g' + i, f.geometry.coordinates[isX ? 1 : 0].slice().map((v, j) => v + (isX ? [0, -0.004][j] : [0.003, 0.0012][j])), esc(f.properties.lbl), 'glabel'); });
    const showLabels = prefix => Object.entries(labels).forEach(([k, mk]) => k.startsWith(prefix || '¬') ? mk.addTo(map) : mk.remove());

    /* buffer animado pelo scroll */
    const live = (pts, field, color, maxR, stepEl) => p => {
      const R = Math.round(maxR * ease(clamp(p * 1.15)) / 10) * 10;
      map.getSource('ring').setData(fc(pts.map(c => ({ type: 'Feature', properties: { c: color }, geometry: { type: 'Polygon', coordinates: [circle(c[0], c[1], Math.max(R, 1))] } }))));
      map.setPaintProperty('live-fill', 'fill-color', ['case', ['<=', ['get', field], R], color === C.mag ? '#9fd09a' : '#9fd09a', C.off]);
      stepEl.querySelector('[data-live="r"]').textContent = fmt(R) + ' m';
      stepEl.querySelector('[data-live="p"]').textContent = fmt(cover(field, R), 1) + '%';
    };
    /* linhas de distância desenhadas pelo scroll */
    const rayFeed = (a, b, field) => {
      let far = 0, fr = near[0];
      near.forEach((r, i) => { const d = set.features[i].properties[field]; if (d > far) { far = d; fr = r; } });
      const ord = near.map((r, i) => i).sort((x, y) => set.features[x].properties[field] - set.features[y].properties[field]);
      return p => {
        const N = ord.length, feats = [];
        ord.forEach((i, j) => {
          const r = near[i], t = ease(clamp(p * 1.7 - j / N * .7));
          if (t <= 0) return;
          feats.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [r[1], r[0]] } });
          feats.push({ type: 'Feature', geometry: { type: 'LineString', coordinates: [[r[1], r[0]], [r[1] + (r[b] - r[1]) * t, r[0] + (r[a] - r[0]) * t]] } });
        });
        map.getSource('rays').setData(fc(feats));
        const key = 'far' + field;
        if (!labels[key]) label(key, [(fr[1] + fr[b]) / 2, (fr[0] + fr[a]) / 2], `${fmt(far / 1000, 1)} km<small>maior distância</small>`);
        p > .9 ? labels[key].addTo(map) : labels[key].remove();
      };
    };
    const rayS = rayFeed(2, 3, 'd_health'), rayL = rayFeed(4, 5, 'd_green');
    /* altura das colunas 3D pelo scroll */
    const densH = p => map.setPaintProperty('dens-3d', 'fill-extrusion-height', ['*', ['sqrt', ['get', 'dens']], 14 * ease(clamp(p * 1.6))]);
    const popH = field => p => map.setPaintProperty('pop-3d', 'fill-extrusion-height', ['*', ['get', 'pop'], 1800 / maxPop * ease(clamp(p * 1.6))]);

    /* órbita lenta da câmera nas cenas 3D */
    let orbit = null, userMoved = false;
    map.on('mousedown', () => { userMoved = true; }); map.on('touchstart', () => { userMoved = true; });
    const startOrbit = () => { stopOrbit(); if (reduce) return; userMoved = false;
      const spin = () => { if (!userMoved && !map.isMoving()) map.setBearing(map.getBearing() - .06); orbit = requestAnimationFrame(spin); }; orbit = requestAnimationFrame(spin); };
    const stopOrbit = () => { if (orbit) cancelAnimationFrame(orbit); orbit = null; };

    const sw = (c, t, cls = '') => `<div><i class="${cls}" style="background:${c}"></i>${t}</div>`;
    const ln = (c, t) => `<div><i class="ln" style="--c:${c}"></i>${t}</div>`;
    const legD = `<h4>Habitantes por km²</h4>` + DENS_LB.map((l, i) => sw(C.dens[i], l)).join('');
    const legC = (t, cls, extra) => `<h4>${t}</h4>` + cls.map((l, i) => sw(C.acc[i], l.replace('-', ' – '))).join('') + extra;

    const S = {
      c1: { on: ['vias', 'exc-fill', 'exc-line', 'set-fill', 'set-line'], b: B.all, pitch: 0 },
      recorte: { on: ['aoi', 'vias', 'exc-fill', 'exc-line', 'set-fill', 'set-line'], b: B.aoi, pitch: 0,
        leg: `<h4>Dados de entrada</h4>${ln(C.mag, 'Limite do map.osm')}${sw('rgba(168,85,27,.25)', '208 setores urbanos (IBGE)')}${sw('#7f8b8f', 'Vias (OSM)')}` },
      mancha: { on: ['vias', 'exc-fill', 'set-fill', 'set-line', 'mancha', 'mask'], b: B.all, pitch: 0, labels: 'x',
        enter: () => { map.setPaintProperty('exc-fill', 'fill-color', C.grey); tween(600, k => map.setPaintProperty('exc-fill', 'fill-opacity', .1 + .45 * k)); },
        leave: () => { map.setPaintProperty('exc-fill', 'fill-color', C.brown); },
        leg: `<h4>Área de estudo</h4><div><i style="background:none;box-shadow:inset 0 0 0 2px ${C.mag}"></i>Mancha urbana contínua</div>${sw(C.grey, 'Fora do estudo')}` },
      reproj: { on: ['vias', 'mask', 'set-fill', 'set-line', 'mancha', 'grid'], b: B.man, pitch: 0, labels: 'g',
        leg: `<h4>SIRGAS 2000 / UTM 22S</h4>${ln(C.mag, 'Grade de 2 km (EPSG:31982)')}` },
      dens: { on: ['vias', 'mask', 'dens-3d', 'mancha'], b: B.man, pitch: 58, bearing: -25, orbit: true, prog: densH, leg: legD + '<div class="note">Altura ∝ √densidade</div>' },
      'dens-ok': { on: ['vias', 'mask', 'dens-fill', 'set-line', 'mancha'], b: B.man, pitch: 0, leg: legD },
      c2: { on: ['vias', 'mask', 'set-fill', 'set-line', 'mancha'], b: B.man, pitch: 0 },
      saude: { on: ['vias', 'mask', 'set-fill', 'set-line', 'sau'], b: B.man, pitch: 0, enter: () => grow('sau', 7),
        leg: `<h4>OpenStreetMap</h4>${sw(C.mag, '17 clínicas e hospitais', 'pt')}` },
      bufsaude: { on: ['vias', 'mask', 'live-fill', 'set-line', 'ring-fill', 'ring-line', 'sau'], b: B.man, pitch: 35, bearing: -10,
        enter: () => grow('sau', 7), progEl: el => live(ptsS, 'd_health', C.mag, 2000, el),
        leg: `<h4>Buffer ao vivo</h4>${sw('#9fd09a', 'Setor dentro do raio')}${sw(C.off, 'Fora do raio')}${sw(C.mag, 'Unidade de saúde', 'pt')}` },
      raios: { on: ['vias', 'mask', 'set-fill', 'set-line', 'rays', 'rays-pt', 'sau'], b: B.man, pitch: 0, enter: () => grow('sau', 7), prog: rayS,
        leg: `<h4>Distância ao hub mais próximo</h4>${sw(C.ink, 'Centroide do setor', 'pt')}${sw(C.mag, 'Unidade de saúde', 'pt')}` },
      clsaude: { on: ['vias', 'mask', 'pop-3d', 'sau'], b: B.man, pitch: 60, bearing: 30, orbit: true, enter: () => { map.setPaintProperty('pop-3d', 'fill-extrusion-color', clsColor('c_health', CL_S)); grow('sau', 6); },
        prog: popH('c_health'), leg: legC('Distância à saúde', CL_S, '<div class="note">Altura = população do setor</div>') },
      'saude-ok': { on: ['vias', 'mask', 'cls-fill', 'set-line', 'bS', 'sau'], b: B.man, pitch: 0, enter: () => { map.setPaintProperty('cls-fill', 'fill-color', clsColor('c_health', CL_S)); map.setFilter('bS', ['<=', ['get', 'r'], 1000]); grow('sau', 7); },
        leg: legC('Distância à saúde', CL_S, ln(C.ink, 'Buffers 500 m · 1 km')) },
      c3: { on: ['vias', 'mask', 'set-fill', 'set-line', 'mancha'], b: B.man, pitch: 0 },
      lazer: { on: ['vias', 'mask', 'live-fill', 'set-line', 'ring-fill', 'ring-line', 'laz'], b: B.man, pitch: 35, bearing: 10,
        enter: () => grow('laz', 6.5), progEl: el => live(ptsL, 'd_green', C.green, 1600, el),
        leg: `<h4>Buffer ao vivo</h4>${sw('#9fd09a', 'Setor dentro do raio')}${sw(C.off, 'Fora do raio')}${sw(C.green, 'Equipamento de lazer', 'pt')}` },
      raioslazer: { on: ['vias', 'mask', 'set-fill', 'set-line', 'rays', 'rays-pt', 'laz'], b: B.man, pitch: 0, enter: () => grow('laz', 6.5), prog: rayL,
        leg: `<h4>Distância ao hub mais próximo</h4>${sw(C.ink, 'Centroide do setor', 'pt')}${sw(C.green, 'Equipamento de lazer', 'pt')}` },
      cllazer: { on: ['vias', 'mask', 'pop-3d', 'laz'], b: B.man, pitch: 60, bearing: -35, orbit: true, enter: () => { map.setPaintProperty('pop-3d', 'fill-extrusion-color', clsColor('c_green', CL_L)); grow('laz', 6); },
        prog: popH('c_green'), leg: legC('Distância ao lazer', CL_L, '<div class="note">Altura = população do setor</div>') },
      'lazer-ok': { on: ['vias', 'mask', 'cls-fill', 'set-line', 'bL', 'laz'], b: B.man, pitch: 0, enter: () => { map.setPaintProperty('cls-fill', 'fill-color', clsColor('c_green', CL_L)); map.setFilter('bL', ['<=', ['get', 'r'], 800]); grow('laz', 6.5); },
        leg: legC('Distância ao lazer', CL_L, ln(C.ink, 'Buffers 400 · 800 m')) }
    };
    S.bufsaude.leg += '';

    const pad = () => desk() ? { top: 80, bottom: 50, left: Math.min(520, innerWidth * .42), right: 60 } : { top: 110, bottom: Math.round(innerHeight * .42), left: 14, right: 14 };
    const fly = sc => { const cam = map.cameraForBounds(sc.b, { padding: pad() });
      if (!cam) return;
      const z = cam.zoom - (sc.pitch > 40 ? .35 : 0);
      map.flyTo({ center: cam.center, zoom: z, pitch: sc.pitch || 0, bearing: sc.bearing || 0, duration: reduce ? 0 : 1600, essential: true }); };

    const steps = $$('.step');
    steps.filter(s => s.classList.contains('scrub')).forEach(s => {
      const w = document.createElement('div'); w.className = 'scrub-wrap'; s.before(w); w.append(s);
    });
    let cur = null, curEl = null, prog = null;
    const go = el => {
      const key = el.dataset.step, sc = S[key]; if (!sc || key === cur) return;
      if (cur && S[cur].leave) S[cur].leave();
      cur = key; curEl = el; stopOrbit();
      document.body.dataset.chap = el.dataset.chap;
      show(sc.on); showLabels(sc.labels);
      if (sc.enter) sc.enter();
      prog = sc.progEl ? sc.progEl(el) : sc.prog || null;
      if (!['bufsaude', 'lazer'].includes(key)) map.getSource('ring').setData(fc([]));
      if (!['raios', 'raioslazer'].includes(key)) { map.getSource('rays').setData(fc([])); showLabels(sc.labels); }
      fly(sc);
      if (sc.orbit) setTimeout(() => cur === key && startOrbit(), reduce ? 0 : 1700);
      $('#legend').innerHTML = sc.leg || '';
      const inChap = steps.filter(s => s.dataset.chap === el.dataset.chap);
      $('.hud').classList.toggle('off', el.classList.contains('chap'));
      $('#hud-chap').textContent = CHAP[el.dataset.chap];
      $('#hud-step').textContent = `${inChap.indexOf(el)} de ${inChap.length - 1}`;
      [...el.children].forEach((c, i) => c.style.setProperty('--k', i));
      el.querySelectorAll('[data-count]').forEach(countUp);
      el.querySelectorAll('.f').forEach(f => { f.style.width = f.dataset.w + '%'; });
      tick();
    };
    /* progresso do passo atual: de quando o cartão chega ao meio da tela até o próximo cartão chegar */
    /* progresso: 0 quando o cartão gruda na tela, 1 quando ele é solto (fim do bloco) */
    const tick = () => {
      if (!curEl || !prog) return;
      const w = curEl.parentElement;
      if (!w.classList.contains('scrub-wrap')) return prog(1);
      const r = w.getBoundingClientRect(), stick = parseFloat(getComputedStyle(curEl).top) || 0;
      prog(clamp((stick - r.top) / Math.max(r.height - curEl.offsetHeight, 1)));
    };
    let ticking = false;
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; tick(); }); } }, { passive: true });

    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      steps.forEach(s => s.classList.toggle('on', s === e.target));
      go(e.target);
    }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => io.observe(s));

    /* passar o mouse num setor */
    hoverSetup(map, $('#tip'), () => document.body.dataset.chap);
  });

  /* barras */
  $$('.bars').forEach(b => {
    const st = stats[b.dataset.key], cls = b.dataset.key === 'saude' ? CL_S : CL_L, tot = cls.reduce((a, k) => a + st[k], 0);
    b.innerHTML = cls.map((k, i) => { const p = st[k] / tot * 100;
      return `<div class="bar"><span>${esc(k.replace('-', '–'))}</span><div class="t"><div class="f" data-w="${p.toFixed(1)}" style="background:${C.acc[i]}"></div></div><b>${fmt(p, 1)}%</b></div>`; }).join('');
  });

  function hoverSetup(m, tip, mode) {
    let hov = null;
    const lyr = ['set-fill', 'dens-fill', 'cls-fill', 'live-fill', 'dens-3d', 'pop-3d'];
    m.on('mousemove', e => {
      const fs = m.queryRenderedFeatures(e.point, { layers: lyr.filter(l => m.getLayoutProperty(l, 'visibility') === 'visible') });
      if (hov !== null) m.setFeatureState({ source: 'set', id: hov }, { hover: false });
      if (!fs.length) { hov = null; tip.hidden = true; m.getSource('hl').setData(fc([])); m.getCanvas().style.cursor = ''; return; }
      const p = fs[0].properties; hov = p.i; m.setFeatureState({ source: 'set', id: hov }, { hover: true }); m.getCanvas().style.cursor = 'crosshair';
      const md = mode(), r = near[p.i];
      const useL = md === '3' || md === 'lazer';
      if (md !== '1') {
        m.getSource('hl').setData(fc([{ type: 'Feature', geometry: { type: 'LineString', coordinates: [[r[1], r[0]], useL ? [r[5], r[4]] : [r[3], r[2]]] } }]));
        if (m.getLayoutProperty('hl', 'visibility') !== 'visible') { m.setLayoutProperty('hl', 'visibility', 'visible'); setOp(m, 'hl', 1); }
      }
      tip.innerHTML = `<b>${fmt(p.pop)} habitantes</b><br>${fmt(p.dens)} hab./km²<br>Saúde a ${fmt(p.d_health)} m · Lazer a ${fmt(p.d_green)} m`;
      tip.style.left = e.point.x + 'px'; tip.style.top = e.point.y + 'px'; tip.hidden = false;
    });
    m.getCanvas().addEventListener('mouseleave', () => { tip.hidden = true; m.getSource('hl').setData(fc([])); });
  }

  /* ---------------- laboratório ---------------- */
  let lab = null;
  const labIO = new IntersectionObserver(es => { if (es[0].isIntersecting && !lab) initLab(); }, { rootMargin: '300px' });
  labIO.observe($('#teste'));
  function initLab() {
    lab = new maplibregl.Map({ container: 'labmap', style: STYLE, bounds: B.man, fitBoundsOptions: { padding: 30 }, attributionControl: false,
      scrollZoom: false, maxPitch: 70, pitch: 45, bearing: -15 });
    lab.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    lab.addControl(new maplibregl.AttributionControl({ customAttribution: '© OpenStreetMap · IBGE 2022', compact: true }), 'bottom-right');
    let mode = 'saude';
    const range = $('#raio');
    lab.on('load', () => {
      addBase(lab);
      ['vias', 'mask', 'live-fill', 'set-line', 'pop-3d', 'ring-fill', 'ring-line', 'sau', 'laz'].forEach(id => { lab.setLayoutProperty(id, 'visibility', 'visible'); setOp(lab, id, OP[id]); });
      lab.setPaintProperty('sau', 'circle-radius', 6.5); lab.setPaintProperty('laz', 'circle-radius', 6);
      const update = () => {
        const R = +range.value, field = mode === 'saude' ? 'd_health' : 'd_green', pts = mode === 'saude' ? ptsS : ptsL, col = mode === 'saude' ? C.mag : C.green;
        const inside = ['<=', ['get', field], R];
        lab.setPaintProperty('live-fill', 'fill-color', ['case', inside, '#9fd09a', C.off]);
        lab.setPaintProperty('pop-3d', 'fill-extrusion-color', ['case', inside, '#2e9d68', '#d6453a']);
        lab.getSource('ring').setData(fc(pts.map(c => ({ type: 'Feature', properties: { c: col }, geometry: { type: 'Polygon', coordinates: [circle(c[0], c[1], R)] } }))));
        lab.setLayoutProperty('sau', 'visibility', mode === 'saude' ? 'visible' : 'none');
        lab.setLayoutProperty('laz', 'visibility', mode === 'lazer' ? 'visible' : 'none');
        const pc = cover(field, R);
        $('#raio-out').textContent = fmt(R) + ' m';
        $('#lab-pct').textContent = fmt(pc, 1) + '%';
        $('#lab-txt').textContent = `da população (${fmt(POP * pc / 100)} pessoas) mora a até ${fmt(R)} m de ${mode === 'saude' ? 'uma unidade de saúde' : 'um equipamento de lazer'}`;
        $('#lab-bar').style.width = pc + '%';
        document.documentElement.style.setProperty('--labc', col);
      };
      const set3d = on => {
        lab.setLayoutProperty('pop-3d', 'visibility', on ? 'visible' : 'none');
        lab.easeTo({ pitch: on ? 45 : 0, duration: 800 });
        tween(900, k => lab.setPaintProperty('pop-3d', 'fill-extrusion-height', ['*', ['get', 'pop'], 1500 / maxPop * (on ? k : 1 - k)]));
      };
      range.addEventListener('input', update);
      $$('.seg button').forEach(b => b.addEventListener('click', () => {
        mode = b.dataset.mode; $$('.seg button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
        range.value = mode === 'saude' ? 1000 : 800; update();
      }));
      $('#lab-3d').addEventListener('change', e => set3d(e.target.checked));
      update(); set3d($('#lab-3d').checked);
      hoverSetup(lab, $('#labtip'), () => mode);
    });
  }

  /* trilho de capítulos */
  const chapRange = c => {
    const els = c === 4 ? [$('#teste')] : c === 5 ? [$('#mapas')] : $$(`.step[data-chap="${c}"]`);
    const a = els[0].getBoundingClientRect().top + scrollY, z = els[els.length - 1].getBoundingClientRect().bottom + scrollY;
    return [a - innerHeight * .5, z - innerHeight * .5];
  };
  const onScroll = () => {
    const y = scrollY; document.body.classList.toggle('in-story', $('.scrolly').getBoundingClientRect().top < 80);
    $$('.rail a').forEach(a => { const [s0, s1] = chapRange(+a.dataset.chap), k = clamp((y - s0) / (s1 - s0));
      a.querySelector('i').style.width = (k * 100) + '%'; a.classList.toggle('on', k > 0 && k < 1); });
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
}).catch(err => { $('#legend').textContent = 'Não foi possível carregar os dados do mapa.'; console.error(err); });
}

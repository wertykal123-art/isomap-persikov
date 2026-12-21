// Doplněk „Zvířata na pastvinách“: stáda z assets/upresneni.json (stada) kreslí prohlížeč místo dlaždic, takže se hýbou.
// Každé zvíře má okna po 1,5–3 minutách: na začátku okna dojde pomalým krokem na nové místo v pastvině (u krav, ovcí a koní
// kolem středu do poloměru stáda), pak se pase s hlavou dole a občas zvedne hlavu. Část zvířat v okně leží. Mláďata (na jaře
// víc, v létě míň) se drží u matky. V noci a v zimě se stádo stáhne do hloučku (jako dřív v dlaždicích) a většina leží, na podzim
// drží skupinky. Polohy se počítají z hodin a čísla zvířete, takže všichni návštěvníci vidí totéž. Postavy po bodech 10 cm
// (jako chodci a ptáci), vrstva Lidé, jen zblízka; stromy na pastvinách a u nich (soubory po čtvercích) zvíře zakryjí.
// ?zvirata=1: v konzoli izoZvirata() (počty).
(() => {
  const ID = 'zvirata';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  let unsub = null, unsubClick = null, pop = null;

  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const layerOn = (id) => { const e = document.getElementById(id); return !e || e.checked; };
  const TEST = new URLSearchParams(location.search).has('zvirata');
  const WEATHER = { clear: 1, fog: 1, rain: 0.85, snow: 1 };

  // postavy: obdélníky [x, y, š, v, barva] v bodech 10 cm, čelem doprava, y = 0 je zem, nahoru záporně; první 4 jsou nohy.
  // barvy: b tělo, d tmavší díl (vzdálené nohy, hříva u koně), s skvrny, h hlava ovce, ostatní pevné
  const F = {
    cow: { leg: 7, up: [[-9, -7, 1.6, 7, 'd'], [-6, -7, 1.6, 7, 'b'], [5, -7, 1.6, 7, 'd'], [8, -7, 1.6, 7, 'b'],
      [-11, -15, 21, 8, 'b'], [-7, -14, 5, 4, 's'], [1, -12, 4, 3, 's'], [-4, -7.6, 3, 1.4, 'pk'], [-12, -14, 1, 7, 'd'], [-12.5, -8, 2, 1.5, 'k']],
    head: [[9, -15, 3, 5, 'b'], [11, -17.5, 4, 5, 'b'], [14, -14.5, 2, 2, 'pk'], [11.2, -18.6, 0.8, 1.2, 'hn'], [9.6, -17.4, 1.6, 1, 'b']],
    graze: [[9, -12, 3, 5, 'b'], [11, -8, 4, 5, 'b'], [13, -4.2, 2, 2, 'pk'], [9.8, -9, 1.6, 1, 'b']] },
    horse: { leg: 9, up: [[-8, -9, 1.4, 9, 'd'], [-6, -9, 1.4, 9, 'b'], [5, -9, 1.4, 9, 'd'], [7, -9, 1.4, 9, 'b'],
      [-10, -16, 18, 7, 'b'], [-12, -16, 2, 10, 'm']],
    head: [[6, -22, 4, 8, 'b'], [5, -23, 1.6, 8, 'm'], [8, -24.5, 6, 3.5, 'b'], [12.6, -22.6, 1.6, 2, 'd'], [7, -25.5, 1, 1.4, 'b']],
    graze: [[7, -15, 4, 5, 'b'], [6.2, -16, 1.6, 6, 'm'], [9, -10, 3.5, 7, 'b'], [10, -3.6, 2.4, 1.6, 'd']] },
    sheep: { leg: 4, up: [[-4, -4, 1, 4, 'k'], [-3, -4, 1, 4, 'k'], [3, -4, 1, 4, 'k'], [4, -4, 1, 4, 'k'],
      [-6, -10, 11, 6, 'b'], [-5, -11, 9, 1, 'b'], [-6.6, -9.5, 1, 2, 'b']],
    head: [[4, -11.5, 3, 4, 'h'], [3.4, -11, 1.2, 1, 'h']],
    graze: [[5, -6.5, 3, 3.4, 'h'], [4.4, -7.4, 1.2, 1, 'h']] },
    deer: { leg: 8, up: [[-5, -8, 0.8, 8, 'd'], [-4, -8, 0.8, 8, 'b'], [4, -8, 0.8, 8, 'd'], [5, -8, 0.8, 8, 'b'],
      [-6, -13, 12, 5, 'b'], [-7, -13, 1.6, 4, 'w']],
    head: [[5, -17, 2, 5, 'b'], [5.5, -19.5, 4, 2.5, 'b'], [5, -21, 1, 1.6, 'b'], [9.2, -18.6, 0.8, 1, 'k']],
    graze: [[5, -11, 2, 4, 'b'], [6, -8, 2.5, 3.4, 'b'], [5.8, -9, 0.8, 1.2, 'b']] },
    boar: { leg: 3, up: [[-5, -3, 1, 3, 'k'], [-4, -3, 1, 3, 'k'], [4, -3, 1, 3, 'k'], [5, -3, 1, 3, 'k'],
      [-7, -9, 13, 6, 'b'], [-5, -10, 9, 1, 'd'], [-7.6, -8.5, 0.8, 3, 'd']],
    head: [[5, -8.5, 4, 5, 'b'], [9, -5.5, 1.5, 2, 'sn'], [5.5, -9.8, 1, 1.5, 'd']],
    graze: [[6, -6.5, 4, 5, 'b'], [9.6, -2.2, 1.5, 2, 'sn'], [6.4, -7.6, 1, 1.5, 'd']] },
  };
  // barvy jedinců (RGB): tělo b, k tomu skvrny s a tmavší díl d
  const COL = {
    cow: [{ b: [240, 238, 232], s: [34, 32, 32], d: [214, 212, 206] }, { b: [152, 86, 46], s: [236, 232, 222], d: [120, 66, 36] },
      { b: [228, 212, 180], s: [228, 212, 180], d: [196, 180, 150] }, { b: [108, 60, 36], s: [108, 60, 36], d: [84, 46, 28] },
      { b: [44, 42, 44], s: [236, 232, 222], d: [32, 30, 32] }, { b: [240, 238, 232], s: [150, 84, 44], d: [214, 212, 206] }],
    horse: [{ b: [128, 74, 40], d: [100, 56, 30], m: [36, 28, 24] }, { b: [42, 38, 38], d: [30, 28, 28], m: [22, 20, 20] },
      { b: [176, 98, 48], d: [146, 80, 38], m: [196, 150, 96] }, { b: [214, 212, 206], d: [186, 184, 178], m: [160, 156, 150] }],
    sheep: [{ b: [236, 230, 214], h: [58, 52, 48] }, { b: [226, 218, 198], h: [236, 230, 214] }, { b: [240, 236, 224], h: [52, 46, 42] },
      { b: [216, 206, 184], h: [58, 52, 48] }, { b: [66, 58, 54], h: [40, 36, 34] }],
    deer: [{ b: [160, 98, 52], d: [134, 80, 42] }, { b: [146, 86, 44], d: [120, 70, 36] }, { b: [172, 108, 58], d: [146, 90, 48] }],
    boar: [{ b: [74, 62, 54], d: [46, 40, 36] }, { b: [62, 54, 48], d: [40, 36, 32] }, { b: [88, 74, 60], d: [54, 46, 40] }],
  };
  const MLADE = { boar: { b: [132, 92, 56], d: [214, 180, 120] }, deer: { b: [176, 110, 60], d: [150, 92, 50] } };   // selata pruhovaná, kolouch světlejší
  const FIX = { k: [30, 28, 28], w: [240, 238, 232], pk: [222, 160, 150], hn: [226, 216, 190], sn: [150, 110, 100], out: [24, 26, 32] };
  const NAME = { cow: 'Kráva', horse: 'Kůň', sheep: 'Ovce', deer: 'Srnec obecný', boar: 'Prase divoké' };
  const SPEED = { cow: 0.35, horse: 0.5, sheep: 0.45, deer: 0.6, boar: 0.45 };            // m/s krokem
  const LIE = { cow: 0.18, horse: 0.06, sheep: 0.2, deer: 0.15, boar: 0.12 };              // podíl ležících ve dne
  const MLAD = { cow: [0.4, 0.28], horse: [0.3, 0.15], sheep: [0.6, 0.35], deer: [0.5, 0.4], boar: [0.7, 0.5] };   // jaro, léto
  const shade = (c, f) => `rgb(${Math.round(c[0] * f)},${Math.round(c[1] * f)},${Math.round(c[2] * f)})`;

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D?.stada?.length) return;
      const toImg = api.toImg, gz = api.gz;
      // zvířata: pevné vlastnosti z čísla stáda a zvířete
      const ANI = [];
      D.stada.forEach(([x, y, r, typ, n, ml], hi) => {
        for (let i = 0; i < n; i++) {
          const z = hi * 1009 + i * 31 + 7, cols = COL[typ], ci = Math.floor(rnd(z) * cols.length);
          ANI.push({ hi, x, y, r, typ, ml, z, ci, c: cols[ci], i, n, win: 90 + rnd(z + 1) * 90, off: rnd(z + 2) * 1e5 });
        }
      });
      // poloměr podle období a noci (jako dřív v dlaždicích): v noci a v zimě hlouček, na podzim skupinky
      const rEff = (A, season, dark) => (dark || season === 'winter' ? Math.max(3.2, A.r * 0.16) : season === 'autumn' ? Math.max(7, A.r * 0.45) : season === 'spring' ? A.r * 0.82 : A.r);
      const spot = (A, w, R, dark) => {
        const a = (dark ? A.i / A.n : rnd(A.z * 3 + w * 1.7)) * 6.283 + (dark ? (rnd(A.z + 5) - 0.5) * 0.4 : 0), d = (dark ? 0.8 : 0) + Math.sqrt(rnd(A.z * 5 + w * 2.3)) * R;
        return [A.x + Math.cos(a) * d, A.y + Math.sin(a) * d];
      };
      // stav zvířete v čase t: poloha, směr pohybu, chůze, leží, hlava dole
      const pose = (A, t, season, dark) => {
        const R = rEff(A, season, dark);
        if (dark) {                                            // noc: stojí nebo leží v hloučku, jen se občas otočí
          const p = spot(A, 0, R, true), s = Math.floor(t / 120 + rnd(A.z) * 9);
          return { x: p[0], y: p[1], hx: rnd(A.z * 7 + s) - 0.5, hy: rnd(A.z * 11 + s) - 0.5, lie: rnd(A.z * 13 + Math.floor(t / 900)) < 0.75, graze: false, walk: false };
        }
        const T = t + A.off, w = Math.floor(T / A.win), f = T - w * A.win;
        const lie = rnd(A.z * 17 + w * 3.1) < LIE[A.typ] * (season === 'winter' ? 1.8 : 1);
        const a = spot(A, w - 1, R), b = lie ? a : spot(A, w, R), d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / SPEED[A.typ];
        const hx = d > 0.1 ? b[0] - a[0] : rnd(A.z * 19 + w) - 0.5, hy = d > 0.1 ? b[1] - a[1] : rnd(A.z * 23 + w) - 0.5;
        if (f < dur) { const g = f / dur; return { x: a[0] + (b[0] - a[0]) * g, y: a[1] + (b[1] - a[1]) * g, hx, hy, walk: true, lie: false, graze: false }; }
        const k = Math.floor((f - dur) / 6);                     // pase se, po 6 s občas zvedne hlavu (srnky častěji)
        return { x: b[0], y: b[1], hx, hy, walk: false, lie, graze: !lie && rnd(A.z * 29 + w * 7 + k) > (A.typ === 'deer' ? 0.45 : 0.25) };
      };

      // stromy na pastvinách (data čtverců mají jen stromy u cest): stáhnou se, až je stádo vidět zblízka
      const maStromy = new Set(), stromy = (hi) => { for (const k of D.st?.[hi] || []) if (!maStromy.has(k)) { maStromy.add(k); fetch(`doplnky/${ID}/stromy_${k}.json?${D.stromy[k]}`).then((r) => (r.ok ? r.json() : [])).then(api.addTrees).catch(() => {}); } };

      const drawn = [];                                      // zvířata na obrazovce v posledním snímku [x, y, š, v, druh]
      if (TEST) window.izoZvirata = () => ({ stada: D.stada.length, zvirat: ANI.length, kresleno: drawn.length });
      // hotové postavy v mezipaměti (druh, barva, mládě, póza, krok, směr) pro dané přiblížení a světlo: kreslení je pak jedno drawImage
      const SPR = new Map(), OCC = new Map(); let sprKey = '', FN = 1;
      const sprite = (A, young, lie, graze, wp, dir, uu, dark, outline) => {
        const M = F[A.typ], c = young && MLADE[A.typ] ? MLADE[A.typ] : A.c, col = (q) => shade(c[q] || FIX[q] || c.b, FN);
        let rects = [...M.up, ...(graze ? M.graze : M.head)];
        if (lie) rects = rects.slice(4).map(([x, y, w, h, q]) => [x, y + M.leg * 0.8, w, h, q]);
        else if (wp) rects = rects.map((r, i) => (i < 4 ? [r[0] + (i % 2 ? 0.7 : -0.7) * wp, ...r.slice(1)] : r));
        const ox = Math.ceil(17 * uu) + 3, oy = Math.ceil(27 * uu) + 3, cv = document.createElement('canvas');
        cv.width = ox * 2; cv.height = oy + Math.ceil(3 * uu) + 3;
        const g = cv.getContext('2d'), Q = (x, y, w, h) => [Math.round(ox + (dir > 0 ? x : -x - w) * uu), Math.round(oy + y * uu), Math.max(1, Math.round(w * uu)), Math.max(1, Math.round(h * uu))];
        if (!dark) {                                           // stín na trávě (slunce zprava zezadu jako v dlaždicích)
          const bw = M.up[4][2] * uu * 0.55;
          g.fillStyle = 'rgba(30,44,16,0.28)'; g.beginPath(); g.ellipse(ox - bw * 0.45, oy, bw, Math.max(1, bw * 0.28), 0, 0, 6.283); g.fill();
        }
        if (outline) { g.fillStyle = 'rgba(24,26,32,0.8)'; for (const [x, y, w, h] of rects) { const q = Q(x, y, w, h); g.fillRect(q[0] - 1, q[1] - 1, q[2] + 2, q[3] + 2); } }
        for (const [x, y, w, h, q] of rects) { g.fillStyle = col(q); g.fillRect(...Q(x, y, w, h)); }
        return { c: cv, ox, oy };
      };
      const unit = (view) => Math.abs(toImg(0, 0, 1)[1] - toImg(0, 0, 0)[1]) * 0.1 * view.sx;
      unsub = api.onFrame((ctx, view) => {
        drawn.length = 0;
        if (!layerOn('l-people')) return;
        const { night, season, sx, ox, oy } = view, t = Date.now() / 1000, u = unit(view);
        if (u < 0.15) return;
        const dark = night > 0.6, fN = Math.round((1 - 0.55 * Math.min(1, night)) * 40) / 40, sk = `${Math.round(u * 100)}|${fN}|${dark}`;
        if (sk !== sprKey) { sprKey = sk; SPR.clear(); FN = fN; }
        const share = (WEATHER[view.weather] ?? 1) * (view.eco ? 0.7 : 1);
        // stádo je vidět, když jeho kruh (poloměr r m = r * 10 * u bodů, ×2 na izometrii) zasahuje do obrazovky
        const herdVis = D.stada.map(([x, y, r], hi) => { const p = toImg(x, y, gz(x, y)); const v = view.vis(p[0], p[1], r * 20 * u + 60); if (v && u >= 0.3) stromy(hi); return v; });
        const list = [];
        const add = (x, y, A, P, young, side) => {
          const z = gz(x, y), ip = toImg(x, y, z);
          if (!view.vis(ip[0], ip[1], 30)) return;
          const ok = A.z * 16 + (young ? 1 + side : 0), o = OCC.get(ok);   // zakrytí jen po 0,5 s (zvířata se hýbou pomalu)
          let hid = o && t - o[0] < 0.5 ? o[1] : null;
          if (hid === null) { hid = api.occluded(x, y, z + (young ? 0.3 : 0.6)); OCC.set(ok, [t, hid]); }
          if (hid) return;
          const a = toImg(x, y, 0), b = toImg(x + P.hx, y + P.hy, 0);
          list.push([ip, A, P, young, b[0] >= a[0] ? 1 : -1, side]);
        };
        const kids = season === 'spring' ? 0 : season === 'summer' ? 1 : -1;
        for (const A of ANI) {
          if (!herdVis[A.hi] || rnd(A.z + 77) >= share) continue;
          const P = pose(A, t, season, dark);
          add(P.x, P.y, A, P, false, 0);
          if (A.ml && kids >= 0 && rnd(A.z * 37) < MLAD[A.typ][kids]) {          // mládě u matky (prasata víc selat)
            const nY = A.typ === 'boar' ? 2 + Math.floor(rnd(A.z * 41) * 3) : 1, l = Math.hypot(P.hx, P.hy) || 1, fx = P.hx / l, fy = P.hy / l;
            for (let j = 0; j < nY; j++) {
              const s = (rnd(A.z * 43 + j) < 0.5 ? -1 : 1) * (1.1 + j * 0.5), back = 0.6 + j * 0.7 + (P.walk ? 0.8 : 0);
              add(P.x - fx * back - fy * s, P.y - fy * back + fx * s, A, { ...P, graze: P.graze && j % 2 === 0 }, true, j);
            }
          }
        }
        list.sort((p, q) => p[0][1] - q[0][1]);
        for (const [ip, A, P, young, dir] of list) {
          const X = Math.round(ox + ip[0] * sx), Y = Math.round(oy + ip[1] * sx), k = young ? (A.typ === 'boar' ? 0.42 : 0.6) : 1, uu = u * k;
          const wp = P.walk ? (Math.sin(t * 5 + A.z) > 0 ? 1 : -1) : 0, pz = P.lie ? 'l' : P.graze ? 'g' : 'h';
          const key = `${A.typ}${A.ci}${young ? 'y' : ''}${pz}${wp}${dir}`;
          let spr = SPR.get(key); if (!spr) { spr = sprite(A, young, P.lie, P.graze, wp, dir, uu, dark, u >= 0.3); SPR.set(key, spr); }
          ctx.drawImage(spr.c, X - spr.ox, Y - spr.oy);
          const Q = (x, y, w, h) => [Math.round(X + (dir > 0 ? x : -x - w) * uu), Math.round(Y + y * uu), Math.max(1, Math.round(w * uu)), Math.max(1, Math.round(h * uu))];
          const bx = Q(-12, -26, 26, 26); drawn.push([bx[0], bx[1], bx[2], bx[3], A.typ]);
        }
      }, { layer: 'world' });

      // kliknutí na zvíře: bublina s druhem a upozorněním, že jde o ilustraci (jako u ptáků)
      const closePop = () => { if (pop) { pop.remove(); pop = null; } };
      unsubClick = api.onMapClick?.((e) => {
        closePop();
        const r = document.getElementById('osd')?.getBoundingClientRect(), pad = 6;
        const hit = [...drawn].reverse().find(([x, y, w, h]) => e.screenX >= x - pad && e.screenX <= x + w + pad && e.screenY >= y - pad && e.screenY <= y + h + pad);
        if (!r || !hit) return false;
        pop = document.createElement('div');
        pop.style.cssText = 'position:fixed;z-index:50;max-width:260px;padding:8px 10px;border-radius:6px;background:rgba(24,26,32,.92);color:#f2f2ee;'
          + 'font:13px/1.35 system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.4)';
        if (matchMedia('(max-width: 640px)').matches) Object.assign(pop.style, { left: '8px', right: '8px', maxWidth: 'none', bottom: 'calc(72px + env(safe-area-inset-bottom, 0px))' });
        else { pop.style.left = `${Math.min(r.left + e.screenX + 12, innerWidth - 272)}px`; pop.style.top = `${Math.max(8, r.top + e.screenY - 70)}px`; }
        const b = document.createElement('b'); b.textContent = `${NAME[hit[4]]} · ilustrační`; pop.appendChild(b);
        const tx = document.createElement('div'); tx.textContent = 'Zvířata na mapě jsou ilustrační: pohyb je vymyšlený podle hodin, místo pastviny a počty podle místních.';
        pop.appendChild(tx); document.body.appendChild(pop);
        return true;
      }, { priority: 4 });
    },
    onDestroy() { if (unsub) unsub(); if (unsubClick) unsubClick(); if (pop) pop.remove(); },
  });
})();

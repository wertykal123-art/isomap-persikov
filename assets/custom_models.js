// Vlastní modely dominant Havlíčkovy Borové (napárované přes assets/dominanty.json, "lm").
export const landmarks = {
  // Pomník Karla Havlíčka Borovského na náměstí: kamenná terasa s litinovým plotem, podstavec, pískovcová socha s napřaženou paží
  pomnik_khb(b, { X, frameAt, ring, pushBox }) {
    const x = (b.p[0][0] + b.p[2][0]) / 2, y = (b.p[0][1] + b.p[2][1]) / 2, g = b.g, f = frameAt(x, y, 0, 0);
    const kamen = [0.56, 0.53, 0.48], zula = [0.80, 0.79, 0.76], piskovec = [0.74, 0.66, 0.52], litina = [0.20, 0.21, 0.22], aw = [0, 1, 1, 0];
    ring(X, f, 4.6, 4.6, b.b, g + 0.9, 14, kamen, aw);                       // terasa
    ring(X, f, 4.6, 0.001, g + 0.9, g + 0.95, 14, [0.42, 0.55, 0.30], aw);   // tráva na terase
    for (let i = 0; i < 28; i++) {                                           // plot ze sloupků
      const a = i / 28 * Math.PI * 2, c = Math.cos(a) * 4.4, s = Math.sin(a) * 4.4;
      pushBox(X, f, c - 0.05, c + 0.05, s - 0.05, s + 0.05, g + 0.9, g + 1.9, litina, aw);
    }
    ring(X, f, 4.45, 4.45, g + 1.75, g + 1.9, 28, litina, aw);
    pushBox(X, f, -1.3, 1.3, -1.3, 1.3, g + 0.9, g + 1.6, zula, aw);         // stupně
    pushBox(X, f, -0.95, 0.95, -0.95, 0.95, g + 1.6, g + 2.2, zula, aw);
    pushBox(X, f, -0.7, 0.7, -0.7, 0.7, g + 2.2, g + 4.2, zula, aw);           // dřík podstavce
    pushBox(X, f, -0.85, 0.85, -0.85, 0.85, g + 4.2, g + 4.5, zula, aw);       // římsa
    pushBox(X, f, -0.4, 0.4, -0.3, 0.3, g + 4.5, g + 6.0, piskovec, aw);       // postava v plášti
    pushBox(X, f, -0.18, 0.18, -0.16, 0.16, g + 6.0, g + 6.4, piskovec, aw);   // hlava
    pushBox(X, f, 0.3, 0.5, -0.1, 0.1, g + 5.6, g + 6.6, piskovec, aw);        // napřažená paže
    return true;
  },

  // Chalupa v Peršíkově (č.ev. 10) podle fotek majitele a ortofota ČÚZK: dřevěný dům ze svislých prken s červenou plechovou
  // střechou a krytým zápražím na jihu, žlutý omítnutý přístavek s vysokým komínem (udírna?), žlutá garáž se strmou střechou
  // štítem k silnici a dřevěná kůlna s plechovou střechou a kouřovodem. Rámec domu: s podél silnice k SSV, +t k silnici.
  chalupa_ev10(b, { X, frameAt, pushBox, pushQuad, pushTri }) {
    const cx = (b.p[0][0] + b.p[2][0]) / 2, cy = (b.p[0][1] + b.p[2][1]) / 2, g = b.g, z0 = b.b, A = 68.4 * Math.PI / 180;
    const at = (s, t, a = 0) => frameAt(cx + Math.cos(A) * s - Math.sin(A) * t, cy + Math.sin(A) * s + Math.cos(A) * t, g, A + a);
    const WALL = [0, 1, 0, 0], ROOF = [0, 1, 1, 0], LIT = [1, 1, 0, 0];
    const box = (f, s0, s1, t0, t1, h0, h1, c, aw = WALL, top) => pushBox(X, f, s0, s1, t0, t1, h0, h1, c, aw, top);
    // sedlová střecha s hřebenem podél s: krytina, štíty ve barvě stěny, čelní prkna
    const sedlo = (f, s0, s1, t0, t1, e, r, ov, krytina, stit, celo) => {
      const tm = (t0 + t1) / 2, dz = ov * (r - e) / ((t1 - t0) / 2);
      for (const [ta, tb] of [[t0 - ov, tm], [t1 + ov, tm]]) pushQuad(X, f(s0 - ov, ta, e - dz), f(s1 + ov, ta, e - dz), f(s1 + ov, tb, r), f(s0 - ov, tb, r), krytina, ROOF);
      for (const s of [s0, s1]) pushTri(X, f(s, t0, e), f(s, t1, e), f(s, tm, r), stit, WALL);
      for (const s of [s0 - ov, s1 + ov]) for (const [ta, tb] of [[t0 - ov, tm], [t1 + ov, tm]])
        pushQuad(X, f(s, ta, e - dz), f(s, tb, r), f(s, tb, r - 0.2), f(s, ta, e - dz - 0.2), celo, WALL);
    };
    const PRKNA = [0.47, 0.31, 0.19], SPARA = [0.36, 0.23, 0.14], STIT_TMAVY = [0.26, 0.22, 0.20], CERVENA = [0.70, 0.17, 0.13];
    const ZLUTA = [0.90, 0.77, 0.43], ONDULIN = [0.40, 0.17, 0.13], HNEDA = [0.36, 0.20, 0.13], VRATA = [0.66, 0.33, 0.15];
    const OKNO = [0.20, 0.22, 0.24], ZACLONA = [0.86, 0.85, 0.80], OKENICE = [0.46, 0.45, 0.42], PLECH = [0.62, 0.64, 0.66], DREVO = [0.58, 0.45, 0.30];

    // dům: stěny s ∈ ⟨-1.9, 3.6⟩, zápraží na jihu pod prodlouženou střechou, nízký sklon (~25°)
    const f = at(0, 0), E = 2.7, RR = 4.0;
    box(f, -1.9, 3.6, -2.85, 2.85, z0 - g, 0.35, [0.55, 0.54, 0.50]);                 // podezdívka
    box(f, -1.9, 3.6, -2.85, 2.85, 0.35, E, PRKNA);
    for (let s = -1.7; s < 3.5; s += 0.45) for (const t of [-2.86, 2.86]) box(f, s, s + 0.05, t - 0.01, t + 0.01, 0.35, E, SPARA);   // svislé spáry prken
    sedlo(f, -3.8, 3.6, -2.85, 2.85, E, RR, 0.45, CERVENA, STIT_TMAVY, [0.60, 0.16, 0.12]);   // štíty tmavě obité
    for (const s of [-3.65, -1.95]) for (const t of [-2.65, 2.65]) box(f, s - 0.07, s + 0.07, t - 0.07, t + 0.07, 0.3, E, PRKNA);   // sloupky zápraží
    box(f, -3.8, -1.9, -2.85, 2.85, 0.0, 0.3, [0.60, 0.58, 0.54]);                     // podlaha zápraží
    for (const [s0, s1] of [[-1.3, 0.1], [0.9, 2.3]]) {                                // okna k silnici s okenicemi a záclonami
      box(f, s0, s1, 2.85, 2.9, 1.0, 2.1, ZACLONA, LIT); box(f, s0 + 0.05, s1 - 0.05, 2.9, 2.91, 1.55, 2.05, OKNO, LIT);
      for (const s of [s0 - 0.55, s1]) box(f, s, s + 0.55, 2.85, 2.93, 0.95, 2.15, OKENICE);
    }
    box(f, -1.5, 0.5, -2.95, -2.85, 1.0, 2.0, ZACLONA, LIT);                            // okno do zahrady
    box(f, -0.4, 2.0, 2.85, 3.4, 0.0, 0.95, DREVO);                                     // polena pod okny
    box(f, -0.4, 2.0, 3.39, 3.41, 0.0, 0.95, [0.66, 0.52, 0.36]);
    box(f, 1.4, 1.62, -0.2, 0.0, 3.4, 4.35, [0.25, 0.25, 0.27]);                       // nerezový komínek
    for (const t of [-3.3, 3.3]) box(f, -3.8, 3.6, t - 0.08, t + 0.08, E - 0.35, E - 0.2, [0.55, 0.18, 0.12]);   // okapy
    box(f, 3.55, 3.7, 3.25, 3.4, 0.0, E - 0.2, [0.55, 0.18, 0.12]);                   // svod

    // žlutý přístavek na severu, ustoupený od silnice, nízká střecha z vlnité krytiny, vysoký žlutý komín (udírna?)
    const fp = at(5.5, -0.7), Ep = 2.4;
    box(fp, -1.9, 1.9, -2.3, 2.3, z0 - g, Ep, ZLUTA);
    sedlo(fp, -1.9, 1.9, -2.3, 2.3, Ep, 3.15, 0.35, ONDULIN, ZLUTA, HNEDA);
    box(fp, -1.2, -0.3, 2.3, 2.36, 0.0, 2.0, [0.60, 0.30, 0.15]);                       // dveře
    box(fp, 0.3, 0.9, 2.3, 2.36, 1.1, 1.8, OKNO, LIT);
    box(fp, 1.3, 1.95, 1.4, 2.05, 0.0, 6.2, ZLUTA, ROOF);                               // komín
    box(fp, 1.38, 1.87, 1.48, 1.97, 6.2, 6.3, [0.70, 0.22, 0.16]);
    box(fp, 1.55, 1.7, 1.65, 1.8, 6.3, 6.75, PLECH); box(fp, 1.45, 1.8, 1.55, 1.9, 6.75, 6.85, PLECH, ROOF);   // nerezová hlavice

    // garáž: 4,1 × 6 m, štít s vraty k silnici (+t), strmá střecha z vlnité krytiny
    const fg = at(16.4, 1.95, Math.PI / 2), Eg = 2.75;                                 // v rámci garáže s = napříč domem, t podél
    box(fg, -3.0, 3.0, -2.05, 2.05, z0 - g, Eg, ZLUTA);
    sedlo(fg, -3.0, 3.0, -2.05, 2.05, Eg, 5.1, 0.35, ONDULIN, ZLUTA, HNEDA);
    box(fg, 3.0, 3.06, -1.0, 1.0, 0.0, 2.3, VRATA);                                   // vrata ke silnici
    box(fg, 3.0, 3.08, -0.02, 0.02, 0.0, 2.3, [0.50, 0.24, 0.10]);
    box(fg, 3.0, 3.06, -0.45, 0.45, 3.3, 4.1, OKNO, LIT);                             // okénko ve štítu
    box(fg, 0.1, 1.0, 2.05, 2.11, 0.0, 2.0, [0.55, 0.30, 0.15]);                    // boční dveře k domu
    box(fg, -1.4, -0.6, 2.05, 2.11, 1.3, 1.9, [0.88, 0.88, 0.86]);
    for (const t of [-2.4, 2.4]) box(fg, -3.35, 3.35, t - 0.07, t + 0.07, Eg - 0.4, Eg - 0.26, PLECH);

    // vysoký tújový živý plot podél silnice s brankou k domu a laťkovou brankou před garáží, sloupky elektroměru
    const TUJE = [0.19, 0.29, 0.15], TUJE_V = [0.23, 0.34, 0.18];
    for (const [s0, s1] of [[-9.0, 0.2], [1.7, 14.4], [18.4, 21.0]]) box(f, s0, s1, 5.2, 6.0, 0.0, 2.15, TUJE, ROOF, TUJE_V);
    box(f, 0.25, 1.65, 5.55, 5.6, 0.0, 1.5, [0.25, 0.45, 0.30]);                       // zelená branka
    for (let s = 14.5; s < 18.4; s += 0.22) box(f, s, s + 0.1, 5.55, 5.6, 0.0, 1.35, [0.40, 0.30, 0.22]);   // laťky před garáží
    box(f, 14.45, 18.4, 5.53, 5.62, 0.9, 1.0, [0.36, 0.27, 0.20]);
    box(f, -1.3, -0.85, 6.05, 6.5, 0.0, 1.5, [0.86, 0.84, 0.80], ROOF); box(f, -0.6, -0.1, 6.05, 6.45, 0.0, 1.0, [0.82, 0.80, 0.76], ROOF);
    // dřevěná kůlna severně od garáže: plechová střecha, kouřovod
    const fk = at(30.4, 8.9, Math.PI / 2), Ek = 2.1;
    box(fk, -1.2, 1.2, -1.1, 1.1, z0 - g, Ek, [0.55, 0.40, 0.26]);
    for (let s = -1.0; s < 1.2; s += 0.4) box(fk, 1.2, 1.22, s, s + 0.04, 0.0, Ek, [0.42, 0.30, 0.19]);
    sedlo(fk, -1.2, 1.2, -1.1, 1.1, Ek, 2.85, 0.25, [0.74, 0.76, 0.78], [0.55, 0.40, 0.26], [0.50, 0.36, 0.22]);
    box(fk, 1.2, 1.24, -0.4, 0.4, 0.0, 1.8, [0.40, 0.28, 0.18]);                      // dvířka
    box(fk, 0.6, 0.72, 0.5, 0.62, 2.3, 3.4, [0.12, 0.12, 0.13]);                       // kouřovod
    return true;
  },
  // drobné stavby z OpenStreetMap (historic=wayside_cross/wayside_shrine, memorial, bell_tower): malé ilustrační modely
  // na bodu z OSM; natočení v "spec.a" (° od východu), bez něj 0. Skutečný vzhled jednotlivých křížů neznáme.
  kriz(b, c) { return drobna(b, c, (box, f) => {
    const ZULA = [0.62, 0.60, 0.56], ZULA2 = [0.70, 0.68, 0.64], LITINA = [0.16, 0.17, 0.19];
    box(f, -0.55, 0.55, -0.55, 0.55, 0, 0.25, ZULA);                      // stupeň
    box(f, -0.32, 0.32, -0.32, 0.32, 0.25, 1.35, ZULA2);                   // podstavec
    box(f, -0.38, 0.38, -0.38, 0.38, 1.35, 1.5, ZULA);                     // římsa
    box(f, -0.05, 0.05, -0.05, 0.05, 1.5, 3.1, LITINA);                    // kříž
    box(f, -0.36, 0.36, -0.05, 0.05, 2.55, 2.65, LITINA);
    box(f, -0.08, 0.08, -0.1, -0.05, 2.15, 2.6, [0.78, 0.70, 0.52]);      // korpus
  }); },
  bozi_muka(b, c) { return drobna(b, c, (box, f, { pushQuad, X }) => {
    const OMITKA = [0.86, 0.84, 0.78], SOKL = [0.58, 0.56, 0.52], NIKA = [0.24, 0.22, 0.24], STR = [0.50, 0.22, 0.16];
    box(f, -0.4, 0.4, -0.4, 0.4, 0, 0.35, SOKL);
    box(f, -0.3, 0.3, -0.3, 0.3, 0.35, 2.1, OMITKA);                       // pilíř
    box(f, -0.45, 0.45, -0.45, 0.45, 2.1, 2.9, OMITKA);                    // hlava s nikami
    for (const [s0, s1, t0, t1] of [[-0.2, 0.2, -0.46, -0.45], [-0.2, 0.2, 0.45, 0.46], [-0.46, -0.45, -0.2, 0.2], [0.45, 0.46, -0.2, 0.2]])
      box(f, s0, s1, t0, t1, 2.25, 2.75, NIKA);
    const r = 0.6, z = 2.95, top = 3.55, ROOF = [0, 1, 1, 0];
    box(f, -0.52, 0.52, -0.52, 0.52, 2.9, 2.95, SOKL);
    for (const [a, bb, cc, d] of [[[-r, -r], [r, -r], [0, 0], 0], [[r, -r], [r, r], [0, 0], 0], [[r, r], [-r, r], [0, 0], 0], [[-r, r], [-r, -r], [0, 0], 0]])
      pushQuad(X, f(a[0], a[1], z), f(bb[0], bb[1], z), f(cc[0] + 0.01, cc[1], top), f(cc[0], cc[1], top), STR, ROOF);
    box(f, -0.03, 0.03, -0.03, 0.03, top, top + 0.45, [0.20, 0.20, 0.22]);
    box(f, -0.15, 0.15, -0.03, 0.03, top + 0.27, top + 0.33, [0.20, 0.20, 0.22]);
  }); },
  stela(b, c) { return drobna(b, c, (box, f, { pushQuad, pushTri, X }) => {   // moderní stéla: tmavý válec se svislou drážkou a nerezovým pásem
    const K = [0.26, 0.28, 0.30], DRAZKA = [0.10, 0.11, 0.12], NEREZ = [0.80, 0.81, 0.82], DLAZBA = [0.62, 0.62, 0.60], AW = [0, 1, 1, 0];
    box(f, -0.7, 0.7, -1.5, -0.55, 0, 0.06, DLAZBA);                          // betonová deska před stélou (ke kameře)
    const N = 20, R = 0.42, H = 2.85, G0 = -Math.PI / 2 - 0.13, G1 = -Math.PI / 2 + 0.13;   // drážka na straně ke kameře
    const pt = (a, r, z) => f(Math.cos(a) * r, Math.sin(a) * r, z);
    const pas = (z0, z1, col, r) => { for (let i = 0; i < N; i++) { const a0 = i / N * 2 * Math.PI - Math.PI / 2 + 0.13, a1 = (i + 1) / N * 2 * Math.PI - Math.PI / 2 + 0.13;
      const b1 = Math.min(a1, G0 + 2 * Math.PI); if (b1 > a0) pushQuad(X, pt(a0, r, z0), pt(b1, r, z0), pt(b1, r, z1), pt(a0, r, z1), col, AW); } };
    pas(0, 2.0, K, R); pas(2.0, 2.22, NEREZ, R + 0.01); pas(2.22, H, K, R);
    const ri = 0.26, hl = H - 0.12;                                           // drážka: zapuštěné dno a dva boky; levá půlka nižší
    pushQuad(X, pt(G0, ri, 0), pt(G1, ri, 0), pt(G1, ri, hl), pt(G0, ri, hl), DRAZKA, AW);
    pushQuad(X, pt(G0, R, 0), pt(G0, ri, 0), pt(G0, ri, H), pt(G0, R, H), DRAZKA, AW);
    pushQuad(X, pt(G1, ri, 0), pt(G1, R, 0), pt(G1, R, hl), pt(G1, ri, hl), DRAZKA, AW);
    for (let i = 0; i < N; i++) {                                             // víko: půlka vpravo od drážky výš
      const a0 = G1 + i / N * (2 * Math.PI - 0.26), a1 = G1 + (i + 1) / N * (2 * Math.PI - 0.26), z = a0 < G1 + Math.PI ? hl : H;
      pushTri(X, f(0, 0, z), pt(a0, R, z), pt(a1, R, z), K, AW);
    }
  }); },
  obelisk(b, c) { return drobna(b, c, (box, f) => {
    const K = [0.58, 0.57, 0.54], K2 = [0.66, 0.65, 0.62];
    box(f, -0.8, 0.8, -0.8, 0.8, 0, 0.3, K);
    box(f, -0.5, 0.5, -0.5, 0.5, 0.3, 1.1, K2);
    for (let i = 0; i < 8; i++) { const w = 0.32 - i * 0.03; box(f, -w, w, -w, w, 1.1 + i * 0.3, 1.4 + i * 0.3, i % 2 ? K : K2); }
    box(f, -0.06, 0.06, -0.06, 0.06, 3.5, 3.7, K);
  }); },
  zvonicka(b, c) { return drobna(b, c, (box, f, { pushQuad, X }) => {
    const DREVO = [0.46, 0.33, 0.21], PRKNA = [0.55, 0.40, 0.26], STR = [0.32, 0.30, 0.30], ZVON = [0.72, 0.56, 0.26], ROOF = [0, 1, 1, 0];
    box(f, -0.9, 0.9, -0.9, 0.9, 0, 0.3, [0.56, 0.54, 0.50]);
    for (const s of [-0.75, 0.68]) for (const t of [-0.75, 0.68]) box(f, s, s + 0.07, t, t + 0.07, 0.3, 4.2, DREVO);
    for (const [s0, s1, t0, t1] of [[-0.8, 0.8, -0.8, -0.74], [-0.8, 0.8, 0.74, 0.8], [-0.8, -0.74, -0.8, 0.8], [0.74, 0.8, -0.8, 0.8]])
      box(f, s0, s1, t0, t1, 0.3, 2.6, PRKNA);                             // obitý spodek
    box(f, -0.18, 0.18, -0.18, 0.18, 3.0, 3.5, ZVON);                       // zvon
    box(f, -0.9, 0.9, -0.9, 0.9, 4.2, 4.3, DREVO);
    const r = 1.05, z = 4.3, top = 5.9;
    for (const [a, bb] of [[[-r, -r], [r, -r]], [[r, -r], [r, r]], [[r, r], [-r, r]], [[-r, r], [-r, -r]]])
      pushQuad(X, f(a[0], a[1], z), f(bb[0], bb[1], z), f(0.01, 0, top), f(0, 0, top), STR, ROOF);
    box(f, -0.03, 0.03, -0.03, 0.03, top, top + 0.5, [0.20, 0.20, 0.22]);
    box(f, -0.17, 0.17, -0.03, 0.03, top + 0.3, top + 0.36, [0.20, 0.20, 0.22]);
  }); },
  kaplicka(b, c) { return drobna(b, c, (box, f, { pushQuad, pushTri, X }) => {
    const OM = [0.90, 0.88, 0.82], SOKL = [0.60, 0.58, 0.54], STR = [0.58, 0.24, 0.17], DV = [0.36, 0.24, 0.16], ROOF = [0, 1, 1, 0], WALL = [0, 1, 0, 0];
    box(f, -1.3, 1.3, -1.0, 1.0, 0, 0.3, SOKL);
    box(f, -1.2, 1.2, -0.9, 0.9, 0.3, 2.6, OM);
    box(f, -1.21, -1.2, -0.35, 0.35, 0.3, 2.0, DV);                         // dveře v průčelí (-s)
    const e = 2.6, top = 3.9, o = 0.15;
    for (const [ta, tb] of [[-0.9 - o, 0], [0.9 + o, 0]]) pushQuad(X, f(-1.2 - o, ta, e - 0.1), f(1.2 + o, ta, e - 0.1), f(1.2 + o, tb, top), f(-1.2 - o, tb, top), STR, ROOF);
    for (const s of [-1.2, 1.2]) pushTri(X, f(s, -0.9, e), f(s, 0.9, e), f(s, 0, top), OM, WALL);
    box(f, -1.05, -0.75, -0.15, 0.15, top - 0.2, top + 0.5, OM);           // sanktusník
    box(f, -0.93, -0.87, -0.03, 0.03, top + 0.5, top + 0.95, [0.20, 0.20, 0.22]);
  }); },
  // důlní vozík (huntík) na kousku koleje u bývalé šachty Tereza
  vozik(b, c) { return drobna(b, c, (box, f) => {
    const STERK = [0.55, 0.52, 0.47], PRAZEC = [0.36, 0.27, 0.19], KOLEJ = [0.30, 0.28, 0.27], KORBA = [0.44, 0.24, 0.15], RAM = [0.20, 0.20, 0.21];
    box(f, -2.2, 2.2, -0.7, 0.7, 0, 0.12, STERK);
    for (let s = -2.0; s <= 2.01; s += 0.5) box(f, s - 0.08, s + 0.08, -0.55, 0.55, 0.12, 0.2, PRAZEC);
    for (const t of [-0.32, 0.27]) box(f, -2.2, 2.2, t, t + 0.05, 0.2, 0.3, KOLEJ);
    for (const s of [-0.4, 0.3]) for (const t of [-0.36, 0.26]) box(f, s, s + 0.1, t, t + 0.1, 0.24, 0.5, RAM);   // kola
    box(f, -0.6, 0.6, -0.36, 0.36, 0.45, 0.55, RAM);                       // rám
    box(f, -0.65, 0.65, -0.42, 0.42, 0.55, 1.15, KORBA);                   // korba
    box(f, -0.55, 0.55, -0.32, 0.32, 1.14, 1.16, [0.30, 0.17, 0.11]);      // vnitřek
    for (const s of [-0.66, 0.62]) box(f, s, s + 0.04, -0.43, 0.43, 0.85, 0.95, RAM);   // obruče
  }); },
};

function drobna(b, { X, frameAt, pushBox, pushQuad, pushTri }, kresli) {
  const x = (b.p[0][0] + b.p[2][0]) / 2, y = (b.p[0][1] + b.p[2][1]) / 2, g = b.g, a = (b.a || 0) * Math.PI / 180;
  const f0 = frameAt(x, y, 0, a), f = (s, t, z) => f0(s, t, g + z);
  const box = (ff, s0, s1, t0, t1, z0, z1, col, aw = [0, 1, 1, 0]) => pushBox(X, ff, s0, s1, t0, t1, z0, z1, col, aw);
  if (b.b < g) box(f, -0.3, 0.3, -0.3, 0.3, b.b - g, 0, [0.55, 0.53, 0.49]);   // základ do svahu
  kresli(box, f, { X, pushQuad, pushTri });
  return true;
}

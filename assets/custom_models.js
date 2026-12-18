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
};

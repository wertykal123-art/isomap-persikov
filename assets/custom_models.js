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
};

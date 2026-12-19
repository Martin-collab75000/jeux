/* Carte du monde dessinée sur un canvas (projection de Mercator : un cap constant y est une ligne droite). */
const Carte = (function () {
  "use strict";
  const JAUNE = "#ffcc00", ENCRE = "#17181c", ROUGE = "#e0241b";
  const c = document.getElementById("carte"), g = c.getContext("2d");
  const rad = Math.PI / 180;
  const versMonde = ({ lat, lng }) => ({ x: (lng + 180) / 360, y: .5 - Math.log(Math.tan(Math.PI / 4 + Math.max(-84, Math.min(84, lat)) * rad / 2)) / (2 * Math.PI) });

  // Terres : un seul tracé, préparé une fois
  const terres = new Path2D();
  FOND_CARTE.pays.features.forEach((f) => {
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    polys.forEach((p) => p.forEach((anneau) => {
      anneau.forEach(([lng, lat], i) => { const m = versMonde({ lat, lng }); if (i) terres.lineTo(m.x, m.y); else terres.moveTo(m.x, m.y); });
      terres.closePath();
    }));
  });

  let vue = { x: .5, y: .42, l: 1 };     // centre et largeur visible, en fractions du monde
  let scene = { traits: [], lieux: [], avion: null };
  let W = 0, H = 0, R = 1, visible = 0, marges = { haut: 0, bas: 0, droite: 0 };
  const reduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function taille() {
    R = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    c.width = W * R; c.height = H * R; dessiner();
  }
  const centreY = () => (marges.haut + H - marges.bas) / 2;
  const centreX = () => (W - marges.droite) / 2;
  const ecran = (p) => ({ x: centreX() + (p.x - vue.x) * W / vue.l, y: centreY() + (p.y - vue.y) * W / vue.l });

  function avion(x, y, cap, t) {
    g.save(); g.translate(x, y); g.rotate(cap * rad); g.scale(t, t);
    const p = new Path2D("M0-24C3-24 4-19 4-14L4-6 23 6 23 11 4 6 3 16 9 21 9 24 0 22-9 24-9 21-3 16-4 6-23 11-23 6-4-6-4-14C-4-19-3-24 0-24Z");
    g.lineJoin = "round"; g.lineWidth = 6; g.strokeStyle = "#fff"; g.stroke(p); g.fillStyle = ROUGE; g.fill(p); g.restore();
  }
  function dessiner() {
    g.setTransform(R, 0, 0, R, 0, 0);
    g.fillStyle = JAUNE; g.fillRect(0, 0, W, H);
    if (visible <= 0) return;
    g.globalAlpha = visible;
    const k = W / vue.l;
    for (const d of [-1, 0, 1]) {
      g.save(); g.translate(centreX() - (vue.x - d) * k, centreY() - vue.y * k); g.scale(k, k);
      g.fillStyle = ENCRE; g.fill(terres); g.strokeStyle = JAUNE; g.lineWidth = .8 / k; g.globalAlpha = visible * .45; g.stroke(terres);
      g.restore();
    }
    scene.traits.forEach((t) => {
      const a = ecran(t.de), b = ecran(t.a);
      g.lineCap = "round";
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y);
      g.setLineDash([]); g.strokeStyle = t.pointille ? ENCRE : "#fff"; g.lineWidth = t.fin ? 5 : 8; g.stroke();
      g.setLineDash(t.pointille ? [2, 9] : []); g.strokeStyle = t.pointille ? "#fff" : ROUGE; g.lineWidth = t.fin ? 2.5 : 4; g.stroke(); g.setLineDash([]);
    });
    scene.lieux.forEach((l) => {
      const p = ecran(l.p);
      g.beginPath(); g.arc(p.x, p.y, l.fort ? 8 : 5, 0, 7); g.fillStyle = l.fort ? ROUGE : "#fff"; g.fill(); g.lineWidth = 3; g.strokeStyle = l.fort ? "#fff" : ENCRE; g.stroke();
      if (!l.nom) return;
      g.font = "800 15px Archivo, sans-serif"; const lg = g.measureText(l.nom).width + 18;
      const x = Math.max(8, Math.min(W - lg - 8, p.x - lg / 2)), y = p.y + (l.dessous ? 16 : -42);
      g.fillStyle = "#fff"; g.strokeStyle = ENCRE; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, lg, 27, 7); g.fill(); g.stroke();
      g.fillStyle = ENCRE; g.textBaseline = "middle"; g.fillText(l.nom, x + 9, y + 14.5);
    });
    if (scene.avion) { const p = ecran(scene.avion); avion(p.x, p.y, scene.avion.cap, .95); }
    g.globalAlpha = 1;
  }

  /** Anime de 0 à 1 ; se termine toujours, même si l'onglet passe en arrière-plan. */
  function animer(duree, pas) {
    if (reduit()) duree = 0;
    return new Promise((fin) => {
      let termine = false;
      const finir = () => { if (termine) return; termine = true; pas(1); dessiner(); fin(); };
      if (!duree) return finir();
      const t0 = performance.now();
      const boucle = (t) => {
        if (termine) return;
        const k = Math.min(1, Math.max(0, (t - t0) / duree));
        if (k >= 1) return finir();
        pas(k); dessiner(); requestAnimationFrame(boucle);
      };
      requestAnimationFrame(boucle); setTimeout(finir, duree + 400);
    });
  }
  const doux = (k) => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  /** Vue qui contient tous les points, entre les bandeaux du haut et du bas. */
  function cadrer(points, mini) {
    const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
    const lx = Math.max(...xs) - Math.min(...xs), ly = Math.max(...ys) - Math.min(...ys), hLibre = Math.max(120, H - marges.haut - marges.bas);
    return {
      x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2,
      l: Math.max(mini || .1, lx * W / Math.max(80, W - marges.droite - 110), ly * W / Math.max(60, hLibre - 120))
    };
  }
  const versVue = (cible, duree) => { const de = { ...vue }; return animer(duree, (k) => { const e = doux(k); vue = { x: de.x + (cible.x - de.x) * e, y: de.y + (cible.y - de.y) * e, l: de.l * Math.pow(cible.l / de.l, e) }; }); };

  addEventListener("resize", taille);
  return {
    versMonde, animer, dessiner, taille, cadrer, versVue, doux,
    scene: (s) => { scene = Object.assign({ traits: [], lieux: [], avion: null }, s); },
    vue: (v) => { vue = v; }, montrer: (v) => { visible = v; dessiner(); }, regler: (v) => { visible = v; },
    // À l'horizontale, les panneaux sont à droite de la carte et non en dessous
    marges: (haut, bas) => { marges = matchMedia("(orientation: landscape) and (max-height: 500px)").matches ? { haut: 60, bas: 10, droite: W / 2 } : { haut, bas, droite: 0 }; }
  };
})();

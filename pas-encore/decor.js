/* Décors des époques (silhouettes dessinées en SVG) et tunnel temporel (canvas). */
const Decor = (function () {
  "use strict";
  // Chaque époque : ciel (haut, bas), astre, collines du fond, silhouette du premier plan
  const EPOQUES = [
    { nom: "Temps des pharaons", jusqua: -500, ciel: ["#7a2e1d", "#f0a24b"], astre: "#ffe2a0", loin: "#b5562c", pres: "#4a1a14",
      forme: `<path class="l" d="M150 300 265 165 380 300zM20 300 100 215 180 300z"/><path d="M0 300V286H400V300zM250 300 330 205 410 300zM62 300v-34q-4-26 8-30 12 4 8 30v34zM70 240q-24-14-34 4 18-8 34-4zM70 240q24-14 34 4-18-8-34-4zM70 238q-12-22-28-16 18 2 28 16zM70 238q12-22 28-16-18 2-28 16z"/>` },
    { nom: "Antiquité", jusqua: 500, ciel: ["#1f5f7a", "#f7c99b"], astre: "#fff3d0", loin: "#5d8a86", pres: "#16384a",
      forme: `<path class="l" d="M0 300V240Q90 200 190 238T400 220V300z"/><path d="M0 300V284H400V300zM190 284V272H370V284zM200 200 280 168 360 200V210H200zM206 210h14v62h-14zM236 210h14v62h-14zM266 210h14v62h-14zM296 210h14v62h-14zM326 210h14v62h-14zM40 284q-6-60 6-92 12 32 6 92zM74 284q-5-44 5-68 10 24 5 68z"/>` },
    { nom: "Moyen Âge", jusqua: 1450, ciel: ["#16323a", "#8fb08a"], astre: "#f3f0cf", loin: "#47705f", pres: "#10241f",
      forme: `<path class="l" d="M0 300V250Q80 205 170 246T400 232V300z"/><path d="M0 300V280Q200 262 400 280V300zM210 280V208h8v-8h8v8h8v-8h8v8h8v-8h8v8h44v-8h8v8h8v-8h8v8h8v-8h8v72zM204 280V176L222 146 240 176V280zM320 280V176L338 146 356 176V280zM264 196V150l16-26 16 26v46zM280 124v-16l14 6-14 5zM50 280v-20l-22 4 20-22-12 1 16-20-8 0 12-22 12 22-8 0 16 20-12-1 20 22-22-4v20z"/>` },
    { nom: "Renaissance et Lumières", jusqua: 1790, ciel: ["#3a1f4d", "#f2a58e"], astre: "#ffe9c7", loin: "#8a4a6b", pres: "#271233",
      forme: `<path class="l" d="M0 300V262H60V236H96V262H150V244q22-34 44 0V262H400V300z"/><path d="M0 300V284q50-8 100 0t100 0 100 0 100 0V300zM214 270H366L350 290H232zM246 270V166h5V270zM292 270V142h5V270zM336 270V176h5V270zM226 252q10-34 0-72 34 6 46 72zM270 254q12-48 0-98 42 10 54 98zM318 254q8-32 0-66 28 8 36 66zM297 142l16 5-16 5zM60 288V226l-14 0 18-18 18 18-14 0V288zM64 214 34 190l4-4zM64 214 94 190l-4-4zM64 214 40 242l-5-3zM64 214 90 242l4-4z"/>` },
    { nom: "Siècle des machines", jusqua: 1914, ciel: ["#3b3531", "#e0925a"], astre: "#ffd9a8", loin: "#8a5a41", pres: "#1f1715",
      forme: `<path class="l" d="M0 300V250H50V226H92V250H140V210H156V250H400V300zM150 206q-10-18 6-26t2-28q22 14 10 30t-4 24z"/><path d="M0 300V286H400V300zM20 286V236L50 216V236L80 216V236L110 216V286zM118 286 122 176H138L142 286zM176 286V240H290V286zM196 240 200 150H216L220 240zM193 150h30v-8h-30zM240 240 244 182H258L262 240zM237 182h28v-7h-28zM326 286V262H388V286zM334 262V240H356V262zM366 262V246H374V262z"/>` },
    { nom: "Temps des villes", jusqua: 1970, ciel: ["#142a4d", "#c98a8f"], astre: "#ffe6cf", loin: "#4c5680", pres: "#0d1830",
      forme: `<path class="l" d="M0 300V220H34V190H70V230H110V176H146V214H190V160H226V206H280V184H318V224H360V196H400V300z"/><path d="M0 300V250H40V214H84V262H120V198H134V182H160V198H174V258H230V150H240V132H250V106H254V132H264V150H274V250H318V206H366V262H400V300z"/>` },
    { nom: "Époque connectée", jusqua: 9999, ciel: ["#170f3d", "#5a3fa8"], astre: "#d9f7ff", loin: "#3d2c82", pres: "#0b0824",
      forme: `<path class="l" d="M0 300V200H30V230H66V170L96 150V240H140V130H170V220H216V180H250V110L280 130V230H330V160H362V210H400V300z"/><path d="M0 300V262H44V196Q64 170 84 196V262H130V224H176V270H206L216 120 222 84 228 120 238 270H290V180L334 156V270H400V300z"/>` }
  ];
  const reduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const epoque = (a) => EPOQUES.find((e) => a < e.jusqua);
  let actuelle = null;

  function montrer(annee) {
    const e = epoque(annee);
    if (e === actuelle) return e;
    actuelle = e;
    const zone = document.getElementById("decor");
    const d = document.createElement("div");
    d.className = "scene";
    d.style.background = `linear-gradient(${e.ciel[0]}, ${e.ciel[1]})`;
    d.innerHTML = `<span class="astre" style="background:${e.astre}"></span>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style="--loin:${e.loin};--pres:${e.pres}">${e.forme}</svg>
      <span class="sol" style="background:${e.pres}"></span>`;
    zone.appendChild(d);
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("la")));
    setTimeout(() => { while (zone.children.length > 1 && zone.firstChild !== d) zone.firstChild.remove(); }, 900);
    document.documentElement.style.setProperty("--nuit", e.pres);
    document.documentElement.style.setProperty("--haut", e.ciel[0]);
    document.querySelector("meta[name=theme-color]").content = e.ciel[0];
    return e;
  }

  /** Voyage : anneaux lumineux vers l'avant (futur) ou vers l'arrière (passé). */
  function voyager(sens, duree) {
    if (reduit()) return Promise.resolve();
    const c = document.getElementById("tunnel"), g = c.getContext("2d");
    const r = Math.min(2, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    c.width = w * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0);
    const max = Math.hypot(w, h) / 2, teintes = ["#ffd166", "#ff7a59", "#7ce0d3", "#ffffff", "#b79cff"];
    const anneaux = Array.from({ length: 22 }, (_, i) => ({ z: i / 22, t: teintes[i % 5], a: Math.random() * 6.28, o: 1.5 + Math.random() * 3 }));
    const t0 = performance.now();
    return new Promise((fin) => {
      const pas = (t) => {
        const k = Math.min(1, (t - t0) / duree), force = Math.sin(Math.PI * k);
        g.clearRect(0, 0, w, h);
        g.fillStyle = `rgba(14,9,36,${.88 * Math.min(1, force * 1.6)})`; g.fillRect(0, 0, w, h);
        anneaux.forEach((n) => {
          n.z += sens * (.006 + .03 * force); if (n.z > 1) n.z -= 1; if (n.z < 0) n.z += 1;
          const p = n.z * n.z;
          g.globalAlpha = force * Math.min(1, n.z * 2); g.strokeStyle = n.t; g.lineWidth = 1 + p * 12; g.lineCap = "round";
          g.beginPath(); g.arc(w / 2, h * .42, 6 + p * max, n.a + k * 2 * sens, n.a + k * 2 * sens + n.o); g.stroke();
        });
        g.globalAlpha = 1;
        if (k < 1) requestAnimationFrame(pas); else { g.clearRect(0, 0, w, h); fin(); }
      };
      requestAnimationFrame(pas);
      // Onglet en arrière-plan : les images sont suspendues, la partie ne doit pas rester bloquée
      setTimeout(() => { g.clearRect(0, 0, w, h); fin(); }, duree + 600);
    });
  }
  /** Petite carte postale d'une époque. */
  const vignette = (e) => `<span class="postale" style="background:linear-gradient(${e.ciel[0]}, ${e.ciel[1]})"><i style="background:${e.astre}"></i><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style="--loin:${e.loin};--pres:${e.pres}">${e.forme}</svg></span>`;
  return { EPOQUES, vignette, montrer, voyager, epoque, reduit };
})();

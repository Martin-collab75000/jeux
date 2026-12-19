/* =========================================================
   T'es cap ?
   Une ville de départ, une destination, une boussole et pas de carte :
   on oriente l'avion, on décolle, et la carte montre si on avait le bon cap.
   ========================================================= */
(function () {
  "use strict";

  // ---------- Réglages du jeu ----------
  const CLE = "tes-cap.v1";
  const CARBURANT = 100;
  const PLEIN_CAP = 5;        // écart (degrés) pour un tir parfait, qui redonne du carburant
  const BONUS = 12;
  const MARGE = 12;           // écart gratuit
  const COUT_DEGRE = .7;      // carburant perdu par degré au-delà de la marge…
  const COUT_MAX = 45;        // une seule erreur ne vide jamais le réservoir
  const USURE = .03;          // … un peu plus cher à chaque escale
  const VOLS_DU_JOUR = 8;

  const zone = document.getElementById("jeu");
  const $ = (s) => zone.querySelector(s);
  const net = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dire = (t) => { document.getElementById("annonce").textContent = t; };
  const nb = (n) => Math.round(n).toLocaleString("fr-FR");
  const pl = (n, mot) => `${nb(n)} ${mot}${n > 1 ? "s" : ""}`;
  const jour = (d) => { const x = new Date(); x.setDate(x.getDate() + (d || 0)); return [x.getFullYear(), x.getMonth() + 1, x.getDate()].map((v) => String(v).padStart(2, "0")).join("-"); };

  let memo = { record: 0, sons: true, joue: false, jour: null, serie: 0, dernier: "", nom: "" };
  try { memo = Object.assign(memo, JSON.parse(localStorage.getItem(CLE) || "{}")); } catch (e) { /* stockage indisponible */ }
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) { /* mode privé */ } };

  function graine(texte) {
    let h = 2166136261;
    for (const c of texte) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // ---------- Sons ----------
  let audio = null;
  const NOTES = {
    cran: [[900, 0, .02, .03]], envol: [[110, 0, .5, .1], [165, .15, .5, .1], [247, .3, .5, .1]],
    parfait: [[659, 0, .1, .12], [831, .09, .1, .12], [988, .18, .3, .12]], bien: [[523, 0, .12, .1], [659, .1, .2, .1]], rate: [[233, 0, .18, .12], [175, .15, .3, .12]]
  };
  function son(nom) {
    if (!memo.sons) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      NOTES[nom].forEach(([f, d, l, v]) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + .01 + d;
        o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0006, t + l + .05);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + l + .08);
      });
    } catch (e) { /* pas de son : tant pis */ }
  }
  const vibrer = (m) => { if (memo.sons && navigator.vibrate) try { navigator.vibrate(m); } catch (e) { /* ignoré */ } };

  // ---------- Géographie ----------
  const rad = Math.PI / 180;
  /** Cap à suivre sur la carte (0 = nord, 90 = est). */
  function capVers(a, b) { const p = Carte.versMonde(a), q = Carte.versMonde(b); return (Math.atan2(q.x - p.x, p.y - q.y) / rad + 360) % 360; }
  function distance(a, b) {
    const h = Math.sin((b.lat - a.lat) * rad / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lng - a.lng) * rad / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  }
  const ecartAngle = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
  const POINTS = ["au nord", "au nord-est", "à l'est", "au sud-est", "au sud", "au sud-ouest", "à l'ouest", "au nord-ouest"];
  const direction = (cap) => POINTS[Math.round(cap / 45) % 8];

  /** « de Paris », « d'Alger », « du Caire ». */
  const deVille = (v) => /^Le /.test(v.nom) ? "du " + v.nom.slice(3) : /^([AEIOUÉ]|Helsinki)/.test(v.nom) ? "d'" + v.nom : "de " + v.nom;
  const majuscule = (s) => s[0].toUpperCase() + s.slice(1);

  function prochaine(p) {
    const rang = p.jour ? (p.n < 4 ? 0 : 1) : p.n < 5 ? 0 : p.n < 12 ? 1 : 2;
    const choix = VILLES.filter((v) => v.rang <= rang && !p.vues.has(v.nom) && v !== p.ici && distance(p.ici, v) > 500 && Math.abs(v.lng - p.ici.lng) < 140);
    if (!choix.length) { p.vues.clear(); p.vues.add(p.ici.nom); return prochaine(p); }
    return choix[Math.floor(p.alea() * choix.length)];
  }

  // =========================================================
  // ACCUEIL
  // =========================================================
  let partie = null;
  const CADRAN = (cap) => {
    const crans = Array.from({ length: 72 }, (_, i) => `<line x1="0" y1="${i % 18 ? (i % 6 ? -137 : -132) : -126}" x2="0" y2="-143" stroke="#17181c" stroke-width="${i % 6 ? 2 : 4}" transform="rotate(${i * 5})"/>`).join("");
    return `<svg viewBox="-150 -150 300 300" aria-hidden="true">
      <circle r="146" fill="#fff" stroke="#17181c" stroke-width="5"/>${crans}
      <text y="-112">N</text><text x="112">E</text><text y="112">S</text><text x="-112">O</text>
      <g id="aiguille" transform="rotate(${cap})">
        <path d="M0-58V-104" stroke="#e0241b" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 13"/>
        <path d="M0-120l11 17h-22z" fill="#e0241b"/>
        <path transform="scale(2.1)" fill="#17181c" d="M0-24C3-24 4-19 4-14L4-6 23 6 23 11 4 6 3 16 9 21 9 24 0 22-9 24-9 21-3 16-4 6-23 11-23 6-4-6-4-14C-4-19-3-24 0-24Z"/>
      </g></svg>`;
  };
  function accueil() {
    partie = null;
    document.querySelectorAll(".feuille").forEach((x) => x.remove());
    Carte.scene({}); Carte.montrer(0);
    const fait = memo.jour && memo.jour.cle === jour();
    const serie = memo.dernier === jour() || memo.dernier === jour(-1) ? memo.serie : 0;
    zone.innerHTML = `
      <div class="haut"><span style="flex:1"></span><button class="carre" id="sons" type="button" aria-label="${memo.sons ? "Couper le son" : "Activer le son"}">${memo.sons ? "♪" : "×"}</button></div>
      <h1 class="titre">T'es cap&nbsp;?</h1>
      <p class="accroche">Une ville, une boussole, pas de carte. Oriente l'avion et décolle.</p>
      <div class="zone"><div class="cadran">${CADRAN(52)}</div></div>
      <div class="bas">
        <button class="grand" id="partir" type="button">Décoller</button>
        <button class="second" id="jour" type="button">${fait ? `Vol du jour : ${memo.jour.moyenne}° d'écart` : "Vol du jour"}${serie > 1 ? ` · ${serie} jours de suite` : ""}</button>
        ${memo.record ? `<p class="record">Record : ${pl(memo.record, "escale")}</p>` : ""}
      </div>`;
    $("#sons").onclick = () => { memo.sons = !memo.sons; garder(); son("bien"); accueil(); };
    $("#partir").onclick = () => partir({});
    $("#jour").onclick = () => fait ? finDuJour() : partir({ jour: true });
  }

  // =========================================================
  // PARTIE
  // =========================================================
  /** options : { jour } ou { defi: { nom, score, graine } } */
  function partir(options) {
    entrer();
    const g = options.jour ? "jour" + jour() : options.defi ? options.defi.graine : Math.random().toString(36).slice(2, 9);
    partie = { ...options, graine: g, alea: graine(g), n: 0, carburant: CARBURANT, km: 0, ici: VILLES[0], vues: new Set(["Paris"]), traits: [], ecarts: [], cap: 0 };
    viser();
  }
  const htmlHaut = (p) => `
    <div class="haut">
      <button class="carre" id="quitter" type="button" aria-label="Quitter">×</button>
      ${p.jour ? `<span style="flex:1">Vol ${Math.min(p.n + 1, VOLS_DU_JOUR)} sur ${VOLS_DU_JOUR}</span>`
        : `<div class="jauge ${p.carburant < 30 ? "bas" : ""}" id="jauge" role="img" aria-label="Carburant : ${Math.round(p.carburant)} %"><i style="width:${p.carburant}%"></i></div><span class="escales" id="escales" aria-label="${p.n} escales">${p.n}</span>`}
    </div>`;

  function viser() {
    const p = partie;
    p.but = prochaine(p);
    p.vues.add(p.but.nom);
    p.vrai = capVers(p.ici, p.but);
    p.vise = false;
    Carte.montrer(0);
    zone.innerHTML = `
      ${htmlHaut(p)}
      <div class="vol"><small>${net(majuscule(deVille(p.ici)))} vers</small><b class="${p.but.nom.length > 12 ? "long" : ""}">${net(p.but.nom)}</b><small>${net(p.but.pays)}, ${nb(Math.round(distance(p.ici, p.but) / 100) * 100)} km</small></div>
      <div class="zone"><div class="cadran" id="cadran" role="slider" tabindex="0" aria-label="Cap de l'avion" aria-valuemin="0" aria-valuemax="359" aria-valuenow="${Math.round(p.cap)}" aria-valuetext="${direction(p.cap)}">${CADRAN(p.cap)}</div></div>
      <button class="grand envol" id="envol" type="button" disabled>Oriente l'avion</button>`;
    $("#quitter").onclick = accueil;
    $("#envol").onclick = decoller;
    brancherCadran();
    dire(`${majuscule(deVille(p.ici))} vers ${p.but.nom}, ${p.but.pays}. Oriente l'avion.`);
  }

  function brancherCadran() {
    const p = partie, c = $("#cadran");
    let tient = false, cran = Math.round(p.cap / 15);
    const fixer = (cap) => {
      p.cap = (cap + 360) % 360;
      $("#aiguille").setAttribute("transform", `rotate(${p.cap})`);
      c.setAttribute("aria-valuenow", Math.round(p.cap)); c.setAttribute("aria-valuetext", direction(p.cap));
      if (!p.vise) { p.vise = true; $("#envol").disabled = false; $("#envol").textContent = "Décoller"; }
      const n = Math.round(p.cap / 15);
      if (n !== cran) { cran = n; son("cran"); vibrer(4); }
    };
    const depuis = (ev) => {
      const r = c.getBoundingClientRect(), x = ev.clientX - r.left - r.width / 2, y = ev.clientY - r.top - r.height / 2;
      if (Math.hypot(x, y) > 14) fixer(Math.atan2(x, -y) / rad);
    };
    c.addEventListener("pointerdown", (ev) => { tient = true; try { c.setPointerCapture(ev.pointerId); } catch (e) { /* ignoré */ } depuis(ev); });
    c.addEventListener("pointermove", (ev) => { if (tient) depuis(ev); });
    ["pointerup", "pointercancel"].forEach((t) => c.addEventListener(t, () => { tient = false; }));
    c.addEventListener("keydown", (ev) => {
      const d = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[ev.key];
      if (d) { ev.preventDefault(); fixer(p.cap + d); } else if (ev.key === "Enter" && p.vise) decoller();
    });
  }

  async function decoller() {
    const p = partie;
    if (!p || !p.vise || p.enVol) return;
    p.enVol = true;
    const ecart = Math.round(ecartAngle(p.cap, p.vrai)), km = distance(p.ici, p.but);
    const a = Carte.versMonde(p.ici), b = Carte.versMonde(p.but), long = Math.hypot(b.x - a.x, b.y - a.y);
    const arrivee = { x: a.x + Math.sin(p.cap * rad) * long, y: a.y - Math.cos(p.cap * rad) * long };
    const parfait = ecart <= PLEIN_CAP;
    const effet = parfait ? BONUS : -Math.round(Math.min(COUT_MAX, Math.max(0, ecart - MARGE) * COUT_DEGRE * (1 + p.n * USURE)));

    zone.innerHTML = htmlHaut(p);
    $("#quitter").onclick = accueil;
    son("envol");
    const lieuDepart = { p: a, nom: p.ici.nom, dessous: b.y < a.y };
    Carte.marges(84, 230);
    Carte.vue({ x: a.x, y: a.y, l: .06 });
    const cadre = Carte.cadrer(parfait ? [a, b] : [a, b, arrivee], .12);
    const montre = (t, fin) => Carte.scene({
      traits: [{ de: a, a: { x: a.x + (arrivee.x - a.x) * t, y: a.y + (arrivee.y - a.y) * t } }, ...(fin && !parfait ? [{ de: a, a: b, pointille: true }] : [])],
      lieux: [lieuDepart, ...(fin ? [{ p: b, nom: p.but.nom, fort: true, dessous: b.y >= a.y }] : [])],
      avion: { x: a.x + (arrivee.x - a.x) * t, y: a.y + (arrivee.y - a.y) * t, cap: p.cap }
    });
    montre(0);
    Carte.animer(350, (k) => Carte.regler(k));
    await Promise.all([Carte.versVue(cadre, 1100), Carte.animer(1300, (k) => { if (partie === p) montre(Carte.doux(k)); })]);
    if (partie !== p) return;
    montre(1, true); Carte.montrer(1);

    p.traits.push({ de: a, a: b, fin: true });
    p.ecarts.push(ecart); p.km += km; p.n++; p.enVol = false;
    if (!p.jour) p.carburant = Math.max(0, Math.min(CARBURANT, p.carburant + effet));
    if (!memo.joue) { memo.joue = true; garder(); }
    son(parfait ? "parfait" : ecart <= 25 ? "bien" : "rate"); vibrer(parfait ? [20, 40, 40] : ecart <= 25 ? 20 : [40, 50, 40]);
    const panne = !p.jour && p.carburant <= 0, fini = panne || (p.jour && p.n >= VOLS_DU_JOUR);
    if (panne) p.n--; // en panne sèche avant d'arriver : cette escale ne compte pas
    const titre = parfait ? "Plein cap !" : ecart <= MARGE ? "Très bien visé" : ecart <= 30 ? "Pas loin" : ecart <= 80 ? "Ça dévie" : ecart <= 140 ? "Complètement ailleurs" : "Demi-tour !";
    zone.innerHTML = `
      ${htmlHaut(p.jour ? { ...p, n: p.n - 1 } : p)}
      <div class="resultat">
        <div class="panneau">
          <h2>${panne ? "Panne sèche" : titre}</h2>
          <p>${ecart}° d'écart. ${net(p.but.nom)} est ${direction(p.vrai)} ${net(deVille(p.ici))}.</p>
          ${p.jour ? "" : effet > 0 ? `<p class="plus">+${effet} de carburant</p>` : effet < 0 ? `<p class="moins">−${-effet} de carburant</p>` : ""}
        </div>
        <button class="grand" id="suite" type="button">${fini ? "Voir mon trajet" : "Vol suivant"}</button>
      </div>`;
    $("#quitter").onclick = accueil;
    $("#suite").focus({ preventScroll: true });
    $("#suite").onclick = () => { if (fini) return terminer(); p.ici = p.but; viser(); };
    dire(`${titre} ${ecart} degrés d'écart. ${p.but.nom} est ${direction(p.vrai)} ${deVille(p.ici)}.`);
  }

  // =========================================================
  // FIN : tout le trajet sur la carte
  // =========================================================
  const carre = (e) => e <= PLEIN_CAP ? "🎯" : e <= 15 ? "🟩" : e <= 40 ? "🟨" : "🟥";
  function montrerTrajet(traits) {
    Carte.marges(200, 160);
    const points = traits.flatMap((t) => [t.de, t.a]);
    Carte.scene({ traits, lieux: points.map((p) => ({ p })) });
    Carte.regler(1);
    Carte.versVue(Carte.cadrer(points.length ? points : [{ x: .5, y: .4 }], .3), 900);
  }
  function terminer() {
    const p = partie;
    if (p.jour) {
      const moyenne = Math.round(p.ecarts.reduce((s, e) => s + e, 0) / p.ecarts.length);
      memo.serie = memo.dernier === jour(-1) ? memo.serie + 1 : memo.dernier === jour() ? memo.serie : 1;
      memo.dernier = jour();
      memo.jour = { cle: jour(), moyenne, ecarts: p.ecarts, traits: p.traits };
      garder();
      return finDuJour();
    }
    const avant = memo.record, record = p.n > avant;
    if (record) { memo.record = p.n; garder(); }
    partie = null;
    montrerTrajet(p.traits);
    const d = p.defi;
    const phrase = d ? (p.n > d.score ? `Tu bats ${net(d.nom)} (${d.score}) !` : p.n === d.score ? `Égalité avec ${net(d.nom)} !` : `${net(d.nom)} reste devant avec ${d.score}.`)
      : record && avant ? "Nouveau record !" : avant ? `Ton record : ${avant}.` : "Premier voyage terminé.";
    zone.innerHTML = `
      <div class="bilan"><b>${pl(p.n, "escale")}</b><p>${phrase} ${nb(p.km)} km parcourus.</p></div>
      <div class="bas">
        <button class="grand" id="rejouer" type="button">Redécoller</button>
        <div class="deux"><button class="second" id="defier" type="button">Défier un ami</button><button class="second" id="retour" type="button">Accueil</button></div>
      </div>`;
    $("#rejouer").onclick = () => partir({});
    $("#retour").onclick = accueil;
    $("#defier").onclick = () => defier(p);
  }
  function finDuJour() {
    const j = memo.jour;
    partie = null;
    montrerTrajet(j.traits);
    const emojis = j.ecarts.map(carre).join("");
    zone.innerHTML = `
      <div class="bilan"><b>${j.moyenne}° d'écart</b><p>en moyenne sur le vol du jour. Nouveau vol demain.</p><p class="emojis" role="img" aria-label="Écarts : ${j.ecarts.join(", ")} degrés">${emojis}</p></div>
      <div class="bas"><button class="grand" id="partager" type="button">Partager</button><button class="second" id="retour" type="button">Accueil</button></div>`;
    $("#retour").onclick = accueil;
    $("#partager").onclick = () => envoyer(`✈️ T'es cap ? · ${new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}\n${emojis}\n${j.moyenne}° d'écart moyen${memo.serie > 1 ? ` · ${memo.serie} jours de suite` : ""}${location.protocol.startsWith("http") ? "\n" + location.href.split("#")[0] : ""}`);
  }

  // =========================================================
  // PARTAGE ET DÉFI (le lien contient la graine du voyage : mêmes villes, même ordre)
  // =========================================================
  function mot(t) {
    document.querySelectorAll(".mot").forEach((x) => x.remove());
    const d = document.createElement("div"); d.className = "mot"; d.textContent = t; document.body.appendChild(d);
    setTimeout(() => d.remove(), 2200);
  }
  function envoyer(texte) {
    if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) return navigator.share({ text: texte }).catch(() => {});
    if (navigator.clipboard) navigator.clipboard.writeText(texte).then(() => mot("Copié : colle-le dans un message"), () => mot("Impossible de copier ici"));
    else mot("Impossible de copier ici");
  }
  function defier(p) {
    document.querySelectorAll(".feuille").forEach((x) => x.remove());
    const f = document.createElement("form");
    f.className = "feuille";
    f.innerHTML = `<label>Ton prénom<input maxlength="16" autocomplete="given-name" value="${net(memo.nom)}" required></label>
      <p>Ton ami aura les mêmes villes. À battre : ${pl(p.n, "escale")}.</p>
      <button class="grand" type="submit">Envoyer le défi</button><button class="lien" type="button">Annuler</button>`;
    document.body.appendChild(f);
    f.querySelector("input").focus();
    f.querySelector(".lien").onclick = () => f.remove();
    f.onsubmit = (ev) => {
      ev.preventDefault();
      memo.nom = f.querySelector("input").value.trim() || "Un ami"; garder();
      envoyer(`✈️ T'es cap de battre ${memo.nom} ? ${pl(p.n, "escale")}, mêmes villes, sans carte.\n${location.href.split("#")[0]}#defi=${p.graine}.${p.n}.${encodeURIComponent(memo.nom)}`);
      f.remove();
    };
  }
  function lireDefi() {
    const m = location.hash.match(/^#defi=([a-z0-9]{1,12})\.(\d{1,4})\.(.*)$/);
    if (!m) return false;
    try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { location.hash = ""; }
    let nom = "Un ami";
    try { nom = decodeURIComponent(m[3]).trim().slice(0, 16) || nom; } catch (e) { /* prénom abîmé */ }
    const defi = { graine: m[1], score: Number(m[2]), nom };
    partie = null; Carte.montrer(0);
    zone.innerHTML = `
      <div class="haut"></div>
      <h1 class="titre moyen">T'es cap de battre ${net(nom)}&nbsp;?</h1>
      <p class="accroche">Mêmes villes, une boussole, pas de carte. À battre : ${pl(defi.score, "escale")}.</p>
      <div class="zone"><div class="cadran">${CADRAN(52)}</div></div>
      <div class="bas"><button class="grand" id="relever" type="button">Je suis cap</button><button class="second" id="retour" type="button">Plus tard</button></div>`;
    $("#relever").onclick = () => partir({ defi });
    $("#retour").onclick = accueil;
    return true;
  }

  // Bouton retour du téléphone : accueil au lieu de quitter
  function entrer() { try { if (!history.state) history.pushState({ jeu: 1 }, ""); } catch (e) { /* ignoré */ } }
  addEventListener("popstate", () => { if (!location.hash) accueil(); });
  addEventListener("hashchange", () => { if (location.hash) lireDefi(); });

  Carte.taille();
  if (!lireDefi()) accueil();
})();

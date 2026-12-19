/* =========================================================
   Pas encore !
   Tu atterris à une date. On te parle d'un événement :
   déjà arrivé (vers le passé, à gauche) ou pas encore (vers le futur, à droite) ?
   Les événements viennent des fichiers ../data/ partagés avec Repères.
   ========================================================= */
(function () {
  "use strict";

  // ---------- Réglages du jeu ----------
  const CLE = "pas-encore.v1";
  const VIES = 3;
  const CARTES_PAR_ETAPE = 4;
  const ETAPES_DU_JOUR = 3;
  const POINTS = 10;
  const PALIER_SERIE = 3;      // le multiplicateur monte toutes les 3 bonnes réponses d'affilée
  const MULTI_MAX = 5;
  const PAUSE_JUSTE = 1150;    // temps pour lire la date après une bonne réponse (ms)
  const SEUIL_GLISSE = 80;     // distance à partir de laquelle une carte glissée part (px)

  // ---------- Événements ----------
  const RANG = { facile: 0, moyen: 1, difficile: 2 };
  const EVTS = CATALOGUE_DIPLOMES.flatMap((p) => p.evenements.map((e) => ({
    cle: p.id + ":" + e.id, icone: p.icone, annee: Number(e.annee), marge: Number(e.margeErreur) || 0,
    titre: e.titreFacile || e.titre, qui: e.personnage.nom, lieu: e.lieu.nom,
    explication: e.explication || "", rang: RANG[e.niveau] != null ? RANG[e.niveau] : 1
  }))).filter((e) => Number.isFinite(e.annee) && !/\d{3,4}/.test(e.titre)); // un titre qui contient la date donnerait la réponse

  // ---------- Sauvegarde ----------
  let memo = { record: 0, sons: true, vus: [], rates: [], jour: null, serie: 0, dernier: "" };
  try { memo = Object.assign(memo, JSON.parse(localStorage.getItem(CLE) || "{}")); } catch (e) { /* stockage indisponible */ }
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) { /* mode privé */ } };

  // ---------- Petits outils ----------
  const zone = document.getElementById("jeu");
  const $ = (s) => zone.querySelector(s);
  const net = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
  const dire = (t) => { document.getElementById("annonce").textContent = t; };
  const texteAnnee = (a) => a < 0 ? `${-a} av. J.-C.` : String(a);
  const htmlAnnee = (a) => a < 0 ? `${-a}<sub>av. J.-C.</sub>` : String(a);
  const jourCle = (n) => { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, "0")).join("-"); };
  function graine(texte) {
    let h = 2166136261;
    for (const c of texte) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // ---------- Sons ----------
  let audio = null;
  const NOTES = {
    juste: (n) => [[440 * Math.pow(2, Math.min(n, 12) / 12), 0, .1], [660 * Math.pow(2, Math.min(n, 12) / 12), .08, .16]],
    faux: () => [[220, 0, .16], [165, .13, .28]],
    voyage: () => [[196, 0, .3], [294, .16, .3], [392, .32, .3], [587, .5, .4]],
    repare: () => [[523, 0, .1], [784, .1, .1], [1047, .2, .3]],
    fin: () => [[392, 0, .18], [330, .18, .18], [262, .36, .45]]
  };
  function son(nom, n) {
    if (!memo.sons) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      NOTES[nom](n || 0).forEach(([f, d, l]) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + .01 + d;
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + l + .1);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + l + .12);
      });
    } catch (e) { /* pas de son : tant pis */ }
  }
  const vibrer = (m) => { if (memo.sons && navigator.vibrate) try { navigator.vibrate(m); } catch (e) { /* ignoré */ } };

  // =========================================================
  // TIRAGE : une date d'arrivée, puis des événements avant et après
  // =========================================================
  /** Écart visé entre l'arrivée et l'événement : large au début, serré ensuite ; plus large pour les temps anciens. */
  function ecartVise(etape, annee, risque) {
    const base = Math.max(risque ? 5 : 8, 110 * Math.pow(.78, etape) * (risque ? .4 : 1));
    return base * (1 + Math.max(0, 1950 - annee) / 450);
  }
  function preparerEtape(p, risque, eviter) {
    // Voyage d'un ami : on suit exactement son trajet, puis on continue au hasard
    if (p.trajet && p.trajet[p.etape]) { const t = p.trajet[p.etape]; return { ici: t.evts[0], cartes: t.evts.slice(1), risque: t.risque }; }
    const rangMax = p.jour ? 1 : p.etape < 3 ? 0 : p.etape < 7 ? 1 : 2;
    const permis = EVTS.filter((e) => e.rang <= rangMax && !p.utilises.has(e.cle));
    const precedente = p.annee;
    // Arrivée : jamais deux fois de suite la même époque, avec de quoi jouer avant et après
    for (let essai = 0; essai < 60; essai++) {
      const ici = permis[Math.floor(p.alea() * permis.length)];
      if (!ici || ici.marge > 10) continue;
      if (precedente != null && Decor.epoque(ici.annee) === Decor.epoque(precedente) && essai < 40) continue;
      if (eviter && Decor.epoque(ici.annee) === eviter) continue;
      const vise = ecartVise(p.etape, ici.annee, risque);
      const choisis = [];
      const cotes = [-1, 1, p.alea() < .5 ? -1 : 1, p.alea() < .5 ? -1 : 1];
      // Mélange régulier : même tirage sur tous les navigateurs pour le voyage du jour
      for (let i = cotes.length - 1; i > 0; i--) { const k = Math.floor(p.alea() * (i + 1)); [cotes[i], cotes[k]] = [cotes[k], cotes[i]]; }
      for (const cote of cotes) {
        const candidats = permis.filter((e) => {
          const d = (e.annee - ici.annee) * cote;
          return d > 0 && d >= e.marge * 2 + ici.marge + 2 && e !== ici && !choisis.includes(e) && e.titre !== ici.titre;
        }).map((e) => {
          const ecart = Math.abs(e.annee - ici.annee);
          // Note basse = bon candidat : écart proche de l'écart visé ; les erreurs passées reviennent plus souvent
          return { e, note: Math.abs(Math.log(ecart / vise)) + p.alea() * 1.1 - (!p.jour && memo.rates.includes(e.cle) ? .8 : 0) + (!p.jour && memo.vus.includes(e.cle) ? .25 : 0) };
        }).sort((a, b) => a.note - b.note);
        // Pas d'événement à la bonne distance de ce côté (ex. le futur de 2020) : on cherche une autre arrivée
        const premier = candidats.find(({ e }) => Math.abs(e.annee - ici.annee) >= vise * .5 || essai >= 45);
        if (premier) choisis.push(premier.e);
      }
      if (choisis.length === CARTES_PAR_ETAPE) {
        return { ici, cartes: choisis, risque: !!risque };
      }
    }
    return null; // plus assez d'événements inédits
  }

  // =========================================================
  // ACCUEIL
  // =========================================================
  let partie = null;
  function accueil() {
    partie = null;
    Decor.montrer(2020);
    const fait = memo.jour && memo.jour.cle === jourCle();
    const serie = memo.dernier === jourCle() || memo.dernier === jourCle(-1) ? memo.serie : 0;
    zone.innerHTML = `
      <div class="barre"><span class="score"></span><button class="rond" id="sons" type="button" aria-label="${memo.sons ? "Couper le son" : "Activer le son"}">${memo.sons ? "🔊" : "🔇"}</button></div>
      <div class="accueil">
        <h1>Pas encore&nbsp;!</h1>
        <p>Tu voyages dans le temps. On te parle d'un événement : déjà arrivé, ou pas encore ?</p>
        <div class="bas">
          <button class="grand" id="partir" type="button">Partir</button>
          <button class="grand second" id="jour" type="button">${fait ? `Voyage du jour : ${memo.jour.justes}/${ETAPES_DU_JOUR * CARTES_PAR_ETAPE}` : "Voyage du jour"}${serie > 1 ? ` · ${serie} jours de suite` : ""}</button>
          ${memo.vus.length ? `<button class="lien" id="carnet" type="button">Mon carnet de voyage${memo.record ? ` · record ${memo.record.toLocaleString("fr-FR")}` : ""}</button>` : ""}
        </div>
      </div>`;
    if ($("#carnet")) $("#carnet").onclick = carnet;
    $("#sons").onclick = () => { memo.sons = !memo.sons; garder(); son("juste"); accueil(); };
    $("#partir").onclick = () => partir(false);
    $("#jour").onclick = () => fait ? finDuJour() : partir(true);
  }

  // =========================================================
  // PARTIE
  // =========================================================
  /** defi = { nom, score, trajet } : voyage envoyé par un ami. */
  function partir(jour, defi) {
    entrer();
    partie = {
      defi: defi || null, trajet: defi ? defi.trajet : null, route: [],
      jour, alea: jour ? graine("jour" + jourCle()) : Math.random, utilises: new Set(),
      etape: 0, annee: null, vies: VIES, score: 0, serie: 0, meilleure: 0, justes: 0, total: 0, rates: [], grille: [], occupe: true
    };
    zone.innerHTML = `
      <div class="barre">
        <button class="rond" id="quitter" type="button" aria-label="Quitter">✕</button>
        ${jour ? `<span id="avance"></span>` : `<span class="vies" id="vies"></span>`}
        <span class="multi" id="multi" hidden></span>
        <span class="score" id="score">0</span>
      </div>
      <div class="arrivee au-dessus"><small id="epoque"></small><span class="annee" id="annee"></span><p class="contexte" id="contexte"></p></div>
      <div class="table" id="table"></div>
      <div class="choix" id="choix">
        <button class="deja" data-cote="-1" type="button">Déjà<small>‹ passé</small></button>
        <button class="pas-encore" data-cote="1" type="button">Pas encore<small>futur ›</small></button>
      </div>`;
    $("#quitter").onclick = accueil;
    zone.querySelectorAll("[data-cote]").forEach((b) => { b.onclick = () => repondre(Number(b.dataset.cote)); });
    majBarre();
    etapeSuivante();
  }
  const multi = () => Math.min(MULTI_MAX, 1 + Math.floor(partie.serie / PALIER_SERIE));
  function majBarre() {
    const v = $("#vies");
    if (v) {
      v.innerHTML = Array.from({ length: VIES }, (_, i) => `<i class="${i < partie.vies ? "" : "perdue"}"></i>`).join("");
      v.setAttribute("role", "img"); v.setAttribute("aria-label", `${partie.vies} vie${partie.vies > 1 ? "s" : ""} sur ${VIES}`);
    } else $("#avance").textContent = `${Math.min(partie.total + 1, ETAPES_DU_JOUR * CARTES_PAR_ETAPE)}/${ETAPES_DU_JOUR * CARTES_PAR_ETAPE}`;
    $("#score").textContent = partie.score.toLocaleString("fr-FR");
    $("#multi").hidden = multi() < 2;
    $("#multi").textContent = "×" + multi();
  }

  async function etapeSuivante() {
    const p = partie;
    if (p.jour && p.etape >= ETAPES_DU_JOUR) return terminer();
    p.occupe = true;
    let prep = preparerEtape(p, false);
    if (!prep) return terminer();
    // Après la première époque, le joueur choisit : destination calme ou risquée
    if (p.etape > 0 && !p.jour && !(p.trajet && p.trajet[p.etape])) {
      const osee = preparerEtape(p, true, Decor.epoque(prep.ici.annee));
      if (osee) prep = await choisirDestination(prep, osee);
      if (partie !== p || !prep) return;
    }
    [prep.ici, ...prep.cartes].forEach((e) => p.utilises.add(e.cle));
    p.route.push({ risque: prep.risque, evts: [prep.ici, ...prep.cartes] });
    p.risque = prep.risque;
    p.cartes = prep.cartes; p.index = 0; p.sansFaute = true;
    const depuis = p.annee == null ? new Date().getFullYear() : p.annee, vers = prep.ici.annee;
    p.annee = vers; p.ici = prep.ici;
    $("#table").innerHTML = ""; $("#contexte").textContent = ""; $("#epoque").textContent = "Voyage…";
    $("#choix").style.visibility = "hidden";
    son("voyage");
    // Le compteur d'années défile pendant le tunnel
    const duree = Decor.reduit() ? 0 : 1300, t0 = performance.now();
    const compteur = () => {
      if (partie !== p) return;
      const k = duree ? Math.min(1, (performance.now() - t0) / duree) : 1, f = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      $("#annee").innerHTML = htmlAnnee(Math.round(depuis + (vers - depuis) * f));
      if (k < 1) requestAnimationFrame(compteur);
    };
    compteur();
    setTimeout(() => { if (partie === p) Decor.montrer(vers); }, duree / 2);
    await Decor.voyager(vers >= depuis ? 1 : -1, duree);
    if (partie !== p) return;
    const ep = Decor.montrer(vers);
    $("#annee").innerHTML = htmlAnnee(vers);
    $("#epoque").textContent = ep.nom + (p.risque ? " · points doublés" : "");
    $("#contexte").textContent = prep.ici.titre;
    $("#choix").style.visibility = "";
    dire(`Tu arrives en ${texteAnnee(vers)}. ${prep.ici.titre}.`);
    poserCarte();
  }

  function choisirDestination(calme, osee) {
    const bouton = (d, i) => {
      const ep = Decor.epoque(d.ici.annee);
      return `<button class="destination" data-dest="${i}" type="button">${Decor.vignette(ep)}<span><b>${ep.nom}</b><small>${d.risque ? "Risqué : points doublés, dates serrées" : "Voyage tranquille"}</small></span></button>`;
    };
    $("#epoque").textContent = ""; $("#annee").textContent = "Où va-t-on ?"; $("#annee").classList.add("question"); $("#contexte").textContent = "";
    $("#choix").style.visibility = "hidden";
    $("#table").innerHTML = `<div class="destinations">${bouton(calme, 0)}${bouton(osee, 1)}</div>`;
    dire("Choisis ta prochaine destination.");
    return new Promise((r) => zone.querySelectorAll("[data-dest]").forEach((b) => { b.onclick = () => { $("#annee").classList.remove("question"); r(b.dataset.dest === "1" ? osee : calme); }; }));
  }

  function poserCarte() {
    const p = partie, e = p.cartes[p.index];
    majBarre();
    $("#table").innerHTML = `
      <article class="carte entre" id="carte">
        <div class="icone" aria-hidden="true">${e.icone}</div>
        <h2>${net(e.titre)}</h2>
        <p class="qui">${net(e.qui)}, ${net(e.lieu)}</p>
      </article>
      ${memo.vus.length ? "" : `<p class="consigne">En <b>${texteAnnee(p.annee)}</b>, est-ce déjà arrivé ?<br>Glisse la carte ou touche un bouton.</p>`}`;
    zone.querySelectorAll("[data-cote]").forEach((b) => { b.disabled = false; b.style.opacity = ""; });
    p.occupe = false;
    dire(`${e.titre}. ${e.qui}, ${e.lieu}. Déjà, ou pas encore ?`);
    rendreGlissable($("#carte"));
  }

  /** La carte suit le doigt : à gauche vers le passé, à droite vers le futur. */
  function rendreGlissable(c) {
    let x0 = null, dx = 0;
    const viser = (d) => zone.querySelectorAll("[data-cote]").forEach((b) => b.classList.toggle("vise", Math.abs(d) > SEUIL_GLISSE && Math.sign(d) === Number(b.dataset.cote)));
    c.addEventListener("pointerdown", (ev) => {
      if (partie.occupe) return;
      c.classList.remove("entre"); x0 = ev.clientX; dx = 0;
      try { c.setPointerCapture(ev.pointerId); } catch (e) { /* ignoré */ }
    });
    c.addEventListener("pointermove", (ev) => {
      if (x0 == null || partie.occupe) return;
      dx = ev.clientX - x0;
      c.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
      viser(dx);
    });
    const lacher = (annule) => {
      if (x0 == null) return;
      x0 = null; viser(0);
      c.style.transition = "transform .2s"; c.style.transform = "";
      setTimeout(() => { c.style.transition = ""; }, 220);
      if (!annule && Math.abs(dx) > SEUIL_GLISSE) repondre(Math.sign(dx));
    };
    c.addEventListener("pointerup", () => lacher(false));
    c.addEventListener("pointercancel", () => lacher(true));
  }

  async function repondre(cote) {
    const p = partie;
    if (!p || p.occupe) return;
    p.occupe = true;
    const e = p.cartes[p.index], bon = Math.sign(e.annee - p.annee), juste = cote === bon;
    const ecart = Math.abs(e.annee - p.annee);
    p.total++;
    p.grille.push(juste);
    if (!memo.vus.includes(e.cle)) memo.vus.push(e.cle);
    const c = $("#carte");
    c.classList.add(juste ? "juste" : "fausse");
    const distance = `${ecart.toLocaleString("fr-FR")} an${ecart > 1 ? "s" : ""} ${bon < 0 ? "plus tôt" : "plus tard"}`;
    c.insertAdjacentHTML("beforeend", `<div class="revele"><b>${texteAnnee(e.annee)}</b><span>${distance}</span>${juste ? "" : `<p>${net(e.explication)}</p>`}</div>`);
    zone.querySelectorAll("[data-cote]").forEach((b) => { b.disabled = true; b.style.opacity = Number(b.dataset.cote) === bon ? "" : ".35"; });
    dire(`${juste ? "Oui" : "Non"}. ${texteAnnee(e.annee)}, ${distance}.`);

    if (juste) {
      p.justes++; p.serie++; p.meilleure = Math.max(p.meilleure, p.serie);
      const gain = POINTS * multi() * (p.risque ? 2 : 1);
      p.score += gain;
      memo.rates = memo.rates.filter((k) => k !== e.cle);
      son("juste", p.serie); vibrer(15);
      $("#table").insertAdjacentHTML("beforeend", `<span class="plus" aria-hidden="true">+${gain}</span>`);
      majBarre(); garder();
      // On peut toucher la carte pour aller plus vite
      await Promise.race([attendre(PAUSE_JUSTE), new Promise((r) => setTimeout(() => c.addEventListener("click", r), 250))]);
      if (partie !== p) return;
      c.classList.remove("entre");
      c.style.transition = "transform .25s ease-in, opacity .25s"; c.style.transform = `translateX(${bon * 120}%) rotate(${bon * 14}deg)`; c.style.opacity = "0";
      await attendre(220);
      if (partie === p) continuer();
      return;
    }
    p.serie = 0; p.sansFaute = false; p.vies--; p.rates.push(e);
    if (!memo.rates.includes(e.cle)) memo.rates.push(e.cle);
    son("faux"); vibrer([30, 50, 40]);
    majBarre(); garder();
    const choix = $("#choix"), avant = choix.innerHTML;
    await attendre(350);
    if (partie !== p) return;
    choix.style.gridTemplateColumns = "1fr";
    choix.innerHTML = `<button class="grand" id="suite" type="button">${!p.jour && p.vies <= 0 ? "Voir mon voyage" : "Continuer"}</button>`;
    $("#suite").focus({ preventScroll: true });
    $("#suite").onclick = () => {
      choix.style.gridTemplateColumns = ""; choix.innerHTML = avant;
      zone.querySelectorAll("[data-cote]").forEach((b) => { b.onclick = () => repondre(Number(b.dataset.cote)); });
      continuer();
    };
  }

  function continuer() {
    const p = partie;
    if (!p.jour && p.vies <= 0) return terminer();
    p.index++;
    if (p.index < p.cartes.length) return poserCarte();
    p.etape++;
    // Étape sans faute : une vie est réparée
    if (!p.jour && p.sansFaute && p.vies < VIES) { p.vies++; son("repare"); mot("Étape parfaite : une vie retrouvée"); majBarre(); }
    etapeSuivante();
  }
  function mot(t) {
    document.querySelectorAll(".mot").forEach((x) => x.remove());
    const d = document.createElement("div"); d.className = "mot"; d.textContent = t; document.body.appendChild(d);
    setTimeout(() => d.remove(), 2200);
  }

  // =========================================================
  // FIN DU VOYAGE
  // =========================================================
  const listeErreurs = (l) => l.length ? `<h2>À retenir</h2><ul class="erreurs">${l.map((e) => `<li><b>${texteAnnee(e.annee)}</b><span>${net(e.titre)}</span></li>`).join("")}</ul>` : "";
  function terminer() {
    const p = partie;
    son("fin");
    if (p.jour) {
      memo.serie = memo.dernier === jourCle(-1) ? memo.serie + 1 : memo.dernier === jourCle() ? memo.serie : 1;
      memo.dernier = jourCle();
      memo.jour = { cle: jourCle(), justes: p.justes, score: p.score, grille: p.grille, rates: p.rates.map((e) => e.cle) };
      garder();
      return finDuJour();
    }
    const record = p.score > memo.record;
    const avant = memo.record;
    if (record) memo.record = p.score;
    garder();
    const d = p.defi;
    zone.innerHTML = `
      <div class="fin">
        <div class="panneau">
          ${d ? `<h1>${p.score > d.score ? `Tu bats ${net(d.nom)} !` : p.score === d.score ? `Égalité avec ${net(d.nom)} !` : `${net(d.nom)} garde l'avantage`}</h1>` : `<h1>${record && avant ? "Nouveau record !" : p.justes >= 20 ? "Quel voyage !" : "Voyage terminé"}</h1>`}
          <p class="total">${p.score.toLocaleString("fr-FR")}</p>
          ${d ? `<p class="detail">Score de ${net(d.nom)} : ${d.score.toLocaleString("fr-FR")}</p>` : ""}
          <p class="detail">${p.justes} bonne${p.justes > 1 ? "s" : ""} réponse${p.justes > 1 ? "s" : ""} · ${p.etape + 1} époque${p.etape ? "s" : ""} visitée${p.etape ? "s" : ""}${p.meilleure >= PALIER_SERIE ? ` · ${p.meilleure} d'affilée` : ""}${!record && avant ? ` · record ${avant.toLocaleString("fr-FR")}` : ""}</p>
          ${listeErreurs(p.rates)}
        </div>
        <button class="grand" id="rejouer" type="button">Repartir</button>
        <div class="deux">
          <button class="grand second" id="defier" type="button">Défier un ami</button>
          <button class="grand second" id="retour" type="button">Accueil</button>
        </div>
      </div>`;
    $("#defier").onclick = () => defier(p);
    partie = null;
    $("#rejouer").onclick = () => partir(false);
    $("#retour").onclick = accueil;
  }
  function finDuJour() {
    const j = memo.jour, n = ETAPES_DU_JOUR * CARTES_PAR_ETAPE;
    partie = null;
    const grille = j.grille.map((ok, i) => (ok ? "🟩" : "🟥") + ((i + 1) % CARTES_PAR_ETAPE ? "" : "\n")).join("").trim();
    zone.innerHTML = `
      <div class="fin">
        <div class="panneau">
          <h1>Voyage du jour</h1>
          <p class="total">${j.justes}/${n}</p>
          <p class="detail">${memo.serie > 1 ? `${memo.serie} jours de suite · ` : ""}nouveau voyage demain</p>
          <p class="grille" aria-label="${j.justes} bonnes réponses sur ${n}">${grille}</p>
          ${listeErreurs(j.rates.map((k) => EVTS.find((e) => e.cle === k)).filter(Boolean))}
        </div>
        <button class="grand" id="partager" type="button">Partager</button>
        <button class="grand second" id="retour" type="button">Accueil</button>
      </div>`;
    $("#retour").onclick = accueil;
    $("#partager").onclick = () => {
      const date = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
      const texte = `⏳ Pas encore ! · ${date}\n${grille}\n${j.justes}/${n}${memo.serie > 1 ? ` · ${memo.serie} jours de suite` : ""}${location.protocol.startsWith("http") ? "\n" + location.href.split("#")[0] : ""}`;
      envoyer(texte);
    };
  }
  function envoyer(texte) {
    if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) return navigator.share({ text: texte }).catch(() => {});
    if (navigator.clipboard) navigator.clipboard.writeText(texte).then(() => mot("Copié : colle-le dans un message"), () => mot("Impossible de copier ici"));
    else mot("Impossible de copier ici");
  }

  // =========================================================
  // DÉFI : le lien contient le trajet complet (époques et cartes), aucun serveur
  // =========================================================
  const NB = EVTS.length;
  function lienDefi(p, nom) {
    const trajet = p.route.map((r) => (r.risque ? "r" : "c") + r.evts.map((e) => EVTS.indexOf(e).toString(36).padStart(2, "0")).join("")).join("");
    return `${location.href.split("#")[0]}#defi=${NB}.${p.score}.${trajet}.${encodeURIComponent(nom)}`;
  }
  function defier(p) {
    document.querySelectorAll(".feuille").forEach((x) => x.remove());
    const f = document.createElement("form");
    f.className = "feuille";
    f.innerHTML = `<label>Ton prénom<input id="prenom" maxlength="16" autocomplete="given-name" value="${net(memo.nom || "")}" required></label>
      <p>Ton ami fera exactement le même voyage. À battre : ${p.score.toLocaleString("fr-FR")}.</p>
      <button class="grand deja" type="submit">Envoyer le défi</button><button class="lien" type="button">Annuler</button>`;
    document.body.appendChild(f);
    f.querySelector("input").focus();
    f.querySelector(".lien").onclick = () => f.remove();
    f.onsubmit = (ev) => {
      ev.preventDefault();
      memo.nom = f.querySelector("input").value.trim() || "Un ami"; garder();
      envoyer(`⏳ ${memo.nom} te défie à « Pas encore ! » : ${p.score.toLocaleString("fr-FR")} points. Même voyage, mêmes cartes. Tu fais mieux ?\n${lienDefi(p, memo.nom)}`);
      f.remove();
    };
  }
  function lireDefi() {
    const m = location.hash.match(/^#defi=(\d+)\.(\d+)\.([a-z0-9]+)\.(.*)$/);
    if (!m) return false;
    try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { location.hash = ""; }
    const trajet = (m[3].match(/[cr][a-z0-9]{10}/g) || []).map((t) => ({ risque: t[0] === "r", evts: t.slice(1).match(/../g).map((x) => EVTS[parseInt(x, 36)]) }));
    let nom = "Un ami";
    try { nom = decodeURIComponent(m[4]).trim().slice(0, 16) || nom; } catch (e) { /* prénom abîmé */ }
    // Lien abîmé, ou fait avec une autre version des événements
    if (Number(m[1]) !== NB || !trajet.length || trajet.some((t) => t.evts.some((e) => !e))) { accueil(); mot("Ce défi vient d'une autre version"); return true; }
    const defi = { nom, score: Number(m[2]), trajet };
    partie = null;
    Decor.montrer(trajet[0].evts[0].annee);
    zone.innerHTML = `
      <div class="barre"></div>
      <div class="accueil">
        <h1 class="moyen">${net(nom)} te défie</h1>
        <p>Même voyage, mêmes cartes. Score à battre : ${defi.score.toLocaleString("fr-FR")}.</p>
        <div class="bas"><button class="grand" id="relever" type="button">Relever le défi</button><button class="grand second" id="retour" type="button">Plus tard</button></div>
      </div>`;
    $("#relever").onclick = () => partir(false, defi);
    $("#retour").onclick = accueil;
    return true;
  }

  // =========================================================
  // CARNET DE VOYAGE : une carte postale par époque
  // =========================================================
  function carnet() {
    entrer();
    const vus = new Set(memo.vus);
    const groupes = Decor.EPOQUES.map((ep) => ({ ep, tous: EVTS.filter((e) => Decor.epoque(e.annee) === ep).sort((a, b) => a.annee - b.annee) }));
    zone.innerHTML = `
      <div class="barre"><button class="rond" id="retour" type="button" aria-label="Retour">‹</button><span>Carnet de voyage</span><span class="score">${EVTS.filter((e) => vus.has(e.cle)).length}/${NB}</span></div>
      <div class="carnet">${groupes.map(({ ep, tous }) => {
        const l = tous.filter((e) => vus.has(e.cle));
        return `<details><summary>${Decor.vignette(ep)}<span><b>${ep.nom}</b><small>${l.length} sur ${tous.length}</small></span></summary>
          ${l.length ? `<ul class="erreurs">${l.map((e) => `<li><b>${texteAnnee(e.annee)}</b><span>${net(e.titre)}</span></li>`).join("")}</ul>` : `<p>Aucun événement croisé ici pour l'instant.</p>`}</details>`;
      }).join("")}</div>`;
    $("#retour").onclick = accueil;
  }

  // Bouton retour du téléphone : revenir à l'accueil au lieu de quitter le jeu
  function entrer() { try { if (!history.state) history.pushState({ jeu: 1 }, ""); } catch (e) { /* ignoré */ } }
  window.addEventListener("popstate", () => { if (!location.hash) { document.querySelectorAll(".feuille").forEach((x) => x.remove()); accueil(); } });
  window.addEventListener("hashchange", () => { if (location.hash) lireDefi(); });

  // Clavier : flèches gauche et droite
  document.addEventListener("keydown", (ev) => {
    if (!partie || ev.repeat || document.querySelector(".feuille")) return;
    if (ev.key === "ArrowLeft") repondre(-1);
    else if (ev.key === "ArrowRight") repondre(1);
  });
  if (!lireDefi()) accueil();
})();

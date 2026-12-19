/* =========================================================
   Repères — Qui ? Où ? Quand ?
   Chaque manche = un événement : choisir le personnage (cartes),
   le placer sur la carte du monde, régler la date sur la frise.
   Dépend de : Leaflet (L), CATALOGUE_DIPLOMES (data/catalogue.js)
   Frontières historiques : « historical-basemaps »
   (github.com/aourednik/historical-basemaps, licence GPL-3.0)
   ========================================================= */
(function () {
  "use strict";

  // ---------- Réglages ----------
  const CLE_STOCKAGE = "reperes.progression.v2";
  const TAILLE_SESSION = 10;
  const POINTS_PERSO = 100;
  const POINTS_LIEU = 100;
  const POINTS_DATE = 100;

  // Niveaux de difficulté.
  // Tolérance : 100 % des points dans la zone (rayonKm × rayonX / margeErreur ajustée),
  // puis les points baissent progressivement jusqu'à 0.
  const NIVEAUX = {
    facile: {
      nom: "Facile", emoji: "🐣", age: "moins de 12 ans",
      nbCartes: 3,              // cartes personnages proposées
      intrusMemeEpoque: false,  // intrus pris n'importe où dans le temps : plus facile à éliminer
      indiceLieu: true,         // le nom du lieu est donné
      rayonX: 2,                // zone à 100 points 2 fois plus grande
      marge: (m) => m + 5,      // 5 ans de marge en plus
      lieuZeroX: 12,            // 0 point à 12 fois la zone
      dateZeroAns: 40           // 0 point à 40 ans au-delà de la marge
    },
    moyen: {
      nom: "Moyen", emoji: "🦊", age: "12 - 16 ans",
      nbCartes: 4, intrusMemeEpoque: true, indiceLieu: false,
      rayonX: 1, marge: (m) => m, lieuZeroX: 10, dateZeroAns: 25
    },
    difficile: {
      nom: "Difficile", emoji: "🦁", age: "16 ans et plus",
      nbCartes: 5, intrusMemeEpoque: true, indiceLieu: false,
      rayonX: 0.6, marge: (m) => Math.floor(m / 2), lieuZeroX: 6, dateZeroAns: 12
    }
  };

  // Fond de carte simple (data/fond-carte.js) : couleurs pastel des pays, deux voisins n'ont jamais la même
  const COULEURS_PAYS = ["#eef1f4", "#f6d6a8", "#c9e4b4", "#f2b8b5", "#bcd7f0", "#e3c9ef", "#fbe7a1", "#b7e3dc"];
  const COULEUR_OCEAN = "#a8d5f2";

  const BADGES = [
    { id: "premier-pas", emoji: "🌱", nom: "Premier pas",   desc: "Réussir un événement en entier",
      test: (p) => p.reussies.length >= 1 },
    { id: "casting",     emoji: "🎭", nom: "Bon casting",   desc: "Trouver 10 bons personnages",
      test: (p) => p.compteurs.perso >= 10 },
    { id: "geographe",   emoji: "🧭", nom: "Géographe",     desc: "Bien placer 10 lieux",
      test: (p) => p.compteurs.lieu >= 10 },
    { id: "historien",   emoji: "📜", nom: "Historien",     desc: "Trouver 10 bonnes dates",
      test: (p) => p.compteurs.date >= 10 },
    { id: "serie-5",     emoji: "🔥", nom: "En feu",        desc: "5 événements réussis d'affilée",
      test: (p) => p.meilleureSerie >= 5 },
    { id: "precis",      emoji: "🎯", nom: "Œil de lynx",   desc: "Placer un lieu à moins de 10 km",
      test: (p) => p.tirParfait === true },
    { id: "parfait",     emoji: "💎", nom: "Sans faute",    desc: "Marquer 300 points sur un événement",
      test: (p) => p.mancheParfaite === true },
    { id: "mille",       emoji: "💰", nom: "3000 points",   desc: "Cumuler 3000 points",
      test: (p) => p.points >= 3000 },
    { id: "moitie",      emoji: "⭐", nom: "À mi-chemin",   desc: "Réussir la moitié des événements",
      test: (p, pack) => p.reussies.length >= Math.ceil(evenementsDe(pack).length / 2) },
    { id: "diplome",     emoji: "🏆", nom: "Diplômé",       desc: "Réussir tous les événements",
      test: (p, pack) => evenementsDe(pack).length > 0 && p.reussies.length >= evenementsDe(pack).length }
  ];

  // ---------- État ----------
  const app = document.getElementById("app");
  const scoreBarre = document.getElementById("topbar-score");
  let sauvegarde = chargerSauvegarde();
  let session = null;
  let carte = null;
  let calqueJeu = null;
  let gestionClic = null;

  // =========================================================
  // UTILITAIRES
  // =========================================================
  function evenementsDe(pack) { return pack.evenements || pack.epreuves || []; }
  function idEvt(e, i) { return e.id != null ? String(e.id) : "e" + i; }

  /** Texte simplifié pour la recherche : minuscules, sans accents. */
  function normaliser(texte) {
    return String(texte == null ? "" : texte).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function echapper(texte) {
    return String(texte == null ? "" : texte)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function melanger(tableau) {
    const t = tableau.slice();
    for (let i = t.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [t[i], t[j]] = [t[j], t[i]];
    }
    return t;
  }

  function distanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371, rad = (d) => (d * Math.PI) / 180;
    const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  /** 100 % des points jusqu'à `tolerance`, puis baisse linéaire jusqu'à 0 après `zoneDegressive` de plus. */
  function pointsAvecTolerance(max, ecart, tolerance, zoneDegressive) {
    if (ecart <= tolerance) return max;
    const reste = 1 - (ecart - tolerance) / zoneDegressive;
    return Math.max(0, Math.round(max * reste));
  }

  function formatAnnee(a) { return a < 0 ? `${-a} av. J.-C.` : String(a); }

  function hashTexte(t) {
    let h = 0;
    for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
    return h;
  }

  function initiales(nom) {
    const mots = String(nom).replace(/[^\p{L}\s.-]/gu, "").split(/[\s-]+/).filter((m) => m && m !== "F.");
    if (mots.length === 1) return mots[0].slice(0, 2).toUpperCase();
    return (mots[0][0] + mots[mots.length - 1][0]).toUpperCase();
  }

  function avatar(nom, classe) {
    const teinte = hashTexte(nom) % 360;
    return `<span class="avatar ${classe || ""}" style="background:hsl(${teinte},55%,52%)">${echapper(initiales(nom))}</span>`;
  }

  // =========================================================
  // IMAGES (Wikipédia / Wikimedia Commons)
  // Carte = photo de l'œuvre ou du monument (champ « image ») sinon portrait du personnage
  // (page Wikipédia « wiki » ou son nom). Une seule requête par manche, mémorisée dans le navigateur.
  // Hors ligne ou sans image : on garde les initiales en couleur.
  // =========================================================
  const CLE_IMAGES = "reperes.images.v1";
  let cacheImages = {};
  try { cacheImages = JSON.parse(localStorage.getItem(CLE_IMAGES) || "{}") || {}; } catch (e) { cacheImages = {}; }

  /** Image de l'événement (œuvre, monument, photo historique) : page Wikipédia, ou null. */
  function titreImage(e) {
    return e.image || null;
  }
  /** Nom lisible de l'image, affiché dans le bilan (ex. « Guernica (Picasso) » → « Guernica »). */
  function libelleImage(e) {
    return e.imageNom || String(e.image || "").replace(/\s*\(.*?\)\s*/g, " ").trim();
  }
  function lienWikipedia(titre) {
    return "https://fr.wikipedia.org/wiki/" + encodeURIComponent(String(titre).replace(/ /g, "_"));
  }
  /** Renvoie { titre: urlMiniature | null } pour une liste de titres (une requête pour tous les manquants). */
  async function chargerImages(titres) {
    const manquants = [...new Set(titres.filter((t) => t && !(t in cacheImages)))];
    for (let i = 0; i < manquants.length; i += 40) {
      const lot = manquants.slice(i, i + 40);
      const url = "https://fr.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=240"
        + "&redirects=1&format=json&origin=*&titles=" + encodeURIComponent(lot.join("|"));
      try {
        const d = await (await fetch(url)).json();
        const q = d.query || {};
        const norm = {}, redir = {}, parTitre = {};
        (q.normalized || []).forEach((n) => { norm[n.from] = n.to; });
        (q.redirects || []).forEach((r) => { redir[r.from] = r.to; });
        Object.values(q.pages || {}).forEach((p) => { parTitre[p.title] = p.thumbnail ? p.thumbnail.source : null; });
        lot.forEach((t) => {
          let x = norm[t] || t;
          x = redir[x] || x;
          cacheImages[t] = parTitre[x] || null;
        });
        try { localStorage.setItem(CLE_IMAGES, JSON.stringify(cacheImages)); } catch (e) { /* stockage plein */ }
      } catch (e) { /* hors ligne : on réessaiera plus tard */ }
    }
    const res = {};
    titres.forEach((t) => { res[t] = cacheImages[t] || null; });
    return res;
  }
  /** Vignette : initiales tout de suite, remplacées par l'image quand elle est chargée. */
  function vignette(nom, titre, oeuvre) {
    const url = titre && cacheImages[titre];
    const classe = "vignette" + (oeuvre ? " vignette-oeuvre" : "");
    return `<span class="${classe}" data-titre="${echapper(titre || "")}">${url ? `<img src="${echapper(url)}" alt="" loading="lazy">` : avatar(nom)}</span>`;
  }
  async function remplirVignettes(racine) {
    const els = [...racine.querySelectorAll(".vignette[data-titre]")].filter((el) => el.dataset.titre && !el.querySelector("img"));
    if (!els.length) return;
    const urls = await chargerImages(els.map((el) => el.dataset.titre));
    els.forEach((el) => {
      const url = urls[el.dataset.titre];
      if (!el.isConnected) return;
      // Image introuvable (ou hors ligne) : on affiche son nom pour que la manche reste jouable
      const secours = () => {
        if (el.dataset.libelle) el.innerHTML = `<span class="libelle-secours">${echapper(el.dataset.libelle)}</span>`;
      };
      if (!url) { secours(); return; }
      const img = new Image();
      img.alt = "";
      img.onload = () => { el.innerHTML = ""; el.appendChild(img); };
      img.onerror = secours;
      img.src = url;
    });
  }

  function toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  // =========================================================
  // SAUVEGARDE
  // =========================================================
  // Progression du joueur (structure à profils conservée pour de futures parties en ligne).
  // Structure : { profils: { id: { nom, emoji, packs, defis } }, joueur: id, niveau, themes, regions, reglages, listes }
  function nouveauProfil(nom, emoji, packs) {
    return { nom, emoji, packs: packs || {}, defis: {}, questions: [] };
  }
  function chargerSauvegarde() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(CLE_STOCKAGE) || "null"); } catch (e) { /* stockage indisponible */ }
    if (!data || typeof data !== "object") data = {};
    // Ancienne sauvegarde (un seul joueur) : elle devient le profil « Joueur 1 »
    if (!data.profils || !Object.keys(data.profils).length) {
      data.profils = { j1: nouveauProfil("Joueur 1", "🦊", data.packs) };
      data.joueur = "j1";
    }
    delete data.packs;
    if (!data.profils[data.joueur]) data.joueur = Object.keys(data.profils)[0];
    data.reglages = data.reglages || { theme: "auto", grand: false };
    data.listes = Array.isArray(data.listes) ? data.listes : [];
    return data;
  }
  function enregistrer() {
    try { localStorage.setItem(CLE_STOCKAGE, JSON.stringify(sauvegarde)); } catch (e) { /* mode privé */ }
  }
  function profilActif() { return sauvegarde.profils[sauvegarde.joueur]; }
  function progressionDe(pack, profil) {
    const pr = profil || profilActif();
    if (!pr.packs[pack.id]) {
      pr.packs[pack.id] = {
        points: 0, reussies: [], historique: [], badges: [],
        serie: 0, meilleureSerie: 0, tirParfait: false, mancheParfaite: false,
        compteurs: { perso: 0, lieu: 0, date: 0 }
      };
    }
    return pr.packs[pack.id];
  }
  function nbFiches(profil) {
    return Object.values((profil || profilActif()).packs).reduce((s, p) => s + (p.reussies || []).length, 0);
  }
  function verifierBadges(pack) {
    const p = progressionDe(pack), nouveaux = [];
    BADGES.forEach((b) => {
      if (!p.badges.includes(b.id) && b.test(p, pack)) { p.badges.push(b.id); nouveaux.push(b); }
    });
    return nouveaux;
  }
  function pointsTotaux(profil) {
    return Object.values((profil || profilActif()).packs).reduce((s, p) => s + (p.points || 0), 0);
  }

  // ---------- Réglages : thème sombre / clair, gros caractères ----------
  function appliquerReglages() {
    const r = sauvegarde.reglages;
    if (r.theme === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", r.theme);
    document.documentElement.classList.toggle("texte-grand", !!r.grand);
  }
  function majScoreBarre(visible) {
    const total = pointsTotaux();
    const serie = serieJours();
    scoreBarre.hidden = !visible || (!total && !serie);
    scoreBarre.textContent = (serie ? "🔥 " + serie + "   " : "") + "⚡ " + total.toLocaleString("fr-FR");
    scoreBarre.title = serie ? `Série de ${serie} jour${serie > 1 ? "s" : ""} au défi du jour` : "";
    const scoreJeu = document.getElementById("score-jeu");
    if (scoreJeu) scoreJeu.textContent = "⚡ " + (session ? session.scoreSession : total);
  }

  // =========================================================
  // CARTE DU MONDE : fond simple (frontières actuelles + capitales)
  // =========================================================
  /** Fond simple sur une carte Leaflet : pays en couleurs pastel + points des capitales. */
  function ajouterFondCarte(m) {
    m.getContainer().style.background = COULEUR_OCEAN;
    if (typeof FOND_CARTE === "undefined") return;
    const rendu = L.canvas({ padding: 0.4 });
    L.geoJSON(FOND_CARTE.pays, {
      renderer: rendu, interactive: false,
      style: (f) => ({
        fillColor: COULEURS_PAYS[f.properties.c] || COULEURS_PAYS[1], fillOpacity: 1,
        color: "#ffffff", weight: 0.8, opacity: 1
      })
    }).addTo(m);
    // Capitales : petits points ronds, sans nom (pour ne pas donner la réponse)
    FOND_CARTE.capitales.forEach(([lat, lng]) => {
      L.circleMarker([lat, lng], {
        renderer: rendu, interactive: false, radius: 2.6,
        color: "#ffffff", weight: 1.2, fillColor: "#5b6573", fillOpacity: 1
      }).addTo(m);
    });
  }

  function creerCarte(conteneur) {
    carte = L.map(conteneur, {
      minZoom: 1, maxZoom: 9, zoomSnap: 0.25, zoomDelta: 1, zoomControl: false, preferCanvas: true,
      worldCopyJump: false
    }).setView([35, 10], 2);
    L.control.zoom({ position: "topright", zoomInTitle: "Zoomer", zoomOutTitle: "Dézoomer" }).addTo(carte);
    const monde = L.control({ position: "topright" });
    monde.onAdd = () => {
      const d = L.DomUtil.create("div", "leaflet-bar leaflet-control leaflet-control-zoom");
      d.innerHTML = '<a href="#" role="button" title="Voir le monde entier" aria-label="Voir le monde entier">🌍</a>';
      L.DomEvent.disableClickPropagation(d);
      d.firstChild.addEventListener("click", (ev) => { ev.preventDefault(); vueMonde(); });
      return d;
    };
    monde.addTo(carte);
    carte.attributionControl.addAttribution("Carte : Natural Earth · Images : Wikimédia Commons");
    ajouterFondCarte(carte);
    calqueJeu = L.layerGroup().addTo(carte);
    carte.on("click", (ev) => { if (gestionClic) gestionClic(ev); });
    setTimeout(() => carte && carte.invalidateSize(), 60);
  }

  function detruireCarte() {
    if (typeof retirerMiniCarte === "function") retirerMiniCarte();
    if (typeof arreterChrono === "function") arreterChrono();
    if (carte) carte.remove();
    carte = null; calqueJeu = null; gestionClic = null;
    document.body.classList.remove("mode-jeu");
  }

  // Les bandeaux flottent sur la carte : on mesure leur hauteur pour décaler
  // les boutons Leaflet et centrer la carte dans la partie visible.
  const hauteurs = { haut: 0, bas: 0, droite: 0 };
  function mesurerBandeaux() {
    const jeu = document.querySelector(".jeu");
    const haut = document.getElementById("bandeau");
    const bas = document.querySelector(".bas");
    if (!jeu || !haut || !bas) return;
    hauteurs.haut = haut.offsetHeight + haut.offsetTop;
    // À l'horizontale, les réponses sont à droite de la carte et non en dessous
    const cote = window.matchMedia("(orientation: landscape) and (max-height: 500px)").matches;
    hauteurs.bas = cote ? 0 : bas.offsetHeight + (jeu.clientHeight - bas.offsetTop - bas.offsetHeight);
    hauteurs.droite = cote ? jeu.clientWidth - bas.offsetLeft : 0;
    jeu.style.setProperty("--h-haut", hauteurs.haut + "px");
    jeu.style.setProperty("--h-bas", hauteurs.bas + "px");
  }
  function suivreHauteursBandeaux() {
    const jeu = document.querySelector(".jeu");
    const haut = document.getElementById("bandeau");
    const bas = document.querySelector(".bas");
    if (!jeu || !haut || !bas) return;
    const maj = mesurerBandeaux;
    maj();
    if (window.ResizeObserver) {
      const obs = new ResizeObserver(maj);
      obs.observe(haut); obs.observe(bas); obs.observe(jeu);
    } else window.addEventListener("resize", maj);
  }

  function cadrer(points, zoomMax) {
    if (!carte || !points.length) return;
    carte.flyToBounds(L.latLngBounds(points).pad(0.3), {
      maxZoom: zoomMax || 6, duration: 0.8,
      paddingTopLeft: [30, hauteurs.haut + 20], paddingBottomRight: [30 + hauteurs.droite, hauteurs.bas + 20]
    });
  }

  function vueMonde() {
    if (!carte) return;
    carte.invalidateSize();
    // Point(s) de vue choisi(s) : la carte s'ouvre sur ces régions
    const regions = session && session.regions && session.regions.length ? session.regions : null;
    if (regions) {
      const zone = L.latLngBounds([]);
      regions.forEach((r) => zone.extend(REGIONS[r].zone));
      carte.fitBounds(zone, { paddingTopLeft: [10, hauteurs.haut + 10], paddingBottomRight: [10 + hauteurs.droite, hauteurs.bas + 10], animate: false });
      return;
    }
    // Monde habité en entier, dans la partie de la carte que les bandeaux laissent libre
    carte.fitBounds([[-42, -118], [64, 150]], { paddingTopLeft: [0, hauteurs.haut], paddingBottomRight: [hauteurs.droite, hauteurs.bas], animate: false });
  }

  function iconePastille(couleur) {
    return L.divIcon({ className: "", html: `<div class="pastille" style="background:${couleur}"></div>`, iconSize: [22, 22], iconAnchor: [11, 11] });
  }
  /** Pion posé sur la carte : initiales du personnage (« Qui ? ») ou miniature de l'image (« Quoi ? »). */
  function iconePersonnage(cle) {
    const carte = cle && session && session.manche ? session.manche.cartes.find((c) => c.cle === cle) : null;
    const url = carte && carte.titreImage && cacheImages[carte.titreImage];
    const contenu = !carte ? `<span class="avatar avatar-vide">?</span>`
      : url ? `<span class="avatar avatar-photo"><img src="${echapper(url)}" alt=""></span>`
      : carte.titreImage ? `<span class="avatar avatar-vide">🖼️</span>` : avatar(carte.nom);
    return L.divIcon({
      className: "",
      html: `<div class="pion">${contenu}</div>`,
      iconSize: [44, 52], iconAnchor: [22, 52]
    });
  }

  function niveauActuel() {
    const cle = NIVEAUX[sauvegarde.niveau] ? sauvegarde.niveau : "moyen";
    return Object.assign({ cle }, NIVEAUX[cle]);
  }

  // Chaque événement a un niveau (facile / moyen / difficile ; "moyen" s'il n'est pas précisé).
  // Un niveau propose ses événements + ceux des niveaux plus faciles.
  const RANG_NIVEAU = { facile: 0, moyen: 1, difficile: 2 };
  function accessible(e, cleNiveau) {
    const rangEvt = RANG_NIVEAU[e.niveau] != null ? RANG_NIVEAU[e.niveau] : 1;
    return rangEvt <= RANG_NIVEAU[cleNiveau];
  }
  /** Événements du thème jouables au niveau donné, avec leur identifiant. */
  function evenementsAuNiveau(pack, cleNiveau) {
    return evenementsDe(pack)
      .map((e, i) => ({ e, id: idEvt(e, i) }))
      .filter((x) => accessible(x.e, cleNiveau));
  }
  /** Intitulé adapté au niveau : version simplifiée en Facile si elle existe. */
  function titreEvt(e, niveau) {
    return niveau.cle === "facile" && e.titreFacile ? e.titreFacile : e.titre;
  }

  // =========================================================
  // POINTS DE VUE (régions du monde)
  // La région d'un événement est calculée d'après son lieu.
  // Un événement peut la préciser avec  regions: ["asie", "europe"]  (ex. Li Na à Roland-Garros).
  // =========================================================
  const REGIONS = {
    "europe":          { nom: "Europe",          emoji: "🏰", zone: [[35, -12], [62, 42]] },
    "afrique":         { nom: "Afrique",         emoji: "🦁", zone: [[-35, -18], [37, 52]] },
    "asie":            { nom: "Asie",            emoji: "🐉", zone: [[-8, 45], [52, 142]] },
    "amerique-nord":   { nom: "Amérique du Nord", emoji: "🗽", zone: [[15, -128], [60, -60]] },
    "amerique-latine": { nom: "Amérique latine", emoji: "🌎", zone: [[-55, -110], [25, -35]] },
    "oceanie":         { nom: "Océanie",         emoji: "🐨", zone: [[-47, 112], [0, 180]] }
  };
  const PART_REGIONALE = 0.6; // 60 % des événements viennent des régions choisies (si possible)
  const PART_QUOI_MAX = 0.25; // au plus 25 % de manches « Quoi ? » (images) par partie

  // Modes de jeu
  const MODES = {
    normal:   { nom: "Normal",       emoji: "🎯", aide: "10 événements" },
    revision: { nom: "Révision",     emoji: "🔁", aide: "rejoue tes erreurs" },
    chrono:   { nom: "Chrono",       emoji: "⏱️", aide: "temps limité, bonus de vitesse" },
    survie:   { nom: "Survie",       emoji: "❤️", aide: "jusqu'à 3 erreurs" },
    jour:     { nom: "Défi du jour", emoji: "📅", aide: "5 événements, les mêmes pour tous" }
  };
  const TEMPS_CHRONO = { facile: 60, moyen: 45, difficile: 30 }; // secondes par manche
  const BONUS_CHRONO_MAX = 50;
  const TAILLE_DEFI = 5;
  const VIES_SURVIE = 3;
  const COUT_INDICE = 20;     // points retirés par indice utilisé
  const BONUS_SERIE = 10, BONUS_SERIE_MAX = 50; // enchaînement : manches de suite avec au moins 2 bonnes réponses sur 3
  const REUSSITE_MOIS = 7;    // événements à réussir pour le badge du thème du mois

  // Titres du joueur selon son niveau
  const TITRES_JOUEUR = [
    [1, "Curieux", "🐣"], [3, "Apprenti", "📘"], [5, "Explorateur", "🧭"], [8, "Voyageur", "🗺️"],
    [12, "Historien", "📜"], [16, "Érudit", "🦉"], [20, "Sage", "🧙"], [25, "Légende", "👑"]
  ];
  // Succès (tous thèmes confondus). s = statistiques globales du joueur
  const SUCCES = [
    { id: "premiere-partie", emoji: "🎬", nom: "C'est parti !", desc: "Terminer une première partie", test: (s) => s.parties >= 1 },
    { id: "parties-25", emoji: "🎮", nom: "Habitué", desc: "Terminer 25 parties", test: (s) => s.parties >= 25 },
    { id: "serie-10", emoji: "🔥", nom: "Inarrêtable", desc: "Réussir 10 événements d'affilée", test: (s) => s.serieMax >= 10 },
    { id: "continents", emoji: "🌍", nom: "Tour du monde", desc: "Réussir un événement sur chaque continent", test: (s) => Object.keys(REGIONS).every((r) => s.regions.includes(r)) },
    { id: "touche-a-tout", emoji: "🎨", nom: "Touche-à-tout", desc: "Jouer dans les 12 thèmes", test: (s) => catalogue().every((p) => s.themes.includes(p.id)) },
    { id: "fiches-50", emoji: "🃏", nom: "Collectionneur", desc: "Gagner 50 fiches", test: () => nbFiches() >= 50 },
    { id: "fiches-150", emoji: "📚", nom: "Encyclopédie vivante", desc: "Gagner 150 fiches", test: () => nbFiches() >= 150 },
    { id: "difficile-10", emoji: "🦁", nom: "Cœur de lion", desc: "Réussir 10 événements en Difficile", test: (s) => s.difficile >= 10 },
    { id: "survie-15", emoji: "❤️", nom: "Survivant", desc: "Tenir 15 manches en Survie", test: (s) => (s.survie || 0) >= 15 },
    { id: "jours-7", emoji: "📅", nom: "Fidèle", desc: "Faire le défi du jour 7 jours d'affilée", test: () => ((profilActif().serieJours || {}).record || 0) >= 7 },
    { id: "sans-filet", emoji: "🎯", nom: "Sans filet", desc: "Réussir 8 événements dans une partie, sans indice ni joker", test: (s) => !!s.sansFilet },
    { id: "duel", emoji: "⚔️", nom: "Duelliste", desc: "Battre un ami dans un défi", test: (s) => s.duelsGagnes >= 1 },
    { id: "mois", emoji: "🌟", nom: "Événement spécial", desc: "Gagner le badge d'un thème du mois", test: (s) => Object.keys(s.mois).length >= 1 },
    { id: "niveau-10", emoji: "🏅", nom: "Niveau 10", desc: "Atteindre le niveau 10", test: () => niveauJoueur().n >= 10 }
  ];
  // Thème du mois : janvier à décembre. Sélection par thèmes (packs), par mots-clés (filtre) ou femmes célèbres.
  const THEMES_MOIS = [
    { titre: "La conquête de l'espace", emoji: "🚀", filtre: /espace|la lune|spatial|satellite|fusée|cosmonaute|astronaute|orbite|télescope|planète|étoile|astronom/i },
    { titre: "Inventions géniales", emoji: "💡", filtre: /invent/i },
    { titre: "Femmes qui ont changé le monde", emoji: "👩‍🔬", femmes: true },
    { titre: "Nature et animaux", emoji: "🌱", packs: ["plantes"] },
    { titre: "Champions du sport", emoji: "🏅", packs: ["sport"] },
    { titre: "Grands explorateurs", emoji: "🧭", packs: ["explorateurs"] },
    { titre: "Révolutions et libertés", emoji: "🗽", filtre: /révolution|indépendan|liberté|droits|abolition|esclav|droit de vote|apartheid|ségrégation/i },
    { titre: "Merveilles du monde", emoji: "🏛️", packs: ["monuments"] },
    { titre: "La rentrée des savants", emoji: "🔬", packs: ["sciences"] },
    { titre: "Cinéma et jeux vidéo", emoji: "🎬", packs: ["cinema", "jeux-video"] },
    { titre: "Guerre et paix", emoji: "🕊️", filtre: /guerre|paix|armistice|traité|bataille|débarquement|soldat/i },
    { titre: "Fêtes, musique et gourmandises", emoji: "🎄", packs: ["musique", "cuisine"] }
  ];
  const PERSONNAGES_FEMININS = new Set([
    "Jeanne d'Arc", "Élisabeth Ire", "Olympe de Gouges", "Cléopâtre", "Nzinga", "Wu Zetian", "Aliénor d'Aquitaine", "Catherine II",
    "Louise Michel", "Isabelle du Brésil", "Annie Moore", "Simone Veil", "Eva Perón", "Sadako Sasaki", "Rosa Parks", "Indira Gandhi",
    "Malala Yousafzai", "Kate Sheppard", "Emmeline Pankhurst", "Ellen Johnson Sirleaf", "Hatchepsout", "Gae Aulenti", "Didon", "Gyptis",
    "Zaha Hadid", "Alexandra David-Néel", "Florence Arthaud", "Jeanne Barret", "Nellie Bly", "Isabelle Eberhardt", "Ellen MacArthur",
    "Bessie Coleman", "Amelia Earhart", "Mae Jemison", "Claudie Haigneré", "Valentina Terechkova", "Marie Curie", "Ada Lovelace",
    "Hypatie", "Katherine Johnson", "Tu Youyou", "Rosalind Franklin", "Frida Kahlo", "Artemisia Gentileschi", "Camille Claudel",
    "Yayoi Kusama", "Tarsila do Amaral", "J. K. Rowling", "Agatha Christie", "Astrid Lindgren", "Simone de Beauvoir", "Toni Morrison",
    "Mary Shelley", "Anne Frank", "Murasaki Shikibu", "Édith Piaf", "Oum Kalthoum", "Miriam Makeba", "Céline Dion", "Lorde", "Shakira",
    "Billie Holiday", "Alice Guy", "Kathryn Bigelow", "Greta Gerwig", "Hattie McDaniel", "Judy Garland", "Carol Shaw", "Roberta Williams",
    "Jade Raymond", "Suzanne Lenglen", "Nadia Comăneci", "Marie-José Pérec", "Simone Biles", "Li Na", "Cathy Freeman", "Serena Williams",
    "Marie Harel", "Josephine Cochrane", "Melitta Bentz", "Ruth Wakefield", "Ruth Handler", "Stéphanie Tatin", "Wangari Maathai",
    "Mary Anning", "Rachel Carson", "Dian Fossey", "Ruth Harkness", "Gaura Devi", "Maria Sibylla Merian", "Marjorie Courtenay-Latimer",
    "Jane Goodall", "Greta Thunberg"
  ]);

  function cleDuJour() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  /** Générateur pseudo-aléatoire à graine : le même jour donne le même tirage pour tout le monde. */
  function aleaGraine(texte) {
    let h = hashTexte(texte) || 1;
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  }
  function melangerAvec(tableau, alea) {
    const t = tableau.slice();
    for (let i = t.length - 1; i > 0; i--) {
      const k = Math.floor(alea() * (i + 1));
      [t[i], t[k]] = [t[k], t[i]];
    }
    return t;
  }
  /** Événements ratés (jamais réussis en entier) d'un thème, pour le mode Révision. */
  function evenementsRates(pack) {
    const p = progressionDe(pack);
    const reussies = new Set(p.reussies);
    return new Set((p.historique || []).filter((h) => !(h.persoOk && h.lieuOk && h.dateOk)).map((h) => h.id).filter((id) => !reussies.has(id)));
  }

  function estEnAfrique(la, ln) {
    if (ln < -20 || ln >= 52 || la > 37.5 || la < -40) return false;
    if (la > 12 && ln >= 34.5) return false;   // Arabie, Proche-Orient
    if (ln < -1.9) return la < 35.95;          // Maroc / Espagne (détroit de Gibraltar)
    if (ln < 11.5) return la < 37.3;           // Algérie, Tunisie
    if (ln < 25) return la < 33.5;             // Libye (Sicile, Grèce = Europe)
    if (ln < 34.5) return la < 31.7;           // Égypte
    return true;                               // Afrique de l'Est
  }
  function regionAuto(la, ln) {
    if (ln < -150 || ln >= 165) return "oceanie";       // Pacifique (Hawaï, Nouvelle-Zélande…)
    if (ln < -25) return la < 23.6 && ln > -120 ? "amerique-latine" : "amerique-nord";
    if (estEnAfrique(la, ln)) return "afrique";
    if ((la < -10 && ln >= 110) || (ln >= 140 && la < 25)) return "oceanie";
    if (la >= 34 && ln < 26) return "europe";
    if (la >= 41 && ln < 45) return "europe";           // Istanbul, Moscou, Caucase…
    if (la >= 47 && ln < 60) return "europe";           // Russie à l'ouest de l'Oural
    return "asie";
  }
  function regionsEvt(e) {
    if (Array.isArray(e.regions) && e.regions.length) return e.regions;
    return [regionAuto(Number(e.lieu.lat), Number(e.lieu.lng))];
  }
  function regionsChoisies() {
    return (Array.isArray(sauvegarde.regions) ? sauvegarde.regions : []).filter((r) => REGIONS[r]);
  }

  // =========================================================
  // ÉCRAN D'ACCUEIL : niveau (1 choix) + thèmes (plusieurs choix) + Jouer
  // =========================================================
  function catalogue() {
    return (typeof CATALOGUE_DIPLOMES !== "undefined" ? CATALOGUE_DIPLOMES : []).filter(Boolean);
  }

  function themesChoisis() {
    const ids = Array.isArray(sauvegarde.themes) ? sauvegarde.themes : [];
    return catalogue().filter((pack) => ids.includes(pack.id));
  }

  let panneauOuvert = false;   // « Choisir mes thèmes » déplié ou non
  /** Thèmes joués : ceux qui sont cochés ; aucun coché = tous. */
  function themesJoues() {
    const choisis = themesChoisis();
    return choisis.length ? choisis : catalogue();
  }

  function afficherAccueil() {
    detruireCarte();
    session = null;
    quitterEcran();
    majScoreBarre(true);
    // Nouveau joueur : on peut jouer tout de suite, en Facile, avec tous les thèmes
    if (!NIVEAUX[sauvegarde.niveau]) sauvegarde.niveau = "facile";
    const packs = catalogue();
    const niveau = sauvegarde.niveau;
    const choisis = new Set(themesChoisis().map((p) => p.id));
    const nbChoisis = choisis.size;
    const regions = new Set(regionsChoisies());
    const premiereFois = !statsJoueur().parties;

    const cartesNiveaux = Object.entries(NIVEAUX).map(([cle, n]) => `
      <button class="carte-choix choix-niveau niveau-${cle} ${niveau === cle ? "choisi" : ""}" data-niveau="${cle}"
              type="button" role="radio" aria-checked="${niveau === cle}">
        <span class="choix-titre">${n.emoji} ${n.nom}</span>
        <span class="choix-aide">${n.age}</span>
      </button>`).join("");

    const cartesThemes = packs.map((pack) => {
      // Compteur adapté au niveau choisi (ex. 17 événements en Facile pour Histoire)
      const dispo = evenementsAuNiveau(pack, niveau);
      const reussiesPack = new Set(progressionDe(pack).reussies);
      const faites = dispo.filter((x) => reussiesPack.has(x.id)).length;
      const pct = dispo.length ? Math.round((faites / dispo.length) * 100) : 0;
      const sel = choisis.has(pack.id);
      return `
        <button class="carte-choix choix-theme ${sel ? "choisi" : ""}" data-pack="${echapper(pack.id)}"
                type="button" aria-pressed="${sel}" title="${echapper(pack.description || "")}">
          <span class="coche" aria-hidden="true">✓</span>
          <span class="choix-icone">${echapper(pack.icone || "🎓")}</span>
          <span class="choix-titre">${echapper(pack.titre || pack.id)}</span>
          <span class="choix-progression" title="${pct} % des fiches de ce thème"><span style="width:${pct}%"></span></span>
        </button>`;
    }).join("");

    // Point(s) de vue : plusieurs régions possibles ; aucune = « Monde » (tout mélangé)
    const cartesRegions = `
      <button class="carte-choix choix-region ${regions.size ? "" : "choisi"}" data-region="monde" type="button" aria-pressed="${!regions.size}">
        <span class="choix-emoji">🌍</span><span class="choix-titre">Monde</span>
      </button>` + Object.entries(REGIONS).map(([cle, r]) => `
      <button class="carte-choix choix-region ${regions.has(cle) ? "choisi" : ""}" data-region="${cle}" type="button" aria-pressed="${regions.has(cle)}">
        <span class="coche" aria-hidden="true">✓</span>
        <span class="choix-emoji">${r.emoji}</span><span class="choix-titre">${r.nom}</span>
      </button>`).join("");

    // Les autres modes se lancent d'un seul geste
    const cartesModes = ["chrono", "survie", "revision"].map((cle) => `
      <button class="carte-choix choix-mode" data-mode="${cle}" type="button" title="${MODES[cle].aide}">
        <span class="choix-emoji">${MODES[cle].emoji}</span>
        <span class="choix-titre">${MODES[cle].nom}</span>
      </button>`).join("") + `
      <button class="carte-choix choix-mode" id="btn-mois" data-mois type="button" title="${echapper(themeDuMois().titre)}">
        <span class="choix-emoji">${themeDuMois().emoji}</span>
        <span class="choix-titre">Du mois${statsJoueur().mois[cleMois()] ? " ✓" : ""}</span>
      </button>`;

    const resume = [
      !nbChoisis || nbChoisis === packs.length ? "🎲 Tous les thèmes"
        : nbChoisis <= 2 ? themesChoisis().map((p) => `${p.icone} ${p.titre}`).join(" + ") : `${nbChoisis} thèmes`,
      regions.size ? [...regions].map((r) => REGIONS[r].emoji + " " + REGIONS[r].nom).join(" + ") : "🌍 Monde"
    ].join(" · ");

    app.innerHTML = `
      <nav class="nav-accueil" aria-label="Menu">
        <button data-page="fiches" type="button"><i aria-hidden="true">🃏</i> <span>Fiches</span> <b>${nbFiches()}</b></button>
        <button data-page="classement" type="button"><i aria-hidden="true">🏆</i> <span>Classement</span></button>
        <button data-page="stats" type="button"><i aria-hidden="true">📊</i> <span>Stats</span></button>
        <button data-page="reglages" type="button" title="Réglages" aria-label="Réglages"><i aria-hidden="true">⚙️</i></button>
      </nav>

      <section class="heros">
        ${premiereFois ? `<p class="heros-accroche">Qui ? Où ? Quand ?</p>
        <p class="heros-regle">Un événement s'affiche. Trouve le personnage, place-le sur la carte et règle la date.</p>` : ""}
        <div class="grille-niveaux" role="radiogroup" aria-label="Niveau">${cartesNiveaux}</div>
        <button class="btn btn-jouer" id="btn-jouer" type="button">▶ ${premiereFois ? "Jouer ma première partie" : "Jouer"}</button>
        <button class="resume-partie" id="btn-panneau" type="button" aria-expanded="${panneauOuvert}" aria-controls="panneau-choix">
          <span>${echapper(resume)}</span><b>${panneauOuvert ? "Fermer" : "Changer"}</b>
        </button>
        <div class="panneau-choix" id="panneau-choix" ${panneauOuvert ? "" : "hidden"}>
          <div class="titre-themes">
            <h2 class="titre-section">Thèmes</h2>
            <label class="tout-selectionner">
              <input type="checkbox" id="tout-themes" ${packs.length && nbChoisis === packs.length ? "checked" : ""}> Tout sélectionner
            </label>
          </div>
          <div class="grille-themes">${packs.length ? cartesThemes : `<p class="vide">Aucun thème dans data/catalogue.js</p>`}</div>
          <h2 class="titre-section">Point de vue <span class="aide-section">${regions.size
            ? `environ ${Math.round(PART_REGIONALE * 100)} % des événements`
            : "plusieurs choix possibles"}</span></h2>
          <div class="grille-regions">${cartesRegions}</div>
        </div>
      </section>

      ${htmlDefiDuJour(niveau)}

      <div class="grille-modes">${cartesModes}</div>

      ${htmlNiveauJoueur()}`;

    const choisir = (modifier) => { modifier(); enregistrer(); son("clic"); const y = window.scrollY; afficherAccueil(); window.scrollTo(0, y); };
    app.querySelectorAll("[data-niveau]").forEach((b) => b.addEventListener("click", () => choisir(() => { sauvegarde.niveau = b.dataset.niveau; })));
    app.querySelectorAll("[data-region]").forEach((b) => b.addEventListener("click", () => choisir(() => {
      const r = b.dataset.region;
      if (r === "monde") { sauvegarde.regions = []; return; }
      const s = new Set(regionsChoisies());
      if (s.has(r)) s.delete(r); else s.add(r);
      sauvegarde.regions = [...s];
    })));
    const toutThemes = document.getElementById("tout-themes");
    // Une partie seulement des thèmes est cochée : la case apparaît « à moitié » cochée
    toutThemes.indeterminate = nbChoisis > 0 && nbChoisis < packs.length;
    toutThemes.addEventListener("change", () => choisir(() => { sauvegarde.themes = toutThemes.checked ? packs.map((p) => p.id) : []; }));
    app.querySelectorAll("[data-pack]").forEach((b) => b.addEventListener("click", () => choisir(() => {
      const ids = new Set(choisis);
      if (ids.has(b.dataset.pack)) ids.delete(b.dataset.pack); else ids.add(b.dataset.pack);
      sauvegarde.themes = [...ids];
    })));
    document.getElementById("btn-panneau").addEventListener("click", () => choisir(() => { panneauOuvert = !panneauOuvert; }));
    app.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => demarrerSession(themesJoues(), { mode: b.dataset.mode })));
    app.querySelectorAll("[data-page]").forEach((b) => b.addEventListener("click", () => ouvrirPage(b.dataset.page)));
    document.getElementById("btn-niveau-joueur").addEventListener("click", () => ouvrirPage("stats"));
    document.getElementById("btn-mois").addEventListener("click", lancerThemeDuMois);
    document.getElementById("btn-jouer").addEventListener("click", () => demarrerSession(themesJoues(), { mode: "normal" }));
    document.getElementById("btn-defi-jour").addEventListener("click", () => demarrerSession(catalogue(), { mode: "jour" }));
    const partager = document.getElementById("btn-partager-jour");
    if (partager) partager.addEventListener("click", () => partagerTexte(texteDefiDuJour(niveau)));
  }

  // =========================================================
  // DÉFI DU JOUR : carte de l'accueil et résultat à partager
  // Le premier essai de la journée compte ; les suivants sont des entraînements.
  // =========================================================
  function grilleDuJour(cleNiveau) { return (profilActif().grillesJour || {})[cleDuJour() + cleNiveau]; }
  function tempsAvantDemain() {
    const d = new Date(), demain = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    const min = Math.max(1, Math.round((demain - d) / 60000));
    return min >= 60 ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}` : `${min} min`;
  }
  /** Les 7 jours de la semaine (lundi à dimanche) : fait ou non. */
  function htmlSemaine() {
    const d = new Date(), rang = (d.getDay() + 6) % 7;
    const faits = new Set(Object.keys(profilActif().defis || {}).map((k) => k.slice(0, 10)));
    return `<span class="semaine" aria-hidden="true">${["L", "M", "M", "J", "V", "S", "D"].map((lettre, i) => {
      const fait = faits.has(cleJour(i - rang));
      return `<i class="${fait ? "fait" : ""} ${i === rang ? "aujourdhui" : ""}">${fait ? "✓" : lettre}</i>`;
    }).join("")}</span>`;
  }
  function htmlDefiDuJour(cleNiveau) {
    const score = profilActif().defis[cleDuJour() + cleNiveau];
    const fait = score != null, serie = serieJours();
    return `
      <section class="defi-jour ${fait ? "fait" : ""}">
        <div class="dj-texte">
          <small>📅 Défi du jour${serie ? ` · 🔥 ${serie} jour${serie > 1 ? "s" : ""}` : ""}</small>
          <b>${fait ? `${score.toLocaleString("fr-FR")} pts aujourd'hui` : `${TAILLE_DEFI} événements, les mêmes pour tous`}</b>
          ${fait ? `<span>Prochain défi dans ${tempsAvantDemain()}</span>` : ""}
          ${htmlSemaine()}
        </div>
        <div class="dj-actions">
          ${fait && grilleDuJour(cleNiveau) ? `<button class="btn-blanc" id="btn-partager-jour" type="button">Partager</button>` : ""}
          <button class="${fait ? "btn-contour" : "btn-blanc"}" id="btn-defi-jour" type="button">${fait ? "Rejouer" : "Relever"}</button>
        </div>
      </section>`;
  }
  /** Grille de carrés (façon bulletin) : une ligne par question, une colonne par événement, sans dévoiler les réponses. */
  function grilleEmojis(resultats) {
    const carre = (x) => x === 2 ? "🟩" : x === 1 ? "🟨" : "🟥";
    return ["👤", "📍", "📅"].map((icone, i) => icone + " " + resultats.map((r) => carre(r.etats[i])).join("")).join("\n");
  }
  function texteDefiDuJour(cleNiveau) {
    const g = grilleDuJour(cleNiveau), serie = serieJours();
    const date = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
    return {
      texte: `🌍 Repères · Défi du ${date} (${NIVEAUX[cleNiveau].nom})\n${g.grille}\n⭐ ${g.score.toLocaleString("fr-FR")} / ${(TAILLE_DEFI * 300).toLocaleString("fr-FR")}${serie > 1 ? ` · 🔥 ${serie} jours` : ""}\nTu fais mieux ?`,
      url: location.href.split("#")[0] + "#jour=" + cleNiveau
    };
  }
  /** Partage natif sur téléphone, sinon fenêtre avec WhatsApp et copie. */
  function partagerTexte({ texte, url }) {
    const enLigne = location.protocol.startsWith("http");
    const message = enLigne ? texte + "\n" + url : texte;
    if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) {
      navigator.share({ text: message }).catch(() => {});
      return;
    }
    const d = ouvrirModale(`
      <h2>Partager mon résultat</h2>
      <pre class="apercu-partage">${echapper(message)}</pre>
      <div class="actions-partage">
        <a class="btn btn-whatsapp" href="https://wa.me/?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">💬 WhatsApp</a>
        <button class="btn btn-secondaire" id="btn-copier-resultat" type="button">📋 Copier</button>
      </div>`);
    d.querySelector("#btn-copier-resultat").addEventListener("click", () => {
      const ok = () => { fermerModale(); toast("📋 Résultat copié, colle-le où tu veux"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(message).then(ok, () => toast("Sélectionne le texte pour le copier"));
      else toast("Sélectionne le texte pour le copier");
    });
  }
  /** Lien « #jour=moyen » reçu d'un ami : ouvre l'invitation au défi du jour. */
  function lireJourDansLien() {
    const m = location.hash.match(/^#jour=(\w+)$/);
    if (!m || !NIVEAUX[m[1]]) return false;
    try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { location.hash = ""; }
    if (profilActif().defis[cleDuJour() + m[1]] != null) { sauvegarde.niveau = m[1]; afficherAccueil(); return true; }
    detruireCarte();
    session = null;
    majScoreBarre(true);
    app.innerHTML = `
      <div class="carte fin">
        <div class="gros">📅</div>
        <h1>Le défi du jour t'attend</h1>
        <p class="sous-titre">${TAILLE_DEFI} événements · niveau ${NIVEAUX[m[1]].nom} · les mêmes pour tout le monde</p>
        <p>Pour chaque événement, retrouve <b>qui</b>, <b>où</b> et <b>quand</b>. Seul le premier essai compte !</p>
        <div class="actions">
          <button class="btn" id="btn-relever" type="button">▶ Relever le défi</button>
          <button class="btn btn-secondaire" id="btn-plus-tard" type="button">Plus tard</button>
        </div>
      </div>`;
    document.getElementById("btn-relever").addEventListener("click", () => {
      sauvegarde.niveau = m[1];
      enregistrer();
      demarrerSession(catalogue(), { mode: "jour" });
    });
    document.getElementById("btn-plus-tard").addEventListener("click", afficherAccueil);
    return true;
  }

  // =========================================================
  // SONS, VIBRATIONS ET CONFETTIS (aucun fichier : tout est fabriqué par le navigateur)
  // =========================================================
  let audio = null;
  const SONS = { // [fréquence en Hz, début en s, durée en s]
    clic:    [[520, 0, .05]],
    pose:    [[330, 0, .07], [440, .05, .08]],
    ok:      [[523, 0, .1], [659, .09, .16]],
    moyen:   [[440, 0, .1], [494, .1, .14]],
    rate:    [[262, 0, .14], [208, .12, .2]],
    parfait: [[523, 0, .1], [659, .09, .1], [784, .18, .1], [1047, .27, .28]],
    fin:     [[392, 0, .12], [523, .12, .12], [659, .24, .12], [784, .36, .35]]
  };
  function son(nom) {
    if (sauvegarde.reglages.sons === false) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      const t0 = audio.currentTime + .01;
      (SONS[nom] || []).forEach(([f, debut, duree]) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + debut);
        g.gain.linearRampToValueAtTime(nom === "clic" ? .05 : .12, t0 + debut + .012);
        g.gain.exponentialRampToValueAtTime(.0008, t0 + debut + duree + .08);
        o.connect(g).connect(audio.destination);
        o.start(t0 + debut); o.stop(t0 + debut + duree + .1);
      });
    } catch (e) { /* son indisponible : le jeu continue */ }
  }
  function vibrer(motif) {
    if (sauvegarde.reglages.sons === false || !navigator.vibrate) return;
    try { navigator.vibrate(motif); } catch (e) { /* ignoré */ }
  }
  const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function confettis(nb) {
    if (mouvementReduit()) return;
    document.querySelectorAll(".confettis").forEach((x) => x.remove());
    const d = document.createElement("div");
    d.className = "confettis";
    d.setAttribute("aria-hidden", "true");
    const couleurs = ["#58cc02", "#1cb0f6", "#ff9600", "#ce82ff", "#ff4b6e", "#f2cd3c"];
    d.innerHTML = Array.from({ length: nb || 60 }, (_, i) =>
      `<i style="left:${Math.random() * 100}%;background:${couleurs[i % couleurs.length]};animation-delay:${(Math.random() * .5).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--dx:${Math.round(Math.random() * 160 - 80)}px"></i>`).join("");
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3800);
  }
  /** Fait défiler un nombre de 0 à sa valeur. */
  function compterJusqua(el, valeur, avant, apres) {
    const ecrire = (v) => { el.textContent = avant + Math.round(v).toLocaleString("fr-FR") + apres; };
    if (!el || mouvementReduit()) { if (el) ecrire(valeur); return; }
    const debut = performance.now(), duree = 800;
    const pas = (t) => {
      const k = Math.min(1, (t - debut) / duree);
      ecrire(valeur * (1 - Math.pow(1 - k, 3)));
      if (k < 1 && el.isConnected) requestAnimationFrame(pas);
    };
    ecrire(0);
    requestAnimationFrame(pas);
    setTimeout(() => ecrire(valeur), duree + 100);
  }

  // =========================================================
  // NAVIGATION : le bouton « retour » du téléphone ramène à l'accueil au lieu de fermer le jeu
  // =========================================================
  const dansEcran = () => !!(history.state && history.state.ecran);
  function entrerEcran() {
    try { if (!dansEcran()) history.pushState({ ecran: true }, ""); } catch (e) { /* ignoré */ }
  }
  function quitterEcran() {
    if (!dansEcran()) return;
    try { history.replaceState(null, ""); } catch (e) { /* ignoré */ }
  }
  window.addEventListener("popstate", () => {
    if (location.hash) return;
    if (document.querySelector(".modale")) { fermerModale(); if (session) entrerEcran(); return; }
    if (session && document.body.classList.contains("mode-jeu")) { entrerEcran(); demanderQuitter(); return; }
    afficherAccueil();
  });
  /** Quitter en cours de partie : on demande confirmation dès qu'une manche a été jouée. */
  function demanderQuitter() {
    if (!session || (session.index === 0 && !(session.manche && session.manche.validee))) return afficherAccueil();
    const d = ouvrirModale(`
      <h2>Quitter la partie ?</h2>
      <p>Tes points et tes fiches sont déjà enregistrés. La partie en cours, elle, sera perdue.</p>
      <div class="actions-partage">
        <button class="btn" data-fermer type="button">Continuer à jouer</button>
        <button class="btn btn-secondaire" id="btn-confirmer-quitter" type="button">Quitter</button>
      </div>`);
    d.querySelector("#btn-confirmer-quitter").addEventListener("click", () => { fermerModale(); afficherAccueil(); });
  }

  // =========================================================
  // SESSION : mélange les événements des thèmes choisis
  // =========================================================
  function bornesFrise(evts) {
    const annees = evts.map((e) => Number(e.annee)).filter(Number.isFinite);
    const actuelle = new Date().getFullYear();
    if (!annees.length) return [1800, actuelle];
    const min = Math.floor((Math.min(...annees) - 40) / 50) * 50;
    const max = Math.min(actuelle, Math.ceil((Math.max(...annees) + 40) / 50) * 50);
    // Au moins un siècle de frise, sans jamais dépasser l'année en cours
    return max - min < 100 ? [max - 100, max] : [min, max];
  }

  /**
   * Lance une partie.
   * options.mode : "normal" | "revision" | "chrono" | "jour" | "liste"
   * options.ids  : Set de « idThème:idÉvénement » imposés (liste de l'enseignant)
   * options.nom  : nom de la liste (affiché)
   */
  function demarrerSession(packs, options) {
    options = options || {};
    const mode = options.mode || "normal";
    // Défi d'un ami : on joue au niveau de son défi
    const niveau = options.niveau && NIVEAUX[options.niveau] ? Object.assign({ cle: options.niveau }, NIVEAUX[options.niveau]) : niveauActuel();
    // Toute première partie : 5 événements seulement, pour comprendre vite
    const premierePartie = mode === "normal" && !statsJoueur().parties;
    let liste = [];
    const personnagesParPack = {};
    const imagesParPack = {};
    const evtsParPack = {};
    packs.forEach((pack) => {
      const reussies = new Set(progressionDe(pack).reussies);
      const rates = mode === "revision" ? evenementsRates(pack) : null;
      const personnages = new Map();
      const images = [];
      // Événements jouables : ceux du niveau choisi (et des niveaux plus faciles),
      // ou ceux imposés par une liste d'enseignant (quel que soit leur niveau).
      const tousEvts = evenementsDe(pack).map((e, i) => ({ e, id: idEvt(e, i) }));
      const auNiveau = evenementsAuNiveau(pack, niveau.cle);
      let dispo = options.ids ? tousEvts.filter((x) => options.ids.has(pack.id + ":" + x.id)) : auNiveau;
      if (rates) dispo = dispo.filter((x) => rates.has(x.id));
      evtsParPack[pack.id] = dispo.map((x) => x.e);
      dispo.forEach(({ e, id }) => liste.push({ e, id, pack, dejaReussi: reussies.has(id) }));
      // Fausses cartes : prises parmi les événements du niveau (en Facile, que des personnages connus)
      const perso = pack.id === "perso" || pack.id === "invite";
      const pourCartes = perso
        ? catalogue().flatMap((p) => evenementsAuNiveau(p, niveau.cle).map((x) => ({ e: x.e, id: p.id + "/" + x.id }))).concat(dispo)
        : options.ids ? auNiveau.concat(dispo) : auNiveau;
      const vus = new Set();
      pourCartes.forEach(({ e, id }) => {
        if (vus.has(id)) return;
        vus.add(id);
        // Cartes « Qui ? » : personnages (initiales)
        if (e.personnage && !personnages.has(e.personnage.nom)) {
          personnages.set(e.personnage.nom, { cle: "p:" + e.personnage.nom, nom: e.personnage.nom, role: e.personnage.role, annee: Number(e.annee) });
        }
        // Cartes « Quoi ? » : images d'œuvres, de monuments ou d'événements
        if (e.image) images.push({ cle: "i:" + id, nom: libelleImage(e), titreImage: e.image, annee: Number(e.annee) });
      });
      personnagesParPack[pack.id] = [...personnages.values()];
      imagesParPack[pack.id] = images;
    });
    if (!liste.length) {
      toast(mode === "revision" ? "🎉 Rien à réviser dans ces thèmes : aucune erreur en attente !" : "Aucun événement à jouer");
      return;
    }
    // Chaque thème a sa propre frise (ex. Monuments depuis l'Antiquité, Sport depuis 1850),
    // qui démarre sur l'année médiane de ses événements.
    const frisesParPack = {};
    packs.forEach((pack) => {
      const evts = evtsParPack[pack.id];
      if (!evts.length) return;
      const [bmin, bmax] = bornesFrise(evts);
      const annees = evts.map((e) => Number(e.annee)).filter(Number.isFinite).sort((a, b) => a - b);
      const mediane = annees.length ? annees[Math.floor(annees.length / 2)] : Math.round((bmin + bmax) / 2);
      frisesParPack[pack.id] = { min: bmin, max: bmax, depart: Math.round(mediane / 10) * 10 };
    });
    // Mélange, en proposant d'abord les événements pas encore réussis
    const prioriser = (l) => melanger(l).sort((a, b) => Number(a.dejaReussi) - Number(b.dejaReussi));
    // Point(s) de vue : environ 60 % d'événements des régions choisies, le reste du monde entier
    const regions = ["jour", "liste", "mois", "duel"].includes(mode) ? [] : regionsChoisies();
    // Défi du jour : tirage identique pour tous les joueurs d'un même niveau, le même jour
    // (Thème du mois : même tirage pour tout le monde pendant le mois, à niveau égal)
    const graine = mode === "jour" ? cleDuJour() + niveau.cle : mode === "mois" ? "mois" + cleMois() + niveau.cle : null;
    const alea = graine ? aleaGraine(graine) : Math.random;
    let file;
    if (mode === "jour") {
      file = melangerAvec(liste.slice().sort((a, b) => (a.pack.id + a.id).localeCompare(b.pack.id + b.id)), alea).slice(0, TAILLE_DEFI);
    } else if (mode === "mois") {
      file = melangerAvec(liste.slice().sort((a, b) => (a.pack.id + a.id).localeCompare(b.pack.id + b.id)), alea).slice(0, TAILLE_SESSION);
    } else if (mode === "duel") {
      // Mêmes événements, dans le même ordre et avec le même type de manche que l'ami
      file = options.ordre.map(([pid, id, quoi]) => {
        const x = liste.find((y) => y.pack.id === pid && y.id === id);
        if (x) x.modeImpose = quoi ? "quoi" : "qui";
        return x;
      }).filter(Boolean);
    } else if (mode === "liste") {
      file = melanger(liste);
    } else if (mode === "survie") {
      file = prioriser(liste);
    } else if (regions.length) {
      const estLocal = (x) => regionsEvt(x.e).some((r) => regions.includes(r));
      const locaux = prioriser(liste.filter(estLocal));
      const autres = prioriser(liste.filter((x) => !estLocal(x)));
      const nbLocaux = Math.min(locaux.length, Math.round(TAILLE_SESSION * PART_REGIONALE));
      file = locaux.slice(0, nbLocaux).concat(autres.slice(0, TAILLE_SESSION - nbLocaux));
      // Pas assez d'événements du reste du monde ? On complète avec ceux des régions choisies
      if (file.length < TAILLE_SESSION) file = file.concat(locaux.slice(nbLocaux, nbLocaux + TAILLE_SESSION - file.length));
      file = melanger(file);
    } else {
      file = prioriser(liste).slice(0, premierePartie ? TAILLE_DEFI : TAILLE_SESSION);
    }
    // Type de chaque manche : « Quoi ? » seulement si l'événement a une image, que son thème a assez
    // d'autres images pour fabriquer des intrus, et dans la limite de 25 % de la partie. Sinon « Qui ? ».
    const quoiPossible = (x) => x.e.image &&
      imagesParPack[x.pack.id].filter((c) => c.cle !== "i:" + x.id).length >= niveau.nbCartes - 1;
    const nbQuoiMax = Math.floor(file.length * PART_QUOI_MAX);
    const elusQuoi = new Set(melangerAvec(file.filter((x, i) => quoiPossible(x) && !(premierePartie && i === 0)), alea).slice(0, Math.max(nbQuoiMax, mode === "jour" ? 1 : 0)));
    file.forEach((x) => { x.mode = x.modeImpose || (elusQuoi.has(x) ? "quoi" : "qui"); });
    // Manches spéciales (« Remets dans l'ordre », « Vrai ou faux ? ») dans les modes Normal, Chrono et Survie
    if (["normal", "chrono", "survie"].includes(mode) && !premierePartie && liste.length >= 8) {
      if (mode === "survie") {
        const avec = [];
        file.forEach((x, i) => {
          avec.push(x);
          if (i % 4 === 3) { const sp = fabriquerSpeciale(avec.length % 10 < 5 ? "ordre" : "vraifaux", liste); if (sp) avec.push(sp); }
        });
        file = avec;
      } else {
        [[3, "ordre"], [7, "vraifaux"]].forEach(([pos, type]) => {
          const sp = file.length > pos ? fabriquerSpeciale(type, liste) : null;
          if (sp) file[pos] = sp;
        });
      }
    }
    const premiere = file.length ? frisesParPack[file[0].pack.id] : { min: 1800, max: new Date().getFullYear() };
    const min = premiere.min, max = premiere.max;

    session = {
      packs, options, mode, min, max, frisesParPack, niveau, regions,
      file, index: 0,
      scoreSession: 0, bonnes: 0, nouveauxBadges: [], resultats: [],
      vies: VIES_SURVIE, jokers: mode === "survie" ? 2 : 1,
      // Tutoriel à la première partie (pas en Chrono ni en Survie), niveau du joueur au départ, aides utilisées
      tuto: !profilActif().tutoFait && !["chrono", "survie"].includes(mode),
      niveauDepart: niveauJoueur().n, aideUtilisee: false,
      personnagesParPack, imagesParPack
    };

    detruireCarte();
    document.body.classList.add("mode-jeu");
    app.innerHTML = `
      <div class="jeu">
        <div class="bandeau" id="bandeau"></div>
        <div class="zone-carte"><div id="carte-monde"></div><div class="aide-carte" id="aide-carte" hidden></div><div class="tuto" id="tuto" hidden></div></div>
        <div class="bas">
          <div class="zone-cartes" id="zone-cartes"></div>
          ${htmlFrise(min, max)}
          <button class="btn btn-valider" id="btn-valider" type="button" disabled>Valider</button>
        </div>
      </div>`;
    // Un seul bouton : « Valider » pendant la manche, puis « Suivant » après
    document.getElementById("btn-valider").addEventListener("click", actionPrincipale);
    entrerEcran();
    creerCarte("carte-monde");
    suivreHauteursBandeaux();
    brancherFrise();
    afficherManche();
  }

  // ---------- Frise ----------
  // Sur une longue période (plus de 600 ans), la frise n'est pas linéaire : les époques anciennes
  // sont resserrées et les siècles récents élargis (racine carrée de l'ancienneté).
  // Position de 0 à 1000 sur la piste <-> année.
  function echelleFrise(min, max) {
    const etendue = max - min;
    const k = etendue > 600 ? 0.5 : 1;
    return {
      versPos: (a) => 1000 * (1 - Math.pow(Math.min(1, Math.max(0, (max - a) / etendue)), k)),
      versAnnee: (p) => max - Math.pow(Math.min(1, Math.max(0, 1 - p / 1000)), 1 / k) * etendue,
      lineaire: k === 1
    };
  }

  function htmlFrise(min, max) {
    const ech = echelleFrise(min, max);
    const pos = (a) => ech.versPos(a) / 10;
    const etendue = max - min;
    let annees = [];
    if (ech.lineaire) {
      // Environ 8 graduations au maximum
      const pasLabel = [10, 25, 50, 100, 250, 500, 1000, 2000].find((p) => etendue / p <= 8) || 5000;
      for (let a = Math.ceil(min / pasLabel) * pasLabel; a <= max; a += pasLabel) annees.push(a);
    } else {
      // Graduations « rondes », gardées seulement si elles ne se chevauchent pas (priorité aux récentes)
      const candidates = [-3000, -2000, -1000, -500, 0, 500, 1000, 1500, 1700, 1800, 1900, 1950, 2000]
        .filter((a) => a >= min && a <= max).reverse();
      let derniere = Infinity;
      candidates.forEach((a) => { if (derniere - pos(a) >= 8) { annees.push(a); derniere = pos(a); } });
    }
    const reperes = annees.map((a) => `<span class="repere" style="left:${pos(a)}%">${a < 0 ? "−" + -a : a}</span>`).join("");
    // Sur une très longue période (ex. monuments depuis l'Antiquité), « et » avancent de 100 ans au lieu de 10
    const longue = etendue > 600;
    const bouton = (pas, sym, label) => `<button class="btn-pas" data-pas="${pas}" type="button" aria-label="${label}">${sym}</button>`;
    return `
      <div class="frise" id="frise">
        <div class="frise-ligne">
          ${longue ? bouton(-100, "«", "Reculer de 100 ans") : bouton(-10, "«", "Reculer de 10 ans")}
          ${bouton(-1, "‹", "Reculer d'un an")}
          <input class="frise-annee" id="annee" type="number" inputmode="numeric" min="${min}" max="${max}" aria-label="Année (négative = avant J.-C.)">
          ${bouton(1, "›", "Avancer d'un an")}
          ${longue ? bouton(100, "»", "Avancer de 100 ans") : bouton(10, "»", "Avancer de 10 ans")}
        </div>
        <div class="frise-av-jc" id="frise-av-jc" hidden></div>
        <div class="frise-piste">
          <span class="frise-marque marque-joueur" id="marque-joueur" hidden></span>
          <span class="frise-marque marque-bonne" id="marque-bonne" hidden></span>
          <input class="curseur" id="curseur" type="range" min="0" max="1000" step="1" aria-label="Frise chronologique">
        </div>
        <div class="frise-reperes">${reperes}</div>
      </div>`;
  }

  function brancherFrise() {
    const champ = document.getElementById("annee");
    const curseur = document.getElementById("curseur");
    const ech = echelleFrise(session.min, session.max);
    session.echelle = ech;
    session.fixerAnnee = (v, immediat, depuisCurseur) => {
      v = Math.round(Number(v));
      if (!Number.isFinite(v)) v = Math.round((session.min + session.max) / 2);
      v = Math.max(session.min, Math.min(session.max, v));
      champ.value = v;
      if (!depuisCurseur) curseur.value = Math.round(ech.versPos(v));
      const avJC = document.getElementById("frise-av-jc");
      if (avJC) { avJC.hidden = v >= 0; avJC.textContent = v < 0 ? `soit ${-v} av. J.-C.` : ""; }
      if (session.manche) { session.manche.annee = v; session.manche.dateTouchee = true; majEtapes(); }
    };
    curseur.addEventListener("input", () => session.fixerAnnee(ech.versAnnee(Number(curseur.value)), false, true));
    champ.addEventListener("change", () => session.fixerAnnee(champ.value));
    document.querySelectorAll("[data-pas]").forEach((b) => {
      const avancer = () => session && session.fixerAnnee(Number(champ.value) + Number(b.dataset.pas));
      b.addEventListener("click", avancer);
      // Appui long : les années défilent
      let attente = null, repetition = null;
      const stop = () => { clearTimeout(attente); clearInterval(repetition); };
      b.addEventListener("pointerdown", () => {
        stop();
        attente = setTimeout(() => {
          repetition = setInterval(() => { if (!b.isConnected || b.disabled) return stop(); avancer(); }, 90);
        }, 400);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach((t) => b.addEventListener(t, stop));
      b.addEventListener("contextmenu", (ev) => ev.preventDefault());
    });
  }

  function verrouillerFrise(bloque) {
    document.getElementById("frise").classList.toggle("bloquee", bloque);
    document.querySelectorAll("#frise input, #frise button").forEach((el) => (el.disabled = bloque));
  }

  // ---------- Une manche ----------
  function afficherManche() {
    if (!session || session.index >= session.file.length) return afficherFinSession();
    document.querySelector(".jeu").classList.remove("manche-speciale");
    if (session.file[session.index].type) return afficherSpeciale(session.file[session.index]);
    const { e, pack } = session.file[session.index];
    calqueJeu.clearLayers();

    // Deux types de manche :
    //  « Qui ? »  : choisir le bon personnage (initiales) ;
    //  « Quoi ? » : choisir la bonne image (œuvre, monument, photo) — si l'événement a une image
    //               et que le thème en a assez pour fabriquer des intrus.
    // Moyen / Difficile : intrus de la même époque. Facile : intrus au hasard.
    const niv = session.niveau;
    const idEvenement = session.file[session.index].id;
    const imagesAutres = (session.imagesParPack[pack.id] || []).filter((c) => c.cle !== "i:" + idEvenement);
    const mode = session.file[session.index].mode === "quoi" && imagesAutres.length >= niv.nbCartes - 1 ? "quoi" : "qui";
    const bonne = mode === "quoi"
      ? { cle: "i:" + idEvenement, nom: libelleImage(e), titreImage: e.image, annee: Number(e.annee) }
      : { cle: "p:" + e.personnage.nom, nom: e.personnage.nom, role: e.personnage.role };
    const autres = mode === "quoi"
      ? imagesAutres
      : (session.personnagesParPack[pack.id] || []).filter((p) => p.cle !== bonne.cle);
    const candidats = niv.intrusMemeEpoque
      ? autres
        .map((p) => ({ p, ecart: Math.abs((p.annee || 0) - Number(e.annee)) + Math.random() * 8 }))
        .sort((a, b) => a.ecart - b.ecart)
        .slice(0, niv.nbCartes + 2)
        .map((x) => x.p)
      : autres;
    const intrus = melanger(candidats).slice(0, niv.nbCartes - 1);
    session.manche = {
      e, mode, bonne, cartes: melanger([bonne, ...intrus]),
      choix: null, position: null, marqueur: null,
      annee: null, dateTouchee: false, validee: false
    };
    // Indice du niveau Facile : le lieu (« Qui ? ») ou l'auteur / bâtisseur (« Quoi ? »)
    const indice = !niv.indiceLieu ? ""
      : mode === "quoi" ? `<p class="indice-lieu">💡 Indice : ${echapper(e.personnage.nom)}</p>`
      : `<p class="indice-lieu">📍 Indice : ${echapper(e.lieu.nom)}</p>`;

    document.getElementById("bandeau").innerHTML = `
      <div class="bandeau-grille">
        <div class="bandeau-texte">
          ${enteteManche()}
          ${session.mode === "chrono" ? `<div class="chrono" aria-hidden="true"><span id="chrono-barre"></span></div>` : ""}
          <div class="ligne-question">
            <p class="question">${session.mode === "chrono" ? `<span class="chrono-texte" id="chrono-texte"></span>` : ""}${echapper(titreEvt(e, niv))}</p>
            <button class="btn-aide" id="btn-aide" type="button" aria-label="Aide : joker et indices" aria-expanded="false" aria-controls="aides">💡</button>
          </div>
          ${indice}
          <div id="indice-joker"></div>
          <div class="aides" id="aides" hidden>
            ${htmlJokers()}
            ${htmlIndices()}
          </div>
        </div>
      </div>`;
    document.getElementById("btn-quitter").addEventListener("click", demanderQuitter);
    brancherJokers();
    brancherIndices();
    document.getElementById("btn-aide").addEventListener("click", () => basculerAides());

    rendreCartes();
    document.getElementById("marque-joueur").hidden = true;
    document.getElementById("marque-bonne").hidden = true;
    verrouillerFrise(false);
    // Frise du thème de cet événement (reconstruite si on change de thème)
    const frise = session.frisesParPack[pack.id];
    if (frise.min !== session.min || frise.max !== session.max) {
      session.min = frise.min;
      session.max = frise.max;
      document.getElementById("frise").outerHTML = htmlFrise(frise.min, frise.max);
      brancherFrise();
      verrouillerFrise(false);
    }
    session.fixerAnnee(frise.depart, true);
    session.manche.dateTouchee = false;

    mesurerBandeaux();
    vueMonde();
    gestionClic = placerPion;
    majEtapes();
    if (session.mode === "chrono") lancerChrono();
  }

  // ---------- Chronomètre (mode Chrono) ----------
  let minuterieChrono = null;
  function arreterChrono() {
    clearInterval(minuterieChrono);
    minuterieChrono = null;
  }
  function lancerChrono() {
    arreterChrono();
    const duree = TEMPS_CHRONO[session.niveau.cle] || 45;
    session.chrono = { duree, fin: Date.now() + duree * 1000 };
    const maj = () => {
      if (!session || !session.chrono) return arreterChrono();
      const reste = Math.max(0, (session.chrono.fin - Date.now()) / 1000);
      const barre = document.getElementById("chrono-barre");
      const texte = document.getElementById("chrono-texte");
      if (barre) {
        barre.style.width = (reste / duree * 100) + "%";
        barre.classList.toggle("urgent", reste <= 10);
      }
      if (texte) texte.textContent = `⏱️ ${Math.ceil(reste)} s · `;
      if (reste <= 0) {
        arreterChrono();
        // Temps écoulé : on valide avec ce que le joueur a déjà choisi
        if (session.manche && !session.manche.validee) { if (session.manche.special) validerSpeciale(true); else validerManche(true); }
      }
    };
    maj();
    minuterieChrono = setInterval(maj, 200);
  }

  function rendreCartes() {
    const m = session.manche;
    const zone = document.getElementById("zone-cartes");
    // En Difficile, le métier n'est pas affiché (il aide trop)
    const montrerRole = session.niveau.cle !== "difficile";
    const carteHtml = (p, i) => m.mode === "quoi"
      // « Quoi ? » : seulement l'image, sans son nom
      ? `<button class="carte-perso carte-image ${m.choix === p.cle ? "choisie" : ""}" data-carte="${i}" type="button" aria-pressed="${m.choix === p.cle}" aria-label="Image ${i + 1}">
           <span class="vignette vignette-image" data-titre="${echapper(p.titreImage)}" data-libelle="${echapper(p.nom)}">${cacheImages[p.titreImage]
             ? `<img src="${echapper(cacheImages[p.titreImage])}" alt="">` : `<span class="chargement-image">🖼️</span>`}</span>
         </button>`
      // « Qui ? » : initiales + nom (+ métier sauf en Difficile)
      : `<button class="carte-perso ${m.choix === p.cle ? "choisie" : ""}" data-carte="${i}" type="button" aria-pressed="${m.choix === p.cle}">
           ${avatar(p.nom)}
           <span class="perso-texte">
             <span class="perso-nom">${echapper(p.nom)}</span>
             ${montrerRole && p.role ? `<span class="perso-role">${echapper(p.role)}</span>` : ""}
           </span>
         </button>`;
    zone.innerHTML = `<div class="main main-${m.cartes.length} ${m.mode === "quoi" ? "main-images" : ""}">${m.cartes.map(carteHtml).join("")}</div>`;
    zone.querySelectorAll("[data-carte]").forEach((b) => b.addEventListener("click", () => {
      if (m.validee) return;
      m.choix = m.cartes[Number(b.dataset.carte)].cle;
      zone.querySelectorAll("[data-carte]").forEach((x) => {
        const choisie = x === b;
        x.classList.toggle("choisie", choisie);
        x.setAttribute("aria-pressed", choisie);
      });
      if (m.marqueur) m.marqueur.setIcon(iconePersonnage(m.choix));
      son("clic"); vibrer(8);
      majEtapes();
    }));
    remplirVignettes(zone);
  }

  let minuterieAide = null;
  /** Message court au-dessus des cartes, qui disparaît tout seul. */
  function montrerAide(texte) {
    const aide = document.getElementById("aide-carte");
    if (!aide) return;
    clearTimeout(minuterieAide);
    aide.textContent = texte;
    aide.hidden = false;
    aide.dataset.fixe = "1";
    minuterieAide = setTimeout(() => { delete aide.dataset.fixe; majEtapes(); }, 3200);
  }

  function placerPion(ev) {
    const m = session.manche;
    if (!m || m.validee) return;
    m.position = ev.latlng;
    if (m.marqueur) m.marqueur.setLatLng(m.position);
    else {
      m.marqueur = L.marker(m.position, { icon: iconePersonnage(m.choix), zIndexOffset: 1000, draggable: true, autoPan: true }).addTo(calqueJeu);
      m.marqueur.on("dragend", () => { if (!m.validee) m.position = m.marqueur.getLatLng(); });
      // Vue trop large pour viser juste : on se rapproche une fois, pour affiner
      if (carte.getZoom() < 2.5) {
        const zoom = carte.getSize().x < 720 ? 3 : 4, centre = carte.project(m.position, zoom).add([hauteurs.droite / 2, (hauteurs.bas - hauteurs.haut) / 2]);
        carte.flyTo(carte.unproject(centre, zoom), zoom, { duration: 0.6 });
        if (!session.tuto) montrerAide("🎯 Affine : touche plus précisément ou fais glisser le pion");
      }
    }
    son("pose"); vibrer(12);
    majEtapes();
  }

  function majEtapes() {
    const m = session && session.manche;
    if (!m || m.special) return;
    const quoi = m.mode === "quoi";

    const aide = document.getElementById("aide-carte");
    // Seuls les messages ponctuels (montrerAide) s'affichent sur la carte
    if (aide && (!aide.dataset.fixe || m.validee)) aide.hidden = true;

    const valider = document.getElementById("btn-valider");
    if (valider) {
      // Le bouton dit toujours quoi faire ensuite
      valider.disabled = !m.validee && (!m.choix || !m.position);
      valider.textContent = m.validee ? libelleSuivant()
        : !m.choix ? (quoi ? "Choisis une image" : "Choisis un personnage")
        : !m.position ? "Touche la carte" : "Valider";
      valider.classList.toggle("suivant", m.validee);
    }
    majTuto();
  }

  function libelleSuivant() {
    const fini = session.index + 1 >= session.file.length || (session.mode === "survie" && session.vies <= 0);
    return fini ? "Voir mon résultat ›" : "Suivant ›";
  }
  function actionPrincipale() {
    const m = session && session.manche;
    if (!m) return;
    if (m.validee) return mancheSuivante();
    if (m.special) return validerSpeciale(false);
    // Date jamais réglée : on le signale une fois, puis on laisse valider
    if (m.choix && m.position && !m.dateTouchee && !m.dateSignalee && session.mode !== "chrono") {
      m.dateSignalee = true;
      const frise = document.getElementById("frise");
      frise.classList.remove("rappel"); void frise.offsetWidth; frise.classList.add("rappel");
      setTimeout(() => frise.classList.remove("rappel"), 2500);
      montrerAide("📅 Règle aussi la date, ou valide encore pour la garder");
      vibrer(20);
      return;
    }
    validerManche();
  }
  // Clavier : 1 à 5 pour choisir une carte, Entrée pour valider
  document.addEventListener("keydown", (ev) => {
    if (!session || !session.manche || !document.body.classList.contains("mode-jeu") || document.querySelector(".modale")) return;
    const surBouton = ev.target.closest && ev.target.closest("button, input[type=number]");
    if (ev.key === "Enter" && !surBouton) {
      const v = document.getElementById("btn-valider");
      if (v && !v.disabled) { ev.preventDefault(); v.click(); }
    } else if (/^[1-5]$/.test(ev.key) && !(ev.target.matches && ev.target.matches("input[type=number]"))) {
      const c = document.querySelector(`[data-carte="${ev.key - 1}"]`);
      if (c && !c.disabled) c.click();
    }
  });

  /** Valide la manche. force = true : temps écoulé (mode Chrono), même sans choix ni position. */
  function validerManche(force) {
    const m = session.manche;
    if (!m || m.validee) return;
    if (!force && (!m.choix || !m.position)) return;
    // Temps restant (mode Chrono) mesuré avant d'arrêter le chronomètre
    const resteChrono = session.chrono ? Math.max(0, (session.chrono.fin - Date.now()) / 1000) : 0;
    arreterChrono();
    m.validee = true;
    document.getElementById("frise").classList.remove("rappel");
    gestionClic = null;
    const e = m.e;

    // 1. Personnage (« Qui ? ») ou image (« Quoi ? »)
    const persoOk = !!m.choix && m.choix === m.bonne.cle;
    const choisie = m.cartes.find((c) => c.cle === m.choix) || {};
    const ptsPerso = persoOk ? POINTS_PERSO : 0;

    // 2. Lieu (aucun point si le joueur n'a pas eu le temps de placer son pion)
    const vrai = L.latLng(Number(e.lieu.lat), Number(e.lieu.lng));
    const niv = session.niveau;
    const rayon = Math.round((Number(e.lieu.rayonKm) || 100) * niv.rayonX);
    let d = Infinity;
    if (m.position) { const c = m.position.wrap(); d = distanceKm(c.lat, c.lng, vrai.lat, vrai.lng); }
    const lieuOk = d <= rayon;
    const ptsLieu = m.position ? pointsAvecTolerance(POINTS_LIEU, d, rayon, rayon * (niv.lieuZeroX - 1)) : 0;

    // 3. Date
    const reponse = Number(m.annee);
    const exacte = Number(e.annee);
    const marge = niv.marge(Number(e.margeErreur) || 0);
    const ecart = Math.abs(reponse - exacte);
    const dateOk = ecart <= marge;
    const ptsDate = pointsAvecTolerance(POINTS_DATE, ecart, marge, niv.dateZeroAns);

    // --- Affichage sur la carte ---
    const vraiAffiche = m.position
      ? L.latLng(vrai.lat, vrai.lng + Math.round((m.position.lng - vrai.lng) / 360) * 360) : vrai;
    L.circle(vraiAffiche, { radius: rayon * niv.lieuZeroX * 1000, color: "#ff9600", weight: 1, dashArray: "4 6", fillOpacity: 0.05, interactive: false }).addTo(calqueJeu);
    L.circle(vraiAffiche, { radius: rayon * 1000, color: "#58cc02", weight: 1, fillOpacity: 0.15, interactive: false }).addTo(calqueJeu);
    if (m.position) L.polyline([m.position, vraiAffiche], { color: lieuOk ? "#46a302" : "#ff4b4b", weight: 3, dashArray: "8 6" }).addTo(calqueJeu);
    L.marker(vraiAffiche, { icon: iconePastille("#58cc02") })
      .bindTooltip(`${echapper(m.mode === "quoi" ? libelleImage(e) : e.personnage.nom)} · ${echapper(e.lieu.nom)}`, { permanent: true, direction: "top", offset: [0, -12] })
      .addTo(calqueJeu);

    // --- Frise : marques + bonne époque ---
    const pos = (a) => session.echelle.versPos(a) / 10;
    const mj = document.getElementById("marque-joueur"), mb = document.getElementById("marque-bonne");
    mj.style.left = pos(reponse) + "%"; mj.hidden = false;
    mb.style.left = pos(exacte) + "%"; mb.hidden = false;
    session.fixerAnnee(exacte, true);
    verrouillerFrise(true);

    // --- Cartes : bonne / mauvaise ---
    document.querySelectorAll("[data-carte]").forEach((b) => {
      const cle = m.cartes[Number(b.dataset.carte)].cle;
      b.disabled = true;
      if (cle === m.bonne.cle) b.classList.add("bonne");
      else if (cle === m.choix) b.classList.add("fausse");
    });

    // --- Score + sauvegarde ---
    const packEvt = session.file[session.index].pack;
    const p = progressionDe(packEvt);
    const id = session.file[session.index].id;
    const malusIndices = (m.indices || []).length * COUT_INDICE;
    const total = Math.max(0, ptsPerso + ptsLieu + ptsDate - malusIndices);
    const reussi = persoOk && lieuOk && dateOk;
    const dejaReussie = p.reussies.includes(id);
    // Bonus de vitesse en mode Chrono (seulement si la manche a rapporté des points)
    const bonusChrono = session.chrono && total > 0 ? Math.round(BONUS_CHRONO_MAX * resteChrono / session.chrono.duree) : 0;
    // Enchaînement : au moins 2 bonnes réponses sur 3, plusieurs manches de suite
    session.enchainement = [persoOk, lieuOk, dateOk].filter(Boolean).length >= 2 ? (session.enchainement || 0) + 1 : 0;
    session.meilleurEnchainement = Math.max(session.meilleurEnchainement || 0, session.enchainement);
    const bonusSerie = Math.min(BONUS_SERIE_MAX, Math.max(0, session.enchainement - 1) * BONUS_SERIE);
    const gain = (reussi && dejaReussie ? Math.round(total / 4) : total) + bonusChrono + bonusSerie;
    const nouvelleFiche = reussi && !dejaReussie;
    session.resultats.push({ e, pack: packEvt, id, nbOk: [persoOk, lieuOk, dateOk].filter(Boolean).length, reussi, gain, nouvelleFiche, brut: total, mode: m.mode,
      etats: [[persoOk, ptsPerso], [lieuOk, ptsLieu], [dateOk, ptsDate]].map(([ok, pts]) => ok ? 2 : pts > 0 ? 1 : 0) });
    noterMancheGlobale(e, packEvt, reussi, niv);
    if (nouvelleFiche) setTimeout(() => toast("🃏 Nouvelle fiche gagnée !"), 300);

    if (persoOk) p.compteurs.perso++;
    if (lieuOk) p.compteurs.lieu++;
    if (dateOk) p.compteurs.date++;
    if (lieuOk && d <= 10) p.tirParfait = true;
    if (total >= POINTS_PERSO + POINTS_LIEU + POINTS_DATE) p.mancheParfaite = true;
    if (reussi) {
      if (!dejaReussie) p.reussies.push(id);
      p.serie++;
      p.meilleureSerie = Math.max(p.meilleureSerie, p.serie);
      session.bonnes++;
    } else p.serie = 0;
    p.points += gain;
    session.scoreSession += gain;
    p.historique.push({ id, persoOk, lieuOk, dateOk, points: gain, date: new Date().toISOString() });
    if (p.historique.length > 300) p.historique = p.historique.slice(-300);

    const nouveaux = verifierBadges(packEvt);
    session.nouveauxBadges.push(...nouveaux);
    enregistrer();
    majScoreBarre(false);
    nouveaux.forEach((b, i) => setTimeout(() => toast(`${b.emoji} Badge débloqué : ${b.nom}`), 600 + i * 2700));
    majEtapes();

    // --- Bilan ---
    const km = !Number.isFinite(d) ? "?" : d < 10 ? d.toFixed(1) : Math.round(d).toLocaleString("fr-FR");
    // ok = dans la tolérance, proche = quelques points, ko = 0 point
    const ligne = (ok, pts, icone, texte) => {
      const etat = ok ? "ok" : pts > 0 ? "proche" : "ko";
      const symbole = { ok: "✅", proche: "🟡", ko: "❌" }[etat];
      return `<li class="${etat}"><span>${symbole} ${icone} ${texte}</span><b>+${pts}</b></li>`;
    };
    const nbOk = [persoOk, lieuOk, dateOk].filter(Boolean).length;
    let viePerdue = false;
    if (session.mode === "survie" && nbOk < 2) { session.vies--; viePerdue = true; }
    const zoneJokers = document.getElementById("jokers");
    if (zoneJokers) zoneJokers.remove();
    ["indices", "aides", "btn-aide"].forEach((x) => { const el = document.getElementById(x); if (el) el.remove(); });
    const ecartTxt = `${ecart} an${ecart > 1 ? "s" : ""}`;
    // Réaction du jeu : son, vibration, flamme et confettis
    son(nbOk === 3 ? "parfait" : nbOk === 2 ? "ok" : nbOk === 1 ? "moyen" : "rate");
    vibrer(nbOk === 3 ? [25, 40, 60] : nbOk ? 25 : [30, 50, 30]);
    if (nbOk === 3) confettis(45);
    const flamme = document.getElementById("enchainement");
    if (flamme) { flamme.hidden = session.enchainement < 2; flamme.textContent = "🔥 " + session.enchainement; }
    const titre = nbOk === 3 ? "🎉 Parfait !" : nbOk === 2 ? "👍 Presque !" : nbOk === 1 ? "💪 Continue !" : "📖 À revoir";

    document.getElementById("zone-cartes").innerHTML = `
      <div class="bilan ${reussi ? "bon" : "mauvais"}">
        <h3>${titre} <span class="gain">+${gain} pts${reussi && dejaReussie ? " (révision)" : ""}</span></h3>
        <ul class="bilan-lignes">
          ${m.mode === "quoi"
            ? ligne(persoOk, ptsPerso, "🖼️", (persoOk
                ? `<b>${echapper(libelleImage(e))}</b>`
                : `${echapper(choisie.nom || "?")} → c'était <b>${echapper(libelleImage(e))}</b>`) + ` · ${echapper(e.personnage.nom)}`)
            : ligne(persoOk, ptsPerso, "👤", persoOk ? echapper(e.personnage.nom) : `${echapper(choisie.nom || "?")} → c'était <b>${echapper(e.personnage.nom)}</b>`)}
          ${ligne(lieuOk, ptsLieu, "📍", !m.position
            ? `pas placé → c'était <b>${echapper(e.lieu.nom)}</b>`
            : lieuOk
              ? `${echapper(e.lieu.nom)} (à ${km} km)`
              : `à ${km} km de <b>${echapper(e.lieu.nom)}</b> (zone : ${rayon} km)`)}
          ${ligne(dateOk, ptsDate, "📅", ecart === 0
            ? formatAnnee(exacte)
            : dateOk
              ? `${formatAnnee(reponse)} (c'était ${formatAnnee(exacte)}, dans la marge)`
              : `${formatAnnee(reponse)} → c'était <b>${formatAnnee(exacte)}</b> (écart : ${ecartTxt})`)}
          ${session.chrono ? `<li class="${bonusChrono ? "ok" : "ko"}"><span>⏱️ Bonus de vitesse${force ? " (temps écoulé)" : ""}</span><b>+${bonusChrono}</b></li>` : ""}
          ${bonusSerie ? `<li class="ok"><span>🔥 ${session.enchainement} manches d'affilée</span><b>+${bonusSerie}</b></li>` : ""}
          ${malusIndices ? `<li class="proche"><span>💡 Indice${malusIndices > COUT_INDICE ? "s" : ""} utilisé${malusIndices > COUT_INDICE ? "s" : ""}</span><b>−${malusIndices}</b></li>` : ""}
          ${viePerdue ? `<li class="ko"><span>💔 Moins de 2 bonnes réponses : tu perds une vie (${session.vies} restante${session.vies > 1 ? "s" : ""})</span><b></b></li>` : ""}
        </ul>
        <div class="bilan-corps">
          ${titreImage(e) ? `<a class="bilan-image" href="${echapper(lienWikipedia(titreImage(e)))}" target="_blank" rel="noopener" title="Voir sur Wikipédia">
            ${vignette(libelleImage(e), titreImage(e), true)}<span class="credit">📷 Wikipédia</span></a>` : ""}
          <div>
            ${e.explication ? `<p class="explication">📚 ${echapper(e.explication)}</p>` : ""}
            ${e.vuDailleurs ? `<p class="vu-dailleurs"><b>🌍 Vu d'ailleurs</b> ${echapper(e.vuDailleurs)}</p>` : ""}
          </div>
        </div>
      </div>`;
    remplirVignettes(document.getElementById("zone-cartes"));
    // Une fois la correction affichée, on cadre la carte dans l'espace qui reste visible
    requestAnimationFrame(() => {
      if (!carte || !session || session.manche !== m) return;
      mesurerBandeaux();
      cadrer(m.position ? [m.position, vraiAffiche] : [vraiAffiche], 6);
    });
  }

  // =========================================================
  // EN-TÊTE COMMUN DES MANCHES (progression ou vies du mode Survie)
  // =========================================================
  function enteteManche() {
    const survie = session.mode === "survie";
    const pct = survie ? 0 : Math.round((session.index / session.file.length) * 100);
    const coeurs = survie ? `<span class="vies" aria-label="${session.vies} vies">${"❤️".repeat(Math.max(0, session.vies))}${"🤍".repeat(Math.max(0, VIES_SURVIE - session.vies))}</span>` : "";
    return `
      <div class="entete-question">
        <button class="btn-quitter" id="btn-quitter" type="button" aria-label="Quitter">✕</button>
        ${survie ? coeurs : `<div class="progression"><div style="width:${pct}%"></div></div>`}
        <span class="compteur">${survie ? `Manche ${session.index + 1}` : `${session.index + 1}/${session.file.length}`}</span>
        <span class="enchainement" id="enchainement" ${(session.enchainement || 0) >= 2 ? "" : "hidden"}>🔥 ${session.enchainement || 0}</span>
        <span class="score-jeu" id="score-jeu">⚡ ${session.scoreSession}</span>
      </div>`;
  }
  /** Passe à la manche suivante (ou termine la partie : fin de la liste, ou plus de vies en Survie). */
  function mancheSuivante() {
    if (session.tuto) finirTuto();
    if (session.mode === "survie" && session.vies <= 0) return afficherFinSession();
    session.index++;
    afficherManche();
  }

  // =========================================================
  // JOKERS (1 par partie, 2 en Survie) : retirer des cartes, zone du lieu, période de la date
  // =========================================================
  function basculerAides(ouvrir) {
    const aides = document.getElementById("aides"), b = document.getElementById("btn-aide");
    if (!aides || !b) return;
    aides.hidden = ouvrir == null ? !aides.hidden : !ouvrir;
    b.setAttribute("aria-expanded", String(!aides.hidden));
  }
  function htmlJokers() {
    if (!session.jokers || session.manche.validee) return "";
    return `<div class="jokers" id="jokers">
      <span class="jokers-titre">🃏 ${session.jokers > 1 ? `${session.jokers} jokers gratuits` : "1 joker gratuit"} pour la partie</span>
      <button class="btn-joker" data-joker="cartes" type="button" title="Retirer des fausses cartes">✂️ Cartes</button>
      <button class="btn-joker" data-joker="zone" type="button" title="Afficher une zone autour du bon lieu">🗺️ Zone</button>
      <button class="btn-joker" data-joker="periode" type="button" title="Indiquer une période autour de la bonne date">📅 Période</button>
    </div>`;
  }
  function brancherJokers() {
    document.querySelectorAll("[data-joker]").forEach((b) => b.addEventListener("click", () => utiliserJoker(b.dataset.joker)));
  }
  function utiliserJoker(type) {
    const m = session.manche;
    if (!session.jokers || !m || m.validee) return;
    const e = m.e;
    if (type === "cartes") {
      // On retire toutes les fausses cartes sauf une
      const fausses = m.cartes.filter((c) => c.cle !== m.bonne.cle);
      const aRetirer = new Set(melanger(fausses).slice(0, Math.max(1, fausses.length - 1)).map((c) => c.cle));
      document.querySelectorAll("[data-carte]").forEach((b) => {
        const c = m.cartes[Number(b.dataset.carte)];
        if (aRetirer.has(c.cle)) { b.disabled = true; b.classList.add("retiree"); }
      });
      if (aRetirer.has(m.choix)) { m.choix = null; document.querySelectorAll(".carte-perso.choisie").forEach((x) => x.classList.remove("choisie")); }
    } else if (type === "zone") {
      // Un cercle qui contient le bon lieu, sans être centré dessus
      const rayon = Math.max(500, (Number(e.lieu.rayonKm) || 100) * session.niveau.rayonX * 4);
      const angle = Math.random() * 2 * Math.PI, decalage = Math.random() * rayon * 0.55;
      const lat = Number(e.lieu.lat) + (decalage * Math.sin(angle)) / 111;
      const lng = Number(e.lieu.lng) + (decalage * Math.cos(angle)) / (111 * Math.max(0.2, Math.cos(Number(e.lieu.lat) * Math.PI / 180)));
      L.circle([lat, lng], { radius: rayon * 1000, color: "#a568cc", weight: 2, dashArray: "6 6", fillColor: "#ce82ff", fillOpacity: 0.12, interactive: false }).addTo(calqueJeu);
      cadrer([[lat, lng]], 5);
    } else if (type === "periode") {
      // Une fenêtre de 40 ans (60 en Facile) qui contient la bonne année
      const largeur = session.niveau.cle === "facile" ? 60 : 40;
      const debut = Math.round((Number(e.annee) - Math.random() * largeur) / 5) * 5;
      const zone = document.getElementById("indice-joker");
      if (zone) zone.innerHTML = `<p class="indice-lieu">📅 Joker : entre ${formatAnnee(debut)} et ${formatAnnee(debut + largeur)}</p>`;
    }
    session.jokers--;
    session.aideUtilisee = true;
    const z = document.getElementById("jokers");
    if (z) z.outerHTML = htmlJokers() || "";
    brancherJokers();
    basculerAides(false);
    son("pose");
    majEtapes();
  }

  // =========================================================
  // MANCHES SPÉCIALES : « Remets dans l'ordre » et « Vrai ou faux ? »
  // =========================================================
  /** Fabrique une manche spéciale à partir d'événements de la partie. */
  function fabriquerSpeciale(type, liste) {
    if (type === "ordre") {
      // 4 événements d'années bien distinctes (au moins 5 ans d'écart)
      const choisis = [];
      for (const x of melanger(liste)) {
        if (choisis.every((y) => Math.abs(y.e.annee - x.e.annee) >= 5)) choisis.push(x);
        if (choisis.length === 4) break;
      }
      return choisis.length === 4 ? { type: "ordre", items: choisis, pack: choisis[0].pack } : null;
    }
    // Vrai ou faux : une fois sur deux, un élément est faux (personnage, lieu ou année)
    const x = melanger(liste)[0];
    if (!x) return null;
    let faux = null;
    if (Math.random() < 0.5) {
      const champ = ["personnage", "lieu", "annee"][Math.floor(Math.random() * 3)];
      if (champ === "annee") {
        const ecart = (15 + Math.floor(Math.random() * 45)) * (Math.random() < 0.5 ? -1 : 1);
        faux = { champ, valeur: x.e.annee + ecart };
      } else {
        const autre = melanger(liste).find((y) => champ === "personnage"
          ? y.e.personnage.nom !== x.e.personnage.nom
          : y.e.lieu.nom !== x.e.lieu.nom && distanceKm(y.e.lieu.lat, y.e.lieu.lng, x.e.lieu.lat, x.e.lieu.lng) > 800);
        if (autre) faux = { champ, valeur: champ === "personnage" ? autre.e.personnage.nom : autre.e.lieu.nom };
      }
    }
    return { type: "vraifaux", x, faux, pack: x.pack };
  }

  function afficherSpeciale(item) {
    calqueJeu.clearLayers();
    gestionClic = null;
    session.manche = { special: item.type, item, validee: false, ordre: [], reponse: null };
    document.querySelector(".jeu").classList.add("manche-speciale");
    document.getElementById("aide-carte").hidden = true;
    const titre = item.type === "ordre"
      ? "🧩 Remets ces événements dans l'ordre, du plus ancien au plus récent"
      : "❓ Vrai ou faux ?";
    document.getElementById("bandeau").innerHTML = `
      <div class="bandeau-grille">
        <div class="bandeau-texte">
          ${enteteManche()}
          ${session.mode === "chrono" ? `<div class="chrono" aria-hidden="true"><span id="chrono-barre"></span></div>` : ""}
          <p class="question">${session.mode === "chrono" ? `<span class="chrono-texte" id="chrono-texte"></span>` : ""}${titre}</p>
        </div>
      </div>`;
    document.getElementById("btn-quitter").addEventListener("click", demanderQuitter);
    const valider = document.getElementById("btn-valider");
    valider.disabled = true;
    valider.textContent = item.type === "ordre" ? "Touche les 4 événements" : "Vrai ou faux ?";
    valider.classList.remove("suivant");
    const zone = document.getElementById("zone-cartes");
    if (item.type === "ordre") {
      zone.innerHTML = `<div class="ordre-liste">${item.items.map((x, i) => `
        <button class="carte-ordre" data-ordre="${i}" type="button">
          <span class="ordre-num" id="ordre-num-${i}"></span>
          <span class="ordre-texte"><b>${echapper(titreEvt(x.e, session.niveau))}</b><small>${echapper(x.e.personnage.nom)} · ${echapper(x.e.lieu.nom)}</small></span>
          <span class="ordre-annee" id="ordre-annee-${i}"></span>
        </button>`).join("")}</div>
        <p class="consigne-speciale">Touche les événements dans l'ordre chronologique (touche à nouveau pour annuler).</p>`;
      zone.querySelectorAll("[data-ordre]").forEach((b) => b.addEventListener("click", () => {
        const m = session.manche;
        if (m.validee) return;
        const i = Number(b.dataset.ordre);
        const pos = m.ordre.indexOf(i);
        if (pos >= 0) m.ordre.splice(pos, 1); else m.ordre.push(i);
        item.items.forEach((_, k) => {
          const n = m.ordre.indexOf(k);
          document.getElementById("ordre-num-" + k).textContent = n >= 0 ? n + 1 : "";
          zone.querySelector(`[data-ordre="${k}"]`).classList.toggle("choisie", n >= 0);
        });
        son("clic");
        const v = document.getElementById("btn-valider");
        v.disabled = m.ordre.length !== 4;
        v.textContent = v.disabled ? `Encore ${4 - m.ordre.length} à toucher` : "Valider";
      }));
    } else {
      const e = item.x.e, f = item.faux || {};
      const aff = (champ, vrai) => (f.champ === champ ? f.valeur : vrai);
      zone.innerHTML = `
        <div class="vf-carte">
          <p class="vf-titre">${echapper(titreEvt(e, session.niveau))}</p>
          <ul class="vf-infos">
            <li>👤 ${echapper(aff("personnage", e.personnage.nom))}</li>
            <li>📍 ${echapper(aff("lieu", e.lieu.nom))}</li>
            <li>📅 ${formatAnnee(aff("annee", e.annee))}</li>
          </ul>
        </div>
        <div class="vf-boutons">
          <button class="btn vf-vrai" data-vf="vrai" type="button">👍 Vrai</button>
          <button class="btn vf-faux" data-vf="faux" type="button">👎 Faux</button>
        </div>`;
      zone.querySelectorAll("[data-vf]").forEach((b) => b.addEventListener("click", () => {
        const m = session.manche;
        if (m.validee) return;
        m.reponse = b.dataset.vf;
        zone.querySelectorAll("[data-vf]").forEach((x) => x.classList.toggle("choisi", x === b));
        validerSpeciale(false);
      }));
    }
    vueMonde();
    if (session.mode === "chrono") lancerChrono();
  }

  function validerSpeciale(force) {
    const m = session.manche;
    if (!m || m.validee) return;
    if (!force && (m.special === "ordre" ? m.ordre.length !== 4 : !m.reponse)) return;
    const resteChrono = session.chrono ? Math.max(0, (session.chrono.fin - Date.now()) / 1000) : 0;
    arreterChrono();
    m.validee = true;
    const item = m.item;
    let points = 0, reussi = false, detail = "";
    if (m.special === "ordre") {
      const bonOrdre = item.items.map((x, i) => i).sort((a, b) => item.items[a].e.annee - item.items[b].e.annee);
      let justes = 0;
      item.items.forEach((x, i) => {
        const ok = m.ordre.indexOf(i) === bonOrdre.indexOf(i);
        if (ok) justes++;
        document.getElementById("ordre-annee-" + i).textContent = formatAnnee(x.e.annee);
        const b = document.querySelector(`[data-ordre="${i}"]`);
        b.classList.add(ok ? "bonne" : "fausse"); b.disabled = true;
        document.getElementById("ordre-num-" + i).textContent = bonOrdre.indexOf(i) + 1;
      });
      points = justes * 75;
      reussi = justes === 4;
      detail = `${justes} / 4 événements à la bonne place (les numéros montrent le bon ordre)`;
    } else {
      const bonne = item.faux ? "faux" : "vrai";
      reussi = m.reponse === bonne;
      points = reussi ? 150 : 0;
      const e = item.x.e;
      const correction = !item.faux ? "Tout était exact."
        : item.faux.champ === "personnage" ? `Le bon personnage était ${e.personnage.nom}.`
        : item.faux.champ === "lieu" ? `Le bon lieu était ${e.lieu.nom}.`
        : `La bonne année était ${formatAnnee(e.annee)}.`;
      detail = `C'était ${bonne.toUpperCase()}. ${correction}`;
      document.querySelectorAll("[data-vf]").forEach((b) => {
        b.disabled = true;
        if (b.dataset.vf === bonne) b.classList.add("bonne"); else if (b.dataset.vf === m.reponse) b.classList.add("fausse");
      });
    }
    const bonus = session.chrono && points > 0 ? Math.round(BONUS_CHRONO_MAX * resteChrono / session.chrono.duree) : 0;
    const gain = points + bonus;
    progressionDe(item.pack).points += gain;
    session.scoreSession += gain;
    let viePerdue = false;
    if (session.mode === "survie" && !reussi && (m.special === "vraifaux" || points < 225)) { session.vies--; viePerdue = true; }
    enregistrer();
    majScoreBarre(false);
    const zone = document.getElementById("zone-cartes");
    zone.insertAdjacentHTML("beforeend", `
      <div class="bilan ${reussi ? "bon" : "mauvais"} bilan-special">
        <h3>${reussi ? "🎉 Bravo !" : "📖 Presque…"} <span class="gain">+${gain} pts</span></h3>
        <p class="explication">${echapper(detail)}${bonus ? ` ⏱️ Bonus de vitesse : +${bonus}.` : ""}${viePerdue ? " 💔 Tu perds une vie." : ""}</p>
        ${m.special === "vraifaux" && item.x.e.explication ? `<p class="explication">📚 ${echapper(item.x.e.explication)}</p>` : ""}
      </div>`);
    const v = document.getElementById("btn-valider");
    v.disabled = false; v.textContent = libelleSuivant(); v.classList.add("suivant");
    son(reussi ? "ok" : "rate"); vibrer(reussi ? 25 : [30, 50, 30]);
  }

  // =========================================================
  // SÉRIE DE JOURS (défi du jour) et STATISTIQUES
  // =========================================================
  function cleJour(decalage) {
    const d = new Date(); d.setDate(d.getDate() + (decalage || 0));
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  /** Série en cours : nombre de jours consécutifs avec un défi du jour (0 si interrompue). */
  function serieJours() {
    const s = profilActif().serieJours;
    if (!s) return 0;
    return s.derniere === cleJour(0) || s.derniere === cleJour(-1) ? s.nb : 0;
  }
  function noterDefiDuJour() {
    const pr = profilActif();
    const s = pr.serieJours || { derniere: null, nb: 0 };
    if (s.derniere === cleJour(0)) return s.nb;
    s.nb = s.derniere === cleJour(-1) ? s.nb + 1 : 1;
    s.derniere = cleJour(0);
    s.record = Math.max(s.record || 0, s.nb);
    pr.serieJours = s;
    return s.nb;
  }

  function htmlSuccesStats() {
    const obtenus = profilActif().succes || [];
    const nj = niveauJoueur();
    const mois = Object.entries(statsJoueur().mois).sort((a, b) => a[0].localeCompare(b[0]));
    const nomMois = (cle) => { const [a, m] = cle.split("-").map(Number); return new Date(a, m - 1, 1).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }); };
    return `
      <h2>${nj.emoji} Niveau ${nj.n} · ${nj.titre}</h2>
      <div class="nj-barre nj-grande"><span style="width:${nj.pct}%"></span></div>
      <p class="aide-champ">${(nj.etape - nj.depuis).toLocaleString("fr-FR")} points avant le niveau ${nj.n + 1}. Titres : ${TITRES_JOUEUR.map((t) => `${t[2]} ${t[1]} (niv. ${t[0]})`).join(" · ")}</p>
      <h2>🏅 Succès <span class="aide-section">${obtenus.length} / ${SUCCES.length}</span></h2>
      <div class="grille-succes">${SUCCES.map((x) => {
        const ok = obtenus.includes(x.id);
        return `<div class="succes ${ok ? "obtenu" : ""}"><span class="emoji">${ok ? x.emoji : "🔒"}</span><b>${echapper(x.nom)}</b><small>${echapper(x.desc)}</small></div>`;
      }).join("")}</div>
      ${mois.length ? `<h2>🌟 Badges des thèmes du mois</h2>
        <div class="nouveaux-badges">${mois.map(([cle, b]) => `<div class="badge"><span class="emoji">${b.emoji}</span><span class="nom">${echapper(b.titre)}<br><small>${nomMois(cle)}</small></span></div>`).join("")}</div>` : ""}`;
  }

  function afficherStatistiques() {
    const pr = profilActif();
    const packs = catalogue();
    // Toutes les manches jouées, avec leur thème et l'événement correspondant
    const manches = [];
    packs.forEach((pack) => {
      const index = new Map(evenementsDe(pack).map((e, i) => [idEvt(e, i), e]));
      (progressionDe(pack).historique || []).forEach((h) => {
        const e = index.get(h.id);
        if (e) manches.push({ h, e, pack });
      });
    });
    const n = manches.length;
    const pctDe = (f) => (n ? Math.round(manches.filter(f).length / n * 100) : 0);
    const barres = (lignes) => lignes.length ? `<ul class="stat-barres">${lignes.map((l) => `
      <li title="${echapper(`${l.nom} : ${l.pct} % de manches réussies en entier (${l.nb} jouée${l.nb > 1 ? "s" : ""})`)}">
        <span class="stat-nom">${l.nom}</span>
        <span class="stat-piste"><span class="stat-barre" style="width:${Math.max(2, l.pct)}%"></span></span>
        <span class="stat-valeur">${l.pct} %<small> · ${l.nb}</small></span>
      </li>`).join("")}</ul>` : `<p class="vide">Pas encore assez de parties.</p>`;
    const grouper = (cle, nom) => {
      const g = new Map();
      manches.forEach((m) => {
        const k = cle(m);
        if (!g.has(k)) g.set(k, { nom: nom(m, k), nb: 0, ok: 0 });
        const x = g.get(k); x.nb++; if (m.h.persoOk && m.h.lieuOk && m.h.dateOk) x.ok++;
      });
      return [...g.values()].map((x) => ({ nom: x.nom, nb: x.nb, pct: Math.round(x.ok / x.nb * 100) })).sort((a, b) => b.nb - a.nb);
    };
    const parTheme = grouper((m) => m.pack.id, (m) => `${m.pack.icone} ${echapper(m.pack.titre)}`);
    const parRegion = grouper((m) => regionsEvt(m.e)[0], (m, k) => `${REGIONS[k].emoji} ${REGIONS[k].nom}`);
    // Points faibles : événements les plus souvent ratés
    const rates = new Map();
    manches.filter((m) => !(m.h.persoOk && m.h.lieuOk && m.h.dateOk)).forEach((m) => {
      const k = m.pack.id + ":" + m.h.id;
      rates.set(k, { m, nb: ((rates.get(k) || {}).nb || 0) + 1 });
    });
    const faibles = [...rates.values()].sort((a, b) => b.nb - a.nb).slice(0, 5);
    const sj = pr.serieJours || {};
    const st = pr.stats || {};
    const tuile = (valeur, label) => `<div class="carte stat"><div class="valeur">${valeur}</div><div class="label">${label}</div></div>`;
    app.innerHTML = `
      ${enteteePage("📊 Statistiques", n ? `${n} manche${n > 1 ? "s" : ""} analysée${n > 1 ? "s" : ""} (les 300 dernières de chaque thème).` : "Joue quelques parties pour voir tes statistiques.")}
      <div class="stats">
        ${tuile(pointsTotaux(), "Points")}
        ${tuile(nbFiches(), "Fiches")}
        ${tuile(`🔥 ${serieJours()}`, `Série de jours (record ${sj.record || 0})`)}
        ${tuile(st.survie || 0, "Record en Survie")}
      </div>
      ${htmlSuccesStats()}
      <h2>Qui ? Où ? Quand ?</h2>
      <div class="stats stats-3">
        ${tuile(pctDe((m) => m.h.persoOk) + " %", "👤 / 🖼️ bonne réponse")}
        ${tuile(pctDe((m) => m.h.lieuOk) + " %", "📍 lieu dans la zone")}
        ${tuile(pctDe((m) => m.h.dateOk) + " %", "📅 date dans la marge")}
      </div>
      <h2>Réussite par thème</h2>
      ${barres(parTheme)}
      <h2>Réussite par région du monde</h2>
      ${barres(parRegion)}
      <h2>À retravailler</h2>
      ${faibles.length ? `<ul class="listes-enregistrees">${faibles.map(({ m, nb }) => `
        <li class="carte liste-enregistree"><span><b>${formatAnnee(m.e.annee)}</b> ${echapper(m.e.titre)}<br>
          <small>${echapper(m.e.personnage.nom)} · ${echapper(m.e.lieu.nom)} · raté ${nb} fois</small></span></li>`).join("")}</ul>
        <p class="aide-champ">💡 Le mode 🔁 Révision te repropose ces événements.</p>` : `<p class="vide">Aucune erreur enregistrée, bravo !</p>`}`;
    brancherRetour();
  }

  // =========================================================
  // CLASSEMENT EN LIGNE (Supabase) : top 10 + ta place
  // =========================================================
  const CONFIG_LIGNE = typeof CONFIG_EN_LIGNE !== "undefined" ? CONFIG_EN_LIGNE : {};
  function enLigneActif() {
    return !!(CONFIG_LIGNE.supabaseUrl && CONFIG_LIGNE.supabaseCle);
  }
  function aleatoireHex(octets) {
    const t = new Uint8Array(octets);
    crypto.getRandomValues(t);
    return [...t].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function nouvelUuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const h = aleatoireHex(16);
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
  }
  /** Identité en ligne du joueur : un identifiant, un code secret (jamais affiché) et un pseudo. */
  function identiteEnLigne() {
    const pr = profilActif();
    if (!pr.enLigne) { pr.enLigne = { id: nouvelUuid(), secret: aleatoireHex(24), pseudo: "" }; enregistrer(); }
    return pr.enLigne;
  }
  async function appelSupabase(chemin, corps) {
    const r = await fetch(CONFIG_LIGNE.supabaseUrl.replace(/\/+$/, "") + chemin, {
      method: corps ? "POST" : "GET",
      headers: { apikey: CONFIG_LIGNE.supabaseCle, Authorization: "Bearer " + CONFIG_LIGNE.supabaseCle, "Content-Type": "application/json" },
      body: corps ? JSON.stringify(corps) : undefined
    });
    const texte = await r.text();
    if (!r.ok) {
      let message = texte;
      try { message = JSON.parse(texte).message || texte; } catch (e) { /* texte brut */ }
      throw new Error(message || "Erreur " + r.status);
    }
    return texte ? JSON.parse(texte) : null;
  }
  /** Envoie le total de points (après chaque partie, et à l'ouverture du classement). */
  async function envoyerScore() {
    if (!enLigneActif()) return;
    const id = identiteEnLigne();
    if (!id.pseudo) return;
    await appelSupabase("/rest/v1/rpc/enregistrer_score", {
      p_id: id.id, p_secret: id.secret, p_pseudo: id.pseudo, p_points: pointsTotaux(), p_fiches: nbFiches()
    });
  }
  async function envoyerDefi(niveauCle, score) {
    if (!enLigneActif()) return;
    const id = identiteEnLigne();
    if (!id.pseudo) return;
    await appelSupabase("/rest/v1/rpc/enregistrer_defi", { p_id: id.id, p_secret: id.secret, p_jour: cleDuJour(), p_niveau: niveauCle, p_score: score });
  }
  /** Envoi silencieux en fin de partie : une erreur réseau ne doit jamais gêner le jeu. */
  function synchroniserApresPartie(defi) {
    if (!enLigneActif() || !identiteEnLigne().pseudo) return;
    envoyerScore()
      .then(() => (defi ? envoyerDefi(defi.niveau, defi.score) : null))
      .catch((e) => console.warn("Classement en ligne :", e.message));
  }

  let ongletClassement = "general";
  async function afficherClassement() {
    const niveau = niveauActuel();
    const chezMoi = !location.protocol.startsWith("http") || /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname);
    if (!enLigneActif() && !chezMoi) {
      app.innerHTML = `
        ${enteteePage("🏆 Classement", "Le classement arrive bientôt.")}
        <div class="carte"><p>En attendant, compare-toi à tes amis : fais le <b>défi du jour</b> et partage ton résultat, ou envoie un <b>⚔️ défi</b> à la fin d'une partie.</p></div>`;
      brancherRetour();
      return;
    }
    if (!enLigneActif()) {
      app.innerHTML = `
        ${enteteePage("🏆 Classement", "Compare tes points avec tes amis.")}
        <div class="carte">
          <h2>Le classement en ligne n'est pas encore activé</h2>
          <p>Pour jouer avec tes amis, il reste deux étapes, gratuites :</p>
          <ol class="etapes-config">
            <li>Créer la base de données du classement sur <b>Supabase</b>, puis coller ses deux clés dans <code>data/config-en-ligne.js</code>.</li>
            <li>Mettre le jeu en ligne (par exemple avec <b>GitHub Pages</b>) et envoyer l'adresse à tes amis.</li>
          </ol>
          <p class="aide-champ">Le guide détaillé est dans le dossier du jeu : <code>en-ligne/guide-mise-en-ligne.md</code>.</p>
        </div>`;
      brancherRetour();
      return;
    }
    const id = identiteEnLigne();
    if (!id.pseudo || ongletClassement === "pseudo") {
      app.innerHTML = `
        ${enteteePage("🏆 Classement", "Choisis un pseudo pour apparaître dans le classement de tes amis.")}
        <div class="carte">
          <label class="champ">Ton pseudo <small>(3 à 20 caractères, il sera visible par tous les joueurs)</small>
            <input class="saisie-nom" id="pseudo" maxlength="20" value="${echapper(id.pseudo)}" placeholder="Ex. LéaDu35" autocomplete="nickname">
          </label>
          <p class="aide-champ">Évite ton nom de famille : un prénom ou un surnom suffit.</p>
          <div class="actions-enseignant">
            ${id.pseudo ? `<button class="btn-mini" id="btn-annuler-pseudo" type="button">Annuler</button>` : ""}
            <button class="btn btn-ajout" id="btn-pseudo" type="button">${id.pseudo ? "Enregistrer" : "Rejoindre le classement"}</button>
          </div>
          <p class="message-erreur" id="erreur-pseudo" hidden></p>
        </div>`;
      brancherRetour();
      const annuler = document.getElementById("btn-annuler-pseudo");
      if (annuler) annuler.addEventListener("click", () => { ongletClassement = "general"; afficherClassement(); });
      const valider = async () => {
        const pseudo = document.getElementById("pseudo").value.trim().replace(/\s+/g, " ");
        const erreur = document.getElementById("erreur-pseudo");
        if (pseudo.length < 3) { erreur.hidden = false; erreur.textContent = "Le pseudo doit faire au moins 3 caractères."; return; }
        const ancien = id.pseudo;
        id.pseudo = pseudo.slice(0, 20);
        try {
          await envoyerScore();
          enregistrer();
          ongletClassement = "general";
          afficherClassement();
        } catch (e) {
          id.pseudo = ancien;
          erreur.hidden = false;
          erreur.textContent = /unique|duplicate|joueurs_pseudo/i.test(e.message)
            ? "Ce pseudo est déjà pris, choisis-en un autre."
            : "Impossible de joindre le classement (connexion ?). Réessaie plus tard.";
        }
      };
      document.getElementById("btn-pseudo").addEventListener("click", valider);
      document.getElementById("pseudo").addEventListener("keydown", (ev) => { if (ev.key === "Enter") valider(); });
      return;
    }

    const defi = ongletClassement === "defi";
    app.innerHTML = `
      ${enteteePage("🏆 Classement", `Tu joues sous le pseudo <b>${echapper(id.pseudo)}</b>.`)}
      <div class="onglets-classement" role="tablist">
        <button class="puce-theme ${!defi ? "actif" : ""}" data-onglet-cl="general" type="button" role="tab">⚡ Général</button>
        <button class="puce-theme ${defi ? "actif" : ""}" data-onglet-cl="defi" type="button" role="tab">📅 Défi du jour · ${niveau.nom}</button>
      </div>
      <div id="zone-classement" class="carte"><p class="vide">Chargement du classement…</p></div>
      <div class="actions-enseignant">
        <button class="btn-mini" id="btn-changer-pseudo" type="button">✏️ Changer de pseudo</button>
        <button class="btn-mini" id="btn-actualiser" type="button">🔄 Actualiser</button>
      </div>
      <p class="aide-champ">💡 Pour inviter tes amis, envoie-leur l'adresse du jeu : ${echapper(location.href.split("#")[0])}</p>`;
    brancherRetour();
    app.querySelectorAll("[data-onglet-cl]").forEach((b) => b.addEventListener("click", () => { ongletClassement = b.dataset.ongletCl; afficherClassement(); }));
    document.getElementById("btn-changer-pseudo").addEventListener("click", () => { ongletClassement = "pseudo"; afficherClassement(); });
    document.getElementById("btn-actualiser").addEventListener("click", afficherClassement);

    const zone = document.getElementById("zone-classement");
    try {
      let top, rang, valeur, unite;
      if (defi) {
        const jour = cleDuJour();
        top = await appelSupabase(`/rest/v1/classement_defi?select=id,pseudo,score&jour=eq.${jour}&niveau=eq.${niveau.cle}&order=score.desc&limit=10`);
        rang = (await appelSupabase("/rest/v1/rpc/rang_defi", { p_id: id.id, p_jour: jour, p_niveau: niveau.cle }) || [])[0];
        valeur = (l) => l.score; unite = "pts";
      } else {
        await envoyerScore();
        top = await appelSupabase("/rest/v1/classement?select=id,pseudo,points,fiches&order=points.desc&limit=10");
        rang = (await appelSupabase("/rest/v1/rpc/rang_joueur", { p_id: id.id }) || [])[0];
        valeur = (l) => l.points; unite = "pts";
      }
      const medailles = ["🥇", "🥈", "🥉"];
      const ligne = (l, position) => `
        <li class="ligne-classement ${l.id === id.id ? "moi" : ""}">
          <span class="cl-rang">${medailles[position - 1] || position}</span>
          <span class="cl-pseudo">${echapper(l.pseudo)}${l.id === id.id ? " <small>(toi)</small>" : ""}</span>
          <span class="cl-valeur">${valeur(l).toLocaleString("fr-FR")} ${unite}</span>
        </li>`;
      const dansTop = top.some((l) => l.id === id.id);
      const maValeur = defi ? (profilActif().defis[cleDuJour() + niveau.cle] || 0) : pointsTotaux();
      zone.innerHTML = !top.length
        ? `<p class="vide">${defi ? "Personne n'a encore fait le défi du jour à ce niveau. Lance-toi !" : "Aucun joueur pour l'instant."}</p>`
        : `<h2 class="titre-classement">${defi ? "Les 10 meilleurs du défi du jour" : "Les 10 premiers"}</h2>
          <ol class="liste-classement">
            ${top.map((l, i) => ligne(l, i + 1)).join("")}
            ${!dansTop && rang ? `<li class="cl-separateur" aria-hidden="true">⋯</li>${ligne({ id: id.id, pseudo: id.pseudo, score: maValeur, points: maValeur }, Number(rang.rang))}` : ""}
          </ol>
          <p class="ta-place">${rang
            ? `Ta place : <b>${Number(rang.rang)}<sup>${Number(rang.rang) === 1 ? "re" : "e"}</sup></b> sur ${Number(rang.total)} joueur${Number(rang.total) > 1 ? "s" : ""}`
            : defi ? "Fais le défi du jour pour apparaître dans ce classement." : ""}</p>`;
    } catch (e) {
      zone.innerHTML = `<p class="vide">Impossible de charger le classement (connexion ou configuration). <br><small>${echapper(e.message)}</small></p>`;
    }
  }

  // =========================================================
  // NIVEAU DU JOUEUR ET SUCCÈS
  // =========================================================
  // Statistiques globales du joueur (tous thèmes confondus)
  function statsJoueur() {
    const pr = profilActif();
    const s = pr.stats = pr.stats || {};
    s.parties = s.parties || 0;
    s.serie = s.serie || 0;
    s.serieMax = s.serieMax || 0;
    s.regions = Array.isArray(s.regions) ? s.regions : [];
    s.themes = Array.isArray(s.themes) ? s.themes : [];
    s.difficile = s.difficile || 0;
    s.duelsGagnes = s.duelsGagnes || 0;
    s.mois = s.mois && typeof s.mois === "object" ? s.mois : {};
    return s;
  }
  /** Niveau du joueur d'après ses points : le niveau n est atteint à 250 × n × (n − 1) / 2 points (0, 250, 750, 1 500…). */
  function niveauJoueur(points) {
    const pts = Math.max(0, points == null ? pointsTotaux() : points);
    const n = Math.max(1, Math.floor((1 + Math.sqrt(1 + 8 * pts / 250)) / 2));
    const seuil = (k) => 250 * k * (k - 1) / 2;
    const titre = TITRES_JOUEUR.filter((t) => n >= t[0]).pop();
    const depuis = pts - seuil(n), etape = seuil(n + 1) - seuil(n);
    return { n, titre: titre[1], emoji: titre[2], depuis, etape, pct: Math.min(100, Math.round(depuis / etape * 100)) };
  }
  function htmlNiveauJoueur() {
    const nj = niveauJoueur();
    const nbSucces = (profilActif().succes || []).length;
    return `
      <button class="carte-niveau-joueur" id="btn-niveau-joueur" type="button" title="Voir mes succès et statistiques">
        <span class="nj-emoji" aria-hidden="true">${nj.emoji}</span>
        <span class="nj-infos">
          <span class="nj-titre"><b>Niveau ${nj.n}</b> · ${nj.titre}</span>
          <span class="nj-barre"><span style="width:${nj.pct}%"></span></span>
        </span>
        <span class="nj-succes">🏅 ${nbSucces}/${SUCCES.length}</span>
      </button>`;
  }
  /** Débloque les succès atteints et renvoie les nouveaux. */
  function verifierSucces() {
    const pr = profilActif();
    pr.succes = Array.isArray(pr.succes) ? pr.succes : [];
    const s = statsJoueur();
    const nouveaux = SUCCES.filter((x) => !pr.succes.includes(x.id) && x.test(s));
    nouveaux.forEach((x) => pr.succes.push(x.id));
    return nouveaux;
  }
  /** Note une manche jouée dans les statistiques globales (séries, continents, thèmes, Difficile). */
  function noterMancheGlobale(e, pack, reussi, niveau) {
    const s = statsJoueur();
    if (catalogue().some((p) => p.id === pack.id) && !s.themes.includes(pack.id)) s.themes.push(pack.id);
    if (!reussi) { s.serie = 0; return; }
    s.serie++;
    s.serieMax = Math.max(s.serieMax, s.serie);
    const r = regionAuto(Number(e.lieu.lat), Number(e.lieu.lng));
    if (!s.regions.includes(r)) s.regions.push(r);
    if (niveau.cle === "difficile") s.difficile++;
  }

  // =========================================================
  // INDICES (pendant une manche, contre des points)
  // =========================================================
  function romain(n) {
    const t = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let r = "";
    n = Math.max(1, Math.min(39, n));
    t.forEach(([v, s]) => { while (n >= v) { r += s; n -= v; } });
    return r;
  }
  function siecle(a) {
    if (a < 0) return `${romain(Math.ceil(-a / 100))}e siècle av. J.-C.`;
    const s = Math.max(1, Math.floor((a - 1) / 100) + 1);
    return `${romain(s)}${s === 1 ? "er" : "e"} siècle`;
  }
  function htmlIndices() {
    const m = session.manche;
    if (!m || m.validee) return `<div id="indices"></div>`;
    const pris = m.indices || [];
    // En Facile, le lieu est déjà donné pour les manches « Qui ? » : pas d'indice de continent
    const continentUtile = !(session.niveau.indiceLieu && m.mode === "qui");
    const btn = (type, emoji, nom) => pris.includes(type) ? "" :
      `<button class="btn-indice" data-indice="${type}" type="button" title="Cet indice coûte ${COUT_INDICE} points">${emoji} ${nom} <small>−${COUT_INDICE}</small></button>`;
    const html = (continentUtile ? btn("continent", "🌍", "Continent") : "") + btn("siecle", "🕰️", "Siècle");
    return html ? `<div class="indices" id="indices"><span class="jokers-titre">💡 Indices, contre des points</span>${html}</div>` : `<div id="indices"></div>`;
  }
  function brancherIndices() {
    document.querySelectorAll("[data-indice]").forEach((b) => b.addEventListener("click", () => utiliserIndice(b.dataset.indice)));
  }
  function utiliserIndice(type) {
    const m = session && session.manche;
    if (!m || m.validee || (m.indices || []).includes(type)) return;
    m.indices = (m.indices || []).concat(type);
    session.aideUtilisee = true;
    const e = m.e;
    const texte = type === "continent"
      ? `🌍 Indice : ça se passe en ${REGIONS[regionAuto(Number(e.lieu.lat), Number(e.lieu.lng))].nom}`
      : `🕰️ Indice : au ${siecle(Number(e.annee))}`;
    const zone = document.getElementById("indice-joker");
    if (zone) zone.insertAdjacentHTML("beforeend", `<p class="indice-lieu">${texte}</p>`);
    const z = document.getElementById("indices");
    if (z) z.outerHTML = htmlIndices();
    brancherIndices();
    basculerAides(false);
  }

  // =========================================================
  // TUTORIEL DE LA PREMIÈRE PARTIE
  // =========================================================
  function majTuto() {
    const bulle = document.getElementById("tuto");
    if (!bulle) return;
    document.querySelectorAll(".tuto-cible").forEach((el) => el.classList.remove("tuto-cible"));
    const m = session && session.manche;
    if (!session || !session.tuto || !m || m.special) { bulle.hidden = true; return; }
    const quoi = m.mode === "quoi";
    let etape, cible;
    if (m.validee) {
      etape = ["🎉", "Bravo, ta première manche est jouée !", "Lis la correction, puis appuie sur « Suivant ». Pas besoin d'être exact : plus tu es proche, plus tu gagnes de points. À toi de jouer !"];
      cible = "btn-valider";
    } else if (!m.choix) {
      etape = ["1/4", quoi ? "Quoi ? Choisis la bonne image" : "Qui ? Choisis le bon personnage",
        quoi ? "Lis la question en haut, puis touche l'image qui correspond, en bas de l'écran."
             : "Lis la question en haut, puis touche la carte du personnage qui correspond, en bas de l'écran."];
      cible = "zone-cartes";
    } else if (!m.position) {
      etape = ["2/4", "Où ? Place-le sur la carte", "Touche la carte du monde à l'endroit où ça s'est passé. La carte se rapproche, et tu peux déplacer le pion pour viser plus juste."];
      cible = "carte-monde";
    } else if (!m.dateTouchee) {
      etape = ["3/4", "Quand ? Règle la date", "Fais glisser le curseur de la frise, ou utilise les boutons pour avancer ou reculer dans le temps."];
      cible = "frise";
    } else {
      etape = ["4/4", "Valide ta réponse", "Appuie sur « Valider », tout en bas. Tu peux encore changer le personnage, le lieu ou la date avant."];
      cible = "btn-valider";
    }
    bulle.hidden = false;
    bulle.innerHTML = `
      <span class="tuto-etape">${etape[0]}</span>
      <div class="tuto-texte"><b>${etape[1]}</b><p>${etape[2]}</p></div>
      <button class="tuto-passer" id="tuto-passer" type="button">Passer</button>`;
    const el = document.getElementById(cible);
    if (el) el.classList.add("tuto-cible");
    document.getElementById("tuto-passer").addEventListener("click", finirTuto);
    const aide = document.getElementById("aide-carte");
    if (aide) aide.hidden = true;
  }
  function finirTuto() {
    profilActif().tutoFait = true;
    enregistrer();
    if (session) session.tuto = false;
    majTuto();
  }

  // =========================================================
  // THÈME DU MOIS : une sélection spéciale qui change chaque mois, avec un badge à gagner
  // =========================================================
  function cleMois() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }
  function themeDuMois() { return THEMES_MOIS[new Date().getMonth()]; }
  /** Événements du thème du mois jouables au niveau donné (clés « idThème:idÉvénement »). */
  function evenementsDuMois(cleNiveau) {
    const t = themeDuMois();
    const res = [];
    catalogue().forEach((pack) => evenementsAuNiveau(pack, cleNiveau).forEach(({ e, id }) => {
      // Mots-clés cherchés dans le titre, le rôle du personnage et le sous-thème (pas dans l'explication, trop large)
      const texte = [e.titre, e.titreFacile || "", e.personnage.role, e.theme].join(" ");
      const ok = t.femmes ? PERSONNAGES_FEMININS.has(e.personnage.nom)
        : t.packs ? t.packs.includes(pack.id)
        : t.filtre.test(texte);
      if (ok) res.push(pack.id + ":" + id);
    }));
    return res;
  }
  function lancerThemeDuMois() {
    if (!NIVEAUX[sauvegarde.niveau]) { toast("Choisis d'abord un niveau"); return; }
    const cles = evenementsDuMois(niveauActuel().cle);
    const packs = catalogue().filter((p) => cles.some((k) => k.startsWith(p.id + ":")));
    demarrerSession(packs, { mode: "mois", ids: new Set(cles), nom: themeDuMois().titre });
  }

  // =========================================================
  // DÉFI ENTRE AMIS : un lien rejoue exactement les mêmes événements
  // =========================================================
  /** Score comparable entre amis : points des manches « Qui ? Où ? Quand ? », sans bonus ni réduction de révision. */
  function scoreDuel(resultats) { return resultats.reduce((s, r) => s + (r.brut || 0), 0); }
  function duelPossible(resultats) {
    const ids = new Set(catalogue().map((p) => p.id));
    return resultats.length >= 3 && resultats.every((r) => ids.has(r.pack.id));
  }
  function lienDuel(nom, resultats, niveau) {
    const d = { v: 1, n: nom, niv: niveau.cle, s: scoreDuel(resultats), e: resultats.map((r) => [r.pack.id, r.id, r.mode === "quoi" ? 1 : 0]) };
    return location.href.split("#")[0] + "#duel=" + encodeURIComponent(JSON.stringify(d));
  }
  function htmlPartageDuel(resultats, niveau, duel) {
    const score = scoreDuel(resultats);
    const prenom = sauvegarde.prenomDefi || ((profilActif().enLigne || {}).pseudo) || "";
    return `
      <div class="partage-duel" id="partage-duel" ${duel ? "" : "hidden"}>
        <h2>⚔️ ${duel ? `Défie ${echapper(duel.nom)} à ton tour` : "Défie un ami"}</h2>
        <p>Ton ami jouera les <b>${resultats.length} mêmes événements</b>, au niveau ${niveau.nom}. Score à battre : <b>${score.toLocaleString("fr-FR")} pts</b>.</p>
        <label class="champ champ-prenom">Ton prénom
          <input class="saisie-nom" id="prenom-duel" maxlength="20" value="${echapper(prenom)}" placeholder="Ex. Léa" autocomplete="given-name">
        </label>
        <div class="actions-partage">
          <button class="btn btn-whatsapp" id="btn-duel-whatsapp" type="button">💬 Envoyer sur WhatsApp</button>
          <button class="btn btn-secondaire" id="btn-duel-lien" type="button">🔗 Copier le lien</button>
        </div>
        ${location.protocol.startsWith("http") ? "" : `<p class="aide-champ">⚠️ Le lien ne fonctionnera chez tes amis qu'une fois le jeu mis en ligne.</p>`}
        <div id="zone-lien-duel" hidden></div>
      </div>`;
  }
  function brancherPartageDuel(resultats, niveau) {
    const champ = document.getElementById("prenom-duel");
    if (!champ) return;
    const preparer = () => {
      const nom = champ.value.trim().replace(/\s+/g, " ").slice(0, 20);
      if (nom) { sauvegarde.prenomDefi = nom; enregistrer(); }
      const url = lienDuel(nom || "Un ami", resultats, niveau);
      const texte = `⚔️ ${nom || "Un ami"} te défie sur Repères : ${scoreDuel(resultats).toLocaleString("fr-FR")} pts sur ${resultats.length} événements (niveau ${niveau.nom}). Retrouve qui, où et quand… Tu peux faire mieux ?`;
      return { url, texte };
    };
    document.getElementById("btn-duel-whatsapp").addEventListener("click", () => {
      const { url, texte } = preparer();
      window.open("https://wa.me/?text=" + encodeURIComponent(texte + "\n" + url), "_blank", "noopener");
    });
    document.getElementById("btn-duel-lien").addEventListener("click", () => {
      const { url, texte } = preparer();
      const zone = document.getElementById("zone-lien-duel");
      zone.hidden = false;
      zone.innerHTML = `<input class="saisie-nom saisie-lien" readonly value="${echapper(url)}">`;
      const input = zone.querySelector("input");
      input.focus(); input.select();
      if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) {
        navigator.share({ title: "Défi Repères", text: texte, url }).catch(() => {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texte + "\n" + url).then(() => toast("🔗 Lien du défi copié !"), () => {});
      }
    });
  }
  /** Ouvre l'invitation si l'adresse contient un défi (#duel=…). */
  function lireDuelDansLien() {
    const m = location.hash.match(/^#duel=(.+)$/);
    if (!m) return false;
    let d = null;
    try { d = JSON.parse(decodeURIComponent(m[1])); } catch (e) { /* lien abîmé */ }
    try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { location.hash = ""; }
    if (!d || !Array.isArray(d.e) || !NIVEAUX[d.niv]) return false;
    const ids = new Set(catalogue().map((p) => p.id));
    const ordre = d.e
      .filter((x) => Array.isArray(x) && ids.has(String(x[0])))
      .slice(0, 20)
      .map((x) => [String(x[0]), String(x[1]), x[2] ? 1 : 0]);
    if (!ordre.length) return false;
    afficherInvitationDuel({
      nom: String(d.n || "").trim().slice(0, 20) || "Un ami",
      niv: d.niv,
      score: Math.max(0, Math.round(Number(d.s) || 0)),
      ordre
    });
    return true;
  }
  function afficherInvitationDuel(duel) {
    detruireCarte();
    session = null;
    majScoreBarre(true);
    app.innerHTML = `
      <div class="carte fin invitation-duel">
        <div class="gros">⚔️</div>
        <h1>${echapper(duel.nom)} te défie !</h1>
        <p class="sous-titre">${duel.ordre.length} événements · niveau ${NIVEAUX[duel.niv].nom}</p>
        <div class="score-a-battre">Score à battre : <b>${duel.score.toLocaleString("fr-FR")} pts</b></div>
        <p>Pour chaque événement, retrouve <b>qui</b>, <b>où</b> et <b>quand</b>. Ce sont exactement les mêmes questions que ${echapper(duel.nom)}.</p>
        <div class="actions">
          <button class="btn" id="btn-relever" type="button">⚔️ Relever le défi</button>
          <button class="btn btn-secondaire" id="btn-plus-tard" type="button">Plus tard</button>
        </div>
      </div>`;
    document.getElementById("btn-relever").addEventListener("click", () => {
      const packs = catalogue().filter((p) => duel.ordre.some((x) => x[0] === p.id));
      demarrerSession(packs, { mode: "duel", ids: new Set(duel.ordre.map((x) => x[0] + ":" + x[1])), ordre: duel.ordre, niveau: duel.niv, duel });
    });
    document.getElementById("btn-plus-tard").addEventListener("click", afficherAccueil);
  }

  // ---------- Fin de session ----------
  function afficherFinSession() {
    const { packs, options, mode, bonnes, file, scoreSession, nouveauxBadges, resultats, niveau } = session;
    detruireCarte();
    const nbEvts = resultats.length;
    // Message de fin d'après toutes les bonnes réponses (qui, où, quand), pas seulement les événements parfaits
    const justes = resultats.reduce((s, x) => s + x.nbOk, 0);
    const ratio = nbEvts ? justes / (nbEvts * 3) : 0;
    const emoji = ratio === 1 ? "🏆" : ratio >= 0.7 ? "🎉" : ratio >= 0.4 ? "💪" : "🌱";
    const message = ratio === 1 ? "Parfait !" : ratio >= 0.7 ? "Très bien joué !" : ratio >= 0.4 ? "Pas mal, continue !" : "Tu progresses, on remet ça ?";

    // Défi du jour : on garde le meilleur score de la journée
    let infoMode = "";
    if (mode === "jour") {
      // Score du défi : points bruts (sans bonus ni réduction de révision), pour que tout le monde soit à égalité
      const pr = profilActif(), cle = cleDuJour() + niveau.cle, avant = pr.defis[cle], score = scoreDuel(resultats);
      const serie = noterDefiDuJour(), grille = grilleEmojis(resultats);
      if (avant == null) {
        pr.defis[cle] = score;
        // On ne garde que les grilles d'aujourd'hui
        pr.grillesJour = Object.fromEntries(Object.entries(pr.grillesJour || {}).filter(([k]) => k.startsWith(cleDuJour())));
        pr.grillesJour[cle] = { grille, score };
      }
      enregistrer();
      infoMode = `<p class="info-mode">📅 Défi du jour (${niveau.nom}) : <b>${score.toLocaleString("fr-FR")} / ${(nbEvts * 300).toLocaleString("fr-FR")}</b>${avant != null ? `<br>Entraînement : ton score du jour reste ${avant.toLocaleString("fr-FR")}` : ""}</p>
        ${avant == null ? `<pre class="grille-partage">${grille}</pre>` : ""}
        <p class="info-mode">🔥 <b>${serie} jour${serie > 1 ? "s" : ""}</b> d'affilée · prochain défi dans ${tempsAvantDemain()}</p>`;
    } else if (mode === "survie") {
      const pr = profilActif();
      pr.stats = pr.stats || {};
      const record = (pr.stats.survie || 0) < session.index + 1;
      if (record) pr.stats.survie = session.index + 1;
      infoMode = `<p class="info-mode">❤️ Survie : <b>${session.index + 1} manches</b>${record ? " · 🏆 nouveau record !" : ` · record : ${pr.stats.survie}`}</p>`;
    } else if (mode === "liste") {
      infoMode = `<p class="info-mode">📋 Liste : <b>${echapper(options.nom || "Liste de l'enseignant")}</b></p>`;
    } else if (mode === "mois") {
      const st = statsJoueur(), t = themeDuMois(), objectif = Math.min(REUSSITE_MOIS, nbEvts), deja = !!st.mois[cleMois()];
      const ok = bonnes >= objectif;
      if (ok && !deja) st.mois[cleMois()] = { titre: t.titre, emoji: t.emoji };
      infoMode = `<p class="info-mode">🌟 Thème du mois : <b>${t.emoji} ${echapper(t.titre)}</b></p>
        <p class="info-mode">${ok ? (deja ? "✔ Tu as déjà le badge de ce mois." : "🏅 Badge du mois gagné !") : `Réussis ${objectif} événements pour gagner le badge (cette fois : ${bonnes}).`}</p>`;
    } else if (mode === "duel") {
      const d = options.duel, moi = scoreDuel(resultats);
      const gagne = moi > d.score, egal = moi === d.score;
      if (gagne) statsJoueur().duelsGagnes++;
      infoMode = `
        <div class="resultat-duel ${gagne ? "gagne" : egal ? "egal" : "perdu"}">
          <div><span>Toi</span><b>${moi.toLocaleString("fr-FR")}</b></div>
          <span class="vs">VS</span>
          <div><span>${echapper(d.nom)}</span><b>${d.score.toLocaleString("fr-FR")}</b></div>
        </div>
        <p class="info-mode">${gagne ? `🏆 Tu as battu ${echapper(d.nom)} !` : egal ? "🤝 Égalité parfaite !" : `😅 ${echapper(d.nom)} gagne cette fois. Retente ta chance !`}</p>`;
    } else if (mode !== "normal") {
      infoMode = `<p class="info-mode">${MODES[mode].emoji} Mode ${MODES[mode].nom}</p>`;
    }
    const nouvelles = resultats.filter((r) => r.nouvelleFiche);
    const prf = profilActif();
    prf.stats = prf.stats || {};
    prf.stats.parties = (prf.stats.parties || 0) + 1;
    // Succès « Sans filet » et niveau du joueur
    if (["normal", "chrono", "mois", "duel"].includes(mode) && bonnes >= 8 && !session.aideUtilisee) statsJoueur().sansFilet = true;
    const nouveauxSucces = verifierSucces();
    const nivFin = niveauJoueur();
    const niveauMonte = nivFin.n > session.niveauDepart;
    const duelDispo = ["normal", "chrono", "revision", "mois", "duel"].includes(mode) && duelPossible(resultats);
    enregistrer();
    synchroniserApresPartie(mode === "jour" ? { niveau: niveau.cle, score: prf.defis[cleDuJour() + niveau.cle] || 0 } : null);

    app.innerHTML = `
      <div class="carte fin">
        <div class="gros">${emoji}</div>
        <h1>${message}</h1>
        <p class="sous-titre">${mode === "survie" ? `Tu as tenu ${session.index + 1} manches · ` : ""}<b>${justes} bonnes réponses</b> sur ${nbEvts * 3} · ${bonnes} événement${bonnes > 1 ? "s" : ""} parfait${bonnes > 1 ? "s" : ""}</p>
        <div class="score-session" id="score-session">+${scoreSession.toLocaleString("fr-FR")} pts</div>
        ${niveauMonte ? `<p class="niveau-gagne">⬆️ Niveau ${nivFin.n} atteint : ${nivFin.emoji} ${nivFin.titre} !</p>` : ""}
        ${infoMode}
        ${(session.meilleurEnchainement || 0) >= 3 ? `<p class="info-mode">🔥 Meilleur enchaînement : <b>${session.meilleurEnchainement} manches</b></p>` : ""}
        <div class="actions actions-fin">
          ${mode === "jour" && grilleDuJour(niveau.cle) ? `<button class="btn btn-whatsapp" id="btn-partager-fin" type="button">📤 Partager mon résultat</button>` : ""}
          <button class="btn ${mode === "jour" ? "btn-secondaire" : ""}" id="btn-rejouer" type="button">${mode === "jour" ? "▶ Jouer une partie normale" : "▶ Rejouer"}</button>
          ${duelDispo ? `<button class="btn btn-secondaire" id="btn-vers-duel" type="button">⚔️ Défier un ami</button>` : ""}
          <button class="btn btn-secondaire" id="btn-tableau" type="button">Accueil</button>
        </div>
        <p class="objectif">${nivFin.emoji} Plus que <b>${(nivFin.etape - nivFin.depuis).toLocaleString("fr-FR")} pts</b> avant le niveau ${nivFin.n + 1}</p>
        <div class="nj-barre nj-grande"><span style="width:${nivFin.pct}%"></span></div>
        <details class="detail-partie"><summary>🕰️ Revoir mes réponses</summary>${friseRecap(resultats)}</details>
        ${nouvelles.length ? `
          <h2>🃏 ${nouvelles.length} nouvelle${nouvelles.length > 1 ? "s" : ""} fiche${nouvelles.length > 1 ? "s" : ""}</h2>
          <div class="fiches-gagnees">${nouvelles.map((r) => carteFiche(r.e, r.pack, r.id, true)).join("")}</div>` : ""}
        ${nouveauxBadges.length ? `
          <h2>Nouveaux badges</h2>
          <div class="nouveaux-badges">
            ${nouveauxBadges.map((b) => `<div class="badge"><span class="emoji">${b.emoji}</span><span class="nom">${echapper(b.nom)}</span></div>`).join("")}
          </div>` : "<br>"}
        ${nouveauxSucces.length ? `
          <h2>🏅 Nouveau${nouveauxSucces.length > 1 ? "x" : ""} succès</h2>
          <div class="nouveaux-badges">
            ${nouveauxSucces.map((b) => `<div class="badge" title="${echapper(b.desc)}"><span class="emoji">${b.emoji}</span><span class="nom">${echapper(b.nom)}</span></div>`).join("")}
          </div>` : ""}
        ${duelDispo ? htmlPartageDuel(resultats, niveau, mode === "duel" ? options.duel : null) : ""}
      </div>`;
    majScoreBarre(true);
    brancherFiches(app);
    window.scrollTo(0, 0);
    compterJusqua(document.getElementById("score-session"), scoreSession, "+", " pts");
    son("fin");
    if (ratio >= 0.7 || niveauMonte || nouveauxSucces.length) confettis(90);
    document.getElementById("btn-rejouer").addEventListener("click", () => mode === "jour"
      ? demarrerSession(themesJoues(), { mode: "normal" }) : demarrerSession(packs, options));
    const btnPartager = document.getElementById("btn-partager-fin");
    if (btnPartager) btnPartager.addEventListener("click", () => partagerTexte(texteDefiDuJour(niveau.cle)));
    const versDuel = document.getElementById("btn-vers-duel");
    if (versDuel) versDuel.addEventListener("click", () => { const z = document.getElementById("partage-duel"); z.hidden = false; z.scrollIntoView({ behavior: mouvementReduit() ? "auto" : "smooth" }); });
    brancherPartageDuel(resultats, niveau);
    nouveauxSucces.forEach((b, i) => setTimeout(() => toast(`${b.emoji} Succès débloqué : ${b.nom}`), 500 + i * 2700));
    document.getElementById("btn-tableau").addEventListener("click", afficherAccueil);
  }

  /** Frise récapitulative : les événements de la partie placés dans le temps. */
  function friseRecap(resultats) {
    if (!resultats.length) return "";
    const tries = resultats.slice().sort((a, b) => a.e.annee - b.e.annee);
    const annees = tries.map((r) => Number(r.e.annee));
    const ecart = Math.max(10, (Math.max(...annees) - Math.min(...annees)) * 0.06);
    const min = Math.floor(Math.min(...annees) - ecart);
    const max = Math.max(Math.max(...annees) + 1, Math.min(new Date().getFullYear(), Math.ceil(Math.max(...annees) + ecart)));
    const ech = echelleFrise(min, max);
    const classe = (r) => r.nbOk === 3 ? "ok" : r.nbOk > 0 ? "proche" : "ko";
    const points = tries.map((r, i) => `
      <span class="recap-point ${classe(r)} ${i % 2 ? "dessous" : "dessus"}" style="left:${ech.versPos(r.e.annee) / 10}%" title="${echapper(formatAnnee(r.e.annee) + " · " + r.e.titre)}">
        <span class="recap-annee">${r.e.annee < 0 ? "−" + -r.e.annee : r.e.annee}</span>
      </span>`).join("");
    const lignes = tries.map((r) => `
      <li class="${classe(r)}"><b>${formatAnnee(r.e.annee)}</b> ${echapper(titreEvt(r.e, session.niveau))}
        <span class="recap-qui">· ${echapper(r.e.personnage.nom)}, ${echapper(r.e.lieu.nom)}</span></li>`).join("");
    return `
      <h2>🕰️ Ta partie dans le temps</h2>
      <div class="recap-frise"><span class="recap-axe"></span>${points}
        <span class="recap-borne gauche">${formatAnnee(min)}</span><span class="recap-borne droite">${formatAnnee(max)}</span></div>
      <ol class="recap-liste">${lignes}</ol>`;
  }

  // =========================================================
  // PAGES : fiches, classement, enseignant, réglages
  // =========================================================
  function ouvrirPage(nom) {
    detruireCarte();
    session = null;
    entrerEcran();
    majScoreBarre(true);
    window.scrollTo(0, 0);
    if (nom === "fiches") afficherFiches();
    else if (nom === "enseignant") afficherEnseignant();
    else if (nom === "questions") afficherMesQuestions();
    else if (nom === "stats") afficherStatistiques();
    else if (nom === "classement") afficherClassement();
    else if (nom === "reglages") afficherReglages();
    else afficherAccueil();
  }
  function enteteePage(titre, sousTitre) {
    return `<button class="btn-lien btn-retour" id="btn-retour" type="button">← Accueil</button>
      <h1>${titre}</h1>${sousTitre ? `<p class="sous-titre">${sousTitre}</p>` : ""}`;
  }
  function brancherRetour() {
    const b = document.getElementById("btn-retour");
    if (b) b.addEventListener("click", afficherAccueil);
  }

  // ---------- Fenêtre (modale) ----------
  function fermerModale() {
    document.querySelectorAll(".modale").forEach((m) => m.remove());
  }
  function ouvrirModale(html) {
    fermerModale();
    const d = document.createElement("div");
    d.className = "modale";
    d.innerHTML = `<div class="modale-fond" data-fermer></div>
      <div class="modale-boite" role="dialog" aria-modal="true">
        <button class="modale-fermer" data-fermer type="button" aria-label="Fermer">✕</button>${html}</div>`;
    document.body.appendChild(d);
    d.querySelectorAll("[data-fermer]").forEach((b) => b.addEventListener("click", fermerModale));
    remplirVignettes(d);
    return d;
  }
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") fermerModale(); });

  // ---------- Fiches à collectionner ----------
  function carteFiche(e, pack, id, gagnee) {
    if (!gagnee) {
      return `<div class="fiche verrouillee" title="Réussis cet événement pour gagner la fiche">
        <span class="fiche-dos">?</span><span class="fiche-theme">${echapper(e.theme || "")}</span></div>`;
    }
    return `<button class="fiche" type="button" data-fiche="${echapper(pack.id + ":" + id)}">
      ${vignette(e.image ? libelleImage(e) : e.personnage.nom, titreImage(e), !!e.image)}
      <span class="fiche-annee">${formatAnnee(e.annee)}</span>
      <span class="fiche-titre">${echapper(e.image ? libelleImage(e) : e.personnage.nom)}</span>
      <span class="fiche-lieu">📍 ${echapper(e.lieu.nom)}</span>
    </button>`;
  }
  function trouverEvenement(cle) {
    const [packId, id] = String(cle).split(/:(.+)/);
    const pack = catalogue().find((p) => p.id === packId);
    if (!pack) return null;
    const i = evenementsDe(pack).findIndex((e, k) => idEvt(e, k) === id);
    return i < 0 ? null : { pack, e: evenementsDe(pack)[i], id };
  }
  function brancherFiches(racine) {
    racine.querySelectorAll("[data-fiche]").forEach((b) => b.addEventListener("click", () => {
      const t = trouverEvenement(b.dataset.fiche);
      if (t) afficherDetailFiche(t.e, t.pack);
    }));
    remplirVignettes(racine);
  }
  function afficherDetailFiche(e, pack) {
    ouvrirModale(`
      <div class="fiche-detail">
        ${titreImage(e) ? `<a class="bilan-image" href="${echapper(lienWikipedia(titreImage(e)))}" target="_blank" rel="noopener">
          ${vignette(libelleImage(e), titreImage(e), true)}<span class="credit">📷 Wikipédia</span></a>` : avatar(e.personnage.nom, "avatar-grand")}
        <p class="etiquette etiquette-theme">${echapper(pack.icone)} ${echapper(e.theme || pack.titre)}</p>
        <h2>${echapper(e.titre)}</h2>
        <ul class="fiche-infos">
          <li>👤 <b>${echapper(e.personnage.nom)}</b> — ${echapper(e.personnage.role || "")}</li>
          <li>📍 ${echapper(e.lieu.nom)}</li>
          <li>📅 ${formatAnnee(e.annee)}</li>
        </ul>
        <p class="explication">📚 ${echapper(e.explication || "")}</p>
        ${e.vuDailleurs ? `<p class="vu-dailleurs"><b>🌍 Vu d'ailleurs</b> ${echapper(e.vuDailleurs)}</p>` : ""}
      </div>`);
  }
  function afficherFiches(packId) {
    const packs = catalogue();
    const pack = packs.find((p) => p.id === packId) || packs[0];
    const total = packs.reduce((s, p) => s + evenementsDe(p).length, 0);
    const onglets = packs.map((p) => {
      const n = progressionDe(p).reussies.length;
      return `<button class="puce-theme ${p.id === pack.id ? "actif" : ""}" data-onglet="${echapper(p.id)}" type="button">${p.icone} ${echapper(p.titre)} <span>${n}/${evenementsDe(p).length}</span></button>`;
    }).join("");
    const reussies = new Set(progressionDe(pack).reussies);
    const cartes = evenementsDe(pack).map((e, i) => ({ e, id: idEvt(e, i) }))
      .sort((a, b) => a.e.annee - b.e.annee)
      .map(({ e, id }) => carteFiche(e, pack, id, reussies.has(id))).join("");
    app.innerHTML = `
      ${enteteePage("🃏 Mes fiches", `${nbFiches()} / ${total} fiches gagnées. Réussis un événement en entier pour gagner sa fiche.`)}
      <div class="puces-themes onglets-fiches">${onglets}</div>
      <div class="grille-fiches">${cartes}</div>`;
    brancherRetour();
    app.querySelectorAll("[data-onglet]").forEach((b) => b.addEventListener("click", () => afficherFiches(b.dataset.onglet)));
    brancherFiches(app);
  }

  // ---------- Mes questions : événements créés par le joueur (uniquement pour ses listes) ----------
  function mesQuestions() {
    const pr = profilActif();
    if (!Array.isArray(pr.questions)) pr.questions = [];
    return pr.questions;
  }
  function packPerso() {
    return { id: "perso", titre: "Mes questions", icone: "✏️", description: "Questions que tu as créées", evenements: mesQuestions() };
  }
  let packInvite = null; // questions personnelles reçues dans un lien de liste
  function packsListes() {
    return catalogue().concat([packPerso()], packInvite ? [packInvite] : []);
  }
  /** Nettoie une question (créée ici ou reçue dans un lien) pour qu'elle soit jouable sans risque. */
  function questionPropre(q, id) {
    const n = (v, def) => (Number.isFinite(Number(v)) ? Number(v) : def);
    const t = (v, max) => String(v == null ? "" : v).slice(0, max);
    return {
      id: t(id || q.id, 40), theme: t(q.theme, LIMITES_QUESTION.theme) || "Mes questions", niveau: "moyen",
      titre: t(q.titre, LIMITES_QUESTION.titre),
      personnage: { nom: t(q.personnage && q.personnage.nom, LIMITES_QUESTION.nom), role: t(q.personnage && q.personnage.role, LIMITES_QUESTION.role) },
      lieu: {
        nom: t(q.lieu && q.lieu.nom, LIMITES_QUESTION.lieu),
        lat: Math.max(-85, Math.min(85, n(q.lieu && q.lieu.lat, 0))),
        lng: Math.max(-180, Math.min(180, n(q.lieu && q.lieu.lng, 0))),
        rayonKm: Math.max(20, Math.min(1500, n(q.lieu && q.lieu.rayonKm, 300)))
      },
      annee: Math.round(n(q.annee, 2000)), margeErreur: Math.max(0, Math.min(100, Math.round(n(q.margeErreur, 1)))),
      image: q.image ? t(q.image, LIMITES_QUESTION.image) : undefined,
      explication: t(q.explication, LIMITES_QUESTION.explication)
    };
  }

  // Longueurs maximales, alignées sur les textes du jeu (ce qui s'affiche bien dans le bandeau, les cartes et le bilan)
  const LIMITES_QUESTION = { titre: 110, nom: 40, role: 50, lieu: 50, theme: 40, explication: 300, image: 100 };

  let miniCarte = null;
  function retirerMiniCarte() {
    if (miniCarte) { miniCarte.remove(); miniCarte = null; }
  }

  function afficherMesQuestions(enEdition) {
    retirerMiniCarte();
    const qs = mesQuestions();
    const q = enEdition ? qs.find((x) => x.id === enEdition) : null;
    const v = (x) => echapper(x == null ? "" : x);
    const rayons = [[100, "Ville ou site précis (zone de 100 km)"], [300, "Région (zone de 300 km)"], [700, "Pays ou grande zone (700 km)"]];
    app.innerHTML = `
      ${enteteePage("✏️ Mes questions", "Crée tes propres événements. Ils sont utilisables dans tes listes de partie (page Enseignant), et voyagent avec le lien de la liste.")}
      <div class="carte formulaire-question">
        <h2>${q ? "Modifier la question" : "Nouvelle question"}</h2>
        <label class="champ">Intitulé de l'événement *
          <input class="saisie-nom" id="q-titre" maxlength="${LIMITES_QUESTION.titre}" data-compteur="c-titre" value="${v(q && q.titre)}" placeholder="Ex. Inauguration du pont de mon village">
          <span class="compteur-car" id="c-titre"></span>
        </label>
        <div class="champs-ligne">
          <label class="champ">Personnage (ou réponse « Qui ? ») *
            <input class="saisie-nom" id="q-nom" maxlength="${LIMITES_QUESTION.nom}" value="${v(q && q.personnage.nom)}" placeholder="Ex. Marie Dupont">
          </label>
          <label class="champ">Son rôle
            <input class="saisie-nom" id="q-role" maxlength="${LIMITES_QUESTION.role}" value="${v(q && q.personnage.role)}" placeholder="Ex. Maire du village">
          </label>
        </div>
        <label class="champ">Lieu *
          <input class="saisie-nom" id="q-lieu" maxlength="${LIMITES_QUESTION.lieu}" value="${v(q && q.lieu.nom)}" placeholder="Ex. Saint-Malo">
        </label>
        <p class="aide-champ">👆 Touche la carte pour placer le lieu exact.</p>
        <div id="q-carte" class="mini-carte"></div>
        <label class="champ">Précision attendue
          <select class="saisie-nom" id="q-rayon">${rayons.map(([r, t]) => `<option value="${r}" ${(q ? q.lieu.rayonKm : 300) === r ? "selected" : ""}>${t}</option>`).join("")}</select>
        </label>
        <div class="champs-ligne">
          <label class="champ">Année * <small>(négative = av. J.-C.)</small>
            <input class="saisie-nom" id="q-annee" type="number" value="${v(q && q.annee)}" placeholder="Ex. 1987">
          </label>
          <label class="champ">Marge acceptée (ans)
            <input class="saisie-nom" id="q-marge" type="number" min="0" max="100" value="${v(q ? q.margeErreur : 1)}">
          </label>
        </div>
        <label class="champ">Thème <small>(facultatif)</small>
          <input class="saisie-nom" id="q-theme" maxlength="${LIMITES_QUESTION.theme}" value="${v(q && q.theme !== "Mes questions" ? q.theme : "")}" placeholder="Ex. Histoire de ma ville">
        </label>
        <label class="champ">Explication affichée après la réponse
          <textarea class="saisie-nom" id="q-expl" maxlength="${LIMITES_QUESTION.explication}" data-compteur="c-expl" rows="3" placeholder="Ce que les joueurs doivent retenir">${v(q && q.explication)}</textarea>
          <span class="compteur-car" id="c-expl"></span>
        </label>
        <label class="champ">Image Wikipédia <small>(facultatif : titre exact d'une page Wikipédia en français)</small>
          <span class="champs-ligne">
            <input class="saisie-nom" id="q-image" maxlength="${LIMITES_QUESTION.image}" value="${v(q && q.image)}" placeholder="Ex. Pont du Gard">
            <button class="btn-mini" id="q-verifier" type="button">Vérifier</button>
          </span>
        </label>
        <div id="q-apercu" class="apercu-image"></div>
        <div class="actions-enseignant">
          ${q ? `<button class="btn-mini" id="q-annuler" type="button">Annuler</button>` : ""}
          <button class="btn btn-ajout" id="q-enregistrer" type="button">${q ? "💾 Enregistrer les modifications" : "➕ Ajouter la question"}</button>
        </div>
      </div>
      <h2>Mes questions (${qs.length})</h2>
      <ul class="listes-enregistrees">${qs.map((x) => `
        <li class="carte liste-enregistree">
          <span><b>${formatAnnee(x.annee)}</b> ${echapper(x.titre)}<br><small>${echapper(x.personnage.nom)} · ${echapper(x.lieu.nom)}${x.image ? " · 🖼️" : ""}</small></span>
          <span>
            <button class="btn-mini" data-modifier-q="${v(x.id)}" type="button">✏️ Modifier</button>
            <button class="btn-mini" data-supprimer-q="${v(x.id)}" type="button" aria-label="Supprimer">🗑️</button>
          </span>
        </li>`).join("") || `<li class="vide">Aucune question pour l'instant. Une fois créées, choisis-les dans la page 👩‍🏫 Enseignant pour faire une liste.</li>`}
      </ul>`;
    brancherRetour();

    // Compteurs de caractères (orange à partir de 90 % de la limite)
    app.querySelectorAll("[data-compteur]").forEach((champ) => {
      const maj = () => {
        const c = document.getElementById(champ.dataset.compteur), max = Number(champ.maxLength), n = champ.value.length;
        c.textContent = `${n} / ${max}`;
        c.classList.toggle("presque", n >= max * 0.9);
      };
      champ.addEventListener("input", maj);
      maj();
    });

    // Petite carte pour placer le lieu
    let position = q ? L.latLng(q.lieu.lat, q.lieu.lng) : null;
    miniCarte = L.map("q-carte", { minZoom: 1, maxZoom: 9, zoomControl: true, preferCanvas: true, worldCopyJump: false,
      maxBounds: [[-85, -200], [85, 200]], maxBoundsViscosity: 0.8 }).setView(position || [30, 10], position ? 5 : 1);
    ajouterFondCarte(miniCarte);
    let repere = position ? L.marker(position, { icon: iconePastille("#ce82ff") }).addTo(miniCarte) : null;
    miniCarte.on("click", (ev) => {
      position = ev.latlng.wrap();
      if (repere) repere.setLatLng(position); else repere = L.marker(position, { icon: iconePastille("#ce82ff") }).addTo(miniCarte);
    });
    setTimeout(() => miniCarte && miniCarte.invalidateSize(), 80);

    // Aperçu de l'image Wikipédia
    const apercu = async () => {
      const titre = document.getElementById("q-image").value.trim();
      const zone = document.getElementById("q-apercu");
      if (!titre) { zone.innerHTML = ""; return; }
      zone.innerHTML = "Recherche…";
      const urls = await chargerImages([titre]);
      zone.innerHTML = urls[titre]
        ? `<img src="${echapper(urls[titre])}" alt=""><span>✅ Image trouvée</span>`
        : `<span>❌ Aucune image pour ce titre (vérifie l'orthographe exacte de la page Wikipédia)</span>`;
    };
    document.getElementById("q-verifier").addEventListener("click", apercu);
    if (q && q.image) apercu();

    document.getElementById("q-enregistrer").addEventListener("click", async () => {
      const val = (id) => document.getElementById(id).value.trim();
      // Image : on ne garde que si elle existe vraiment (sinon la manche « Quoi ? » donnerait la réponse)
      const champImage = document.getElementById("q-image");
      if (champImage.value.trim()) {
        const titre = champImage.value.trim();
        const urls = await chargerImages([titre]);
        if (!urls[titre]) { toast("❌ Image introuvable : corrige le titre ou laisse le champ vide"); apercu(); return; }
      }
      const manque = [];
      if (!val("q-titre")) manque.push("l'intitulé");
      if (!val("q-nom")) manque.push("le personnage");
      if (!val("q-lieu")) manque.push("le nom du lieu");
      if (!position) manque.push("le point sur la carte");
      if (val("q-annee") === "" || !Number.isFinite(Number(val("q-annee")))) manque.push("l'année");
      if (manque.length) { toast("Il manque " + manque.join(", ")); return; }
      const nouvelle = questionPropre({
        theme: val("q-theme"), titre: val("q-titre"),
        personnage: { nom: val("q-nom"), role: val("q-role") },
        lieu: { nom: val("q-lieu"), lat: Math.round(position.lat * 1000) / 1000, lng: Math.round(position.lng * 1000) / 1000, rayonKm: Number(val("q-rayon")) },
        annee: Number(val("q-annee")), margeErreur: Number(val("q-marge") || 0),
        image: val("q-image") || undefined, explication: val("q-expl")
      }, q ? q.id : "q" + Date.now().toString(36));
      if (q) qs[qs.indexOf(q)] = nouvelle; else qs.push(nouvelle);
      enregistrer();
      toast(q ? "💾 Question modifiée" : "✅ Question ajoutée");
      afficherMesQuestions();
    });
    const annuler = document.getElementById("q-annuler");
    if (annuler) annuler.addEventListener("click", () => afficherMesQuestions());
    app.querySelectorAll("[data-modifier-q]").forEach((b) => b.addEventListener("click", () => { afficherMesQuestions(b.dataset.modifierQ); window.scrollTo(0, 0); }));
    app.querySelectorAll("[data-supprimer-q]").forEach((b) => b.addEventListener("click", () => {
      const x = qs.find((y) => y.id === b.dataset.supprimerQ);
      if (!x || !confirm(`Supprimer la question « ${x.titre} » ?`)) return;
      qs.splice(qs.indexOf(x), 1);
      // On la retire aussi des listes enregistrées
      sauvegarde.listes.forEach((l) => { l.ids = l.ids.filter((k) => k !== "perso:" + x.id); });
      enregistrer();
      afficherMesQuestions();
    }));
  }

  // ---------- Mode enseignant : composer une liste d'événements ----------
  const selectionEnseignant = new Set();
  function lienListe(nom, ids) {
    // Les questions personnelles sont copiées dans le lien, pour que d'autres puissent les jouer
    const q = mesQuestions().filter((x) => ids.includes("perso:" + x.id));
    return location.href.split("#")[0] + "#liste=" + encodeURIComponent(JSON.stringify(q.length ? { n: nom, i: ids, q } : { n: nom, i: ids }));
  }
  function jouerListe(nom, ids) {
    const packs = packsListes().filter((p) => ids.some((k) => k.startsWith(p.id + ":")));
    demarrerSession(packs, { mode: "liste", ids: new Set(ids), nom });
  }
  function copierLien(nom, ids) {
    const url = lienListe(nom, ids);
    const zone = document.getElementById("zone-lien");
    if (zone) {
      zone.hidden = false;
      zone.innerHTML = `<p>Lien à envoyer aux élèves (il ouvre directement la partie) :</p><input class="saisie-nom saisie-lien" readonly value="${echapper(url)}">`;
      const champ = zone.querySelector("input");
      champ.focus(); champ.select();
    }
    const ok = () => toast("🔗 Lien copié !");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, () => {});
  }
  function afficherEnseignant() {
    const packs = catalogue().concat([packPerso()]);
    app.innerHTML = `
      ${enteteePage("👩‍🏫 Mode enseignant", "Choisis les événements du chapitre étudié, puis lance la partie ou partage-la avec un lien.")}
      <div class="carte outils-enseignant">
        <div class="ligne-filtres">
          <select id="filtre-theme" class="saisie-nom">
            <option value="">Tous les thèmes</option>
            ${packs.map((p) => `<option value="${echapper(p.id)}">${p.icone} ${echapper(p.titre)}</option>`).join("")}
          </select>
          <input id="filtre-texte" class="saisie-nom" placeholder="Rechercher (mot, personnage, lieu, année…)">
        </div>
        <ul class="liste-enseignant" id="liste-enseignant"></ul>
        <div class="ligne-ajout">
          <input id="nom-liste" class="saisie-nom" maxlength="40" placeholder="Nom de la liste (ex. 3e — Guerre froide)">
        </div>
        <div class="actions-enseignant">
          <span class="compteur-selection" id="compteur-selection"></span>
          <button class="btn-mini" id="btn-tout-decocher" type="button">Tout décocher</button>
          <button class="btn-mini" id="btn-enregistrer-liste" type="button">💾 Enregistrer</button>
          <button class="btn-mini" id="btn-lien-liste" type="button">🔗 Copier le lien</button>
          <button class="btn btn-ajout" id="btn-jouer-liste" type="button">▶ Jouer</button>
        </div>
        <div class="zone-lien" id="zone-lien" hidden></div>
      </div>
      <h2>Listes enregistrées</h2>
      <ul class="listes-enregistrees" id="listes-enregistrees"></ul>`;
    brancherRetour();

    const tous = [];
    packs.forEach((pack) => evenementsDe(pack).forEach((e, i) => tous.push({ pack, e, cle: pack.id + ":" + idEvt(e, i) })));
    tous.sort((a, b) => a.e.annee - b.e.annee);
    const majCompteur = () => {
      const n = selectionEnseignant.size;
      document.getElementById("compteur-selection").textContent = `${n} événement${n > 1 ? "s" : ""} choisi${n > 1 ? "s" : ""}`;
      document.getElementById("btn-jouer-liste").disabled = !n;
    };
    const niveauTexte = { facile: "F", moyen: "M", difficile: "D" };
    const rendreListe = () => {
      const theme = document.getElementById("filtre-theme").value;
      const q = normaliser(document.getElementById("filtre-texte").value);
      const visibles = tous.filter((x) => (!theme || x.pack.id === theme) &&
        (!q || normaliser([x.e.titre, x.e.personnage.nom, x.e.lieu.nom, x.e.annee, x.e.theme].join(" ")).includes(q)));
      document.getElementById("liste-enseignant").innerHTML = visibles.slice(0, 300).map((x) => `
        <li><label>
          <input type="checkbox" data-cle="${echapper(x.cle)}" ${selectionEnseignant.has(x.cle) ? "checked" : ""}>
          <b class="ens-annee">${formatAnnee(x.e.annee)}</b>
          <span class="ens-titre">${echapper(x.e.titre)}<small>${x.pack.icone} ${echapper(x.e.personnage.nom)} · ${echapper(x.e.lieu.nom)} · niveau ${niveauTexte[x.e.niveau || "moyen"]}</small></span>
        </label></li>`).join("") || `<li class="vide">Aucun événement trouvé</li>`;
      document.querySelectorAll("#liste-enseignant [data-cle]").forEach((c) => c.addEventListener("change", () => {
        if (c.checked) selectionEnseignant.add(c.dataset.cle); else selectionEnseignant.delete(c.dataset.cle);
        majCompteur();
      }));
    };
    const rendreListesEnregistrees = () => {
      document.getElementById("listes-enregistrees").innerHTML = sauvegarde.listes.map((l, i) => `
        <li class="carte liste-enregistree">
          <span><b>${echapper(l.nom)}</b> <small>${l.ids.length} événements</small></span>
          <span>
            <button class="btn-mini" data-jouer-liste="${i}" type="button">▶ Jouer</button>
            <button class="btn-mini" data-modifier-liste="${i}" type="button">✏️ Modifier</button>
            <button class="btn-mini" data-lien-liste="${i}" type="button">🔗 Lien</button>
            <button class="btn-mini" data-supprimer-liste="${i}" type="button" aria-label="Supprimer">🗑️</button>
          </span>
        </li>`).join("") || `<li class="vide">Aucune liste enregistrée pour l'instant.</li>`;
      document.querySelectorAll("[data-jouer-liste]").forEach((b) => b.addEventListener("click", () => {
        const l = sauvegarde.listes[b.dataset.jouerListe]; jouerListe(l.nom, l.ids);
      }));
      document.querySelectorAll("[data-lien-liste]").forEach((b) => b.addEventListener("click", () => {
        const l = sauvegarde.listes[b.dataset.lienListe]; copierLien(l.nom, l.ids);
      }));
      document.querySelectorAll("[data-modifier-liste]").forEach((b) => b.addEventListener("click", () => {
        const l = sauvegarde.listes[b.dataset.modifierListe];
        selectionEnseignant.clear(); l.ids.forEach((k) => selectionEnseignant.add(k));
        document.getElementById("nom-liste").value = l.nom;
        rendreListe(); majCompteur(); window.scrollTo(0, 0);
      }));
      document.querySelectorAll("[data-supprimer-liste]").forEach((b) => b.addEventListener("click", () => {
        if (!confirm(`Supprimer la liste « ${sauvegarde.listes[b.dataset.supprimerListe].nom} » ?`)) return;
        sauvegarde.listes.splice(Number(b.dataset.supprimerListe), 1);
        enregistrer(); rendreListesEnregistrees();
      }));
    };
    const nomListe = () => document.getElementById("nom-liste").value.trim() || "Liste de l'enseignant";
    document.getElementById("filtre-theme").addEventListener("change", rendreListe);
    document.getElementById("filtre-texte").addEventListener("input", rendreListe);
    document.getElementById("btn-tout-decocher").addEventListener("click", () => { selectionEnseignant.clear(); rendreListe(); majCompteur(); });
    document.getElementById("btn-jouer-liste").addEventListener("click", () => { if (selectionEnseignant.size) jouerListe(nomListe(), [...selectionEnseignant]); });
    document.getElementById("btn-lien-liste").addEventListener("click", () => {
      if (!selectionEnseignant.size) { toast("Choisis d'abord des événements"); return; }
      copierLien(nomListe(), [...selectionEnseignant]);
    });
    document.getElementById("btn-enregistrer-liste").addEventListener("click", () => {
      if (!selectionEnseignant.size) { toast("Choisis d'abord des événements"); return; }
      const nom = nomListe();
      const existante = sauvegarde.listes.find((l) => l.nom === nom);
      if (existante) existante.ids = [...selectionEnseignant];
      else sauvegarde.listes.push({ nom, ids: [...selectionEnseignant] });
      enregistrer(); rendreListesEnregistrees(); toast("💾 Liste enregistrée");
    });
    rendreListe(); majCompteur(); rendreListesEnregistrees();
  }
  /** Ouvre directement une partie si l'adresse contient une liste (#liste=…), envoyée par un enseignant. */
  function lireListeDansLien() {
    const m = location.hash.match(/^#liste=(.+)$/);
    if (!m) return false;
    try {
      const d = JSON.parse(decodeURIComponent(m[1]));
      try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { location.hash = ""; }
      let ids = Array.isArray(d.i) ? d.i.map(String) : [];
      // Questions personnelles de l'auteur de la liste : jouables, mais pas ajoutées à « Mes questions »
      if (Array.isArray(d.q) && d.q.length) {
        packInvite = { id: "invite", titre: "Questions de la liste", icone: "✏️", evenements: d.q.slice(0, 100).map((q) => questionPropre(q)) };
        ids = ids.map((k) => (k.startsWith("perso:") ? "invite:" + k.slice(6) : k));
      }
      if (ids.length) { jouerListe(String(d.n || "Liste de l'enseignant").slice(0, 60), ids); return true; }
    } catch (e) { /* lien abîmé : on ouvre l'accueil */ }
    return false;
  }

  // ---------- Installation de l'application (PWA) ----------
  let invitationInstallation = null;
  window.addEventListener("beforeinstallprompt", (ev) => { ev.preventDefault(); invitationInstallation = ev; });
  window.addEventListener("appinstalled", () => { invitationInstallation = null; toast("📲 Repères est installé !"); });
  function htmlInstallation() {
    const installee = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    if (installee) return `<p>✅ Repères est installé sur cet appareil.</p>`;
    if (!location.protocol.startsWith("http")) {
      return `<p>📲 L'installation sera possible une fois le jeu mis en ligne (voir <code>en-ligne/guide-mise-en-ligne.md</code>).</p>`;
    }
    const iphone = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return `
      ${invitationInstallation ? `<button class="btn btn-ajout" id="btn-installer" type="button">📲 Installer l'application</button>` : ""}
      <ul class="aide-installation">
        ${iphone ? `<li><b>iPhone / iPad</b> : dans <b>Safari</b>, touche <b>Partager</b> ⬆️ puis <b>« Sur l'écran d'accueil »</b>.</li>`
                 : `<li><b>Android</b> : dans Chrome, touche le menu <b>⋮</b> puis <b>« Installer l'application »</b> (ou « Ajouter à l'écran d'accueil »).</li>
                    <li><b>iPhone / iPad</b> : dans <b>Safari</b>, touche <b>Partager</b> ⬆️ puis <b>« Sur l'écran d'accueil »</b>.</li>`}
      </ul>
      <p class="aide-champ">Une fois installé, Repères s'ouvre en plein écran depuis son icône et fonctionne en grande partie sans connexion.</p>`;
  }

  // ---------- Réglages ----------
  function afficherReglages() {
    const r = sauvegarde.reglages;
    if (r.sons == null) r.sons = true;
    const choix = (groupe, valeur, emoji, libelle) => `
      <button class="carte-choix choix-reglage ${String(r[groupe]) === String(valeur) ? "choisi" : ""}" data-groupe="${groupe}" data-valeur="${valeur}" type="button">
        <span class="choix-emoji">${emoji}</span><span class="choix-titre">${libelle}</span></button>`;
    app.innerHTML = `
      ${enteteePage("⚙️ Réglages")}
      <h2 class="titre-section">Affichage</h2>
      <div class="grille-niveaux">${choix("theme", "auto", "🌓", "Automatique")}${choix("theme", "clair", "☀️", "Clair")}${choix("theme", "sombre", "🌙", "Sombre")}</div>
      <h2 class="titre-section">Taille du texte</h2>
      <div class="grille-niveaux grille-2">${choix("grand", "false", "🔤", "Normale")}${choix("grand", "true", "🔠", "Grande")}</div>
      <h2 class="titre-section">Sons et vibrations</h2>
      <div class="grille-niveaux grille-2">${choix("sons", "true", "🔊", "Activés")}${choix("sons", "false", "🔇", "Coupés")}</div>
      <h2 class="titre-section">Aide</h2>
      <div class="carte"><button class="btn btn-secondaire" id="btn-revoir-tuto" type="button">🎓 Revoir le tutoriel à la prochaine partie</button></div>
      <h2 class="titre-section">Créer</h2>
      <div class="grille-niveaux grille-2">
        <button class="carte-choix" data-outil="questions" type="button"><span class="choix-emoji">✏️</span><span class="choix-titre">Mes questions</span></button>
        <button class="carte-choix" data-outil="enseignant" type="button"><span class="choix-emoji">👩‍🏫</span><span class="choix-titre">Enseignant</span></button>
      </div>
      <h2 class="titre-section">Installer sur ton téléphone</h2>
      <div class="carte installation">${htmlInstallation()}</div>
      <div style="text-align:center;margin-top:28px"><button class="btn-lien" id="btn-reset" type="button">Réinitialiser ma progression</button></div>`;
    brancherRetour();
    app.querySelectorAll("[data-outil]").forEach((b) => b.addEventListener("click", () => ouvrirPage(b.dataset.outil)));
    document.getElementById("btn-revoir-tuto").addEventListener("click", () => {
      profilActif().tutoFait = false;
      enregistrer();
      toast("🎓 Le tutoriel s'affichera à ta prochaine partie");
    });
    const btnInstaller = document.getElementById("btn-installer");
    if (btnInstaller) btnInstaller.addEventListener("click", async () => {
      if (!invitationInstallation) return;
      invitationInstallation.prompt();
      await invitationInstallation.userChoice.catch(() => null);
      invitationInstallation = null;
      afficherReglages();
    });
    app.querySelectorAll("[data-groupe]").forEach((b) => b.addEventListener("click", () => {
      r[b.dataset.groupe] = ["grand", "sons"].includes(b.dataset.groupe) ? b.dataset.valeur === "true" : b.dataset.valeur;
      enregistrer(); appliquerReglages(); son("clic"); afficherReglages();
    }));
    document.getElementById("btn-reset").addEventListener("click", () => {
      if (confirm("Effacer toute ta progression (points, badges, fiches) ?")) {
        profilActif().packs = {}; profilActif().defis = {};
        enregistrer(); toast("Progression réinitialisée"); afficherAccueil();
      }
    });
  }

  // ---------- Démarrage ----------
  document.getElementById("btn-home").addEventListener("click", afficherAccueil);
  if (typeof L === "undefined") {
    app.innerHTML = `<p class="vide">⚠️ Leaflet n'a pas pu être chargé. Vérifie ta connexion Internet.</p>`;
    return;
  }
  appliquerReglages();
  if (!lireListeDansLien() && !lireDuelDansLien() && !lireJourDansLien()) afficherAccueil();
  // Lien de défi ouvert alors que le jeu est déjà lancé
  window.addEventListener("hashchange", () => { if (location.hash) lireListeDansLien() || lireDuelDansLien() || lireJourDansLien(); });
})();

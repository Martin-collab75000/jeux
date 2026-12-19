/* =========================================================
   Liste des jeux de la page commune (jeux.html).
   Pour ajouter un jeu : mets-le dans son dossier, puis copie un bloc { … } ci-dessous.
     nom, question : textes affichés        lien   : page du jeu
     fond, encre   : couleurs de la carte   police : police du titre
     dessin        : petit dessin SVG (100 x 100)
     cle, score    : (facultatif) sauvegarde du jeu et texte du record
     fait          : (facultatif) vrai si le défi du jour est déjà joué
   ========================================================= */
const JEUX = [
  {
    nom: "Repères", question: "Qui ? Où ? Quand ?", lien: "index.html",
    fond: "#bfe3f7", encre: "#17384a", police: "Nunito",
    dessin: `<path fill="#58a61c" d="M4 30Q20 8 44 16T88 12Q104 30 86 44T52 52Q30 60 16 50T4 30z"/><path fill="#f2b84b" d="M30 66Q48 56 62 66T58 92Q42 102 32 88T30 66z"/><path fill="#e8443a" stroke="#fff" stroke-width="4" d="M62 70C50 54 44 46 44 36a18 18 0 0 1 36 0c0 10-6 18-18 34z"/><circle cx="62" cy="36" r="7" fill="#fff"/>`,
    cle: "reperes.progression.v2",
    score: (s) => { const p = s.profils && s.profils[s.joueur]; const t = p ? Object.values(p.packs || {}).reduce((n, x) => n + (x.points || 0), 0) : 0; return t ? `${t.toLocaleString("fr-FR")} points` : ""; },
    fait: (s, jour) => { const p = s.profils && s.profils[s.joueur]; return !!p && Object.keys(p.defis || {}).some((k) => k.startsWith(jour)); }
  },
  {
    nom: "Pas encore !", question: "Déjà arrivé, ou pas encore ?", lien: "pas-encore/index.html",
    fond: "linear-gradient(#1b1440, #5a3fa8)", encre: "#ffffff", police: "Bricolage Grotesque",
    dessin: `<g fill="none" stroke-linecap="round" stroke-width="7"><path stroke="#ffd166" d="M50 8a42 42 0 1 1-38 24"/><path stroke="#7ce0d3" d="M50 24a26 26 0 1 1-25 19"/></g><path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M50 38v13l9 6"/>`,
    cle: "pas-encore.v1",
    score: (s) => s.record ? `Record ${s.record.toLocaleString("fr-FR")}` : "",
    fait: (s, jour) => !!s.jour && s.jour.cle === jour
  },
  {
    nom: "T'es cap ?", question: "Dans quelle direction ?", lien: "tes-cap/index.html",
    fond: "#ffcc00", encre: "#17181c", police: "Archivo",
    dessin: `<g transform="translate(50 50) rotate(52) scale(1.9)"><path fill="#17181c" d="M0-24C3-24 4-19 4-14L4-6 23 6 23 11 4 6 3 16 9 21 9 24 0 22-9 24-9 21-3 16-4 6-23 11-23 6-4-6-4-14C-4-19-3-24 0-24Z"/></g>`,
    cle: "tes-cap.v1",
    score: (s) => s.record ? `Record ${s.record} escale${s.record > 1 ? "s" : ""}` : "",
    fait: (s, jour) => !!s.jour && s.jour.cle === jour
  }
];

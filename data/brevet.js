// Thème « Des pyramides à nos jours ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_BREVET = {
  id: "brevet",
  titre: "Des pyramides à nos jours",
  description: "Toute l'histoire : Antiquité, Moyen Âge, révolutions, guerres mondiales, monde actuel.",
  icone: "🏺",
  evenements: [
    {
      id: "narmer", theme: "Antiquité", niveau: "moyen",
      titre: "Un roi réunit la Haute et la Basse-Égypte en un seul royaume",
      personnage: { nom: "Narmer", role: "Premier pharaon d'Égypte" },
      lieu: { nom: "Hiérakonpolis (Égypte)", lat: 25.09, lng: 32.78, rayonKm: 300 },
      annee: -3100, margeErreur: 100,
      image: "Palette de Narmer",
      imageNom: "La palette de Narmer",
      explication: "Vers 3100 av. J.-C., Narmer unifie la Haute et la Basse-Égypte. Il est souvent considéré comme le premier pharaon. Une palette sculptée le montre portant les deux couronnes."
    },
    {
      id: "hammurabi", theme: "Antiquité", niveau: "moyen",
      titre: "Un roi fait graver sur une stèle l'un des plus anciens recueils de lois",
      personnage: { nom: "Hammurabi", role: "Roi de Babylone" },
      lieu: { nom: "Babylone (Irak)", lat: 32.54, lng: 44.42, rayonKm: 300 },
      annee: -1750, margeErreur: 30,
      image: "Code de Hammurabi",
      imageNom: "La stèle du code de Hammurabi",
      explication: "Vers 1750 av. J.-C., Hammurabi, roi de Babylone, fait graver 282 lois sur une grande stèle de basalte, aujourd'hui au Louvre. On y trouve le principe « œil pour œil, dent pour dent »."
    },
    {
      id: "vercingetorix", theme: "Antiquité", niveau: "facile",
      titre: "Le chef gaulois se rend à Jules César après un long siège",
      titreFacile: "Le chef des Gaulois se rend à Jules César",
      personnage: { nom: "Vercingétorix", role: "Chef gaulois des Arvernes" },
      lieu: { nom: "Alésia (Bourgogne)", lat: 47.54, lng: 4.5, rayonKm: 100 },
      annee: -52, margeErreur: 1,
      image: "Siège d'Alésia",
      explication: "En 52 av. J.-C., Vercingétorix, qui avait uni les Gaulois contre Rome, est assiégé à Alésia par Jules César. Il se rend : la Gaule devient romaine."
    },
    {
      id: "charlemagne", theme: "Moyen Âge", niveau: "facile",
      titre: "Le roi des Francs est couronné empereur par le pape",
      titreFacile: "Le roi des Francs devient empereur",
      personnage: { nom: "Charlemagne", role: "Roi des Francs" },
      lieu: { nom: "Rome", lat: 41.902, lng: 12.454, rayonKm: 200 },
      annee: 800, margeErreur: 0,
      explication: "Le jour de Noël de l'an 800, le pape couronne Charlemagne empereur à Rome. Il règne sur une grande partie de l'Europe de l'Ouest et développe les écoles."
    },
    {
      id: "hastings", theme: "Moyen Âge", niveau: "moyen",
      titre: "Un duc normand conquiert l'Angleterre",
      personnage: { nom: "Guillaume le Conquérant", role: "Duc de Normandie" },
      lieu: { nom: "Hastings (Angleterre)", lat: 50.91, lng: 0.49, rayonKm: 100 },
      annee: 1066, margeErreur: 1,
      image: "Tapisserie de Bayeux",
      explication: "En 1066, Guillaume, duc de Normandie, bat le roi anglais Harold à Hastings et devient roi d'Angleterre. La tapisserie de Bayeux raconte cette conquête."
    },
    {
      id: "jeanne-arc", theme: "Moyen Âge", niveau: "facile",
      titre: "Une jeune paysanne délivre une ville assiégée par les Anglais",
      titreFacile: "Une jeune fille de 17 ans chasse les Anglais d'une ville",
      personnage: { nom: "Jeanne d'Arc", role: "Jeune paysanne devenue chef de guerre" },
      lieu: { nom: "Orléans", lat: 47.902, lng: 1.909, rayonKm: 100 },
      annee: 1429, margeErreur: 0,
      explication: "En 1429, pendant la guerre de Cent Ans, Jeanne d'Arc délivre Orléans assiégée par les Anglais, puis fait sacrer Charles VII à Reims. Elle est brûlée à Rouen en 1431."
    },
    {
      id: "independance-usa", theme: "Révolution et Empire", niveau: "moyen",
      titre: "Déclaration d'indépendance des treize colonies d'Amérique",
      personnage: { nom: "Thomas Jefferson", role: "Rédacteur de la Déclaration d'indépendance" },
      lieu: { nom: "Philadelphie", lat: 39.95, lng: -75.15, rayonKm: 300 },
      annee: 1776, margeErreur: 0,
      vuDailleurs: "Pourtant, l'esclavage reste légal et les Amérindiens sont exclus : cette égalité ne concerne alors que les hommes blancs.",
      image: "Déclaration d'indépendance des États-Unis",
      explication: "Le 4 juillet 1776, les treize colonies britanniques d'Amérique proclament leur indépendance à Philadelphie. Rédigée par Thomas Jefferson, la Déclaration affirme que tous les hommes naissent égaux."
    },
    {
      id: "execution-roi", theme: "Révolution et Empire", niveau: "facile",
      titre: "Le roi est guillotiné sur la place de la Révolution",
      titreFacile: "Le roi de France est guillotiné pendant la Révolution",
      personnage: { nom: "Louis XVI", role: "Roi de France" },
      lieu: { nom: "Paris (place de la Concorde)", lat: 48.865, lng: 2.321, rayonKm: 100 },
      annee: 1793, margeErreur: 1,
      image: "Exécution de Louis XVI",
      explication: "Après la proclamation de la République (septembre 1792), Louis XVI est jugé pour trahison et guillotiné le 21 janvier 1793 à Paris."
    },
    {
      id: "sacre-napoleon", theme: "Révolution et Empire", niveau: "facile",
      titre: "Un général devenu empereur se couronne lui-même",
      titreFacile: "Un général devient empereur des Français",
      personnage: { nom: "Napoléon Bonaparte", role: "Empereur des Français" },
      lieu: { nom: "Paris (Notre-Dame)", lat: 48.853, lng: 2.35, rayonKm: 100 },
      annee: 1804, margeErreur: 1,
      image: "Le Sacre de Napoléon",
      explication: "Le 2 décembre 1804, Napoléon est sacré empereur à Notre-Dame de Paris. Il conserve des acquis de la Révolution (Code civil) mais gouverne en maître absolu."
    },
    {
      id: "waterloo", theme: "Révolution et Empire", niveau: "moyen",
      titre: "La défaite finale de l'armée de Napoléon",
      personnage: { nom: "Duc de Wellington", role: "Général britannique" },
      lieu: { nom: "Waterloo (Belgique)", lat: 50.68, lng: 4.41, rayonKm: 100 },
      annee: 1815, margeErreur: 0,
      image: "Bataille de Waterloo",
      explication: "Le 18 juin 1815, Napoléon est battu à Waterloo par les Britanniques de Wellington et les Prussiens. Exilé à Sainte-Hélène, il ne reviendra plus. Le congrès de Vienne redessine l'Europe."
    },
    {
      id: "congres-vienne", theme: "Révolution et Empire", niveau: "difficile",
      titre: "Après la chute de Napoléon, un congrès redessine les frontières de l'Europe",
      personnage: { nom: "Klemens von Metternich", role: "Chancelier autrichien", wiki: "Klemens Wenzel von Metternich" },
      lieu: { nom: "Vienne (Autriche)", lat: 48.208, lng: 16.373, rayonKm: 150 },
      annee: 1815, margeErreur: 0,
      explication: "Le congrès de Vienne (1814-1815), dirigé par Metternich, redessine la carte de l'Europe après Napoléon et restaure les monarchies."
    },
    {
      id: "cesar", theme: "Antiquité", niveau: "facile",
      titre: "Le général le plus puissant de Rome est assassiné en plein Sénat",
      titreFacile: "Le chef le plus puissant de Rome est assassiné par des sénateurs",
      personnage: { nom: "Jules César", role: "Général et dictateur romain" },
      lieu: { nom: "Rome", lat: 41.895, lng: 12.473, rayonKm: 200 },
      annee: -44, margeErreur: 1,
      image: "Assassinat de Jules César",
      explication: "Le 15 mars 44 av. J.-C. (les « ides de mars »), Jules César est poignardé par des sénateurs, dont Brutus, qui l'accusent de vouloir devenir roi. Son fils adoptif Octave deviendra le premier empereur, Auguste."
    },
    {
      id: "hannibal", theme: "Antiquité", niveau: "moyen",
      titre: "Un général carthaginois franchit les Alpes avec des éléphants pour attaquer Rome",
      personnage: { nom: "Hannibal", role: "Général carthaginois" },
      lieu: { nom: "Les Alpes", lat: 45.2, lng: 6.9, rayonKm: 300 },
      annee: -218, margeErreur: 2,
      explication: "En 218 av. J.-C., Hannibal, parti de Carthage (Tunisie actuelle), traverse les Pyrénées puis les Alpes avec son armée et des éléphants pour attaquer Rome. Il remporte de grandes victoires mais ne prend pas la ville."
    },
    {
      id: "alexandre", theme: "Antiquité", niveau: "moyen",
      titre: "Un jeune roi conquérant fonde en Égypte une ville qui portera son nom",
      personnage: { nom: "Alexandre le Grand", role: "Roi de Macédoine" },
      lieu: { nom: "Alexandrie (Égypte)", lat: 31.2, lng: 29.92, rayonKm: 200 },
      annee: -331, margeErreur: 2,
      explication: "En 331 av. J.-C., Alexandre le Grand fonde Alexandrie, célèbre ensuite pour son phare et sa bibliothèque. Son empire s'étend de la Grèce jusqu'à l'Inde."
    },
    {
      id: "spartacus", theme: "Antiquité", niveau: "difficile",
      titre: "Un gladiateur mène une immense révolte d'esclaves contre Rome",
      personnage: { nom: "Spartacus", role: "Gladiateur" },
      lieu: { nom: "Capoue (Italie)", lat: 41.08, lng: 14.25, rayonKm: 200 },
      annee: -73, margeErreur: 2,
      explication: "En 73 av. J.-C., Spartacus s'évade d'une école de gladiateurs de Capoue. Des dizaines de milliers d'esclaves le rejoignent. La révolte est écrasée en 71 av. J.-C."
    },
    {
      id: "clovis", theme: "Moyen Âge", niveau: "facile",
      titre: "Le roi des Francs se fait baptiser et devient chrétien",
      titreFacile: "Le premier grand roi des Francs devient chrétien",
      personnage: { nom: "Clovis", role: "Roi des Francs" },
      lieu: { nom: "Reims", lat: 49.254, lng: 4.034, rayonKm: 100 },
      annee: 496, margeErreur: 5,
      explication: "Vers 496 (la date exacte est discutée), Clovis est baptisé à Reims par l'évêque Remi. Il obtient ainsi le soutien de l'Église ; Reims deviendra la ville du sacre des rois de France."
    },
    {
      id: "mahomet", theme: "Moyen Âge", niveau: "moyen",
      titre: "Le prophète de l'islam quitte La Mecque pour Médine : l'an 1 du calendrier musulman",
      personnage: { nom: "Mahomet", role: "Prophète de l'islam" },
      lieu: { nom: "Médine (Arabie)", lat: 24.47, lng: 39.61, rayonKm: 300 },
      annee: 622, margeErreur: 1,
      explication: "En 622, Mahomet quitte La Mecque pour Médine : c'est l'Hégire, point de départ du calendrier musulman. À sa mort en 632, l'islam s'est étendu à toute l'Arabie."
    },
    {
      id: "hugues-capet", theme: "Moyen Âge", niveau: "difficile",
      titre: "Élection d'un roi qui fonde une dynastie de plus de 800 ans",
      personnage: { nom: "Hugues Capet", role: "Duc des Francs" },
      lieu: { nom: "Senlis", lat: 49.207, lng: 2.586, rayonKm: 100 },
      annee: 987, margeErreur: 1,
      explication: "En 987, Hugues Capet est élu roi à Senlis. Ses descendants, les Capétiens (puis les Valois et les Bourbons), régneront sur la France jusqu'en 1848."
    },
    {
      id: "bouvines", theme: "Moyen Âge", niveau: "difficile",
      titre: "Un roi de France bat une coalition menée par l'empereur germanique",
      personnage: { nom: "Philippe Auguste", role: "Roi de France" },
      lieu: { nom: "Bouvines (près de Lille)", lat: 50.58, lng: 3.18, rayonKm: 100 },
      annee: 1214, margeErreur: 1,
      explication: "Le 27 juillet 1214, Philippe Auguste bat à Bouvines l'empereur germanique et ses alliés. Cette victoire renforce beaucoup le pouvoir du roi de France."
    },
    {
      id: "saint-louis", theme: "Moyen Âge", niveau: "difficile",
      titre: "Un roi très pieux part en croisade depuis un port qu'il a fait construire",
      personnage: { nom: "Louis IX (Saint Louis)", role: "Roi de France" },
      lieu: { nom: "Aigues-Mortes", lat: 43.567, lng: 4.191, rayonKm: 100 },
      annee: 1248, margeErreur: 2,
      explication: "En 1248, Louis IX part en croisade depuis Aigues-Mortes, port qu'il a fait bâtir. Réputé pour sa justice et sa foi, il est proclamé saint après sa mort."
    },
    {
      id: "marignan", theme: "Renaissance et Temps modernes", niveau: "facile",
      titre: "Un jeune roi remporte une célèbre victoire en Italie, une date à retenir",
      titreFacile: "Une victoire en Italie : la date la plus connue de l'histoire de France",
      personnage: { nom: "François Ier", role: "Roi de France", wiki: "François Ier (roi de France)" },
      lieu: { nom: "Marignan (près de Milan)", lat: 45.37, lng: 9.33, rayonKm: 200 },
      annee: 1515, margeErreur: 0,
      image: "Bataille de Marignan",
      explication: "En 1515, le jeune roi François Ier bat les Suisses à Marignan, près de Milan. Passionné par la Renaissance italienne, il invite ensuite Léonard de Vinci en France."
    },
    {
      id: "luther", theme: "Renaissance et Temps modernes", niveau: "moyen",
      titre: "Un moine affiche 95 thèses contre l'Église : c'est le début de la Réforme",
      personnage: { nom: "Martin Luther", role: "Moine allemand" },
      lieu: { nom: "Wittenberg (Allemagne)", lat: 51.87, lng: 12.65, rayonKm: 200 },
      annee: 1517, margeErreur: 1,
      explication: "En 1517, Martin Luther critique la vente des indulgences dans ses 95 thèses. Excommunié, il est à l'origine du protestantisme."
    },
    {
      id: "elisabeth", theme: "Renaissance et Temps modernes", niveau: "moyen",
      titre: "La flotte anglaise repousse l'« Invincible Armada » espagnole",
      personnage: { nom: "Élisabeth Ire", role: "Reine d'Angleterre", wiki: "Élisabeth Ire (reine d'Angleterre)" },
      lieu: { nom: "La Manche (au large de Gravelines)", lat: 51.05, lng: 2.0, rayonKm: 200 },
      annee: 1588, margeErreur: 1,
      image: "Invincible Armada",
      explication: "En 1588, le roi d'Espagne envoie l'« Invincible Armada » envahir l'Angleterre d'Élisabeth Ire. Battue dans la Manche puis dispersée par les tempêtes, la flotte espagnole est détruite."
    },
    {
      id: "henri-iv", theme: "Renaissance et Temps modernes", niveau: "facile",
      titre: "Un roi signe un édit qui accorde la liberté de culte aux protestants",
      titreFacile: "Un roi fait la paix entre catholiques et protestants",
      personnage: { nom: "Henri IV", role: "Roi de France et de Navarre", wiki: "Henri IV (roi de France)" },
      lieu: { nom: "Nantes", lat: 47.218, lng: -1.554, rayonKm: 150 },
      annee: 1598, margeErreur: 1,
      explication: "En 1598, Henri IV signe l'édit de Nantes : après des décennies de guerres de Religion, les protestants obtiennent la liberté de culte. Henri IV est assassiné en 1610."
    },
    {
      id: "louis-xiv-pouvoir", theme: "Renaissance et Temps modernes", niveau: "facile",
      titre: "À la mort de son ministre, le jeune roi décide de gouverner seul",
      titreFacile: "Le Roi-Soleil décide de gouverner tout seul",
      personnage: { nom: "Louis XIV", role: "Roi de France" },
      lieu: { nom: "Vincennes (près de Paris)", lat: 48.843, lng: 2.435, rayonKm: 100 },
      annee: 1661, margeErreur: 1,
      explication: "En 1661, à la mort du cardinal Mazarin à Vincennes, Louis XIV, 22 ans, annonce qu'il gouvernera seul : c'est le début de la monarchie absolue du « Roi-Soleil »."
    },
    {
      id: "pierre-le-grand", theme: "Renaissance et Temps modernes", niveau: "moyen",
      titre: "Un tsar fonde une nouvelle capitale ouverte sur la mer Baltique",
      personnage: { nom: "Pierre le Grand", role: "Tsar de Russie", wiki: "Pierre Ier le Grand" },
      lieu: { nom: "Saint-Pétersbourg", lat: 59.95, lng: 30.32, rayonKm: 200 },
      annee: 1703, margeErreur: 1,
      explication: "En 1703, Pierre le Grand fonde Saint-Pétersbourg sur la Baltique pour ouvrir la Russie vers l'Europe. La ville devient la capitale en 1712."
    },
    {
      id: "washington", theme: "Révolution et Empire", niveau: "moyen",
      titre: "Le héros de l'indépendance devient le premier président des États-Unis",
      personnage: { nom: "George Washington", role: "Général américain" },
      lieu: { nom: "New York", lat: 40.707, lng: -74.011, rayonKm: 200 },
      annee: 1789, margeErreur: 0,
      explication: "En 1789, George Washington, chef de l'armée pendant la guerre d'indépendance, devient à New York le premier président des États-Unis."
    },
    {
      id: "olympe-de-gouges", theme: "Révolution et Empire", niveau: "difficile",
      titre: "Une femme rédige une Déclaration des droits de la femme et de la citoyenne",
      personnage: { nom: "Olympe de Gouges", role: "Femme de lettres" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1791, margeErreur: 1,
      explication: "En 1791, Olympe de Gouges réclame l'égalité entre hommes et femmes dans sa Déclaration des droits de la femme et de la citoyenne. Elle est guillotinée en 1793."
    },
    {
      id: "robespierre", theme: "Révolution et Empire", niveau: "moyen",
      titre: "La Terreur : un révolutionnaire fait guillotiner les « ennemis de la Révolution »",
      personnage: { nom: "Maximilien de Robespierre", role: "Député révolutionnaire" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1793, margeErreur: 1,
      explication: "En 1793-1794, sous la Terreur, Robespierre et le Comité de salut public font exécuter des milliers de suspects. Il est lui-même guillotiné en juillet 1794."
    },
    {
      id: "toussaint-louverture", theme: "Révolution et Empire", niveau: "difficile",
      titre: "Un ancien esclave prend la tête de la révolution de Saint-Domingue",
      personnage: { nom: "Toussaint Louverture", role: "Chef de la révolution haïtienne" },
      lieu: { nom: "Saint-Domingue (Haïti)", lat: 19.0, lng: -72.3, rayonKm: 300 },
      annee: 1801, margeErreur: 2,
      explication: "Ancien esclave, Toussaint Louverture dirige la révolte des esclaves de Saint-Domingue et fait adopter une constitution en 1801. Arrêté sur ordre de Napoléon, il meurt en France en 1803 ; Haïti devient indépendante en 1804."
    },
    {
      id: "moctezuma", theme: "Renaissance et Temps modernes", niveau: "moyen",
      titre: "L'empereur aztèque accueille dans sa capitale des étrangers venus de la mer",
      personnage: { nom: "Moctezuma II", role: "Empereur aztèque" },
      lieu: { nom: "Tenochtitlan (Mexico)", lat: 19.433, lng: -99.133, rayonKm: 400 },
      annee: 1519, margeErreur: 1,
      explication: "En novembre 1519, Moctezuma II reçoit Hernán Cortés à Tenochtitlan, une ville de 200 000 habitants bâtie sur un lac. Retenu prisonnier, il meurt en 1520 ; la ville est détruite en 1521."
    },
    {
      id: "atahualpa", theme: "Renaissance et Temps modernes", niveau: "facile",
      titre: "Le dernier empereur inca est capturé par des conquistadors espagnols",
      titreFacile: "Le dernier empereur des Incas est fait prisonnier par les Espagnols",
      personnage: { nom: "Atahualpa", role: "Empereur inca" },
      lieu: { nom: "Cajamarca (Pérou)", lat: -7.16, lng: -78.51, rayonKm: 300 },
      annee: 1532, margeErreur: 1,
      explication: "En novembre 1532, à Cajamarca, Atahualpa est capturé par Francisco Pizarro et quelques centaines d'Espagnols. Malgré une énorme rançon en or, il est exécuté en 1533 : l'Empire inca s'effondre."
    },
    {
      id: "potosi", theme: "Renaissance et Temps modernes", niveau: "difficile",
      titre: "Un berger découvre une montagne pleine d'argent qui va enrichir l'Espagne",
      personnage: { nom: "Diego Huallpa", role: "Berger amérindien", wiki: "Cerro Rico" },
      lieu: { nom: "Potosí (Bolivie)", lat: -19.59, lng: -65.75, rayonKm: 300 },
      annee: 1545, margeErreur: 2,
      explication: "En 1545, Diego Huallpa découvre un filon d'argent dans le Cerro Rico de Potosí. Des milliers d'Amérindiens et d'esclaves africains y travaillent de force ; Potosí devient l'une des plus grandes villes du monde."
    },
    {
      id: "tupac-amaru", theme: "Révolution et Empire", niveau: "moyen",
      titre: "Un descendant des empereurs incas mène une grande révolte contre les Espagnols",
      personnage: { nom: "Túpac Amaru II", role: "Chef amérindien, descendant des Incas" },
      lieu: { nom: "Cuzco (Pérou)", lat: -13.53, lng: -71.97, rayonKm: 300 },
      annee: 1780, margeErreur: 1,
      explication: "En 1780, Túpac Amaru II soulève les Amérindiens des Andes contre les abus des colons espagnols. Capturé, il est exécuté à Cuzco en 1781, mais il devient un symbole de résistance."
    },
    {
      id: "tupac-katari", theme: "Révolution et Empire", niveau: "difficile",
      titre: "Un chef aymara assiège pendant des mois une grande ville des Andes",
      personnage: { nom: "Túpac Katari", role: "Chef aymara" },
      lieu: { nom: "La Paz (Bolivie)", lat: -16.5, lng: -68.15, rayonKm: 300 },
      annee: 1781, margeErreur: 1,
      explication: "En 1781, Túpac Katari et sa compagne Bartolina Sisa assiègent La Paz pendant plusieurs mois. Exécuté par les Espagnols, il aurait déclaré : « Je reviendrai et je serai des millions. » C'est un héros national en Bolivie."
    },
    {
      id: "dessalines", theme: "Révolution et Empire", niveau: "moyen",
      titre: "Proclamation de l'indépendance de la première république noire libre",
      personnage: { nom: "Jean-Jacques Dessalines", role: "Général haïtien" },
      lieu: { nom: "Gonaïves (Haïti)", lat: 19.45, lng: -72.69, rayonKm: 300 },
      annee: 1804, margeErreur: 0,
      explication: "Le 1er janvier 1804, à Gonaïves, Jean-Jacques Dessalines proclame l'indépendance d'Haïti, après la victoire des anciens esclaves sur l'armée de Napoléon. C'est la première république noire libre du monde."
    },
    {
      id: "confucius", theme: "Antiquité", niveau: "facile",
      titre: "Un sage enseigne le respect des parents, l'étude et la bonne conduite",
      titreFacile: "Un sage chinois enseigne qu'il faut respecter ses parents et aimer étudier",
      personnage: { nom: "Confucius", role: "Philosophe chinois" },
      lieu: { nom: "Qufu (Chine)", lat: 35.6, lng: 116.99, rayonKm: 400 },
      annee: -500, margeErreur: 20,
      explication: "Vers 500 av. J.-C., Confucius enseigne à Qufu la morale, le respect de la famille et l'importance de l'étude. Ses idées marquent la Chine, la Corée et le Japon depuis plus de 2 000 ans."
    },
    {
      id: "bouddha", theme: "Antiquité", niveau: "facile",
      titre: "Un prince quitte son palais et atteint l'Éveil en méditant sous un arbre",
      titreFacile: "Un prince indien médite sous un arbre et trouve la sagesse",
      personnage: { nom: "Siddhartha Gautama", role: "Prince devenu le Bouddha" },
      lieu: { nom: "Bodh-Gaya (Inde)", lat: 24.7, lng: 84.99, rayonKm: 400 },
      annee: -500, margeErreur: 40,
      explication: "Selon la tradition, vers 500 av. J.-C., le prince Siddhartha Gautama atteint l'Éveil à Bodh-Gaya et devient le Bouddha. Le bouddhisme se répand ensuite dans toute l'Asie."
    },
    {
      id: "ashoka", theme: "Antiquité", niveau: "difficile",
      titre: "Un empereur indien, horrifié par une guerre sanglante, se convertit au bouddhisme",
      personnage: { nom: "Ashoka", role: "Empereur de l'Inde (dynastie Maurya)" },
      lieu: { nom: "Kalinga (Inde)", lat: 20.3, lng: 85.8, rayonKm: 400 },
      annee: -261, margeErreur: 5,
      explication: "Vers 261 av. J.-C., après la conquête très meurtrière du Kalinga, l'empereur Ashoka renonce à la guerre et se convertit au bouddhisme. Il fait graver ses principes de paix sur des colonnes dans tout son empire."
    },
    {
      id: "gengis-khan", theme: "Moyen Âge", niveau: "facile",
      titre: "Un chef unit les tribus des steppes et fonde le plus grand empire de son temps",
      titreFacile: "Un chef réunit les Mongols et fonde un immense empire",
      personnage: { nom: "Gengis Khan", role: "Chef mongol" },
      lieu: { nom: "Mongolie (vallée de l'Onon)", lat: 48.5, lng: 110.0, rayonKm: 600 },
      annee: 1206, margeErreur: 1,
      explication: "En 1206, Temüjin est proclamé Gengis Khan, « souverain universel ». Ses cavaliers conquièrent un empire immense, de la Chine à l'Europe de l'Est."
    },
    {
      id: "tokugawa", theme: "Renaissance et Temps modernes", niveau: "difficile",
      titre: "Un chef de guerre devient shogun et apporte 250 ans de paix à son pays",
      personnage: { nom: "Tokugawa Ieyasu", role: "Shogun (chef militaire du Japon)" },
      lieu: { nom: "Edo (Tokyo)", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1603, margeErreur: 1,
      explication: "En 1603, Tokugawa Ieyasu devient shogun et installe son gouvernement à Edo (Tokyo). Sa famille gouverne le Japon, en paix et presque fermé aux étrangers, jusqu'en 1868."
    },
    {
      id: "cleopatre", theme: "Antiquité", niveau: "facile",
      titre: "La dernière reine de l'Égypte antique monte sur le trône",
      titreFacile: "Une célèbre reine d'Égypte monte sur le trône",
      personnage: { nom: "Cléopâtre", role: "Reine d'Égypte", wiki: "Cléopâtre VII" },
      lieu: { nom: "Alexandrie (Égypte)", lat: 31.2, lng: 29.92, rayonKm: 200 },
      annee: -51, margeErreur: 1,
      explication: "En 51 av. J.-C., Cléopâtre VII devient reine d'Égypte. Alliée de Jules César puis de Marc Antoine, elle se donne la mort en 30 av. J.-C. : l'Égypte devient romaine."
    },
    {
      id: "soundiata", theme: "Moyen Âge", niveau: "moyen",
      titre: "Un roi fonde l'empire du Mali et proclame une charte pour organiser la société",
      personnage: { nom: "Soundiata Keïta", role: "Fondateur de l'empire du Mali" },
      lieu: { nom: "Kangaba (Mali)", lat: 11.93, lng: -8.41, rayonKm: 300 },
      annee: 1236, margeErreur: 5,
      explication: "Vers 1236, Soundiata Keïta fonde l'empire du Mali. La « Charte du Manden », transmise oralement par les griots, organise la vie de la société ; elle est inscrite au patrimoine mondial."
    },
    {
      id: "mansa-moussa", theme: "Moyen Âge", niveau: "facile",
      titre: "Le souverain le plus riche de l'histoire part en pèlerinage avec des tonnes d'or",
      titreFacile: "Le roi le plus riche de l'histoire voyage avec des tonnes d'or",
      personnage: { nom: "Mansa Moussa", role: "Empereur du Mali" },
      lieu: { nom: "Tombouctou (Mali)", lat: 16.77, lng: -3.0, rayonKm: 300 },
      annee: 1324, margeErreur: 2,
      explication: "En 1324, Mansa Moussa, empereur du Mali, part pour La Mecque avec des milliers de personnes et tant d'or qu'il fait baisser son prix au Caire. Il fait bâtir des mosquées à Tombouctou."
    },
    {
      id: "nzinga", theme: "Renaissance et Temps modernes", niveau: "moyen",
      titre: "Une reine africaine résiste pendant des décennies aux colons portugais",
      personnage: { nom: "Nzinga", role: "Reine du Ndongo et du Matamba", wiki: "Nzinga" },
      lieu: { nom: "Luanda (Angola)", lat: -8.84, lng: 13.23, rayonKm: 400 },
      annee: 1624, margeErreur: 2,
      explication: "À partir de 1624, la reine Nzinga dirige le Ndongo et le Matamba (Angola actuel). Fine diplomate et cheffe de guerre, elle résiste aux Portugais et à la traite pendant près de 40 ans."
    },
    {
      id: "wu-zetian", theme: "Moyen Âge", niveau: "difficile",
      titre: "La seule femme de l'histoire chinoise à se proclamer empereur",
      personnage: { nom: "Wu Zetian", role: "Impératrice de Chine" },
      lieu: { nom: "Luoyang (Chine)", lat: 34.62, lng: 112.45, rayonKm: 400 },
      annee: 690, margeErreur: 2,
      explication: "En 690, Wu Zetian se proclame empereur et fonde sa propre dynastie. Elle gouverne la Chine pendant 15 ans, la seule femme à avoir porté ce titre."
    },
    {
      id: "alienor", theme: "Moyen Âge", niveau: "moyen",
      titre: "Une riche duchesse épouse le roi de France, puis deviendra reine d'Angleterre",
      personnage: { nom: "Aliénor d'Aquitaine", role: "Duchesse d'Aquitaine" },
      lieu: { nom: "Bordeaux", lat: 44.84, lng: -0.58, rayonKm: 150 },
      annee: 1137, margeErreur: 1,
      explication: "En 1137, Aliénor d'Aquitaine épouse à Bordeaux le futur Louis VII. Divorcée, elle épouse Henri II Plantagenêt et devient reine d'Angleterre : elle est l'une des femmes les plus puissantes du Moyen Âge."
    },
    {
      id: "catherine-ii", theme: "Révolution et Empire", niveau: "moyen",
      titre: "Une princesse allemande prend le pouvoir en Russie et devient « la Grande »",
      personnage: { nom: "Catherine II", role: "Impératrice de Russie" },
      lieu: { nom: "Saint-Pétersbourg", lat: 59.93, lng: 30.31, rayonKm: 200 },
      annee: 1762, margeErreur: 0,
      explication: "En 1762, Catherine II renverse son mari et devient impératrice de Russie. Amie des philosophes des Lumières, elle agrandit l'empire pendant 34 ans de règne."
    },
    {
      id: "verdun", theme: "Première Guerre mondiale", niveau: "moyen",
      titre: "La plus longue bataille de la guerre des tranchées",
      personnage: { nom: "Philippe Pétain", role: "Général français" },
      lieu: { nom: "Verdun", lat: 49.16, lng: 5.38, rayonKm: 80 },
      annee: 1916, margeErreur: 1,
      image: "Bataille de Verdun",
      explication: "La bataille de Verdun (février-décembre 1916) fait plus de 300 000 morts. Le général Pétain organise la défense et devient le « vainqueur de Verdun »."
    },
    {
      id: "revolution-russe", theme: "Totalitarismes", niveau: "facile",
      titre: "Les bolcheviks prennent le pouvoir en Russie",
      titreFacile: "Les communistes prennent le pouvoir en Russie",
      personnage: { nom: "Lénine", role: "Chef des bolcheviks" },
      lieu: { nom: "Petrograd (Saint-Pétersbourg)", lat: 59.94, lng: 30.31, rayonKm: 250 },
      annee: 1917, margeErreur: 0,
      explication: "En octobre 1917, Lénine et les bolcheviks renversent le gouvernement provisoire à Petrograd. La Russie devient en 1922 l'URSS, premier État communiste."
    },
    {
      id: "armistice", theme: "Première Guerre mondiale", niveau: "facile",
      titre: "Signature de l'armistice de la Grande Guerre dans un wagon",
      titreFacile: "La fin des combats de la Grande Guerre, un 11 novembre",
      personnage: { nom: "Ferdinand Foch", role: "Commandant en chef des armées alliées" },
      lieu: { nom: "Rethondes (forêt de Compiègne)", lat: 49.427, lng: 2.906, rayonKm: 80 },
      annee: 1918, margeErreur: 0,
      image: "Armistice de 1918",
      explication: "Le 11 novembre 1918, l'armistice est signé dans le wagon du maréchal Foch, à Rethondes. Les combats cessent sur le front de l'Ouest."
    },
    {
      id: "versailles", theme: "Première Guerre mondiale", niveau: "moyen",
      titre: "Signature du traité de paix imposé à l'Allemagne",
      personnage: { nom: "Georges Clemenceau", role: "Président du Conseil français" },
      lieu: { nom: "Château de Versailles", lat: 48.805, lng: 2.12, rayonKm: 60 },
      annee: 1919, margeErreur: 1,
      vuDailleurs: "En Allemagne, le traité est vécu comme un « diktat », une paix imposée et humiliante. La propagande nazie s'en servira.",
      image: "Traité de Versailles",
      explication: "Le traité de Versailles (28 juin 1919) rend l'Allemagne responsable de la guerre : elle perd des territoires, son armée est limitée et elle doit payer des réparations."
    },
    {
      id: "abolition-esclavage", theme: "XIXe siècle", niveau: "facile",
      titre: "Abolition définitive de l'esclavage dans les colonies françaises",
      titreFacile: "L'esclavage est enfin interdit dans les colonies françaises",
      personnage: { nom: "Victor Schœlcher", role: "Député, militant abolitionniste" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1848, margeErreur: 1,
      explication: "Le 27 avril 1848, sous la IIe République, le décret préparé par Victor Schœlcher abolit l'esclavage dans les colonies françaises."
    },
    {
      id: "commune", theme: "XIXe siècle", niveau: "moyen",
      titre: "Paris se soulève et se gouverne seul pendant deux mois",
      personnage: { nom: "Louise Michel", role: "Institutrice, figure de la Commune" },
      lieu: { nom: "Paris", lat: 48.867, lng: 2.38, rayonKm: 100 },
      annee: 1871, margeErreur: 0,
      image: "Commune de Paris",
      explication: "De mars à mai 1871, la Commune de Paris refuse la défaite face à la Prusse et tente une expérience révolutionnaire. Elle est écrasée lors de la « Semaine sanglante »."
    },
    {
      id: "lois-ferry", theme: "XIXe siècle", niveau: "facile",
      titre: "Des lois rendent l'école primaire gratuite, laïque et obligatoire",
      titreFacile: "L'école devient gratuite et obligatoire pour tous les enfants",
      personnage: { nom: "Jules Ferry", role: "Ministre de l'Instruction publique" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1882, margeErreur: 2,
      explication: "Les lois Ferry (1881-1882) rendent l'école primaire gratuite, laïque et obligatoire de 6 à 13 ans. L'école doit former des citoyens attachés à la République."
    },
    {
      id: "conference-berlin", theme: "XIXe siècle", niveau: "difficile",
      titre: "Une conférence fixe les règles du partage de l'Afrique",
      personnage: { nom: "Otto von Bismarck", role: "Chancelier de l'Empire allemand" },
      lieu: { nom: "Berlin", lat: 52.52, lng: 13.405, rayonKm: 150 },
      annee: 1884, margeErreur: 2,
      vuDailleurs: "Aucun Africain n'est invité à Berlin : le continent est partagé sans ses habitants. Beaucoup de frontières africaines actuelles datent de cette époque.",
      explication: "La conférence de Berlin (1884-1885), organisée par Bismarck, fixe les règles du partage de l'Afrique entre puissances européennes. La colonisation s'accélère."
    },
    {
      id: "jaccuse", theme: "XIXe siècle", niveau: "moyen",
      titre: "« J'accuse… ! » : un écrivain défend un officier condamné à tort",
      personnage: { nom: "Émile Zola", role: "Écrivain" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1898, margeErreur: 2,
      explication: "En 1898, Zola publie « J'accuse… ! » dans L'Aurore pour défendre le capitaine Dreyfus, officier juif condamné à tort. L'affaire Dreyfus divise la France."
    },
    {
      id: "laicite", theme: "XIXe siècle", niveau: "difficile",
      titre: "Loi de séparation des Églises et de l'État",
      personnage: { nom: "Aristide Briand", role: "Député, rapporteur de la loi" },
      lieu: { nom: "Paris", lat: 48.862, lng: 2.318, rayonKm: 100 },
      annee: 1905, margeErreur: 1,
      explication: "La loi du 9 décembre 1905 sépare les Églises et l'État : la République garantit la liberté de culte mais ne reconnaît ni ne finance aucune religion. C'est la laïcité."
    },
    {
      id: "sarajevo", theme: "Première Guerre mondiale", niveau: "moyen",
      titre: "Un attentat contre l'héritier de l'Autriche-Hongrie déclenche la guerre",
      personnage: { nom: "Gavrilo Princip", role: "Nationaliste serbe de Bosnie" },
      lieu: { nom: "Sarajevo", lat: 43.856, lng: 18.413, rayonKm: 200 },
      annee: 1914, margeErreur: 0,
      explication: "Le 28 juin 1914, Gavrilo Princip assassine l'archiduc François-Ferdinand à Sarajevo. Par le jeu des alliances, l'Europe entre en guerre en août 1914."
    },
    {
      id: "usa-guerre", theme: "Première Guerre mondiale", niveau: "moyen",
      titre: "Les États-Unis entrent en guerre aux côtés des Alliés",
      personnage: { nom: "Woodrow Wilson", role: "Président des États-Unis" },
      lieu: { nom: "Washington", lat: 38.9, lng: -77.03, rayonKm: 300 },
      annee: 1917, margeErreur: 0,
      explication: "En avril 1917, les États-Unis du président Wilson déclarent la guerre à l'Allemagne, notamment à cause de la guerre sous-marine. Leur arrivée renforce les Alliés."
    },
    {
      id: "lincoln", theme: "XIXe siècle", niveau: "moyen",
      titre: "L'esclavage est aboli aux États-Unis après une guerre civile",
      personnage: { nom: "Abraham Lincoln", role: "Président des États-Unis" },
      lieu: { nom: "Washington", lat: 38.9, lng: -77.03, rayonKm: 300 },
      annee: 1865, margeErreur: 2,
      explication: "Pendant la guerre de Sécession (1861-1865), Abraham Lincoln proclame l'émancipation des esclaves. Le 13e amendement abolit l'esclavage en 1865 ; Lincoln est assassiné la même année."
    },
    {
      id: "brest-litovsk", theme: "Première Guerre mondiale", niveau: "difficile",
      titre: "La Russie révolutionnaire signe une paix séparée avec l'Allemagne",
      personnage: { nom: "Léon Trotski", role: "Commissaire du peuple aux Affaires étrangères" },
      lieu: { nom: "Brest-Litovsk (Biélorussie)", lat: 52.1, lng: 23.7, rayonKm: 200 },
      annee: 1918, margeErreur: 0,
      explication: "En mars 1918, les bolcheviks signent la paix de Brest-Litovsk avec l'Allemagne, après des négociations menées par Trotski. La Russie sort de la guerre et perd de vastes territoires."
    },
    {
      id: "san-martin", theme: "XIXe siècle", niveau: "moyen",
      titre: "Un général franchit les Andes avec son armée pour libérer le Chili",
      personnage: { nom: "José de San Martín", role: "Général argentin" },
      lieu: { nom: "Chacabuco (Chili)", lat: -32.97, lng: -70.7, rayonKm: 300 },
      annee: 1817, margeErreur: 1,
      explication: "En 1817, José de San Martín traverse les Andes depuis l'Argentine et bat les Espagnols à Chacabuco. Il contribue ensuite à l'indépendance du Chili et du Pérou."
    },
    {
      id: "bresil-independance", theme: "XIXe siècle", niveau: "moyen",
      titre: "Un prince proclame l'indépendance d'un immense pays d'Amérique du Sud",
      personnage: { nom: "Pierre Ier du Brésil", role: "Prince portugais" },
      lieu: { nom: "São Paulo (Ipiranga)", lat: -23.59, lng: -46.61, rayonKm: 300 },
      annee: 1822, margeErreur: 0,
      explication: "Le 7 septembre 1822, au bord du ruisseau Ipiranga, le prince Pierre crie « L'indépendance ou la mort ! ». Il devient empereur du Brésil, qui se sépare du Portugal."
    },
    {
      id: "bolivar", theme: "XIXe siècle", niveau: "facile",
      titre: "Une nouvelle république d'Amérique du Sud prend le nom de son libérateur",
      titreFacile: "Un pays d'Amérique du Sud prend le nom du héros qui l'a libéré",
      personnage: { nom: "Simón Bolívar", role: "« Libertador », chef des guerres d'indépendance" },
      lieu: { nom: "Sucre (Bolivie)", lat: -19.05, lng: -65.26, rayonKm: 300 },
      annee: 1825, margeErreur: 1,
      explication: "En 1825, le Haut-Pérou devient indépendant et prend le nom de Bolivie en l'honneur de Simón Bolívar. Le « Libertador » a mené l'indépendance du Venezuela, de la Colombie, de l'Équateur, du Pérou et de la Bolivie."
    },
    {
      id: "abolition-bresil", theme: "XIXe siècle", niveau: "difficile",
      titre: "Le dernier pays des Amériques abolit l'esclavage par la « loi d'or »",
      personnage: { nom: "Isabelle du Brésil", role: "Princesse impériale" },
      lieu: { nom: "Rio de Janeiro", lat: -22.9, lng: -43.17, rayonKm: 300 },
      annee: 1888, margeErreur: 1,
      explication: "Le 13 mai 1888, la princesse Isabelle signe la « loi d'or » : le Brésil est le dernier pays des Amériques à abolir l'esclavage, après y avoir déporté environ 4 millions d'Africains."
    },
    {
      id: "zapata", theme: "Amérique latine au XXe siècle", niveau: "moyen",
      titre: "« Terre et liberté » : un chef paysan se soulève pendant une révolution",
      personnage: { nom: "Emiliano Zapata", role: "Chef révolutionnaire paysan" },
      lieu: { nom: "Morelos (Mexique)", lat: 18.68, lng: -99.1, rayonKm: 300 },
      annee: 1911, margeErreur: 2,
      explication: "Pendant la révolution mexicaine (1910-1920), Emiliano Zapata réclame en 1911 que les terres soient rendues aux paysans. Assassiné en 1919, il reste un héros au Mexique."
    },
    {
      id: "lin-zexu", theme: "XIXe siècle", niveau: "difficile",
      titre: "Un fonctionnaire fait détruire des tonnes d'opium, ce qui déclenche une guerre",
      personnage: { nom: "Lin Zexu", role: "Commissaire impérial chinois" },
      lieu: { nom: "Humen (près de Canton)", lat: 22.81, lng: 113.67, rayonKm: 400 },
      annee: 1839, margeErreur: 1,
      vuDailleurs: "En Chine, les guerres de l'opium ouvrent le « siècle des humiliations », pendant lequel les puissances étrangères imposent leurs règles au pays.",
      explication: "En 1839, Lin Zexu fait détruire plus de 1 000 tonnes d'opium vendu illégalement par des marchands britanniques. Le Royaume-Uni déclare la guerre et impose à la Chine le traité de Nankin (1842)."
    },
    {
      id: "meiji", theme: "XIXe siècle", niveau: "moyen",
      titre: "Un jeune empereur lance la modernisation rapide de son pays",
      personnage: { nom: "Mutsuhito (empereur Meiji)", role: "Empereur du Japon" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1868, margeErreur: 1,
      explication: "En 1868, le jeune empereur Mutsuhito reprend le pouvoir aux shoguns : c'est l'ère Meiji. En quelques décennies, le Japon s'industrialise et devient une grande puissance."
    },
    {
      id: "sun-yat-sen", theme: "Asie au XXe siècle", niveau: "moyen",
      titre: "Proclamation de la première république d'Asie après la chute du dernier empereur",
      personnage: { nom: "Sun Yat-sen", role: "Médecin et révolutionnaire" },
      lieu: { nom: "Nankin (Chine)", lat: 32.06, lng: 118.79, rayonKm: 400 },
      annee: 1912, margeErreur: 0,
      explication: "Le 1er janvier 1912, Sun Yat-sen proclame à Nankin la République de Chine. Le dernier empereur, Puyi, abdique quelques semaines plus tard, à 6 ans."
    },
    {
      id: "chaka", theme: "XIXe siècle", niveau: "difficile",
      titre: "Un chef de guerre unifie les Zoulous et en fait un royaume puissant",
      personnage: { nom: "Chaka", role: "Roi des Zoulous", wiki: "Shaka Zulu" },
      lieu: { nom: "KwaZulu (Afrique du Sud)", lat: -28.5, lng: 31.0, rayonKm: 400 },
      annee: 1818, margeErreur: 2,
      explication: "À partir de 1818, Chaka transforme les Zoulous en un royaume puissant grâce à une armée très organisée. Il est assassiné en 1828."
    },
    {
      id: "adoua", theme: "XIXe siècle", niveau: "moyen",
      titre: "Une armée africaine bat une armée européenne et sauve l'indépendance de son pays",
      personnage: { nom: "Ménélik II", role: "Empereur d'Éthiopie" },
      lieu: { nom: "Adoua (Éthiopie)", lat: 14.17, lng: 38.9, rayonKm: 400 },
      annee: 1896, margeErreur: 0,
      explication: "Le 1er mars 1896, l'armée de l'empereur Ménélik II écrase l'armée italienne à Adoua. L'Éthiopie reste l'un des seuls pays d'Afrique jamais colonisés."
    },
    {
      id: "waitangi", theme: "XIXe siècle", niveau: "moyen",
      titre: "Des chefs maoris et la Couronne britannique signent un traité fondateur",
      personnage: { nom: "Hōne Heke", role: "Chef maori, premier signataire" },
      lieu: { nom: "Waitangi (Nouvelle-Zélande)", lat: -35.27, lng: 174.08, rayonKm: 300 },
      annee: 1840, margeErreur: 0,
      vuDailleurs: "Pour beaucoup de Maoris, ils ont accepté de partager le pouvoir, pas de céder leur souveraineté. Le 6 février est la fête nationale de la Nouvelle-Zélande.",
      explication: "Le 6 février 1840, plus de 40 chefs maoris signent le traité de Waitangi avec la Couronne britannique. Les deux versions, anglaise et maorie, ne disent pas la même chose, ce qui provoque des conflits."
    },
    {
      id: "kate-sheppard", theme: "XIXe siècle", niveau: "facile",
      titre: "Le premier pays au monde à accorder le droit de vote aux femmes",
      titreFacile: "Le premier pays du monde où les femmes peuvent voter",
      personnage: { nom: "Kate Sheppard", role: "Militante pour le droit de vote des femmes" },
      lieu: { nom: "Christchurch (Nouvelle-Zélande)", lat: -43.53, lng: 172.63, rayonKm: 300 },
      annee: 1893, margeErreur: 0,
      explication: "En 1893, grâce à une pétition de plus de 30 000 signatures menée par Kate Sheppard, la Nouvelle-Zélande devient le premier pays au monde à accorder le droit de vote aux femmes."
    },
    {
      id: "pankhurst", theme: "XIXe siècle", niveau: "moyen",
      titre: "Une militante fonde un mouvement de « suffragettes » pour le droit de vote des femmes",
      personnage: { nom: "Emmeline Pankhurst", role: "Militante féministe britannique" },
      lieu: { nom: "Manchester", lat: 53.48, lng: -2.24, rayonKm: 200 },
      annee: 1903, margeErreur: 1,
      explication: "En 1903, à Manchester, Emmeline Pankhurst fonde l'Union sociale et politique des femmes. Ses « suffragettes » manifestent, parfois violemment. Les Britanniques obtiennent le vote en 1918 puis en 1928."
    },
    {
      id: "niepce", theme: "XIXe siècle", niveau: "facile",
      titre: "Un inventeur obtient la première photographie de l'histoire, après des heures de pose",
      titreFacile: "Un inventeur réussit la toute première photographie",
      personnage: { nom: "Nicéphore Niépce", role: "Inventeur français" },
      lieu: { nom: "Saint-Loup-de-Varennes (Saône-et-Loire)", lat: 46.72, lng: 4.85, rayonKm: 100 },
      annee: 1827, margeErreur: 1,
      image: "Point de vue du Gras",
      imageNom: "La première photographie (vue de la fenêtre de Niépce)",
      explication: "Vers 1827, Nicéphore Niépce fixe sur une plaque la vue depuis la fenêtre de sa maison : il a fallu plusieurs heures de pose. C'est la plus ancienne photographie conservée."
    },
    {
      id: "rocket", theme: "XIXe siècle", niveau: "facile",
      titre: "Une locomotive à vapeur gagne une course et lance l'âge du chemin de fer",
      titreFacile: "Une locomotive à vapeur gagne une course : c'est le début des trains",
      personnage: { nom: "George Stephenson", role: "Ingénieur britannique" },
      lieu: { nom: "Rainhill (près de Liverpool)", lat: 53.41, lng: -2.77, rayonKm: 200 },
      annee: 1829, margeErreur: 1,
      image: "Rocket (locomotive)",
      imageNom: "La locomotive Rocket",
      explication: "En octobre 1829, la locomotive « Rocket » de George et Robert Stephenson gagne le concours de Rainhill à près de 50 km/h. La première grande ligne de voyageurs ouvre en 1830."
    },
    {
      id: "ruee-or", theme: "XIXe siècle", niveau: "moyen",
      titre: "La découverte de pépites dans une rivière attire des centaines de milliers de chercheurs d'or",
      personnage: { nom: "James Marshall", role: "Charpentier américain" },
      lieu: { nom: "Coloma (Californie)", lat: 38.8, lng: -120.89, rayonKm: 300 },
      annee: 1848, margeErreur: 0,
      image: "Ruée vers l'or en Californie",
      imageNom: "La ruée vers l'or en Californie",
      explication: "En janvier 1848, James Marshall trouve de l'or près d'une scierie en Californie. Plus de 300 000 personnes arrivent du monde entier : c'est la ruée vers l'or."
    },
    {
      id: "garibaldi", theme: "XIXe siècle", niveau: "moyen",
      titre: "Un général débarque en Sicile avec mille volontaires en chemise rouge pour unifier l'Italie",
      personnage: { nom: "Giuseppe Garibaldi", role: "Général et patriote italien" },
      lieu: { nom: "Marsala (Sicile)", lat: 37.8, lng: 12.43, rayonKm: 200 },
      annee: 1860, margeErreur: 0,
      image: "Expédition des Mille",
      imageNom: "Le départ de l'expédition des Mille",
      explication: "En mai 1860, Garibaldi débarque à Marsala avec ses « Mille » volontaires et conquiert la Sicile et Naples. Le royaume d'Italie est proclamé en 1861."
    },
    {
      id: "suez", theme: "XIXe siècle", niveau: "facile",
      titre: "Un canal relie la Méditerranée à la mer Rouge, raccourcissant la route vers l'Asie",
      titreFacile: "Un canal relie la mer Méditerranée à la mer Rouge",
      personnage: { nom: "Ferdinand de Lesseps", role: "Diplomate et entrepreneur français" },
      lieu: { nom: "Port-Saïd (Égypte)", lat: 31.26, lng: 32.3, rayonKm: 200 },
      annee: 1869, margeErreur: 0,
      image: "Canal de Suez",
      imageNom: "Le canal de Suez",
      explication: "Le 17 novembre 1869, le canal de Suez, porté par Ferdinand de Lesseps, est inauguré. Creusé par des dizaines de milliers d'ouvriers égyptiens, il évite aux navires de contourner l'Afrique."
    },
    {
      id: "ellis-island", theme: "XIXe siècle", niveau: "facile",
      titre: "Une jeune Irlandaise est la première immigrante accueillie sur une petite île de New York",
      titreFacile: "Une jeune fille est la première immigrante accueillie sur une île de New York",
      personnage: { nom: "Annie Moore", role: "Jeune immigrante irlandaise" },
      lieu: { nom: "Ellis Island (New York)", lat: 40.699, lng: -74.04, rayonKm: 300 },
      annee: 1892, margeErreur: 0,
      image: "Ellis Island",
      imageNom: "Ellis Island",
      explication: "Le 1er janvier 1892, Annie Moore, 17 ans, est la première personne enregistrée à Ellis Island. Plus de 12 millions d'immigrants y passeront jusqu'en 1954."
    },
    {
      id: "titanic-naufrage", theme: "XIXe siècle", niveau: "facile",
      titre: "Un paquebot réputé insubmersible coule après avoir heurté un iceberg",
      titreFacile: "Un énorme paquebot coule après avoir heurté un iceberg",
      personnage: { nom: "Edward Smith", role: "Commandant du paquebot" },
      lieu: { nom: "Atlantique Nord (lieu du naufrage)", lat: 41.73, lng: -49.95, rayonKm: 500 },
      annee: 1912, margeErreur: 0,
      image: "RMS Titanic",
      imageNom: "Le Titanic",
      explication: "Dans la nuit du 14 au 15 avril 1912, le Titanic, lors de son premier voyage, heurte un iceberg et coule. Plus de 1 500 personnes meurent, faute de canots de sauvetage suffisants."
    },
    {
      id: "marche-sel", theme: "Décolonisation", niveau: "facile",
      titre: "Une marche non violente contre l'impôt colonial sur le sel",
      titreFacile: "Un homme marche jusqu'à la mer pour protester sans violence",
      personnage: { nom: "Gandhi", role: "Leader de l'indépendance indienne" },
      lieu: { nom: "Dandi (Inde)", lat: 21.32, lng: 72.62, rayonKm: 400 },
      annee: 1930, margeErreur: 2,
      explication: "En 1930, Gandhi marche jusqu'à la mer à Dandi pour récolter du sel, défiant le monopole britannique. Sa lutte non violente mène à l'indépendance de l'Inde en 1947."
    },
    {
      id: "hitler", theme: "Totalitarismes", niveau: "facile",
      titre: "Le chef du parti nazi est nommé chancelier",
      titreFacile: "Le chef des nazis prend le pouvoir en Allemagne",
      personnage: { nom: "Adolf Hitler", role: "Chef du parti nazi" },
      lieu: { nom: "Berlin", lat: 52.52, lng: 13.405, rayonKm: 150 },
      annee: 1933, margeErreur: 1,
      explication: "Nommé chancelier en janvier 1933, Hitler installe en quelques mois une dictature totalitaire et antisémite : le IIIe Reich."
    },
    {
      id: "front-populaire", theme: "Société française", niveau: "moyen",
      titre: "Victoire de la gauche unie : congés payés et semaine de 40 heures",
      personnage: { nom: "Léon Blum", role: "Chef du gouvernement socialiste" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1936, margeErreur: 1,
      explication: "En 1936, le Front populaire gagne les élections. Le gouvernement de Léon Blum obtient les accords de Matignon : congés payés, semaine de 40 heures, hausse des salaires."
    },
    {
      id: "appel-18-juin", theme: "Seconde Guerre mondiale", niveau: "facile",
      titre: "Un appel à la radio pour continuer le combat",
      titreFacile: "Un général appelle les Français à résister, à la radio",
      personnage: { nom: "Charles de Gaulle", role: "Général français" },
      lieu: { nom: "Londres (BBC)", lat: 51.507, lng: -0.128, rayonKm: 150 },
      annee: 1940, margeErreur: 0,
      image: "Appel du 18 Juin",
      explication: "Le 18 juin 1940, depuis Londres, de Gaulle refuse l'armistice demandé par Pétain et appelle les Français à poursuivre la lutte : c'est la naissance de la France libre."
    },
    {
      id: "cnr", theme: "Seconde Guerre mondiale", niveau: "moyen",
      titre: "Première réunion du Conseil national de la Résistance",
      personnage: { nom: "Jean Moulin", role: "Résistant, envoyé de la France libre" },
      lieu: { nom: "Paris", lat: 48.853, lng: 2.333, rayonKm: 100 },
      annee: 1943, margeErreur: 1,
      explication: "Le 27 mai 1943, Jean Moulin réunit à Paris les mouvements de résistance, partis et syndicats dans le CNR. Arrêté en juin 1943, il meurt après avoir été torturé."
    },
    {
      id: "debarquement", theme: "Seconde Guerre mondiale", niveau: "facile",
      titre: "Le plus grand débarquement de l'histoire",
      titreFacile: "Des milliers de soldats débarquent sur des plages pour libérer la France",
      personnage: { nom: "Dwight Eisenhower", role: "Commandant en chef des forces alliées" },
      lieu: { nom: "Plages de Normandie", lat: 49.35, lng: -0.75, rayonKm: 80 },
      annee: 1944, margeErreur: 0,
      image: "Débarquement de Normandie",
      explication: "Le 6 juin 1944, sous le commandement d'Eisenhower, les Alliés débarquent en Normandie. Paris est libéré le 25 août 1944."
    },
    {
      id: "chine-populaire", theme: "Guerre froide", niveau: "moyen",
      titre: "Proclamation d'une république communiste en Asie",
      personnage: { nom: "Mao Zedong", role: "Chef du Parti communiste chinois" },
      lieu: { nom: "Pékin", lat: 39.904, lng: 116.407, rayonKm: 300 },
      annee: 1949, margeErreur: 1,
      explication: "Le 1er octobre 1949, Mao proclame la République populaire de Chine à Pékin. Le monde communiste s'agrandit en pleine guerre froide."
    },
    {
      id: "declaration-schuman", theme: "Construction européenne", niveau: "moyen",
      titre: "Une déclaration propose de mettre en commun charbon et acier",
      personnage: { nom: "Robert Schuman", role: "Ministre français des Affaires étrangères" },
      lieu: { nom: "Paris (Quai d'Orsay)", lat: 48.862, lng: 2.317, rayonKm: 100 },
      annee: 1950, margeErreur: 1,
      explication: "Le 9 mai 1950, Robert Schuman propose de mettre en commun le charbon et l'acier français et allemands. La CECA naît en 1951 : c'est le début de la construction européenne."
    },
    {
      id: "ich-bin-ein-berliner", theme: "Guerre froide", niveau: "moyen",
      titre: "Discours de soutien aux habitants d'une ville coupée par un mur",
      personnage: { nom: "John F. Kennedy", role: "Président des États-Unis" },
      lieu: { nom: "Berlin-Ouest", lat: 52.485, lng: 13.344, rayonKm: 150 },
      annee: 1963, margeErreur: 2,
      explication: "En juin 1963, Kennedy déclare « Ich bin ein Berliner » à Berlin-Ouest, deux ans après la construction du mur par la RDA (1961)."
    },
    {
      id: "i-have-a-dream", theme: "Guerre froide", niveau: "facile",
      titre: "« I have a dream » : un discours pour l'égalité des droits",
      titreFacile: "Un pasteur rêve d'un pays où Noirs et Blancs ont les mêmes droits",
      personnage: { nom: "Martin Luther King", role: "Pasteur, militant des droits civiques" },
      lieu: { nom: "Washington", lat: 38.889, lng: -77.035, rayonKm: 300 },
      annee: 1963, margeErreur: 2,
      image: "I have a dream",
      explication: "Le 28 août 1963, devant 250 000 personnes à Washington, Martin Luther King réclame la fin de la ségrégation raciale aux États-Unis."
    },
    {
      id: "parlement-europeen", theme: "Construction européenne", niveau: "moyen",
      titre: "Présidence du premier Parlement européen élu par les citoyens",
      personnage: { nom: "Simone Veil", role: "Femme politique française" },
      lieu: { nom: "Strasbourg", lat: 48.597, lng: 7.768, rayonKm: 100 },
      annee: 1979, margeErreur: 1,
      explication: "En 1979, les citoyens européens élisent pour la première fois leurs députés. Simone Veil, rescapée d'Auschwitz, devient présidente du Parlement européen à Strasbourg."
    },
    {
      id: "fin-urss", theme: "Guerre froide", niveau: "moyen",
      titre: "Démission du dernier dirigeant d'un empire communiste",
      personnage: { nom: "Mikhaïl Gorbatchev", role: "Dirigeant de l'URSS" },
      lieu: { nom: "Moscou (Kremlin)", lat: 55.752, lng: 37.617, rayonKm: 250 },
      annee: 1991, margeErreur: 1,
      explication: "Le 25 décembre 1991, Gorbatchev démissionne et l'URSS disparaît. La guerre froide est terminée, deux ans après la chute du mur de Berlin (1989)."
    },
    {
      id: "maastricht", theme: "Construction européenne", niveau: "moyen",
      titre: "Signature du traité qui crée l'Union européenne",
      personnage: { nom: "François Mitterrand", role: "Président de la République française" },
      lieu: { nom: "Maastricht (Pays-Bas)", lat: 50.851, lng: 5.69, rayonKm: 100 },
      annee: 1992, margeErreur: 1,
      explication: "Le traité de Maastricht (1992) crée l'Union européenne, la citoyenneté européenne et prévoit une monnaie unique : l'euro, en circulation depuis 2002."
    },
    {
      id: "mandela", theme: "Décolonisation", niveau: "facile",
      titre: "Élection du premier président noir après la fin de l'apartheid",
      titreFacile: "Après 27 ans de prison, il devient président de son pays",
      personnage: { nom: "Nelson Mandela", role: "Militant anti-apartheid" },
      lieu: { nom: "Pretoria (Afrique du Sud)", lat: -25.746, lng: 28.188, rayonKm: 400 },
      annee: 1994, margeErreur: 1,
      explication: "Emprisonné 27 ans, Nelson Mandela est libéré en 1990. En 1994, il devient le premier président noir d'Afrique du Sud, après la fin de l'apartheid."
    },
    {
      id: "marche-rome", theme: "Totalitarismes", niveau: "moyen",
      titre: "Les Chemises noires marchent sur la capitale italienne",
      personnage: { nom: "Benito Mussolini", role: "Chef du parti fasciste" },
      lieu: { nom: "Rome", lat: 41.9, lng: 12.5, rayonKm: 200 },
      annee: 1922, margeErreur: 1,
      explication: "En octobre 1922, après la « marche sur Rome », Mussolini est nommé chef du gouvernement. Il installe en Italie le premier régime fasciste."
    },
    {
      id: "munich", theme: "Totalitarismes", niveau: "difficile",
      titre: "Des accords cèdent à Hitler une partie de la Tchécoslovaquie",
      personnage: { nom: "Édouard Daladier", role: "Président du Conseil français" },
      lieu: { nom: "Munich", lat: 48.137, lng: 11.575, rayonKm: 150 },
      annee: 1938, margeErreur: 0,
      explication: "En septembre 1938, la France (Daladier) et le Royaume-Uni (Chamberlain) acceptent à Munich qu'Hitler annexe les Sudètes. Cette politique de concession n'empêche pas la guerre."
    },
    {
      id: "pearl-harbor", theme: "Seconde Guerre mondiale", niveau: "moyen",
      titre: "Une attaque surprise japonaise sur une base navale américaine",
      personnage: { nom: "Franklin D. Roosevelt", role: "Président des États-Unis" },
      lieu: { nom: "Pearl Harbor (Hawaï)", lat: 21.36, lng: -157.95, rayonKm: 500 },
      annee: 1941, margeErreur: 0,
      regions: ["amerique-nord", "oceanie"],
      image: "Attaque de Pearl Harbor",
      explication: "Le 7 décembre 1941, le Japon attaque la flotte américaine à Pearl Harbor. Roosevelt engage les États-Unis dans la guerre : le conflit devient mondial."
    },
    {
      id: "vel-d-hiv", theme: "Seconde Guerre mondiale", niveau: "moyen",
      titre: "Une immense rafle de Juifs organisée par la police française",
      personnage: { nom: "Pierre Laval", role: "Chef du gouvernement de Vichy" },
      lieu: { nom: "Paris (Vélodrome d'Hiver)", lat: 48.853, lng: 2.288, rayonKm: 100 },
      annee: 1942, margeErreur: 0,
      explication: "Les 16 et 17 juillet 1942, plus de 13 000 Juifs sont arrêtés par la police française à Paris, avec l'accord du gouvernement de Laval. Presque tous sont déportés et assassinés."
    },
    {
      id: "stalingrad", theme: "Seconde Guerre mondiale", niveau: "moyen",
      titre: "Une victoire soviétique qui marque le tournant de la guerre à l'Est",
      personnage: { nom: "Joseph Staline", role: "Dirigeant de l'URSS" },
      lieu: { nom: "Stalingrad (Volgograd)", lat: 48.71, lng: 44.51, rayonKm: 300 },
      annee: 1942, margeErreur: 1,
      image: "Bataille de Stalingrad",
      explication: "La bataille de Stalingrad (août 1942 - février 1943) se termine par la capitulation de l'armée allemande. L'Armée rouge de Staline commence à repousser les nazis."
    },
    {
      id: "plan-marshall", theme: "Guerre froide", niveau: "moyen",
      titre: "Un plan d'aide américaine pour reconstruire l'Europe",
      personnage: { nom: "George Marshall", role: "Secrétaire d'État américain", wiki: "George C. Marshall" },
      lieu: { nom: "Université Harvard (Cambridge, États-Unis)", lat: 42.374, lng: -71.118, rayonKm: 300 },
      annee: 1947, margeErreur: 1,
      explication: "En juin 1947, George Marshall annonce à Harvard un plan d'aide à la reconstruction de l'Europe. Refusé par l'URSS, il renforce la division du continent en deux blocs."
    },
    {
      id: "blocus-berlin", theme: "Guerre froide", niveau: "difficile",
      titre: "Un pont aérien ravitaille une ville coupée du monde",
      personnage: { nom: "Harry Truman", role: "Président des États-Unis" },
      lieu: { nom: "Berlin", lat: 52.52, lng: 13.405, rayonKm: 150 },
      annee: 1948, margeErreur: 1,
      image: "Blocus de Berlin",
      explication: "De juin 1948 à mai 1949, Staline bloque les accès terrestres à Berlin-Ouest. Truman organise un pont aérien. C'est la première grande crise de la guerre froide."
    },
    {
      id: "crise-cuba", theme: "Guerre froide", niveau: "moyen",
      titre: "Des missiles nucléaires soviétiques sur une île des Caraïbes",
      personnage: { nom: "Nikita Khrouchtchev", role: "Dirigeant de l'URSS" },
      lieu: { nom: "Cuba", lat: 21.5, lng: -79.5, rayonKm: 400 },
      annee: 1962, margeErreur: 0,
      image: "Crise des missiles de Cuba",
      explication: "En octobre 1962, les Américains découvrent des missiles soviétiques à Cuba. Après 13 jours de tension, Khrouchtchev les retire : le monde a frôlé la guerre nucléaire."
    },
    {
      id: "solidarnosc", theme: "Guerre froide", niveau: "difficile",
      titre: "Des ouvriers des chantiers navals créent un syndicat libre",
      personnage: { nom: "Lech Wałęsa", role: "Ouvrier, chef du syndicat Solidarność" },
      lieu: { nom: "Gdańsk (Pologne)", lat: 54.35, lng: 18.65, rayonKm: 200 },
      annee: 1980, margeErreur: 1,
      explication: "En 1980, Lech Wałęsa fonde Solidarność à Gdańsk, premier syndicat libre du bloc communiste. Ce mouvement contribue à la chute du communisme en Europe de l'Est."
    },
    {
      id: "dien-bien-phu", theme: "Décolonisation", niveau: "moyen",
      titre: "Une bataille décisive met fin à la guerre d'Indochine",
      personnage: { nom: "Hô Chi Minh", role: "Leader de l'indépendance vietnamienne" },
      lieu: { nom: "Ðiện Biên Phủ (Vietnam)", lat: 21.39, lng: 103.02, rayonKm: 400 },
      annee: 1954, margeErreur: 1,
      vuDailleurs: "Au Vietnam, Ðiện Biên Phủ est célébrée comme une grande victoire nationale contre la colonisation, remportée par le général Võ Nguyên Giáp.",
      image: "Bataille de Điện Biên Phủ",
      explication: "En mai 1954, l'armée française est battue à Ðiện Biên Phủ par le Viêt-minh d'Hô Chi Minh. Les accords de Genève mettent fin à la guerre d'Indochine."
    },
    {
      id: "bandung", theme: "Décolonisation", niveau: "moyen",
      titre: "Une conférence réunit les pays nouvellement indépendants d'Asie et d'Afrique",
      personnage: { nom: "Soekarno", role: "Président de l'Indonésie" },
      lieu: { nom: "Bandung (Indonésie)", lat: -6.92, lng: 107.61, rayonKm: 400 },
      annee: 1955, margeErreur: 1,
      explication: "En 1955, la conférence de Bandung, accueillie par Soekarno, condamne le colonialisme. Les pays du tiers-monde affirment leur volonté de ne pas choisir entre les deux blocs."
    },
    {
      id: "ghana", theme: "Décolonisation", niveau: "difficile",
      titre: "Première colonie d'Afrique noire à obtenir son indépendance",
      personnage: { nom: "Kwame Nkrumah", role: "Leader de l'indépendance du Ghana" },
      lieu: { nom: "Accra (Ghana)", lat: 5.56, lng: -0.2, rayonKm: 400 },
      annee: 1957, margeErreur: 1,
      explication: "En 1957, l'ancienne Gold Coast britannique devient indépendante sous le nom de Ghana, avec Kwame Nkrumah. Elle ouvre la voie aux indépendances africaines de 1960."
    },
    {
      id: "vote-femmes", theme: "Société française", niveau: "moyen",
      titre: "Une ordonnance accorde enfin le droit de vote aux femmes",
      personnage: { nom: "Charles de Gaulle", role: "Chef du Gouvernement provisoire" },
      lieu: { nom: "Alger", lat: 36.75, lng: 3.06, rayonKm: 200 },
      annee: 1944, margeErreur: 0,
      explication: "L'ordonnance du 21 avril 1944, prise à Alger par le gouvernement du général de Gaulle, accorde le droit de vote aux femmes. Elles votent pour la première fois en 1945."
    },
    {
      id: "contraception", theme: "Société française", niveau: "difficile",
      titre: "Une loi autorise la pilule contraceptive",
      personnage: { nom: "Lucien Neuwirth", role: "Député" },
      lieu: { nom: "Paris (Assemblée nationale)", lat: 48.862, lng: 2.318, rayonKm: 100 },
      annee: 1967, margeErreur: 1,
      explication: "La loi Neuwirth (1967) autorise la contraception. Elle marque une étape de l'émancipation des femmes, suivie de la loi Veil sur l'IVG en 1975."
    },
    {
      id: "mai-68", theme: "Société française", niveau: "moyen",
      titre: "Révolte étudiante et grève générale",
      personnage: { nom: "Daniel Cohn-Bendit", role: "Leader étudiant" },
      lieu: { nom: "Paris (Sorbonne)", lat: 48.848, lng: 2.343, rayonKm: 100 },
      annee: 1968, margeErreur: 0,
      image: "Mai 68",
      explication: "En mai 1968, une révolte étudiante partie de Nanterre et de la Sorbonne déclenche la plus grande grève générale de l'histoire de France. La société se libéralise."
    },
    {
      id: "peine-de-mort", theme: "Société française", niveau: "moyen",
      titre: "Abolition de la peine de mort en France",
      personnage: { nom: "Robert Badinter", role: "Garde des Sceaux, ministre de la Justice" },
      lieu: { nom: "Paris (Assemblée nationale)", lat: 48.862, lng: 2.318, rayonKm: 100 },
      annee: 1981, margeErreur: 1,
      explication: "En 1981, sous la présidence de François Mitterrand, le ministre Robert Badinter fait voter l'abolition de la peine de mort."
    },
    {
      id: "pacte-germano-sovietique", theme: "Totalitarismes", niveau: "difficile",
      titre: "Deux dictatures ennemies signent un pacte de non-agression",
      personnage: { nom: "Viatcheslav Molotov", role: "Ministre soviétique des Affaires étrangères" },
      lieu: { nom: "Moscou", lat: 55.752, lng: 37.617, rayonKm: 250 },
      annee: 1939, margeErreur: 0,
      explication: "Le 23 août 1939, l'URSS et l'Allemagne nazie signent à Moscou un pacte de non-agression (pacte Molotov-Ribbentrop). Il prévoit en secret le partage de la Pologne, envahie une semaine plus tard."
    },
    {
      id: "evian", theme: "Décolonisation", niveau: "difficile",
      titre: "Des accords signés au bord du lac Léman mettent fin à la guerre d'Algérie",
      personnage: { nom: "Louis Joxe", role: "Ministre chargé des affaires algériennes" },
      lieu: { nom: "Évian-les-Bains", lat: 46.4, lng: 6.59, rayonKm: 100 },
      annee: 1962, margeErreur: 0,
      vuDailleurs: "En Algérie, on célèbre l'indépendance le 5 juillet 1962, au terme d'une guerre qui a fait des centaines de milliers de morts algériens.",
      explication: "Les accords d'Évian (18 mars 1962), négociés par Louis Joxe pour la France avec le FLN, mettent fin à la guerre d'Algérie. L'Algérie devient indépendante en juillet 1962."
    },
    {
      id: "evita", theme: "Amérique latine au XXe siècle", niveau: "moyen",
      titre: "Une première dame très populaire obtient le droit de vote des femmes",
      personnage: { nom: "Eva Perón", role: "Première dame d'Argentine" },
      lieu: { nom: "Buenos Aires", lat: -34.6, lng: -58.38, rayonKm: 300 },
      annee: 1947, margeErreur: 1,
      explication: "En 1947, sous l'impulsion d'Eva Perón, « Evita », les Argentines obtiennent le droit de vote. Très aimée des plus pauvres, elle meurt en 1952, à 33 ans."
    },
    {
      id: "castro", theme: "Amérique latine au XXe siècle", niveau: "facile",
      titre: "Des révolutionnaires barbus prennent le pouvoir sur une île des Caraïbes",
      titreFacile: "Des révolutionnaires prennent le pouvoir sur une île des Caraïbes",
      personnage: { nom: "Fidel Castro", role: "Révolutionnaire cubain" },
      lieu: { nom: "La Havane (Cuba)", lat: 23.11, lng: -82.37, rayonKm: 300 },
      annee: 1959, margeErreur: 0,
      explication: "Le 1er janvier 1959, Fidel Castro et ses guérilleros renversent le dictateur Batista. Cuba devient un régime communiste allié de l'URSS, à 150 km des États-Unis."
    },
    {
      id: "che-guevara", theme: "Amérique latine au XXe siècle", niveau: "facile",
      titre: "Un célèbre révolutionnaire argentin est capturé et exécuté en Bolivie",
      titreFacile: "Un révolutionnaire au béret étoilé meurt dans les montagnes de Bolivie",
      personnage: { nom: "Che Guevara", role: "Révolutionnaire argentin" },
      lieu: { nom: "La Higuera (Bolivie)", lat: -18.79, lng: -64.21, rayonKm: 300 },
      annee: 1967, margeErreur: 0,
      explication: "Compagnon de Fidel Castro, Ernesto « Che » Guevara tente de lancer une guérilla en Bolivie. Capturé, il est exécuté à La Higuera le 9 octobre 1967. Son portrait au béret est célèbre dans le monde entier."
    },
    {
      id: "allende", theme: "Amérique latine au XXe siècle", niveau: "moyen",
      titre: "Un coup d'État militaire renverse un président élu en Amérique du Sud",
      personnage: { nom: "Salvador Allende", role: "Président du Chili" },
      lieu: { nom: "Santiago (Chili)", lat: -33.45, lng: -70.66, rayonKm: 300 },
      annee: 1973, margeErreur: 0,
      explication: "Le 11 septembre 1973, l'armée du général Pinochet bombarde le palais présidentiel de Santiago ; le président Salvador Allende meurt. Une dictature s'installe jusqu'en 1990."
    },
    {
      id: "evo-morales", theme: "Amérique latine au XXe siècle", niveau: "moyen",
      titre: "Un dirigeant paysan devient le premier président amérindien de son pays",
      personnage: { nom: "Evo Morales", role: "Syndicaliste aymara" },
      lieu: { nom: "La Paz (Bolivie)", lat: -16.5, lng: -68.15, rayonKm: 300 },
      annee: 2006, margeErreur: 1,
      explication: "En 2006, Evo Morales devient le premier président amérindien de la Bolivie, un pays où la majorité des habitants sont d'origine amérindienne."
    },
    {
      id: "nehru", theme: "Asie au XXe siècle", niveau: "moyen",
      titre: "Un grand pays d'Asie devient indépendant à minuit",
      personnage: { nom: "Jawaharlal Nehru", role: "Premier ministre indien" },
      lieu: { nom: "New Delhi", lat: 28.61, lng: 77.21, rayonKm: 400 },
      annee: 1947, margeErreur: 0,
      vuDailleurs: "L'indépendance s'accompagne de la Partition entre l'Inde et le Pakistan : des millions de personnes doivent fuir et des centaines de milliers meurent.",
      explication: "Le 15 août 1947 à minuit, l'Inde devient indépendante. Jawaharlal Nehru, compagnon de Gandhi, devient le premier chef de son gouvernement."
    },
    {
      id: "sadako", theme: "Seconde Guerre mondiale", niveau: "facile",
      titre: "Une fillette malade plie des grues en papier en souhaitant la paix",
      titreFacile: "Une petite fille plie des grues en papier pour la paix",
      personnage: { nom: "Sadako Sasaki", role: "Écolière japonaise" },
      lieu: { nom: "Hiroshima", lat: 34.39, lng: 132.45, rayonKm: 300 },
      annee: 1955, margeErreur: 1,
      explication: "Exposée à la bombe atomique d'Hiroshima à 2 ans, Sadako Sasaki tombe malade en 1955. Elle plie des centaines de grues en papier, symbole de vœu au Japon. Elle est devenue un symbole de paix."
    },
    {
      id: "lee-kuan-yew", theme: "Asie au XXe siècle", niveau: "difficile",
      titre: "Une petite île devient indépendante et deviendra l'un des pays les plus riches du monde",
      personnage: { nom: "Lee Kuan Yew", role: "Premier ministre" },
      lieu: { nom: "Singapour", lat: 1.29, lng: 103.85, rayonKm: 300 },
      annee: 1965, margeErreur: 0,
      explication: "En 1965, Singapour devient un État indépendant. Sous Lee Kuan Yew, ce petit port sans ressources naturelles devient l'un des pays les plus riches du monde."
    },
    {
      id: "deng-xiaoping", theme: "Asie au XXe siècle", niveau: "difficile",
      titre: "Un dirigeant ouvre son pays communiste au commerce avec le monde",
      personnage: { nom: "Deng Xiaoping", role: "Dirigeant chinois" },
      lieu: { nom: "Shenzhen (Chine)", lat: 22.54, lng: 114.06, rayonKm: 300 },
      annee: 1980, margeErreur: 2,
      explication: "À partir de 1978-1980, Deng Xiaoping ouvre la Chine aux entreprises étrangères, notamment à Shenzhen, alors petit village de pêcheurs devenu une métropole de plus de 17 millions d'habitants."
    },
    {
      id: "lumumba", theme: "Décolonisation", niveau: "moyen",
      titre: "Un jeune Premier ministre prononce un discours célèbre le jour de l'indépendance de son pays",
      personnage: { nom: "Patrice Lumumba", role: "Premier ministre du Congo" },
      lieu: { nom: "Léopoldville (Kinshasa)", lat: -4.32, lng: 15.31, rayonKm: 400 },
      annee: 1960, margeErreur: 0,
      explication: "Le 30 juin 1960, jour de l'indépendance du Congo belge, Patrice Lumumba dénonce les souffrances de la colonisation devant le roi des Belges. Il est assassiné en 1961."
    },
    {
      id: "sankara", theme: "Décolonisation", niveau: "difficile",
      titre: "Un jeune président rebaptise son pays « le pays des hommes intègres »",
      personnage: { nom: "Thomas Sankara", role: "Président du Burkina Faso" },
      lieu: { nom: "Ouagadougou", lat: 12.37, lng: -1.52, rayonKm: 300 },
      annee: 1984, margeErreur: 0,
      explication: "En 1984, Thomas Sankara rebaptise la Haute-Volta « Burkina Faso », le « pays des hommes intègres ». Il lance de grandes campagnes de vaccination et d'alphabétisation. Il est assassiné en 1987."
    },
    {
      id: "mabo", theme: "Décolonisation", niveau: "difficile",
      titre: "La justice reconnaît que l'Australie n'était pas une « terre vide » avant les colons",
      personnage: { nom: "Eddie Mabo", role: "Militant des îles du détroit de Torrès" },
      lieu: { nom: "Île Murray (Mer, détroit de Torrès)", lat: -9.93, lng: 144.05, rayonKm: 400 },
      annee: 1992, margeErreur: 0,
      explication: "En 1992, après dix ans de combat d'Eddie Mabo, la Haute Cour d'Australie reconnaît que les peuples autochtones possédaient leurs terres avant l'arrivée des Britanniques."
    },
    {
      id: "rosa-parks", theme: "Guerre froide", niveau: "facile",
      titre: "Une couturière noire refuse de céder sa place à un Blanc dans un bus",
      titreFacile: "Une femme refuse de laisser sa place à un Blanc dans le bus",
      personnage: { nom: "Rosa Parks", role: "Couturière, militante des droits civiques" },
      lieu: { nom: "Montgomery (Alabama)", lat: 32.38, lng: -86.3, rayonKm: 300 },
      annee: 1955, margeErreur: 0,
      explication: "Le 1er décembre 1955, Rosa Parks refuse de céder sa place à un passager blanc. Son arrestation déclenche un boycott des bus mené par Martin Luther King, qui fait reculer la ségrégation."
    },
    {
      id: "indira-gandhi", theme: "Asie au XXe siècle", niveau: "moyen",
      titre: "Une femme devient Première ministre de la plus grande démocratie du monde",
      personnage: { nom: "Indira Gandhi", role: "Première ministre de l'Inde" },
      lieu: { nom: "New Delhi", lat: 28.61, lng: 77.21, rayonKm: 400 },
      annee: 1966, margeErreur: 0,
      explication: "En 1966, Indira Gandhi, fille de Nehru, devient Première ministre de l'Inde. Elle gouverne jusqu'en 1977 puis de 1980 à son assassinat en 1984."
    },
    {
      id: "sirleaf", theme: "Décolonisation", niveau: "difficile",
      titre: "La première femme élue à la tête d'un pays africain",
      personnage: { nom: "Ellen Johnson Sirleaf", role: "Présidente du Liberia" },
      lieu: { nom: "Monrovia (Liberia)", lat: 6.3, lng: -10.8, rayonKm: 300 },
      annee: 2006, margeErreur: 1,
      explication: "En janvier 2006, après une longue guerre civile, Ellen Johnson Sirleaf devient présidente du Liberia : la première femme élue chef d'État en Afrique. Elle reçoit le prix Nobel de la paix en 2011."
    },
    {
      id: "malala", theme: "Asie au XXe siècle", niveau: "facile",
      titre: "Une adolescente qui défend l'école pour les filles survit à une attaque",
      titreFacile: "Une adolescente se bat pour que les filles puissent aller à l'école",
      personnage: { nom: "Malala Yousafzai", role: "Militante pakistanaise pour l'éducation" },
      lieu: { nom: "Mingora (Pakistan)", lat: 34.78, lng: 72.36, rayonKm: 400 },
      annee: 2012, margeErreur: 1,
      explication: "En 2012, Malala Yousafzai, 15 ans, est blessée par des talibans parce qu'elle défend le droit des filles à l'école. Elle survit et reçoit en 2014, à 17 ans, le prix Nobel de la paix."
    }
  ]
};

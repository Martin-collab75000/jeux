// Thème « Nature ». Chaque événement relie un PERSONNAGE, un LIEU et une DATE.
// niveau : facile / moyen / difficile ; titreFacile : intitulé simplifié pour le niveau Facile.
const PACK_PLANTES = {
  id: "plantes",
  titre: "Nature",
  description: "Plantes, animaux et protection de la nature.",
  icone: "🦋",
  evenements: [
    {
      id: "tabac-colomb", theme: "Découvertes et voyages", niveau: "facile",
      titre: "Des marins européens voient pour la première fois des habitants fumer du tabac",
      titreFacile: "Des marins découvrent le tabac en Amérique",
      personnage: { nom: "Christophe Colomb", role: "Navigateur génois au service de l'Espagne" },
      lieu: { nom: "Cuba", lat: 21.5, lng: -79.5, rayonKm: 500 },
      annee: 1492, margeErreur: 2,
      vuDailleurs: "Les peuples d'Amérique cultivaient et utilisaient le tabac depuis des milliers d'années, notamment lors de cérémonies.",
      image: "Tabac",
      imageNom: "Le tabac",
      explication: "En novembre 1492, les marins de Christophe Colomb observent à Cuba des habitants qui fument des feuilles de tabac. La plante arrive ensuite en Europe."
    },
    {
      id: "tulipe", theme: "Découvertes et voyages", niveau: "difficile",
      titre: "Les premiers bulbes de tulipe arrivent d'Orient en Europe",
      personnage: { nom: "Ogier Ghislain de Busbecq", role: "Ambassadeur auprès du sultan Soliman" },
      lieu: { nom: "Constantinople (Istanbul)", lat: 41.01, lng: 28.98, rayonKm: 400 },
      annee: 1554, margeErreur: 5,
      image: "Tulipe",
      imageNom: "La tulipe",
      explication: "Vers 1554, l'ambassadeur Busbecq envoie depuis Constantinople des bulbes de tulipe à Vienne. Un siècle plus tard, les Pays-Bas connaissent la « tulipomanie »."
    },
    {
      id: "nicot", theme: "Découvertes et voyages", niveau: "moyen",
      titre: "Un ambassadeur envoie du tabac à la reine de France",
      personnage: { nom: "Jean Nicot", role: "Ambassadeur de France au Portugal" },
      lieu: { nom: "Lisbonne", lat: 38.72, lng: -9.14, rayonKm: 300 },
      annee: 1560, margeErreur: 3,
      explication: "En 1560, Jean Nicot envoie depuis Lisbonne de la poudre de tabac à Catherine de Médicis. La plante (Nicotiana) et la nicotine portent son nom."
    },
    {
      id: "jardin-plantes", theme: "Jardins et savants", niveau: "difficile",
      titre: "Ouverture d'un jardin royal de plantes médicinales",
      personnage: { nom: "Guy de La Brosse", role: "Médecin du roi Louis XIII" },
      lieu: { nom: "Paris (Jardin des Plantes)", lat: 48.844, lng: 2.36, rayonKm: 100 },
      annee: 1635, margeErreur: 5,
      explication: "Le Jardin royal des plantes médicinales, voulu par Guy de La Brosse, ouvre à Paris vers 1635-1640. C'est l'actuel Jardin des Plantes."
    },
    {
      id: "cafe-martinique", theme: "Cultures et agriculture", niveau: "moyen",
      titre: "Un officier apporte un plant de café aux Antilles",
      personnage: { nom: "Gabriel de Clieu", role: "Officier de marine" },
      lieu: { nom: "Martinique", lat: 14.64, lng: -61.02, rayonKm: 300 },
      annee: 1721, margeErreur: 3,
      image: "Caféier",
      imageNom: "Le caféier",
      explication: "Vers 1720-1723, Gabriel de Clieu transporte un plant de caféier jusqu'en Martinique. La culture du café se répand ensuite dans les Antilles, grâce au travail des esclaves."
    },
    {
      id: "linne", theme: "Jardins et savants", niveau: "moyen",
      titre: "Chaque plante reçoit un nom en deux mots latins",
      personnage: { nom: "Carl von Linné", role: "Botaniste suédois" },
      lieu: { nom: "Uppsala (Suède)", lat: 59.858, lng: 17.639, rayonKm: 300 },
      annee: 1753, margeErreur: 3,
      explication: "En 1753, Carl von Linné publie à Uppsala une classification où chaque plante porte deux noms latins (genre et espèce). Ce système est toujours utilisé."
    },
    {
      id: "bougainvillier", theme: "Découvertes et voyages", niveau: "difficile",
      titre: "Un botaniste décrit pour la science européenne une plante grimpante aux fleurs violettes",
      personnage: { nom: "Philibert Commerson", role: "Botaniste de l'expédition de Bougainville" },
      lieu: { nom: "Rio de Janeiro", lat: -22.9, lng: -43.17, rayonKm: 400 },
      annee: 1767, margeErreur: 3,
      image: "Bougainvillier",
      imageNom: "Le bougainvillier",
      explication: "En 1767, lors du tour du monde de Bougainville, le botaniste Commerson (aidé de Jeanne Barret) décrit à Rio une plante qu'il nomme bougainvillier."
    },
    {
      id: "epices-poivre", theme: "Cultures et agriculture", niveau: "difficile",
      titre: "Un intendant fait pousser des épices volées aux Hollandais",
      personnage: { nom: "Pierre Poivre", role: "Intendant de l'Île de France (Maurice)" },
      lieu: { nom: "Jardin de Pamplemousses (île Maurice)", lat: -20.105, lng: 57.58, rayonKm: 400 },
      annee: 1770, margeErreur: 3,
      regions: ["afrique"],
      image: "Giroflier",
      imageNom: "Le giroflier",
      explication: "En 1770, Pierre Poivre réussit à acclimater à l'île Maurice des girofliers et des muscadiers, brisant le monopole hollandais sur ces épices."
    },
    {
      id: "parmentier", theme: "Cultures et agriculture", niveau: "facile",
      titre: "Un pharmacien fait aimer la pomme de terre aux Français",
      titreFacile: "Un savant fait aimer la pomme de terre aux Français",
      personnage: { nom: "Antoine Parmentier", role: "Pharmacien militaire" },
      lieu: { nom: "Paris (plaine des Sablons)", lat: 48.88, lng: 2.27, rayonKm: 100 },
      annee: 1786, margeErreur: 3,
      image: "Pomme de terre",
      imageNom: "La pomme de terre",
      explication: "Dans les années 1780, Parmentier cultive la pomme de terre près de Paris et en fait la promotion auprès de Louis XVI pour lutter contre les famines."
    },
    {
      id: "vanille", theme: "Cultures et agriculture", niveau: "facile",
      titre: "Un enfant esclave invente la pollinisation manuelle de la vanille",
      titreFacile: "Un enfant trouve comment faire pousser la vanille",
      personnage: { nom: "Edmond Albius", role: "Esclave de 12 ans à La Réunion" },
      lieu: { nom: "La Réunion", lat: -21.115, lng: 55.536, rayonKm: 300 },
      annee: 1841, margeErreur: 2,
      regions: ["afrique"],
      image: "Vanille",
      imageNom: "La vanille",
      explication: "En 1841, Edmond Albius, 12 ans, invente à La Réunion un geste simple pour polliniser la fleur de vanille à la main. Cette technique est encore utilisée partout."
    },
    {
      id: "the-fortune", theme: "Cultures et agriculture", niveau: "moyen",
      titre: "Un botaniste fait sortir en secret des plants de thé de Chine",
      personnage: { nom: "Robert Fortune", role: "Botaniste écossais", wiki: "Robert Fortune (botaniste)" },
      lieu: { nom: "Shanghai (Chine)", lat: 31.23, lng: 121.47, rayonKm: 600 },
      annee: 1848, margeErreur: 2,
      image: "Théier",
      imageNom: "Le théier",
      explication: "En 1848, Robert Fortune, déguisé, rapporte de Chine des plants et des graines de thé pour la Compagnie britannique des Indes. Le thé est ensuite cultivé en Inde."
    },
    {
      id: "phylloxera", theme: "Protéger la nature", niveau: "difficile",
      titre: "Un botaniste identifie l'insecte qui détruit les vignes françaises",
      personnage: { nom: "Jules-Émile Planchon", role: "Botaniste" },
      lieu: { nom: "Montpellier", lat: 43.61, lng: 3.88, rayonKm: 150 },
      annee: 1868, margeErreur: 3,
      explication: "En 1868, Planchon identifie le phylloxéra, un puceron venu d'Amérique qui ravage les vignes. La solution : greffer les vignes françaises sur des racines américaines."
    },
    {
      id: "hevea", theme: "Cultures et agriculture", niveau: "difficile",
      titre: "Un explorateur emporte des graines d'arbre à caoutchouc",
      personnage: { nom: "Henry Wickham", role: "Explorateur britannique", wiki: "Henry Alexander Wickham" },
      lieu: { nom: "Santarém (Amazonie, Brésil)", lat: -2.44, lng: -54.71, rayonKm: 600 },
      annee: 1876, margeErreur: 2,
      image: "Hevea brasiliensis",
      imageNom: "L'hévéa (arbre à caoutchouc)",
      explication: "En 1876, Henry Wickham fait sortir du Brésil 70 000 graines d'hévéa. Plantées en Asie, elles mettent fin au monopole brésilien du caoutchouc."
    },
    {
      id: "revolution-verte", theme: "Cultures et agriculture", niveau: "difficile",
      titre: "Des blés à haut rendement lancent la « révolution verte »",
      personnage: { nom: "Norman Borlaug", role: "Agronome américain, prix Nobel de la paix" },
      lieu: { nom: "Ciudad Obregón (Mexique)", lat: 27.49, lng: -109.94, rayonKm: 600 },
      annee: 1960, margeErreur: 10,
      regions: ["amerique-latine"],
      explication: "Dans les années 1950-1960, Norman Borlaug crée au Mexique des variétés de blé très productives. Elles réduisent les famines en Asie ; il reçoit le prix Nobel de la paix en 1970."
    },
    {
      id: "maathai", theme: "Protéger la nature", niveau: "moyen",
      titre: "Une femme lance un mouvement qui plante des millions d'arbres",
      personnage: { nom: "Wangari Maathai", role: "Militante écologiste kényane" },
      lieu: { nom: "Nairobi (Kenya)", lat: -1.29, lng: 36.82, rayonKm: 400 },
      annee: 1977, margeErreur: 2,
      explication: "En 1977, Wangari Maathai fonde le Mouvement de la ceinture verte au Kenya. Plus de 50 millions d'arbres ont été plantés. Elle reçoit le prix Nobel de la paix en 2004."
    },
    {
      id: "svalbard", theme: "Protéger la nature", niveau: "moyen",
      titre: "Une réserve mondiale de graines est creusée dans le permafrost",
      personnage: { nom: "Cary Fowler", role: "Initiateur de la réserve mondiale de semences" },
      lieu: { nom: "Svalbard (Norvège)", lat: 78.24, lng: 15.49, rayonKm: 500 },
      annee: 2008, margeErreur: 1,
      image: "Réserve mondiale de semences du Svalbard",
      imageNom: "La réserve de semences du Svalbard",
      explication: "En 2008 ouvre la réserve mondiale de semences du Svalbard, près du pôle Nord. Elle conserve plus d'un million d'échantillons de graines pour l'avenir de l'humanité."
    },
    {
      id: "cacao-cortes", theme: "Découvertes et voyages", niveau: "facile",
      titre: "Un conquérant espagnol découvre la boisson au cacao des Aztèques",
      titreFacile: "Un explorateur découvre le chocolat chez les Aztèques",
      personnage: { nom: "Hernán Cortés", role: "Conquistador espagnol" },
      lieu: { nom: "Tenochtitlan (Mexico)", lat: 19.433, lng: -99.133, rayonKm: 400 },
      annee: 1519, margeErreur: 2,
      vuDailleurs: "Pour les Aztèques, l'arrivée de Cortés marque le début de la conquête : leur capitale, Tenochtitlan, est détruite en 1521.",
      image: "Cacao",
      imageNom: "Le cacao",
      explication: "En 1519, Hernán Cortés arrive chez les Aztèques, qui boivent le « xocolatl », une boisson amère au cacao. Les Européens l'adoucissent avec du sucre : le chocolat conquiert l'Europe."
    },
    {
      id: "fraise-frezier", theme: "Découvertes et voyages", niveau: "facile",
      titre: "Un officier rapporte du Chili un fraisier aux gros fruits",
      titreFacile: "Un voyageur au nom rigolo rapporte des fraises du Chili",
      personnage: { nom: "Amédée-François Frézier", role: "Officier et ingénieur français" },
      lieu: { nom: "Concepción (Chili)", lat: -36.827, lng: -73.05, rayonKm: 400 },
      annee: 1714, margeErreur: 3,
      image: "Fraise",
      imageNom: "La fraise",
      explication: "En 1714, Amédée-François Frézier rapporte du Chili des fraisiers aux gros fruits. Croisés avec une espèce d'Amérique du Nord, ils donnent la fraise que nous mangeons aujourd'hui."
    },
    {
      id: "carver", theme: "Cultures et agriculture", niveau: "facile",
      titre: "Un savant invente des dizaines d'usages pour la cacahuète",
      titreFacile: "Un savant trouve plus de 100 façons d'utiliser la cacahuète",
      personnage: { nom: "George Washington Carver", role: "Agronome afro-américain" },
      lieu: { nom: "Tuskegee (Alabama, États-Unis)", lat: 32.43, lng: -85.71, rayonKm: 400 },
      annee: 1916, margeErreur: 5,
      explication: "Né esclave, George Washington Carver devient agronome à Tuskegee. En 1916, il publie 105 façons de cuisiner la cacahuète et pousse les fermiers du Sud à cultiver cette plante qui enrichit le sol."
    },
    {
      id: "muir", theme: "Protéger la nature", niveau: "moyen",
      titre: "Un naturaliste obtient la protection d'une vallée de séquoias géants",
      personnage: { nom: "John Muir", role: "Naturaliste écossais-américain" },
      lieu: { nom: "Yosemite (Californie)", lat: 37.865, lng: -119.538, rayonKm: 400 },
      annee: 1890, margeErreur: 2,
      image: "Parc national de Yosemite",
      imageNom: "La vallée de Yosemite",
      explication: "Grâce à John Muir, le parc national de Yosemite et ses séquoias géants sont protégés en 1890. Muir fonde en 1892 le Sierra Club, une des premières associations de protection de la nature."
    },
    {
      id: "banks", theme: "Découvertes et voyages", niveau: "difficile",
      titre: "Un botaniste récolte des centaines de plantes inconnues des Européens en Australie",
      personnage: { nom: "Joseph Banks", role: "Botaniste de l'expédition de James Cook" },
      lieu: { nom: "Botany Bay (Australie)", lat: -34.0, lng: 151.2, rayonKm: 500 },
      annee: 1770, margeErreur: 2,
      vuDailleurs: "Les Aborigènes connaissaient et utilisaient ces plantes depuis plus de 50 000 ans.",
      explication: "En 1770, lors du voyage de James Cook, Joseph Banks récolte tant de plantes nouvelles que la baie est baptisée Botany Bay. Il dirigera ensuite le jardin botanique de Kew."
    },
    {
      id: "buffon", theme: "Animaux", niveau: "difficile",
      titre: "Un naturaliste commence une immense « Histoire naturelle »",
      personnage: { nom: "Buffon", role: "Naturaliste, intendant du Jardin du roi", wiki: "Georges-Louis Leclerc de Buffon" },
      lieu: { nom: "Paris (Jardin du roi)", lat: 48.844, lng: 2.36, rayonKm: 100 },
      annee: 1749, margeErreur: 2,
      explication: "En 1749, Buffon publie les premiers volumes de son « Histoire naturelle », qui décrit les animaux, les minéraux et l'histoire de la Terre. Il en écrira 36."
    },
    {
      id: "anning", theme: "Animaux", niveau: "facile",
      titre: "Une jeune fille découvre le squelette d'un reptile marin géant dans une falaise",
      titreFacile: "Une petite fille trouve le squelette d'un monstre marin préhistorique",
      personnage: { nom: "Mary Anning", role: "Chasseuse de fossiles" },
      lieu: { nom: "Lyme Regis (Angleterre)", lat: 50.725, lng: -2.937, rayonKm: 150 },
      annee: 1811, margeErreur: 2,
      image: "Ichthyosaure",
      imageNom: "L'ichtyosaure",
      explication: "Vers 1811, Mary Anning, 12 ans, et son frère découvrent à Lyme Regis le premier squelette complet d'ichtyosaure. Elle deviendra une grande paléontologue."
    },
    {
      id: "yellowstone", theme: "Protéger la nature", niveau: "moyen",
      titre: "Création du premier parc national du monde",
      personnage: { nom: "Ulysses Grant", role: "Président des États-Unis" },
      lieu: { nom: "Yellowstone (Wyoming)", lat: 44.6, lng: -110.5, rayonKm: 400 },
      annee: 1872, margeErreur: 1,
      image: "Parc national de Yellowstone",
      imageNom: "Le parc de Yellowstone",
      explication: "En 1872, le président Ulysses Grant crée le parc national de Yellowstone, célèbre pour ses geysers et ses bisons. C'est le premier parc national du monde."
    },
    {
      id: "goodall", theme: "Animaux", niveau: "facile",
      titre: "Une jeune Anglaise commence à observer les chimpanzés en Afrique",
      titreFacile: "Une jeune femme vit au milieu des chimpanzés pour les étudier",
      personnage: { nom: "Jane Goodall", role: "Primatologue britannique" },
      lieu: { nom: "Gombe (Tanzanie)", lat: -4.68, lng: 29.63, rayonKm: 400 },
      annee: 1960, margeErreur: 1,
      image: "Chimpanzé commun",
      imageNom: "Le chimpanzé",
      explication: "En 1960, Jane Goodall commence à étudier les chimpanzés de Gombe. Elle découvre qu'ils fabriquent des outils, ce qu'on croyait réservé aux humains."
    },
    {
      id: "carson", theme: "Protéger la nature", niveau: "moyen",
      titre: "Un livre alerte sur les dangers des pesticides pour les oiseaux",
      personnage: { nom: "Rachel Carson", role: "Biologiste américaine" },
      lieu: { nom: "Silver Spring (Maryland)", lat: 39.0, lng: -77.03, rayonKm: 400 },
      annee: 1962, margeErreur: 1,
      explication: "En 1962, Rachel Carson publie « Printemps silencieux », qui montre les ravages des pesticides comme le DDT sur les oiseaux. Le livre lance le mouvement écologiste."
    },
    {
      id: "fossey", theme: "Animaux", niveau: "moyen",
      titre: "Une scientifique américaine étudie et protège les gorilles des montagnes",
      personnage: { nom: "Dian Fossey", role: "Primatologue américaine" },
      lieu: { nom: "Karisoke (Rwanda)", lat: -1.43, lng: 29.58, rayonKm: 400 },
      annee: 1967, margeErreur: 1,
      image: "Gorille des montagnes",
      imageNom: "Le gorille des montagnes",
      explication: "En 1967, Dian Fossey s'installe au Rwanda pour étudier les gorilles des montagnes. Elle lutte contre les braconniers jusqu'à son assassinat en 1985."
    },
    {
      id: "dolly", theme: "Animaux", niveau: "facile",
      titre: "Naissance du premier mammifère cloné à partir d'une cellule adulte",
      titreFacile: "Une brebis est la première copie d'un animal adulte",
      personnage: { nom: "Ian Wilmut", role: "Biologiste britannique" },
      lieu: { nom: "Roslin (Écosse)", lat: 55.86, lng: -3.16, rayonKm: 200 },
      annee: 1996, margeErreur: 1,
      image: "Dolly (brebis)",
      imageNom: "La brebis Dolly",
      explication: "En 1996, en Écosse, l'équipe de Ian Wilmut fait naître la brebis Dolly, premier mammifère cloné à partir d'une cellule d'un animal adulte."
    },
    {
      id: "thunberg", theme: "Protéger la nature", niveau: "facile",
      titre: "Une adolescente commence une grève de l'école pour le climat",
      titreFacile: "Une adolescente fait la grève de l'école pour sauver le climat",
      personnage: { nom: "Greta Thunberg", role: "Militante pour le climat" },
      lieu: { nom: "Stockholm", lat: 59.33, lng: 18.07, rayonKm: 200 },
      annee: 2018, margeErreur: 0,
      explication: "En août 2018, Greta Thunberg, 15 ans, s'assoit devant le Parlement suédois avec une pancarte « Grève de l'école pour le climat ». Des millions de jeunes l'imitent dans le monde."
    },
    {
      id: "chico-mendes", theme: "Protéger la nature", niveau: "moyen",
      titre: "Un récolteur de caoutchouc défend la forêt amazonienne contre la déforestation",
      personnage: { nom: "Chico Mendes", role: "Seringueiro (récolteur de caoutchouc) et syndicaliste" },
      lieu: { nom: "Xapuri (Brésil)", lat: -10.65, lng: -68.5, rayonKm: 400 },
      annee: 1988, margeErreur: 0,
      explication: "Chico Mendes défend la forêt amazonienne et ceux qui en vivent. Assassiné en 1988 par un grand propriétaire, il devient un symbole mondial de la protection de l'Amazonie."
    },
    {
      id: "panda-harkness", theme: "Animaux", niveau: "difficile",
      titre: "Une exploratrice rapporte en Amérique le premier panda géant vivant",
      personnage: { nom: "Ruth Harkness", role: "Exploratrice américaine", wiki: "Panda géant" },
      lieu: { nom: "Sichuan (Chine)", lat: 31.0, lng: 103.0, rayonKm: 500 },
      annee: 1936, margeErreur: 1,
      image: "Panda géant",
      imageNom: "Le panda géant",
      explication: "En 1936, Ruth Harkness rapporte du Sichuan un bébé panda, Su Lin, le premier panda géant vivant vu hors de Chine. Le panda deviendra le symbole de la protection des animaux."
    },
    {
      id: "chipko", theme: "Protéger la nature", niveau: "moyen",
      titre: "Des villageoises enlacent les arbres pour empêcher qu'on les coupe",
      personnage: { nom: "Gaura Devi", role: "Villageoise, figure du mouvement Chipko" },
      lieu: { nom: "Reni (Himalaya, Inde)", lat: 30.6, lng: 79.75, rayonKm: 400 },
      annee: 1974, margeErreur: 1,
      explication: "En 1974, dans le village de Reni, Gaura Devi et d'autres femmes entourent les arbres de leurs bras pour empêcher des bûcherons de les abattre. Le mouvement Chipko (« enlacer ») devient célèbre dans le monde."
    },
    {
      id: "merian", theme: "Animaux", niveau: "difficile",
      titre: "Une artiste naturaliste part dessiner les insectes et les plantes d'Amérique du Sud",
      personnage: { nom: "Maria Sibylla Merian", role: "Naturaliste et peintre allemande" },
      lieu: { nom: "Paramaribo (Suriname)", lat: 5.85, lng: -55.2, rayonKm: 400 },
      annee: 1699, margeErreur: 2,
      explication: "En 1699, à 52 ans, Maria Sibylla Merian part avec sa fille au Suriname pour dessiner les insectes et leurs métamorphoses. Son livre, publié en 1705, est un chef-d'œuvre scientifique."
    },
    {
      id: "cerisiers-washington", theme: "Jardins et savants", niveau: "facile",
      titre: "Un pays d'Asie offre 3 000 cerisiers en fleurs à la capitale d'un pays ami",
      personnage: { nom: "Yukio Ozaki", role: "Maire de Tokyo" },
      lieu: { nom: "Washington", lat: 38.885, lng: -77.036, rayonKm: 300 },
      annee: 1912, margeErreur: 0,
      regions: ["amerique-nord","asie"],
      explication: "En 1912, le maire de Tokyo, Yukio Ozaki, offre 3 000 cerisiers à Washington en signe d'amitié. Chaque printemps, leur floraison attire plus d'un million de visiteurs."
    },
    {
      id: "coelacanthe", theme: "Animaux", niveau: "moyen",
      titre: "Une jeune conservatrice de musée reconnaît dans la pêche d'un chalutier un poisson qu'on croyait disparu depuis les dinosaures",
      personnage: { nom: "Marjorie Courtenay-Latimer", role: "Conservatrice de musée sud-africaine" },
      lieu: { nom: "East London (Afrique du Sud)", lat: -33.015, lng: 27.91, rayonKm: 400 },
      annee: 1938, margeErreur: 0,
      image: "Cœlacanthe", imageNom: "Le cœlacanthe",
      explication: "En décembre 1938, Marjorie Courtenay-Latimer découvre un cœlacanthe parmi des poissons pêchés. On le connaissait seulement par des fossiles de plus de 66 millions d'années : un « fossile vivant » !"
    },
    {
      id: "wwf", theme: "Protéger la nature", niveau: "moyen",
      titre: "Des naturalistes fondent une association de protection de la nature qui choisit un panda comme logo",
      personnage: { nom: "Peter Scott", role: "Naturaliste britannique, dessinateur du logo" },
      lieu: { nom: "Morges (Suisse)", lat: 46.511, lng: 6.498, rayonKm: 200 },
      annee: 1961, margeErreur: 0,
      explication: "En 1961, le WWF (Fonds mondial pour la nature) est créé à Morges, en Suisse. Peter Scott dessine le panda, inspiré de Chi Chi, une femelle panda du zoo de Londres."
    },
    {
      id: "attenborough", theme: "Animaux", niveau: "moyen",
      titre: "Un naturaliste présente à la télévision une grande série qui raconte toute l'histoire de la vie sur Terre",
      personnage: { nom: "David Attenborough", role: "Naturaliste et présentateur britannique" },
      lieu: { nom: "Londres (BBC)", lat: 51.51, lng: -0.13, rayonKm: 200 },
      annee: 1979, margeErreur: 0,
      explication: "En 1979, la BBC diffuse « La Vie sur Terre », présentée par David Attenborough. Filmée dans près de 40 pays, elle invente le grand documentaire animalier moderne."
    },
    {
      id: "jardin-padoue", theme: "Jardins et savants", niveau: "difficile",
      titre: "Une université crée un jardin pour cultiver les plantes qui servent à soigner : c'est l'un des plus anciens jardins botaniques du monde",
      personnage: { nom: "Francesco Bonafede", role: "Professeur de médecine" },
      lieu: { nom: "Padoue", lat: 45.399, lng: 11.881, rayonKm: 200 },
      annee: 1545, margeErreur: 0,
      explication: "En 1545, l'université de Padoue crée un jardin des « simples », les plantes médicinales. Il existe toujours au même endroit et il est inscrit au patrimoine mondial de l'UNESCO."
    }
  ]
};

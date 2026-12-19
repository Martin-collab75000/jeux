// Thème « Sciences et inventions ». Chaque événement relie un PERSONNAGE, un LIEU et une DATE.
// niveau : facile / moyen / difficile ; titreFacile : intitulé simplifié pour le niveau Facile.
const PACK_SCIENCES = {
  id: "sciences",
  titre: "Sciences et inventions",
  description: "Savants et inventeurs qui ont changé le monde.",
  icone: "🔬",
  evenements: [
    {
      id: "gutenberg", theme: "Inventions", niveau: "facile",
      titre: "L'invention de l'imprimerie à caractères mobiles",
      titreFacile: "L'invention de l'imprimerie : on fabrique des livres beaucoup plus vite",
      personnage: { nom: "Gutenberg", role: "Orfèvre et imprimeur allemand", wiki: "Johannes Gutenberg" },
      lieu: { nom: "Mayence (Allemagne)", lat: 49.999, lng: 8.274, rayonKm: 150 },
      annee: 1455, margeErreur: 5,
      image: "Bible de Gutenberg",
      imageNom: "La Bible de Gutenberg",
      explication: "Vers 1450-1455, Gutenberg met au point l'imprimerie à Mayence et imprime une Bible. Les livres deviennent moins chers et les idées circulent plus vite."
    },
    {
      id: "pasteur", theme: "Médecine et vivant", niveau: "facile",
      titre: "Premier vaccin contre la rage testé sur un enfant",
      titreFacile: "Un savant sauve un enfant grâce au vaccin contre la rage",
      personnage: { nom: "Louis Pasteur", role: "Scientifique français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1885, margeErreur: 1,
      explication: "En 1885, Louis Pasteur vaccine le petit Joseph Meister, mordu par un chien enragé. L'enfant survit : c'est le premier succès du vaccin contre la rage."
    },
    {
      id: "marie-curie", theme: "Physique et chimie", niveau: "facile",
      titre: "Un couple de savants découvre le radium",
      titreFacile: "Une savante découvre un nouvel élément : le radium",
      personnage: { nom: "Marie Curie", role: "Physicienne et chimiste" },
      lieu: { nom: "Paris", lat: 48.842, lng: 2.344, rayonKm: 100 },
      annee: 1898, margeErreur: 2,
      explication: "En 1898, à Paris, Marie et Pierre Curie découvrent le polonium et le radium. Marie Curie sera la première femme prix Nobel (1903), et la seule personne récompensée en physique et en chimie."
    },
    {
      id: "newton-pomme", theme: "Physique et chimie", niveau: "facile",
      titre: "La chute d'une pomme inspire la théorie de la gravitation",
      titreFacile: "Une pomme tombe d'un arbre et donne une grande idée à un savant",
      personnage: { nom: "Isaac Newton", role: "Savant anglais" },
      lieu: { nom: "Woolsthorpe (Angleterre)", lat: 52.809, lng: -0.631, rayonKm: 200 },
      annee: 1666, margeErreur: 2,
      explication: "Selon la légende, c'est en voyant tomber une pomme dans le jardin de sa maison de Woolsthorpe, vers 1666, qu'Isaac Newton a l'idée de la gravitation universelle. Le pommier existe toujours !"
    },
    {
      id: "darwin", theme: "Médecine et vivant", niveau: "facile",
      titre: "Un naturaliste observe des espèces uniques sur des îles du Pacifique",
      titreFacile: "Un savant observe des plantes et des animaux uniques sur des îles",
      personnage: { nom: "Charles Darwin", role: "Naturaliste anglais" },
      lieu: { nom: "Îles Galápagos", lat: -0.83, lng: -90.98, rayonKm: 500 },
      annee: 1835, margeErreur: 2,
      explication: "En 1835, Charles Darwin étudie la faune et la flore des Galápagos. Ses observations l'aident à formuler la théorie de l'évolution des espèces (1859)."
    },
    {
      id: "mendel", theme: "Médecine et vivant", niveau: "moyen",
      titre: "Un moine découvre les lois de l'hérédité en croisant des pois",
      personnage: { nom: "Gregor Mendel", role: "Moine et botaniste" },
      lieu: { nom: "Brno (République tchèque)", lat: 49.19, lng: 16.61, rayonKm: 200 },
      annee: 1865, margeErreur: 3,
      explication: "En 1865, Gregor Mendel présente à Brno ses expériences sur les pois. Il découvre les lois de l'hérédité, base de la génétique."
    },
    {
      id: "copernic", theme: "Astronomie et espace", niveau: "difficile",
      titre: "Un livre affirme que la Terre tourne autour du Soleil",
      personnage: { nom: "Nicolas Copernic", role: "Astronome polonais" },
      lieu: { nom: "Frombork (Pologne)", lat: 54.36, lng: 19.68, rayonKm: 200 },
      annee: 1543, margeErreur: 1,
      image: "De revolutionibus orbium coelestium",
      imageNom: "Le livre de Copernic",
      explication: "En 1543, l'année de sa mort, Copernic publie un livre qui place le Soleil au centre de l'Univers, et non la Terre. Cette idée bouleverse la science."
    },
    {
      id: "galilee", theme: "Astronomie et espace", niveau: "facile",
      titre: "Un savant pointe une lunette vers le ciel et découvre les lunes de Jupiter",
      titreFacile: "Un savant regarde le ciel avec une lunette et découvre des lunes autour de Jupiter",
      personnage: { nom: "Galilée", role: "Savant italien", wiki: "Galilée (savant)" },
      lieu: { nom: "Padoue (Italie)", lat: 45.407, lng: 11.876, rayonKm: 150 },
      annee: 1610, margeErreur: 2,
      image: "Lunette de Galilée",
      imageNom: "La lunette astronomique",
      explication: "En 1610, à Padoue, Galilée observe le ciel avec une lunette qu'il a améliorée et découvre quatre lunes autour de Jupiter. Il défend l'idée que la Terre tourne autour du Soleil, ce qui lui vaut un procès en 1633."
    },
    {
      id: "watt", theme: "Inventions", niveau: "moyen",
      titre: "Une machine à vapeur bien plus efficace lance la révolution industrielle",
      personnage: { nom: "James Watt", role: "Ingénieur écossais" },
      lieu: { nom: "Glasgow", lat: 55.86, lng: -4.25, rayonKm: 200 },
      annee: 1769, margeErreur: 2,
      image: "Machine à vapeur",
      imageNom: "La machine à vapeur",
      explication: "En 1769, James Watt fait breveter une machine à vapeur beaucoup plus efficace. Elle fait tourner usines, pompes puis locomotives : c'est la révolution industrielle."
    },
    {
      id: "braille", theme: "Inventions", niveau: "facile",
      titre: "Un jeune aveugle invente une écriture en points en relief",
      titreFacile: "Un jeune aveugle invente une écriture pour lire avec les doigts",
      personnage: { nom: "Louis Braille", role: "Professeur à l'Institut des jeunes aveugles" },
      lieu: { nom: "Paris", lat: 48.848, lng: 2.314, rayonKm: 100 },
      annee: 1829, margeErreur: 2,
      image: "Braille",
      imageNom: "L'écriture braille",
      explication: "En 1829, Louis Braille, aveugle depuis l'enfance, publie à Paris son système d'écriture en points en relief. Il est utilisé dans le monde entier."
    },
    {
      id: "lovelace", theme: "Inventions", niveau: "difficile",
      titre: "Une mathématicienne écrit le premier programme informatique",
      personnage: { nom: "Ada Lovelace", role: "Mathématicienne britannique" },
      lieu: { nom: "Londres", lat: 51.507, lng: -0.128, rayonKm: 150 },
      annee: 1843, margeErreur: 2,
      explication: "En 1843, Ada Lovelace décrit comment la « machine analytique » de Charles Babbage pourrait calculer des nombres : c'est considéré comme le premier programme informatique."
    },
    {
      id: "bell", theme: "Inventions", niveau: "moyen",
      titre: "Le premier appel téléphonique de l'histoire",
      personnage: { nom: "Alexander Graham Bell", role: "Inventeur" },
      lieu: { nom: "Boston", lat: 42.36, lng: -71.06, rayonKm: 300 },
      annee: 1876, margeErreur: 1,
      image: "Téléphone",
      imageNom: "Le téléphone",
      explication: "En 1876 à Boston, Alexander Graham Bell fait breveter le téléphone et réussit le premier appel : « Monsieur Watson, venez ici, j'ai besoin de vous ! »"
    },
    {
      id: "edison", theme: "Inventions", niveau: "facile",
      titre: "Une ampoule électrique qui reste allumée longtemps",
      titreFacile: "Un inventeur fabrique une ampoule électrique qui marche longtemps",
      personnage: { nom: "Thomas Edison", role: "Inventeur américain" },
      lieu: { nom: "Menlo Park (New Jersey)", lat: 40.56, lng: -74.33, rayonKm: 300 },
      annee: 1879, margeErreur: 1,
      image: "Lampe à incandescence",
      imageNom: "L'ampoule électrique",
      explication: "En 1879, dans son laboratoire de Menlo Park, Thomas Edison met au point une ampoule à filament qui brille pendant des heures. L'éclairage électrique se répand ensuite dans les villes."
    },
    {
      id: "lumiere", theme: "Inventions", niveau: "facile",
      titre: "Première projection publique et payante d'un film de cinéma",
      titreFacile: "Deux frères inventent le cinéma",
      personnage: { nom: "Louis Lumière", role: "Inventeur et industriel" },
      lieu: { nom: "Paris (Grand Café)", lat: 48.871, lng: 2.331, rayonKm: 100 },
      annee: 1895, margeErreur: 0,
      image: "La Sortie de l'usine Lumière à Lyon",
      explication: "Le 28 décembre 1895, au Grand Café à Paris, les frères Auguste et Louis Lumière organisent la première séance publique et payante de cinéma avec leur Cinématographe."
    },
    {
      id: "marconi", theme: "Inventions", niveau: "difficile",
      titre: "Un message radio traverse l'Atlantique pour la première fois",
      personnage: { nom: "Guglielmo Marconi", role: "Inventeur italien" },
      lieu: { nom: "Poldhu (Cornouailles, Angleterre)", lat: 50.03, lng: -5.26, rayonKm: 200 },
      annee: 1901, margeErreur: 1,
      explication: "En décembre 1901, un signal radio envoyé depuis Poldhu, en Angleterre, est capté au Canada par Guglielmo Marconi. La radio peut relier les continents."
    },
    {
      id: "berners-lee", theme: "Inventions", niveau: "moyen",
      titre: "L'invention du World Wide Web dans un laboratoire européen",
      personnage: { nom: "Tim Berners-Lee", role: "Informaticien britannique" },
      lieu: { nom: "CERN (près de Genève)", lat: 46.234, lng: 6.055, rayonKm: 100 },
      annee: 1989, margeErreur: 1,
      image: "World Wide Web",
      imageNom: "Le World Wide Web",
      explication: "En 1989, au CERN, Tim Berners-Lee invente le World Wide Web, un système de pages reliées par des liens. Le premier site internet est mis en ligne en 1991."
    },
    {
      id: "jobs", theme: "Inventions", niveau: "facile",
      titre: "Présentation d'un téléphone à écran tactile qui change le monde",
      titreFacile: "Un patron présente le premier smartphone à écran tactile",
      personnage: { nom: "Steve Jobs", role: "Patron d'Apple" },
      lieu: { nom: "San Francisco", lat: 37.78, lng: -122.41, rayonKm: 300 },
      annee: 2007, margeErreur: 0,
      explication: "En janvier 2007, à San Francisco, Steve Jobs présente l'iPhone. Les smartphones à écran tactile se répandent ensuite dans le monde entier."
    },
    {
      id: "laennec", theme: "Médecine et vivant", niveau: "difficile",
      titre: "Un médecin invente un tube pour écouter le cœur des malades",
      personnage: { nom: "René Laennec", role: "Médecin français" },
      lieu: { nom: "Paris (hôpital Necker)", lat: 48.846, lng: 2.316, rayonKm: 100 },
      annee: 1816, margeErreur: 2,
      image: "Stéthoscope",
      imageNom: "Le stéthoscope",
      explication: "En 1816, à l'hôpital Necker, René Laennec invente le stéthoscope, d'abord un simple tube de bois, pour écouter le cœur et les poumons."
    },
    {
      id: "fleming", theme: "Médecine et vivant", niveau: "moyen",
      titre: "Une moisissure oubliée dans une boîte donne le premier antibiotique",
      personnage: { nom: "Alexander Fleming", role: "Médecin écossais" },
      lieu: { nom: "Londres (hôpital St Mary's)", lat: 51.517, lng: -0.174, rayonKm: 150 },
      annee: 1928, margeErreur: 1,
      image: "Pénicilline",
      imageNom: "La pénicilline",
      explication: "En 1928, Alexander Fleming remarque qu'une moisissure tue les bactéries dans une boîte oubliée : il découvre la pénicilline, premier antibiotique, qui sauvera des millions de vies."
    },
    {
      id: "einstein", theme: "Physique et chimie", niveau: "moyen",
      titre: "Un jeune employé publie la théorie de la relativité",
      personnage: { nom: "Albert Einstein", role: "Physicien" },
      lieu: { nom: "Berne (Suisse)", lat: 46.948, lng: 7.447, rayonKm: 150 },
      annee: 1905, margeErreur: 1,
      explication: "En 1905, Albert Einstein, employé au bureau des brevets de Berne, publie plusieurs articles révolutionnaires, dont la relativité restreinte et la célèbre formule E = mc²."
    },
    {
      id: "chagas", theme: "Médecine et vivant", niveau: "difficile",
      titre: "Un médecin découvre à la fois une maladie, son parasite et l'insecte qui la transmet",
      personnage: { nom: "Carlos Chagas", role: "Médecin brésilien" },
      lieu: { nom: "Lassance (Brésil)", lat: -17.89, lng: -44.58, rayonKm: 400 },
      annee: 1909, margeErreur: 1,
      explication: "En 1909, Carlos Chagas découvre la maladie qui porte son nom, transmise par une punaise. C'est un cas unique dans l'histoire de la médecine."
    },
    {
      id: "cai-lun", theme: "Inventions", niveau: "facile",
      titre: "Un fonctionnaire de la cour impériale perfectionne la fabrication du papier",
      titreFacile: "L'invention du papier en Chine",
      personnage: { nom: "Cai Lun", role: "Fonctionnaire de la cour impériale chinoise" },
      lieu: { nom: "Luoyang (Chine)", lat: 34.62, lng: 112.45, rayonKm: 400 },
      annee: 105, margeErreur: 5,
      image: "Papier",
      imageNom: "Le papier",
      explication: "En 105, Cai Lun présente à l'empereur un papier fabriqué avec de l'écorce, du chanvre et des chiffons. Le papier n'arrivera en Europe que plus de 1 000 ans plus tard."
    },
    {
      id: "zhang-heng", theme: "Inventions", niveau: "difficile",
      titre: "Un savant chinois invente un appareil qui détecte les tremblements de terre",
      personnage: { nom: "Zhang Heng", role: "Astronome et inventeur chinois", wiki: "Sismoscope" },
      lieu: { nom: "Luoyang (Chine)", lat: 34.62, lng: 112.45, rayonKm: 400 },
      annee: 132, margeErreur: 2,
      image: "Sismoscope",
      imageNom: "Le sismoscope",
      explication: "En 132, Zhang Heng présente un sismoscope en bronze : quand la terre tremble, une bille tombe de la bouche d'un dragon dans celle d'un crapaud, indiquant la direction du séisme."
    },
    {
      id: "al-khwarizmi", theme: "Mathématiques", niveau: "moyen",
      titre: "Un savant de Bagdad écrit un livre qui donne naissance à l'algèbre",
      personnage: { nom: "Al-Khwârizmî", role: "Mathématicien persan" },
      lieu: { nom: "Bagdad", lat: 33.31, lng: 44.36, rayonKm: 300 },
      annee: 820, margeErreur: 10,
      explication: "Vers 820, à la Maison de la sagesse de Bagdad, Al-Khwârizmî écrit un traité qui donne naissance à l'algèbre. Le mot « algorithme » vient de son nom ; il fait aussi connaître les chiffres venus d'Inde, que nous appelons « arabes »."
    },
    {
      id: "avicenne", theme: "Médecine et vivant", niveau: "difficile",
      titre: "Un médecin persan écrit une encyclopédie médicale utilisée pendant 600 ans",
      personnage: { nom: "Avicenne (Ibn Sina)", role: "Médecin et philosophe persan" },
      lieu: { nom: "Hamadan (Iran)", lat: 34.8, lng: 48.5, rayonKm: 300 },
      annee: 1025, margeErreur: 5,
      explication: "Vers 1025, Avicenne achève son « Canon de la médecine », qui rassemble les savoirs grecs, persans et indiens. Il sera enseigné dans les universités européennes jusqu'au XVIIe siècle."
    },
    {
      id: "ramanujan", theme: "Mathématiques", niveau: "difficile",
      titre: "Un génie autodidacte envoie ses formules à un grand mathématicien anglais",
      personnage: { nom: "Srinivasa Ramanujan", role: "Mathématicien indien" },
      lieu: { nom: "Madras (Chennai, Inde)", lat: 13.08, lng: 80.27, rayonKm: 300 },
      annee: 1913, margeErreur: 1,
      explication: "En 1913, Srinivasa Ramanujan, modeste employé à Madras, envoie ses découvertes au mathématicien Hardy, à Cambridge. Celui-ci reconnaît un génie et l'invite en Angleterre."
    },
    {
      id: "barnard", theme: "Médecine et vivant", niveau: "moyen",
      titre: "Un chirurgien réussit la première greffe de cœur humain",
      personnage: { nom: "Christiaan Barnard", role: "Chirurgien sud-africain" },
      lieu: { nom: "Le Cap (Afrique du Sud)", lat: -33.94, lng: 18.46, rayonKm: 300 },
      annee: 1967, margeErreur: 0,
      explication: "Le 3 décembre 1967, au Cap, Christiaan Barnard réussit la première transplantation d'un cœur humain. Le patient survit 18 jours ; aujourd'hui, des milliers de greffes sont faites chaque année."
    },
    {
      id: "lucy", theme: "Médecine et vivant", niveau: "facile",
      titre: "Des chercheurs découvrent le squelette d'une lointaine ancêtre de l'humanité",
      titreFacile: "Des chercheurs découvrent le squelette d'une très lointaine ancêtre des humains",
      personnage: { nom: "Donald Johanson", role: "Paléoanthropologue américain" },
      lieu: { nom: "Hadar (Éthiopie)", lat: 11.1, lng: 40.6, rayonKm: 400 },
      annee: 1974, margeErreur: 0,
      explication: "En 1974, Donald Johanson, Yves Coppens et Maurice Taieb découvrent en Éthiopie le squelette de « Lucy », une australopithèque de 3,2 millions d'années. L'Afrique est le berceau de l'humanité."
    },
    {
      id: "rutherford", theme: "Physique et chimie", niveau: "difficile",
      titre: "Un physicien découvre que l'atome a un noyau minuscule",
      personnage: { nom: "Ernest Rutherford", role: "Physicien néo-zélandais" },
      lieu: { nom: "Manchester (Angleterre)", lat: 53.48, lng: -2.24, rayonKm: 200 },
      annee: 1911, margeErreur: 1,
      regions: ["europe", "oceanie"],
      explication: "En 1911, à Manchester, le Néo-Zélandais Ernest Rutherford montre que l'atome est presque vide, avec un minuscule noyau au centre. Son portrait figure sur le billet de 100 dollars néo-zélandais."
    },
    {
      id: "cochlear", theme: "Médecine et vivant", niveau: "moyen",
      titre: "Un chirurgien implante une oreille électronique qui permet aux sourds d'entendre",
      personnage: { nom: "Graeme Clark", role: "Chirurgien australien", wiki: "Implant cochléaire" },
      lieu: { nom: "Melbourne", lat: -37.81, lng: 144.96, rayonKm: 400 },
      annee: 1978, margeErreur: 1,
      explication: "En 1978, à Melbourne, Graeme Clark réussit la pose d'un implant cochléaire multicanal. Cette « oreille bionique » a depuis permis à des centaines de milliers de personnes sourdes d'entendre."
    },
    {
      id: "wifi", theme: "Inventions", niveau: "facile",
      titre: "Des chercheurs australiens inventent une technologie clé du Wi-Fi",
      titreFacile: "Des chercheurs inventent le Wi-Fi pour se connecter sans fil",
      personnage: { nom: "John O'Sullivan", role: "Ingénieur australien" },
      lieu: { nom: "Sydney", lat: -33.87, lng: 151.21, rayonKm: 400 },
      annee: 1992, margeErreur: 1,
      explication: "En 1992, au CSIRO à Sydney, l'équipe de John O'Sullivan invente une technique qui permet de transmettre des données sans fil malgré les échos. Elle est au cœur du Wi-Fi."
    },
    {
      id: "hypatie", theme: "Mathématiques", niveau: "moyen",
      titre: "Une mathématicienne et astronome enseigne dans la grande ville savante d'Égypte",
      personnage: { nom: "Hypatie", role: "Mathématicienne et philosophe grecque" },
      lieu: { nom: "Alexandrie (Égypte)", lat: 31.2, lng: 29.92, rayonKm: 200 },
      annee: 400, margeErreur: 15,
      explication: "Vers 400, Hypatie enseigne les mathématiques, l'astronomie et la philosophie à Alexandrie. Elle est assassinée en 415 par des chrétiens fanatiques. C'est la première mathématicienne connue."
    },
    {
      id: "rosalind-franklin", theme: "Médecine et vivant", niveau: "difficile",
      titre: "Une photographie aux rayons X révèle la forme en double hélice de l'ADN",
      personnage: { nom: "Rosalind Franklin", role: "Chimiste britannique" },
      lieu: { nom: "Londres (King's College)", lat: 51.51, lng: -0.116, rayonKm: 150 },
      annee: 1952, margeErreur: 0,
      explication: "En 1952, Rosalind Franklin obtient la « photo 51 », qui montre la structure en hélice de l'ADN. Watson et Crick l'utilisent sans son accord et reçoivent le prix Nobel en 1962, après sa mort."
    },
    {
      id: "katherine-johnson", theme: "Astronomie et espace", niveau: "moyen",
      titre: "Une mathématicienne calcule la trajectoire du premier vol orbital américain",
      personnage: { nom: "Katherine Johnson", role: "Mathématicienne de la NASA" },
      lieu: { nom: "Hampton (Virginie)", lat: 37.08, lng: -76.36, rayonKm: 300 },
      annee: 1962, margeErreur: 0,
      explication: "En 1962, l'astronaute John Glenn exige que Katherine Johnson vérifie les calculs de l'ordinateur avant son vol. Cette mathématicienne afro-américaine a été mise à l'honneur par le film « Les Figures de l'ombre »."
    },
    {
      id: "tu-youyou", theme: "Médecine et vivant", niveau: "difficile",
      titre: "Une chercheuse trouve dans un vieux livre de médecine un remède contre le paludisme",
      personnage: { nom: "Tu Youyou", role: "Pharmacologue chinoise" },
      lieu: { nom: "Pékin", lat: 39.9, lng: 116.4, rayonKm: 400 },
      annee: 1972, margeErreur: 1,
      explication: "En 1972, Tu Youyou isole l'artémisinine, tirée d'une plante citée dans un texte médical chinois du IVe siècle. Ce médicament a sauvé des millions de vies ; elle reçoit le prix Nobel en 2015."
    },
    {
      id: "archimede", theme: "Physique et chimie", niveau: "facile",
      titre: "Un savant découvre dans son bain pourquoi les objets flottent et sort en criant « Eurêka ! »",
      personnage: { nom: "Archimède", role: "Savant grec" },
      lieu: { nom: "Syracuse (Sicile)", lat: 37.075, lng: 15.286, rayonKm: 300 },
      annee: -250, margeErreur: 30,
      explication: "Vers 250 av. J.-C., à Syracuse, Archimède comprend qu'un objet plongé dans l'eau est poussé vers le haut. Selon la légende, il serait sorti nu dans la rue en criant « Eurêka ! » (« J'ai trouvé ! »)."
    },
    {
      id: "franklin", theme: "Physique et chimie", niveau: "facile",
      titre: "Un savant fait voler un cerf-volant pendant un orage pour prouver que la foudre est de l'électricité",
      personnage: { nom: "Benjamin Franklin", role: "Savant et homme politique américain" },
      lieu: { nom: "Philadelphie", lat: 39.95, lng: -75.165, rayonKm: 300 },
      annee: 1752, margeErreur: 1,
      explication: "En 1752, à Philadelphie, Benjamin Franklin montre que la foudre est électrique. Il invente ensuite le paratonnerre, qui protège les maisons de la foudre."
    },
    {
      id: "nobel", theme: "Inventions", niveau: "facile",
      titre: "Pour la première fois, des prix récompensent les plus grands savants, écrivains et artisans de la paix",
      personnage: { nom: "Alfred Nobel", role: "Chimiste suédois, inventeur de la dynamite" },
      lieu: { nom: "Stockholm", lat: 59.33, lng: 18.07, rayonKm: 300 },
      annee: 1901, margeErreur: 0,
      explication: "Dans son testament, Alfred Nobel, inventeur de la dynamite, lègue sa fortune pour créer des prix. Les premiers prix Nobel sont remis en 1901, cinq ans après sa mort."
    },
    {
      id: "jenner", theme: "Médecine et vivant", niveau: "moyen",
      titre: "Un médecin de campagne protège un enfant d'une terrible maladie grâce à une maladie des vaches : c'est le premier vaccin",
      personnage: { nom: "Edward Jenner", role: "Médecin anglais" },
      lieu: { nom: "Berkeley (Angleterre)", lat: 51.69, lng: -2.46, rayonKm: 200 },
      annee: 1796, margeErreur: 1,
      explication: "En 1796, Edward Jenner inocule la « vaccine », une maladie bénigne des vaches, à un garçon de 8 ans, qui ne contracte pas la variole. Le mot « vaccin » vient du latin « vacca », la vache."
    },
    {
      id: "mendeleiev", theme: "Physique et chimie", niveau: "moyen",
      titre: "Un chimiste range les éléments dans un tableau et laisse des cases vides pour ceux qui restent à découvrir",
      personnage: { nom: "Dmitri Mendeleïev", role: "Chimiste russe" },
      lieu: { nom: "Saint-Pétersbourg", lat: 59.94, lng: 30.31, rayonKm: 300 },
      annee: 1869, margeErreur: 1,
      explication: "En 1869, Dmitri Mendeleïev publie le tableau périodique des éléments. Il prédit l'existence d'éléments inconnus, comme le gallium, découvert six ans plus tard en France."
    },
    {
      id: "rontgen", theme: "Physique et chimie", niveau: "moyen",
      titre: "Un physicien découvre des rayons mystérieux qui permettent de photographier les os de la main",
      personnage: { nom: "Wilhelm Röntgen", role: "Physicien allemand" },
      lieu: { nom: "Wurtzbourg (Allemagne)", lat: 49.79, lng: 9.95, rayonKm: 200 },
      annee: 1895, margeErreur: 0,
      explication: "En 1895, Wilhelm Röntgen découvre les rayons X. La première radiographie montre la main de sa femme, avec sa bague. Il reçoit en 1901 le tout premier prix Nobel de physique."
    },
    {
      id: "lavoisier", theme: "Physique et chimie", niveau: "difficile",
      titre: "Un chimiste publie un traité qui fonde la chimie moderne : « Rien ne se perd, rien ne se crée, tout se transforme »",
      personnage: { nom: "Antoine Lavoisier", role: "Chimiste français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 200 },
      annee: 1789, margeErreur: 1,
      explication: "En 1789, Antoine Lavoisier publie son « Traité élémentaire de chimie ». Avec sa femme Marie-Anne, il a montré que l'air contient de l'oxygène et que la masse se conserve dans les réactions."
    }
  ]
};

// Thème « Géographie et monuments ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_MONUMENTS = {
  id: "monuments",
  titre: "Géographie et monuments",
  description: "Villes, cartes, volcans, fleuves, montagnes et grands monuments du monde.",
  icone: "🗺️",
  evenements: [
    {
      id: "kheops", theme: "Antiquité", niveau: "facile",
      titre: "La plus grande des pyramides d'Égypte",
      titreFacile: "La plus grande pyramide d'Égypte",
      personnage: { nom: "Khéops", role: "Pharaon d'Égypte" },
      lieu: { nom: "Gizeh (Égypte)", lat: 29.979, lng: 31.134, rayonKm: 300 },
      annee: -2560, margeErreur: 50,
      image: "Pyramide de Khéops",
      explication: "La pyramide de Khéops, construite vers 2560 avant J.-C. à Gizeh, est le tombeau du pharaon. Haute de 146 m à l'origine, c'est la seule des sept merveilles du monde antique encore debout."
    },
    {
      id: "parthenon", theme: "Antiquité", niveau: "moyen",
      titre: "Un temple dédié à Athéna sur l'Acropole",
      personnage: { nom: "Périclès", role: "Stratège (dirigeant) d'Athènes" },
      lieu: { nom: "Athènes (Acropole)", lat: 37.971, lng: 23.726, rayonKm: 200 },
      annee: -447, margeErreur: 10,
      image: "Parthénon",
      explication: "Le Parthénon est construit à partir de 447 avant J.-C., à l'initiative de Périclès, pour honorer Athéna, déesse protectrice d'Athènes."
    },
    {
      id: "muraille", theme: "Antiquité", niveau: "moyen",
      titre: "Le premier empereur relie les murs de défense du nord de la Chine",
      personnage: { nom: "Qin Shi Huang", role: "Premier empereur de Chine" },
      lieu: { nom: "Grande Muraille (nord de Pékin)", lat: 40.36, lng: 116.02, rayonKm: 800 },
      annee: -221, margeErreur: 20,
      image: "Grande Muraille",
      explication: "Après avoir unifié la Chine en 221 avant J.-C., Qin Shi Huang fait relier les murailles existantes. La Grande Muraille actuelle date surtout de la dynastie Ming (XIVe-XVIIe siècle)."
    },
    {
      id: "colisee", theme: "Antiquité", niveau: "facile",
      titre: "Le plus grand amphithéâtre du monde romain",
      titreFacile: "Un immense stade romain pour les combats de gladiateurs",
      personnage: { nom: "Vespasien", role: "Empereur romain" },
      lieu: { nom: "Rome", lat: 41.89, lng: 12.492, rayonKm: 200 },
      annee: 72, margeErreur: 10,
      image: "Colisée",
      explication: "L'empereur Vespasien lance la construction du Colisée vers 70-72. Son fils Titus l'inaugure en 80. Il accueillait jusqu'à 50 000 spectateurs pour les combats de gladiateurs."
    },
    {
      id: "notre-dame", theme: "Moyen Âge et Renaissance", niveau: "facile",
      titre: "Pose de la première pierre d'une grande cathédrale gothique",
      titreFacile: "On commence à construire une grande cathédrale à Paris",
      personnage: { nom: "Maurice de Sully", role: "Évêque de Paris" },
      lieu: { nom: "Paris (île de la Cité)", lat: 48.853, lng: 2.35, rayonKm: 100 },
      annee: 1163, margeErreur: 5,
      image: "Cathédrale Notre-Dame de Paris",
      explication: "En 1163, l'évêque Maurice de Sully lance la construction de Notre-Dame de Paris, chef-d'œuvre de l'art gothique, achevée vers 1345."
    },
    {
      id: "machu-picchu", theme: "Moyen Âge et Renaissance", niveau: "moyen",
      titre: "Une cité inca perchée dans les Andes",
      personnage: { nom: "Pachacutec", role: "Empereur inca" },
      lieu: { nom: "Machu Picchu (Pérou)", lat: -13.163, lng: -72.545, rayonKm: 400 },
      annee: 1450, margeErreur: 20,
      image: "Machu Picchu",
      explication: "Le Machu Picchu est construit vers 1450 sous l'empereur Pachacutec. Oubliée des Espagnols, la cité est révélée au monde en 1911."
    },
    {
      id: "saint-pierre", theme: "Moyen Âge et Renaissance", niveau: "moyen",
      titre: "Un artiste de la Renaissance dessine le dôme de la plus grande église de Rome",
      personnage: { nom: "Michel-Ange", role: "Artiste de la Renaissance" },
      lieu: { nom: "Vatican (Rome)", lat: 41.902, lng: 12.454, rayonKm: 200 },
      annee: 1547, margeErreur: 10,
      image: "Basilique Saint-Pierre",
      explication: "En 1547, Michel-Ange devient architecte de la basilique Saint-Pierre et conçoit son immense dôme, achevé après sa mort."
    },
    {
      id: "taj-mahal", theme: "XVIIe - XIXe siècle", niveau: "facile",
      titre: "Un mausolée de marbre blanc pour une épouse disparue",
      titreFacile: "Un palais de marbre blanc construit par amour",
      personnage: { nom: "Shah Jahan", role: "Empereur moghol" },
      lieu: { nom: "Agra (Inde)", lat: 27.175, lng: 78.042, rayonKm: 400 },
      annee: 1632, margeErreur: 5,
      image: "Taj Mahal",
      explication: "L'empereur moghol Shah Jahan fait construire le Taj Mahal à partir de 1632, en mémoire de son épouse Mumtaz Mahal."
    },
    {
      id: "versailles", theme: "XVIIe - XIXe siècle", niveau: "facile",
      titre: "Le roi installe la cour dans un château qu'il a fait agrandir",
      titreFacile: "Le Roi-Soleil s'installe dans son immense château",
      personnage: { nom: "Louis XIV", role: "Roi de France" },
      lieu: { nom: "Versailles", lat: 48.805, lng: 2.12, rayonKm: 60 },
      annee: 1682, margeErreur: 3,
      image: "Château de Versailles",
      explication: "Louis XIV fait agrandir le pavillon de chasse de son père. En 1682, il installe la cour et le gouvernement à Versailles, symbole de la monarchie absolue."
    },
    {
      id: "liberte", theme: "XVIIe - XIXe siècle", niveau: "facile",
      titre: "Une statue offerte par la France aux États-Unis",
      titreFacile: "Une statue géante offerte par la France à l'Amérique",
      personnage: { nom: "Auguste Bartholdi", role: "Sculpteur français" },
      lieu: { nom: "New York", lat: 40.689, lng: -74.044, rayonKm: 300 },
      annee: 1886, margeErreur: 2,
      image: "Statue de la Liberté",
      explication: "La statue de la Liberté, œuvre de Bartholdi (avec une structure de Gustave Eiffel), est inaugurée à New York en 1886 pour célébrer l'amitié franco-américaine."
    },
    {
      id: "sagrada", theme: "XVIIe - XIXe siècle", niveau: "moyen",
      titre: "Un architecte reprend le chantier d'une basilique toujours pas terminée",
      personnage: { nom: "Antoni Gaudí", role: "Architecte catalan" },
      lieu: { nom: "Barcelone", lat: 41.404, lng: 2.174, rayonKm: 200 },
      annee: 1883, margeErreur: 3,
      image: "Sagrada Família",
      explication: "En 1883, Antoni Gaudí prend la direction du chantier de la Sagrada Família, à Barcelone. Il y travaille jusqu'à sa mort en 1926 ; la basilique est encore en construction."
    },
    {
      id: "tour-eiffel", theme: "XVIIe - XIXe siècle", niveau: "facile",
      titre: "Une tour de fer de 300 m pour l'Exposition universelle",
      titreFacile: "Une grande tour en fer de 300 mètres",
      personnage: { nom: "Gustave Eiffel", role: "Ingénieur français" },
      lieu: { nom: "Paris (Champ-de-Mars)", lat: 48.858, lng: 2.294, rayonKm: 100 },
      annee: 1889, margeErreur: 1,
      image: "Tour Eiffel",
      explication: "La tour Eiffel est construite pour l'Exposition universelle de 1889, qui célèbre le centenaire de la Révolution. Critiquée à l'époque, elle devient le symbole de Paris."
    },
    {
      id: "christ-redempteur", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Une statue géante domine une baie d'Amérique du Sud",
      personnage: { nom: "Paul Landowski", role: "Sculpteur français" },
      lieu: { nom: "Rio de Janeiro", lat: -22.951, lng: -43.211, rayonKm: 400 },
      annee: 1931, margeErreur: 2,
      image: "Statue du Christ Rédempteur",
      imageNom: "Christ Rédempteur",
      explication: "Le Christ Rédempteur, inauguré en 1931 au sommet du Corcovado à Rio, a été sculpté par le Français Paul Landowski. Il mesure 38 m."
    },
    {
      id: "golden-gate", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Un pont suspendu rouge ouvre l'entrée d'une baie américaine",
      personnage: { nom: "Joseph Strauss", role: "Ingénieur en chef du pont" },
      lieu: { nom: "San Francisco", lat: 37.819, lng: -122.479, rayonKm: 300 },
      annee: 1937, margeErreur: 2,
      image: "Golden Gate Bridge",
      explication: "Le Golden Gate Bridge, ouvert en 1937 à San Francisco, est alors le plus long pont suspendu du monde (1 280 m entre les piliers)."
    },
    {
      id: "opera-sydney", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Un opéra aux toits en forme de voiles",
      personnage: { nom: "Jørn Utzon", role: "Architecte danois" },
      lieu: { nom: "Sydney", lat: -33.857, lng: 151.215, rayonKm: 400 },
      annee: 1973, margeErreur: 3,
      image: "Opéra de Sydney",
      explication: "L'opéra de Sydney, imaginé par le Danois Jørn Utzon, est inauguré en 1973. Ses toits en forme de voiles en font un symbole de l'Australie."
    },
    {
      id: "pyramide-louvre", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Une pyramide de verre dans la cour d'un musée",
      personnage: { nom: "Ieoh Ming Pei", role: "Architecte sino-américain" },
      lieu: { nom: "Paris (Louvre)", lat: 48.861, lng: 2.336, rayonKm: 100 },
      annee: 1989, margeErreur: 2,
      image: "Pyramide du Louvre",
      explication: "La pyramide du Louvre, dessinée par Ieoh Ming Pei, est inaugurée en 1989. D'abord contestée, elle est devenue l'entrée emblématique du musée."
    },
    {
      id: "millau", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Le pont à haubans le plus haut du monde",
      personnage: { nom: "Norman Foster", role: "Architecte britannique" },
      lieu: { nom: "Millau (Aveyron)", lat: 44.077, lng: 3.022, rayonKm: 100 },
      annee: 2004, margeErreur: 2,
      image: "Viaduc de Millau",
      explication: "Le viaduc de Millau, conçu par Norman Foster et l'ingénieur Michel Virlogeux, est inauguré en 2004. Une de ses piles mesure 343 m, plus que la tour Eiffel."
    },
    {
      id: "burj-khalifa", theme: "XXe - XXIe siècle", niveau: "facile",
      titre: "La plus haute tour du monde",
      titreFacile: "La tour la plus haute du monde",
      personnage: { nom: "Adrian Smith", role: "Architecte américain" },
      lieu: { nom: "Dubaï", lat: 25.197, lng: 55.274, rayonKm: 400 },
      annee: 2010, margeErreur: 2,
      image: "Burj Khalifa",
      explication: "Le Burj Khalifa, inauguré à Dubaï en 2010, mesure 828 m. Son architecte, Adrian Smith, s'est inspiré d'une fleur du désert."
    },
    {
      id: "chambord", theme: "Moyen Âge et Renaissance", niveau: "facile",
      titre: "Un roi de la Renaissance fait bâtir un immense château au bord de la Loire",
      titreFacile: "Un roi fait construire un château de 440 pièces",
      personnage: { nom: "François Ier", role: "Roi de France" },
      lieu: { nom: "Chambord (Loir-et-Cher)", lat: 47.616, lng: 1.517, rayonKm: 100 },
      annee: 1519, margeErreur: 3,
      image: "Château de Chambord",
      explication: "François Ier lance la construction de Chambord en 1519, peut-être inspiré par Léonard de Vinci. Le château compte 440 pièces et un célèbre escalier à double révolution."
    },
    {
      id: "arc-triomphe", theme: "XVIIe - XIXe siècle", niveau: "facile",
      titre: "Un empereur commande un arc géant pour célébrer ses victoires",
      titreFacile: "Un empereur fait construire un arc géant à Paris",
      personnage: { nom: "Napoléon Bonaparte", role: "Empereur des Français" },
      lieu: { nom: "Paris (place de l'Étoile)", lat: 48.874, lng: 2.295, rayonKm: 100 },
      annee: 1806, margeErreur: 2,
      image: "Arc de triomphe de l'Étoile",
      explication: "En 1806, après la victoire d'Austerlitz, Napoléon commande l'Arc de Triomphe. Il est terminé en 1836. Depuis 1921, il abrite la tombe du Soldat inconnu."
    },
    {
      id: "big-ben", theme: "XVIIe - XIXe siècle", niveau: "facile",
      titre: "Une tour-horloge est achevée au palais du Parlement britannique",
      titreFacile: "Une très célèbre horloge est construite à Londres",
      personnage: { nom: "Charles Barry", role: "Architecte britannique" },
      lieu: { nom: "Londres (Westminster)", lat: 51.5007, lng: -0.1246, rayonKm: 150 },
      annee: 1859, margeErreur: 3,
      image: "Big Ben",
      explication: "La tour-horloge du palais de Westminster, conçue par Charles Barry et Augustus Pugin, est achevée en 1859. « Big Ben » est en réalité le nom de sa grosse cloche."
    },
    {
      id: "pise", theme: "Moyen Âge et Renaissance", niveau: "moyen",
      titre: "Le chantier d'un clocher qui va se mettre à pencher",
      personnage: { nom: "Bonanno Pisano", role: "Architecte à qui l'on attribue le début de la tour" },
      lieu: { nom: "Pise (Italie)", lat: 43.723, lng: 10.396, rayonKm: 150 },
      annee: 1173, margeErreur: 5,
      image: "Tour de Pise",
      explication: "La construction du campanile de Pise commence en 1173. Le sol trop mou fait pencher la tour dès les premiers étages ; elle met près de 200 ans à être terminée."
    },
    {
      id: "carcassonne", theme: "XVIIe - XIXe siècle", niveau: "moyen",
      titre: "Un architecte restaure une cité médiévale fortifiée",
      personnage: { nom: "Eugène Viollet-le-Duc", role: "Architecte restaurateur" },
      lieu: { nom: "Carcassonne", lat: 43.206, lng: 2.364, rayonKm: 100 },
      annee: 1853, margeErreur: 3,
      image: "Cité de Carcassonne",
      explication: "À partir de 1853, Viollet-le-Duc restaure la cité de Carcassonne, ses remparts et ses 52 tours. Il a aussi restauré Notre-Dame de Paris, dont il a dessiné la flèche."
    },
    {
      id: "rushmore", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Quatre présidents sculptés dans une montagne",
      personnage: { nom: "Gutzon Borglum", role: "Sculpteur américain" },
      lieu: { nom: "Mont Rushmore (Dakota du Sud)", lat: 43.879, lng: -103.459, rayonKm: 400 },
      annee: 1941, margeErreur: 2,
      image: "Mont Rushmore",
      explication: "Le mont Rushmore, sculpté de 1927 à 1941 sous la direction de Gutzon Borglum, représente Washington, Jefferson, Theodore Roosevelt et Lincoln. Chaque visage mesure 18 m."
    },
    {
      id: "sainte-sophie", theme: "Antiquité", niveau: "difficile",
      titre: "Une immense basilique à coupole devient la plus grande église du monde",
      personnage: { nom: "Justinien", role: "Empereur byzantin" },
      lieu: { nom: "Constantinople (Istanbul)", lat: 41.008, lng: 28.98, rayonKm: 300 },
      annee: 537, margeErreur: 5,
      image: "Sainte-Sophie (Istanbul)",
      explication: "L'empereur byzantin Justinien fait construire Sainte-Sophie, inaugurée en 537. Sa coupole géante a servi de modèle pendant des siècles. Elle devient une mosquée en 1453."
    },
    {
      id: "angkor", theme: "Moyen Âge et Renaissance", niveau: "difficile",
      titre: "Le plus grand temple du monde est bâti en Asie du Sud-Est",
      personnage: { nom: "Suryavarman II", role: "Roi de l'Empire khmer" },
      lieu: { nom: "Angkor (Cambodge)", lat: 13.412, lng: 103.867, rayonKm: 400 },
      annee: 1150, margeErreur: 20,
      image: "Angkor Vat",
      explication: "Angkor Vat est construit dans la première moitié du XIIe siècle sous le roi khmer Suryavarman II. C'est le plus grand monument religieux du monde."
    },
    {
      id: "atomium", theme: "XXe - XXIe siècle", niveau: "difficile",
      titre: "Un atome de fer géant pour une Exposition universelle",
      personnage: { nom: "André Waterkeyn", role: "Ingénieur belge" },
      lieu: { nom: "Bruxelles", lat: 50.895, lng: 4.341, rayonKm: 100 },
      annee: 1958, margeErreur: 1,
      image: "Atomium",
      explication: "L'Atomium, conçu par l'ingénieur André Waterkeyn pour l'Exposition universelle de Bruxelles en 1958, représente un cristal de fer agrandi 165 milliards de fois."
    },
    {
      id: "canal-panama", theme: "XXe - XXIe siècle", niveau: "difficile",
      titre: "Un canal relie enfin l'océan Atlantique à l'océan Pacifique",
      personnage: { nom: "George Goethals", role: "Ingénieur en chef américain" },
      lieu: { nom: "Canal de Panama", lat: 9.08, lng: -79.68, rayonKm: 300 },
      annee: 1914, margeErreur: 0,
      image: "Canal de Panama",
      explication: "Le canal de Panama ouvre en 1914 sous la direction de George Goethals, après l'échec d'un chantier français. Des dizaines de milliers d'ouvriers, venus surtout des Antilles, y sont morts."
    },
    {
      id: "brasilia", theme: "XXe - XXIe siècle", niveau: "facile",
      titre: "Une capitale futuriste est construite en pleine savane",
      titreFacile: "On construit une capitale toute neuve au milieu de la savane",
      personnage: { nom: "Oscar Niemeyer", role: "Architecte brésilien" },
      lieu: { nom: "Brasília", lat: -15.8, lng: -47.86, rayonKm: 400 },
      annee: 1960, margeErreur: 1,
      image: "Brasilia",
      explication: "Inaugurée en 1960, Brasília est construite en moins de quatre ans. Ses bâtiments aux formes courbes sont l'œuvre de l'architecte Oscar Niemeyer."
    },
    {
      id: "cite-interdite", theme: "Moyen Âge et Renaissance", niveau: "facile",
      titre: "Un empereur fait bâtir un immense palais interdit au peuple",
      titreFacile: "Un empereur chinois fait construire un immense palais interdit au peuple",
      personnage: { nom: "Yongle", role: "Empereur de la dynastie Ming" },
      lieu: { nom: "Pékin", lat: 39.916, lng: 116.397, rayonKm: 400 },
      annee: 1420, margeErreur: 3,
      image: "Cité interdite",
      explication: "L'empereur Yongle fait construire la Cité interdite, achevée en 1420 à Pékin. Ce palais de près de 1 000 bâtiments a abrité 24 empereurs jusqu'en 1912."
    },
    {
      id: "petronas", theme: "XXe - XXIe siècle", niveau: "facile",
      titre: "Les plus hautes tours jumelles du monde sont achevées en Asie du Sud-Est",
      titreFacile: "On construit les plus hautes tours jumelles du monde",
      personnage: { nom: "César Pelli", role: "Architecte argentin" },
      lieu: { nom: "Kuala Lumpur (Malaisie)", lat: 3.158, lng: 101.712, rayonKm: 300 },
      annee: 1998, margeErreur: 1,
      image: "Tours Petronas",
      explication: "Les tours Petronas, achevées en 1998 à Kuala Lumpur, mesurent 452 m. Conçues par l'architecte argentin César Pelli, elles s'inspirent de motifs de l'art islamique."
    },
    {
      id: "abou-simbel", theme: "Antiquité", niveau: "facile",
      titre: "Un pharaon fait tailler quatre statues géantes de lui-même dans la montagne",
      titreFacile: "Un pharaon fait sculpter quatre statues géantes de lui dans la montagne",
      personnage: { nom: "Ramsès II", role: "Pharaon d'Égypte" },
      lieu: { nom: "Abou Simbel (Égypte)", lat: 22.34, lng: 31.62, rayonKm: 300 },
      annee: -1264, margeErreur: 20,
      image: "Temples d'Abou Simbel",
      explication: "Vers 1264 av. J.-C., Ramsès II fait creuser les temples d'Abou Simbel dans la falaise. En 1968, ils ont été découpés et déplacés pour échapper aux eaux du barrage d'Assouan."
    },
    {
      id: "lalibela", theme: "Moyen Âge et Renaissance", niveau: "moyen",
      titre: "Un roi fait creuser des églises entières dans la roche",
      personnage: { nom: "Lalibela", role: "Roi d'Éthiopie", wiki: "Gebre Mesqel Lalibela" },
      lieu: { nom: "Lalibela (Éthiopie)", lat: 12.03, lng: 39.04, rayonKm: 400 },
      annee: 1200, margeErreur: 20,
      image: "Églises creusées dans le roc de Lalibela",
      explication: "Vers 1200, le roi Lalibela fait creuser onze églises directement dans la roche, pour créer une « nouvelle Jérusalem ». Elles sont toujours utilisées."
    },
    {
      id: "djenne", theme: "XXe - XXIe siècle", niveau: "difficile",
      titre: "Un maître maçon reconstruit en terre crue la plus grande mosquée du monde en banco",
      personnage: { nom: "Ismaïla Traoré", role: "Chef de la corporation des maçons" },
      lieu: { nom: "Djenné (Mali)", lat: 13.905, lng: -4.555, rayonKm: 300 },
      annee: 1907, margeErreur: 1,
      image: "Grande mosquée de Djenné",
      explication: "En 1907, les maçons de Djenné, dirigés par Ismaïla Traoré, reconstruisent la Grande Mosquée en terre crue (banco). Chaque année, les habitants refont ensemble son enduit."
    },
    {
      id: "harbour-bridge", theme: "XXe - XXIe siècle", niveau: "difficile",
      titre: "Un immense pont d'acier en arc relie les deux rives d'une baie australienne",
      personnage: { nom: "John Bradfield", role: "Ingénieur australien" },
      lieu: { nom: "Sydney", lat: -33.85, lng: 151.21, rayonKm: 400 },
      annee: 1932, margeErreur: 1,
      image: "Port Jackson",
      imageNom: "Sydney Harbour Bridge",
      explication: "Le Sydney Harbour Bridge, conçu par John Bradfield, ouvre en 1932. Surnommé « le cintre », c'est l'un des plus grands ponts en arc du monde."
    },
    {
      id: "hatchepsout", theme: "Antiquité", niveau: "moyen",
      titre: "Une femme pharaon fait bâtir un temple en terrasses au pied d'une falaise",
      personnage: { nom: "Hatchepsout", role: "Femme pharaon d'Égypte" },
      lieu: { nom: "Deir el-Bahari (Louxor, Égypte)", lat: 25.74, lng: 32.61, rayonKm: 300 },
      annee: -1470, margeErreur: 20,
      image: "Temple funéraire d'Hatchepsout",
      explication: "Vers 1470 av. J.-C., Hatchepsout, l'une des rares femmes pharaons, fait construire son temple funéraire en terrasses à Deir el-Bahari. Elle est souvent représentée avec la barbe postiche des pharaons."
    },
    {
      id: "aulenti", theme: "XXe - XXIe siècle", niveau: "moyen",
      titre: "Une architecte transforme une ancienne gare en musée",
      personnage: { nom: "Gae Aulenti", role: "Architecte italienne" },
      lieu: { nom: "Paris (musée d'Orsay)", lat: 48.86, lng: 2.326, rayonKm: 100 },
      annee: 1986, margeErreur: 1,
      image: "Musée d'Orsay",
      explication: "En 1986, le musée d'Orsay ouvre dans une ancienne gare de 1900, aménagée par l'architecte italienne Gae Aulenti. Il abrite les grands impressionnistes."
    },
    {
      id: "zaha-hadid", theme: "XXe - XXIe siècle", niveau: "difficile",
      titre: "Une architecte aux formes courbes construit un opéra en forme de galets",
      personnage: { nom: "Zaha Hadid", role: "Architecte irako-britannique" },
      lieu: { nom: "Canton (Guangzhou, Chine)", lat: 23.12, lng: 113.32, rayonKm: 400 },
      annee: 2010, margeErreur: 1,
      image: "Opéra de Canton",
      explication: "En 2010, l'opéra de Canton, dessiné par Zaha Hadid, est inauguré. Première femme à recevoir le prix Pritzker (2004), elle est célèbre pour ses bâtiments tout en courbes."
    },
    {
      id: "rome-fondation", theme: "Villes et fondations", niveau: "facile",
      titre: "Selon la légende, des jumeaux élevés par une louve fondent une ville au bord du Tibre",
      titreFacile: "Selon la légende, un jumeau élevé par une louve fonde une grande ville",
      personnage: { nom: "Romulus", role: "Fondateur légendaire" },
      lieu: { nom: "Rome", lat: 41.89, lng: 12.48, rayonKm: 200 },
      annee: -753, margeErreur: 10,
      image: "Louve du Capitole",
      imageNom: "La Louve du Capitole",
      explication: "Selon la légende, Romulus fonde Rome en 753 av. J.-C., après avoir été élevé avec son frère Remus par une louve. Les archéologues montrent que des villages existaient déjà sur les collines."
    },
    {
      id: "carthage", theme: "Villes et fondations", niveau: "moyen",
      titre: "Selon la légende, une reine venue de Phénicie fonde une grande cité en Afrique du Nord",
      personnage: { nom: "Didon", role: "Reine légendaire de Tyr" },
      lieu: { nom: "Carthage (Tunisie)", lat: 36.85, lng: 10.32, rayonKm: 200 },
      annee: -814, margeErreur: 20,
      explication: "Selon la légende, la reine Didon, fuyant Tyr (Liban actuel), fonde Carthage vers 814 av. J.-C. La ville devient une grande puissance commerciale, rivale de Rome."
    },
    {
      id: "marseille", theme: "Villes et fondations", niveau: "moyen",
      titre: "Un marin grec épouse une princesse gauloise et fonde la plus ancienne ville de France",
      personnage: { nom: "Gyptis", role: "Princesse gauloise (légende)" },
      lieu: { nom: "Marseille", lat: 43.3, lng: 5.37, rayonKm: 150 },
      annee: -600, margeErreur: 20,
      explication: "Selon la légende, vers 600 av. J.-C., la princesse gauloise Gyptis choisit pour époux le marin grec Protis, venu de Phocée. Ils fondent Massalia, l'actuelle Marseille."
    },
    {
      id: "pompei", theme: "Volcans, fleuves et montagnes", niveau: "facile",
      titre: "Un volcan ensevelit une ville romaine sous les cendres",
      titreFacile: "Un volcan recouvre une ville romaine de cendres",
      personnage: { nom: "Pline le Jeune", role: "Écrivain romain, témoin de l'éruption" },
      lieu: { nom: "Pompéi (Italie)", lat: 40.75, lng: 14.49, rayonKm: 150 },
      annee: 79, margeErreur: 1,
      image: "Pompéi",
      imageNom: "Les ruines de Pompéi et le Vésuve",
      explication: "En 79, le Vésuve entre en éruption et ensevelit Pompéi et Herculanum. Pline le Jeune, qui l'a vu de loin, en a fait le récit. La ville, figée sous la cendre, est fouillée depuis le XVIIIe siècle."
    },
    {
      id: "ptolemee", theme: "Cartes et mesures", niveau: "difficile",
      titre: "Un savant d'Alexandrie dresse la liste des lieux du monde connu avec leurs coordonnées",
      personnage: { nom: "Ptolémée", role: "Astronome et géographe grec" },
      lieu: { nom: "Alexandrie (Égypte)", lat: 31.2, lng: 29.92, rayonKm: 200 },
      annee: 150, margeErreur: 10,
      explication: "Vers 150, Claude Ptolémée rédige sa « Géographie », qui situe 8 000 lieux grâce à la latitude et à la longitude. Redécouverte à la Renaissance, elle guide encore les cartographes."
    },
    {
      id: "waldseemuller", theme: "Cartes et mesures", niveau: "moyen",
      titre: "Une carte du monde donne pour la première fois le nom d'« America » au Nouveau Monde",
      personnage: { nom: "Martin Waldseemüller", role: "Cartographe allemand" },
      lieu: { nom: "Saint-Dié-des-Vosges", lat: 48.28, lng: 6.95, rayonKm: 100 },
      annee: 1507, margeErreur: 1,
      image: "Planisphère de Waldseemüller",
      imageNom: "La carte de Waldseemüller",
      explication: "En 1507, à Saint-Dié, Martin Waldseemüller dessine une carte où apparaît le nom « America », en hommage au navigateur Amerigo Vespucci. Saint-Dié se dit « marraine de l'Amérique »."
    },
    {
      id: "mercator", theme: "Cartes et mesures", niveau: "moyen",
      titre: "Un cartographe invente une façon de dessiner la Terre qui aide les marins à tracer leur route",
      personnage: { nom: "Gerardus Mercator", role: "Cartographe flamand" },
      lieu: { nom: "Duisbourg (Allemagne)", lat: 51.43, lng: 6.76, rayonKm: 150 },
      annee: 1569, margeErreur: 1,
      image: "Projection de Mercator",
      imageNom: "La projection de Mercator",
      explication: "En 1569, Gerardus Mercator publie sa carte du monde : les caps des navires y sont des lignes droites. Mais les pays proches des pôles y paraissent beaucoup trop grands."
    },
    {
      id: "manhattan", theme: "Villes et fondations", niveau: "moyen",
      titre: "Un gouverneur hollandais « achète » une île aux Amérindiens, qui deviendra le cœur de New York",
      personnage: { nom: "Peter Minuit", role: "Gouverneur de la Nouvelle-Néerlande" },
      lieu: { nom: "Manhattan (New York)", lat: 40.71, lng: -74.0, rayonKm: 200 },
      annee: 1626, margeErreur: 1,
      vuDailleurs: "Pour les Lenapes, l'échange n'était sans doute pas une vente définitive : posséder la terre comme un objet leur était étranger.",
      explication: "En 1626, Peter Minuit échange l'île de Manhattan contre des marchandises avec des Lenapes. La colonie de La Nouvelle-Amsterdam devient New York en 1664."
    },
    {
      id: "lisbonne", theme: "Volcans, fleuves et montagnes", niveau: "moyen",
      titre: "Un terrible séisme suivi d'un tsunami détruit une capitale européenne",
      personnage: { nom: "Marquis de Pombal", role: "Premier ministre du Portugal" },
      lieu: { nom: "Lisbonne", lat: 38.72, lng: -9.14, rayonKm: 200 },
      annee: 1755, margeErreur: 0,
      image: "Séisme de Lisbonne de 1755",
      imageNom: "Le séisme de Lisbonne",
      explication: "Le 1er novembre 1755, un séisme, un tsunami et des incendies détruisent Lisbonne. Le marquis de Pombal fait reconstruire la ville avec des immeubles conçus pour résister aux tremblements de terre."
    },
    {
      id: "cassini", theme: "Cartes et mesures", niveau: "difficile",
      titre: "Une famille d'astronomes lance la première carte complète et précise de la France",
      personnage: { nom: "César-François Cassini", role: "Astronome et cartographe" },
      lieu: { nom: "Paris (Observatoire)", lat: 48.836, lng: 2.336, rayonKm: 100 },
      annee: 1756, margeErreur: 3,
      image: "Carte de Cassini",
      imageNom: "La carte de Cassini",
      explication: "À partir de 1756, César-François Cassini dirige la carte de France à grande échelle, mesurée par triangulation. Elle compte 181 feuilles et sert pendant un siècle."
    },
    {
      id: "delambre", theme: "Cartes et mesures", niveau: "moyen",
      titre: "Deux astronomes mesurent la distance de Dunkerque à Barcelone pour définir le mètre",
      personnage: { nom: "Jean-Baptiste Delambre", role: "Astronome" },
      lieu: { nom: "Dunkerque", lat: 51.03, lng: 2.38, rayonKm: 200 },
      annee: 1792, margeErreur: 2,
      explication: "De 1792 à 1798, Delambre et Méchain mesurent le méridien entre Dunkerque et Barcelone. Le mètre est défini comme une fraction de la distance du pôle à l'équateur."
    },
    {
      id: "everest-sikdar", theme: "Volcans, fleuves et montagnes", niveau: "moyen",
      titre: "Un mathématicien calcule qu'un sommet de l'Himalaya est le plus haut du monde",
      personnage: { nom: "Radhanath Sikdar", role: "Mathématicien indien" },
      lieu: { nom: "Dehradun (Inde)", lat: 30.32, lng: 78.03, rayonKm: 300 },
      annee: 1852, margeErreur: 1,
      vuDailleurs: "Les Népalais l'appellent Sagarmatha et les Tibétains Chomolungma, la « déesse mère du monde ».",
      explication: "En 1852, en analysant les mesures du grand relevé de l'Inde, Radhanath Sikdar établit que le « Pic XV » est le plus haut sommet du monde. Il est nommé en 1865 d'après George Everest."
    },
    {
      id: "chutes-victoria", theme: "Volcans, fleuves et montagnes", niveau: "facile",
      titre: "Un explorateur voit d'immenses chutes d'eau que les habitants appellent « la fumée qui gronde »",
      titreFacile: "Un explorateur découvre d'immenses chutes d'eau en Afrique",
      personnage: { nom: "David Livingstone", role: "Explorateur écossais" },
      lieu: { nom: "Chutes Victoria (Zambie-Zimbabwe)", lat: -17.92, lng: 25.86, rayonKm: 300 },
      annee: 1855, margeErreur: 1,
      image: "Chutes Victoria",
      imageNom: "Les chutes Victoria",
      vuDailleurs: "Les habitants les appelaient déjà Mosi-oa-Tunya, « la fumée qui gronde ».",
      explication: "En 1855, David Livingstone est le premier Européen à voir ces chutes, qu'il nomme d'après la reine Victoria. Hautes de 108 m, elles sont parmi les plus grandes du monde."
    },
    {
      id: "source-nil", theme: "Volcans, fleuves et montagnes", niveau: "moyen",
      titre: "Un explorateur atteint un immense lac qu'il désigne comme la source du Nil",
      personnage: { nom: "John Hanning Speke", role: "Explorateur britannique" },
      lieu: { nom: "Lac Victoria (Jinja, Ouganda)", lat: 0.42, lng: 33.2, rayonKm: 300 },
      annee: 1858, margeErreur: 1,
      image: "Lac Victoria",
      imageNom: "Le lac Victoria",
      explication: "En 1858, John Hanning Speke atteint le lac qu'il nomme Victoria et affirme qu'il est la source du Nil. Il a raison, mais il faudra des années pour le prouver."
    },
    {
      id: "greenwich", theme: "Cartes et mesures", niveau: "difficile",
      titre: "Une conférence internationale choisit le méridien zéro, qui passe par un observatoire de Londres",
      personnage: { nom: "Sandford Fleming", role: "Ingénieur canadien, inventeur des fuseaux horaires" },
      lieu: { nom: "Greenwich (Londres)", lat: 51.477, lng: 0.0, rayonKm: 150 },
      annee: 1884, margeErreur: 0,
      image: "Méridien de Greenwich",
      imageNom: "Le méridien de Greenwich",
      explication: "En 1884, une conférence à Washington choisit le méridien de Greenwich comme méridien zéro. Sandford Fleming y défend son idée de 24 fuseaux horaires."
    },
    {
      id: "wegener", theme: "Volcans, fleuves et montagnes", niveau: "moyen",
      titre: "Un météorologue affirme que les continents se déplacent lentement",
      personnage: { nom: "Alfred Wegener", role: "Météorologue allemand" },
      lieu: { nom: "Marbourg (Allemagne)", lat: 50.81, lng: 8.77, rayonKm: 150 },
      annee: 1912, margeErreur: 1,
      explication: "En 1912, Alfred Wegener remarque que l'Afrique et l'Amérique du Sud s'emboîtent comme un puzzle : les continents dérivent. On se moque de lui, mais la tectonique des plaques lui donne raison vers 1960."
    },
    {
      id: "google-earth", theme: "Cartes et mesures", niveau: "facile",
      titre: "Un logiciel permet de survoler toute la Terre en images satellite",
      titreFacile: "Un logiciel permet de voler au-dessus de toute la Terre en images",
      personnage: { nom: "Brian McClendon", role: "Ingénieur, cofondateur de Keyhole" },
      lieu: { nom: "Mountain View (Californie)", lat: 37.42, lng: -122.08, rayonKm: 300 },
      annee: 2005, margeErreur: 0,
      explication: "En 2005, Google lance Google Earth, issu du logiciel de la société Keyhole cofondée par Brian McClendon. Chacun peut zoomer sur sa maison ou sur l'Everest."
    }
  ]
};

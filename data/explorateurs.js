// Thème « Explorations : terre, mer, ciel, espace ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_EXPLORATEURS = {
  id: "explorateurs",
  titre: "Explorations : terre, mer, ciel, espace",
  description: "Voyageurs, navigateurs, aviateurs et astronautes, des routes de la soie à la Lune.",
  icone: "🧭",
  evenements: [
    {
      id: "colomb", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "facile",
      titre: "Un navigateur traverse l'Atlantique et atteint un continent inconnu des Européens",
      titreFacile: "Un navigateur traverse l'océan et arrive en Amérique",
      personnage: { nom: "Christophe Colomb", role: "Navigateur génois au service de l'Espagne" },
      lieu: { nom: "Îles Bahamas", lat: 24.05, lng: -74.5, rayonKm: 400 },
      annee: 1492, margeErreur: 0,
      vuDailleurs: "Pour les Taïnos des Bahamas et les peuples d'Amérique, qui vivaient là depuis des millénaires, ce n'est pas une découverte : c'est le début de la conquête, des massacres et des épidémies qui feront disparaître une grande partie de la population.",
      explication: "Le 12 octobre 1492, Christophe Colomb, parti d'Espagne pour atteindre l'Asie, débarque aux Bahamas. Il ne sait pas qu'il a atteint un continent inconnu des Européens : l'Amérique."
    },
    {
      id: "marco-polo", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "facile",
      titre: "Un marchand vénitien arrive à la cour de l'empereur mongol de Chine",
      titreFacile: "Un marchand vénitien arrive en Chine chez le grand empereur",
      personnage: { nom: "Marco Polo", role: "Marchand et voyageur vénitien" },
      lieu: { nom: "Khanbalik (Pékin)", lat: 39.9, lng: 116.4, rayonKm: 400 },
      annee: 1275, margeErreur: 2,
      image: "Le Devisement du monde",
      imageNom: "Le Livre des merveilles",
      explication: "Vers 1275, Marco Polo arrive à la cour de Kubilai Khan, empereur mongol de Chine. Il y reste 17 ans ; son « Livre des merveilles » fait rêver l'Europe."
    },
    {
      id: "ibn-battuta", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "difficile",
      titre: "Un voyageur marocain part pour un périple de près de 30 ans",
      personnage: { nom: "Ibn Battuta", role: "Voyageur et juriste marocain" },
      lieu: { nom: "Tanger (Maroc)", lat: 35.77, lng: -5.8, rayonKm: 200 },
      annee: 1325, margeErreur: 1,
      explication: "En 1325, Ibn Battuta quitte Tanger pour un pèlerinage à La Mecque. Il voyage près de 30 ans, jusqu'en Inde et en Chine, et parcourt plus de 100 000 km."
    },
    {
      id: "zheng-he", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "difficile",
      titre: "Une immense flotte chinoise part explorer l'océan Indien",
      personnage: { nom: "Zheng He", role: "Amiral chinois" },
      lieu: { nom: "Nankin (Chine)", lat: 32.06, lng: 118.79, rayonKm: 400 },
      annee: 1405, margeErreur: 1,
      explication: "En 1405, l'amiral Zheng He quitte la Chine avec des centaines de navires. Ses sept expéditions atteignent l'Inde, l'Arabie et la côte est de l'Afrique."
    },
    {
      id: "vasco-de-gama", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "moyen",
      titre: "Un navigateur portugais atteint l'Inde par la mer en contournant l'Afrique",
      personnage: { nom: "Vasco de Gama", role: "Navigateur portugais" },
      lieu: { nom: "Calicut (Inde)", lat: 11.25, lng: 75.78, rayonKm: 400 },
      annee: 1498, margeErreur: 0,
      vuDailleurs: "Marins arabes, indiens et chinois naviguaient dans l'océan Indien depuis des siècles. Un pilote rencontré sur la côte africaine aide d'ailleurs Vasco de Gama à atteindre l'Inde.",
      explication: "En 1498, Vasco de Gama contourne l'Afrique et arrive à Calicut, en Inde. Le Portugal peut désormais acheter les épices directement en Asie."
    },
    {
      id: "magellan", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "facile",
      titre: "Une expédition franchit un passage au sud de l'Amérique pendant le premier tour du monde",
      titreFacile: "Le premier tour du monde en bateau",
      personnage: { nom: "Fernand de Magellan", role: "Navigateur portugais au service de l'Espagne" },
      lieu: { nom: "Détroit de Magellan (Chili)", lat: -53.5, lng: -70.9, rayonKm: 500 },
      annee: 1520, margeErreur: 2,
      vuDailleurs: "Aux Philippines, on célèbre Lapu-Lapu, le chef qui a vaincu et tué Magellan à la bataille de Mactan, en 1521.",
      explication: "En 1520, Magellan découvre le passage qui porte son nom, au sud de l'Amérique. Il meurt aux Philippines, mais un de ses navires revient en Espagne en 1522 : c'est le premier tour du monde."
    },
    {
      id: "cartier", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "moyen",
      titre: "Un navigateur français remonte le fleuve Saint-Laurent",
      personnage: { nom: "Jacques Cartier", role: "Navigateur malouin" },
      lieu: { nom: "Stadaconé (Québec)", lat: 46.81, lng: -71.21, rayonKm: 300 },
      annee: 1535, margeErreur: 1,
      vuDailleurs: "Le mot « Canada » vient de « kanata », qui veut dire « village » dans la langue des Iroquoiens du Saint-Laurent, qui accueillent Cartier.",
      explication: "En 1535, Jacques Cartier remonte le Saint-Laurent jusqu'au village de Stadaconé (Québec) et à Hochelaga (Montréal). Le nom « Canada » vient de ses échanges avec les habitants."
    },
    {
      id: "champlain", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "moyen",
      titre: "Un explorateur fonde la ville qui deviendra la capitale de la Nouvelle-France",
      personnage: { nom: "Samuel de Champlain", role: "Explorateur et cartographe" },
      lieu: { nom: "Québec", lat: 46.81, lng: -71.21, rayonKm: 300 },
      annee: 1608, margeErreur: 1,
      explication: "En 1608, Samuel de Champlain fonde Québec, sur le Saint-Laurent. La ville devient le cœur de la Nouvelle-France."
    },
    {
      id: "cook", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "facile",
      titre: "Un capitaine britannique est le premier Européen à aborder les îles Hawaï",
      titreFacile: "Un capitaine anglais arrive sur des îles du Pacifique inconnues des Européens",
      personnage: { nom: "James Cook", role: "Navigateur britannique" },
      lieu: { nom: "Hawaï (île de Kauai)", lat: 21.97, lng: -159.6, rayonKm: 400 },
      annee: 1778, margeErreur: 1,
      vuDailleurs: "Les Polynésiens avaient atteint Hawaï en pirogue plus de 1 000 ans avant Cook, grâce à leur science de la navigation par les étoiles.",
      image: "HMS Resolution (1771)",
      imageNom: "Le HMS Resolution",
      explication: "En 1778, lors de son troisième voyage, James Cook aborde les îles Hawaï. Il y est tué en 1779. Ses voyages ont permis de cartographier une grande partie du Pacifique."
    },
    {
      id: "laperouse", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "difficile",
      titre: "Une expédition française disparaît mystérieusement dans le Pacifique",
      personnage: { nom: "Jean-François de La Pérouse", role: "Navigateur français" },
      lieu: { nom: "Vanikoro (îles Salomon)", lat: -11.67, lng: 166.9, rayonKm: 500 },
      annee: 1788, margeErreur: 1,
      explication: "En 1788, les deux navires de La Pérouse font naufrage à Vanikoro. Le mystère de leur disparition n'est éclairci qu'en 1827, quand on retrouve les épaves."
    },
    {
      id: "humboldt", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "difficile",
      titre: "Un savant allemand tente de gravir le plus haut volcan des Andes",
      personnage: { nom: "Alexander von Humboldt", role: "Naturaliste et explorateur" },
      lieu: { nom: "Chimborazo (Équateur)", lat: -1.47, lng: -78.82, rayonKm: 400 },
      annee: 1802, margeErreur: 1,
      explication: "En 1802, Alexander von Humboldt monte jusqu'à près de 5 900 m sur le Chimborazo, un record à l'époque. Il étudie les plantes selon l'altitude et le climat."
    },
    {
      id: "lewis", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "difficile",
      titre: "Deux explorateurs traversent l'Amérique du Nord jusqu'au Pacifique",
      personnage: { nom: "Meriwether Lewis", role: "Explorateur américain" },
      lieu: { nom: "Fort Clatsop (Oregon)", lat: 46.13, lng: -123.88, rayonKm: 400 },
      annee: 1805, margeErreur: 1,
      explication: "En 1805, Meriwether Lewis et William Clark, guidés notamment par l'Amérindienne Sacagawea, atteignent l'océan Pacifique après avoir traversé tout le continent."
    },
    {
      id: "stanley", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "moyen",
      titre: "« Docteur Livingstone, je présume ? » : une rencontre au cœur de l'Afrique",
      personnage: { nom: "Henry Morton Stanley", role: "Journaliste et explorateur" },
      lieu: { nom: "Ujiji (Tanzanie)", lat: -4.91, lng: 29.68, rayonKm: 400 },
      annee: 1871, margeErreur: 1,
      explication: "En 1871, le journaliste Stanley retrouve à Ujiji l'explorateur David Livingstone, dont on était sans nouvelles. Sa phrase « Docteur Livingstone, je présume ? » est restée célèbre."
    },
    {
      id: "amundsen", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "facile",
      titre: "Le premier homme à atteindre le pôle Sud part de sa base en Antarctique",
      titreFacile: "Le premier homme à atteindre le pôle Sud",
      personnage: { nom: "Roald Amundsen", role: "Explorateur norvégien" },
      lieu: { nom: "Baie des Baleines (Antarctique), point de départ", lat: -78.5, lng: -164, rayonKm: 800 },
      annee: 1911, margeErreur: 0,
      image: "Fram (navire)",
      imageNom: "Le Fram",
      explication: "Le 14 décembre 1911, Roald Amundsen et son équipe atteignent le pôle Sud, partis de leur base de la baie des Baleines. Le Britannique Scott y arrive un mois plus tard et meurt au retour."
    },
    {
      id: "david-neel", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "difficile",
      titre: "La première femme occidentale entre dans la capitale interdite du Tibet",
      personnage: { nom: "Alexandra David-Néel", role: "Exploratrice française" },
      lieu: { nom: "Lhassa (Tibet)", lat: 29.65, lng: 91.1, rayonKm: 400 },
      annee: 1924, margeErreur: 1,
      explication: "En 1924, déguisée en mendiante, Alexandra David-Néel entre à Lhassa, capitale du Tibet interdite aux étrangers. Elle a alors 55 ans."
    },
    {
      id: "cousteau", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "facile",
      titre: "Un officier de marine met au point le scaphandre autonome",
      titreFacile: "Un explorateur des mers invente la plongée avec des bouteilles",
      personnage: { nom: "Jacques-Yves Cousteau", role: "Officier de marine et explorateur des océans" },
      lieu: { nom: "Bandol (Var)", lat: 43.14, lng: 5.75, rayonKm: 150 },
      annee: 1943, margeErreur: 2,
      image: "Calypso (navire)",
      imageNom: "La Calypso",
      explication: "En 1943, Jacques-Yves Cousteau et l'ingénieur Émile Gagnan testent en Méditerranée le scaphandre autonome. Cousteau fera ensuite découvrir les océans au monde entier."
    },
    {
      id: "piccard-trieste", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "difficile",
      titre: "Un bathyscaphe descend au point le plus profond des océans",
      personnage: { nom: "Jacques Piccard", role: "Océanographe suisse" },
      lieu: { nom: "Fosse des Mariannes (Pacifique)", lat: 11.35, lng: 142.2, rayonKm: 500 },
      annee: 1960, margeErreur: 1,
      image: "Trieste (bathyscaphe)",
      imageNom: "Le bathyscaphe Trieste",
      explication: "En 1960, Jacques Piccard et Don Walsh descendent à bord du bathyscaphe Trieste à près de 11 000 m de profondeur, dans la fosse des Mariannes."
    },
    {
      id: "arthaud", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "facile",
      titre: "Une navigatrice remporte seule une grande course transatlantique",
      titreFacile: "Une navigatrice gagne seule une grande course en voilier",
      personnage: { nom: "Florence Arthaud", role: "Navigatrice française" },
      lieu: { nom: "Pointe-à-Pitre (Guadeloupe), arrivée", lat: 16.24, lng: -61.53, rayonKm: 300 },
      annee: 1990, margeErreur: 1,
      explication: "En 1990, Florence Arthaud gagne la Route du Rhum, course en solitaire de Saint-Malo à Pointe-à-Pitre. Elle est la première femme à la remporter."
    },
    {
      id: "cabral", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "facile",
      titre: "Une flotte portugaise accoste sur les côtes d'un immense pays d'Amérique du Sud",
      titreFacile: "Des navigateurs portugais arrivent au Brésil",
      personnage: { nom: "Pedro Álvares Cabral", role: "Navigateur portugais" },
      lieu: { nom: "Porto Seguro (Brésil)", lat: -16.45, lng: -39.06, rayonKm: 400 },
      annee: 1500, margeErreur: 0,
      vuDailleurs: "Des millions d'Amérindiens (Tupis, Guaranis…) vivaient déjà au Brésil. Le pays parle aujourd'hui portugais à cause de cette arrivée.",
      explication: "En avril 1500, en route vers l'Inde, Pedro Álvares Cabral accoste au Brésil et en prend possession au nom du Portugal."
    },
    {
      id: "orellana", theme: "Grandes découvertes (XIIIe - XVIe s.)", niveau: "difficile",
      titre: "Un conquistador descend le plus grand fleuve du monde jusqu'à l'océan",
      personnage: { nom: "Francisco de Orellana", role: "Conquistador espagnol" },
      lieu: { nom: "Embouchure de l'Amazone (Brésil)", lat: -0.1, lng: -50.0, rayonKm: 500 },
      annee: 1542, margeErreur: 1,
      explication: "En 1542, Francisco de Orellana descend l'Amazone depuis les Andes jusqu'à l'Atlantique. Il dit avoir combattu des femmes guerrières, comme les Amazones de la mythologie : le fleuve en garde le nom."
    },
    {
      id: "bingham", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "facile",
      titre: "Un explorateur révèle au monde une cité perdue dans les montagnes des Andes",
      titreFacile: "Un explorateur fait connaître au monde une cité inca cachée dans les montagnes",
      personnage: { nom: "Hiram Bingham", role: "Explorateur américain" },
      lieu: { nom: "Machu Picchu (Pérou)", lat: -13.163, lng: -72.545, rayonKm: 400 },
      annee: 1911, margeErreur: 0,
      vuDailleurs: "Des paysans quechuas vivaient près du site et le connaissaient bien : c'est l'un d'eux, Melchor Arteaga, qui y a conduit Bingham.",
      explication: "En 1911, guidé par des paysans de la région, Hiram Bingham fait connaître le Machu Picchu au monde entier grâce à ses photos."
    },
    {
      id: "xuanzang", theme: "Avant le XIIIe siècle", niveau: "difficile",
      titre: "Un moine chinois part à pied chercher des textes bouddhistes en Inde",
      personnage: { nom: "Xuanzang", role: "Moine bouddhiste chinois" },
      lieu: { nom: "Chang'an (Xi'an, Chine)", lat: 34.27, lng: 108.95, rayonKm: 400 },
      annee: 629, margeErreur: 2,
      explication: "En 629, le moine Xuanzang quitte Chang'an pour l'Inde, malgré l'interdiction de l'empereur. Il revient 16 ans plus tard avec des centaines de textes bouddhistes qu'il traduit en chinois."
    },
    {
      id: "toutankhamon", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "facile",
      titre: "Un archéologue découvre la tombe intacte d'un jeune pharaon remplie de trésors",
      titreFacile: "Un archéologue découvre le tombeau d'un jeune pharaon plein d'or",
      personnage: { nom: "Howard Carter", role: "Archéologue britannique" },
      lieu: { nom: "Vallée des Rois (Louxor, Égypte)", lat: 25.74, lng: 32.6, rayonKm: 300 },
      annee: 1922, margeErreur: 0,
      image: "Masque funéraire de Toutânkhamon",
      imageNom: "Masque de Toutânkhamon",
      explication: "Le 4 novembre 1922, Howard Carter découvre la tombe de Toutânkhamon, restée presque intacte depuis plus de 3 000 ans. Son masque en or est devenu célèbre dans le monde entier."
    },
    {
      id: "tasman", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "moyen",
      titre: "Un navigateur hollandais est le premier Européen à voir la Nouvelle-Zélande",
      personnage: { nom: "Abel Tasman", role: "Navigateur hollandais" },
      lieu: { nom: "Nouvelle-Zélande (baie de Golden Bay)", lat: -40.8, lng: 172.8, rayonKm: 400 },
      annee: 1642, margeErreur: 1,
      vuDailleurs: "Les Maoris, venus de Polynésie en pirogue, vivaient en Nouvelle-Zélande depuis environ 300 ans. Ils appellent leur pays Aotearoa.",
      explication: "En 1642, Abel Tasman atteint la Tasmanie puis la Nouvelle-Zélande. Un combat avec des Maoris l'empêche de débarquer."
    },
    {
      id: "roggeveen", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "facile",
      titre: "Un navigateur arrive le jour de Pâques sur une île couverte de statues géantes",
      titreFacile: "Un navigateur découvre une île pleine de statues géantes le jour de Pâques",
      personnage: { nom: "Jacob Roggeveen", role: "Navigateur hollandais" },
      lieu: { nom: "Île de Pâques (Rapa Nui)", lat: -27.12, lng: -109.35, rayonKm: 400 },
      annee: 1722, margeErreur: 0,
      image: "Moaï",
      imageNom: "Les moaï de l'île de Pâques",
      regions: ["oceanie"],
      vuDailleurs: "Pour ses habitants, l'île s'appelle Rapa Nui. Leurs ancêtres polynésiens y étaient arrivés en pirogue des siècles plus tôt.",
      explication: "Le 5 avril 1722, jour de Pâques, Jacob Roggeveen aborde une île du Pacifique qu'il nomme île de Pâques. Il y découvre les moaï, statues géantes sculptées par les Rapanui."
    },
    {
      id: "mau-piailug", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "moyen",
      titre: "Une pirogue polynésienne relie Hawaï à Tahiti sans boussole, guidée par les étoiles",
      personnage: { nom: "Mau Piailug", role: "Navigateur micronésien" },
      lieu: { nom: "Hawaï (île de Maui), départ", lat: 20.8, lng: -156.33, rayonKm: 400 },
      annee: 1976, margeErreur: 0,
      image: "Hōkūleʻa",
      imageNom: "La pirogue Hōkūleʻa",
      explication: "En 1976, la pirogue Hōkūleʻa relie Hawaï à Tahiti, guidée par Mau Piailug, qui lit les étoiles, la houle et le vol des oiseaux. Elle prouve que les anciens Polynésiens pouvaient traverser le Pacifique volontairement."
    },
    {
      id: "jeanne-barret", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "moyen",
      titre: "Déguisée en homme, une botaniste est la première femme à faire le tour du monde",
      personnage: { nom: "Jeanne Barret", role: "Botaniste française" },
      lieu: { nom: "Tahiti (Polynésie)", lat: -17.65, lng: -149.43, rayonKm: 400 },
      annee: 1768, margeErreur: 1,
      regions: ["oceanie", "europe"],
      explication: "Embarquée déguisée en homme dans l'expédition de Bougainville, Jeanne Barret est démasquée à Tahiti en 1768. Elle sera la première femme à avoir fait le tour du monde."
    },
    {
      id: "nellie-bly", theme: "Explorateurs (XVIIe - XIXe s.)", niveau: "moyen",
      titre: "Une journaliste fait le tour du monde plus vite que le héros de Jules Verne",
      personnage: { nom: "Nellie Bly", role: "Journaliste américaine" },
      lieu: { nom: "New York", lat: 40.71, lng: -74.0, rayonKm: 300 },
      annee: 1890, margeErreur: 0,
      explication: "En janvier 1890, la journaliste Nellie Bly revient à New York après un tour du monde en 72 jours, battant le héros du « Tour du monde en 80 jours »."
    },
    {
      id: "eberhardt", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "difficile",
      titre: "Une écrivaine voyageuse parcourt le Sahara habillée en cavalier",
      personnage: { nom: "Isabelle Eberhardt", role: "Écrivaine et voyageuse" },
      lieu: { nom: "El Oued (Algérie)", lat: 33.37, lng: 6.86, rayonKm: 300 },
      annee: 1900, margeErreur: 1,
      explication: "Vers 1900, Isabelle Eberhardt s'installe à El Oued et parcourt le Sahara habillée en cavalier arabe. Ses récits racontent l'Algérie coloniale. Elle meurt en 1904, à 27 ans."
    },
    {
      id: "ellen-macarthur", theme: "XXe - XXIe siècle : pôles, océans, ciel et espace", niveau: "moyen",
      titre: "Une navigatrice bat le record du tour du monde à la voile en solitaire",
      personnage: { nom: "Ellen MacArthur", role: "Navigatrice britannique" },
      lieu: { nom: "Falmouth (Angleterre), arrivée", lat: 50.15, lng: -5.07, rayonKm: 200 },
      annee: 2005, margeErreur: 0,
      explication: "Le 7 février 2005, Ellen MacArthur termine à Falmouth un tour du monde en solitaire en 71 jours, un record à l'époque."
    },
    {
      id: "montgolfier", theme: "Ballons et premiers avions", niveau: "facile",
      titre: "Le premier vol d'un ballon à air chaud devant la foule",
      titreFacile: "Deux frères font voler le tout premier ballon à air chaud",
      personnage: { nom: "Joseph de Montgolfier", role: "Fabricant de papier et inventeur" },
      lieu: { nom: "Annonay (Ardèche)", lat: 45.24, lng: 4.67, rayonKm: 100 },
      annee: 1783, margeErreur: 1,
      explication: "Le 4 juin 1783, à Annonay, Joseph et Étienne de Montgolfier font s'élever un grand ballon gonflé d'air chaud. Quelques mois plus tard, des hommes volent pour la première fois."
    },
    {
      id: "wright", theme: "Ballons et premiers avions", niveau: "facile",
      titre: "Le premier vol d'un avion à moteur",
      titreFacile: "Deux frères font voler le premier avion",
      personnage: { nom: "Orville Wright", role: "Constructeur d'avions" },
      lieu: { nom: "Kitty Hawk (Caroline du Nord)", lat: 36.02, lng: -75.67, rayonKm: 400 },
      annee: 1903, margeErreur: 0,
      image: "Wright Flyer",
      explication: "Le 17 décembre 1903, à Kitty Hawk, Orville Wright vole 12 secondes à bord du Flyer construit avec son frère Wilbur : c'est le premier vol d'un avion à moteur."
    },
    {
      id: "santos-dumont", theme: "Ballons et premiers avions", niveau: "moyen",
      titre: "Un aviateur brésilien fait voler son avion devant la foule parisienne",
      personnage: { nom: "Alberto Santos-Dumont", role: "Aviateur brésilien" },
      lieu: { nom: "Paris (Bagatelle)", lat: 48.87, lng: 2.25, rayonKm: 100 },
      annee: 1906, margeErreur: 0,
      regions: ["europe", "amerique-latine"],
      explication: "Le 23 octobre 1906, Alberto Santos-Dumont vole avec son « 14-bis » à Bagatelle, à Paris, devant des témoins officiels. Au Brésil, il est considéré comme le véritable inventeur de l'avion."
    },
    {
      id: "korolev", theme: "La conquête spatiale", niveau: "difficile",
      titre: "Le premier satellite artificiel est lancé dans l'espace",
      personnage: { nom: "Sergueï Korolev", role: "Ingénieur en chef du programme spatial soviétique" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 1957, margeErreur: 0,
      explication: "Le 4 octobre 1957, l'URSS lance Spoutnik 1, premier satellite artificiel, conçu par l'équipe de Sergueï Korolev. La course à l'espace avec les États-Unis commence."
    },
    {
      id: "yang-liwei", theme: "La conquête spatiale", niveau: "facile",
      titre: "Le premier astronaute chinois part dans l'espace",
      titreFacile: "Le premier Chinois à aller dans l'espace",
      personnage: { nom: "Yang Liwei", role: "Taïkonaute (astronaute) chinois" },
      lieu: { nom: "Jiuquan (Chine)", lat: 40.96, lng: 100.29, rayonKm: 400 },
      annee: 2003, margeErreur: 0,
      explication: "Le 15 octobre 2003, Yang Liwei décolle de Jiuquan à bord de Shenzhou 5. La Chine devient le troisième pays, après l'URSS et les États-Unis, à envoyer un humain dans l'espace."
    },
    {
      id: "armstrong", theme: "La conquête spatiale", niveau: "facile",
      titre: "Premiers pas d'un homme sur la Lune : la fusée part de Floride",
      titreFacile: "Un astronaute marche sur la Lune",
      personnage: { nom: "Neil Armstrong", role: "Astronaute américain" },
      lieu: { nom: "Cap Canaveral (départ de la fusée)", lat: 28.573, lng: -80.649, rayonKm: 400 },
      annee: 1969, margeErreur: 0,
      explication: "Le 16 juillet 1969, la fusée Apollo 11 décolle de Floride. Le 21 juillet, Neil Armstrong est le premier homme à marcher sur la Lune : « Un petit pas pour l'homme, un bond de géant pour l'humanité »."
    },
    {
      id: "lindbergh", theme: "L'âge d'or de l'aviation", niveau: "facile",
      titre: "Le premier vol sans escale et en solitaire au-dessus de l'Atlantique",
      titreFacile: "Un pilote traverse l'océan Atlantique seul en avion",
      personnage: { nom: "Charles Lindbergh", role: "Aviateur américain" },
      lieu: { nom: "Paris (aéroport du Bourget)", lat: 48.969, lng: 2.441, rayonKm: 150 },
      annee: 1927, margeErreur: 0,
      image: "Spirit of St. Louis",
      explication: "Les 20 et 21 mai 1927, Charles Lindbergh relie New York au Bourget, près de Paris, en 33 heures et demie, seul et sans escale, à bord du Spirit of St. Louis."
    },
    {
      id: "gagarine", theme: "La conquête spatiale", niveau: "facile",
      titre: "Le premier homme à voyager dans l'espace",
      titreFacile: "Le tout premier homme à aller dans l'espace",
      personnage: { nom: "Youri Gagarine", role: "Cosmonaute soviétique" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 1961, margeErreur: 0,
      explication: "Le 12 avril 1961, Youri Gagarine décolle de Baïkonour à bord de Vostok 1 et fait le tour de la Terre en 108 minutes : il est le premier homme dans l'espace."
    },
    {
      id: "pesquet", theme: "La conquête spatiale", niveau: "facile",
      titre: "Un astronaute français part pour six mois dans la Station spatiale internationale",
      titreFacile: "Un astronaute français vit six mois dans l'espace",
      personnage: { nom: "Thomas Pesquet", role: "Astronaute français" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 2016, margeErreur: 0,
      explication: "En novembre 2016, Thomas Pesquet décolle de Baïkonour pour six mois dans la Station spatiale internationale. Ses photos de la Terre vue de l'espace font le tour du monde."
    },
    {
      id: "piccard-ballon", theme: "L'âge d'or de l'aviation", niveau: "moyen",
      titre: "Le premier tour du monde en ballon sans escale",
      personnage: { nom: "Bertrand Piccard", role: "Aéronaute suisse" },
      lieu: { nom: "Château-d'Œx (Suisse), point de départ", lat: 46.47, lng: 7.13, rayonKm: 150 },
      annee: 1999, margeErreur: 1,
      explication: "En 1999, Bertrand Piccard et Brian Jones réussissent le premier tour du monde en ballon sans escale, en 20 jours, partis de Château-d'Œx en Suisse."
    },
    {
      id: "ader", theme: "Ballons et premiers avions", niveau: "moyen",
      titre: "Un ingénieur français fait décoller sa machine volante de quelques centimètres",
      personnage: { nom: "Clément Ader", role: "Ingénieur français" },
      lieu: { nom: "Armainvilliers (Seine-et-Marne)", lat: 48.75, lng: 2.68, rayonKm: 100 },
      annee: 1890, margeErreur: 1,
      image: "Éole (avion)",
      explication: "Le 9 octobre 1890, l'« Éole » de Clément Ader décolle de quelques centimètres sur une cinquantaine de mètres. Ader invente aussi le mot « avion »."
    },
    {
      id: "bleriot", theme: "Ballons et premiers avions", niveau: "facile",
      titre: "Un aviateur traverse la Manche en avion pour la première fois",
      titreFacile: "Un aviateur traverse la mer entre la France et l'Angleterre en avion",
      personnage: { nom: "Louis Blériot", role: "Aviateur et constructeur français" },
      lieu: { nom: "Douvres (Angleterre), arrivée", lat: 51.13, lng: 1.31, rayonKm: 150 },
      annee: 1909, margeErreur: 0,
      image: "Blériot XI",
      explication: "Le 25 juillet 1909, Louis Blériot relie Calais à Douvres en 37 minutes à bord de son Blériot XI. L'Angleterre n'est plus vraiment une île."
    },
    {
      id: "bessie-coleman", theme: "L'âge d'or de l'aviation", niveau: "moyen",
      titre: "La première aviatrice afro-américaine obtient son brevet de pilote en France",
      personnage: { nom: "Bessie Coleman", role: "Aviatrice américaine" },
      lieu: { nom: "Le Crotoy (Somme)", lat: 50.22, lng: 1.62, rayonKm: 150 },
      annee: 1921, margeErreur: 1,
      regions: ["europe", "amerique-nord"],
      explication: "Refusée par les écoles de pilotage américaines parce qu'elle était noire et femme, Bessie Coleman apprend à voler en France et obtient son brevet international en 1921."
    },
    {
      id: "mermoz", theme: "L'âge d'or de l'aviation", niveau: "moyen",
      titre: "Un pilote de l'Aéropostale traverse l'Atlantique Sud en hydravion",
      personnage: { nom: "Jean Mermoz", role: "Pilote de l'Aéropostale" },
      lieu: { nom: "Saint-Louis (Sénégal), départ", lat: 16.03, lng: -16.5, rayonKm: 300 },
      annee: 1930, margeErreur: 0,
      regions: ["afrique", "amerique-latine"],
      explication: "Les 12 et 13 mai 1930, Jean Mermoz relie Saint-Louis du Sénégal à Natal, au Brésil, en hydravion : le courrier traverse l'Atlantique Sud en avion."
    },
    {
      id: "earhart", theme: "L'âge d'or de l'aviation", niveau: "facile",
      titre: "La première femme à traverser l'Atlantique seule en avion",
      titreFacile: "La première femme à traverser l'océan Atlantique seule en avion",
      personnage: { nom: "Amelia Earhart", role: "Aviatrice américaine" },
      lieu: { nom: "Culmore (Irlande du Nord), arrivée", lat: 55.03, lng: -7.27, rayonKm: 200 },
      annee: 1932, margeErreur: 0,
      regions: ["europe", "amerique-nord"],
      explication: "Les 20 et 21 mai 1932, Amelia Earhart traverse seule l'Atlantique et atterrit dans un pré d'Irlande du Nord. Elle disparaît en 1937 au-dessus du Pacifique."
    },
    {
      id: "hindenburg", theme: "L'âge d'or de l'aviation", niveau: "difficile",
      titre: "Un dirigeable géant prend feu à l'atterrissage, mettant fin à l'ère des dirigeables",
      personnage: { nom: "Max Pruss", role: "Commandant du dirigeable" },
      lieu: { nom: "Lakehurst (New Jersey)", lat: 40.03, lng: -74.33, rayonKm: 300 },
      annee: 1937, margeErreur: 0,
      image: "Catastrophe du Hindenburg",
      explication: "Le 6 mai 1937, le dirigeable allemand Hindenburg, gonflé à l'hydrogène, s'embrase en atterrissant à Lakehurst. Filmée, la catastrophe met fin aux voyages en dirigeable."
    },
    {
      id: "yeager", theme: "L'âge d'or de l'aviation", niveau: "moyen",
      titre: "Un pilote d'essai franchit pour la première fois le mur du son",
      personnage: { nom: "Chuck Yeager", role: "Pilote d'essai américain" },
      lieu: { nom: "Muroc (Californie)", lat: 34.9, lng: -117.88, rayonKm: 300 },
      annee: 1947, margeErreur: 0,
      image: "Bell X-1",
      explication: "Le 14 octobre 1947, Chuck Yeager dépasse la vitesse du son à bord de l'avion-fusée Bell X-1, au-dessus du désert californien."
    },
    {
      id: "laika", theme: "La conquête spatiale", niveau: "facile",
      titre: "Une chienne devient le premier être vivant à faire le tour de la Terre",
      titreFacile: "Une chienne est le premier animal à faire le tour de la Terre dans l'espace",
      personnage: { nom: "Laïka", role: "Chienne cosmonaute" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 1957, margeErreur: 0,
      image: "Laïka",
      explication: "Le 3 novembre 1957, la chienne Laïka part dans Spoutnik 2. Elle meurt quelques heures après le décollage, mais prouve qu'un être vivant peut supporter le voyage."
    },
    {
      id: "tereshkova", theme: "La conquête spatiale", niveau: "facile",
      titre: "La première femme à voyager dans l'espace",
      titreFacile: "La toute première femme à aller dans l'espace",
      personnage: { nom: "Valentina Terechkova", role: "Cosmonaute soviétique" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 1963, margeErreur: 0,
      explication: "Le 16 juin 1963, Valentina Terechkova, ancienne ouvrière du textile, part seule dans l'espace à bord de Vostok 6 et fait 48 fois le tour de la Terre."
    },
    {
      id: "leonov", theme: "La conquête spatiale", niveau: "moyen",
      titre: "Un cosmonaute sort de son vaisseau et flotte dans l'espace",
      personnage: { nom: "Alexeï Leonov", role: "Cosmonaute soviétique" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 1965, margeErreur: 0,
      explication: "Le 18 mars 1965, Alexeï Leonov réalise la première sortie dans l'espace, accroché à son vaisseau Voskhod 2 par un câble, pendant 12 minutes."
    },
    {
      id: "concorde", theme: "L'âge d'or de l'aviation", niveau: "facile",
      titre: "Un avion de ligne supersonique franco-britannique fait son premier vol",
      titreFacile: "Un avion de ligne plus rapide que le son fait son premier vol",
      personnage: { nom: "André Turcat", role: "Pilote d'essai" },
      lieu: { nom: "Toulouse", lat: 43.63, lng: 1.37, rayonKm: 150 },
      annee: 1969, margeErreur: 0,
      image: "Concorde (avion)",
      explication: "Le 2 mars 1969, le Concorde décolle de Toulouse pour la première fois. Cet avion relie Paris à New York en 3 h 30 jusqu'à son arrêt en 2003."
    },
    {
      id: "boeing-747", theme: "L'âge d'or de l'aviation", niveau: "difficile",
      titre: "Le premier « jumbo jet » fait voyager des centaines de passagers à la fois",
      personnage: { nom: "Joe Sutter", role: "Ingénieur en chef de Boeing" },
      lieu: { nom: "Everett (près de Seattle)", lat: 47.9, lng: -122.27, rayonKm: 300 },
      annee: 1969, margeErreur: 0,
      image: "Boeing 747",
      explication: "Le 9 février 1969, le Boeing 747, conçu par l'équipe de Joe Sutter, fait son premier vol. Il rend les voyages en avion accessibles à beaucoup plus de monde."
    },
    {
      id: "hubble", theme: "La conquête spatiale", niveau: "moyen",
      titre: "Un télescope portant le nom d'un astronome est placé en orbite autour de la Terre",
      personnage: { nom: "Edwin Hubble", role: "Astronome américain" },
      lieu: { nom: "Cap Canaveral (Floride)", lat: 28.57, lng: -80.65, rayonKm: 400 },
      annee: 1990, margeErreur: 0,
      image: "Télescope spatial Hubble",
      explication: "Le 24 avril 1990, le télescope spatial Hubble est lancé. Il porte le nom de l'astronome Edwin Hubble, qui avait découvert que l'Univers est en expansion."
    },
    {
      id: "mae-jemison", theme: "La conquête spatiale", niveau: "difficile",
      titre: "La première femme afro-américaine part dans l'espace",
      personnage: { nom: "Mae Jemison", role: "Astronaute et médecin américaine" },
      lieu: { nom: "Cap Canaveral (Floride)", lat: 28.57, lng: -80.65, rayonKm: 400 },
      annee: 1992, margeErreur: 0,
      explication: "Le 12 septembre 1992, Mae Jemison, médecin et ingénieure, s'envole à bord de la navette Endeavour : elle est la première femme afro-américaine dans l'espace."
    },
    {
      id: "haignere", theme: "La conquête spatiale", niveau: "moyen",
      titre: "La première Française part dans l'espace",
      personnage: { nom: "Claudie Haigneré", role: "Astronaute et médecin française" },
      lieu: { nom: "Baïkonour (Kazakhstan)", lat: 45.92, lng: 63.34, rayonKm: 400 },
      annee: 1996, margeErreur: 0,
      explication: "En août 1996, Claudie Haigneré, médecin rhumatologue, rejoint la station russe Mir : elle est la première Française dans l'espace."
    },
    {
      id: "change-4", theme: "La conquête spatiale", niveau: "difficile",
      titre: "Un engin se pose pour la première fois sur la face cachée de la Lune",
      personnage: { nom: "Wu Weiren", role: "Ingénieur en chef du programme lunaire chinois" },
      lieu: { nom: "Xichang (Chine), base de lancement", lat: 28.25, lng: 102.03, rayonKm: 400 },
      annee: 2019, margeErreur: 0,
      explication: "Le 3 janvier 2019, la sonde chinoise Chang'e 4 se pose sur la face cachée de la Lune, jamais visible depuis la Terre. Une première mondiale."
    },
    {
      id: "chandrayaan-3", theme: "La conquête spatiale", niveau: "difficile",
      titre: "Un pays d'Asie pose une sonde près du pôle Sud de la Lune",
      personnage: { nom: "S. Somanath", role: "Président de l'agence spatiale indienne" },
      lieu: { nom: "Sriharikota (Inde), base de lancement", lat: 13.72, lng: 80.23, rayonKm: 400 },
      annee: 2023, margeErreur: 0,
      explication: "Le 23 août 2023, la mission indienne Chandrayaan-3 réussit à se poser près du pôle Sud de la Lune, une première, pour un coût inférieur à celui de nombreux films."
    }
  ]
};

// Thème « Cuisine et quotidien ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_CUISINE = {
  id: "cuisine",
  titre: "Cuisine et quotidien",
  description: "Plats, boissons, jouets et objets de tous les jours : qui les a inventés ?",
  icone: "🍽️",
  evenements: [
    {
      id: "kaldi", theme: "Boissons", niveau: "facile",
      titre: "Selon une légende, un berger voit ses chèvres danser après avoir mangé des baies rouges",
      titreFacile: "Selon la légende, des chèvres dansent après avoir mangé des baies : c'est la découverte du café",
      personnage: { nom: "Kaldi", role: "Berger (personnage de légende)" },
      lieu: { nom: "Kaffa (Éthiopie)", lat: 7.25, lng: 36.25, rayonKm: 400 },
      annee: 850, margeErreur: 50,
      image: "Café",
      explication: "Selon la légende, un berger éthiopien nommé Kaldi découvre les effets du café en voyant ses chèvres excitées par des baies. Le café est bien originaire d'Éthiopie et se répand ensuite par le Yémen."
    },
    {
      id: "harington", theme: "Objets du quotidien", niveau: "difficile",
      titre: "Un poète invente une chasse d'eau pour la reine d'Angleterre",
      personnage: { nom: "John Harington", role: "Poète, filleul de la reine Élisabeth Ire" },
      lieu: { nom: "Kelston (près de Bath)", lat: 51.39, lng: -2.44, rayonKm: 200 },
      annee: 1596, margeErreur: 3,
      image: "Chasse d'eau",
      explication: "En 1596, John Harington décrit une toilette à chasse d'eau qu'il a installée chez lui et pour sa marraine, la reine Élisabeth Ire. L'invention ne se répand qu'au XIXe siècle."
    },
    {
      id: "perignon", theme: "Boissons", niveau: "moyen",
      titre: "Un moine perfectionne le vin d'une abbaye de la région de Reims",
      personnage: { nom: "Dom Pérignon", role: "Moine bénédictin" },
      lieu: { nom: "Hautvillers (Marne)", lat: 49.08, lng: 3.94, rayonKm: 100 },
      annee: 1690, margeErreur: 15,
      explication: "Vers 1690, le moine Dom Pérignon améliore l'assemblage des vins à l'abbaye d'Hautvillers. La légende en fait l'inventeur du champagne, qui est en réalité le fruit de nombreux vignerons."
    },
    {
      id: "sandwich", theme: "À table !", niveau: "facile",
      titre: "Un aristocrate anglais mange de la viande entre deux tranches de pain pour ne pas quitter sa partie de cartes",
      titreFacile: "Un comte anglais invente un repas pour manger sans arrêter de jouer aux cartes",
      personnage: { nom: "John Montagu", role: "Comte de Sandwich" },
      lieu: { nom: "Londres", lat: 51.507, lng: -0.128, rayonKm: 150 },
      annee: 1762, margeErreur: 5,
      image: "Sandwich",
      explication: "Selon la tradition, vers 1762, John Montagu, comte de Sandwich, demande de la viande entre deux tranches de pain pour manger sans quitter sa table de jeu. Le repas prend le nom de son titre."
    },
    {
      id: "camembert", theme: "À table !", niveau: "moyen",
      titre: "Une fermière normande aurait créé un célèbre fromage au lait cru",
      personnage: { nom: "Marie Harel", role: "Fermière normande" },
      lieu: { nom: "Camembert (Orne)", lat: 48.89, lng: 0.18, rayonKm: 100 },
      annee: 1791, margeErreur: 5,
      image: "Camembert de Normandie",
      explication: "Selon la tradition, vers 1791, Marie Harel met au point le camembert dans le village du même nom, avec les conseils d'un prêtre réfugié. Le camembert devient un symbole de la France."
    },
    {
      id: "appert", theme: "À table !", niveau: "moyen",
      titre: "Un confiseur invente la conserve pour nourrir les soldats",
      personnage: { nom: "Nicolas Appert", role: "Confiseur français" },
      lieu: { nom: "Massy (près de Paris)", lat: 48.73, lng: 2.27, rayonKm: 100 },
      annee: 1810, margeErreur: 2,
      explication: "En 1810, Nicolas Appert publie sa méthode : chauffer les aliments dans des bocaux fermés pour les conserver. Il reçoit un prix de Napoléon, qui cherchait à nourrir ses armées."
    },
    {
      id: "draisienne", theme: "Jouets et loisirs", niveau: "facile",
      titre: "Un inventeur allemand fabrique un engin à deux roues qu'on fait avancer avec les pieds",
      titreFacile: "Un inventeur fabrique l'ancêtre du vélo, sans pédales",
      personnage: { nom: "Karl Drais", role: "Inventeur allemand" },
      lieu: { nom: "Mannheim (Allemagne)", lat: 49.49, lng: 8.47, rayonKm: 150 },
      annee: 1817, margeErreur: 1,
      image: "Draisienne",
      explication: "En 1817, Karl Drais roule sur sa « machine à courir » en bois, sans pédales : la draisienne, ancêtre du vélo. Les pédales n'arriveront que vers 1860."
    },
    {
      id: "hanaya-yohei", theme: "À table !", niveau: "difficile",
      titre: "Un cuisinier popularise de petites bouchées de riz surmontées de poisson cru",
      personnage: { nom: "Hanaya Yohei", role: "Cuisinier japonais" },
      lieu: { nom: "Edo (Tokyo)", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1824, margeErreur: 5,
      image: "Sushi",
      explication: "Vers 1824, à Edo (Tokyo), Hanaya Yohei popularise les nigiri-sushis : du poisson frais posé sur du riz vinaigré, vendus dans la rue. Le sushi devient un plat mondial au XXe siècle."
    },
    {
      id: "croissant", theme: "À table !", niveau: "moyen",
      titre: "Un boulanger autrichien ouvre à Paris une boulangerie qui fait découvrir le croissant",
      personnage: { nom: "August Zang", role: "Boulanger autrichien" },
      lieu: { nom: "Paris", lat: 48.87, lng: 2.35, rayonKm: 100 },
      annee: 1838, margeErreur: 2,
      image: "Croissant (viennoiserie)",
      explication: "Vers 1838, August Zang ouvre la « Boulangerie viennoise » à Paris et fait découvrir le kipferl autrichien. Les boulangers français le transforment en croissant au beurre feuilleté."
    },
    {
      id: "levi-strauss", theme: "Objets du quotidien", niveau: "facile",
      titre: "Un marchand et un tailleur inventent un pantalon de travail renforcé par des rivets",
      titreFacile: "Un marchand invente le jean, un pantalon solide pour les travailleurs",
      personnage: { nom: "Levi Strauss", role: "Marchand de tissus" },
      lieu: { nom: "San Francisco", lat: 37.78, lng: -122.41, rayonKm: 300 },
      annee: 1873, margeErreur: 1,
      explication: "En 1873, Levi Strauss et le tailleur Jacob Davis font breveter un pantalon en toile renforcé de rivets de cuivre, pour les chercheurs d'or : c'est la naissance du jean."
    },
    {
      id: "daniel-peter", theme: "À table !", niveau: "moyen",
      titre: "Un chocolatier suisse invente le chocolat au lait",
      personnage: { nom: "Daniel Peter", role: "Chocolatier suisse" },
      lieu: { nom: "Vevey (Suisse)", lat: 46.46, lng: 6.84, rayonKm: 150 },
      annee: 1875, margeErreur: 2,
      image: "Chocolat au lait",
      explication: "En 1875, à Vevey, Daniel Peter réussit à mélanger chocolat et lait concentré, mis au point par son voisin Henri Nestlé. Le chocolat au lait conquiert le monde."
    },
    {
      id: "heinz", theme: "À table !", niveau: "moyen",
      titre: "Un entrepreneur commercialise une sauce tomate en bouteille devenue célèbre",
      personnage: { nom: "Henry John Heinz", role: "Entrepreneur américain" },
      lieu: { nom: "Pittsburgh (Pennsylvanie)", lat: 40.44, lng: -80.0, rayonKm: 300 },
      annee: 1876, margeErreur: 1,
      image: "Ketchup",
      explication: "En 1876, Henry John Heinz commence à vendre son ketchup à Pittsburgh. Sa bouteille en verre, qui montre la qualité du produit, devient un symbole."
    },
    {
      id: "coca-cola", theme: "Boissons", niveau: "facile",
      titre: "Un pharmacien invente une boisson qui deviendra la plus vendue au monde",
      titreFacile: "Un pharmacien invente une boisson gazeuse devenue célèbre dans le monde entier",
      personnage: { nom: "John Pemberton", role: "Pharmacien américain" },
      lieu: { nom: "Atlanta (Géorgie)", lat: 33.75, lng: -84.39, rayonKm: 300 },
      annee: 1886, margeErreur: 0,
      explication: "En 1886, à Atlanta, le pharmacien John Pemberton invente le Coca-Cola, vendu d'abord comme un remède. Elle devient la boisson la plus connue du monde."
    },
    {
      id: "cochrane", theme: "Objets du quotidien", niveau: "moyen",
      titre: "Une femme invente le lave-vaisselle pour ne plus casser sa porcelaine",
      personnage: { nom: "Josephine Cochrane", role: "Inventrice américaine" },
      lieu: { nom: "Shelbyville (Illinois)", lat: 39.41, lng: -88.79, rayonKm: 300 },
      annee: 1886, margeErreur: 1,
      explication: "En 1886, Josephine Cochrane fait breveter le premier lave-vaisselle efficace, parce que ses domestiques abîmaient sa porcelaine. Ses machines équipent d'abord les hôtels."
    },
    {
      id: "pizza-margherita", theme: "À table !", niveau: "facile",
      titre: "Un pizzaiolo crée une pizza aux couleurs du drapeau italien pour une reine",
      titreFacile: "Un pizzaiolo invente une pizza tomate-mozzarella-basilic pour une reine",
      personnage: { nom: "Raffaele Esposito", role: "Pizzaiolo" },
      lieu: { nom: "Naples (Italie)", lat: 40.85, lng: 14.27, rayonKm: 200 },
      annee: 1889, margeErreur: 1,
      image: "Pizza Margherita",
      explication: "Selon la tradition, en 1889, Raffaele Esposito prépare à Naples une pizza tomate, mozzarella et basilic, aux couleurs de l'Italie, pour la reine Marguerite. On l'appelle la « margherita »."
    },
    {
      id: "kellogg", theme: "À table !", niveau: "moyen",
      titre: "Un médecin invente par accident des pétales de maïs grillés pour le petit-déjeuner",
      personnage: { nom: "John Harvey Kellogg", role: "Médecin américain" },
      lieu: { nom: "Battle Creek (Michigan)", lat: 42.32, lng: -85.18, rayonKm: 300 },
      annee: 1894, margeErreur: 3,
      image: "Corn-flakes",
      explication: "Vers 1894, John Harvey Kellogg et son frère laissent reposer trop longtemps une pâte de céréales : en la passant au rouleau, ils obtiennent des flocons. Les corn-flakes sont nés."
    },
    {
      id: "crepe-suzette", theme: "À table !", niveau: "difficile",
      titre: "Une crêpe flambée à l'orange aurait été servie par erreur à un futur roi",
      personnage: { nom: "Henri Charpentier", role: "Jeune serveur et cuisinier" },
      lieu: { nom: "Monte-Carlo (Monaco)", lat: 43.74, lng: 7.42, rayonKm: 150 },
      annee: 1895, margeErreur: 2,
      image: "Crêpe Suzette",
      explication: "Selon Henri Charpentier, en 1895, à Monte-Carlo, une sauce à l'orange prend feu par accident pendant qu'il sert le prince de Galles : la crêpe Suzette serait née ainsi."
    },
    {
      id: "bezzera", theme: "Boissons", niveau: "difficile",
      titre: "Un ingénieur invente une machine qui fait un café très fort en quelques secondes",
      personnage: { nom: "Luigi Bezzera", role: "Ingénieur italien" },
      lieu: { nom: "Milan", lat: 45.46, lng: 9.19, rayonKm: 200 },
      annee: 1901, margeErreur: 1,
      image: "Expresso",
      explication: "En 1901, à Milan, Luigi Bezzera fait breveter une machine qui pousse de l'eau chaude sous pression à travers le café moulu : c'est l'ancêtre de la machine à expresso."
    },
    {
      id: "sachet-the", theme: "Boissons", niveau: "moyen",
      titre: "Un marchand envoie du thé dans de petits sachets en soie… que ses clients plongent dans l'eau",
      personnage: { nom: "Thomas Sullivan", role: "Marchand de thé américain" },
      lieu: { nom: "New York", lat: 40.71, lng: -74.0, rayonKm: 300 },
      annee: 1908, margeErreur: 2,
      image: "Sachet de thé",
      explication: "Vers 1908, le marchand new-yorkais Thomas Sullivan envoie des échantillons de thé dans de petits sachets de soie. Ses clients les plongent directement dans l'eau : le sachet de thé est né."
    },
    {
      id: "melitta", theme: "Boissons", niveau: "facile",
      titre: "Une mère de famille invente le filtre à café en papier",
      titreFacile: "Une maman invente le filtre à café en papier",
      personnage: { nom: "Melitta Bentz", role: "Inventrice allemande" },
      lieu: { nom: "Dresde (Allemagne)", lat: 51.05, lng: 13.74, rayonKm: 200 },
      annee: 1908, margeErreur: 1,
      explication: "En 1908, à Dresde, Melitta Bentz perce une boîte en laiton et utilise une feuille de papier buvard de son fils pour filtrer le café sans marc. Elle fonde une entreprise toujours célèbre."
    },
    {
      id: "biro", theme: "Objets du quotidien", niveau: "facile",
      titre: "Un journaliste hongrois invente un stylo à bille qui ne tache pas",
      titreFacile: "Un journaliste invente le stylo à bille",
      personnage: { nom: "László Bíró", role: "Journaliste et inventeur hongrois" },
      lieu: { nom: "Budapest", lat: 47.5, lng: 19.04, rayonKm: 200 },
      annee: 1938, margeErreur: 1,
      image: "Stylo à bille",
      explication: "En 1938, à Budapest, László Bíró fait breveter un stylo à bille inspiré des rotatives de journaux. Fuyant la guerre, il le perfectionne en Argentine. Le célèbre Bic arrive en 1950."
    },
    {
      id: "wakefield", theme: "À table !", niveau: "facile",
      titre: "Une cuisinière d'auberge invente les cookies aux pépites de chocolat",
      titreFacile: "Une cuisinière invente les cookies aux pépites de chocolat",
      personnage: { nom: "Ruth Wakefield", role: "Cuisinière américaine" },
      lieu: { nom: "Whitman (Massachusetts)", lat: 42.08, lng: -70.94, rayonKm: 300 },
      annee: 1938, margeErreur: 1,
      explication: "Vers 1938, Ruth Wakefield, qui tient une auberge, ajoute des morceaux de chocolat dans une pâte à biscuits : le cookie aux pépites de chocolat est né."
    },
    {
      id: "micro-ondes", theme: "Objets du quotidien", niveau: "facile",
      titre: "Une barre chocolatée fond dans la poche d'un ingénieur qui travaille sur des radars",
      titreFacile: "Une barre de chocolat fond dans la poche d'un ingénieur : il invente le four à micro-ondes",
      personnage: { nom: "Percy Spencer", role: "Ingénieur américain" },
      lieu: { nom: "Waltham (Massachusetts)", lat: 42.38, lng: -71.24, rayonKm: 300 },
      annee: 1945, margeErreur: 1,
      image: "Four à micro-ondes",
      explication: "En 1945, Percy Spencer remarque qu'une barre chocolatée a fondu dans sa poche près d'un appareil radar. Il invente le four à micro-ondes."
    },
    {
      id: "velcro", theme: "Objets du quotidien", niveau: "moyen",
      titre: "Un ingénieur invente une fermeture « auto-agrippante » en observant des fleurs accrochées au poil de son chien",
      personnage: { nom: "George de Mestral", role: "Ingénieur suisse" },
      lieu: { nom: "Canton de Vaud (Suisse)", lat: 46.38, lng: 6.24, rayonKm: 150 },
      annee: 1955, margeErreur: 2,
      explication: "De retour de promenade, George de Mestral observe au microscope les petits crochets des fleurs de bardane accrochées à son chien. Il fait breveter le Velcro en 1955."
    },
    {
      id: "ando", theme: "À table !", niveau: "facile",
      titre: "Un inventeur crée des nouilles instantanées prêtes en trois minutes",
      titreFacile: "Un inventeur japonais crée les nouilles instantanées",
      personnage: { nom: "Momofuku Ando", role: "Inventeur japonais" },
      lieu: { nom: "Ikeda (près d'Osaka)", lat: 34.82, lng: 135.43, rayonKm: 300 },
      annee: 1958, margeErreur: 0,
      image: "Nouilles instantanées",
      explication: "En 1958, après des mois d'essais dans un abri de son jardin, Momofuku Ando commercialise les premières nouilles instantanées. Il invente ensuite les nouilles en pot (1971)."
    },
    {
      id: "lego", theme: "Jouets et loisirs", niveau: "facile",
      titre: "Une brique en plastique à emboîter devient l'un des jouets les plus célèbres au monde",
      titreFacile: "Une petite brique en plastique à emboîter devient un jouet célèbre",
      personnage: { nom: "Godtfred Kirk Christiansen", role: "Fabricant de jouets danois" },
      lieu: { nom: "Billund (Danemark)", lat: 55.73, lng: 9.12, rayonKm: 200 },
      annee: 1958, margeErreur: 0,
      explication: "En 1958, à Billund, la famille Kirk Christiansen fait breveter la brique Lego avec ses tubes à l'intérieur, qui la rendent solide. « Lego » vient du danois « leg godt », « joue bien »."
    },
    {
      id: "barbie", theme: "Jouets et loisirs", niveau: "facile",
      titre: "Une femme d'affaires crée une poupée mannequin devenue la plus vendue au monde",
      titreFacile: "Une femme crée une poupée devenue la plus vendue au monde",
      personnage: { nom: "Ruth Handler", role: "Cofondatrice de l'entreprise Mattel" },
      lieu: { nom: "New York (salon du jouet)", lat: 40.75, lng: -73.99, rayonKm: 300 },
      annee: 1959, margeErreur: 0,
      explication: "Le 9 mars 1959, Ruth Handler présente Barbie au salon du jouet de New York. Elle l'a nommée d'après sa fille, Barbara."
    },
    {
      id: "nutella", theme: "À table !", niveau: "facile",
      titre: "Une pâte à tartiner aux noisettes et au cacao est lancée en Italie",
      titreFacile: "Une pâte à tartiner au chocolat et aux noisettes est inventée",
      personnage: { nom: "Michele Ferrero", role: "Confiseur italien" },
      lieu: { nom: "Alba (Piémont, Italie)", lat: 44.7, lng: 8.03, rayonKm: 200 },
      annee: 1964, margeErreur: 1,
      image: "Nutella",
      explication: "En 1964, à Alba, Michele Ferrero lance le Nutella, héritier d'une pâte inventée par son père pendant la guerre, quand le cacao manquait et qu'on le complétait avec des noisettes."
    },
    {
      id: "post-it", theme: "Objets du quotidien", niveau: "difficile",
      titre: "Une colle ratée devient de petits papiers jaunes repositionnables",
      personnage: { nom: "Art Fry", role: "Ingénieur chimiste américain" },
      lieu: { nom: "Saint Paul (Minnesota)", lat: 44.95, lng: -93.09, rayonKm: 300 },
      annee: 1980, margeErreur: 1,
      explication: "La colle « ratée » de Spencer Silver ne collait pas assez. Art Fry l'utilise pour faire des marque-pages qui ne tombent pas de son livre de chants : les Post-it sont commercialisés en 1980."
    },
    {
      id: "esquimau", theme: "À table !", niveau: "facile",
      titre: "Un garçon de 11 ans oublie dehors, par une nuit froide, un verre de soda avec un bâtonnet dedans",
      personnage: { nom: "Frank Epperson", role: "Inventeur du bâtonnet glacé" },
      lieu: { nom: "San Francisco", lat: 37.775, lng: -122.419, rayonKm: 300 },
      annee: 1905, margeErreur: 2,
      explication: "En 1905, Frank Epperson, 11 ans, retrouve au matin son soda gelé autour du bâtonnet : la glace à l'eau sur bâton est née. Il ne la commercialise qu'en 1923, sous le nom de « Popsicle »."
    },
    {
      id: "michelin", theme: "À table !", niveau: "moyen",
      titre: "Deux frères fabricants de pneus offrent un petit guide rouge pour donner envie de voyager en voiture",
      personnage: { nom: "André Michelin", role: "Industriel français" },
      lieu: { nom: "Clermont-Ferrand", lat: 45.777, lng: 3.087, rayonKm: 200 },
      annee: 1900, margeErreur: 0,
      explication: "En 1900, André et Édouard Michelin publient un guide gratuit avec les garages, les hôtels et les restaurants. Ses fameuses « étoiles » récompensent les meilleurs restaurants depuis 1926."
    },
    {
      id: "tatin", theme: "À table !", niveau: "moyen",
      titre: "Deux sœurs aubergistes servent une tarte aux pommes caramélisées cuite à l'envers",
      personnage: { nom: "Stéphanie Tatin", role: "Aubergiste en Sologne" },
      lieu: { nom: "Lamotte-Beuvron (Sologne)", lat: 47.6, lng: 2.03, rayonKm: 200 },
      annee: 1890, margeErreur: 10,
      explication: "À la fin du XIXe siècle, les sœurs Tatin tiennent un hôtel à Lamotte-Beuvron. Selon la légende, Stéphanie aurait oublié de mettre la pâte au fond du moule : on la pose sur les pommes, puis on retourne la tarte."
    },
    {
      id: "tupperware", theme: "Objets du quotidien", niveau: "moyen",
      titre: "Un inventeur crée des boîtes en plastique au couvercle hermétique, vendues lors de réunions entre voisines",
      personnage: { nom: "Earl Tupper", role: "Inventeur américain" },
      lieu: { nom: "Massachusetts", lat: 42.26, lng: -71.8, rayonKm: 300 },
      annee: 1946, margeErreur: 1,
      explication: "En 1946, Earl Tupper lance ses boîtes en plastique qui ferment comme un pot de peinture. Brownie Wise invente ensuite les « réunions Tupperware » à domicile, qui en feront un succès mondial."
    },
    {
      id: "kebab-berlin", theme: "À table !", niveau: "moyen",
      titre: "Un immigré turc a l'idée de servir de la viande grillée à la broche dans un pain, pour les passants pressés",
      personnage: { nom: "Kadir Nurman", role: "Restaurateur turc installé en Allemagne" },
      lieu: { nom: "Berlin", lat: 52.52, lng: 13.405, rayonKm: 300 },
      annee: 1972, margeErreur: 2,
      explication: "On attribue souvent à Kadir Nurman l'idée, vers 1972 à Berlin, de servir le döner kebab en sandwich. Aujourd'hui, c'est l'un des plats de rue les plus vendus en Europe."
    }
  ]
};

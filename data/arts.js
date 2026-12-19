// Thème « Arts ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_ARTS = {
  id: "arts",
  titre: "Arts",
  description: "Peintres et sculpteurs, de Lascaux au street art.",
  icone: "🎨",
  evenements: [
    {
      id: "monet-nympheas", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un peintre crée un jardin d'eau pour peindre des nymphéas",
      titreFacile: "Un peintre crée un jardin plein de nénuphars pour les peindre",
      personnage: { nom: "Claude Monet", role: "Peintre impressionniste" },
      lieu: { nom: "Giverny (Normandie)", lat: 49.075, lng: 1.533, rayonKm: 100 },
      annee: 1893, margeErreur: 3,
      image: "Les Nymphéas",
      explication: "Installé à Giverny en 1883, Claude Monet crée en 1893 un jardin d'eau avec un pont japonais. Il y peint pendant 30 ans sa célèbre série des « Nymphéas »."
    },
    {
      id: "van-gogh", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un peintre peint des bouquets de tournesols dans le sud de la France",
      titreFacile: "Un peintre peint de grands bouquets de tournesols",
      personnage: { nom: "Vincent van Gogh", role: "Peintre néerlandais" },
      lieu: { nom: "Arles", lat: 43.677, lng: 4.63, rayonKm: 150 },
      annee: 1888, margeErreur: 1,
      image: "Les Tournesols",
      explication: "En 1888 à Arles, Vincent van Gogh peint ses célèbres « Tournesols » pour décorer la chambre de son ami Gauguin. Ces tableaux sont parmi les plus connus au monde."
    },
    {
      id: "lascaux", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Des adolescents découvrent une grotte ornée de peintures préhistoriques",
      titreFacile: "Des ados découvrent une grotte pleine de peintures d'animaux préhistoriques",
      personnage: { nom: "Marcel Ravidat", role: "Apprenti de 18 ans" },
      lieu: { nom: "Lascaux (Montignac, Dordogne)", lat: 45.054, lng: 1.169, rayonKm: 150 },
      annee: 1940, margeErreur: 0,
      image: "Grotte de Lascaux",
      imageNom: "Peintures de la grotte de Lascaux",
      explication: "Le 12 septembre 1940, Marcel Ravidat et trois camarades découvrent la grotte de Lascaux et ses peintures d'animaux, réalisées il y a environ 20 000 ans."
    },
    {
      id: "botticelli", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Une déesse sort de la mer debout sur un coquillage",
      personnage: { nom: "Sandro Botticelli", role: "Peintre florentin" },
      lieu: { nom: "Florence", lat: 43.77, lng: 11.25, rayonKm: 200 },
      annee: 1485, margeErreur: 5,
      image: "La Naissance de Vénus (Botticelli)",
      explication: "Vers 1485, à Florence, Botticelli peint « La Naissance de Vénus », chef-d'œuvre de la Renaissance qui s'inspire des mythes de l'Antiquité."
    },
    {
      id: "joconde", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un génie de la Renaissance commence le portrait d'une femme au sourire mystérieux",
      titreFacile: "Un peintre commence le tableau le plus célèbre du monde",
      personnage: { nom: "Léonard de Vinci", role: "Peintre, ingénieur et savant" },
      lieu: { nom: "Florence", lat: 43.77, lng: 11.25, rayonKm: 200 },
      annee: 1503, margeErreur: 3,
      image: "La Joconde",
      explication: "Léonard de Vinci commence la Joconde vers 1503 à Florence. Il l'emporte en France, où il finit sa vie invité par François Ier. Elle est aujourd'hui au Louvre."
    },
    {
      id: "sixtine", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un artiste peint le plafond d'une chapelle du Vatican",
      titreFacile: "Un artiste peint un immense plafond, perché sur un échafaudage",
      personnage: { nom: "Michel-Ange", role: "Sculpteur et peintre de la Renaissance" },
      lieu: { nom: "Chapelle Sixtine (Vatican)", lat: 41.903, lng: 12.454, rayonKm: 200 },
      annee: 1512, margeErreur: 4,
      image: "Plafond de la chapelle Sixtine",
      imageNom: "Plafond de la chapelle Sixtine",
      explication: "De 1508 à 1512, Michel-Ange peint le plafond de la chapelle Sixtine, au Vatican, dont la célèbre « Création d'Adam »."
    },
    {
      id: "rembrandt", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Un grand tableau sombre montre une compagnie de gardes en marche",
      personnage: { nom: "Rembrandt", role: "Peintre néerlandais" },
      lieu: { nom: "Amsterdam", lat: 52.37, lng: 4.9, rayonKm: 150 },
      annee: 1642, margeErreur: 1,
      image: "La Ronde de nuit",
      explication: "En 1642, Rembrandt achève « La Ronde de nuit », immense portrait de groupe de la garde d'Amsterdam, célèbre pour ses jeux d'ombre et de lumière."
    },
    {
      id: "vermeer", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Une jeune fille au turban bleu porte une perle à l'oreille",
      personnage: { nom: "Johannes Vermeer", role: "Peintre néerlandais" },
      lieu: { nom: "Delft (Pays-Bas)", lat: 52.01, lng: 4.36, rayonKm: 100 },
      annee: 1665, margeErreur: 5,
      image: "La Jeune Fille à la perle",
      explication: "Vers 1665, à Delft, Vermeer peint « La Jeune Fille à la perle ». On ne sait pas qui était le modèle, ce qui ajoute au mystère du tableau."
    },
    {
      id: "hokusai", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Une immense vague menace des barques devant le mont Fuji",
      personnage: { nom: "Hokusai", role: "Artiste japonais" },
      lieu: { nom: "Edo (Tokyo)", lat: 35.68, lng: 139.69, rayonKm: 400 },
      annee: 1831, margeErreur: 3,
      image: "La Grande Vague de Kanagawa",
      explication: "Vers 1831, à Edo (Tokyo), Hokusai publie « La Grande Vague de Kanagawa ». Cette estampe a beaucoup inspiré les peintres européens, comme Monet ou Van Gogh."
    },
    {
      id: "rodin", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un sculpteur imagine un homme assis, perdu dans ses pensées",
      personnage: { nom: "Auguste Rodin", role: "Sculpteur français" },
      lieu: { nom: "Paris", lat: 48.855, lng: 2.316, rayonKm: 100 },
      annee: 1880, margeErreur: 3,
      image: "Le Penseur",
      explication: "Vers 1880, Auguste Rodin crée « Le Penseur » pour sa « Porte de l'Enfer ». Agrandie ensuite, la statue devient l'une des sculptures les plus célèbres au monde."
    },
    {
      id: "picasso", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un peintre dénonce le bombardement d'une ville espagnole dans une immense toile",
      personnage: { nom: "Pablo Picasso", role: "Peintre espagnol" },
      lieu: { nom: "Paris (atelier des Grands-Augustins)", lat: 48.854, lng: 2.341, rayonKm: 100 },
      annee: 1937, margeErreur: 0,
      image: "Guernica (Picasso)",
      explication: "En 1937, dans son atelier parisien, Picasso peint « Guernica » après le bombardement de cette ville basque par l'aviation nazie, alliée de Franco. Le tableau dénonce les horreurs de la guerre."
    },
    {
      id: "frida-kahlo", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Une peintre mexicaine se représente deux fois, se tenant la main",
      titreFacile: "Une peintre mexicaine aux grands sourcils se peint elle-même en double",
      personnage: { nom: "Frida Kahlo", role: "Peintre mexicaine" },
      lieu: { nom: "Mexico (Coyoacán)", lat: 19.355, lng: -99.163, rayonKm: 400 },
      annee: 1939, margeErreur: 1,
      explication: "En 1939, Frida Kahlo peint « Les Deux Frida ». Souvent clouée au lit après un grave accident, elle a peint de nombreux autoportraits colorés, inspirés de la culture mexicaine."
    },
    {
      id: "le-cri", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un personnage hurle, les mains sur le visage, sous un ciel rouge sang",
      titreFacile: "Un personnage crie, les mains sur le visage, sous un ciel rouge",
      personnage: { nom: "Edvard Munch", role: "Peintre norvégien" },
      lieu: { nom: "Oslo (Norvège)", lat: 59.91, lng: 10.75, rayonKm: 200 },
      annee: 1893, margeErreur: 1,
      image: "Le Cri",
      explication: "En 1893, Edvard Munch peint « Le Cri », inspiré d'une promenade à Oslo au coucher du soleil. C'est devenu le symbole de l'angoisse."
    },
    {
      id: "gauguin", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un peintre quitte l'Europe pour peindre les habitants d'une île du Pacifique",
      personnage: { nom: "Paul Gauguin", role: "Peintre français" },
      lieu: { nom: "Tahiti (Polynésie)", lat: -17.65, lng: -149.43, rayonKm: 400 },
      annee: 1891, margeErreur: 1,
      image: "Femmes de Tahiti",
      regions: ["oceanie", "europe"],
      explication: "En 1891, Paul Gauguin s'installe à Tahiti, où il peint des scènes aux couleurs vives. Il idéalise une Polynésie « sauvage », déjà profondément transformée par la colonisation."
    },
    {
      id: "namatjira", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Un peintre aborigène expose des aquarelles des paysages du désert australien",
      personnage: { nom: "Albert Namatjira", role: "Peintre aborigène arrernte" },
      lieu: { nom: "Hermannsburg (Australie centrale)", lat: -23.94, lng: 132.78, rayonKm: 500 },
      annee: 1938, margeErreur: 1,
      explication: "En 1938, Albert Namatjira expose ses aquarelles à Melbourne : un grand succès. Premier artiste aborigène célèbre, il n'obtient la citoyenneté australienne qu'en 1957."
    },
    {
      id: "gentileschi", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Une peintre de la période baroque représente une héroïne biblique pleine de force",
      personnage: { nom: "Artemisia Gentileschi", role: "Peintre italienne" },
      lieu: { nom: "Florence", lat: 43.77, lng: 11.25, rayonKm: 200 },
      annee: 1620, margeErreur: 3,
      explication: "Vers 1620, Artemisia Gentileschi peint « Judith décapitant Holopherne ». Première femme admise à l'Académie de dessin de Florence, elle est l'une des grandes peintres du baroque."
    },
    {
      id: "camille-claudel", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Une sculptrice crée un couple de danseurs emportés par la musique",
      personnage: { nom: "Camille Claudel", role: "Sculptrice française" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1893, margeErreur: 2,
      explication: "Vers 1893, Camille Claudel sculpte « La Valse ». Élève puis compagne de Rodin, elle a longtemps été oubliée ; un musée lui est consacré depuis 2017."
    },
    {
      id: "venus-milo", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un paysan grec découvre dans son champ une statue de déesse sans bras",
      titreFacile: "Un paysan trouve dans son champ une statue de déesse à qui il manque les bras",
      personnage: { nom: "Yorgos Kentrotas", role: "Paysan de l'île de Milo" },
      lieu: { nom: "Milo (Grèce)", lat: 36.7, lng: 24.42, rayonKm: 200 },
      annee: 1820, margeErreur: 0,
      image: "Vénus de Milo",
      imageNom: "La Vénus de Milo",
      explication: "En 1820, Yorgos Kentrotas découvre la statue d'Aphrodite dans son champ de l'île de Milo. Achetée par la France, la « Vénus de Milo » est exposée au Louvre."
    },
    {
      id: "klimt", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un peintre viennois représente un couple enlacé sur un fond doré",
      titreFacile: "Un peintre représente deux amoureux enlacés dans un tableau tout doré",
      personnage: { nom: "Gustav Klimt", role: "Peintre autrichien" },
      lieu: { nom: "Vienne (Autriche)", lat: 48.21, lng: 16.37, rayonKm: 200 },
      annee: 1908, margeErreur: 1,
      image: "Le Baiser (Klimt)",
      imageNom: "Le Baiser",
      explication: "En 1908, Gustav Klimt achève « Le Baiser », couvert de feuilles d'or. C'est le tableau le plus célèbre de Vienne."
    },
    {
      id: "magritte", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un peintre écrit « Ceci n'est pas une pipe » sous le dessin d'une pipe",
      personnage: { nom: "René Magritte", role: "Peintre surréaliste belge" },
      lieu: { nom: "Bruxelles", lat: 50.85, lng: 4.35, rayonKm: 150 },
      annee: 1929, margeErreur: 1,
      explication: "En 1929, René Magritte peint « La Trahison des images » : une pipe, avec la phrase « Ceci n'est pas une pipe ». Car ce n'est qu'une image de pipe !"
    },
    {
      id: "warhol", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un artiste peint 32 boîtes de soupe identiques : c'est le « pop art »",
      personnage: { nom: "Andy Warhol", role: "Artiste américain" },
      lieu: { nom: "New York", lat: 40.71, lng: -74.0, rayonKm: 300 },
      annee: 1962, margeErreur: 0,
      explication: "En 1962, Andy Warhol expose 32 tableaux de boîtes de soupe Campbell's. Le pop art fait entrer les objets de consommation dans l'art."
    },
    {
      id: "kusama", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Une artiste japonaise crée une salle couverte de miroirs et de points lumineux",
      personnage: { nom: "Yayoi Kusama", role: "Artiste japonaise" },
      lieu: { nom: "New York", lat: 40.71, lng: -74.0, rayonKm: 300 },
      annee: 1965, margeErreur: 1,
      regions: ["asie", "amerique-nord"],
      explication: "En 1965, à New York, Yayoi Kusama crée sa première « Infinity Mirror Room », une pièce de miroirs qui donne l'impression d'un espace infini. Ses pois sont devenus sa signature."
    },
    {
      id: "ai-weiwei", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Un artiste chinois recouvre le sol d'un musée de millions de graines de tournesol en porcelaine",
      personnage: { nom: "Ai Weiwei", role: "Artiste chinois" },
      lieu: { nom: "Londres (Tate Modern)", lat: 51.508, lng: -0.099, rayonKm: 200 },
      annee: 2010, margeErreur: 0,
      regions: ["asie", "europe"],
      explication: "En 2010, Ai Weiwei installe à la Tate Modern 100 millions de graines de tournesol en porcelaine, peintes une à une par des artisans chinois. L'artiste est aussi un opposant au régime chinois."
    },
    {
      id: "banksy", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un tableau se détruit tout seul juste après avoir été vendu aux enchères",
      titreFacile: "Un tableau se découpe tout seul juste après avoir été vendu",
      personnage: { nom: "Banksy", role: "Artiste de rue britannique anonyme" },
      lieu: { nom: "Londres (salle des ventes Sotheby's)", lat: 51.513, lng: -0.146, rayonKm: 200 },
      annee: 2018, margeErreur: 0,
      explication: "En octobre 2018, juste après la vente de « La Petite Fille au ballon » pour plus d'un million de livres, une broyeuse cachée dans le cadre découpe en partie le tableau. Banksy, artiste de rue, n'a jamais révélé son visage."
    },
    {
      id: "david-michel-ange", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Un sculpteur taille dans un seul bloc de marbre un géant de plus de cinq mètres",
      personnage: { nom: "Michel-Ange", role: "Sculpteur et peintre de la Renaissance" },
      lieu: { nom: "Florence", lat: 43.7768, lng: 11.2589, rayonKm: 200 },
      annee: 1504, margeErreur: 1,
      image: "David (Michel-Ange)", imageNom: "Le David",
      explication: "En 1504, Michel-Ange, 29 ans, achève son « David » à Florence : 5,17 mètres de marbre taillés dans un bloc que d'autres sculpteurs avaient abandonné. Il devient le symbole de la ville."
    },
    {
      id: "petite-sirene", theme: "Peinture et sculpture", niveau: "facile",
      titre: "Une statue de bronze d'un personnage de conte est installée sur un rocher, au bord de la mer",
      personnage: { nom: "Edvard Eriksen", role: "Sculpteur danois" },
      lieu: { nom: "Copenhague", lat: 55.6929, lng: 12.5993, rayonKm: 200 },
      annee: 1913, margeErreur: 1,
      image: "La Petite Sirène (Copenhague)", imageNom: "La Petite Sirène de Copenhague",
      explication: "En 1913, la statue de la Petite Sirène, inspirée du conte d'Andersen, est installée dans le port de Copenhague. Elle ne mesure que 1,25 mètre, mais c'est l'une des statues les plus photographiées au monde."
    },
    {
      id: "liberte-delacroix", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Une femme brandit un drapeau tricolore au milieu des barricades, dans un tableau célèbre",
      personnage: { nom: "Eugène Delacroix", role: "Peintre romantique français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 150 },
      annee: 1830, margeErreur: 1,
      image: "La Liberté guidant le peuple", imageNom: "La Liberté guidant le peuple",
      explication: "En 1830, Delacroix peint « La Liberté guidant le peuple » en souvenir des « Trois Glorieuses », trois jours de révolution à Paris. La femme au drapeau inspirera plus tard Marianne."
    },
    {
      id: "seurat", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un peintre compose une scène de promenade au bord de l'eau avec des milliers de petits points de couleur",
      personnage: { nom: "Georges Seurat", role: "Peintre français, inventeur du pointillisme" },
      lieu: { nom: "Paris (île de la Grande Jatte)", lat: 48.892, lng: 2.268, rayonKm: 150 },
      annee: 1886, margeErreur: 2,
      image: "Un dimanche après-midi à l'Île de la Grande Jatte", imageNom: "Un dimanche après-midi à l'île de la Grande Jatte",
      explication: "Seurat travaille deux ans sur ce grand tableau, exposé en 1886. Vu de près, ce ne sont que des points ; vu de loin, l'œil mélange les couleurs : c'est le pointillisme."
    },
    {
      id: "christo-pont-neuf", theme: "Peinture et sculpture", niveau: "moyen",
      titre: "Un couple d'artistes emballe le plus vieux pont d'une capitale dans une toile couleur sable",
      personnage: { nom: "Christo", role: "Artiste, auteur d'empaquetages géants avec Jeanne-Claude" },
      lieu: { nom: "Paris (Pont-Neuf)", lat: 48.857, lng: 2.341, rayonKm: 150 },
      annee: 1985, margeErreur: 0,
      explication: "En septembre 1985, Christo et Jeanne-Claude emballent le Pont-Neuf de Paris dans 40 000 m² de toile. L'œuvre ne dure que 14 jours, mais trois millions de personnes viennent la voir."
    },
    {
      id: "menines", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Un peintre de la cour se représente lui-même en train de peindre, entouré de la petite infante et de ses demoiselles",
      personnage: { nom: "Diego Vélasquez", role: "Peintre de la cour d'Espagne" },
      lieu: { nom: "Madrid", lat: 40.418, lng: -3.712, rayonKm: 200 },
      annee: 1656, margeErreur: 1,
      image: "Les Ménines", imageNom: "Les Ménines",
      explication: "En 1656, à Madrid, Vélasquez peint « Les Ménines » : l'infante Marguerite, ses dames d'honneur, et le peintre lui-même devant sa toile. Le roi et la reine n'apparaissent que dans un miroir."
    },
    {
      id: "tarsila", theme: "Peinture et sculpture", niveau: "difficile",
      titre: "Une peintre offre à son mari un tableau d'un personnage aux pieds immenses, à côté d'un cactus",
      personnage: { nom: "Tarsila do Amaral", role: "Peintre brésilienne moderniste" },
      lieu: { nom: "São Paulo", lat: -23.55, lng: -46.63, rayonKm: 300 },
      annee: 1928, margeErreur: 1,
      explication: "En 1928, Tarsila do Amaral peint « Abaporu » (« l'homme qui mange » en langue tupi). Le tableau lance le mouvement « anthropophage » : l'art brésilien « dévore » l'art européen pour créer le sien."
    }
  ]
};

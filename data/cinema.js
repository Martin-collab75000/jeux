// Thème « Cinéma ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_CINEMA = {
  id: "cinema",
  titre: "Cinéma",
  description: "Films, réalisateurs et dessins animés du monde entier.",
  icone: "🎬",
  evenements: [
    {
      id: "chaplin", theme: "Cinéma", niveau: "facile",
      titre: "Un vagabond à chapeau melon se bat contre les machines d'une usine",
      titreFacile: "Un acteur à petite moustache et chapeau melon tourne un film très drôle sur les usines",
      personnage: { nom: "Charlie Chaplin", role: "Acteur et réalisateur" },
      lieu: { nom: "Hollywood", lat: 34.09, lng: -118.33, rayonKm: 300 },
      annee: 1936, margeErreur: 1,
      explication: "En 1936, Charlie Chaplin sort « Les Temps modernes », où son personnage de Charlot se bat contre le travail à la chaîne. Un des films les plus célèbres du cinéma."
    },
    {
      id: "miyazaki", theme: "Animation et jeux vidéo", niveau: "moyen",
      titre: "Un réalisateur japonais crée l'histoire d'une fillette perdue dans un monde d'esprits",
      personnage: { nom: "Hayao Miyazaki", role: "Réalisateur de films d'animation" },
      lieu: { nom: "Tokyo (studio Ghibli)", lat: 35.7, lng: 139.5, rayonKm: 400 },
      annee: 2001, margeErreur: 2,
      explication: "En 2001, Hayao Miyazaki sort « Le Voyage de Chihiro ». Le film du studio Ghibli remporte l'Ours d'or à Berlin puis l'Oscar du meilleur film d'animation."
    },
    {
      id: "disney", theme: "Animation et jeux vidéo", niveau: "facile",
      titre: "Le premier long métrage de dessin animé en couleur",
      titreFacile: "Le premier grand dessin animé au cinéma : une princesse et sept nains",
      personnage: { nom: "Walt Disney", role: "Producteur de dessins animés" },
      lieu: { nom: "Los Angeles (studio Disney)", lat: 34.1, lng: -118.27, rayonKm: 300 },
      annee: 1937, margeErreur: 1,
      explication: "En 1937, Walt Disney sort « Blanche-Neige et les Sept Nains », premier long métrage de dessin animé en couleur. Tout le monde pensait que ce serait un échec : c'est un triomphe."
    },
    {
      id: "melies", theme: "Cinéma", niveau: "facile",
      titre: "Une fusée atterrit dans l'œil de la Lune, dans l'un des premiers films de science-fiction",
      titreFacile: "Une fusée atterrit dans l'œil de la Lune dans un des tout premiers films",
      personnage: { nom: "Georges Méliès", role: "Magicien et réalisateur" },
      lieu: { nom: "Montreuil (près de Paris)", lat: 48.86, lng: 2.44, rayonKm: 100 },
      annee: 1902, margeErreur: 1,
      image: "Le Voyage dans la Lune",
      imageNom: "Le Voyage dans la Lune",
      explication: "En 1902, Georges Méliès tourne « Le Voyage dans la Lune » dans son studio de Montreuil. Ancien magicien, il invente de nombreux trucages du cinéma."
    },
    {
      id: "kurosawa", theme: "Cinéma", niveau: "difficile",
      titre: "Un film japonais remporte le grand prix d'un festival européen et fait découvrir le cinéma asiatique",
      personnage: { nom: "Akira Kurosawa", role: "Réalisateur japonais" },
      lieu: { nom: "Venise (Mostra)", lat: 45.41, lng: 12.37, rayonKm: 200 },
      annee: 1951, margeErreur: 0,
      regions: ["asie", "europe"],
      image: "Rashōmon (film)",
      imageNom: "Rashōmon",
      explication: "En 1951, « Rashōmon » d'Akira Kurosawa gagne le Lion d'or à Venise. Le monde découvre le cinéma japonais ; Kurosawa inspirera plus tard les westerns et Star Wars."
    },
    {
      id: "sembene", theme: "Cinéma", niveau: "difficile",
      titre: "Un réalisateur sénégalais tourne l'un des premiers longs métrages d'Afrique noire",
      personnage: { nom: "Ousmane Sembène", role: "Écrivain et réalisateur sénégalais" },
      lieu: { nom: "Dakar (Sénégal)", lat: 14.69, lng: -17.44, rayonKm: 300 },
      annee: 1966, margeErreur: 1,
      explication: "En 1966, Ousmane Sembène réalise « La Noire de… », l'un des premiers longs métrages d'un cinéaste d'Afrique subsaharienne. On l'appelle le « père du cinéma africain »."
    },
    {
      id: "bruce-lee", theme: "Cinéma", niveau: "facile",
      titre: "Un champion de kung-fu devient une star mondiale du cinéma",
      titreFacile: "Un champion de kung-fu devient une star du cinéma",
      personnage: { nom: "Bruce Lee", role: "Acteur et maître d'arts martiaux" },
      lieu: { nom: "Hong Kong", lat: 22.32, lng: 114.17, rayonKm: 300 },
      annee: 1973, margeErreur: 0,
      explication: "En 1973, « Opération Dragon », tourné à Hong Kong, fait de Bruce Lee une légende mondiale des arts martiaux. Il meurt brutalement la même année, à 32 ans."
    },
    {
      id: "star-wars", theme: "Cinéma", niveau: "facile",
      titre: "Un film de guerre dans les étoiles est tourné en partie dans le désert tunisien",
      titreFacile: "Un film de chevaliers de l'espace est tourné dans le désert en Afrique",
      personnage: { nom: "George Lucas", role: "Réalisateur américain" },
      lieu: { nom: "Matmata (Tunisie)", lat: 33.54, lng: 9.97, rayonKm: 300 },
      annee: 1977, margeErreur: 0,
      image: "Matmata",
      imageNom: "Le décor de Tatooine à Matmata",
      explication: "En 1977 sort « La Guerre des étoiles » de George Lucas. La planète désertique Tatooine a été filmée dans le sud de la Tunisie, dont un hôtel troglodyte de Matmata."
    },
    {
      id: "nollywood", theme: "Cinéma", niveau: "difficile",
      titre: "Un film vendu en cassettes vidéo lance l'une des plus grandes industries du cinéma au monde",
      personnage: { nom: "Kenneth Nnebue", role: "Producteur nigérian", wiki: "Nollywood" },
      lieu: { nom: "Lagos (Nigeria)", lat: 6.52, lng: 3.38, rayonKm: 300 },
      annee: 1992, margeErreur: 1,
      explication: "En 1992, « Living in Bondage », produit par Kenneth Nnebue et vendu en cassettes, lance Nollywood. Le cinéma nigérian produit aujourd'hui plus de films par an qu'Hollywood."
    },
    {
      id: "bollywood", theme: "Cinéma", niveau: "moyen",
      titre: "Une histoire d'amour indienne reste à l'affiche d'un cinéma pendant plus de 25 ans",
      personnage: { nom: "Shah Rukh Khan", role: "Acteur indien" },
      lieu: { nom: "Bombay (Mumbai)", lat: 19.08, lng: 72.88, rayonKm: 300 },
      annee: 1995, margeErreur: 1,
      explication: "En 1995 sort « Dilwale Dulhania Le Jayenge », avec Shah Rukh Khan. Ce film de Bollywood, l'industrie du cinéma de Bombay, est resté projeté dans un cinéma de la ville pendant plus de 25 ans."
    },
    {
      id: "titanic", theme: "Cinéma", niveau: "moyen",
      titre: "Un film sur un paquebot naufragé devient le plus grand succès de son époque",
      personnage: { nom: "James Cameron", role: "Réalisateur canadien" },
      lieu: { nom: "Rosarito (Mexique), studios de tournage", lat: 32.35, lng: -117.06, rayonKm: 300 },
      annee: 1997, margeErreur: 0,
      regions: ["amerique-latine", "amerique-nord"],
      explication: "En 1997, « Titanic » de James Cameron, tourné dans un immense bassin construit au Mexique, devient le film le plus rentable de l'histoire à son époque et gagne 11 Oscars."
    },
    {
      id: "jurassic-park", theme: "Cinéma", niveau: "facile",
      titre: "Des dinosaures reviennent à la vie au cinéma, sur une île tropicale",
      titreFacile: "Des dinosaures reviennent à la vie au cinéma",
      personnage: { nom: "Steven Spielberg", role: "Réalisateur américain" },
      lieu: { nom: "Kauai (Hawaï), lieu de tournage", lat: 22.05, lng: -159.5, rayonKm: 300 },
      annee: 1993, margeErreur: 0,
      image: "Jurassic Park (film)",
      imageNom: "Jurassic Park",
      explication: "En 1993, « Jurassic Park » de Steven Spielberg montre des dinosaures créés par ordinateur, une révolution. Le film a été tourné en grande partie sur l'île hawaïenne de Kauai."
    },
    {
      id: "seigneur-anneaux", theme: "Cinéma", niveau: "facile",
      titre: "Un réalisateur filme une épopée de hobbits dans les paysages de son pays",
      titreFacile: "Un film de hobbits et de magiciens est tourné dans un pays du Pacifique",
      personnage: { nom: "Peter Jackson", role: "Réalisateur néo-zélandais" },
      lieu: { nom: "Matamata (Nouvelle-Zélande)", lat: -37.87, lng: 175.68, rayonKm: 400 },
      annee: 2001, margeErreur: 0,
      explication: "En 2001 sort « La Communauté de l'anneau » de Peter Jackson, tournée en Nouvelle-Zélande. Le village des hobbits, à Matamata, se visite toujours."
    },
    {
      id: "toy-story", theme: "Animation et jeux vidéo", niveau: "facile",
      titre: "Le premier long métrage entièrement réalisé par ordinateur",
      titreFacile: "Le premier dessin animé fait entièrement à l'ordinateur, avec des jouets qui parlent",
      personnage: { nom: "John Lasseter", role: "Réalisateur, studio Pixar" },
      lieu: { nom: "Emeryville (Californie)", lat: 37.83, lng: -122.28, rayonKm: 300 },
      annee: 1995, margeErreur: 0,
      explication: "En 1995, « Toy Story » du studio Pixar, réalisé par John Lasseter, est le premier long métrage entièrement en images de synthèse. Woody et Buzz l'Éclair deviennent des stars."
    },
    {
      id: "alice-guy", theme: "Cinéma", niveau: "moyen",
      titre: "La première femme réalisatrice tourne l'un des tout premiers films de fiction",
      personnage: { nom: "Alice Guy", role: "Réalisatrice française" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1896, margeErreur: 2,
      image: "La Fée aux choux",
      imageNom: "La Fée aux choux",
      explication: "En 1896, Alice Guy, secrétaire chez Gaumont, tourne « La Fée aux choux », l'un des premiers films racontant une histoire. Elle réalisera plus de 1 000 films."
    },
    {
      id: "bigelow", theme: "Cinéma", niveau: "difficile",
      titre: "La première femme à recevoir l'Oscar de la meilleure réalisation",
      personnage: { nom: "Kathryn Bigelow", role: "Réalisatrice américaine" },
      lieu: { nom: "Los Angeles", lat: 34.05, lng: -118.24, rayonKm: 300 },
      annee: 2010, margeErreur: 0,
      explication: "En 2010, Kathryn Bigelow devient la première femme à gagner l'Oscar de la meilleure réalisation, pour « Démineurs »."
    },
    {
      id: "gerwig", theme: "Cinéma", niveau: "facile",
      titre: "Un film sur une célèbre poupée devient le plus grand succès réalisé par une femme",
      titreFacile: "Un film sur une poupée célèbre bat des records au cinéma",
      personnage: { nom: "Greta Gerwig", role: "Réalisatrice américaine" },
      lieu: { nom: "Los Angeles", lat: 34.05, lng: -118.24, rayonKm: 300 },
      annee: 2023, margeErreur: 0,
      explication: "En 2023, « Barbie » de Greta Gerwig rapporte plus d'un milliard de dollars : c'est le plus grand succès de l'histoire pour un film réalisé par une femme seule."
    },
    {
      id: "metropolis", theme: "Cinéma", niveau: "moyen",
      titre: "Un film de science-fiction montre une ville futuriste et un robot à visage de femme",
      personnage: { nom: "Fritz Lang", role: "Réalisateur allemand" },
      lieu: { nom: "Babelsberg (près de Berlin)", lat: 52.39, lng: 13.12, rayonKm: 200 },
      annee: 1927, margeErreur: 0,
      image: "Metropolis (film, 1927)",
      imageNom: "Metropolis",
      explication: "En 1927, Fritz Lang tourne « Metropolis » dans les studios de Babelsberg : une ville du futur où les ouvriers vivent sous terre. Son robot a inspiré toute la science-fiction."
    },
    {
      id: "chanteur-jazz", theme: "Cinéma", niveau: "moyen",
      titre: "Le premier long métrage où l'on entend les acteurs parler et chanter",
      personnage: { nom: "Al Jolson", role: "Chanteur et acteur américain" },
      lieu: { nom: "New York (première du film)", lat: 40.76, lng: -73.98, rayonKm: 300 },
      annee: 1927, margeErreur: 0,
      explication: "En 1927, « Le Chanteur de jazz », avec Al Jolson, fait entendre pour la première fois des dialogues et des chansons dans un long métrage. Le cinéma muet disparaît en quelques années."
    },
    {
      id: "hattie-mcdaniel", theme: "Cinéma", niveau: "moyen",
      titre: "La première personne noire à recevoir un Oscar",
      personnage: { nom: "Hattie McDaniel", role: "Actrice américaine" },
      lieu: { nom: "Los Angeles", lat: 34.05, lng: -118.24, rayonKm: 300 },
      annee: 1940, margeErreur: 0,
      explication: "En 1940, Hattie McDaniel reçoit l'Oscar du meilleur second rôle pour « Autant en emporte le vent ». À cause de la ségrégation, elle doit s'asseoir à une table à part pendant la cérémonie."
    },
    {
      id: "amelie", theme: "Cinéma", niveau: "facile",
      titre: "Une jeune serveuse rêveuse de Montmartre devient l'héroïne d'un film culte",
      titreFacile: "Une jeune femme rêveuse de Montmartre devient l'héroïne d'un film célèbre",
      personnage: { nom: "Jean-Pierre Jeunet", role: "Réalisateur français" },
      lieu: { nom: "Paris (Montmartre)", lat: 48.886, lng: 2.343, rayonKm: 100 },
      annee: 2001, margeErreur: 0,
      explication: "En 2001, « Le Fabuleux Destin d'Amélie Poulain » de Jean-Pierre Jeunet, avec Audrey Tautou, rencontre un immense succès en France et dans le monde."
    },
    {
      id: "intouchables", theme: "Cinéma", niveau: "facile",
      titre: "Un film sur l'amitié entre un riche homme paralysé et son aide à domicile bat des records en France",
      titreFacile: "Un film sur une grande amitié fait rire toute la France",
      personnage: { nom: "Olivier Nakache", role: "Coréalisateur français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 2011, margeErreur: 0,
      explication: "En 2011, « Intouchables » d'Olivier Nakache et Éric Toledano, avec Omar Sy et François Cluzet, attire plus de 19 millions de spectateurs en France."
    },
    {
      id: "parasite", theme: "Cinéma", niveau: "moyen",
      titre: "Un film sud-coréen est le premier film non anglophone à gagner l'Oscar du meilleur film",
      personnage: { nom: "Bong Joon-ho", role: "Réalisateur sud-coréen" },
      lieu: { nom: "Séoul", lat: 37.57, lng: 126.98, rayonKm: 300 },
      annee: 2019, margeErreur: 1,
      explication: "En 2019, « Parasite » de Bong Joon-ho, tourné à Séoul, gagne la Palme d'or à Cannes, puis en 2020 l'Oscar du meilleur film, une première pour un film non anglophone."
    },
    {
      id: "roi-lion", theme: "Cinéma", niveau: "facile",
      titre: "Un lionceau doit reprendre sa place de roi de la savane dans un dessin animé culte",
      personnage: { nom: "Roger Allers", role: "Réalisateur de films d'animation" },
      lieu: { nom: "Burbank (studios Disney, Los Angeles)", lat: 34.156, lng: -118.325, rayonKm: 300 },
      annee: 1994, margeErreur: 0,
      explication: "En 1994, « Le Roi lion » de Roger Allers et Rob Minkoff, produit par Disney, devient le dessin animé le plus vu de son époque. Sa musique, « L'histoire de la vie », est signée Elton John et Hans Zimmer."
    },
    {
      id: "chtis", theme: "Cinéma", niveau: "facile",
      titre: "Un postier du Sud est muté dans le Nord : la comédie bat des records d'entrées en France",
      personnage: { nom: "Dany Boon", role: "Acteur et réalisateur français" },
      lieu: { nom: "Bergues (Nord)", lat: 50.968, lng: 2.433, rayonKm: 150 },
      annee: 2008, margeErreur: 0,
      explication: "En 2008, « Bienvenue chez les Ch'tis », tourné à Bergues, attire plus de 20 millions de spectateurs : le plus grand succès d'un film français dans les salles françaises."
    },
    {
      id: "magicien-oz", theme: "Cinéma", niveau: "moyen",
      titre: "Une petite fille du Kansas suit une route de briques jaunes, dans l'un des premiers grands films en couleur",
      personnage: { nom: "Judy Garland", role: "Actrice et chanteuse américaine" },
      lieu: { nom: "Culver City (studios MGM, Los Angeles)", lat: 34.017, lng: -118.396, rayonKm: 300 },
      annee: 1939, margeErreur: 0,
      explication: "En 1939, « Le Magicien d'Oz » émerveille le public : le film passe du noir et blanc à la couleur quand Dorothée arrive au pays d'Oz. Judy Garland, 16 ans, y chante « Over the Rainbow »."
    },
    {
      id: "cannes-1946", theme: "Cinéma", niveau: "moyen",
      titre: "Le premier grand festival de cinéma de la Côte d'Azur ouvre enfin ses portes, après la guerre",
      personnage: { nom: "Jean Zay", role: "Ministre à l'origine du festival" },
      lieu: { nom: "Cannes", lat: 43.551, lng: 7.017, rayonKm: 150 },
      annee: 1946, margeErreur: 0,
      explication: "Imaginé en 1939 par le ministre Jean Zay, le festival de Cannes est annulé par la guerre. La première édition a lieu en 1946. Il devient le festival de cinéma le plus célèbre du monde, avec sa Palme d'or."
    },
    {
      id: "vie-est-belle", theme: "Cinéma", niveau: "moyen",
      titre: "Un père fait croire à son fils que le camp où ils sont enfermés n'est qu'un grand jeu",
      personnage: { nom: "Roberto Benigni", role: "Acteur et réalisateur italien" },
      lieu: { nom: "Arezzo (Toscane)", lat: 43.463, lng: 11.88, rayonKm: 200 },
      annee: 1997, margeErreur: 0,
      explication: "En 1997, Roberto Benigni tourne « La vie est belle » dans sa Toscane natale. Ce film, à la fois drôle et bouleversant sur la Shoah, gagne trois Oscars en 1999."
    },
    {
      id: "nosferatu", theme: "Cinéma", niveau: "difficile",
      titre: "Un film muet montre un vampire au crâne chauve et aux longs doigts crochus",
      personnage: { nom: "Friedrich Wilhelm Murnau", role: "Réalisateur allemand" },
      lieu: { nom: "Berlin", lat: 52.52, lng: 13.405, rayonKm: 300 },
      annee: 1922, margeErreur: 0,
      image: "Nosferatu le vampire", imageNom: "Nosferatu le vampire",
      explication: "En 1922, « Nosferatu » de Murnau, librement inspiré de « Dracula », est présenté à Berlin. C'est un chef-d'œuvre de l'expressionnisme allemand, avec ses ombres inquiétantes."
    },
    {
      id: "satyajit-ray", theme: "Cinéma", niveau: "difficile",
      titre: "Un réalisateur raconte l'enfance d'un garçon dans un village pauvre du Bengale et révèle le cinéma indien d'auteur",
      personnage: { nom: "Satyajit Ray", role: "Réalisateur indien" },
      lieu: { nom: "Calcutta (Kolkata)", lat: 22.57, lng: 88.36, rayonKm: 400 },
      annee: 1955, margeErreur: 1,
      explication: "En 1955, « Pather Panchali » de Satyajit Ray sort à Calcutta. Récompensé à Cannes en 1956, il fait découvrir au monde un cinéma indien très différent des comédies musicales de Bombay."
    }
  ]
};

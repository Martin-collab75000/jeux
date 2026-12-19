// Thème « Jeux vidéo ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_JEUX_VIDEO = {
  id: "jeux-video",
  titre: "Jeux vidéo",
  description: "Des premiers jeux sur oscilloscope à Minecraft et Fortnite.",
  icone: "🎮",
  evenements: [
    {
      id: "pokemon", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Un créateur de jeux vidéo invente des petits monstres à attraper et à collectionner",
      titreFacile: "Un créateur japonais invente des petits monstres à collectionner dans un jeu vidéo",
      personnage: { nom: "Satoshi Tajiri", role: "Créateur de jeux vidéo", wiki: "Pokémon Rouge et Bleu" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1996, margeErreur: 0,
      image: "Pokémon Rouge et Bleu",
      imageNom: "Pokémon Rouge et Bleu",
      explication: "En 1996 sortent au Japon les premiers jeux Pokémon, imaginés par Satoshi Tajiri, qui collectionnait les insectes quand il était enfant. C'est devenu l'une des séries les plus célèbres au monde."
    },
    {
      id: "pac-man", theme: "Les pionniers", niveau: "moyen",
      titre: "Un jeu vidéo où une boule jaune mange des pastilles en fuyant des fantômes",
      personnage: { nom: "Toru Iwatani", role: "Créateur de jeux vidéo" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1980, margeErreur: 0,
      image: "Pac-Man",
      imageNom: "Pac-Man",
      explication: "En 1980, Toru Iwatani crée Pac-Man pour la société japonaise Namco. Il a eu l'idée en regardant une pizza dont il manquait une part."
    },
    {
      id: "tetris", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Un informaticien soviétique invente un jeu de blocs qui tombent",
      titreFacile: "Un informaticien invente un jeu de blocs qui tombent et qu'il faut emboîter",
      personnage: { nom: "Alexeï Pajitnov", role: "Informaticien soviétique", wiki: "Alekseï Pajitnov" },
      lieu: { nom: "Moscou", lat: 55.75, lng: 37.62, rayonKm: 250 },
      annee: 1984, margeErreur: 0,
      image: "Tetris",
      imageNom: "Tetris",
      explication: "En 1984, à Moscou, Alexeï Pajitnov crée Tetris sur un ordinateur de son institut de recherche. C'est l'un des jeux vidéo les plus vendus de l'histoire."
    },
    {
      id: "mario", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Un plombier moustachu saute sur des champignons dans un jeu vidéo devenu culte",
      titreFacile: "Un plombier moustachu devient le héros d'un jeu vidéo culte",
      personnage: { nom: "Shigeru Miyamoto", role: "Créateur de jeux vidéo japonais" },
      lieu: { nom: "Kyoto (siège de Nintendo)", lat: 35.0, lng: 135.76, rayonKm: 300 },
      annee: 1985, margeErreur: 0,
      image: "Super Mario Bros.",
      imageNom: "Super Mario Bros.",
      explication: "En 1985, Shigeru Miyamoto crée « Super Mario Bros. » pour Nintendo, à Kyoto. Mario devient le personnage de jeu vidéo le plus célèbre du monde."
    },
    {
      id: "tennis-for-two", theme: "Les pionniers", niveau: "difficile",
      titre: "Un physicien crée un jeu de tennis sur un écran d'oscilloscope pour amuser les visiteurs de son laboratoire",
      personnage: { nom: "William Higinbotham", role: "Physicien américain" },
      lieu: { nom: "Upton (New York), laboratoire de Brookhaven", lat: 40.87, lng: -72.88, rayonKm: 300 },
      annee: 1958, margeErreur: 0,
      image: "Tennis for Two",
      imageNom: "Tennis for Two",
      explication: "En 1958, William Higinbotham invente « Tennis for Two » pour la journée portes ouvertes de son laboratoire. C'est l'un des tout premiers jeux vidéo."
    },
    {
      id: "spacewar", theme: "Les pionniers", niveau: "difficile",
      titre: "Des étudiants programment un duel de vaisseaux spatiaux sur un ordinateur géant",
      personnage: { nom: "Steve Russell", role: "Informaticien américain" },
      lieu: { nom: "Cambridge (MIT, Massachusetts)", lat: 42.36, lng: -71.09, rayonKm: 300 },
      annee: 1962, margeErreur: 0,
      image: "Spacewar!",
      imageNom: "Spacewar! sur l'ordinateur PDP-1",
      explication: "En 1962, au MIT, Steve Russell et ses amis créent « Spacewar! », un duel de vaisseaux autour d'une étoile. Le jeu se répand dans les universités."
    },
    {
      id: "odyssey", theme: "Les pionniers", niveau: "difficile",
      titre: "Un ingénieur invente la première console de jeux qu'on branche sur sa télévision",
      personnage: { nom: "Ralph Baer", role: "Ingénieur américain d'origine allemande" },
      lieu: { nom: "Nashua (New Hampshire)", lat: 42.77, lng: -71.47, rayonKm: 300 },
      annee: 1972, margeErreur: 0,
      image: "Magnavox Odyssey",
      imageNom: "La console Magnavox Odyssey",
      explication: "En 1972 sort la Magnavox Odyssey, première console de salon, imaginée par Ralph Baer, surnommé le « père du jeu vidéo »."
    },
    {
      id: "pong", theme: "Les pionniers", niveau: "moyen",
      titre: "Un jeu de ping-pong électronique installé dans un bar lance l'industrie du jeu vidéo",
      personnage: { nom: "Nolan Bushnell", role: "Fondateur d'Atari" },
      lieu: { nom: "Sunnyvale (Californie)", lat: 37.37, lng: -122.04, rayonKm: 300 },
      annee: 1972, margeErreur: 0,
      image: "Pong",
      imageNom: "Pong",
      explication: "En 1972, la première borne Pong d'Atari, la société de Nolan Bushnell, est installée dans un bar de Sunnyvale. Elle tombe en panne : elle est pleine de pièces !"
    },
    {
      id: "space-invaders", theme: "Les pionniers", niveau: "moyen",
      titre: "Un jeu où il faut abattre des envahisseurs extraterrestres fait fureur au Japon",
      personnage: { nom: "Tomohiro Nishikado", role: "Créateur de jeux vidéo japonais" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1978, margeErreur: 0,
      image: "Space Invaders",
      imageNom: "Space Invaders",
      explication: "En 1978, « Space Invaders » de Tomohiro Nishikado connaît un tel succès au Japon qu'une rumeur parle d'une pénurie de pièces de 100 yens."
    },
    {
      id: "river-raid", theme: "Les pionniers", niveau: "difficile",
      titre: "Une programmeuse crée un jeu d'avion où l'on survole une rivière sans fin",
      personnage: { nom: "Carol Shaw", role: "Programmeuse de jeux vidéo américaine" },
      lieu: { nom: "Santa Clara (Californie)", lat: 37.35, lng: -121.95, rayonKm: 300 },
      annee: 1982, margeErreur: 0,
      explication: "En 1982, Carol Shaw crée « River Raid » chez Activision. Elle est l'une des premières femmes conceptrices de jeux vidéo."
    },
    {
      id: "kings-quest", theme: "Les pionniers", niveau: "moyen",
      titre: "Une créatrice invente un jeu d'aventure où l'on explore un royaume de contes de fées",
      personnage: { nom: "Roberta Williams", role: "Créatrice de jeux vidéo américaine" },
      lieu: { nom: "Coarsegold (Californie)", lat: 37.26, lng: -119.7, rayonKm: 300 },
      annee: 1984, margeErreur: 1,
      explication: "En 1984, Roberta Williams crée « King's Quest », l'un des premiers jeux d'aventure en couleur avec des décors à explorer. Elle a fondé la société Sierra avec son mari."
    },
    {
      id: "final-fantasy", theme: "L'âge d'or des consoles", niveau: "moyen",
      titre: "Un créateur japonais lance une série de jeux de rôle qu'il pensait être sa dernière chance",
      personnage: { nom: "Hironobu Sakaguchi", role: "Créateur de jeux vidéo japonais" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1987, margeErreur: 0,
      explication: "En 1987, Hironobu Sakaguchi, persuadé que ce sera son dernier jeu, l'appelle « Final Fantasy ». La série devient l'une des plus célèbres du jeu de rôle japonais."
    },
    {
      id: "game-boy", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Une console de jeux portable devient un immense succès",
      titreFacile: "Une console de jeux qu'on peut emporter partout",
      personnage: { nom: "Gunpei Yokoi", role: "Ingénieur de Nintendo" },
      lieu: { nom: "Kyoto (Japon)", lat: 35.0, lng: 135.76, rayonKm: 300 },
      annee: 1989, margeErreur: 0,
      image: "Game Boy",
      imageNom: "La Game Boy",
      explication: "En 1989, Nintendo sort la Game Boy, imaginée par Gunpei Yokoi, vendue avec Tetris. Plus de 118 millions d'exemplaires seront vendus."
    },
    {
      id: "sonic", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Un hérisson bleu ultra-rapide devient la mascotte d'une console japonaise",
      titreFacile: "Un hérisson bleu qui court très vite devient un héros de jeu vidéo",
      personnage: { nom: "Yuji Naka", role: "Programmeur de Sega" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1991, margeErreur: 0,
      explication: "En 1991, Sega sort « Sonic the Hedgehog », programmé par Yuji Naka. Ce hérisson bleu devient le grand rival de Mario."
    },
    {
      id: "street-fighter", theme: "L'âge d'or des consoles", niveau: "difficile",
      titre: "Un jeu de combat en face à face remplit les salles d'arcade du monde entier",
      personnage: { nom: "Yoshiki Okamoto", role: "Producteur de Capcom" },
      lieu: { nom: "Osaka (Japon)", lat: 34.69, lng: 135.5, rayonKm: 300 },
      annee: 1991, margeErreur: 0,
      explication: "En 1991, « Street Fighter II » de Capcom, produit par Yoshiki Okamoto, lance la mode des jeux de combat avec des personnages venus du monde entier."
    },
    {
      id: "doom", theme: "L'âge d'or des consoles", niveau: "difficile",
      titre: "Un jeu de tir en vue subjective, partagé gratuitement en partie, révolutionne le jeu sur ordinateur",
      personnage: { nom: "John Carmack", role: "Programmeur américain" },
      lieu: { nom: "Mesquite (Texas)", lat: 32.77, lng: -96.6, rayonKm: 300 },
      annee: 1993, margeErreur: 0,
      explication: "En 1993, « Doom », programmé par John Carmack chez id Software, popularise les jeux en 3D vus à la première personne."
    },
    {
      id: "playstation", theme: "L'âge d'or des consoles", niveau: "moyen",
      titre: "Un ingénieur convainc son entreprise d'électronique de lancer sa propre console",
      personnage: { nom: "Ken Kutaragi", role: "Ingénieur de Sony" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1994, margeErreur: 0,
      image: "PlayStation",
      imageNom: "La PlayStation",
      explication: "En décembre 1994, Sony sort au Japon la PlayStation, poussée par l'ingénieur Ken Kutaragi. Ses jeux sur CD et en 3D attirent un public plus âgé."
    },
    {
      id: "rayman", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Un héros sans bras ni jambes, créé par un Français, saute dans un monde coloré",
      titreFacile: "Un héros sans bras ni jambes, inventé par un Français",
      personnage: { nom: "Michel Ancel", role: "Créateur de jeux vidéo français" },
      lieu: { nom: "Montpellier", lat: 43.61, lng: 3.88, rayonKm: 150 },
      annee: 1995, margeErreur: 0,
      explication: "En 1995, Michel Ancel, de Montpellier, crée « Rayman » pour Ubisoft. Son héros aux mains et pieds flottants devient une star du jeu vidéo français."
    },
    {
      id: "tomb-raider", theme: "L'âge d'or des consoles", niveau: "moyen",
      titre: "Une aventurière archéologue devient l'une des premières héroïnes célèbres du jeu vidéo",
      personnage: { nom: "Toby Gard", role: "Créateur de jeux vidéo britannique" },
      lieu: { nom: "Derby (Angleterre)", lat: 52.92, lng: -1.48, rayonKm: 200 },
      annee: 1996, margeErreur: 0,
      explication: "En 1996, Toby Gard imagine Lara Croft pour « Tomb Raider ». Cette archéologue intrépide devient une icône, dans un milieu où les héros étaient presque toujours des hommes."
    },
    {
      id: "les-sims", theme: "Les jeux d'aujourd'hui", niveau: "moyen",
      titre: "Un jeu où l'on fait vivre de petits personnages dans leur maison devient le plus vendu sur ordinateur",
      personnage: { nom: "Will Wright", role: "Créateur de jeux vidéo américain" },
      lieu: { nom: "Emeryville (Californie)", lat: 37.83, lng: -122.28, rayonKm: 300 },
      annee: 2000, margeErreur: 0,
      explication: "En 2000, Will Wright, déjà créateur de SimCity, sort « Les Sims ». On y gère la vie quotidienne de personnages qui parlent une langue inventée."
    },
    {
      id: "wii", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Une console où l'on joue en bougeant les bras séduit toute la famille",
      titreFacile: "Une console où l'on joue en bougeant les bras",
      personnage: { nom: "Satoru Iwata", role: "Président de Nintendo" },
      lieu: { nom: "Kyoto (Japon)", lat: 35.0, lng: 135.76, rayonKm: 300 },
      annee: 2006, margeErreur: 0,
      image: "Wii",
      imageNom: "La console Wii",
      explication: "En 2006, Nintendo, dirigé par Satoru Iwata, sort la Wii et sa manette qui détecte les mouvements. Grands-parents et enfants jouent ensemble au tennis ou au bowling."
    },
    {
      id: "assassins-creed", theme: "Les jeux d'aujourd'hui", niveau: "moyen",
      titre: "Une productrice lance un jeu d'aventure qui fait revivre des villes historiques",
      personnage: { nom: "Jade Raymond", role: "Productrice de jeux vidéo canadienne" },
      lieu: { nom: "Montréal", lat: 45.52, lng: -73.6, rayonKm: 300 },
      annee: 2007, margeErreur: 0,
      explication: "En 2007, Jade Raymond produit « Assassin's Creed » au studio Ubisoft de Montréal. La série fait visiter Jérusalem, Florence, Paris révolutionnaire ou l'Égypte antique."
    },
    {
      id: "minecraft", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Un jeu de construction avec des blocs carrés devient le jeu vidéo le plus vendu de l'histoire",
      titreFacile: "Un jeu où l'on construit tout avec des blocs carrés",
      personnage: { nom: "Markus Persson", role: "Créateur de jeux vidéo suédois" },
      lieu: { nom: "Stockholm", lat: 59.33, lng: 18.07, rayonKm: 200 },
      annee: 2009, margeErreur: 0,
      explication: "En 2009, le Suédois Markus Persson, surnommé « Notch », met en ligne la première version de « Minecraft ». C'est aujourd'hui le jeu vidéo le plus vendu de l'histoire."
    },
    {
      id: "angry-birds", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Des oiseaux en colère lancés sur des cochons font le tour des téléphones du monde",
      titreFacile: "Des oiseaux en colère lancés sur des cochons, sur téléphone",
      personnage: { nom: "Jaakko Iisalo", role: "Concepteur de jeux finlandais" },
      lieu: { nom: "Espoo (Finlande)", lat: 60.2, lng: 24.66, rayonKm: 200 },
      annee: 2009, margeErreur: 0,
      explication: "En 2009, le studio finlandais Rovio sort « Angry Birds », dessiné par Jaakko Iisalo. Il devient l'un des jeux pour smartphone les plus téléchargés."
    },
    {
      id: "kingdom-rush", theme: "Les jeux d'aujourd'hui", niveau: "difficile",
      titre: "Un petit studio d'Amérique du Sud connaît un succès mondial avec un jeu de défense de château",
      personnage: { nom: "Álvaro Azofra", role: "Cofondateur du studio Ironhide" },
      lieu: { nom: "Montevideo (Uruguay)", lat: -34.9, lng: -56.16, rayonKm: 300 },
      annee: 2011, margeErreur: 0,
      explication: "En 2011, le studio uruguayen Ironhide, cofondé par Álvaro Azofra, sort « Kingdom Rush », un jeu où l'on place des tours pour défendre un royaume. Un grand succès mondial."
    },
    {
      id: "aurion", theme: "Les jeux d'aujourd'hui", niveau: "difficile",
      titre: "Un studio d'Afrique centrale sort un jeu de rôle inspiré des cultures africaines",
      personnage: { nom: "Olivier Madiba", role: "Fondateur du studio Kiro'o Games" },
      lieu: { nom: "Yaoundé (Cameroun)", lat: 3.87, lng: 11.52, rayonKm: 300 },
      annee: 2016, margeErreur: 0,
      explication: "En 2016, le studio camerounais Kiro'o Games d'Olivier Madiba sort « Aurion : l'héritage des Kori-Odan », l'un des premiers grands jeux vidéo africains, inspiré de la culture du continent."
    },
    {
      id: "pokemon-go", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Un jeu sur téléphone pousse des millions de gens dans la rue pour attraper des Pokémon",
      titreFacile: "Des millions de gens sortent dans la rue pour attraper des Pokémon avec leur téléphone",
      personnage: { nom: "John Hanke", role: "Fondateur de Niantic" },
      lieu: { nom: "San Francisco", lat: 37.78, lng: -122.41, rayonKm: 300 },
      annee: 2016, margeErreur: 0,
      explication: "En juillet 2016, « Pokémon Go », créé par le studio de John Hanke, fait marcher des millions de joueurs dans le monde réel pour trouver des Pokémon grâce au GPS."
    },
    {
      id: "fortnite", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Un jeu de survie à 100 joueurs, avec des danses célèbres, devient un phénomène mondial",
      titreFacile: "Un jeu où 100 joueurs s'affrontent et dansent devient un phénomène",
      personnage: { nom: "Tim Sweeney", role: "Fondateur d'Epic Games" },
      lieu: { nom: "Cary (Caroline du Nord)", lat: 35.79, lng: -78.78, rayonKm: 300 },
      annee: 2017, margeErreur: 0,
      explication: "En 2017, Epic Games, fondé par Tim Sweeney, lance le mode « Battle Royale » de Fortnite. Ses danses deviennent célèbres dans les cours de récréation."
    },
    {
      id: "zelda", theme: "L'âge d'or des consoles", niveau: "facile",
      titre: "Un jeune héros en tunique verte explore un vaste royaume pour sauver une princesse",
      personnage: { nom: "Shigeru Miyamoto", role: "Créateur de jeux vidéo chez Nintendo" },
      lieu: { nom: "Kyoto", lat: 34.97, lng: 135.756, rayonKm: 300 },
      annee: 1986, margeErreur: 0,
      explication: "En 1986, Nintendo sort « The Legend of Zelda ». Shigeru Miyamoto s'est inspiré de ses explorations d'enfant dans les forêts et les grottes autour de Kyoto. Le héros s'appelle Link, pas Zelda !"
    },
    {
      id: "animal-crossing", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Un jeu où l'on vit tranquillement dans un village d'animaux qui parlent, au rythme des vraies saisons",
      personnage: { nom: "Katsuya Eguchi", role: "Créateur de jeux vidéo chez Nintendo" },
      lieu: { nom: "Kyoto", lat: 34.97, lng: 135.756, rayonKm: 300 },
      annee: 2001, margeErreur: 0,
      explication: "En 2001, « Animal Crossing » sort au Japon. Katsuya Eguchi voulait recréer le sentiment de se faire des amis après avoir déménagé loin de sa famille. Le jeu suit l'heure et les saisons réelles."
    },
    {
      id: "roblox", theme: "Les jeux d'aujourd'hui", niveau: "facile",
      titre: "Une plateforme où les joueurs créent eux-mêmes leurs jeux devient l'une des plus populaires chez les enfants",
      personnage: { nom: "David Baszucki", role: "Cofondateur de Roblox" },
      lieu: { nom: "San Mateo (Californie)", lat: 37.563, lng: -122.326, rayonKm: 300 },
      annee: 2006, margeErreur: 0,
      explication: "En 2006, David Baszucki et Erik Cassel lancent Roblox. Les joueurs y créent leurs propres mondes et jeux avec des briques virtuelles : des millions d'enfants y jouent chaque jour."
    },
    {
      id: "clash-of-clans", theme: "Les jeux d'aujourd'hui", niveau: "moyen",
      titre: "Un studio nordique sort un jeu de stratégie sur téléphone où l'on construit un village et attaque celui des autres",
      personnage: { nom: "Ilkka Paananen", role: "Fondateur du studio Supercell" },
      lieu: { nom: "Helsinki", lat: 60.17, lng: 24.94, rayonKm: 300 },
      annee: 2012, margeErreur: 0,
      explication: "En 2012, le studio finlandais Supercell sort « Clash of Clans » sur téléphone. Le jeu, gratuit, devient l'un des plus rentables au monde et fait d'Helsinki une capitale du jeu mobile."
    },
    {
      id: "lemmings", theme: "L'âge d'or des consoles", niveau: "difficile",
      titre: "Un jeu où il faut guider de petites créatures aux cheveux verts qui marchent droit vers le danger",
      personnage: { nom: "David Jones", role: "Programmeur écossais" },
      lieu: { nom: "Dundee (Écosse)", lat: 56.462, lng: -2.97, rayonKm: 300 },
      annee: 1991, margeErreur: 0,
      explication: "En 1991, le studio DMA Design de David Jones sort « Lemmings » à Dundee. Il faut donner des métiers aux lemmings (creuser, bloquer, construire) pour les sauver. Ce studio créera ensuite d'autres jeux très célèbres."
    }
  ]
};

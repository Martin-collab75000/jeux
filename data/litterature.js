// Thème « Littérature et BD ». Chaque événement relie un PERSONNAGE (ou une IMAGE), un LIEU et une DATE.
const PACK_LITTERATURE = {
  id: "litterature",
  titre: "Littérature et BD",
  description: "Contes, romans, poèmes, théâtre, bandes dessinées et mangas.",
  icone: "📚",
  evenements: [
    {
      id: "shakespeare", theme: "Théâtre et poésie", niveau: "moyen",
      titre: "Un dramaturge anglais écrit l'histoire de deux jeunes amoureux de Vérone",
      personnage: { nom: "William Shakespeare", role: "Dramaturge anglais" },
      lieu: { nom: "Londres", lat: 51.507, lng: -0.128, rayonKm: 150 },
      annee: 1597, margeErreur: 3,
      image: "Roméo et Juliette",
      imageNom: "Roméo et Juliette",
      explication: "Vers 1595-1597, William Shakespeare écrit « Roméo et Juliette », jouée à Londres. C'est l'une des histoires d'amour les plus célèbres du monde."
    },
    {
      id: "moliere", theme: "Théâtre et poésie", niveau: "moyen",
      titre: "Un comédien meurt peu après avoir joué « Le Malade imaginaire »",
      personnage: { nom: "Molière", role: "Auteur et comédien" },
      lieu: { nom: "Paris (Palais-Royal)", lat: 48.863, lng: 2.337, rayonKm: 100 },
      annee: 1673, margeErreur: 1,
      explication: "Le 17 février 1673, Molière est pris d'un malaise sur scène en jouant « Le Malade imaginaire » et meurt quelques heures plus tard. Le français est souvent appelé « la langue de Molière »."
    },
    {
      id: "hugo", theme: "Romans et contes", niveau: "moyen",
      titre: "Un écrivain en exil sur une île publie « Les Misérables »",
      personnage: { nom: "Victor Hugo", role: "Écrivain" },
      lieu: { nom: "Guernesey (îles Anglo-Normandes)", lat: 49.46, lng: -2.54, rayonKm: 150 },
      annee: 1862, margeErreur: 2,
      image: "Les Misérables",
      imageNom: "Les Misérables",
      explication: "En 1862, exilé à Guernesey parce qu'il s'oppose à Napoléon III, Victor Hugo publie « Les Misérables », l'histoire de Jean Valjean, de Cosette et de Gavroche."
    },
    {
      id: "verne", theme: "Romans et contes", niveau: "facile",
      titre: "Un écrivain imagine un tour du monde en 80 jours",
      titreFacile: "Un écrivain imagine un voyage autour du monde en 80 jours",
      personnage: { nom: "Jules Verne", role: "Écrivain" },
      lieu: { nom: "Amiens", lat: 49.894, lng: 2.302, rayonKm: 150 },
      annee: 1872, margeErreur: 1,
      image: "Le Tour du monde en quatre-vingts jours",
      imageNom: "Le Tour du monde en quatre-vingts jours",
      explication: "En 1872, Jules Verne publie « Le Tour du monde en quatre-vingts jours ». Installé à Amiens, il écrit aussi « Vingt mille lieues sous les mers » et « De la Terre à la Lune »."
    },
    {
      id: "herge", theme: "Bande dessinée et manga", niveau: "facile",
      titre: "Un dessinateur belge crée un jeune reporter à la houppe",
      titreFacile: "Un dessinateur invente un petit reporter et son chien blanc",
      personnage: { nom: "Hergé", role: "Dessinateur belge" },
      lieu: { nom: "Bruxelles", lat: 50.85, lng: 4.35, rayonKm: 100 },
      annee: 1929, margeErreur: 1,
      explication: "En 1929, à Bruxelles, Hergé publie les premières aventures de Tintin et de son chien Milou. Ses albums sont traduits dans plus de 100 langues."
    },
    {
      id: "goscinny", theme: "Bande dessinée et manga", niveau: "facile",
      titre: "Naissance d'un petit Gaulois rusé dans un journal de bande dessinée",
      titreFacile: "Naissance d'un petit Gaulois qui boit de la potion magique",
      personnage: { nom: "René Goscinny", role: "Scénariste de bandes dessinées" },
      lieu: { nom: "Paris (journal Pilote)", lat: 48.857, lng: 2.352, rayonKm: 150 },
      annee: 1959, margeErreur: 1,
      explication: "Astérix naît en 1959 dans le premier numéro du journal Pilote, imaginé par René Goscinny (scénario) et Albert Uderzo (dessin)."
    },
    {
      id: "garcia-marquez", theme: "Romans et contes", niveau: "difficile",
      titre: "Un roman raconte cent ans de la vie d'une famille dans un village imaginaire",
      personnage: { nom: "Gabriel García Márquez", role: "Écrivain colombien" },
      lieu: { nom: "Aracataca (Colombie), village natal", lat: 10.59, lng: -74.19, rayonKm: 300 },
      annee: 1967, margeErreur: 1,
      explication: "En 1967, Gabriel García Márquez publie « Cent ans de solitude », inspiré de son village natal d'Aracataca. Il reçoit le prix Nobel de littérature en 1982."
    },
    {
      id: "murasaki", theme: "Romans et contes", niveau: "difficile",
      titre: "Une dame de la cour impériale écrit l'un des premiers romans du monde",
      personnage: { nom: "Murasaki Shikibu", role: "Dame de la cour du Japon" },
      lieu: { nom: "Kyoto", lat: 35.01, lng: 135.77, rayonKm: 300 },
      annee: 1008, margeErreur: 5,
      explication: "Vers 1008, à la cour impériale de Kyoto, Murasaki Shikibu écrit le « Dit du Genji », souvent considéré comme l'un des premiers romans de l'histoire."
    },
    {
      id: "tagore", theme: "Théâtre et poésie", niveau: "moyen",
      titre: "Un poète devient le premier Asiatique à recevoir le prix Nobel",
      personnage: { nom: "Rabindranath Tagore", role: "Poète bengali" },
      lieu: { nom: "Calcutta (Kolkata, Inde)", lat: 22.57, lng: 88.36, rayonKm: 300 },
      annee: 1913, margeErreur: 0,
      explication: "En 1913, Rabindranath Tagore reçoit le prix Nobel de littérature pour ses poèmes. Il a aussi écrit l'hymne national de l'Inde et celui du Bangladesh."
    },
    {
      id: "tezuka", theme: "Bande dessinée et manga", niveau: "facile",
      titre: "Un dessinateur crée un petit robot héros d'un manga célèbre",
      titreFacile: "Un dessinateur japonais invente un petit robot, héros de manga",
      personnage: { nom: "Osamu Tezuka", role: "Mangaka (dessinateur de manga)" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.69, rayonKm: 300 },
      annee: 1952, margeErreur: 1,
      explication: "En 1952, Osamu Tezuka lance « Astro Boy », l'histoire d'un petit robot au grand cœur. Surnommé le « dieu du manga », il a inspiré toute la bande dessinée japonaise."
    },
    {
      id: "andersen", theme: "Romans et contes", niveau: "facile",
      titre: "Un écrivain danois publie un conte sur une sirène qui veut devenir humaine",
      titreFacile: "Un écrivain raconte l'histoire d'une petite sirène",
      personnage: { nom: "Hans Christian Andersen", role: "Écrivain danois" },
      lieu: { nom: "Copenhague", lat: 55.68, lng: 12.57, rayonKm: 200 },
      annee: 1837, margeErreur: 1,
      image: "La Petite Sirène",
      imageNom: "La Petite Sirène (illustration du conte)",
      explication: "En 1837, Hans Christian Andersen publie « La Petite Sirène ». Il est aussi l'auteur du « Vilain Petit Canard » et de « La Reine des neiges »."
    },
    {
      id: "petit-prince", theme: "Romans et contes", niveau: "facile",
      titre: "Un aviateur écrit l'histoire d'un enfant venu d'une petite planète avec une rose",
      titreFacile: "Un aviateur écrit l'histoire d'un petit garçon venu d'une autre planète",
      personnage: { nom: "Antoine de Saint-Exupéry", role: "Écrivain et aviateur" },
      lieu: { nom: "New York", lat: 40.71, lng: -74.0, rayonKm: 300 },
      annee: 1943, margeErreur: 0,
      explication: "En 1943, exilé à New York pendant la guerre, Antoine de Saint-Exupéry publie « Le Petit Prince ». C'est l'un des livres les plus traduits au monde, après la Bible."
    },
    {
      id: "achebe", theme: "Romans et contes", niveau: "moyen",
      titre: "Un écrivain nigérian raconte l'arrivée des colons dans un village igbo",
      personnage: { nom: "Chinua Achebe", role: "Écrivain nigérian" },
      lieu: { nom: "Ogidi (Nigeria), région natale", lat: 6.14, lng: 6.87, rayonKm: 300 },
      annee: 1958, margeErreur: 1,
      explication: "En 1958, Chinua Achebe publie « Le monde s'effondre », qui raconte la colonisation du point de vue des Igbos. C'est le roman africain le plus lu au monde."
    },
    {
      id: "soyinka", theme: "Romans et contes", niveau: "difficile",
      titre: "Le premier écrivain africain à recevoir le prix Nobel de littérature",
      personnage: { nom: "Wole Soyinka", role: "Dramaturge nigérian" },
      lieu: { nom: "Abeokuta (Nigeria), ville natale", lat: 7.15, lng: 3.35, rayonKm: 300 },
      annee: 1986, margeErreur: 0,
      explication: "En 1986, Wole Soyinka, auteur de pièces de théâtre et opposant aux dictatures, devient le premier Africain à recevoir le prix Nobel de littérature."
    },
    {
      id: "mahfouz", theme: "Romans et contes", niveau: "moyen",
      titre: "Un romancier qui raconte la vie des ruelles de sa ville reçoit le prix Nobel",
      personnage: { nom: "Naguib Mahfouz", role: "Écrivain égyptien" },
      lieu: { nom: "Le Caire", lat: 30.04, lng: 31.24, rayonKm: 300 },
      annee: 1988, margeErreur: 0,
      explication: "En 1988, Naguib Mahfouz est le premier écrivain de langue arabe à recevoir le prix Nobel de littérature. Ses romans décrivent la vie quotidienne au Caire."
    },
    {
      id: "harry-potter", theme: "Romans et contes", niveau: "facile",
      titre: "Une mère de famille publie l'histoire d'un jeune sorcier à lunettes",
      titreFacile: "Une autrice invente l'histoire d'un jeune sorcier à lunettes",
      personnage: { nom: "J. K. Rowling", role: "Romancière britannique" },
      lieu: { nom: "Édimbourg (Écosse)", lat: 55.95, lng: -3.19, rayonKm: 300 },
      annee: 1997, margeErreur: 0,
      explication: "En 1997, J. K. Rowling, qui écrivait dans des cafés d'Édimbourg, publie « Harry Potter à l'école des sorciers ». La série est vendue à plus de 500 millions d'exemplaires."
    },
    {
      id: "agatha-christie", theme: "Romans et contes", niveau: "facile",
      titre: "Une romancière publie sa première enquête avec un détective belge à moustache",
      titreFacile: "Une romancière invente un détective belge à moustache",
      personnage: { nom: "Agatha Christie", role: "Romancière britannique" },
      lieu: { nom: "Torquay (Angleterre)", lat: 50.46, lng: -3.53, rayonKm: 200 },
      annee: 1920, margeErreur: 1,
      explication: "En 1920, Agatha Christie, de Torquay, publie son premier roman policier avec le détective Hercule Poirot. Elle est l'autrice de romans la plus vendue de l'histoire."
    },
    {
      id: "homere", theme: "Théâtre et poésie", niveau: "facile",
      titre: "Un poète aveugle raconte la guerre de Troie et le long voyage de retour d'un héros rusé",
      titreFacile: "Un poète raconte la guerre de Troie et le voyage d'Ulysse",
      personnage: { nom: "Homère", role: "Poète grec" },
      lieu: { nom: "Ionie (côte de l'actuelle Turquie)", lat: 38.42, lng: 27.14, rayonKm: 400 },
      annee: -750, margeErreur: 50,
      image: "Odyssée",
      imageNom: "L'Odyssée",
      explication: "Vers le VIIIe siècle av. J.-C., on attribue à Homère l'« Iliade » (la guerre de Troie) et l'« Odyssée » (le retour d'Ulysse). On ne sait pas vraiment s'il a existé."
    },
    {
      id: "cervantes", theme: "Romans et contes", niveau: "moyen",
      titre: "Un chevalier rêveur se bat contre des moulins à vent qu'il prend pour des géants",
      personnage: { nom: "Miguel de Cervantès", role: "Écrivain espagnol" },
      lieu: { nom: "Madrid", lat: 40.42, lng: -3.7, rayonKm: 300 },
      annee: 1605, margeErreur: 1,
      image: "Don Quichotte",
      imageNom: "Don Quichotte",
      explication: "En 1605, Miguel de Cervantès publie à Madrid « Don Quichotte », l'histoire d'un chevalier qui a lu trop de romans. On le considère comme le premier roman moderne."
    },
    {
      id: "galland", theme: "Romans et contes", niveau: "difficile",
      titre: "Un savant traduit en français des contes orientaux, dont ceux de Shéhérazade",
      personnage: { nom: "Antoine Galland", role: "Orientaliste français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1704, margeErreur: 2,
      image: "Les Mille et Une Nuits",
      imageNom: "Les Mille et Une Nuits",
      explication: "À partir de 1704, Antoine Galland publie la traduction des « Mille et Une Nuits ». Il y ajoute Aladin et Ali Baba, que lui a racontés un conteur syrien, Hanna Diyab."
    },
    {
      id: "grimm", theme: "Romans et contes", niveau: "facile",
      titre: "Deux frères rassemblent des contes populaires comme Blanche-Neige et Hänsel et Gretel",
      titreFacile: "Deux frères écrivent les contes de Blanche-Neige et du Petit Chaperon rouge",
      personnage: { nom: "Jacob Grimm", role: "Linguiste et conteur allemand" },
      lieu: { nom: "Kassel (Allemagne)", lat: 51.31, lng: 9.48, rayonKm: 200 },
      annee: 1812, margeErreur: 0,
      explication: "En 1812, Jacob et Wilhelm Grimm publient à Kassel leur premier recueil de contes, écoutés auprès de conteuses : Blanche-Neige, Cendrillon, Hänsel et Gretel…"
    },
    {
      id: "lindgren", theme: "Romans et contes", niveau: "facile",
      titre: "Une autrice suédoise crée une petite fille aux tresses rousses et à la force incroyable",
      titreFacile: "Une autrice invente une petite fille rousse très forte qui vit seule avec son cheval",
      personnage: { nom: "Astrid Lindgren", role: "Romancière suédoise" },
      lieu: { nom: "Stockholm", lat: 59.33, lng: 18.07, rayonKm: 200 },
      annee: 1945, margeErreur: 0,
      explication: "En 1945, Astrid Lindgren publie « Fifi Brindacier », d'abord inventée pour sa fille malade. Ses livres sont traduits dans plus de 100 langues."
    },
    {
      id: "senghor", theme: "Théâtre et poésie", niveau: "moyen",
      titre: "Un poète publie une anthologie qui fait connaître la « négritude »",
      personnage: { nom: "Léopold Sédar Senghor", role: "Poète, futur président du Sénégal" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1948, margeErreur: 1,
      regions: ["afrique", "europe"],
      explication: "En 1948, Léopold Sédar Senghor publie une anthologie de poètes noirs et malgaches. Avec Aimé Césaire, il défend la « négritude ». Il devient le premier président du Sénégal en 1960."
    },
    {
      id: "beauvoir", theme: "Romans et contes", niveau: "moyen",
      titre: "Une philosophe publie un livre qui affirme : « On ne naît pas femme, on le devient »",
      personnage: { nom: "Simone de Beauvoir", role: "Philosophe et écrivaine française" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1949, margeErreur: 0,
      explication: "En 1949, Simone de Beauvoir publie « Le Deuxième Sexe », qui analyse l'inégalité entre hommes et femmes. Ce livre a inspiré le féminisme dans le monde entier."
    },
    {
      id: "toni-morrison", theme: "Romans et contes", niveau: "difficile",
      titre: "La première femme afro-américaine à recevoir le prix Nobel de littérature",
      personnage: { nom: "Toni Morrison", role: "Romancière américaine" },
      lieu: { nom: "Stockholm (remise du prix)", lat: 59.33, lng: 18.07, rayonKm: 200 },
      annee: 1993, margeErreur: 0,
      regions: ["amerique-nord", "europe"],
      explication: "En 1993, Toni Morrison, autrice de « Beloved », reçoit le prix Nobel. Ses romans racontent l'histoire des Afro-Américains, de l'esclavage à nos jours."
    },
    {
      id: "la-fontaine", theme: "Théâtre et poésie", niveau: "facile",
      titre: "Un poète publie des fables où un corbeau perd son fromage et une cigale chante tout l'été",
      personnage: { nom: "Jean de La Fontaine", role: "Poète et fabuliste français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 200 },
      annee: 1668, margeErreur: 2,
      explication: "En 1668, Jean de La Fontaine publie son premier recueil de « Fables », inspirées du Grec Ésope. Les animaux y parlent pour se moquer des défauts des hommes."
    },
    {
      id: "dumas", theme: "Romans et contes", niveau: "facile",
      titre: "Un romancier raconte les aventures d'un jeune Gascon et de trois amis épéistes : « Un pour tous, tous pour un ! »",
      personnage: { nom: "Alexandre Dumas", role: "Romancier français" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 200 },
      annee: 1844, margeErreur: 1,
      explication: "En 1844, Alexandre Dumas publie « Les Trois Mousquetaires » en feuilleton dans un journal. D'Artagnan, Athos, Porthos et Aramis deviennent des héros connus dans le monde entier."
    },
    {
      id: "tolkien", theme: "Romans et contes", niveau: "facile",
      titre: "Un professeur d'université publie l'histoire d'un anneau magique qu'il faut détruire",
      personnage: { nom: "J. R. R. Tolkien", role: "Écrivain et professeur britannique" },
      lieu: { nom: "Oxford", lat: 51.752, lng: -1.258, rayonKm: 200 },
      annee: 1954, margeErreur: 1,
      explication: "En 1954, Tolkien, professeur à Oxford, publie le premier tome du « Seigneur des anneaux ». Il a inventé des langues, des cartes et l'histoire entière de la Terre du Milieu."
    },
    {
      id: "peyo", theme: "Bande dessinée et manga", niveau: "facile",
      titre: "Un dessinateur belge crée de petits lutins bleus qui vivent dans des champignons",
      personnage: { nom: "Peyo", role: "Auteur de bande dessinée belge" },
      lieu: { nom: "Bruxelles", lat: 50.85, lng: 4.35, rayonKm: 200 },
      annee: 1958, margeErreur: 1,
      explication: "En 1958, les Schtroumpfs apparaissent dans une aventure de « Johan et Pirlouit » publiée dans le journal Spirou. Créés par le Belge Peyo, ils auront ensuite leurs propres albums et dessins animés."
    },
    {
      id: "one-piece", theme: "Bande dessinée et manga", niveau: "facile",
      titre: "Un mangaka lance l'histoire d'un pirate au chapeau de paille dont le corps s'étire comme du caoutchouc",
      personnage: { nom: "Eiichirō Oda", role: "Auteur de mangas japonais" },
      lieu: { nom: "Tokyo", lat: 35.68, lng: 139.76, rayonKm: 300 },
      annee: 1997, margeErreur: 0,
      explication: "En 1997, « One Piece » d'Eiichirō Oda commence dans le magazine Weekly Shōnen Jump. Avec plus de 500 millions d'exemplaires, c'est la bande dessinée la plus vendue au monde."
    },
    {
      id: "frankenstein", theme: "Romans et contes", niveau: "moyen",
      titre: "Lors d'un été pluvieux au bord d'un lac, une jeune femme imagine un savant qui donne vie à une créature",
      personnage: { nom: "Mary Shelley", role: "Romancière britannique" },
      lieu: { nom: "Cologny (lac Léman, près de Genève)", lat: 46.218, lng: 6.18, rayonKm: 200 },
      annee: 1816, margeErreur: 1,
      explication: "En 1816, à la villa Diodati, Lord Byron lance un défi : écrire une histoire de fantômes. Mary Shelley, 18 ans, imagine « Frankenstein », publié en 1818 : l'un des premiers romans de science-fiction."
    },
    {
      id: "anne-frank", theme: "Romans et contes", niveau: "moyen",
      titre: "Le journal intime d'une adolescente cachée pendant la guerre est publié par son père",
      personnage: { nom: "Anne Frank", role: "Jeune fille juive, autrice d'un journal" },
      lieu: { nom: "Amsterdam", lat: 52.375, lng: 4.884, rayonKm: 200 },
      annee: 1947, margeErreur: 0,
      explication: "Cachée avec sa famille à Amsterdam de 1942 à 1944, Anne Frank écrit son journal. Arrêtée, elle meurt en déportation en 1945. Son père, seul survivant, publie le journal en 1947."
    },
    {
      id: "lu-xun", theme: "Romans et contes", niveau: "difficile",
      titre: "Une nouvelle écrite en chinois de tous les jours, et non en langue savante, dénonce les vieilles traditions",
      personnage: { nom: "Lu Xun", role: "Écrivain chinois" },
      lieu: { nom: "Pékin", lat: 39.9, lng: 116.4, rayonKm: 400 },
      annee: 1918, margeErreur: 1,
      explication: "En 1918, Lu Xun publie « Le Journal d'un fou » à Pékin. C'est l'une des premières œuvres écrites en chinois parlé : elle marque le début de la littérature chinoise moderne."
    }
  ]
};

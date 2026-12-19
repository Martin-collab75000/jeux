// Pack « Sport » : même structure que data/brevet.js (personnage + lieu + date).
const PACK_SPORT = {
  id: "sport",
  titre: "Sport",
  description: "Grands exploits sportifs : quel champion, où et quand ?",
  icone: "🏅",
  evenements: [
    {
      id: "jo-1896", theme: "Jeux olympiques", niveau: "facile",
      titre: "Les premiers Jeux olympiques de l'ère moderne",
      titreFacile: "Les premiers Jeux olympiques des temps modernes",
      personnage: { nom: "Pierre de Coubertin", role: "Fondateur des Jeux olympiques modernes" },
      lieu: { nom: "Athènes", lat: 37.968, lng: 23.741, rayonKm: 200 },
      annee: 1896, margeErreur: 0,
      image: "Jeux olympiques d'été de 1896",
      imageNom: "Les Jeux d'Athènes 1896",
      explication: "En 1896, les premiers Jeux olympiques modernes ont lieu à Athènes, en hommage aux Jeux de la Grèce antique. Le Français Pierre de Coubertin en est l'inspirateur."
    },
    {
      id: "tour-1903", theme: "Tennis, vélo, boxe", niveau: "moyen",
      titre: "Le premier Tour de France cycliste",
      personnage: { nom: "Maurice Garin", role: "Coureur cycliste, premier vainqueur" },
      lieu: { nom: "Montgeron (près de Paris)", lat: 48.705, lng: 2.46, rayonKm: 100 },
      annee: 1903, margeErreur: 1,
      image: "Tour de France 1903",
      imageNom: "Le Tour de France 1903",
      explication: "Le premier Tour de France part de Montgeron, près de Paris, en juillet 1903. Six étapes, 2 428 km : Maurice Garin l'emporte."
    },
    {
      id: "lenglen", theme: "Tennis, vélo, boxe", niveau: "difficile",
      titre: "Une Française remporte pour la première fois le tournoi de Wimbledon",
      personnage: { nom: "Suzanne Lenglen", role: "Joueuse de tennis française" },
      lieu: { nom: "Wimbledon (Londres)", lat: 51.434, lng: -0.214, rayonKm: 150 },
      annee: 1919, margeErreur: 2,
      explication: "En 1919, Suzanne Lenglen gagne Wimbledon pour la première fois. Surnommée « la Divine », elle est l'une des premières stars mondiales du sport féminin."
    },
    {
      id: "coupe-monde-1930", theme: "Football", niveau: "moyen",
      titre: "La toute première Coupe du monde de football",
      personnage: { nom: "Jules Rimet", role: "Président de la FIFA, créateur de la Coupe du monde" },
      lieu: { nom: "Montevideo (Uruguay)", lat: -34.894, lng: -56.153, rayonKm: 400 },
      annee: 1930, margeErreur: 0,
      explication: "En 1930, l'Uruguay accueille et remporte la première Coupe du monde. Le trophée porte le nom du Français Jules Rimet, qui a créé la compétition."
    },
    {
      id: "owens", theme: "Jeux olympiques", niveau: "moyen",
      titre: "Quatre médailles d'or sous les yeux d'Hitler",
      personnage: { nom: "Jesse Owens", role: "Athlète afro-américain" },
      lieu: { nom: "Berlin", lat: 52.515, lng: 13.239, rayonKm: 150 },
      annee: 1936, margeErreur: 0,
      explication: "Aux Jeux de Berlin, en 1936, Jesse Owens remporte quatre médailles d'or. Son triomphe contredit la propagande raciste du régime nazi."
    },
    {
      id: "everest", theme: "Exploits et aventures", niveau: "moyen",
      titre: "Première ascension du plus haut sommet du monde",
      personnage: { nom: "Edmund Hillary", role: "Alpiniste néo-zélandais" },
      lieu: { nom: "Everest (Himalaya)", lat: 27.988, lng: 86.925, rayonKm: 300 },
      annee: 1953, margeErreur: 0,
      image: "Expédition britannique à l'Everest de 1953",
      explication: "Le 29 mai 1953, Edmund Hillary et le sherpa Tenzing Norgay atteignent le sommet de l'Everest (8 849 m), le plus haut du monde."
    },
    {
      id: "tabarly", theme: "Exploits et aventures", niveau: "difficile",
      titre: "Un Français gagne une course à la voile en solitaire à travers l'Atlantique",
      personnage: { nom: "Éric Tabarly", role: "Navigateur français" },
      lieu: { nom: "Plymouth (Angleterre), port de départ", lat: 50.37, lng: -4.14, rayonKm: 200 },
      annee: 1964, margeErreur: 1,
      explication: "En 1964, Éric Tabarly remporte la Transat anglaise en solitaire, de Plymouth à Newport. Il rend la voile populaire en France."
    },
    {
      id: "killy", theme: "Jeux olympiques", niveau: "difficile",
      titre: "Un skieur français gagne trois médailles d'or aux JO d'hiver",
      personnage: { nom: "Jean-Claude Killy", role: "Skieur français" },
      lieu: { nom: "Grenoble", lat: 45.19, lng: 5.72, rayonKm: 100 },
      annee: 1968, margeErreur: 0,
      image: "Jeux olympiques d'hiver de 1968",
      imageNom: "Les Jeux d'hiver de Grenoble 1968",
      explication: "Aux Jeux d'hiver de Grenoble, en 1968, Jean-Claude Killy remporte les trois épreuves de ski alpin : descente, slalom et slalom géant."
    },
    {
      id: "poing-leve", theme: "Jeux olympiques", niveau: "moyen",
      titre: "Un poing ganté levé sur le podium contre le racisme",
      personnage: { nom: "Tommie Smith", role: "Sprinteur américain" },
      lieu: { nom: "Mexico", lat: 19.303, lng: -99.15, rayonKm: 400 },
      annee: 1968, margeErreur: 0,
      explication: "En 1968 à Mexico, Tommie Smith et John Carlos lèvent un poing ganté de noir sur le podium du 200 m pour dénoncer la ségrégation aux États-Unis."
    },
    {
      id: "pele-1970", theme: "Football", niveau: "facile",
      titre: "Un joueur devient triple champion du monde de football",
      titreFacile: "Le roi du football gagne sa troisième Coupe du monde",
      personnage: { nom: "Pelé", role: "Footballeur brésilien" },
      lieu: { nom: "Mexico (stade Aztèque)", lat: 19.303, lng: -99.15, rayonKm: 400 },
      annee: 1970, margeErreur: 0,
      explication: "En 1970, le Brésil de Pelé gagne la Coupe du monde au Mexique. Pelé est le seul joueur à avoir remporté trois Coupes du monde (1958, 1962, 1970)."
    },
    {
      id: "ali", theme: "Tennis, vélo, boxe", niveau: "moyen",
      titre: "Un combat de boxe légendaire en Afrique",
      personnage: { nom: "Mohamed Ali", role: "Boxeur américain" },
      lieu: { nom: "Kinshasa (Zaïre)", lat: -4.33, lng: 15.31, rayonKm: 400 },
      annee: 1974, margeErreur: 0,
      explication: "En 1974 à Kinshasa, Mohamed Ali bat George Foreman lors du « combat du siècle » et redevient champion du monde des poids lourds."
    },
    {
      id: "comaneci", theme: "Jeux olympiques", niveau: "moyen",
      titre: "La première note parfaite de 10 en gymnastique",
      personnage: { nom: "Nadia Comăneci", role: "Gymnaste roumaine" },
      lieu: { nom: "Montréal", lat: 45.558, lng: -73.552, rayonKm: 300 },
      annee: 1976, margeErreur: 0,
      explication: "Aux Jeux de Montréal en 1976, Nadia Comăneci, 14 ans, obtient la première note parfaite (10) de l'histoire de la gymnastique olympique."
    },
    {
      id: "perec", theme: "Jeux olympiques", niveau: "moyen",
      titre: "Une Française gagne le 200 m et le 400 m aux mêmes Jeux",
      personnage: { nom: "Marie-José Pérec", role: "Athlète française" },
      lieu: { nom: "Atlanta", lat: 33.75, lng: -84.39, rayonKm: 300 },
      annee: 1996, margeErreur: 0,
      explication: "Aux Jeux d'Atlanta en 1996, Marie-José Pérec réalise le doublé 200 m - 400 m. Elle est triple championne olympique."
    },
    {
      id: "france-1998", theme: "Football", niveau: "facile",
      titre: "La France devient championne du monde de football",
      titreFacile: "La France gagne pour la première fois la Coupe du monde",
      personnage: { nom: "Zinédine Zidane", role: "Footballeur français" },
      lieu: { nom: "Saint-Denis (Stade de France)", lat: 48.924, lng: 2.36, rayonKm: 100 },
      annee: 1998, margeErreur: 0,
      image: "Stade de France",
      imageNom: "Le Stade de France",
      explication: "Le 12 juillet 1998, la France bat le Brésil 3-0 en finale au Stade de France. Zinédine Zidane marque deux buts de la tête."
    },
    {
      id: "phelps", theme: "Jeux olympiques", niveau: "facile",
      titre: "Huit médailles d'or aux mêmes Jeux, un record",
      titreFacile: "Un nageur gagne 8 médailles d'or aux mêmes Jeux",
      personnage: { nom: "Michael Phelps", role: "Nageur américain" },
      lieu: { nom: "Pékin", lat: 39.99, lng: 116.39, rayonKm: 400 },
      annee: 2008, margeErreur: 0,
      explication: "Aux Jeux de Pékin en 2008, Michael Phelps remporte huit médailles d'or. Il est le sportif le plus médaillé de l'histoire olympique."
    },
    {
      id: "bolt", theme: "Exploits et aventures", niveau: "facile",
      titre: "Le record du monde du 100 m en 9 secondes 58",
      titreFacile: "L'homme le plus rapide du monde court le 100 m en 9 secondes 58",
      personnage: { nom: "Usain Bolt", role: "Sprinteur jamaïcain" },
      lieu: { nom: "Berlin", lat: 52.515, lng: 13.239, rayonKm: 150 },
      annee: 2009, margeErreur: 1,
      explication: "Aux championnats du monde de Berlin en 2009, Usain Bolt court le 100 m en 9 s 58 : un record du monde toujours pas battu."
    },
    {
      id: "nadal", theme: "Tennis, vélo, boxe", niveau: "facile",
      titre: "Un 14e titre dans le même tournoi du Grand Chelem",
      titreFacile: "Le roi de la terre battue gagne son 14e Roland-Garros",
      personnage: { nom: "Rafael Nadal", role: "Joueur de tennis espagnol" },
      lieu: { nom: "Paris (Roland-Garros)", lat: 48.847, lng: 2.249, rayonKm: 100 },
      annee: 2022, margeErreur: 2,
      image: "Stade Roland-Garros",
      imageNom: "Le stade Roland-Garros",
      explication: "En 2022, Rafael Nadal gagne Roland-Garros pour la 14e fois. Aucun joueur n'a gagné aussi souvent un même tournoi du Grand Chelem."
    },
    {
      id: "marchand", theme: "Jeux olympiques", niveau: "facile",
      titre: "Un nageur français gagne quatre médailles d'or aux Jeux de Paris",
      titreFacile: "Un nageur français gagne 4 médailles d'or aux Jeux de Paris",
      personnage: { nom: "Léon Marchand", role: "Nageur français" },
      lieu: { nom: "Nanterre (Paris La Défense Arena)", lat: 48.896, lng: 2.229, rayonKm: 100 },
      annee: 2024, margeErreur: 0,
      explication: "Aux Jeux de Paris 2024, Léon Marchand remporte quatre titres olympiques individuels en natation, dans une piscine installée à Paris La Défense Arena."
    },
    {
      id: "dream-team", theme: "Jeux olympiques", niveau: "facile",
      titre: "La « Dream Team » du basket américain éblouit les Jeux",
      titreFacile: "La meilleure équipe de basket du monde joue aux Jeux olympiques",
      personnage: { nom: "Michael Jordan", role: "Basketteur américain" },
      lieu: { nom: "Barcelone", lat: 41.364, lng: 2.155, rayonKm: 200 },
      annee: 1992, margeErreur: 0,
      explication: "Aux Jeux de Barcelone en 1992, les stars de la NBA participent pour la première fois. La « Dream Team » de Michael Jordan et Magic Johnson remporte l'or en écrasant ses adversaires."
    },
    {
      id: "riner-2012", theme: "Jeux olympiques", niveau: "facile",
      titre: "Un judoka français géant devient champion olympique",
      titreFacile: "Le judoka français le plus célèbre gagne l'or olympique",
      personnage: { nom: "Teddy Riner", role: "Judoka français" },
      lieu: { nom: "Londres", lat: 51.507, lng: -0.128, rayonKm: 150 },
      annee: 2012, margeErreur: 0,
      explication: "Aux Jeux de Londres en 2012, Teddy Riner devient champion olympique des poids lourds. Il remporte d'autres titres olympiques, notamment à Paris en 2024."
    },
    {
      id: "biles", theme: "Jeux olympiques", niveau: "facile",
      titre: "Une gymnaste américaine gagne quatre médailles d'or",
      titreFacile: "Une gymnaste réussit des figures que personne d'autre n'arrive à faire",
      personnage: { nom: "Simone Biles", role: "Gymnaste américaine" },
      lieu: { nom: "Rio de Janeiro", lat: -22.912, lng: -43.23, rayonKm: 400 },
      annee: 2016, margeErreur: 0,
      explication: "Aux Jeux de Rio en 2016, Simone Biles remporte quatre médailles d'or. Plusieurs figures de gymnastique portent son nom tant elles sont difficiles."
    },
    {
      id: "mbappe-2018", theme: "Football", niveau: "facile",
      titre: "La France remporte sa deuxième Coupe du monde",
      titreFacile: "Les Bleus gagnent à nouveau la Coupe du monde",
      personnage: { nom: "Kylian Mbappé", role: "Footballeur français" },
      lieu: { nom: "Moscou (stade Loujniki)", lat: 55.716, lng: 37.554, rayonKm: 250 },
      annee: 2018, margeErreur: 0,
      image: "Stade Loujniki",
      imageNom: "Le stade Loujniki",
      explication: "Le 15 juillet 2018, la France bat la Croatie 4-2 en finale à Moscou. Kylian Mbappé, 19 ans, marque en finale, comme Pelé au même âge."
    },
    {
      id: "messi-2022", theme: "Football", niveau: "facile",
      titre: "Un génie argentin gagne enfin la Coupe du monde",
      titreFacile: "Un champion argentin gagne enfin la Coupe du monde",
      personnage: { nom: "Lionel Messi", role: "Footballeur argentin" },
      lieu: { nom: "Lusail (Qatar)", lat: 25.42, lng: 51.49, rayonKm: 300 },
      annee: 2022, margeErreur: 0,
      explication: "Le 18 décembre 2022, au Qatar, l'Argentine de Lionel Messi bat la France aux tirs au but après une finale folle (3-3). Messi remporte enfin la Coupe du monde."
    },
    {
      id: "kipchoge", theme: "Exploits et aventures", niveau: "moyen",
      titre: "Le premier marathon couru en moins de deux heures",
      personnage: { nom: "Eliud Kipchoge", role: "Marathonien kényan" },
      lieu: { nom: "Vienne (Autriche)", lat: 48.21, lng: 16.42, rayonKm: 150 },
      annee: 2019, margeErreur: 1,
      explication: "En 2019 à Vienne, Eliud Kipchoge court un marathon (42,195 km) en 1 h 59 min 40 s. Ce n'est pas un record officiel, mais aucun humain n'avait jamais couru aussi vite."
    },
    {
      id: "zatopek", theme: "Jeux olympiques", niveau: "difficile",
      titre: "Un coureur gagne le 5 000 m, le 10 000 m et le marathon aux mêmes Jeux",
      personnage: { nom: "Emil Zátopek", role: "Coureur tchécoslovaque" },
      lieu: { nom: "Helsinki", lat: 60.187, lng: 24.927, rayonKm: 200 },
      annee: 1952, margeErreur: 0,
      explication: "Aux Jeux d'Helsinki en 1952, Emil Zátopek gagne le 5 000 m, le 10 000 m et le marathon, qu'il courait pour la première fois. Un exploit jamais égalé."
    },
    {
      id: "bannister", theme: "Exploits et aventures", niveau: "difficile",
      titre: "Le premier homme à courir le mile en moins de 4 minutes",
      personnage: { nom: "Roger Bannister", role: "Athlète britannique, étudiant en médecine" },
      lieu: { nom: "Oxford", lat: 51.75, lng: -1.25, rayonKm: 100 },
      annee: 1954, margeErreur: 1,
      explication: "Le 6 mai 1954 à Oxford, Roger Bannister court le mile (1 609 m) en 3 min 59 s 4. On pensait cette barrière impossible à franchir."
    },
    {
      id: "maracanazo", theme: "Football", niveau: "difficile",
      titre: "Le pays organisateur perd la finale de sa Coupe du monde devant 200 000 spectateurs",
      personnage: { nom: "Alcides Ghiggia", role: "Footballeur uruguayen" },
      lieu: { nom: "Rio de Janeiro (Maracanã)", lat: -22.912, lng: -43.23, rayonKm: 300 },
      annee: 1950, margeErreur: 0,
      image: "Stade Maracanã",
      imageNom: "Le stade Maracanã",
      explication: "Le 16 juillet 1950, au Maracanã, Alcides Ghiggia marque le but de la victoire de l'Uruguay contre le Brésil. Ce « Maracanazo » reste un traumatisme au Brésil."
    },
    {
      id: "maradona", theme: "Football", niveau: "facile",
      titre: "Un Argentin marque un but de la main puis le « but du siècle » dans le même match",
      titreFacile: "Un footballeur argentin marque un but de la main, puis le plus beau but du siècle",
      personnage: { nom: "Diego Maradona", role: "Footballeur argentin" },
      lieu: { nom: "Mexico (stade Aztèque)", lat: 19.303, lng: -99.15, rayonKm: 400 },
      annee: 1986, margeErreur: 0,
      image: "Stade Aztèque",
      imageNom: "Le stade Aztèque",
      explication: "En quart de finale de la Coupe du monde 1986, Diego Maradona marque contre l'Angleterre un but de la main (« la main de Dieu »), puis un but extraordinaire en dribblant cinq joueurs. L'Argentine devient championne du monde."
    },
    {
      id: "senna", theme: "Exploits et aventures", niveau: "facile",
      titre: "Un pilote de Formule 1 gagne enfin le Grand Prix de son pays, malgré une boîte de vitesses cassée",
      titreFacile: "Un pilote de course gagne enfin la course de son pays",
      personnage: { nom: "Ayrton Senna", role: "Pilote brésilien" },
      lieu: { nom: "São Paulo (Interlagos)", lat: -23.7, lng: -46.7, rayonKm: 300 },
      annee: 1991, margeErreur: 1,
      explication: "En 1991, Ayrton Senna remporte enfin le Grand Prix du Brésil, en finissant la course bloqué en 6e vitesse. Triple champion du monde, il meurt en course en 1994."
    },
    {
      id: "sakai-1964", theme: "Jeux olympiques", niveau: "difficile",
      titre: "Un jeune homme né le jour de la bombe d'Hiroshima allume la flamme olympique",
      personnage: { nom: "Yoshinori Sakai", role: "Étudiant et athlète japonais" },
      lieu: { nom: "Tokyo", lat: 35.678, lng: 139.715, rayonKm: 300 },
      annee: 1964, margeErreur: 0,
      explication: "Aux Jeux de Tokyo en 1964, les premiers organisés en Asie, la flamme est allumée par Yoshinori Sakai, né à Hiroshima le 6 août 1945, jour de la bombe atomique : un symbole de paix et de reconstruction."
    },
    {
      id: "li-na", theme: "Tennis, vélo, boxe", niveau: "moyen",
      titre: "Une joueuse chinoise remporte un tournoi du Grand Chelem, une première pour l'Asie",
      personnage: { nom: "Li Na", role: "Joueuse de tennis chinoise", wiki: "Li Na (tennis)" },
      lieu: { nom: "Paris (Roland-Garros)", lat: 48.847, lng: 2.249, rayonKm: 100 },
      annee: 2011, margeErreur: 1,
      regions: ["asie", "europe"],
      explication: "En 2011, Li Na remporte Roland-Garros : c'est la première fois qu'un joueur ou une joueuse d'Asie gagne un tournoi du Grand Chelem en simple. Plus de 100 millions de Chinois regardent la finale."
    },
    {
      id: "tendulkar", theme: "Exploits et aventures", niveau: "moyen",
      titre: "Le « dieu du cricket » réussit sa 100e série de 100 points en match international",
      personnage: { nom: "Sachin Tendulkar", role: "Joueur de cricket indien" },
      lieu: { nom: "Dacca (Bangladesh)", lat: 23.8, lng: 90.37, rayonKm: 400 },
      annee: 2012, margeErreur: 1,
      explication: "En 2012, à Dacca, Sachin Tendulkar devient le premier joueur à marquer 100 « centuries » (séries de 100 points) en matchs internationaux. En Inde, le cricket est le sport roi."
    },
    {
      id: "bikila", theme: "Jeux olympiques", niveau: "facile",
      titre: "Un coureur éthiopien gagne le marathon olympique pieds nus",
      titreFacile: "Un coureur gagne le marathon des Jeux olympiques sans chaussures",
      personnage: { nom: "Abebe Bikila", role: "Marathonien éthiopien" },
      lieu: { nom: "Rome", lat: 41.89, lng: 12.49, rayonKm: 200 },
      annee: 1960, margeErreur: 0,
      regions: ["afrique", "europe"],
      explication: "Aux Jeux de Rome en 1960, Abebe Bikila gagne le marathon pieds nus. Il est le premier champion olympique d'Afrique noire, et gagne à nouveau en 1964."
    },
    {
      id: "rugby-1995", theme: "Exploits et aventures", niveau: "moyen",
      titre: "Un président noir remet la coupe du monde de rugby au capitaine blanc de son pays",
      personnage: { nom: "François Pienaar", role: "Capitaine de l'équipe sud-africaine de rugby" },
      lieu: { nom: "Johannesburg (stade Ellis Park)", lat: -26.2, lng: 28.06, rayonKm: 300 },
      annee: 1995, margeErreur: 0,
      image: "Ellis Park Stadium",
      imageNom: "Le stade Ellis Park",
      explication: "En 1995, l'Afrique du Sud gagne sa Coupe du monde de rugby. Nelson Mandela, portant le maillot des Springboks, remet la coupe au capitaine François Pienaar : un symbole de réconciliation après l'apartheid."
    },
    {
      id: "duke", theme: "Exploits et aventures", niveau: "facile",
      titre: "Un champion hawaïen fait découvrir le surf aux Australiens",
      titreFacile: "Un champion hawaïen apprend le surf aux Australiens",
      personnage: { nom: "Duke Kahanamoku", role: "Nageur et surfeur hawaïen" },
      lieu: { nom: "Sydney (plage de Freshwater)", lat: -33.78, lng: 151.29, rayonKm: 400 },
      annee: 1914, margeErreur: 1,
      image: "Surf",
      imageNom: "Le surf",
      explication: "En 1914, Duke Kahanamoku, champion olympique de natation, fait une démonstration de surf sur une plage de Sydney. Il fait connaître dans le monde ce sport inventé par les Polynésiens."
    },
    {
      id: "lomu", theme: "Exploits et aventures", niveau: "moyen",
      titre: "Un ailier néo-zélandais géant écrase tout sur son passage à la Coupe du monde de rugby",
      personnage: { nom: "Jonah Lomu", role: "Joueur de rugby néo-zélandais" },
      lieu: { nom: "Le Cap (Afrique du Sud)", lat: -33.92, lng: 18.42, rayonKm: 300 },
      annee: 1995, margeErreur: 0,
      regions: ["oceanie", "afrique"],
      explication: "En 1995, Jonah Lomu, 1,96 m et 120 kg, marque quatre essais en demi-finale contre l'Angleterre au Cap. Il est devenu la première star mondiale du rugby."
    },
    {
      id: "cathy-freeman", theme: "Jeux olympiques", niveau: "facile",
      titre: "Une athlète aborigène gagne le 400 m aux Jeux de son pays",
      titreFacile: "Une coureuse aborigène gagne l'or aux Jeux olympiques dans son pays",
      personnage: { nom: "Cathy Freeman", role: "Athlète aborigène australienne" },
      lieu: { nom: "Sydney", lat: -33.85, lng: 151.07, rayonKm: 400 },
      annee: 2000, margeErreur: 0,
      image: "Stadium Australia",
      imageNom: "Le stade olympique de Sydney",
      explication: "Aux Jeux de Sydney en 2000, Cathy Freeman, qui avait allumé la flamme, remporte le 400 m. Elle fait son tour d'honneur avec les drapeaux australien et aborigène."
    },
    {
      id: "serena-williams", theme: "Tennis, vélo, boxe", niveau: "facile",
      titre: "Une joueuse remporte son 23e tournoi du Grand Chelem… enceinte",
      titreFacile: "Une championne de tennis gagne un grand tournoi alors qu'elle attend un bébé",
      personnage: { nom: "Serena Williams", role: "Joueuse de tennis américaine" },
      lieu: { nom: "Melbourne", lat: -37.82, lng: 144.98, rayonKm: 400 },
      annee: 2017, margeErreur: 0,
      explication: "En 2017, Serena Williams gagne l'Open d'Australie, son 23e titre du Grand Chelem, alors qu'elle est enceinte de deux mois. Un record pour l'époque moderne du tennis."
    }
  ]
};

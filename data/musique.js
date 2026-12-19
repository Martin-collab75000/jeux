// Thème « Musique ». Chaque événement relie un PERSONNAGE, un LIEU et une DATE.
const PACK_MUSIQUE = {
  id: "musique",
  titre: "Musique",
  description: "Compositeurs, chanteurs et musiques du monde entier.",
  icone: "🎵",
  evenements: [
    {
      id: "mozart", theme: "Musique classique", niveau: "facile",
      titre: "Un enfant prodige de 6 ans joue du clavecin devant l'impératrice",
      titreFacile: "Un enfant de 6 ans joue de la musique devant l'impératrice",
      personnage: { nom: "Wolfgang Amadeus Mozart", role: "Compositeur autrichien" },
      lieu: { nom: "Vienne (château de Schönbrunn)", lat: 48.185, lng: 16.312, rayonKm: 150 },
      annee: 1762, margeErreur: 2,
      explication: "En 1762, Mozart, 6 ans, joue au château de Schönbrunn devant l'impératrice Marie-Thérèse. Il composera plus de 600 œuvres avant sa mort, à 35 ans."
    },
    {
      id: "beethoven", theme: "Musique classique", niveau: "moyen",
      titre: "Un compositeur devenu sourd crée une symphonie avec l'« Hymne à la joie »",
      personnage: { nom: "Ludwig van Beethoven", role: "Compositeur allemand" },
      lieu: { nom: "Vienne (Autriche)", lat: 48.208, lng: 16.373, rayonKm: 150 },
      annee: 1824, margeErreur: 1,
      explication: "En 1824, à Vienne, Beethoven, presque totalement sourd, fait jouer sa 9e symphonie. Son « Hymne à la joie » est aujourd'hui l'hymne de l'Union européenne."
    },
    {
      id: "piaf", theme: "Musiques du monde", niveau: "moyen",
      titre: "Une chanteuse française écrit « La Vie en rose »",
      personnage: { nom: "Édith Piaf", role: "Chanteuse française" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 100 },
      annee: 1945, margeErreur: 2,
      explication: "En 1945, Édith Piaf écrit les paroles de « La Vie en rose ». La chanson devient un succès mondial et un symbole de la chanson française."
    },
    {
      id: "jobim", theme: "Musiques du monde", niveau: "moyen",
      titre: "Une chanson sur une jeune fille d'une plage de Rio fait connaître la bossa nova",
      personnage: { nom: "Antônio Carlos Jobim", role: "Compositeur brésilien" },
      lieu: { nom: "Rio de Janeiro (Ipanema)", lat: -22.98, lng: -43.2, rayonKm: 300 },
      annee: 1962, margeErreur: 1,
      explication: "En 1962, Antônio Carlos Jobim compose « La Fille d'Ipanema ». Cette chanson fait connaître la bossa nova, musique brésilienne, dans le monde entier."
    },
    {
      id: "beatles", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Quatre garçons de Liverpool déclenchent la folie à la télévision américaine",
      personnage: { nom: "John Lennon", role: "Chanteur et guitariste des Beatles" },
      lieu: { nom: "New York", lat: 40.763, lng: -73.983, rayonKm: 300 },
      annee: 1964, margeErreur: 1,
      image: "The Beatles",
      imageNom: "Les Beatles",
      explication: "En février 1964, les Beatles passent à la télévision à New York devant 73 millions de spectateurs. C'est le début de la « Beatlemania » aux États-Unis."
    },
    {
      id: "vivaldi", theme: "Musique classique", niveau: "moyen",
      titre: "Un violoniste vénitien publie quatre concertos qui racontent les saisons",
      personnage: { nom: "Antonio Vivaldi", role: "Compositeur et violoniste italien" },
      lieu: { nom: "Venise", lat: 45.44, lng: 12.33, rayonKm: 200 },
      annee: 1725, margeErreur: 2,
      image: "Les Quatre Saisons",
      imageNom: "Les Quatre Saisons",
      explication: "En 1725, Antonio Vivaldi publie « Les Quatre Saisons », quatre concertos pour violon qui imitent le chant des oiseaux, l'orage ou le froid de l'hiver."
    },
    {
      id: "bach", theme: "Musique classique", niveau: "difficile",
      titre: "Un organiste fait jouer une immense « Passion » dans l'église où il travaille",
      personnage: { nom: "Jean-Sébastien Bach", role: "Compositeur et organiste allemand" },
      lieu: { nom: "Leipzig (Allemagne)", lat: 51.34, lng: 12.37, rayonKm: 200 },
      annee: 1727, margeErreur: 2,
      image: "Passion selon saint Matthieu",
      imageNom: "La Passion selon saint Matthieu",
      explication: "En 1727, à l'église Saint-Thomas de Leipzig, Jean-Sébastien Bach fait jouer sa « Passion selon saint Matthieu ». Oubliée après sa mort, sa musique est redécouverte au XIXe siècle."
    },
    {
      id: "casse-noisette", theme: "Musique classique", niveau: "facile",
      titre: "Un ballet de Noël où un jouet prend vie et combat le roi des souris",
      titreFacile: "Un ballet de Noël avec un jouet qui prend vie",
      personnage: { nom: "Piotr Ilitch Tchaïkovski", role: "Compositeur russe" },
      lieu: { nom: "Saint-Pétersbourg", lat: 59.93, lng: 30.31, rayonKm: 200 },
      annee: 1892, margeErreur: 1,
      image: "Casse-Noisette",
      imageNom: "Le ballet Casse-Noisette",
      explication: "En 1892, le ballet « Casse-Noisette » de Tchaïkovski est créé à Saint-Pétersbourg. Sa « Danse de la fée Dragée » est l'une des musiques les plus jouées à Noël."
    },
    {
      id: "gardel", theme: "Musiques du monde", niveau: "moyen",
      titre: "Un chanteur fait du tango une chanson triste qui conquiert le monde",
      personnage: { nom: "Carlos Gardel", role: "Chanteur de tango" },
      lieu: { nom: "Buenos Aires", lat: -34.6, lng: -58.38, rayonKm: 300 },
      annee: 1917, margeErreur: 2,
      explication: "En 1917, Carlos Gardel enregistre « Mi noche triste » à Buenos Aires : le tango devient une chanson. Il devient la plus grande star d'Amérique latine avant de mourir dans un accident d'avion en 1935."
    },
    {
      id: "louis-armstrong", theme: "Musiques du monde", niveau: "moyen",
      titre: "Un trompettiste né à La Nouvelle-Orléans enregistre les premiers grands disques de jazz",
      personnage: { nom: "Louis Armstrong", role: "Trompettiste et chanteur de jazz" },
      lieu: { nom: "Chicago", lat: 41.88, lng: -87.63, rayonKm: 300 },
      annee: 1925, margeErreur: 2,
      explication: "En 1925, Louis Armstrong enregistre à Chicago avec son groupe, les Hot Five. Né à La Nouvelle-Orléans, berceau du jazz, il fait de ses solos de trompette un art."
    },
    {
      id: "oum-kalthoum", theme: "Musiques du monde", niveau: "moyen",
      titre: "Une chanteuse captive tout le monde arabe lors de concerts de plusieurs heures",
      personnage: { nom: "Oum Kalthoum", role: "Chanteuse égyptienne" },
      lieu: { nom: "Le Caire", lat: 30.04, lng: 31.24, rayonKm: 300 },
      annee: 1964, margeErreur: 2,
      explication: "En 1964, Oum Kalthoum chante « Enta Omri » au Caire. Ses concerts, diffusés à la radio le premier jeudi du mois, arrêtaient la vie dans tout le monde arabe."
    },
    {
      id: "makeba", theme: "Musiques du monde", niveau: "difficile",
      titre: "Une chanteuse sud-africaine dénonce l'apartheid devant les Nations unies",
      personnage: { nom: "Miriam Makeba", role: "Chanteuse sud-africaine, « Mama Africa »" },
      lieu: { nom: "New York (siège de l'ONU)", lat: 40.749, lng: -73.968, rayonKm: 300 },
      annee: 1963, margeErreur: 1,
      regions: ["afrique", "amerique-nord"],
      explication: "En 1963, Miriam Makeba témoigne contre l'apartheid devant l'ONU. Son pays lui retire sa nationalité : elle ne rentre en Afrique du Sud qu'en 1990, à la libération de Mandela."
    },
    {
      id: "fela", theme: "Musiques du monde", niveau: "moyen",
      titre: "Un musicien invente l'afrobeat et défie la dictature militaire de son pays",
      personnage: { nom: "Fela Kuti", role: "Musicien nigérian" },
      lieu: { nom: "Lagos (Nigeria)", lat: 6.52, lng: 3.38, rayonKm: 300 },
      annee: 1976, margeErreur: 2,
      explication: "En 1976, Fela Kuti sort « Zombie », qui se moque des soldats du régime. Mélange de jazz, de funk et de rythmes yoruba, son afrobeat inspire encore la musique africaine."
    },
    {
      id: "marley", theme: "Musiques du monde", niveau: "facile",
      titre: "Une star du reggae réunit sur scène deux chefs politiques rivaux",
      titreFacile: "Un chanteur de reggae fait se serrer la main à deux ennemis pendant un concert",
      personnage: { nom: "Bob Marley", role: "Chanteur de reggae jamaïcain" },
      lieu: { nom: "Kingston (Jamaïque)", lat: 18.0, lng: -76.79, rayonKm: 300 },
      annee: 1978, margeErreur: 0,
      explication: "Le 22 avril 1978, au « One Love Peace Concert » de Kingston, Bob Marley fait monter sur scène deux chefs politiques ennemis et leur fait se serrer la main. Le reggae devient un message de paix mondial."
    },
    {
      id: "youssou", theme: "Musiques du monde", niveau: "moyen",
      titre: "Un chanteur sénégalais fait connaître le mbalax dans le monde entier",
      personnage: { nom: "Youssou N'Dour", role: "Chanteur sénégalais" },
      lieu: { nom: "Dakar (Sénégal)", lat: 14.69, lng: -17.44, rayonKm: 300 },
      annee: 1994, margeErreur: 2,
      explication: "En 1994, Youssou N'Dour chante « 7 Seconds » avec Neneh Cherry : un succès mondial. Il a fait connaître le mbalax, la musique populaire du Sénégal."
    },
    {
      id: "magic-system", theme: "Musiques du monde", niveau: "facile",
      titre: "Une chanson ivoirienne sur un « gaou » fait danser l'Afrique et la France",
      titreFacile: "Un groupe ivoirien fait danser tout le monde avec « Premier Gaou »",
      personnage: { nom: "A'salfo", role: "Chanteur du groupe Magic System" },
      lieu: { nom: "Abidjan (Côte d'Ivoire)", lat: 5.32, lng: -4.02, rayonKm: 300 },
      annee: 2000, margeErreur: 2,
      explication: "En 2000, le groupe ivoirien Magic System, mené par A'salfo, sort « Premier Gaou ». Le zouglou, musique d'Abidjan, devient connu en Afrique et en Europe."
    },
    {
      id: "elvis", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Un jeune chanteur du Sud des États-Unis devient le « roi du rock » avec son premier grand tube",
      personnage: { nom: "Elvis Presley", role: "Chanteur américain" },
      lieu: { nom: "Memphis (Tennessee)", lat: 35.15, lng: -90.05, rayonKm: 300 },
      annee: 1956, margeErreur: 1,
      explication: "En 1956, Elvis Presley, de Memphis, triomphe avec « Heartbreak Hotel ». Sa façon de danser choque les adultes et enthousiasme les jeunes : le rock'n'roll explose."
    },
    {
      id: "hendrix", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Un guitariste joue l'hymne américain à la guitare électrique dans un festival géant",
      personnage: { nom: "Jimi Hendrix", role: "Guitariste américain" },
      lieu: { nom: "Bethel (festival de Woodstock)", lat: 41.7, lng: -74.88, rayonKm: 300 },
      annee: 1969, margeErreur: 0,
      image: "Festival de Woodstock",
      imageNom: "Le festival de Woodstock",
      explication: "En août 1969, au festival de Woodstock, 400 000 jeunes écoutent rock et folk. Jimi Hendrix y joue l'hymne américain en imitant le bruit des bombes, pour dénoncer la guerre du Vietnam."
    },
    {
      id: "kool-herc", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Une fête dans un immeuble de New York donne naissance au hip-hop",
      personnage: { nom: "DJ Kool Herc", role: "DJ jamaïcain-américain" },
      lieu: { nom: "New York (le Bronx)", lat: 40.85, lng: -73.92, rayonKm: 300 },
      annee: 1973, margeErreur: 1,
      image: "1520 Sedgwick Avenue",
      imageNom: "L'immeuble du 1520 Sedgwick Avenue (Bronx)",
      explication: "Le 11 août 1973, dans le Bronx, DJ Kool Herc fait danser une fête en répétant les passages rythmés des disques. On considère ce jour comme la naissance du hip-hop."
    },
    {
      id: "thriller", theme: "Pop, rock et rap", niveau: "facile",
      titre: "Un chanteur sort l'album le plus vendu de l'histoire, avec un clip de zombies",
      titreFacile: "Le chanteur qui danse le « moonwalk » sort l'album le plus vendu de l'histoire",
      personnage: { nom: "Michael Jackson", role: "Chanteur américain" },
      lieu: { nom: "Los Angeles", lat: 34.05, lng: -118.24, rayonKm: 300 },
      annee: 1982, margeErreur: 1,
      explication: "En 1982, Michael Jackson sort « Thriller », l'album le plus vendu de tous les temps. En 1983, il présente son célèbre pas de danse, le « moonwalk »."
    },
    {
      id: "celine-dion", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Une jeune Québécoise gagne l'Eurovision en chantant pour la Suisse",
      personnage: { nom: "Céline Dion", role: "Chanteuse québécoise" },
      lieu: { nom: "Dublin (Irlande)", lat: 53.35, lng: -6.26, rayonKm: 200 },
      annee: 1988, margeErreur: 1,
      regions: ["europe", "amerique-nord"],
      explication: "En 1988, à Dublin, Céline Dion remporte l'Eurovision pour la Suisse avec « Ne partez pas sans moi ». Elle devient ensuite l'une des chanteuses les plus vendues au monde."
    },
    {
      id: "stromae", theme: "Pop, rock et rap", niveau: "facile",
      titre: "Un chanteur belge fait danser l'Europe sur une chanson pourtant triste",
      titreFacile: "Un chanteur belge fait danser tout le monde avec « Alors on danse »",
      personnage: { nom: "Stromae", role: "Chanteur belge" },
      lieu: { nom: "Bruxelles", lat: 50.85, lng: 4.35, rayonKm: 100 },
      annee: 2009, margeErreur: 1,
      explication: "En 2009, Stromae sort « Alors on danse », numéro un dans de nombreux pays. Sous son air dansant, la chanson parle des soucis de la vie quotidienne."
    },
    {
      id: "psy", theme: "Pop, rock et rap", niveau: "facile",
      titre: "Une danse de cheval au galop devient la vidéo la plus vue sur Internet",
      titreFacile: "Un chanteur coréen danse comme un cheval et bat tous les records sur Internet",
      personnage: { nom: "Psy", role: "Chanteur sud-coréen", wiki: "Psy (chanteur)" },
      lieu: { nom: "Séoul (quartier de Gangnam)", lat: 37.5, lng: 127.03, rayonKm: 300 },
      annee: 2012, margeErreur: 0,
      image: "Gangnam Style",
      imageNom: "Gangnam Style",
      explication: "En 2012, « Gangnam Style » du Coréen Psy devient la première vidéo à dépasser un milliard de vues sur YouTube. La K-pop devient un phénomène mondial."
    },
    {
      id: "lorde", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Une adolescente néo-zélandaise de 16 ans atteint la première place des ventes aux États-Unis",
      personnage: { nom: "Lorde", role: "Chanteuse néo-zélandaise", wiki: "Lorde" },
      lieu: { nom: "Auckland (Nouvelle-Zélande)", lat: -36.85, lng: 174.76, rayonKm: 400 },
      annee: 2013, margeErreur: 0,
      explication: "En 2013, Lorde, 16 ans, originaire d'Auckland, est numéro un aux États-Unis avec « Royals ». Elle est la plus jeune artiste à y arriver depuis 1987."
    },
    {
      id: "marseillaise", theme: "Musique classique", niveau: "facile",
      titre: "Un officier compose en une nuit un chant de guerre qui deviendra un hymne national",
      titreFacile: "Un officier compose en une nuit le futur hymne de la France",
      personnage: { nom: "Rouget de Lisle", role: "Officier du génie et compositeur" },
      lieu: { nom: "Strasbourg", lat: 48.58, lng: 7.75, rayonKm: 150 },
      annee: 1792, margeErreur: 0,
      image: "La Marseillaise",
      imageNom: "La Marseillaise",
      explication: "Dans la nuit du 25 au 26 avril 1792, à Strasbourg, Rouget de Lisle compose le « Chant de guerre pour l'armée du Rhin ». Chanté par des volontaires marseillais à Paris, il devient « La Marseillaise »."
    },
    {
      id: "live-aid", theme: "Pop, rock et rap", niveau: "facile",
      titre: "Un concert géant retransmis dans le monde entier récolte de l'argent contre la famine",
      titreFacile: "Un chanteur fait chanter tout un stade lors d'un concert géant contre la famine",
      personnage: { nom: "Freddie Mercury", role: "Chanteur du groupe Queen" },
      lieu: { nom: "Londres (stade de Wembley)", lat: 51.556, lng: -0.28, rayonKm: 150 },
      annee: 1985, margeErreur: 0,
      image: "Live Aid",
      imageNom: "Le concert Live Aid",
      explication: "Le 13 juillet 1985, le Live Aid réunit des stars à Londres et à Philadelphie pour lutter contre la famine en Éthiopie. Le concert de Queen, mené par Freddie Mercury, reste légendaire."
    },
    {
      id: "waka-waka", theme: "Musiques du monde", niveau: "facile",
      titre: "La chanson officielle de la première Coupe du monde de football en Afrique",
      titreFacile: "Une chanteuse fait danser le monde entier pour la Coupe du monde en Afrique",
      personnage: { nom: "Shakira", role: "Chanteuse colombienne" },
      lieu: { nom: "Johannesburg (Afrique du Sud)", lat: -26.2, lng: 28.05, rayonKm: 300 },
      annee: 2010, margeErreur: 0,
      regions: ["afrique", "amerique-latine"],
      explication: "En 2010, Shakira chante « Waka Waka (This Time for Africa) » avec le groupe sud-africain Freshlyground, pour la première Coupe du monde organisée en Afrique."
    },
    {
      id: "billie-holiday", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Une chanteuse de jazz chante une chanson contre le lynchage des Noirs",
      personnage: { nom: "Billie Holiday", role: "Chanteuse de jazz américaine" },
      lieu: { nom: "New York", lat: 40.73, lng: -74.0, rayonKm: 300 },
      annee: 1939, margeErreur: 0,
      explication: "En 1939, à New York, Billie Holiday enregistre « Strange Fruit », qui dénonce le lynchage des Afro-Américains dans le Sud. C'est l'une des premières grandes chansons engagées."
    },
    {
      id: "fete-musique", theme: "Pop, rock et rap", niveau: "facile",
      titre: "Le jour le plus long de l'année, tout le monde est invité à jouer de la musique dans la rue",
      personnage: { nom: "Jack Lang", role: "Ministre français de la Culture" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 200 },
      annee: 1982, margeErreur: 0,
      explication: "Le 21 juin 1982, la première Fête de la musique est organisée en France par le ministre Jack Lang. Elle est aujourd'hui célébrée dans plus de 120 pays."
    },
    {
      id: "bts", theme: "Pop, rock et rap", niveau: "facile",
      titre: "Un groupe de K-pop atteint pour la première fois la 1re place des ventes de singles aux États-Unis",
      personnage: { nom: "RM", role: "Chef du groupe BTS" },
      lieu: { nom: "Séoul", lat: 37.566, lng: 126.978, rayonKm: 300 },
      annee: 2020, margeErreur: 0,
      regions: ["asie"],
      explication: "En 2020, « Dynamite » du groupe sud-coréen BTS devient numéro 1 du classement américain. C'est une première pour un groupe de K-pop, devenue une musique écoutée dans le monde entier."
    },
    {
      id: "danube-bleu", theme: "Musique classique", niveau: "moyen",
      titre: "Un compositeur surnommé « le roi de la valse » écrit une valse en l'honneur d'un grand fleuve",
      personnage: { nom: "Johann Strauss fils", role: "Compositeur autrichien" },
      lieu: { nom: "Vienne", lat: 48.208, lng: 16.373, rayonKm: 200 },
      annee: 1867, margeErreur: 1,
      explication: "En 1867, à Vienne, Johann Strauss fils crée « Le Beau Danube bleu ». Cette valse est jouée chaque 1er janvier lors du célèbre concert du Nouvel An de Vienne."
    },
    {
      id: "bolero", theme: "Musique classique", niveau: "moyen",
      titre: "Un compositeur crée un ballet où la même mélodie se répète de plus en plus fort pendant quinze minutes",
      personnage: { nom: "Maurice Ravel", role: "Compositeur français" },
      lieu: { nom: "Paris (Opéra Garnier)", lat: 48.872, lng: 2.332, rayonKm: 200 },
      annee: 1928, margeErreur: 0,
      explication: "En 1928, le « Boléro » de Maurice Ravel est créé à l'Opéra de Paris pour la danseuse Ida Rubinstein. Un simple rythme de caisse claire et une mélodie répétée : c'est l'une des œuvres les plus jouées au monde."
    },
    {
      id: "daft-punk", theme: "Pop, rock et rap", niveau: "moyen",
      titre: "Un duo français de musique électronique, bientôt casqué comme des robots, sort son premier album",
      personnage: { nom: "Thomas Bangalter", role: "Musicien du duo Daft Punk" },
      lieu: { nom: "Paris", lat: 48.857, lng: 2.352, rayonKm: 200 },
      annee: 1997, margeErreur: 0,
      explication: "En 1997, Daft Punk (Thomas Bangalter et Guy-Manuel de Homem-Christo) sort « Homework », enregistré dans une chambre à Paris. La musique électronique française, la « French Touch », conquiert le monde."
    },
    {
      id: "guido-arezzo", theme: "Musique classique", niveau: "difficile",
      titre: "Un moine invente une méthode pour apprendre les chants plus vite et donne leur nom aux notes : ut, ré, mi…",
      personnage: { nom: "Guido d'Arezzo", role: "Moine et professeur de musique" },
      lieu: { nom: "Arezzo (Toscane)", lat: 43.463, lng: 11.88, rayonKm: 200 },
      annee: 1025, margeErreur: 15,
      explication: "Vers 1025, Guido d'Arezzo nomme les notes avec les premières syllabes d'un chant latin : ut, ré, mi, fa, sol, la. Il améliore aussi la portée, les lignes sur lesquelles on écrit la musique."
    },
    {
      id: "aida", theme: "Musique classique", niveau: "difficile",
      titre: "Un opéra sur une princesse éthiopienne captive est créé dans le nouvel opéra d'une capitale africaine",
      personnage: { nom: "Giuseppe Verdi", role: "Compositeur italien" },
      lieu: { nom: "Le Caire", lat: 30.05, lng: 31.247, rayonKm: 300 },
      annee: 1871, margeErreur: 0,
      regions: ["afrique","europe"],
      explication: "En 1871, « Aïda » de Giuseppe Verdi est créé à l'Opéra du Caire, commandé par le khédive d'Égypte. L'histoire se passe dans l'Égypte des pharaons."
    },
    {
      id: "gershwin", theme: "Musique classique", niveau: "difficile",
      titre: "Un jeune compositeur mélange jazz et musique classique dans une œuvre qui commence par un glissando de clarinette",
      personnage: { nom: "George Gershwin", role: "Compositeur américain" },
      lieu: { nom: "New York", lat: 40.73, lng: -74, rayonKm: 300 },
      annee: 1924, margeErreur: 0,
      explication: "En 1924, à New York, George Gershwin joue au piano sa « Rhapsody in Blue » lors d'un concert intitulé « Une expérience de musique moderne ». Le jazz entre dans les salles de concert."
    }
  ]
};

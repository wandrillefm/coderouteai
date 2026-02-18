import { Question, Theme } from "../types";

// Base URL pour Unsplash avec paramètres d'optimisation
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const STATIC_QUESTIONS: Question[] = [
  // --- CIRCULATION ---
  {
    id: "circ-1",
    theme: Theme.CIRCULATION,
    scenario: "Intersection avec un panneau Stop.",
    imageUrl: u("1585860361226-c56dc430589d"), // Panneau STOP clair
    questionText: "À cette intersection, je dois :",
    options: ["Ralentir et passer si personne n'arrive", "Marquer un arrêt absolu à la ligne", "Marquer un arrêt uniquement si une voiture arrive", "Klaxonner et passer"],
    correctOptions: [1],
    explanation: "Le panneau STOP impose un arrêt absolu à la limite de la chaussée abordée, même si la route est déserte.",
    difficulty: "facile"
  },
  {
    id: "circ-2",
    theme: Theme.CIRCULATION,
    scenario: "Route de campagne avec ligne continue.",
    imageUrl: u("1494783367193-149034c05e8f"), // Route avec ligne continue bien visible
    questionText: "Je peux dépasser le véhicule lent devant moi ?",
    options: ["Oui, car il roule très lentement", "Non, la ligne est continue", "Oui, si j'ai une bonne visibilité", "Non, sauf s'il me fait signe"],
    correctOptions: [1],
    explanation: "Il est strictement interdit de franchir ou de chevaucher une ligne continue, même pour dépasser un véhicule lent (sauf cyclistes/cavaliers sous conditions, mais ici la règle générale prime).",
    difficulty: "facile"
  },
  {
    id: "circ-3",
    theme: Theme.CIRCULATION,
    scenario: "Entrée d'autoroute, panneau 130.",
    imageUrl: u("1625218827331-f470ff773b4e"), // Autoroute
    questionText: "Sur cette autoroute, par temps sec, la vitesse est limitée à :",
    options: ["110 km/h", "120 km/h", "130 km/h", "100 km/h"],
    correctOptions: [2],
    explanation: "La vitesse maximale autorisée sur autoroute par temps sec est de 130 km/h (110 km/h par temps de pluie ou pour les permis probatoires).",
    difficulty: "facile"
  },
  {
    id: "circ-4",
    theme: Theme.CIRCULATION,
    scenario: "Feu tricolore passant à l'orange.",
    imageUrl: u("1606771120038-782c5f11100f"), // Feu tricolore
    questionText: "Le feu passe au jaune. Je suis proche du feu et personne ne me suit de près.",
    options: ["J'accélère pour passer vite", "Je m'arrête", "Je passe avec prudence", "Je klaxonne"],
    correctOptions: [1],
    explanation: "Le feu jaune impose l'arrêt, sauf si cet arrêt ne peut pas se faire dans des conditions de sécurité suffisantes (véhicule collé derrière). Ici, personne ne suit, je m'arrête.",
    difficulty: "moyen"
  },

  // --- CONDUCTEUR ---
  {
    id: "cond-1",
    theme: Theme.CONDUCTEUR,
    scenario: "Conducteur qui baille au volant.",
    imageUrl: u("1469395246193-4a1c5d636595"), // Conducteur fatigué / Route floue nuit
    questionText: "Je ressens des picotements dans les yeux et je baille. Je devrais :",
    options: ["Ouvrir la fenêtre et monter le son de la radio", "M'arrêter dès que possible pour faire une pause", "Boire un café en roulant", "Accélérer pour arriver plus vite"],
    correctOptions: [1],
    explanation: "Ce sont les premiers signes de fatigue. La seule solution efficace est de s'arrêter pour faire une pause d'au moins 15-20 minutes.",
    difficulty: "facile"
  },
  {
    id: "cond-2",
    theme: Theme.CONDUCTEUR,
    scenario: "Verre d'alcool sur une table.",
    imageUrl: u("1510936111840-65e151ad71bb"), // Verres d'alcool
    questionText: "En permis probatoire, le taux d'alcoolémie limite est de :",
    options: ["0,5 g/l de sang", "0,2 g/l de sang", "0,8 g/l de sang", "1,0 g/l de sang"],
    correctOptions: [1],
    explanation: "Pour les jeunes conducteurs (permis probatoire), la limite est de 0,2 g/l, ce qui correspond concrètement à 0 verre d'alcool toléré.",
    difficulty: "moyen"
  },
  {
    id: "cond-3",
    theme: Theme.CONDUCTEUR,
    scenario: "Smartphone au volant.",
    imageUrl: u("1512428559087-cacfcd3c85dc"), // Smartphone en voiture
    questionText: "Lire un SMS au volant multiplie le risque d'accident par :",
    options: ["2", "10", "23", "5"],
    correctOptions: [2],
    explanation: "Quitter la route des yeux pour lire un message multiplie le risque d'accident par au moins 23.",
    difficulty: "difficile"
  },

  // --- ROUTE ---
  {
    id: "route-1",
    theme: Theme.ROUTE,
    scenario: "Route sous une forte pluie.",
    imageUrl: u("1515166317869-9726b54199ea"), // Pluie pare-brise
    questionText: "Il pleut fortement. Ma distance de freinage est :",
    options: ["Identique à celle sur sol sec", "Multipliée par 2", "Multipliée par 3", "Divisée par 2"],
    correctOptions: [1],
    explanation: "Sur chaussée mouillée, l'adhérence est réduite et la distance de freinage est multipliée par 2.",
    difficulty: "moyen"
  },
  {
    id: "route-2",
    theme: Theme.ROUTE,
    scenario: "Conduite de nuit sur route non éclairée.",
    imageUrl: u("1519500099198-fd81846b8f03"), // Route nuit
    questionText: "Je croise un autre véhicule la nuit. Je dois utiliser :",
    options: ["Mes feux de route", "Mes feux de croisement", "Mes feux de position seuls", "Mes feux de brouillard arrière"],
    correctOptions: [1],
    explanation: "Pour ne pas éblouir les autres usagers, je dois passer en feux de croisement (codes) dès que je croise ou suis un autre véhicule.",
    difficulty: "facile"
  },
  {
    id: "route-3",
    theme: Theme.ROUTE,
    scenario: "Tunnel.",
    imageUrl: u("1519409831525-45279641773a"), // Tunnel
    questionText: "J'entre dans un tunnel éclairé. L'allumage des feux est :",
    options: ["Facultatif car c'est éclairé", "Obligatoire (feux de croisement)", "Obligatoire (feux de route)", "Interdit"],
    correctOptions: [1],
    explanation: "Dans un tunnel, même éclairé, l'allumage des feux de croisement est obligatoire pour voir et être vu.",
    difficulty: "moyen"
  },

  // --- USAGERS ---
  {
    id: "usagers-1",
    theme: Theme.USAGERS,
    scenario: "Piéton attendant au passage piéton.",
    imageUrl: u("1563820257008-01314952c421"), // Passage piéton
    questionText: "Ce piéton attend pour traverser. Je dois :",
    options: ["Passer en ralentissant", "M'arrêter pour le laisser passer", "Lui faire signe de ne pas traverser", "Klaxonner pour l'avertir"],
    correctOptions: [1],
    explanation: "Dès qu'un piéton manifeste l'intention de traverser (se tient près du bord, regarde), il est prioritaire. Je dois m'arrêter.",
    difficulty: "facile"
  },
  {
    id: "usagers-2",
    theme: Theme.USAGERS,
    scenario: "Cycliste sur le bord de la route en campagne.",
    imageUrl: u("1558487214-5d82098d63a1"), // Cycliste
    questionText: "Je dépasse ce cycliste hors agglomération. Je laisse un écart latéral d'au moins :",
    options: ["1 mètre", "1,50 mètre", "2 mètres", "0,50 mètre"],
    correctOptions: [1],
    explanation: "Hors agglomération, l'écart latéral de sécurité pour dépasser un deux-roues ou un piéton est de 1,50 m minimum (1 m en ville).",
    difficulty: "moyen"
  },
  {
    id: "usagers-3",
    theme: Theme.USAGERS,
    scenario: "Bus en ville.",
    imageUrl: u("1570125909232-eb263c188f7e"), // Bus
    questionText: "En agglomération, ce bus a mis son clignotant gauche pour quitter l'arrêt. Je dois :",
    options: ["Accélérer pour passer avant lui", "Lui céder le passage", "Klaxonner", "Passer, il n'est pas prioritaire"],
    correctOptions: [1],
    explanation: "En agglomération, les bus quittant leur arrêt sont prioritaires. Je dois ralentir et leur céder le passage.",
    difficulty: "moyen"
  },

  // --- DIVERS ---
  {
    id: "divers-1",
    theme: Theme.DIVERS,
    scenario: "Contrôle de police.",
    imageUrl: u("1563229562-671c045b4122"), // Gyrophare police
    questionText: "Lors d'un contrôle, je dois présenter :",
    options: ["Le permis et la carte grise uniquement", "Le permis, la carte grise et l'attestation d'assurance", "Juste ma carte d'identité", "Une photocopie du permis suffit"],
    correctOptions: [1],
    explanation: "Je dois présenter les originaux du permis de conduire, du certificat d'immatriculation (carte grise) et l'attestation d'assurance.",
    difficulty: "facile"
  },
  {
    id: "divers-2",
    theme: Theme.DIVERS,
    scenario: "Ceinture de sécurité.",
    imageUrl: u("1533614767277-285627a149cb"), // Ceinture
    questionText: "Le défaut de port de la ceinture de sécurité entraîne une perte de :",
    options: ["1 point", "2 points", "3 points", "4 points"],
    correctOptions: [2],
    explanation: "Le non-port de la ceinture de sécurité est sanctionné par une amende et un retrait de 3 points sur le permis.",
    difficulty: "moyen"
  },

  // --- PREMIERS SECOURS ---
  {
    id: "secours-1",
    theme: Theme.PREMIERS_SECOURS,
    scenario: "Accident de voiture.",
    imageUrl: u("1569436064777-a3a198547430"), // Accident / Urgence
    questionText: "J'arrive le premier sur un accident. L'ordre des actions est :",
    options: ["Alerter - Protéger - Secourir", "Secourir - Alerter - Protéger", "Protéger - Alerter - Secourir", "Alerter - Secourir - Protéger"],
    correctOptions: [2],
    explanation: "La règle P.A.S. : Protéger (éviter le sur-accident), Alerter (les secours), Secourir (les victimes).",
    difficulty: "facile"
  },
  {
    id: "secours-2",
    theme: Theme.PREMIERS_SECOURS,
    scenario: "Motard.",
    imageUrl: u("1558981403-c5f9899a28bc"), // Motard
    questionText: "Un motard est blessé à terre et inconscient. Je dois :",
    options: ["Lui retirer son casque immédiatement", "Ne surtout pas retirer son casque", "Le relever pour qu'il marche", "Lui donner à boire"],
    correctOptions: [1],
    explanation: "Il ne faut jamais retirer le casque d'un motard blessé (risque d'aggraver des lésions vertébrales), sauf si on est un secouriste formé et que c'est indispensable pour la respiration.",
    difficulty: "moyen"
  },

  // --- VEHICULE ---
  {
    id: "vehic-1",
    theme: Theme.VEHICULE_INSTALLATION,
    scenario: "Rétroviseur extérieur voiture.",
    imageUrl: u("1628189498226-06103688126e"), // Rétro
    questionText: "Je règle mes rétroviseurs extérieurs :",
    options: ["Avant de régler mon siège", "Après avoir réglé mon siège", "En roulant", "N'importe quand"],
    correctOptions: [1],
    explanation: "L'ordre d'installation est : 1. Siège, 2. Dossier, 3. Rétroviseurs, 4. Ceinture. Si je change le siège après, les rétros seront déréglés.",
    difficulty: "facile"
  },
  {
    id: "vehic-2",
    theme: Theme.VEHICULE_INSTALLATION,
    scenario: "Passager arrière ouvrant la portière.",
    imageUrl: u("1494905998402-395d579af97f"), // Portière/Voiture
    questionText: "Avant d'ouvrir ma portière côté rue, je dois :",
    options: ["L'ouvrir rapidement", "Vérifier mon rétroviseur et l'angle mort", "Klaxonner", "Mettre mes feux de détresse"],
    correctOptions: [1],
    explanation: "Je dois vérifier qu'aucun usager (vélo, moto, voiture) n'arrive par l'arrière pour ne pas le percuter avec la portière.",
    difficulty: "facile"
  },

  // --- MECANIQUE ---
  {
    id: "meca-1",
    theme: Theme.MECANIQUE,
    scenario: "Pneu de voiture.",
    imageUrl: u("1578844251758-2f71da645217"), // Pneu
    questionText: "Je vérifie la pression des pneus de préférence :",
    options: ["À chaud, après avoir roulé", "À froid, avant de rouler", "Une fois par an", "Uniquement avant un long trajet"],
    correctOptions: [1],
    explanation: "La pression se vérifie à froid (véhicule arrêté depuis plus de 2h ou ayant roulé moins de 3km à allure lente). Si les pneus sont chauds, la pression augmente et la lecture est faussée.",
    difficulty: "moyen"
  },
  {
    id: "meca-2",
    theme: Theme.MECANIQUE,
    scenario: "Tableau de bord.",
    imageUrl: u("1504287814407-8840c498394e"), // Tableau de bord
    questionText: "Ce voyant rouge (burette d'huile) s'allume en roulant. Je dois :",
    options: ["M'arrêter immédiatement", "Continuer jusqu'au prochain garage", "Remettre du lave-glace", "Accélérer pour refroidir le moteur"],
    correctOptions: [0],
    explanation: "Un voyant rouge impose l'arrêt immédiat (en sécurité). C'est un défaut de pression d'huile, le moteur risque de casser très vite.",
    difficulty: "facile"
  },

  // --- SECURITE ---
  {
    id: "secu-1",
    theme: Theme.SECURITE,
    scenario: "Siège bébé.",
    imageUrl: u("1521703666245-c48c66e4a2c0"), // Enfant voiture
    questionText: "J'installe un siège bébé 'dos à la route' à l'avant. Je dois impérativement :",
    options: ["Reculer le siège au maximum", "Désactiver l'airbag passager", "Activer la sécurité enfant", "Mettre le bébé face à la route"],
    correctOptions: [1],
    explanation: "Si l'airbag se déclenche, il projettera le siège bébé contre le dossier avec une violence mortelle. Il faut impérativement le désactiver.",
    difficulty: "moyen"
  },
  {
    id: "secu-2",
    theme: Theme.SECURITE,
    scenario: "Conduite/Volant.",
    imageUrl: u("1616782524343-4b6c382f6412"), // Volant/Conduite
    questionText: "L'ESP est un équipement de sécurité qui permet de :",
    options: ["Ne pas bloquer les roues au freinage", "Contrôler la trajectoire en cas de dérapage", "Réguler la vitesse automatiquement", "Se garer tout seul"],
    correctOptions: [1],
    explanation: "L'ESP (Electronic Stability Program) corrige la trajectoire en agissant sur le freinage d'une ou plusieurs roues pour éviter le dérapage.",
    difficulty: "difficile"
  },

  // --- ENVIRONNEMENT ---
  {
    id: "env-1",
    theme: Theme.ENVIRONNEMENT,
    scenario: "Voiture sur route.",
    imageUrl: u("1601625463687-25541fb72f62"), // Voiture route vacances
    questionText: "Laisser un coffre de toit vide sur son véhicule :",
    options: ["N'a aucune incidence", "Augmente la consommation de carburant", "Améliore la tenue de route", "Protège le toit"],
    correctOptions: [1],
    explanation: "Un coffre de toit augmente la résistance à l'air (aérodynamisme) et donc la consommation de carburant, même s'il est vide. Il faut le démonter quand on ne s'en sert pas.",
    difficulty: "moyen"
  },
  {
    id: "env-2",
    theme: Theme.ENVIRONNEMENT,
    scenario: "Embouteillage.",
    imageUrl: u("1506461883276-594a12b11cb3"), // Trafic
    questionText: "Mon véhicule est équipé du 'Start & Stop'. Ce système permet de :",
    options: ["Démarrer plus vite au feu vert", "Réduire la consommation et la pollution à l'arrêt", "Recharger la batterie plus vite", "Chauffer le moteur"],
    correctOptions: [1],
    explanation: "Le système coupe le moteur lors des arrêts (feux, bouchons), ce qui réduit la consommation de carburant et les émissions de CO2 en ville.",
    difficulty: "facile"
  }
];

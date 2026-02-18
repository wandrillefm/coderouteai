import { Theme, LessonContent } from "../types";

export const LESSON_DATA: Record<string, LessonContent> = {
  [Theme.CIRCULATION]: {
    title: "La Circulation Routière",
    content: `
## 1. La Signalisation Verticale
Les panneaux sont le premier langage de la route. Ils se classent par forme et par couleur :
*   **Triangles (bord rouge)** : Danger. Ils sont placés 150m avant le danger hors agglomération, et 50m en agglomération.
*   **Ronds (bord rouge)** : Interdiction. L'interdiction prend effet à la hauteur du panneau et s'arrête à la prochaine intersection ou au panneau de fin d'interdiction.
*   **Ronds (fond bleu)** : Obligation.
*   **Carrés (fond bleu)** : Indication ou services.

## 2. Les Priorités de Passage
La règle par défaut est la **priorité à droite**. Elle s'applique en l'absence de signalisation.
*   **Stop** : Arrêt absolu obligatoire à la ligne, je cède le passage à gauche et à droite.
*   **Cédez-le-passage** : Je ralentis, je cède le passage à gauche et à droite, mais l'arrêt n'est pas obligatoire si la voie est libre.
*   **Carrefours à sens giratoire** : Les véhicules engagés sur l'anneau sont prioritaires (panneau "Cédez-le-passage" à l'entrée).

## 3. Les Vitesses
Sauf indication contraire (panneaux, pluie, jeune conducteur), les limitations générales sont :
*   **Autoroute** : 130 km/h (110 par pluie/permis probatoire).
*   **Voies rapides (chaussées séparées)** : 110 km/h (100 par pluie/permis probatoire).
*   **Routes hors agglo** : 80 km/h (90 sur certaines routes à séparateur central).
*   **Agglomération** : 50 km/h.

## 4. Positionnement sur la chaussée
En marche normale, je dois toujours circuler le plus près possible du **bord droit** de la chaussée, même sur autoroute. La voie de gauche sert uniquement à dépasser.
    `,
    keyPoints: [
      "Danger : 150m hors agglo, 50m en agglo.",
      "L'interdiction commence au panneau.",
      "Priorité à droite par défaut sans panneaux.",
      "En marche normale, je roule toujours à droite."
    ]
  },
  [Theme.CONDUCTEUR]: {
    title: "Le Conducteur",
    content: `
## 1. L'État Physique du Conducteur
La conduite demande une attention constante. Plusieurs facteurs peuvent dégrader les capacités du conducteur :
*   **La fatigue** : Première cause d'accident mortel sur autoroute. Pause obligatoire toutes les 2 heures. Signes : picotements des yeux, raideur nuque, bâillements.
*   **L'alcool** : Le taux légal est de **0,5 g/l** de sang (0,25 mg/l d'air). Pour les permis probatoires : **0,2 g/l** (zéro verre toléré). L'alcool rétrécit le champ visuel et augmente le temps de réaction.
*   **Les stupéfiants** : Interdiction totale. Dépistage salivaire possible à tout moment. Effets : fausse sensation de sécurité, réflexes lents.

## 2. Le Temps de Réaction
C'est le temps qui s'écoule entre la perception d'un obstacle et l'action sur le frein.
*   Durée moyenne : **1 seconde** pour un conducteur en forme.
*   Il augmente avec : fatigue, alcool, drogues, téléphone, distraction.
*   Pendant ce temps, la voiture continue de rouler à la même vitesse !
    
## 3. La Vue
La vue c'est 90% des informations.
*   **Vision centrale** : Pour identifier (net).
*   **Vision périphérique** : Pour détecter le mouvement (flou).
*   Plus je roule vite, plus mon champ visuel rétrécit (effet tunnel).
    `,
    keyPoints: [
      "Temps de réaction moyen = 1 seconde.",
      "Alcool max : 0,5 g/l (0,2 g/l permis probatoire).",
      "Fatigue = 1ère cause mortalité autoroute.",
      "La vitesse réduit le champ visuel."
    ]
  },
  [Theme.ROUTE]: {
    title: "La Route",
    content: `
## 1. L'Adhérence
L'adhérence dépend de l'état de la route et des pneus.
*   **Pluie** : L'adhérence est divisée par 2. Le risque d'aquaplaning augmente avec la vitesse et l'usure des pneus.
*   **Distance de freinage** : Sur sol mouillé, elle est multipliée par 2 par rapport au sol sec.

## 2. Les Zones de Danger
*   **Virages** : Je ralentis avant le virage, j'accélère progressivement à la sortie. La force centrifuge pousse vers l'extérieur.
*   **Nuit** : Feux de route (pleins phares) dès qu'il n'y a personne en face. Je passe en feux de croisement si je croise ou suis un véhicule.
*   **Tunnel** : Feux de croisement obligatoires, même si éclairé. Interdiction de faire demi-tour ou de s'arrêter (sauf urgence).

## 3. L'Autoroute
*   Insertion : J'utilise la voie d'accélération pour atteindre la vitesse du flux. Je ne suis pas prioritaire.
*   Sortie : Je ne ralentis que lorsque je suis *dans* la voie de décélération.
*   Bande d'Arrêt d'Urgence (BAU) : Réservée aux pannes absolues ou malaise. Interdit de s'y arrêter pour téléphoner ou GPS.
    `,
    keyPoints: [
      "Pluie = distance freinage x2.",
      "Tunnel = Feux de croisement obligatoires.",
      "Voie d'insertion = Je ne suis pas prioritaire.",
      "Pas de ralentissement avant d'être entré dans la voie de décélération."
    ]
  },
  [Theme.USAGERS]: {
    title: "Les Autres Usagers",
    content: `
## 1. Les Usagers Vulnérables
*   **Piétons** : Ils sont toujours prioritaires, même s'ils traversent hors passage (sauf si un passage est à moins de 50m). Je m'arrête dès qu'un piéton manifeste l'intention de traverser.
*   **Cyclistes** : Je dois laisser un écart latéral de sécurité pour les dépasser : **1m en ville**, **1,50m hors agglomération**.
*   **Deux-roues motorisés** : Difficiles à voir, angles morts importants. Attention aux remontées de files (autorisées dans certains départements sous conditions).

## 2. Les Poids Lourds et Transports en Commun
*   **Angles morts** : Ne jamais rester collé à droite ou juste derrière un camion. Si je ne vois pas ses rétros, il ne me voit pas.
*   **Bus** : En agglomération, je dois leur céder le passage quand ils quittent leur arrêt (clignotant gauche activé).

## 3. Véhicules d'Intérêt Général
*   Prioritaires (Police, Gendarmerie, Pompiers, SAMU) : S'ils utilisent leur avertisseur sonore (deux tons) et lumineux (gyrophare bleu), je DOIS leur faciliter le passage, voire m'arrêter.
    `,
    keyPoints: [
      "Écart dépassement vélo : 1m en ville, 1,5m hors agglo.",
      "Piéton engagé ou manifestant l'intention = Priorité absolue.",
      "Priorité aux Bus qui quittent l'arrêt en ville.",
      "Attention aux angles morts des Poids Lourds."
    ]
  },
  [Theme.DIVERS]: {
    title: "Réglementation et Notions Diverses",
    content: `
## 1. Les Documents Obligatoires
En cas de contrôle, je dois présenter originaux :
*   **Permis de conduire** valide.
*   **Certificat d'immatriculation** (Carte grise).
*   **Attestation d'assurance** (Papier vert, bien que la vignette disparaisse progressivement, l'assurance reste obligatoire).

## 2. Le Permis à Points
*   Capital initial : 12 points (6 points pour le permis probatoire).
*   Période probatoire : 3 ans (2 ans si Conduite Accompagnée AAC).
*   Récupération : Automatique après un délai sans infraction (6 mois, 2 ans ou 3 ans selon gravité) ou stage volontaire (+4 points, une fois par an).

## 3. Infractions et Sanctions
*   Défaut de ceinture : -3 points.
*   Téléphone au volant : -3 points.
*   Franchissement ligne continue : -3 points.
*   Alcool / Stupéfiants : -6 points.
*   Refus de priorité piéton : -6 points.
    `,
    keyPoints: [
      "Permis probatoire = 6 points.",
      "Documents : Permis + Carte Grise + Assurance.",
      "Téléphone tenu en main = -3 points.",
      "Alcool/Drogue = -6 points."
    ]
  },
  [Theme.PREMIERS_SECOURS]: {
    title: "Premiers Secours",
    content: `
## 1. La règle P.A.S.
En présence d'un accident, je dois agir dans l'ordre :
1.  **P (Protéger)** : Sécuriser la zone pour éviter le sur-accident (Feux de détresse, Gilet jaune, Triangle à 30m, couper le contact).
2.  **A (Alerter)** : Appeler les secours. Le 112 (Européen), 15 (SAMU), 18 (Pompiers). Préciser lieu, nombre de victimes, état.
3.  **S (Secourir)** : Si je connais les gestes.

## 2. Ne jamais faire
*   Ne jamais déplacer un blessé (sauf danger immédiat type incendie).
*   Ne jamais enlever le casque d'un motard.
*   Ne jamais donner à boire à un blessé.

## 3. Gestes d'Urgence
*   Saignement abondant : Compression manuelle protégée ou pansement compressif.
*   Inconscient qui respire : Mettre en Position Latérale de Sécurité (PLS).
*   Inconscient qui ne respire plus : Massage cardiaque (30 compressions / 2 insufflations) + Défibrillateur (DAE).
    `,
    keyPoints: [
      "Ordre P.A.S : Protéger, Alerter, Secourir.",
      "Numéro unique urgence Europe : 112.",
      "Ne jamais enlever le casque d'un motard.",
      "Hémorragie = Compression."
    ]
  },
  [Theme.VEHICULE_INSTALLATION]: {
    title: "Prendre et Quitter son Véhicule",
    content: `
## 1. L'Installation au poste de conduite
Une bonne installation réduit la fatigue et permet d'agir vite. Ordre des réglages :
1.  **Siège** (Recul pour les jambes, hauteur, dossier).
2.  **Rétroviseurs** (Intérieur et extérieurs).
3.  **Ceinture** (Ajustée à plat sur l'épaule et le bassin).
4.  **Volant** (Hauteur et profondeur).

## 2. Quitter le véhicule
*   Vérifier les rétroviseurs avant d'ouvrir la portière (danger vélos/moto : ouverture "à la hollandaise" avec la main opposée recommandée).
*   Sécurité enfants : Activer le verrouillage enfant portes arrières.
*   Stationnement : Serrer le frein à main, enclencher une vitesse (en pente).

## 3. Visibilité
*   Pare-brise, vitres et rétroviseurs doivent être propres et dégivrés.
*   Ne rien poser sur la plage arrière (projectiles en cas de freinage).
    `,
    keyPoints: [
      "Réglages : Siège d'abord, Rétros ensuite, Ceinture à la fin.",
      "Sortie : Rétroviseur obligatoire avant d'ouvrir.",
      "Ceinture obligatoire pour tous les passagers."
    ]
  },
  [Theme.MECANIQUE]: {
    title: "Mécanique et Équipements",
    content: `
## 1. Les Pneumatiques
Seul point de contact avec la route (surface d'une main !).
*   **Pression** : À vérifier tous les mois à froid. Sous-gonflage = risque d'éclatement, surconsommation, mauvaise tenue de route.
*   **Usure** : Témoin d'usure à 1.6mm de profondeur minimum.
*   Il faut les mêmes pneus (marque, structure) sur un même essieu.

## 2. Les Niveaux
À vérifier moteur froid et véhicule à plat :
*   Huile moteur.
*   Liquide de refroidissement.
*   Liquide de frein.
*   Lave-glace.

## 3. Tableau de bord
*   **Voyants Rouges** : DANGER IMMÉDIAT. Arrêt absolu (Huile, Freins, Batterie, Température).
*   **Voyants Oranges** : Alerte ou élément important actif (Préchauffage, ESP, Moteur, Carburant bas).
*   **Voyants Verts/Bleus** : Fonctionnement feux.
    `,
    keyPoints: [
      "Pression pneus : 1 fois par mois.",
      "Profondeur min rainures : 1.6mm.",
      "Voyant Rouge = Arrêt Absolu.",
      "Sous-gonflage = Risque éclatement."
    ]
  },
  [Theme.SECURITE]: {
    title: "Sécurité des Passagers",
    content: `
## 1. La Ceinture de Sécurité
Obligatoire à l'avant et à l'arrière.
*   Une place = Une ceinture = Une personne.
*   Le conducteur est responsable des mineurs à bord (amende pour lui). Passager majeur = responsable de son amende.

## 2. Les Enfants
*   **Jusqu'à 10 ans** (ou 1m35) : Dispositif de retenue homologué OBLIGATOIRE (Siège auto, réhausseur).
*   **Dos à la route** : Obligatoire pour les bébés (Coque). ATTENTION : Désactiver l'Airbag passager si installé à l'avant.
*   Système ISOFIX : Fixation directe au châssis, plus sûr.

## 3. Les Aides à la Conduite (ADAS)
*   **ABS** : Empêche le blocage des roues au freinage (permet de garder la direction). Ne raccourcit pas la distance de freinage !
*   **ESP** : Correcteur de trajectoire (évite le dérapage).
*   **AFU** : Aide au Freinage d'Urgence (amplifie le freinage si appui brusque).
    `,
    keyPoints: [
      "Enfant -10 ans = Siège auto obligatoire.",
      "Bébé dos à la route à l'avant = Airbag OFF.",
      "ABS = Direction maintenue (ne freine pas plus court).",
      "Conducteur responsable ceinture des mineurs."
    ]
  },
  [Theme.ENVIRONNEMENT]: {
    title: "L'Environnement (Éco-conduite)",
    content: `
## 1. Principes de l'Éco-conduite
C'est une conduite souple qui réduit la consommation, la pollution et les risques d'accident.
*   Anticiper les ralentissements (utiliser le frein moteur plutôt que freiner fort).
*   Passer les rapports de vitesse tôt (bas régime moteur).
*   Garder une vitesse stable.

## 2. Facteurs de Surconsommation
*   **Climatisation** : +10% à 20% de consommation.
*   **Chargement** : Coffre de toit ou galerie vide (résistance à l'air).
*   **Pneus sous-gonflés**.
*   **Vitres ouvertes** à haute vitesse.

## 3. Pollution
*   Arrêt prolongé (ex: passage à niveau, attente école) : Je coupe le moteur. C'est obligatoire dans certaines villes.
*   Le système **Start & Stop** réduit la pollution en ville.
*   Crit'Air : Vignette obligatoire dans les Zones à Faibles Émissions (ZFE).
    `,
    keyPoints: [
      "Anticiper = Moins consommer.",
      "Passer les vitesses tôt (2000 tr/min diesel, 2500 essence).",
      "Clim et coffre de toit augmentent la conso.",
      "Pneus sous-gonflés = Surconsommation."
    ]
  }
};

export const getStaticLesson = (theme: string): LessonContent | null => {
  return LESSON_DATA[theme] || null;
};

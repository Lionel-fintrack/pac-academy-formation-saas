import type { FormulaKey } from '../config/siteConfig';

export const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#programme', label: 'Programme' },
  { href: '#outils', label: 'Outils' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#inscription', label: 'Inscription' },
  { href: '#faq', label: 'FAQ' },
] as const;

export const heroContent = {
  headline:
    "Et si tu pouvais créer ton propre SaaS, simplement avec ton téléphone Android, grâce à l'intelligence artificielle, même sans savoir programmer et sans payer d'abonnements coûteux ?",
  subheadline:
    "Apprends à transformer une idée en un véritable SaaS fonctionnel, à le mettre en ligne et à le commercialiser, même si tu n'as aucune expérience en programmation.",
  primaryCta: 'JE REJOINS LE GROUPE WHATSAPP',
  secondaryCta: 'DÉCOUVRIR LA FORMATION',
  highlights: [
    { value: '10 modules', detail: "De l'idée jusqu'à la commercialisation" },
    { value: '100 % pratique', detail: 'Tu travailles sur ton propre SaaS' },
    { value: 'Android suffisant', detail: 'Ordinateur facultatif au départ' },
    { value: 'Sans prérequis', detail: 'Aucune base en code nécessaire' },
  ],
} as const;

export const whySection = {
  title: 'Pourquoi cette formation ?',
  paragraphs: [
    "Aujourd'hui, plus besoin de contacter un développeur ou un professionnel pour pouvoir développer sa propre application web.",
    "Eh oui ! Grâce à l'intelligence artificielle, tu peux désormais créer ta propre application, même si tu ne sais pas programmer.",
    "Que tu aies une idée de logiciel de gestion, une plateforme, une application pour ton entreprise ou même un projet de SaaS, tu peux apprendre à le concrétiser toi-même.",
    "Et c'est justement ce qu'on va découvrir ensemble dans cette formation : comment passer d'une simple idée à une véritable application web fonctionnelle, prête à être mise en ligne et commercialisée.",
  ],
} as const;

export const learningSection = {
  title: 'Ce que nous allons apprendre',
  paragraphs: [
    'Alors, concrètement, comment ça va se passer ?',
    "On va apprendre à créer notre propre SaaS, de la première idée jusqu'à sa mise en ligne.",
    "On va commencer par trouver une idée de SaaS qui répond à un véritable problème. Ensuite, on va utiliser l'intelligence artificielle pour préparer notre projet, concevoir son interface, développer ses fonctionnalités, créer sa base de données et connecter tous les éléments pour obtenir un SaaS fonctionnel.",
    "Mais ce n'est pas tout !",
    "On va également apprendre à déployer notre SaaS sur Internet, à mettre en place un système de paiement, à définir nos offres et nos abonnements, puis à trouver nos premiers clients.",
    "Et rassure-toi, tu n'as pas besoin d'être développeur ni de maîtriser un langage de programmation pour commencer.",
    "L'objectif, c'est qu'à la fin de cette formation, tu sois capable de créer ton propre SaaS, de le mettre en ligne et de commencer à le commercialiser.",
  ],
  stages: [
    {
      step: '01',
      title: 'Structurer',
      description: 'Problème réel, idée validée et cahier des charges préparé avec l’IA.',
    },
    {
      step: '02',
      title: 'Concevoir et développer',
      description: 'Interface claire, fonctionnalités utiles et base de données connectée.',
    },
    {
      step: '03',
      title: 'Mettre en ligne',
      description: 'Tests sur mobile et ordinateur, déploiement web et domaine.',
    },
    {
      step: '04',
      title: 'Commercialiser',
      description: 'Offres, abonnements, paiements et premiers clients.',
    },
  ],
} as const;

export type ModulePhase = 'all' | 'concevoir' | 'developper' | 'lancer';

export interface CourseModule {
  number: number;
  title: string;
  phase: Exclude<ModulePhase, 'all'>;
  phaseLabel: string;
  points: string[];
  note?: string;
}

export const modulePhases: { id: ModulePhase; label: string }[] = [
  { id: 'all', label: 'Tous les modules (10)' },
  { id: 'concevoir', label: 'Concevoir (1–3)' },
  { id: 'developper', label: 'Développer (4–7)' },
  { id: 'lancer', label: 'Lancer & évoluer (8–10)' },
];

export const courseModules: CourseModule[] = [
  {
    number: 1,
    title: 'Trouver et valider une idée de SaaS',
    phase: 'concevoir',
    phaseLabel: 'Conception',
    points: [
      "Comprendre le fonctionnement d’un SaaS.",
      'Identifier des problèmes réels et des besoins.',
      'Trouver des idées de logiciels utiles.',
      'Identifier les utilisateurs potentiels et évaluer le potentiel commercial.',
    ],
  },
  {
    number: 2,
    title: 'Préparer son projet avec l’IA',
    phase: 'concevoir',
    phaseLabel: 'Conception',
    points: [
      'Structurer l’idée et définir les objectifs.',
      'Identifier les utilisateurs, leurs besoins et les fonctionnalités.',
      'Préparer le cahier des charges avec l’IA.',
      'Organiser les étapes de développement.',
    ],
  },
  {
    number: 3,
    title: 'Concevoir et designer son application avec l’IA',
    phase: 'concevoir',
    phaseLabel: 'Conception',
    points: [
      'Définir l’identité visuelle.',
      'Concevoir les interfaces, pages et espaces utilisateurs.',
      'Organiser l’expérience utilisateur.',
      'Utiliser ChatGPT, Claude AI ou d’autres outils.',
    ],
    note: 'Google Stitch est facultatif, pas indispensable.',
  },
  {
    number: 4,
    title: 'Développer son SaaS avec l’IA',
    phase: 'developper',
    phaseLabel: 'Développement',
    points: [
      'Utiliser l’IA pour générer et comprendre le code.',
      'Développer les pages et fonctionnalités.',
      'Corriger les erreurs avec l’IA.',
      'Faire évoluer le projet.',
    ],
    note: 'Google AI Studio pourra servir d’environnement de développement assisté.',
  },
  {
    number: 5,
    title: 'Créer et connecter la base de données',
    phase: 'developper',
    phaseLabel: 'Développement',
    points: [
      'Comprendre le rôle d’une base de données.',
      'Créer et organiser les tables.',
      'Connecter l’application à la base.',
      'Enregistrer, consulter, modifier et supprimer les données.',
      'Mettre en place l’authentification, les utilisateurs, les accès et les bases de la sécurité.',
    ],
    note: 'Supabase est la solution de référence pratique. Firebase peut être évoqué comme alternative, mais n’est pas obligatoire.',
  },
  {
    number: 6,
    title: 'Ajouter les fonctionnalités et tester',
    phase: 'developper',
    phaseLabel: 'Développement',
    points: [
      'Comptes utilisateurs, rôles et permissions.',
      'Connecter les composants.',
      'Tester les fonctionnalités et corriger les erreurs.',
      'Améliorer l’expérience utilisateur.',
      'Vérifier le fonctionnement sur téléphone et ordinateur et les aspects de sécurité.',
    ],
  },
  {
    number: 7,
    title: 'Déployer son application web sur Internet',
    phase: 'developper',
    phaseLabel: 'Développement',
    points: [
      'Préparer la production et choisir l’hébergement.',
      'Déployer l’application.',
      'Configurer les variables d’environnement et un nom de domaine.',
      'Tester après mise en ligne.',
    ],
    note: 'Outils possibles : Vercel, Netlify, GitHub Pages ou autres solutions adaptées.',
  },
  {
    number: 8,
    title: 'Transformer son SaaS en activité commerciale',
    phase: 'lancer',
    phaseLabel: 'Commercialisation',
    points: [
      'Identifier les clients et définir le modèle économique.',
      'Créer des offres gratuites ou payantes.',
      'Définir les abonnements et gérer les accès selon les formules.',
      'Mettre en place les paiements.',
      'Comprendre les coûts et la rentabilité.',
    ],
    note: 'Solutions possibles : Chariow, Fapshi, Stripe selon l’éligibilité et les possibilités du projet.',
  },
  {
    number: 9,
    title: 'Commercialiser son SaaS et trouver ses premiers clients',
    phase: 'lancer',
    phaseLabel: 'Commercialisation',
    points: [
      'Définir sa cible et son argumentaire.',
      'Présenter les avantages du SaaS.',
      'Créer une page de vente.',
      'Utiliser les réseaux sociaux et le contenu marketing assisté par IA.',
      'Attirer des prospects, convertir et fidéliser.',
    ],
  },
  {
    number: 10,
    title: 'Améliorer, maintenir et faire évoluer son SaaS',
    phase: 'lancer',
    phaseLabel: 'Évolution',
    points: [
      'Recueillir les avis et corriger les bugs.',
      'Ajouter des fonctionnalités et mettre à jour sans perdre les données.',
      'Améliorer performances et expérience utilisateur.',
      'Contrôler les coûts, renforcer la sécurité et préparer la croissance.',
    ],
  },
];

export interface ToolItem {
  id: string;
  name: string;
  role: string;
  statusNote?: string;
}

export const toolsSection = {
  title: 'Les outils utilisés',
  subtitle:
    'Nous privilégions les solutions accessibles et leurs versions gratuites lorsque cela est possible. Aucun outil payant n’est imposé par défaut.',
  tools: [
    {
      id: 'assistants',
      name: 'ChatGPT et Claude AI',
      role: 'Structurer l’idée, préparer le projet, générer du code et accompagner les différentes étapes.',
    },
    {
      id: 'aistudio',
      name: 'Google AI Studio',
      role: 'Développer avec l’IA, générer du code, ajouter des fonctionnalités et corriger les erreurs.',
    },
    {
      id: 'supabase',
      name: 'Supabase',
      role: 'Base de données, comptes utilisateurs, authentification et gestion des accès.',
      statusNote: 'Solution de référence',
    },
    {
      id: 'github',
      name: 'GitHub',
      role: 'Sauvegarder le code, suivre les modifications et gérer les versions.',
    },
    {
      id: 'stitch',
      name: 'Google Stitch',
      role: 'Interfaces et maquettes assistées par IA.',
      statusNote: 'Facultatif',
    },
    {
      id: 'hosting',
      name: 'Vercel, Netlify et autres plateformes',
      role: 'Hébergement et déploiement web.',
    },
    {
      id: 'android',
      name: 'Capacitor et Android Studio',
      role: 'Découvrir la transformation du SaaS en application Android native.',
      statusNote: 'Bonus avec accompagnement',
    },
  ] satisfies ToolItem[],
  closingParagraphs: [
    "Nous pourrons également découvrir d'autres outils selon les besoins de nos projets.",
    "L'idée, c'est de savoir utiliser les bons outils ensemble pour passer d'une simple idée à un SaaS fonctionnel et commercialisable.",
  ],
};

export const androidSection = {
  title: 'Ton téléphone Android peut devenir ton atelier de création !',
  paragraphs: [
    'Alors, ici, pas question de passer des heures à écouter uniquement de la théorie !',
    'La formation sera essentiellement pratique. Nous allons avancer étape par étape, en travaillant sur un projet concret.',
    "Et voici une information très importante : tu n'as même pas besoin d'un ordinateur pour participer à cette formation !",
    "Tout le travail de création et de développement de ton SaaS pourra se faire directement depuis ton téléphone Android. Tu utiliseras ton propre téléphone comme matériel de travail.",
    "L'ordinateur reste donc facultatif pour toute la formation principale.",
    'Il sera notamment nécessaire pour la partie bonus, lorsque nous passerons à la transformation de notre SaaS en une véritable application native Android avec les outils de développement adaptés.',
    "Tu vas donc apprendre en faisant : trouver ton idée, concevoir ton SaaS, le développer avec l'IA, connecter ta base de données, le tester et le mettre en ligne.",
    "Le but, ce n'est pas simplement de te montrer comment créer un SaaS, mais de t'apprendre à créer le tien, même avec ton simple téléphone Android !",
  ],
  pillars: [
    {
      title: 'Téléphone Android suffisant',
      description: 'Toute la formation principale se réalise directement depuis ton téléphone.',
    },
    {
      title: 'Zéro prérequis en code',
      description: 'Aucune expérience préalable en programmation ou en IA n’est demandée.',
    },
    {
      title: 'Pratique & accompagnement',
      description: 'Un avancement progressif, étape par étape, sur ton propre projet concret.',
    },
  ],
} as const;

export const outcomesSection = {
  title: 'Ce que tu pourras réaliser',
  paragraphs: [
    "Imagine un instant que tu aies une idée de logiciel de gestion, une plateforme de réservation, un outil de facturation, un système de gestion commerciale ou même une plateforme SaaS que tu pourrais proposer à plusieurs entreprises.",
    "Eh bien, tu vas apprendre à transformer ce genre d'idées en véritables produits numériques fonctionnels.",
    'Tu pourras créer ton propre SaaS, le mettre en ligne, définir tes tarifs et proposer des abonnements à tes futurs clients.',
    "Et le plus intéressant, c'est que tu pourras continuer à développer tes idées et créer d'autres SaaS, sans repartir de zéro à chaque fois.",
    "En réalité, cette formation ne t'apprend pas seulement à créer un logiciel. Elle t'apprend à transformer tes idées en produits numériques que tu peux commercialiser.",
  ],
  examples: [
    {
      title: 'Logiciel de gestion',
      description: 'Suivi interne, dossiers, plannings ou tâches d’équipe.',
    },
    {
      title: 'Plateforme de réservation',
      description: 'Prise de rendez-vous en ligne et gestion des créneaux.',
    },
    {
      title: 'Outil de facturation',
      description: 'Devis, factures clients et suivi des règlements.',
    },
    {
      title: 'Gestion commerciale',
      description: 'Catalogue, stocks, commandes et suivi des ventes.',
    },
    {
      title: 'SaaS multi-entreprises',
      description: 'Application web proposée sur abonnement à plusieurs structures.',
    },
  ],
  disclaimer:
    "Les projets présentés sont des exemples d'applications envisageables. Cette formation transmet une méthode et des compétences pratiques, sans garantie de revenus ni de résultats financiers.",
} as const;

export interface PricingFormula {
  id: Exclude<FormulaKey, 'saasDeveloperPremium'>;
  number: string;
  name: string;
  format: string;
  normalPrice: string;
  promoPrice: string;
  discount: string;
  features: string[];
  highlighted?: boolean;
  footnote?: string;
}

export const pricingFormulas: PricingFormula[] = [
  {
    id: 'formule1',
    number: 'Formule 1',
    name: 'Visioconférence collective',
    format: 'En direct en ligne · 3 jours',
    normalPrice: '35 000 FCFA',
    promoPrice: '25 000 FCFA',
    discount: '29 %',
    features: [
      '3 jours de formation collective en visioconférence.',
      'Parcours pratique sur les dix modules.',
      'Accès à la communauté PROJECT ACHIEVEMENT CONSULTING ACADEMY.',
      'Suivi collectif pendant 2 semaines.',
      'Possibilité de partager questions et difficultés.',
    ],
  },
  {
    id: 'formule2',
    number: 'Formule 2',
    name: 'Visioconférence collective + accompagnement renforcé',
    format: 'En direct en ligne · 3 jours + 4 semaines de suivi',
    normalPrice: '65 000 FCFA',
    promoPrice: '50 000 FCFA',
    discount: '23 %',
    highlighted: true,
    features: [
      'Tout le contenu de la formule 1.',
      '2 semaines supplémentaires d’accompagnement.',
      'Assistance sur le SaaS personnel.',
      'Aide technique et conseils sur l’amélioration, le déploiement et la commercialisation.',
    ],
  },
  {
    id: 'formule3',
    number: 'Formule 3',
    name: 'Présentiel collectif',
    format: 'En présentiel · 3 jours',
    normalPrice: '75 000 FCFA',
    promoPrice: '60 000 FCFA',
    discount: '20 %',
    features: [
      '3 jours de formation en présentiel.',
      'Formation pratique sur son propre projet SaaS.',
      'Accès à la communauté.',
      'Suivi collectif pendant 2 semaines.',
      'Places limitées, selon les disponibilités.',
    ],
  },
  {
    id: 'formule4',
    number: 'Formule 4',
    name: 'Présentiel individuel Premium',
    format: 'Individuel personnalisé · 2 à 3 jours',
    normalPrice: '150 000 FCFA',
    promoPrice: '120 000 FCFA',
    discount: '20 %',
    features: [
      'Formation individuelle personnalisée.',
      '2 à 3 jours selon le projet et le rythme.',
      'Travail approfondi sur son propre SaaS.',
      'Accompagnement adapté au projet.',
      'Accès à la communauté.',
      'Suivi collectif pendant 2 semaines.',
      'Accompagnement individuel supplémentaire après la formation disponible en option payante.',
    ],
  },
];

export interface PromoRow {
  id: FormulaKey;
  offer: string;
  normalPrice: string;
  promoPrice: string;
  discount: string;
}

export const promoSection = {
  title: 'OFFRE SPÉCIALE : LES 10 PREMIERS INSCRITS BÉNÉFICIENT DE TARIFS EXCEPTIONNELS !',
  rows: [
    {
      id: 'formule1',
      offer: 'Visioconférence collective',
      normalPrice: '35 000 FCFA',
      promoPrice: '25 000 FCFA',
      discount: '29 %',
    },
    {
      id: 'formule2',
      offer: 'Visioconférence + accompagnement',
      normalPrice: '65 000 FCFA',
      promoPrice: '50 000 FCFA',
      discount: '23 %',
    },
    {
      id: 'formule3',
      offer: 'Présentiel collectif',
      normalPrice: '75 000 FCFA',
      promoPrice: '60 000 FCFA',
      discount: '20 %',
    },
    {
      id: 'formule4',
      offer: 'Présentiel individuel Premium',
      normalPrice: '150 000 FCFA',
      promoPrice: '120 000 FCFA',
      discount: '20 %',
    },
    {
      id: 'saasDeveloperPremium',
      offer: 'SAAS DEVELOPER PREMIUM',
      normalPrice: '180 000 FCFA',
      promoPrice: '150 000 FCFA',
      discount: '17 %',
    },
  ] satisfies PromoRow[],
  rules: [
    'Promotion réservée aux dix premiers inscrits ayant effectivement payé.',
    'Une seule promotion par participant.',
    'Après les dix premières inscriptions, les tarifs normaux s’appliquent.',
    'Présentiel soumis aux disponibilités.',
  ],
} as const;

export const saasDeveloperPremium = {
  id: 'saasDeveloperPremium' as FormulaKey,
  name: 'SAAS DEVELOPER PREMIUM',
  badge: 'Offre la plus complète',
  normalPrice: '180 000 FCFA',
  promoPrice: '150 000 FCFA',
  discount: '17 %',
  tagline:
    'Parcours technique complet : de la création et commercialisation de ton SaaS jusqu’à sa transformation en application Android native.',
  part1: {
    title: 'PARTIE 1 : CRÉATION ET COMMERCIALISATION DU SaaS',
    points: [
      'Formation complète sur les dix modules.',
      "Recherche et validation d'une idée de SaaS.",
      "Préparation du projet avec l'intelligence artificielle.",
      "Conception et design de l'application.",
      'Développement assisté par IA.',
      'Création et connexion de la base de données avec Supabase.',
      "Mise en place de l'authentification, des rôles et des permissions.",
      'Tests et corrections.',
      "Déploiement de l'application web.",
      'Mise en place du modèle économique, des offres et des paiements.',
      'Stratégies de commercialisation et acquisition des premiers clients.',
    ],
  },
  part2: {
    title: "PARTIE 2 : DÉVELOPPEMENT D'UNE APPLICATION ANDROID NATIVE",
    points: [
      'Découverte de Capacitor.',
      'Préparation du projet SaaS pour Android.',
      "Configuration de l'environnement Android.",
      "Utilisation d'Android Studio.",
      'Transformation du SaaS en application Android native.',
      "Configuration du nom, de l'icône et des paramètres de l'application.",
      'Génération du fichier APK.',
      'Installation et tests sur un téléphone Android.',
      'Préparation éventuelle à une publication sur Google Play.',
    ],
  },
  computerNote:
    'Un ordinateur est nécessaire pour la partie développement d’une application Android native.',
  playStoreNote:
    'Les éventuels frais de publication sur Google Play ne sont pas inclus dans le tarif de la formation.',
  modalityNote:
    'Cette formule constitue un parcours technique plus étendu (SaaS + Android natif), et ne correspond pas automatiquement à une formation individuelle en présentiel.',
} as const;

export const premiumComparison = [
  {
    name: 'Présentiel individuel Premium',
    focus: 'Accompagnement personnel',
    normalPrice: '150 000 FCFA',
    promoPrice: '120 000 FCFA',
    points: [
      'Formation individuelle en présentiel.',
      'Accompagnement personnalisé et rapproché sur le projet SaaS du participant.',
      'Travail adapté à son projet et à son rythme.',
      'Suivi et conseils personnalisés.',
    ],
    featured: false,
  },
  {
    name: 'SAAS DEVELOPER PREMIUM',
    focus: 'Parcours technique étendu',
    normalPrice: '180 000 FCFA',
    promoPrice: '150 000 FCFA',
    points: [
      "Parcours complet de création et de commercialisation d'un SaaS.",
      'Formation complémentaire à la transformation du SaaS en application Android native.',
      'Apprentissage de Capacitor et Android Studio.',
      "Génération et tests de l'APK.",
    ],
    featured: true,
  },
] as const;

export const optionsAndBonus = {
  title: 'Options complémentaires',
  items: [
    {
      title: 'Accompagnement supplémentaire de 2 semaines',
      price: '30 000 FCFA',
      description:
        "Prolonge l'accompagnement après ta session pour continuer à faire avancer, corriger, déployer et commercialiser ton projet SaaS.",
    },
    {
      title: 'Module complémentaire application Android native',
      price: '50 000 FCFA',
      description:
        "Option dédiée pour apprendre à transformer ton SaaS web en application Android native avec Capacitor et Android Studio. Un ordinateur est nécessaire. Les éventuels frais de publication sur Google Play et autres frais externes ne sont pas inclus.",
    },
  ],
} as const;

export const modalitiesSection = {
  title: 'Modalités de la formation',
  subtitle:
    'Il s’agit d’une formation en direct et pratique, et non d’une bibliothèque de vidéos préenregistrées ni d’un programme exclusivement en replay.',
  items: [
    {
      title: 'Formation en direct',
      description: 'En visioconférence ou en présentiel selon la formule choisie.',
    },
    {
      title: 'Essentiellement pratique',
      description: 'Chaque étape est mise en application concrètement.',
    },
    {
      title: 'Ton projet personnel',
      description: 'Tu avances directement sur ton propre projet SaaS.',
    },
    {
      title: 'Sessions collectives ou individuelles',
      description: 'Adaptées à la formule sélectionnée et à tes besoins.',
    },
    {
      title: 'Formules collectives classiques',
      description: '3 jours de formation et 2 semaines de suivi collectif.',
    },
    {
      title: 'Formules avec accompagnement renforcé',
      description: 'Comprennent 2 semaines supplémentaires d’accompagnement.',
    },
  ],
} as const;

export const registrationSteps = [
  {
    number: '1',
    title: 'Rejoins notre communauté WhatsApp',
    description:
      "Clique sur le bouton d'inscription pour rejoindre notre groupe WhatsApp et recevoir toutes les informations concernant la formation.",
  },
  {
    number: '2',
    title: 'Découvre les modalités',
    description:
      'Nous communiquerons dans le groupe les dates, les horaires, le déroulement de la formation et les différentes formules disponibles.',
  },
  {
    number: '3',
    title: 'Choisis ta formule',
    description:
      'Sélectionne la formule qui correspond à tes besoins et à ton budget.',
  },
  {
    number: '4',
    title: 'Effectue ton paiement',
    description:
      'Clique sur le lien de paiement Chariow, renseigne toi-même le montant exact de la formule choisie, puis valide ton règlement.',
  },
  {
    number: '5',
    title: 'Confirme ta participation',
    description:
      'Envoie ta confirmation (preuve de paiement) par WhatsApp. Après vérification, tu recevras les informations nécessaires pour participer à la formation.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Faut-il savoir programmer pour suivre cette formation ?',
    answer:
      'Non. Aucun prérequis en programmation n’est nécessaire. La formation est conçue pour les personnes qui souhaitent apprendre à créer leur propre SaaS avec l’aide de l’intelligence artificielle, même sans savoir coder.',
  },
  {
    question: 'Faut-il obligatoirement avoir un ordinateur ?',
    answer:
      'Non. Tu peux suivre toute la formation principale avec ton téléphone Android. Un ordinateur sera toutefois nécessaire pour le bonus consacré à la transformation de ton SaaS en application native Android.',
  },
  {
    question: 'Faut-il payer des abonnements pour utiliser les outils ?',
    answer:
      'Nous privilégierons les outils gratuits et leurs versions gratuites lorsque cela est possible. Toutefois, certains outils peuvent avoir des limites d’utilisation ou proposer des fonctionnalités payantes. Nous verrons comment travailler intelligemment avec les ressources disponibles.',
  },
  {
    question: 'Combien de temps dure la formation ?',
    answer:
      'Les formules collectives comprennent 3 jours de formation. Certaines formules incluent également un accompagnement supplémentaire de 2 semaines.',
  },
  {
    question: 'Est-ce que je vais créer mon propre SaaS ?',
    answer:
      "Oui. L'objectif est de travailler sur ton propre projet, depuis la recherche de l'idée jusqu'au développement et à la mise en ligne de ton SaaS.",
  },
  {
    question: 'Est-ce que je pourrai commercialiser mon SaaS après la formation ?',
    answer:
      'Oui. Nous aborderons notamment la définition des offres, les abonnements, les systèmes de paiement et les stratégies pour trouver tes premiers clients.',
  },
  {
    question: 'La formation se déroule-t-elle en ligne ou en présentiel ?',
    answer:
      'Les deux possibilités sont proposées. Tu peux choisir une formule en visioconférence ou une formule en présentiel selon tes besoins et les disponibilités.',
  },
  {
    question: "Comment obtenir le bonus de création d'une application Android ?",
    answer:
      "Ce bonus est réservé à certaines formules ou peut être proposé en option. Il permet d'apprendre à transformer son SaaS web en application native Android. Un ordinateur est nécessaire pour cette partie.",
  },
  {
    question:
      "Ai-je besoin de connaître l'intelligence artificielle ou d'avoir des bases en informatique pour suivre cette formation ?",
    answer:
      "Non. Aucune connaissance préalable en intelligence artificielle, programmation ou informatique n'est nécessaire. Même si tu n'as jamais utilisé ChatGPT, nous commencerons depuis les bases.",
  },
  {
    question: 'Puis-je demander un remboursement après avoir payé la formation ?',
    answer:
      "Oui. Tu disposes d'un délai de 7 jours calendaires à compter de la date de paiement pour demander un remboursement en cas de désistement. Le remboursement sera effectué après déduction des éventuels frais de transfert. Passé ce délai de 7 jours, aucune demande de remboursement ne sera acceptée, quelle que soit la raison du désistement.",
  },
];

export const finalCtaContent = {
  headline: 'Ton idée mérite de devenir un véritable produit numérique !',
  paragraphs: [
    "Tu n'as pas besoin d'être développeur, de maîtriser l'informatique ou de posséder un ordinateur pour commencer.",
    "Avec l'intelligence artificielle et une bonne méthode, tu peux apprendre à créer ton propre SaaS, le mettre en ligne et le commercialiser.",
    "Ne laisse pas ton idée rester au stade de projet. Apprends à la concrétiser !",
  ],
  cta: 'JE REJOINS LE GROUPE WHATSAPP',
} as const;

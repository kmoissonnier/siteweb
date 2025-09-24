// Mock data for Lefebvre Dalloz Formation website

export const mockHeroSlides = [
  {
    id: 1,
    title: "Profitez de -15% sur tous les produits AMF !",
    description: "Lefebvre Dalloz Compétences célèbre ses 15 ans d'expertise sur l'examen de certification AMF. Pour l'occasion, bénéficiez de -15% avec le code AMF15.",
    buttonText: "J'active les -15% !",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 2,
    title: "Semaine de l'Intelligence Artificielle - 2ème édition",
    description: "Intégrez les IA génératives dans votre quotidien professionnel lors de notre semaine de formation. Choisissez parmi 15 formations à distance ou en présentiel.",
    buttonText: "En savoir plus",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 3,
    title: "L'offre formation 2026 est arrivée !",
    description: "Découvrez notre catalogue de plus de 1 400 formations et de 20 000 sessions programmées à distance et en présentiel. Votre montée en compétences commence maintenant !",
    buttonText: "Inscrivez-vous dès maintenant !",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 4,
    title: "Omnidroit fête ses 20 ans !",
    description: "32 thèmes couvrant les dernières évolutions juridiques. 22 formations sur l'actualité juridique et 10 ateliers sur la pratique professionnelle. Un panel d'experts d'exception vous attend.",
    buttonText: "En savoir plus",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
  }
];

export const mockTrainingDomains = [
  {
    id: 1,
    title: "Chiffre",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Comptabilité",
      "Consolidation - Normes IFRS", 
      "Gestion - Finance",
      "Fiscalité",
      "Gestion de patrimoine",
      "Banque - Assurance"
    ]
  },
  {
    id: 2,
    title: "Droit", 
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Compliance, audit et risques",
      "Droit des affaires",
      "Droit des particuliers",
      "Droit fiscal",
      "Contentieux - Procédures",
      "Soft skills Droit",
      "Immobilier",
      "Urbanisme - Construction"
    ]
  },
  {
    id: 3,
    title: "Technologies numériques",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Bureautique",
      "IA - Intelligence Artificielle",
      "IA Secteur public",
      "Informatique",
      "Marketing Digital"
    ]
  },
  {
    id: 4,
    title: "Gestion RH",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Droit social",
      "Relations sociales",
      "Ressources Humaines",
      "Gestion de la formation", 
      "Paie",
      "CSE"
    ]
  },
  {
    id: 5,
    title: "Soft Skills",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Management",
      "Gestion de projet",
      "Communication",
      "Efficacité professionnelle",
      "Développement personnel",
      "Relation client - Commercial",
      "Pédagogie - Formation de formateurs"
    ]
  },
  {
    id: 6,
    title: "QSE",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Qualité",
      "Santé - Sécurité",
      "Environnement",
      "QVT - Qualité de vie au travail",
      "RSE"
    ]
  },
  {
    id: 7,
    title: "Secteurs et métiers",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    categories: [
      "Action sociale",
      "Secteur public", 
      "Marchés publics",
      "Services généraux",
      "Assistant(e)s"
    ]
  }
];

export const mockFeaturedTrainings = [
  {
    id: 1,
    title: "Formation Baux commerciaux (niveau 1) : maîtrise de la réglementation",
    category: "Immobilier",
    price: "1 659 € HT",
    rating: 4.7,
    reviews: 103,
    duration: "2 jours",
    modality: "Présentiel / à distance",
    badge: "Incontournables"
  },
  {
    id: 2,
    title: "Formation Réussir la conduite de projet",
    category: "Gestion de projet", 
    price: "2 065 € HT",
    rating: 4.8,
    reviews: 104,
    duration: "3 jours",
    modality: "Présentiel / à distance",
    badge: "Incontournables"
  },
  {
    id: 3,
    title: "Formation Cryptomonnaies et autres jetons de la blockchain : réglementation, techniques, comptabilité et fiscalité (niveau 1)",
    category: "Banque - Assurance",
    price: "1 495 € HT",
    rating: 4.8,
    reviews: 15,
    duration: "1 jour", 
    modality: "Captation",
    badge: null
  },
  {
    id: 4,
    title: "Formation L'IA : un outil incontournable pour booster le marketing",
    category: "IA - Intelligence Artificielle",
    price: "570 € HT",
    rating: null,
    reviews: 0,
    duration: "3,5 heures",
    modality: "Captation / à distance",
    badge: "Nouveauté"
  },
  {
    id: 5,
    title: "Formation Référent harcèlement sexuel et agissements sexiste du CSE : rôle en matière de prévention des risques et gestion de crise",
    category: "CSE",
    price: "965 € HT",
    rating: 4.7,
    reviews: 246,
    duration: "1 jour",
    modality: "Captation / présentiel", 
    badge: "Incontournables"
  },
  {
    id: 6,
    title: "Formation Pilotage de prestataires",
    category: "Gestion de projet",
    price: "1 528 € HT", 
    rating: 4.9,
    reviews: 31,
    duration: "2 jours",
    modality: "Présentiel / à distance",
    badge: null
  }
];

export const mockEvents = [
  {
    id: 1,
    title: "Réinventer l'engagement et la pensée critique avec l'IA - Soft Skills Break",
    date: "Jeudi 20 novembre 2025",
    location: "A distance",
    type: "Webinar"
  },
  {
    id: 2,
    title: "Gérer son stress et ses émotions – Retrouver son équilibre au travail ? - Soft Skills Break", 
    date: "Jeudi 20 novembre 2025",
    location: "A distance",
    type: "Webinar"
  }
];

export const mockCatalogs = [
  {
    id: 1,
    title: "ESG-CSRD",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2, 
    title: "Catalogue Entreprises 2025",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    title: "Catalogue Avocats 2025",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    title: "Catalogue Soft Skills 2025", 
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    title: "Catalogue Experts-Comptables 2025",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  }
];

export const mockNews = [
  {
    id: 1,
    title: "Facturation électronique : réussir sa mise en conformité en quelques étapes",
    category: "Fiscalité",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    title: "Les dernières actualités à propos des actions de groupe",
    category: "Droit des affaires", 
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    title: "TVA et véhicules de fonction : analyse des opportunités fiscales issues du rescrit du 30 avril 2025",
    category: "Fiscalité",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    title: "Formations certifiantes : mode d'emploi !",
    category: "Gestion de la formation",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    title: "Business plan : six clés méthodologiques pour convaincre les financeurs",
    category: "Gestion - Finance",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    title: "5 conseils pour personnaliser vos parcours de formation", 
    category: "Gestion de la formation",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  }
];

export const mockTestimonials = [
  {
    id: 1,
    text: "Formation toujours très pratique donc très adapté à un public d'avocats.",
    author: "Nadia C."
  },
  {
    id: 2,
    text: "Il est toujours aussi agréable de participer à cette formation, dans ce lieu particulier.",
    author: "Charlotte G."
  },
  {
    id: 3,
    text: "Formation complète avec de l'actualité récente comme l'avis de la cour de cassation publié la veille.",
    author: "Agnes T."
  }
];

export const mockStatistics = {
  trainings: "1500",
  parcours: "150", 
  actualiteTrainings: "200",
  intervenants: "1900",
  rating: "4,7/5"
};

export const mockWhyUsPoints = [
  {
    title: "Analyse personnalisée", 
    description: "Une étude détaillée de votre plan de développement des compétences pour affiner vos besoins de formation"
  },
  {
    title: "Experts praticiens",
    description: "Des intervenants experts et praticiens au fait des nouveaux enjeux et en proximité de votre contexte opérationnel"
  },
  {
    title: "Flexibilité totale",
    description: "Une flexibilité totale de nos modalités de formation pour tous vos projets"
  },
  {
    title: "Multi-spécialiste",
    description: "Un organisme de formation multi spécialiste, une offre couvrant l'ensemble de vos besoins et de vos métiers"
  },
  {
    title: "Accompagnement sur-mesure",
    description: "Un accompagnement sur-mesure de vos projets stratégiques, y compris à l'international"
  }
];
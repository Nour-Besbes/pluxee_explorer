// ============================================================
// PLUXEE EXPLORER – Central Data Store
// ============================================================



export const PLUXEE_STATS = [
  {
    label: "Pays couverts",
    value: "28",
    image: "./world.jpg",
  },
  {
    label: "Clients entreprises",
    value: "500 000+",
    image: "./company.jpg",
  },
  {
    label: "Bénéficiaires",
    value: "36M+",
    image: "./users.png",
  },
  {
    label: "Collaborateurs",
    value: "5 000+",
    image: "./team.png",
  },
  {
    label: "Transactions/an",
    value: "100M+",
    image: "./payement.jpg",
  },
  {
    label: "Affiliés partenaires",
    value: "1,8M+",
    image: "./partners.jpg",
  },
];

export const ACTORS = [
  {
    id: "entreprise-cliente",
    label: "Entreprise Cliente",
    emoji: "🏢",
    color: "#2563eb",
    bgColor: "#dbeafe",
    description:
      "Les entreprises clientes sont les employeurs qui souscrivent aux services Pluxee pour offrir des avantages à leurs salariés. Elles commandent les cartes, définissent les montants, et gèrent leurs commandes via Salesforce.",
    role: "Commanditaire principal des services Pluxee.",
    examples: ["Grandes entreprises industrielles", "PME & startups", "Collectivités publiques", "Multinationales"],
    flux: ["Chargement de cartes", "Commande de titres", "Suivi des contrats"],
  },
  {
    id: "pluxee",
    label: "Pluxee",
    emoji: "🟢",
    color: "#16a34a",
    bgColor: "#dcfce7",
    description:
      "Pluxee (anciennement Sodexo Benefits & Rewards) est l'opérateur central qui orchestre l'ensemble de l'écosystème : traitement des commandes, émission des cartes, gestion des affiliés, et service client.",
    role: "Opérateur et garant de l'écosystème de services aux salariés.",
    examples: ["Pluxee Tunisie", "Pluxee France", "Pluxee Maroc"],
    flux: ["Traitement des commandes", "Émission des cartes", "Gestion des affiliés", "Service client"],
  },
  {
    id: "porteur-carte",
    label: "Porteur de Carte",
    emoji: "👤",
    color: "#7c3aed",
    bgColor: "#ede9fe",
    description:
      "Le porteur de carte est le salarié bénéficiaire qui reçoit et utilise la carte PLX pour ses achats auprès des affiliés partenaires.",
    role: "Utilisateur final bénéficiant des avantages salariaux.",
    examples: ["Salarié d'entreprise", "Agent de la fonction publique"],
    flux: ["Paiement chez un affilié", "Consultation du solde", "Réclamation"],
  },
  {
    id: "affilie",
    label: "Affilié",
    emoji: "🏪",
    color: "#ea580c",
    bgColor: "#ffedd5",
    description:
      "Les affiliés sont les commerçants et prestataires acceptant les cartes PLX. Ils sont intégrés au réseau Pluxee et reçoivent des remboursements via le système de commission.",
    role: "Point d'acceptation de la carte PLX auprès des bénéficiaires.",
    examples: ["Restaurants", "Supermarchés", "Pharmacies", "Stations-service"],
    flux: ["Acceptation de paiement", "Demande de remboursement", "Commission"],
  },
  {
    id: "commission",
    label: "Commission",
    emoji: "💰",
    color: "#ca8a04",
    bgColor: "#fef9c3",
    description:
      "La commission représente la rémunération versée par Pluxee aux affiliés en contrepartie de leur participation au réseau. Elle est calculée automatiquement via les systèmes MSS et Navision.",
    role: "Mécanisme de rémunération des affiliés partenaires.",
    examples: ["Commission restaurant", "Commission grande surface"],
    flux: ["Calcul automatique", "Versement mensuel", "Reporting Finance"],
  },
];

export const APPLICATIONS = [
  {
    id: "salesforce",
    name: "Salesforce",
    emoji: "☁️",
    category: "CRM",
    color: "#00A1E0",
    bgColor: "#e0f2fe",
    department: "Sales & Commercial",
    description:
      "CRM (Customer Relationship Management) utilisé pour gérer l'ensemble du cycle de vente : prospects, opportunités, contrats et suivi client.",
    usedBy: ["Commerciaux", "Managers", "Direction"],
    features: ["Gestion des leads", "Opportunités commerciales", "Suivi client", "Tableaux de bord Sales"],
    flux: "Lead → Opportunity → Client → Contrat",
    keywords: ["crm", "commercial", "lead", "client", "vente", "opportunité"],
  },
  {
    id: "mss",
    name: "MSS",
    emoji: "💳",
    category: "Gestion des cartes",
    color: "#16a34a",
    bgColor: "#dcfce7",
    department: "Opérations",
    description:
      "MSS (Management System for Services) est le système central de gestion des cartes PLX : émission, chargement, soldes et transactions.",
    usedBy: ["Équipe Opérations", "Support Client", "Finance"],
    features: ["Émission de cartes", "Chargement de solde", "Suivi des transactions", "Blocage/déblocage"],
    flux: "Commande → MSS → Émission Carte → Porteur",
    keywords: ["carte", "plx", "chargement", "solde", "transaction", "émission"],
  },
  {
    id: "freshdesk",
    name: "Freshdesk",
    emoji: "🎫",
    category: "Support Client",
    color: "#2da44e",
    bgColor: "#dcfce7",
    department: "Service Client",
    description:
      "Plateforme de gestion des tickets de support client. Permet de suivre, prioriser et résoudre les réclamations des entreprises clientes et des porteurs de cartes.",
    usedBy: ["Service Client", "Support N2", "Managers CS"],
    features: ["Gestion des tickets", "SLA automatique", "Base de connaissances", "Rapports de performance"],
    flux: "Réclamation → Ticket Freshdesk → Agent → Résolution",
    keywords: ["réclamation", "ticket", "support", "client", "problème", "aide"],
  },
  {
    id: "freshcaller",
    name: "Freshcaller",
    emoji: "📞",
    category: "Téléphonie",
    color: "#0ea5e9",
    bgColor: "#e0f2fe",
    department: "Service Client",
    description:
      "Solution de téléphonie cloud intégrée à Freshdesk. Gère les appels entrants et sortants du centre de contact Pluxee.",
    usedBy: ["Agents Centre d'appels", "Superviseurs"],
    features: ["Routage d'appels", "File d'attente", "Enregistrement", "Supervision temps réel"],
    flux: "Appel Client → Freshcaller → Agent → Freshdesk Ticket",
    keywords: ["appel", "téléphone", "centre", "contact", "call", "voix"],
  },
  {
    id: "freshchat",
    name: "Freshchat",
    emoji: "💬",
    category: "Messagerie",
    color: "#8b5cf6",
    bgColor: "#ede9fe",
    department: "Service Client",
    description:
      "Outil de chat en direct permettant aux clients d'échanger en temps réel avec les agents du service client Pluxee.",
    usedBy: ["Agents Service Client", "Bot IA"],
    features: ["Chat en direct", "Chatbot", "Historique conversations", "Intégration Freshdesk"],
    flux: "Message Client → Freshchat → Agent / Bot → Résolution",
    keywords: ["chat", "message", "conversation", "bot", "live"],
  },
  {
    id: "camo",
    name: "CAMO",
    emoji: "🔄",
    category: "Remboursements",
    color: "#ea580c",
    bgColor: "#ffedd5",
    department: "Finance & Opérations",
    description:
      "CAMO est le système de traitement et de remboursement des chèques affiliés. Il automatise le calcul et le versement des remboursements aux commerçants partenaires.",
    usedBy: ["Finance", "Équipe Affiliés", "Comptabilité"],
    features: ["Traitement des chèques", "Calcul de remboursement", "Rapprochement bancaire", "Reporting affiliés"],
    flux: "Chèque Affilié → CAMO → Calcul → Virement Remboursement",
    keywords: ["remboursement", "chèque", "affilié", "virement", "camo", "paiement"],
  },
  {
    id: "navision",
    name: "Navision (BC)",
    emoji: "📊",
    category: "ERP / Comptabilité",
    color: "#0f172a",
    bgColor: "#f1f5f9",
    department: "Finance & Comptabilité",
    description:
      "Microsoft Dynamics NAV (Business Central) est l'ERP de Pluxee Tunisie. Il gère la comptabilité générale, les achats, les ventes et la trésorerie.",
    usedBy: ["Comptables", "Direction Financière", "RH"],
    features: ["Comptabilité générale", "Grand livre", "Gestion budgétaire", "États financiers"],
    flux: "Facture → Navision → Validation → Comptabilisation",
    keywords: ["comptabilité", "finance", "erp", "navision", "facture", "budget", "trésorerie"],
  },
  {
    id: "openbee",
    name: "Open Bee",
    emoji: "📄",
    category: "GED",
    color: "#f59e0b",
    bgColor: "#fef3c7",
    department: "Tous départements",
    description:
      "Open Bee est la plateforme de Gestion Électronique de Documents (GED) de Pluxee. Elle centralise, archive et permet la recherche de tous les documents officiels.",
    usedBy: ["Tous les départements", "Direction", "RH"],
    features: ["Archivage numérique", "Recherche plein texte", "Workflow validation", "Signature électronique"],
    flux: "Document → Scan → Open Bee → Archivage → Consultation",
    keywords: ["document", "ged", "archive", "fichier", "numérisation", "open bee"],
  },
  {
  id: "corpas",
  name: "Corpas",
  emoji: "📦",
  category: "Sales / Orders",
  color: "#65cd0a",
  bgColor: "#dbeafe",
  department: "Gestion des commandes clients",
  description:
    "Corpas est le système utilisé pour gérer les commandes de chèques passées par les clients. Il permet le traitement, le suivi et la validation des commandes de chèques (repas, cadeau, habillement, loisirs).",
  usedBy: ["Sales", "Finance", "Customer Care", "Charge de compte"],
  features: [
    "Création de commandes de chèques",
    "Suivi des commandes",
    "Validation des commandes",
    "Gestion des statuts",
    "Historique des commandes"
  ],
  flux: "Client → Commande → Corpas → Validation → Production des chèques → Livraison",
  keywords: [
    "corpas",
    "commande",
    "chèques",
    "client",
    "sales",
    "order",
    "voucher"
  ]
},
];

export const BUSINESS_FLOWS = [
  {
    id: "chargement-carte",
    title: "Chargement des Cartes PLX",
    emoji: "💳",
    color: "#2563eb",
    description: "Flux complet de commande et chargement d'une carte PLX pour un salarié bénéficiaire.",
    steps: [
      { label: "Entreprise Cliente", sublabel: "Passe une commande", emoji: "🏢", color: "#dbeafe" },
      { label: "Salesforce", sublabel: "Enregistrement commande", emoji: "☁️", color: "#e0f2fe" },
      { label: "Pluxee Ops", sublabel: "Validation & traitement", emoji: "🟢", color: "#dcfce7" },
      { label: "MSS", sublabel: "Chargement du solde", emoji: "💳", color: "#dcfce7" },
      { label: "Carte PLX", sublabel: "Mise à disposition", emoji: "✅", color: "#d1fae5" },
      { label: "Porteur", sublabel: "Reçoit la carte chargée", emoji: "👤", color: "#ede9fe" },
    ],
  },
  {
    id: "paiement-affilie",
    title: "Paiement chez un Affilié",
    emoji: "🏪",
    color: "#ea580c",
    description: "Flux d'un achat effectué par un porteur de carte chez un commerçant affilié, jusqu'à la commission.",
    steps: [
      { label: "Porteur de Carte", sublabel: "Effectue un achat", emoji: "👤", color: "#ede9fe" },
      { label: "Affilié", sublabel: "Accepte la carte PLX", emoji: "🏪", color: "#ffedd5" },
      { label: "MSS", sublabel: "Débit du solde", emoji: "💳", color: "#dcfce7" },
      { label: "CAMO", sublabel: "Calcul remboursement", emoji: "🔄", color: "#ffedd5" },
      { label: "Commission", sublabel: "Versement affilié", emoji: "💰", color: "#fef9c3" },
      { label: "Navision", sublabel: "Comptabilisation", emoji: "📊", color: "#f1f5f9" },
    ],
  },
  {
    id: "reclamation",
    title: "Traitement d'une Réclamation",
    emoji: "🎫",
    color: "#7c3aed",
    description: "Flux de gestion d'une réclamation client, de la réception jusqu'à la résolution.",
    steps: [
      { label: "Client / Porteur", sublabel: "Soumet une réclamation", emoji: "👤", color: "#ede9fe" },
      { label: "Freshcaller / Freshchat", sublabel: "Canal de contact", emoji: "📞", color: "#e0f2fe" },
      { label: "Freshdesk", sublabel: "Création ticket", emoji: "🎫", color: "#dcfce7" },
      { label: "Agent Support", sublabel: "Analyse & traitement", emoji: "👨‍💼", color: "#fce7f3" },
      { label: "MSS (si carte)", sublabel: "Action corrective", emoji: "💳", color: "#dcfce7" },
      { label: "Résolution", sublabel: "Ticket fermé, client informé", emoji: "✅", color: "#d1fae5" },
    ],
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Quel système permet de gérer les cartes PLX (émission, chargement, solde) ?",
    options: ["Salesforce", "MSS", "Navision", "Open Bee"],
    answer: 1,
    explanation: "MSS (Management System for Services) est le cœur opérationnel de gestion des cartes PLX.",
  },
  {
    id: 2,
    question: "Quel département utilise principalement Salesforce ?",
    options: ["Finance & Comptabilité", "Ressources Humaines", "Sales & Commercial", "Opérations"],
    answer: 2,
    explanation: "Salesforce est le CRM utilisé par les équipes Sales pour gérer leads, opportunités et clients.",
  },
  {
    id: 3,
    question: "À quoi sert CAMO chez Pluxee ?",
    options: [
      "Archiver les documents",
      "Gérer les congés",
      "Traiter les remboursements des chèques affiliés",
      "Suivre les tickets clients",
    ],
    answer: 2,
    explanation: "CAMO automatise le traitement et le remboursement des chèques soumis par les affiliés partenaires.",
  },
  {
    id: 4,
    question: "Quel outil Pluxee utilise-t-il pour la comptabilité générale et l'ERP ?",
    options: ["Corpas", "Open Bee", "Freshdesk", "Navision (Business Central)"],
    answer: 3,
    explanation: "Microsoft Dynamics NAV (Navision / Business Central) est l'ERP de Pluxee Tunisie.",
  },
  {
    id: 5,
    question: "Quel système gère les commandes de chèques passées par le client ?",
    options: ["MSS", "Corpas", "Freshcaller", "CAMO"],
    answer: 1,
    explanation: "Corpas est le système utilisé pour gérer les commandes de chèques passées par les clients.",
  },
  {
    id: 6,
    question: "Lorsqu'un client appelle le support Pluxee, quel outil gère l'appel téléphonique ?",
    options: ["Freshchat", "Salesforce", "Freshcaller", "Open Bee"],
    answer: 2,
    explanation: "Freshcaller est la solution de téléphonie cloud qui gère les appels entrants du centre de contact.",
  },
  {
    id: 7,
    question: "Quel est le rôle d'un 'Affilié' dans l'écosystème Pluxee ?",
    options: [
      "Un employeur qui commande des cartes",
      "Un salarié bénéficiaire",
      "Un commerçant acceptant la carte PLX",
      "Un responsable comptable",
    ],
    answer: 2,
    explanation:
      "L'affilié est un commerçant partenaire (restaurant, supermarché…) qui accepte la carte PLX comme moyen de paiement.",
  },
  {
    id: 8,
    question: "Qu'est-ce qu'Open Bee ?",
    options: [
      "Un CRM pour la gestion commerciale",
      "Une GED pour l'archivage des documents",
      "Un système de paiement en ligne",
      "Un outil de chat client",
    ],
    answer: 1,
    explanation: "Open Bee est la plateforme de Gestion Électronique de Documents (GED) centralisant tous les fichiers officiels.",
  },
  {
    id: 9,
    question: "Dans le flux de chargement de carte, quel est l'ordre correct ?",
    options: [
      "MSS → Salesforce → Pluxee → Porteur",
      "Porteur → Pluxee → MSS → Entreprise",
      "Entreprise → Salesforce → Pluxee → MSS → Carte PLX → Porteur",
      "Freshdesk → MSS → Navision → Porteur",
    ],
    answer: 2,
    explanation:
      "Le flux complet : l'entreprise commande via Salesforce, Pluxee traite, MSS charge la carte, le porteur la reçoit.",
  },
  {
    id: 10,
    question: "Pluxee était anciennement connue sous quel nom ?",
    options: ["Edenred", "Sodexo Benefits & Rewards", "Up Group", "Natixis Intertitres"],
    answer: 1,
    explanation:
      "Pluxee est l'ancienne branche Benefits & Rewards de Sodexo, devenue indépendante et rebaptisée Pluxee.",
  },
];

export const ONBOARDING_STEPS = [
  {
    id: 1,
    title: "Découvrir Pluxee",
    description: "Comprendre la mission, l'histoire et les produits de Pluxee.",
    icon: "🏢",
    module: "home",
    duration: "15 min",
    color: "#2563eb",
  },
  {
    id: 2,
    title: "Les Acteurs de l'Écosystème",
    description: "Identifier les rôles : entreprises clientes, porteurs, affiliés, commissions.",
    icon: "🗺️",
    module: "ecosystem",
    duration: "20 min",
    color: "#16a34a",
  },
  {
    id: 3,
    title: "Les Applications Métier",
    description: "Découvrir les 9 outils clés : Salesforce, MSS, Freshdesk, CAMO, Navision…",
    icon: "⚙️",
    module: "apps",
    duration: "25 min",
    color: "#7c3aed",
  },
  {
    id: 4,
    title: "Les Flux Métier",
    description: "Comprendre les 3 flux principaux : chargement, paiement, réclamation.",
    icon: "🔄",
    module: "ecosystem",
    duration: "20 min",
    color: "#ea580c",
  },
  {
    id: 5,
    title: "Quiz de Validation",
    description: "Testez vos connaissances avec 10 questions sur l'écosystème Pluxee.",
    icon: "🏆",
    module: "quiz",
    duration: "10 min",
    color: "#ca8a04",
  },
];

export const AI_KNOWLEDGE_BASE = [
  {
    keywords: ["camo", "remboursement", "chèque", "cheque", "affilié remboursement"],
    answer:
      "CAMO est utilisé pour le remboursement et le traitement des chèques affiliés. Il automatise le calcul des montants à rembourser aux commerçants partenaires et déclenche les virements bancaires correspondants.",
  },
  {
    keywords: ["navision", "finance", "comptabilité", "erp", "business central"],
    answer:
      "Navision (Microsoft Dynamics Business Central) est utilisé par le département Finance & Comptabilité. Il gère la comptabilité générale, les achats, les ventes, la trésorerie et les états financiers de Pluxee Tunisie.",
  },
  {
    keywords: ["salesforce", "crm", "commercial", "lead", "vente"],
    answer:
      "Salesforce est le CRM (Customer Relationship Management) utilisé par les équipes Sales & Commercial. Il permet de gérer les leads, les opportunités commerciales, et de suivre les clients tout au long du cycle de vente.",
  },
  {
    keywords: ["mss", "carte", "chargement", "solde", "transaction", "plx"],
    answer:
      "MSS (Management System for Services) est le système central de gestion des cartes PLX. Il gère l'émission, le chargement, la consultation des soldes et le suivi des transactions des porteurs de cartes.",
  },
  {
    keywords: ["freshdesk", "ticket", "réclamation", "support", "client"],
    answer:
      "Freshdesk est la plateforme de gestion des tickets de support client. Lorsqu'un client ou porteur soumet une réclamation, un ticket est créé, assigné à un agent, et suivi jusqu'à sa résolution.",
  },
  {
    keywords: ["freshcaller", "appel", "téléphone", "call", "voix"],
    answer:
      "Freshcaller est la solution de téléphonie cloud de Pluxee. Elle gère les appels entrants et sortants du centre de contact, avec routage automatique, files d'attente et supervision en temps réel.",
  },
  {
    keywords: ["freshchat", "chat", "message", "bot", "live"],
    answer:
      "Freshchat est l'outil de messagerie instantanée de Pluxee permettant aux clients d'échanger en temps réel avec les agents ou un chatbot. Il est intégré à Freshdesk pour créer des tickets automatiquement.",
  },
  {
    keywords: ["open bee", "openbee", "ged", "document", "archive"],
    answer:
      "Open Bee est la plateforme de Gestion Électronique de Documents (GED) de Pluxee. Elle centralise, archive et permet la recherche de tous les documents officiels avec signature électronique et workflows de validation.",
  },
  {
    keywords: ["corpas", "rh", "congé", "paie", "employé", "ressources humaines"],
    answer:
      "Corpas est le SIRH (Système d'Information Ressources Humaines) de Pluxee. Il gère les dossiers des employés, les demandes de congés, les fiches de paie et le pointage.",
  },
  {
    keywords: ["affilié", "commerçant", "partenaire", "réseau"],
    answer:
      "Un affilié est un commerçant partenaire (restaurant, supermarché, pharmacie…) qui accepte la carte PLX comme moyen de paiement. En contrepartie, il reçoit une commission versée par Pluxee via le système CAMO.",
  },
  {
    keywords: ["porteur", "bénéficiaire", "salarié", "carte"],
    answer:
      "Le porteur de carte est le salarié bénéficiaire qui reçoit la carte PLX de son employeur. Il peut l'utiliser pour payer chez les affiliés partenaires du réseau Pluxee.",
  },
  {
    keywords: ["flux", "processus", "chargement", "commande"],
    answer:
      "Le flux de chargement de carte suit ce parcours : Entreprise Cliente → Salesforce (commande) → Pluxee Opérations (validation) → MSS (chargement) → Carte PLX → Porteur (reçoit la carte chargée).",
  },
  {
    keywords: ["pluxee", "entreprise", "mission", "produit", "historique"],
    answer:
      "Pluxee (anciennement Sodexo Benefits & Rewards) est un leader mondial des avantages salariaux présent dans 28 pays. Sa mission est d'améliorer la qualité de vie des salariés via des solutions d'avantages (titres-restaurant, cartes cadeaux, avantages mobilité…).",
  },
];


export const DEPARTMENTS = [
  {
    id: "sales",
    name: "Sales (Commercial)",
    emoji: "📈",
    color: "#2563eb",
    bgColor: "#dbeafe",
    teamSize: "Équipe commerciale",
    mission: "Développer le portefeuille client B2B et assurer la croissance commerciale de Pluxee en Tunisie.",
    responsibilities: [
      "Prospection et acquisition de nouveaux clients entreprises",
      "Gestion et fidélisation du portefeuille client existant",
      "Élaboration de propositions commerciales personnalisées",
      "Négociation et signature des contrats",
      "Suivi des objectifs de vente et reporting commercial",
      "Organisation de présentations produits et démonstrations",
      "Veille concurrentielle et analyse du marché"
    ],
    tools: ["Salesforce", "Corpas", "Navision", "Excel"],
    keyMetrics: [
      { label: "Clients B2B", value: "500K+" },
      { label: "Taux de conversion", value: "35%" },
      { label: "CA annuel", value: "150M+ TND" }
    ]
  },
  {
    id: "customer-care",
    name: "Relation Client / Call Center",
    emoji: "🎧",
    color: "#7c3aed",
    bgColor: "#ede9fe",
    teamSize: "Centre de contact",
    mission: "Assurer un support client de qualité et résoudre efficacement les réclamations des entreprises clientes et des porteurs de cartes.",
    responsibilities: [
      "Réception et traitement des appels entrants (clients et porteurs)",
      "Gestion des réclamations via Freshdesk (tickets)",
      "Support par chat en direct (Freshchat)",
      "Résolution des incidents liés aux cartes PLX (blocage, solde, etc.)",
      "Suivi de la satisfaction client (enquêtes NPS)",
      "Escalade des cas complexes vers les équipes N2/N3",
      "Mise à jour de la base de connaissances (FAQ)"
    ],
    tools: ["Freshdesk", "Freshcaller", "Freshchat", "MSS", "Salesforce"],
    keyMetrics: [
      { label: "Appels/mois", value: "15K+" },
      { label: "Tickets traités", value: "12K+/mois" },
      { label: "Temps de réponse", value: "< 2 min" },
      { label: "Taux de résolution", value: "85%" }
    ]
  },
  {
    id: "it",
    name: "IT (Technologies de l'Information)",
    emoji: "💻",
    color: "#0ea5e9",
    bgColor: "#e0f2fe",
    teamSize: "Équipe technique",
    mission: "Développer, maintenir et sécuriser l'infrastructure technique et les applications métier de Pluxee.",
    responsibilities: [
      "Maintenance et évolution des applications (MSS, Salesforce, CAMO, etc.)",
      "Développement de nouvelles fonctionnalités",
      "Support technique niveau 3 (résolution d'incidents critiques)",
      "Gestion de la sécurité informatique et protection des données",
      "Administration des bases de données",
      "Gestion des projets IT et déploiements",
      "Intégration avec les systèmes partenaires (banques, TPE, etc.)"
    ],
    tools: ["MSS", "Salesforce", "Navision", "CAMO", "Corpas", "Open Bee", "Azure", "SQL Server", "GitHub"],
    keyMetrics: [
      { label: "Disponibilité système", value: "99.9%" },
      { label: "Incidents résolus", value: "95%/24h" },
      { label: "Projets IT/an", value: "12+" }
    ]
  },
  {
    id: "affiliation",
    name: "Affiliation",
    emoji: "🏪",
    color: "#ca8a04",
    bgColor: "#fef9c3",
    teamSize: "Équipe réseau partenaires",
    mission: "Développer et gérer le réseau de commerçants affiliés acceptant les cartes PLX.",
    responsibilities: [
      "Prospection et recrutement de nouveaux affiliés (restaurants, supermarchés, pharmacies...)",
      "Contractualisation et intégration des nouveaux partenaires",
      "Formation des commerçants sur l'utilisation du système PLX",
      "Support et accompagnement des affiliés",
      "Gestion des commissions et remboursements via CAMO",
      "Suivi de la satisfaction des affiliés",
      "Animation du réseau et organisation d'événements partenaires"
    ],
    tools: ["CAMO", "Salesforce", "MSS", "Excel", "Navision"],
    keyMetrics: [
      { label: "Affiliés actifs", value: "18K+" },
      { label: "Nouveaux/mois", value: "250+" },
      { label: "Taux de rétention", value: "88%" }
    ]
  },
  {
    id: "marketing",
    name: "Marketing",
    emoji: "📣",
    color: "#ec4899",
    bgColor: "#fce7f3",
    teamSize: "Équipe marketing & communication",
    mission: "Développer la notoriété de la marque Pluxee et stimuler l'engagement des porteurs de cartes et des entreprises clientes.",
    responsibilities: [
      "Conception et déploiement de campagnes marketing B2B et B2C",
      "Gestion des réseaux sociaux et community management",
      "Organisation d'événements et partenariats stratégiques",
      "Création de contenus promotionnels (vidéos, visuels, newsletters)",
      "Communication interne et externe",
      "Analyse des performances marketing (KPIs, ROI)",
      "Support aux équipes Sales avec des outils marketing"
    ],
    tools: ["Salesforce Marketing Cloud", "Canva", "Google Analytics", "Mailchimp", "Facebook Ads"],
    keyMetrics: [
      { label: "Campagnes/an", value: "30+" },
      { label: "Taux d'engagement", value: "22%" },
      { label: "Porteurs actifs", value: "36M+" }
    ]
  },
  {
    id: "finance",
    name: "Finance & Comptabilité",
    emoji: "💰",
    color: "#ea580c",
    bgColor: "#ffedd5",
    teamSize: "Équipe finance",
    mission: "Gérer la comptabilité générale, la facturation clients, les remboursements affiliés et assurer la santé financière de Pluxee.",
    responsibilities: [
      "Comptabilité générale et analytique",
      "Facturation des entreprises clientes",
      "Traitement des remboursements des affiliés via CAMO",
      "Gestion de la trésorerie et des flux financiers",
      "Rapprochements bancaires",
      "Reporting financier mensuel et annuel",
      "Contrôle budgétaire et analyse des écarts",
      "Audit et conformité financière"
    ],
    tools: ["Navision (Business Central)", "CAMO", "Excel", "Power BI"],
    keyMetrics: [
      { label: "Transactions/an", value: "100M+" },
      { label: "Remboursements/mois", value: "25M TND" },
      { label: "Factures émises", value: "60K+/an" }
    ]
  }
];
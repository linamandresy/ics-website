import type { Locale } from "@/lib/i18n";

export type CaseStudyKind = "ics-client" | "founder-experience" | "technical-work";
export type CaseStudyStatus = "published" | "in-progress";

export type CaseStudy = {
  slug: string;
  project: string;
  logo?: string;
  logoAlt?: string;
  /** When false, logo has a light background and skips the dark mark container on cards. */
  logoContained?: boolean;
  kind: CaseStudyKind;
  status: CaseStudyStatus;
  summary: string;
  challenge: string;
  solution: string;
  technology: string[];
  architecture: string;
  outcome: string;
  role: string;
  liveUrl?: string;
  repoUrl?: string;
};

const kindLabelByLocale: Record<Locale, Record<CaseStudyKind, string>> = {
  en: {
    "ics-client": "ICS client project",
    "founder-experience": "Founder experience",
    "technical-work": "Selected technical work",
  },
  fr: {
    "ics-client": "Projet client ICS",
    "founder-experience": "Expérience de la fondatrice",
    "technical-work": "Travaux techniques sélectionnés",
  },
};

const kindNoteByLocale: Record<Locale, Record<CaseStudyKind, string>> = {
  en: {
    "ics-client":
      "Work delivered by ICS for a client. Published only when it can be described accurately.",
    "founder-experience":
      "Professional delivery by the founder before ICS existed. Proof of capability — not an ICS client engagement.",
    "technical-work":
      "Selected products and systems built by the founder. Not ICS client work.",
  },
  fr: {
    "ics-client":
      "Travail livré par ICS pour un client. Publié seulement lorsqu’il peut être décrit avec exactitude.",
    "founder-experience":
      "Livraison professionnelle par la fondatrice avant qu’ICS n’existe. Preuve de capacité — pas un mandat client d’ICS.",
    "technical-work":
      "Produits et systèmes sélectionnés construits par la fondatrice. Pas du travail client d’ICS.",
  },
};

const icsClientProjectsByLocale: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "ath-madagascar",
      project: "ATH",
      logo: "/clients/ath.png",
      logoAlt: "ATH logo",
      kind: "ics-client",
      status: "in-progress",
      summary:
        "ICS is building ATH’s public website and a system to manage construction projects and day-to-day workflow — an ongoing client engagement in Madagascar.",
      challenge:
        "ATH, a construction company in Madagascar, needed a professional web presence and clearer tooling for how construction projects are planned, tracked, and coordinated — not disconnected spreadsheets and ad hoc processes.",
      solution:
        "ICS is delivering a client website and a workflow management system for construction project operations — from project visibility through day-to-day coordination across the team.",
      technology: ["Next.js", "TypeScript"],
      architecture:
        "A public marketing website paired with an internal system for construction project and workflow management. Exact service topology and deployment details will be published when the engagement allows.",
      outcome:
        "In progress. ICS is actively developing ATH’s website and construction workflow system. No launch dates, user counts, or performance metrics are claimed here.",
      role: "ICS client project — ICS is designing and building ATH’s website and construction workflow management system. Ongoing engagement in Madagascar. Not founder-era work and not delivered through BICI.",
    },
  ],
  fr: [
    {
      slug: "ath-madagascar",
      project: "ATH",
      logo: "/clients/ath.png",
      logoAlt: "Logo ATH",
      kind: "ics-client",
      status: "in-progress",
      summary:
        "ICS développe le site Web public d’ATH et un système pour gérer les projets de construction et le flux de travail au quotidien — un mandat client en cours à Madagascar.",
      challenge:
        "ATH, une entreprise de construction à Madagascar, avait besoin d’une présence Web professionnelle et d’outils plus clairs pour planifier, suivre et coordonner les projets de construction — pas de feuilles de calcul déconnectées et de processus ad hoc.",
      solution:
        "ICS livre un site Web client et un système de gestion des flux de travail pour les opérations de projets de construction — de la visibilité sur les projets à la coordination au quotidien au sein de l’équipe.",
      technology: ["Next.js", "TypeScript"],
      architecture:
        "Un site Web marketing public jumelé à un système interne pour la gestion des projets de construction et des flux de travail. La topologie exacte des services et les détails de déploiement seront publiés lorsque le mandat le permettra.",
      outcome:
        "En cours. ICS développe activement le site Web d’ATH et le système de flux de travail pour la construction. Aucune date de lancement, volume d’utilisateurs ni mesure de performance n’est allégué ici.",
      role: "Projet client ICS — ICS conçoit et développe le site Web d’ATH et le système de gestion des flux de travail pour la construction. Mandat en cours à Madagascar. Pas un travail de l’ère de la fondatrice et pas livré par l’entremise de BICI.",
    },
  ],
};

const founderExperienceByLocale: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "bici-madagascar",
      project: "BICI Madagascar",
      logo: "/clients/bici.png",
      kind: "founder-experience",
      status: "published",
      summary:
        "Independent consulting engagement: the founder served BICI Madagascar as IT Project Manager & Lead Developer — a client relationship, not a delivery partnership for ICS.",
      challenge:
        "BICI Madagascar needed software engineering leadership and delivery on client platforms. The founder was engaged as an independent consultant / sole proprietor, not as BICI staff, and not as an ICS company contractor — ICS did not yet exist.",
      solution:
        "Served as IT Project Manager and Lead Developer across the engagement: technical leadership, project management, and hands-on development. Enterprise ad-management and e-commerce platforms from this period are documented separately as founder experience. ICS does not claim BICI’s organisation, staff, or client list.",
      technology: ["Java", "Spring", "Angular", "PostgreSQL", "Oracle", "Python", "Docker", "GCP"],
      architecture:
        "Not a single product ICS owns. Work sat inside BICI’s client engagements. This entry documents the customer relationship — BICI as client of the founder’s independent consulting — not a named product ICS built or operates.",
      outcome:
        "A completed independent consulting engagement (Dec 2021 – Dec 2024). Proof of capability. Not an ICS client project, not a Madagascar delivery partner of ICS, and not a claim that ICS built BICI or inherited BICI’s clients.",
      role: "Founder experience before ICS. Independent consultant / sole proprietor — IT Project Manager & Lead Developer, serving BICI as a client. Not an ICS client engagement, and not a delivery partnership.",
    },
    {
      slug: "vidyvarotra",
      project: "VidyVarotra",
      logo: "/clients/vidyvarotra.png",
      kind: "founder-experience",
      status: "published",
      summary:
        "Digital advertising platform for ONET Group International — publish, manage, and promote advertisements on a scalable web application.",
      challenge:
        "ONET Group International needed a digital advertising platform: businesses had to publish, manage, and promote advertisements through a web application that could be operated at scale.",
      solution:
        "Designed and optimised the platform end-to-end. Delivery covered the advertising workflow — from publication through management and promotion — as a production web application.",
      technology: ["Java", "JSP", "PostgreSQL", "Docker"],
      architecture:
        "Java/JSP web application on PostgreSQL, containerised with Docker. Exact service topology beyond this stack is not published here.",
      outcome:
        "A live digital advertising platform for ONET Group International. No user counts, revenue, or performance figures are claimed here beyond what has been published by the founder.",
      role: "Founder experience before ICS. Independent consultant / sole proprietor — IT project manager and lead developer. Not an ICS client engagement.",
      liveUrl: "https://www.vidyvarotra.mg",
    },
    {
      slug: "ketrika",
      project: "Ketrika",
      logo: "/clients/ketrika.png",
      logoAlt: "Ketrika logo",
      kind: "founder-experience",
      status: "published",
      summary:
        "Enterprise e-commerce platform: product and customer management, inventory integration, REST APIs, and an AI-powered recommendation engine.",
      challenge:
        "An enterprise commerce operation needed a platform that could scale: catalogue and customer management, inventory integration, and personalised product suggestions — not a brochure site.",
      solution:
        "Built as an enterprise e-commerce system with product and customer management, inventory integration, REST APIs, and an AI-powered recommendation engine for personalised shopping. This was one of two enterprise platforms (ad-management and e-commerce) delivered during the independent consulting period.",
      technology: ["Java", "Spring Boot", "PostgreSQL", "Angular", "GCP"],
      architecture:
        "Java / Spring Boot backend, Angular frontend, PostgreSQL, hosted on GCP. REST APIs connect catalogue, customers, and inventory. A separate recommendation engine (Python / scikit-learn / FastAPI) was integrated for product suggestions.",
      outcome:
        "Ketrika is a live enterprise commerce platform. Personal contribution versus the wider product team is described at the level the public sources support; ICS did not build this product.",
      role: "Founder experience before ICS. Lead development and business analysis on enterprise e-commerce during independent consulting. Not an ICS client engagement.",
      liveUrl: "https://www.ketrika.com",
    },
  ],
  fr: [
    {
      slug: "bici-madagascar",
      project: "BICI Madagascar",
      logo: "/clients/bici.png",
      kind: "founder-experience",
      status: "published",
      summary:
        "Mandat de consultation indépendante : la fondatrice a servi BICI Madagascar comme cheffe de projet TI et développeuse principale — une relation client, pas un partenariat de livraison pour ICS.",
      challenge:
        "BICI Madagascar avait besoin de leadership en ingénierie logicielle et de livraison sur des plateformes clients. La fondatrice a été retenue comme consultante indépendante / entreprise individuelle, pas comme membre du personnel de BICI, et pas comme contractante d’ICS — ICS n’existait pas encore.",
      solution:
        "Servir comme cheffe de projet TI et développeuse principale tout au long du mandat : leadership technique, gestion de projet et développement pratique. Les plateformes d’entreprise de gestion publicitaire et de commerce électronique de cette période sont documentées séparément comme expérience de la fondatrice. ICS ne revendique ni l’organisation, ni le personnel, ni la liste de clients de BICI.",
      technology: ["Java", "Spring", "Angular", "PostgreSQL", "Oracle", "Python", "Docker", "GCP"],
      architecture:
        "Pas un produit unique dont ICS est propriétaire. Le travail s’inscrivait dans les mandats clients de BICI. Cette fiche documente la relation client — BICI comme cliente de la consultation indépendante de la fondatrice — pas un produit nommé qu’ICS a construit ou qu’elle exploite.",
      outcome:
        "Un mandat de consultation indépendante mené à terme (déc. 2021 – déc. 2024). Preuve de capacité. Pas un projet client d’ICS, pas un partenaire de livraison d’ICS à Madagascar, et pas une allégation qu’ICS a construit BICI ou hérité de ses clients.",
      role: "Expérience de la fondatrice avant ICS. Consultante indépendante / entreprise individuelle — cheffe de projet TI et développeuse principale, au service de BICI comme cliente. Pas un mandat client d’ICS, et pas un partenariat de livraison.",
    },
    {
      slug: "vidyvarotra",
      project: "VidyVarotra",
      logo: "/clients/vidyvarotra.png",
      kind: "founder-experience",
      status: "published",
      summary:
        "Plateforme de publicité numérique pour ONET Group International — publier, gérer et promouvoir des annonces sur une application web évolutive.",
      challenge:
        "ONET Group International avait besoin d’une plateforme de publicité numérique : les entreprises devaient publier, gérer et promouvoir des annonces par une application web pouvant être exploitée à grande échelle.",
      solution:
        "Concevoir et optimiser la plateforme de bout en bout. La livraison couvrait le flux publicitaire — de la publication à la gestion et à la promotion — sous forme d’application web en production.",
      technology: ["Java", "JSP", "PostgreSQL", "Docker"],
      architecture:
        "Application web Java/JSP sur PostgreSQL, conteneurisée avec Docker. La topologie exacte des services au-delà de cet ensemble n’est pas publiée ici.",
      outcome:
        "Une plateforme de publicité numérique en ligne pour ONET Group International. Aucun volume d’utilisateurs, chiffre d’affaires ou résultat de performance n’est allégué ici au-delà de ce que la fondatrice a publié.",
      role: "Expérience de la fondatrice avant ICS. Consultante indépendante / entreprise individuelle — cheffe de projet TI et développeuse principale. Pas un mandat client d’ICS.",
      liveUrl: "https://www.vidyvarotra.mg",
    },
    {
      slug: "ketrika",
      project: "Ketrika",
      logo: "/clients/ketrika.png",
      logoAlt: "Logo Ketrika",
      kind: "founder-experience",
      status: "published",
      summary:
        "Plateforme de commerce électronique d’entreprise : gestion des produits et des clients, intégration des stocks, API REST et moteur de recommandation alimenté par l’IA.",
      challenge:
        "Une opération de commerce d’entreprise avait besoin d’une plateforme capable de croître : gestion du catalogue et des clients, intégration des stocks et suggestions de produits personnalisées — pas un site vitrine.",
      solution:
        "Construire un système de commerce électronique d’entreprise avec gestion des produits et des clients, intégration des stocks, API REST et un moteur de recommandation alimenté par l’IA pour un achat personnalisé. C’était l’une des deux plateformes d’entreprise (gestion publicitaire et commerce électronique) livrées pendant la période de consultation indépendante.",
      technology: ["Java", "Spring Boot", "PostgreSQL", "Angular", "GCP"],
      architecture:
        "Serveur Java / Spring Boot, interface Angular, PostgreSQL, hébergé sur GCP. Des API REST relient le catalogue, les clients et les stocks. Un moteur de recommandation distinct (Python / scikit-learn / FastAPI) a été intégré pour les suggestions de produits.",
      outcome:
        "Ketrika est une plateforme de commerce d’entreprise en ligne. La contribution personnelle par rapport à l’équipe produit plus large est décrite au niveau que les sources publiques permettent; ICS n’a pas construit ce produit.",
      role: "Expérience de la fondatrice avant ICS. Développement principal et analyse d’affaires sur le commerce électronique d’entreprise pendant la consultation indépendante. Pas un mandat client d’ICS.",
      liveUrl: "https://www.ketrika.com",
    },
  ],
};

const selectedTechnicalWorkByLocale: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "gasypart",
      project: "GasyPart",
      kind: "technical-work",
      status: "published",
      summary:
        "Automotive marketplace connecting customers in Madagascar with suppliers in Canada — cross-border commerce and export logistics for parts.",
      challenge:
        "Buyers in Madagascar and suppliers in Canada needed a clearer path for automotive parts: catalogue, fitment, and the logistics of getting parts across that corridor.",
      solution:
        "A marketplace for purchasing, selling, and shipping automotive parts, designed to simplify cross-border commerce and streamline export logistics between Canada and Madagascar.",
      technology: ["Next.js", "TypeScript"],
      architecture:
        "Next.js / TypeScript web application. Public demo at gasypart.vercel.app. Deeper infrastructure is not claimed beyond what the public repo and live site show.",
      outcome:
        "A working marketplace that makes the Canada–Madagascar corridor concrete: customers in Madagascar, suppliers in Canada, one product surface. Catalogue size and ratings shown on the demo are not repeated here as verified ICS metrics.",
      role: "Selected technical work by the founder. Not an ICS client engagement.",
      liveUrl: "https://gasypart.vercel.app",
      repoUrl: "https://github.com/linamandresy/gasypart",
    },
    {
      slug: "mentora",
      project: "Mentora",
      kind: "technical-work",
      status: "published",
      summary:
        "Mentorship platform connecting mentors and mentees through matching, collaboration tools, and progress tracking.",
      challenge:
        "Mentorship is often informal and hard to sustain. Mentors and mentees needed a structured way to match, collaborate, and track progress.",
      solution:
        "A mentorship platform for professional matching, collaboration tools, and progress tracking — making mentorship more accessible and structured.",
      technology: ["Next.js", "TypeScript"],
      architecture:
        "Next.js / TypeScript application. Public repository: github.com/linamandresy/mentora-app.",
      outcome:
        "A mentorship product built and published as selected technical work. No user or engagement metrics are claimed.",
      role: "Selected technical work by the founder. Not an ICS client engagement.",
      repoUrl: "https://github.com/linamandresy/mentora-app",
    },
    {
      slug: "ekaly",
      project: "Ekaly",
      kind: "technical-work",
      status: "published",
      summary:
        "Restaurant and food-delivery management system with role-based dashboards and real-time order handling on the MEAN stack.",
      challenge:
        "A restaurant / food-delivery operation needed role-based tools for customers and admins, including order handling, not a static menu site.",
      solution:
        "Full-stack restaurant and food-delivery management with role-based dashboards, real-time order handling, and a responsive Angular UI.",
      technology: ["MongoDB", "Express.js", "Angular", "Node.js"],
      architecture:
        "MEAN stack: MongoDB, Express.js, Angular, Node.js. Public repository: github.com/linamandresy/ekaly-lina.",
      outcome:
        "A complete restaurant and delivery management system as selected technical work. No order-volume or revenue figures are claimed.",
      role: "Selected technical work by the founder. Not an ICS client engagement.",
      repoUrl: "https://github.com/linamandresy/ekaly-lina",
    },
    {
      slug: "ai-recommendation-engine",
      project: "AI Recommendation Engine",
      kind: "technical-work",
      status: "published",
      summary:
        "Machine-learning recommendation engine integrated into an enterprise e-commerce platform — collaborative filtering and content-based suggestions.",
      challenge:
        "An enterprise e-commerce catalogue needed personalised product suggestions without turning the storefront into a black box.",
      solution:
        "A recommendation engine using collaborative filtering and content-based techniques, exposed through FastAPI and consumed from an Angular storefront.",
      technology: ["Python", "scikit-learn", "FastAPI", "Angular"],
      architecture:
        "Python / scikit-learn models served via FastAPI, integrated with an Angular frontend on the enterprise commerce platform.",
      outcome:
        "Integrated into an enterprise e-commerce platform to deliver personalised product suggestions. No conversion-rate or revenue results are stated here.",
      role: "Selected technical work by the founder, integrated into enterprise e-commerce delivery. Not an ICS client engagement.",
    },
    {
      slug: "power-pulse-gym",
      project: "Power Pulse Gym",
      logo: "/clients/power-pulse-gym.png",
      logoAlt: "Power Pulse Gym logo",
      logoContained: false,
      kind: "technical-work",
      status: "in-progress",
      summary:
        "Digital ecosystem for fitness businesses — desktop and tablet, memberships, attendance, coach workflows, reporting, and LAN sync.",
      challenge:
        "Fitness businesses often run memberships, attendance, coaching, and reporting across disconnected tools. The work in progress is a single ecosystem for those operations.",
      solution:
        "A synchronised desktop and tablet experience covering member management, subscriptions, attendance tracking, coach workflows, business reporting, and real-time LAN synchronisation.",
      technology: ["Electron", "Next.js", "TypeScript", "SQLite"],
      architecture:
        "Electron desktop shell with a Next.js / TypeScript application and SQLite. Designed for local-network synchronisation between desktop and tablet.",
      outcome:
        "Currently building. This is not a finished product and is not ICS client work.",
      role: "Selected technical work by the founder — currently building. Not an ICS client engagement.",
      repoUrl: "https://github.com/linamandresy/power-pulse-gym-app",
    },
  ],
  fr: [
    {
      slug: "gasypart",
      project: "GasyPart",
      kind: "technical-work",
      status: "published",
      summary:
        "Place de marché automobile qui relie des clients à Madagascar à des fournisseurs au Canada — commerce transfrontalier et logistique d’exportation de pièces.",
      challenge:
        "Les acheteurs à Madagascar et les fournisseurs au Canada avaient besoin d’un chemin plus clair pour les pièces automobiles : catalogue, compatibilité et logistique pour faire traverser ce corridor aux pièces.",
      solution:
        "Une place de marché pour acheter, vendre et expédier des pièces automobiles, conçue pour simplifier le commerce transfrontalier et fluidifier la logistique d’exportation entre le Canada et Madagascar.",
      technology: ["Next.js", "TypeScript"],
      architecture:
        "Application web Next.js / TypeScript. Démonstration publique à gasypart.vercel.app. L’infrastructure plus profonde n’est pas alléguée au-delà de ce que le dépôt public et le site en ligne montrent.",
      outcome:
        "Une place de marché fonctionnelle qui rend concret le corridor Canada–Madagascar : des clients à Madagascar, des fournisseurs au Canada, une seule surface de produit. La taille du catalogue et les cotes montrées dans la démonstration ne sont pas reprises ici comme des mesures ICS vérifiées.",
      role: "Travaux techniques sélectionnés de la fondatrice. Pas un mandat client d’ICS.",
      liveUrl: "https://gasypart.vercel.app",
      repoUrl: "https://github.com/linamandresy/gasypart",
    },
    {
      slug: "mentora",
      project: "Mentora",
      kind: "technical-work",
      status: "published",
      summary:
        "Plateforme de mentorat qui relie mentors et mentorés par le jumelage, des outils de collaboration et le suivi des progrès.",
      challenge:
        "Le mentorat est souvent informel et difficile à soutenir. Mentors et mentorés avaient besoin d’une façon structurée de se jumeler, de collaborer et de suivre les progrès.",
      solution:
        "Une plateforme de mentorat pour le jumelage professionnel, des outils de collaboration et le suivi des progrès — pour rendre le mentorat plus accessible et plus structuré.",
      technology: ["Next.js", "TypeScript"],
      architecture:
        "Application Next.js / TypeScript. Dépôt public : github.com/linamandresy/mentora-app.",
      outcome:
        "Un produit de mentorat construit et publié comme travaux techniques sélectionnés. Aucune mesure d’utilisateurs ou d’engagement n’est alléguée.",
      role: "Travaux techniques sélectionnés de la fondatrice. Pas un mandat client d’ICS.",
      repoUrl: "https://github.com/linamandresy/mentora-app",
    },
    {
      slug: "ekaly",
      project: "Ekaly",
      kind: "technical-work",
      status: "published",
      summary:
        "Système de gestion de restaurant et de livraison de repas, avec tableaux de bord selon les rôles et traitement des commandes en temps réel sur la pile MEAN.",
      challenge:
        "Une opération de restaurant / livraison de repas avait besoin d’outils selon les rôles pour les clients et les administrateurs, y compris le traitement des commandes, pas un site de menu statique.",
      solution:
        "Gestion complète de restaurant et de livraison de repas, avec tableaux de bord selon les rôles, traitement des commandes en temps réel et une interface Angular adaptative.",
      technology: ["MongoDB", "Express.js", "Angular", "Node.js"],
      architecture:
        "Pile MEAN : MongoDB, Express.js, Angular, Node.js. Dépôt public : github.com/linamandresy/ekaly-lina.",
      outcome:
        "Un système complet de gestion de restaurant et de livraison, comme travaux techniques sélectionnés. Aucun volume de commandes ni chiffre d’affaires n’est allégué.",
      role: "Travaux techniques sélectionnés de la fondatrice. Pas un mandat client d’ICS.",
      repoUrl: "https://github.com/linamandresy/ekaly-lina",
    },
    {
      slug: "ai-recommendation-engine",
      project: "AI Recommendation Engine",
      kind: "technical-work",
      status: "published",
      summary:
        "Moteur de recommandation d’apprentissage automatique intégré à une plateforme de commerce électronique d’entreprise — filtrage collaboratif et suggestions fondées sur le contenu.",
      challenge:
        "Un catalogue de commerce électronique d’entreprise avait besoin de suggestions de produits personnalisées sans transformer la vitrine en boîte noire.",
      solution:
        "Un moteur de recommandation qui utilise le filtrage collaboratif et des techniques fondées sur le contenu, exposé par FastAPI et consommé depuis une vitrine Angular.",
      technology: ["Python", "scikit-learn", "FastAPI", "Angular"],
      architecture:
        "Modèles Python / scikit-learn servis par FastAPI, intégrés à une interface Angular sur la plateforme de commerce d’entreprise.",
      outcome:
        "Intégré à une plateforme de commerce électronique d’entreprise pour livrer des suggestions de produits personnalisées. Aucun taux de conversion ni résultat de chiffre d’affaires n’est énoncé ici.",
      role: "Travaux techniques sélectionnés de la fondatrice, intégrés à une livraison de commerce électronique d’entreprise. Pas un mandat client d’ICS.",
    },
    {
      slug: "power-pulse-gym",
      project: "Power Pulse Gym",
      logo: "/clients/power-pulse-gym.png",
      logoAlt: "Logo Power Pulse Gym",
      logoContained: false,
      kind: "technical-work",
      status: "in-progress",
      summary:
        "Écosystème numérique pour les entreprises de conditionnement physique — bureau et tablette, adhésions, présence, flux des entraîneurs, rapports et synchronisation LAN.",
      challenge:
        "Les entreprises de conditionnement physique gèrent souvent les adhésions, la présence, l’entraînement et les rapports dans des outils déconnectés. Le travail en cours est un écosystème unique pour ces opérations.",
      solution:
        "Une expérience synchronisée sur bureau et tablette couvrant la gestion des membres, les abonnements, le suivi de la présence, les flux des entraîneurs, les rapports d’affaires et la synchronisation LAN en temps réel.",
      technology: ["Electron", "Next.js", "TypeScript", "SQLite"],
      architecture:
        "Coquille de bureau Electron avec une application Next.js / TypeScript et SQLite. Conçue pour la synchronisation en réseau local entre le bureau et la tablette.",
      outcome:
        "En cours de développement. Ce n’est pas un produit fini et ce n’est pas un mandat client d’ICS.",
      role: "Travaux techniques sélectionnés de la fondatrice — en cours de développement. Pas un mandat client d’ICS.",
      repoUrl: "https://github.com/linamandresy/power-pulse-gym-app",
    },
  ],
};

export function getCaseStudyKindLabel(locale: Locale, kind: CaseStudyKind) {
  return kindLabelByLocale[locale][kind];
}

export function getCaseStudyKindNote(locale: Locale, kind: CaseStudyKind) {
  return kindNoteByLocale[locale][kind];
}

export function getIcsClientProjects(locale: Locale) {
  return icsClientProjectsByLocale[locale];
}

export function getFounderExperience(locale: Locale) {
  return founderExperienceByLocale[locale];
}

export function getSelectedTechnicalWork(locale: Locale) {
  return selectedTechnicalWorkByLocale[locale];
}

export function getCaseStudies(locale: Locale) {
  return [
    ...icsClientProjectsByLocale[locale],
    ...founderExperienceByLocale[locale],
    ...selectedTechnicalWorkByLocale[locale],
  ];
}

export function getCaseStudy(slug: string, locale: Locale) {
  return getCaseStudies(locale).find((item) => item.slug === slug);
}

export function getCaseStudySlugs() {
  return [
    ...icsClientProjectsByLocale.en,
    ...founderExperienceByLocale.en,
    ...selectedTechnicalWorkByLocale.en,
  ].map((item) => item.slug);
}

export function getFeaturedWork(locale: Locale): CaseStudy[] {
  const ics = icsClientProjectsByLocale[locale];
  const founder = founderExperienceByLocale[locale];
  const technical = selectedTechnicalWorkByLocale[locale];
  const icsInProgress = ics.filter((item) => item.status === "in-progress");
  return [
    ...icsInProgress.slice(0, 1),
    founder[0],
    founder[1],
    technical[0],
    technical.find((item) => item.status === "in-progress") ?? technical[1],
  ].filter((item): item is CaseStudy => Boolean(item));
}

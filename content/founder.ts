import type { Locale } from "@/lib/i18n";

export type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  org: string;
  location: string;
  stage: string;
  current?: boolean;
  body: string[];
  stack?: string[];
};

export type Credential = {
  title: string;
  org: string;
  detail?: string;
  date?: string;
};

type FounderProfile = {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  company: string;
  location: string;
  languages: string;
  yearsEngineering: string;
  portrait: string | null;
  linkedin: string;
  portfolio: string;
  summary: string;
  bio: string[];
};

const founderShared = {
  name: "Lina Mandresy Rabenandrasana",
  shortName: "Lina Mandresy",
  initials: "LM",
  company: "ICS",
  location: "Toronto, ON",
  yearsEngineering: "5+",
  portrait: "/about/lina-mandresy.jpg" as string | null,
  linkedin: "https://www.linkedin.com/in/lina-mandresy/",
  portfolio: "https://linamandresy.github.io",
};

/**
 * Founder facts for ICS. Keep this file honest: prior work is proof of
 * capability, not ICS client delivery, and not a personal hiring page.
 */
const founderByLocale: Record<Locale, FounderProfile> = {
  en: {
    ...founderShared,
    role: "Founder & Technical Lead",
    languages: "English / French",
    summary:
      "Bilingual software engineer and product builder. ICS is the company; previous work is the evidence that the technical lead has already shipped real systems.",
    bio: [
      "ICS is founded and led from Canada by Lina Mandresy Rabenandrasana. The job of the founder is the work that must sit close to the customer: the relationship, the requirements, and the technical bar. Engineering delivery is organised as a company capability — a Canada–Madagascar model — not as a personal studio for hire.",
      "Lina is a bilingual (English/French) software engineer and product builder with a Master’s in Computer Science & Engineering and more than five years of professional software engineering. The work behind that number includes enterprise platforms, ad-management and e-commerce systems, business analysis, junior-developer leadership, and CI/CD on Java, Angular, PostgreSQL, and GCP.",
      "That history is why ICS can take responsibility for delivery. It is not a catalogue of ICS client projects, and it is not an invitation to hire Lina as a freelancer. If you are building a software product or looking to extend your engineering capacity, you talk to ICS.",
    ],
  },
  fr: {
    ...founderShared,
    role: "Fondatrice et responsable technique",
    languages: "Anglais / Français",
    summary:
      "Ingénieure logicielle et conceptrice de produits, bilingue. ICS est l’entreprise; les mandats antérieurs démontrent que la responsable technique a déjà livré de vrais systèmes.",
    bio: [
      "ICS est fondée et dirigée depuis le Canada par Lina Mandresy Rabenandrasana. Le rôle de la fondatrice, c’est le travail qui doit rester près du client : la relation, les besoins et l’exigence technique. La livraison d’ingénierie est organisée comme une capacité d’entreprise — un modèle Canada–Madagascar — et non comme un studio personnel à louer.",
      "Lina est ingénieure logicielle et conceptrice de produits, bilingue (anglais/français), titulaire d’une maîtrise en informatique et génie et forte de plus de cinq années d’ingénierie logicielle professionnelle. Derrière ce parcours : des plateformes d’entreprise, des systèmes de gestion publicitaire et de commerce électronique, de l’analyse d’affaires, l’encadrement de développeurs juniors, ainsi que le CI/CD sur Java, Angular, PostgreSQL et GCP.",
      "C’est ce parcours qui permet à ICS d’assumer la responsabilité de la livraison. Ce n’est pas un catalogue de projets clients d’ICS, et ce n’est pas une invitation à retenir Lina comme consultante indépendante. Si vous construisez un produit logiciel ou cherchez à élargir votre capacité d’ingénierie, c’est ICS que vous joignez.",
    ],
  },
};

const trackRecordByLocale: Record<Locale, TimelineEntry[]> = {
  en: [
    {
      id: "farmshop",
      period: "Oct 2019 – Jun 2021",
      title: "Software Developer",
      org: "Farmshop Antsirabe",
      location: "Madagascar · part-time",
      stage: "Software Developer",
      body: [
        "Collected and analysed requirements from non-technical stakeholders and designed a custom information system for stock, sales, and cash operations across multiple store locations.",
        "Built a lightweight embedded client in C++/Qt for low-resource environments and a Java backend to synchronise data across store instances. Added basic analytics for inventory and sales trends.",
      ],
      stack: ["Java", "C++", "Qt", "SQLite"],
    },
    {
      id: "pulse",
      period: "Jul – Oct 2021",
      title: "R&D Software Engineering",
      org: "PULSE",
      location: "Antananarivo, Madagascar",
      stage: "R&D Engineer",
      body: [
        "Built an intelligent chatbot integrated with Skype and Microsoft Teams. The portfolio describes this as automating 40% of recurring maintenance tasks.",
        "Designed user-centric features including contextual ticket creation and smart replies, implemented unit tests, and took part in Agile ceremonies, feature prioritisation, and technical documentation.",
      ],
      stack: ["Node.js", "TypeScript", "MongoDB", "Google Cloud", "Jasmine"],
    },
    {
      id: "bici",
      period: "Dec 2021 – Dec 2024",
      title: "IT Project Manager & Lead Developer",
      org: "Independent Consultant / Sole Proprietor — engagement with BICI",
      location: "Antananarivo, Madagascar",
      stage: "Technical lead → IT project management",
      body: [
        "Independent consulting engagement — not a BICI staff role. The work combined software engineering and technical leadership with IT project management and lead development.",
        "Led end-to-end design, development, and optimisation of two enterprise platforms (ad-management and e-commerce), overseeing a 6-member cross-functional team while acting as both lead developer and business analyst. Portfolio: 20% improvement in enterprise workflow efficiency.",
        "Drove full SDLC delivery across restaurants, universities, hospitals, and retail — moving clients from paper-based processes to automated systems. Portfolio: operational efficiency improved by over 90%.",
        "Architected microservices, built REST APIs, and delivered features in Java, Angular, and PostgreSQL across parallel projects. Implemented CI/CD with GitHub Actions, Jenkins, and Docker. Led 12 junior developers in Agile and Waterfall environments — sprint planning, mentoring on testing and code review. Portfolio: 30% reduction in code-review time.",
        "Owned production support and incident resolution, including root-cause analysis for platform stability.",
      ],
      stack: ["Java", "Spring", "Angular", "PostgreSQL", "Oracle", "Python", "Docker", "GCP"],
    },
    {
      id: "ics",
      period: "Present",
      title: "Founder & Technical Lead",
      org: "ICS — IT Consulting Services",
      location: "Toronto, ON · Canada ↔ Madagascar",
      stage: "Founder, ICS",
      current: true,
      body: [
        "Founded ICS to put the same delivery discipline behind a company model: Canadian communication and oversight, engineering capacity in Madagascar, one accountable partner.",
        "Client relationships, consulting, and technical direction sit with ICS in Canada. Software is delivered as a company capability — not by a one-person shop sold under a new name, and not through BICI as a service partner. BICI was a past client of the founder’s independent consulting, before ICS existed.",
      ],
    },
  ],
  fr: [
    {
      id: "farmshop",
      period: "oct. 2019 – juin 2021",
      title: "Développeuse logicielle",
      org: "Farmshop Antsirabe",
      location: "Madagascar · temps partiel",
      stage: "Développeuse logicielle",
      body: [
        "Recueillir et analyser les besoins d’intervenants non techniques, puis concevoir un système d’information sur mesure pour les stocks, les ventes et les opérations de caisse dans plusieurs magasins.",
        "Construire un client intégré léger en C++/Qt pour des environnements à faibles ressources et un serveur Java pour synchroniser les données entre les instances de magasins. Ajouter des analyses de base sur les stocks et les tendances de ventes.",
      ],
      stack: ["Java", "C++", "Qt", "SQLite"],
    },
    {
      id: "pulse",
      period: "juill. – oct. 2021",
      title: "Ingénierie logicielle R-D",
      org: "PULSE",
      location: "Antananarivo, Madagascar",
      stage: "Ingénieure R-D",
      body: [
        "Construire un agent conversationnel intelligent intégré à Skype et Microsoft Teams. Le portfolio décrit ce travail comme l’automatisation de 40 % des tâches de maintenance récurrentes.",
        "Concevoir des fonctions centrées sur l’utilisateur, dont la création contextuelle de billets et des réponses intelligentes, mettre en œuvre des tests unitaires, et participer aux cérémonies Agile, à la priorisation des fonctions et à la documentation technique.",
      ],
      stack: ["Node.js", "TypeScript", "MongoDB", "Google Cloud", "Jasmine"],
    },
    {
      id: "bici",
      period: "déc. 2021 – déc. 2024",
      title: "Cheffe de projet TI et développeuse principale",
      org: "Consultante indépendante / entreprise individuelle — mandat auprès de BICI",
      location: "Antananarivo, Madagascar",
      stage: "Responsable technique → gestion de projets TI",
      body: [
        "Mandat de consultation indépendante — pas un poste au personnel de BICI. Le travail combinait l’ingénierie logicielle et le leadership technique avec la gestion de projets TI et le développement principal.",
        "Diriger de bout en bout la conception, le développement et l’optimisation de deux plateformes d’entreprise (gestion publicitaire et commerce électronique), encadrer une équipe interdisciplinaire de 6 personnes tout en agissant comme développeuse principale et analyste d’affaires. Portfolio : amélioration de 20 % de l’efficacité des flux de travail d’entreprise.",
        "Mener la livraison complète du cycle de vie logiciel dans la restauration, les universités, les hôpitaux et le commerce de détail — faire passer les clients de processus papier à des systèmes automatisés. Portfolio : efficacité opérationnelle améliorée de plus de 90 %.",
        "Architecturer des microservices, construire des API REST et livrer des fonctions en Java, Angular et PostgreSQL sur des projets en parallèle. Mettre en œuvre le CI/CD avec GitHub Actions, Jenkins et Docker. Encadrer 12 développeurs juniors en environnements Agile et Waterfall — planification de sprints, mentorat sur les tests et la révision de code. Portfolio : réduction de 30 % du temps de révision de code.",
        "Assumer le soutien en production et la résolution d’incidents, y compris l’analyse des causes profondes pour la stabilité des plateformes.",
      ],
      stack: ["Java", "Spring", "Angular", "PostgreSQL", "Oracle", "Python", "Docker", "GCP"],
    },
    {
      id: "ics",
      period: "En cours",
      title: "Fondatrice et responsable technique",
      org: "ICS — IT Consulting Services",
      location: "Toronto, ON · Canada ↔ Madagascar",
      stage: "Fondatrice, ICS",
      current: true,
      body: [
        "Fonder ICS pour mettre la même discipline de livraison derrière un modèle d’entreprise : communication et supervision canadiennes, capacité d’ingénierie à Madagascar, un seul partenaire responsable.",
        "Les relations clients, le conseil et l’orientation technique relèvent d’ICS au Canada. Le logiciel est livré comme une capacité d’entreprise — pas par une boutique d’une personne vendue sous un nouveau nom, et pas par l’entremise de BICI comme partenaire de service. BICI était un ancien client de la consultation indépendante de la fondatrice, avant qu’ICS n’existe.",
      ],
    },
  ],
};

const educationByLocale: Record<Locale, Credential[]> = {
  en: [
    {
      title: "MSc Computer Science & Engineering",
      org: "Université Côte d'Azur — Nice Sophia Antipolis",
      detail: "Mobility, Databases (Relational & Big Data), and Systems Integration",
      date: "2022 – 2023",
    },
    {
      title: "BSc Information Technology",
      org: "IT University Madagascar",
      detail: "Software Development",
      date: "2018 – 2021",
    },
  ],
  fr: [
    {
      title: "M. Sc. en informatique et génie",
      org: "Université Côte d'Azur — Nice Sophia Antipolis",
      detail: "Mobilité, bases de données (relationnelles et mégadonnées) et intégration de systèmes",
      date: "2022 – 2023",
    },
    {
      title: "B. Sc. en technologies de l’information",
      org: "IT University Madagascar",
      detail: "Développement logiciel",
      date: "2018 – 2021",
    },
  ],
};

const certificationsByLocale: Record<Locale, Credential[]> = {
  en: [
    {
      title: "Information Technology Professional (ITP)",
      org: "ICTC Canada",
      date: "Mar 2025",
    },
    {
      title: "Generative AI Explorer — Vertex AI",
      org: "Google",
      date: "Jan 2025",
    },
  ],
  fr: [
    {
      title: "Information Technology Professional (ITP)",
      org: "ICTC Canada",
      date: "mars 2025",
    },
    {
      title: "Generative AI Explorer — Vertex AI",
      org: "Google",
      date: "janv. 2025",
    },
  ],
};

export function getFounder(locale: Locale) {
  return founderByLocale[locale];
}

export function getTrackRecord(locale: Locale) {
  return trackRecordByLocale[locale];
}

export function getEducation(locale: Locale) {
  return educationByLocale[locale];
}

export function getCertifications(locale: Locale) {
  return certificationsByLocale[locale];
}

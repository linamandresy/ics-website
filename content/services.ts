import type { Locale } from "@/lib/i18n";

export type Service = {
  id: string;
  title: string;
  summary: string;
  description: string;
  points: string[];
};

const servicesByLocale: Record<Locale, Service[]> = {
  en: [
    {
      id: "software-development",
      title: "Software Development",
      summary: "Custom software designed around how your business actually works.",
      description:
        "We design and build software that fits your operations, your users, and your existing systems — not a generic template with your logo on it. Canadian-side consulting shapes the requirements; the engineering team in Madagascar delivers the product.",
      points: [
        "Product and system design from real business requirements",
        "Iterative delivery with visible progress",
        "Architecture that can grow with the company",
      ],
    },
    {
      id: "web-development",
      title: "Web Development",
      summary: "Modern web applications and SaaS platforms built to last.",
      description:
        "From customer-facing products to internal tools, we build web applications that are maintainable, secure, and ready to scale. The emphasis is on clear architecture and a codebase your team can keep working with.",
      points: [
        "SaaS products, portals, and internal platforms",
        "Responsive, accessible interfaces",
        "Integration with existing services and data",
      ],
    },
    {
      id: "mobile-development",
      title: "Mobile Development",
      summary: "Mobile applications and cross-platform products.",
      description:
        "When the work belongs on a phone, we plan the product, choose an appropriate approach, and build with the same delivery discipline as our web and backend work.",
      points: [
        "Native and cross-platform options",
        "Shared logic with web products where it makes sense",
        "Release support and ongoing iteration",
      ],
    },
    {
      id: "software-maintenance",
      title: "Software Maintenance",
      summary: "Stabilise, improve, and modernise software you already run.",
      description:
        "Many Canadian companies do not need a new product. They need a reliable partner to fix what is breaking, improve what is slowing them down, and plan the next stage of a system they already depend on.",
      points: [
        "Bug fixes and reliability work",
        "Incremental modernisation",
        "Ongoing support without losing context",
      ],
    },
    {
      id: "qa-testing",
      title: "QA & Testing",
      summary: "Manual and automated quality assurance built into delivery.",
      description:
        "Quality is part of the delivery model, not a phase added at the end. We test against the requirements that were agreed, catch regressions early, and keep the standard visible to you.",
      points: [
        "Manual exploratory testing",
        "Automated checks where they earn their keep",
        "Clear reporting, not a pile of unread tickets",
      ],
    },
    {
      id: "ai-automation",
      title: "AI & Automation",
      summary: "Practical AI integrations and workflow automation.",
      description:
        "We use AI where it reduces real work: document handling, internal tools, customer operations, and systems that should not still depend on copy-paste. The goal is a reliable workflow, not a demo.",
      points: [
        "LLM APIs and integration into existing products",
        "Internal automation and intelligent workflows",
        "Clear boundaries around data and reliability",
      ],
    },
    {
      id: "dedicated-teams",
      title: "Dedicated Development Teams",
      summary: "Ongoing engineering capacity that works as an extension of your team.",
      description:
        "For companies that need more than a single project, ICS can provide a dedicated engineering team. You keep a Canadian partner for communication and direction. Engineering capacity in Madagascar is organised by ICS — not resold from another firm’s published bench.",
      points: [
        "Capacity you can scale up or down",
        "A stable team composition you can plan around",
        "ICS remains accountable for delivery quality",
      ],
    },
    {
      id: "technical-consulting",
      title: "Technical Consulting",
      summary: "Architecture, planning, modernisation, and technology decisions.",
      description:
        "Sometimes the right first step is not to hire a team. It is to get a clear view of the system, the options, and the sequence of work. ICS provides that consulting layer from Canada.",
      points: [
        "Architecture and technical planning",
        "Modernisation roadmaps",
        "Honest advice before you commit engineering time",
      ],
    },
  ],
  fr: [
    {
      id: "software-development",
      title: "Développement logiciel",
      summary: "Des logiciels sur mesure, conçus autour du fonctionnement réel de votre entreprise.",
      description:
        "Nous concevons et construisons des logiciels qui conviennent à vos opérations, à vos utilisateurs et à vos systèmes existants — pas un modèle générique avec votre logo. Le conseil du côté canadien façonne les besoins; l’équipe d’ingénierie à Madagascar livre le produit.",
      points: [
        "Conception de produit et de système à partir de vrais besoins d’affaires",
        "Livraison itérative avec un progrès visible",
        "Une architecture qui peut grandir avec l’entreprise",
      ],
    },
    {
      id: "web-development",
      title: "Développement web",
      summary: "Applications web modernes et plateformes SaaS conçues pour durer.",
      description:
        "Des produits destinés aux clients jusqu’aux outils internes, nous construisons des applications web maintenables, sécurisées et prêtes à croître. L’accent est mis sur une architecture claire et un code avec lequel votre équipe peut continuer de travailler.",
      points: [
        "Produits SaaS, portails et plateformes internes",
        "Interfaces adaptatives et accessibles",
        "Intégration aux services et données existants",
      ],
    },
    {
      id: "mobile-development",
      title: "Développement mobile",
      summary: "Applications mobiles et produits multiplateformes.",
      description:
        "Lorsque le travail appartient au téléphone, nous planifions le produit, choisissons une approche adaptée et construisons avec la même discipline de livraison que pour le web et le serveur.",
      points: [
        "Options natives et multiplateformes",
        "Logique partagée avec les produits web lorsque c’est pertinent",
        "Soutien à la mise en production et itération continue",
      ],
    },
    {
      id: "software-maintenance",
      title: "Maintenance logicielle",
      summary: "Stabiliser, améliorer et moderniser les logiciels que vous exploitez déjà.",
      description:
        "Beaucoup d’entreprises canadiennes n’ont pas besoin d’un nouveau produit. Elles ont besoin d’un partenaire fiable pour corriger ce qui casse, améliorer ce qui ralentit et planifier la prochaine étape d’un système dont elles dépendent déjà.",
      points: [
        "Corrections et travail de fiabilité",
        "Modernisation progressive",
        "Soutien continu sans perdre le contexte",
      ],
    },
    {
      id: "qa-testing",
      title: "Assurance qualité et tests",
      summary: "Une assurance qualité manuelle et automatisée, intégrée à la livraison.",
      description:
        "La qualité fait partie du modèle de livraison, ce n’est pas une phase ajoutée à la fin. Nous testons par rapport aux besoins convenus, détectons les régressions tôt et gardons la norme visible pour vous.",
      points: [
        "Tests exploratoires manuels",
        "Contrôles automatisés lorsqu’ils justifient leur place",
        "Des rapports clairs, pas une pile de billets non lus",
      ],
    },
    {
      id: "ai-automation",
      title: "IA et automatisation",
      summary: "Intégrations d’IA pratiques et automatisation des flux de travail.",
      description:
        "Nous utilisons l’IA là où elle réduit du vrai travail : traitement de documents, outils internes, opérations clients et systèmes qui ne devraient plus dépendre du copier-coller. L’objectif est un flux de travail fiable, pas une démonstration.",
      points: [
        "API de LLM et intégration dans les produits existants",
        "Automatisation interne et flux de travail intelligents",
        "Des limites claires autour des données et de la fiabilité",
      ],
    },
    {
      id: "dedicated-teams",
      title: "Équipes de développement dédiées",
      summary: "Une capacité d’ingénierie continue qui agit comme un prolongement de votre équipe.",
      description:
        "Pour les entreprises qui ont besoin de plus qu’un seul projet, ICS peut fournir une équipe d’ingénierie dédiée. Vous conservez un partenaire canadien pour la communication et l’orientation. La capacité d’ingénierie à Madagascar est organisée par ICS — elle n’est pas revendue à partir du banc publié d’une autre firme.",
      points: [
        "Une capacité que vous pouvez augmenter ou réduire",
        "Une composition d’équipe stable autour de laquelle planifier",
        "ICS demeure responsable de la qualité de livraison",
      ],
    },
    {
      id: "technical-consulting",
      title: "Conseil technique",
      summary: "Architecture, planification, modernisation et décisions technologiques.",
      description:
        "Parfois, la bonne première étape n’est pas d’embaucher une équipe. C’est d’obtenir une vue claire du système, des options et de la séquence de travail. ICS fournit cette couche de conseil depuis le Canada.",
      points: [
        "Architecture et planification technique",
        "Feuilles de route de modernisation",
        "Des conseils honnêtes avant d’engager du temps d’ingénierie",
      ],
    },
  ],
};

export function getServices(locale: Locale) {
  return servicesByLocale[locale];
}

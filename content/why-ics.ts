import type { Locale } from "@/lib/i18n";

export type Pillar = {
  id: string;
  title: string;
  lead: string;
  body: string;
};

const pillarsByLocale: Record<Locale, Pillar[]> = {
  en: [
    {
      id: "canadian-communication",
      title: "Canadian communication",
      lead: "A partner who already works in your business environment.",
      body: "Requirements, decisions, and difficult conversations happen with a Canadian counterpart. You are not managing time zones, translation, or a ticket queue on the other side of the world by yourself.",
    },
    {
      id: "engineering-talent",
      title: "Engineering talent",
      lead: "Engineering capacity in Madagascar, organised by ICS.",
      body: "You still work with ICS in Canada. Engineering sits with ICS’s delivery model — not an unnamed marketplace bench, and not a third-party Madagascar shop that ICS resells. Madagascar is where part of the capacity lives; accountability stays with ICS.",
    },
    {
      id: "cost-efficient-delivery",
      title: "Cost-efficient delivery",
      lead: "More engineering capacity than a fully local team at the same budget.",
      body: "Cost efficiency is a property of the model, not the pitch. You get additional delivery capacity without carrying the full cost structure of an equivalent team hired entirely in Canada.",
    },
    {
      id: "technical-oversight",
      title: "Technical oversight",
      lead: "Process, standards, and quality are ICS’s job — held by someone who has already shipped this class of work.",
      body: "The engineering team is not left to interpret the business alone. ICS holds the technical bar: architecture, reviews, and the quality of what ships. That oversight comes from a founder who has led enterprise platforms, junior developers, CI/CD, and production support — not from a new shop learning the work on your account.",
    },
    {
      id: "long-term-partnership",
      title: "Long-term partnership",
      lead: "An extension of your team, not a stack of isolated tasks.",
      body: "The useful version of this work is continuity. People who know the product, a partner who remembers the last decision, and a delivery rhythm you can plan around.",
    },
  ],
  fr: [
    {
      id: "canadian-communication",
      title: "Communication canadienne",
      lead: "Un partenaire qui travaille déjà dans votre environnement d’affaires.",
      body: "Les besoins, les décisions et les conversations difficiles se font avec une contrepartie canadienne. Vous n’avez pas à gérer seuls les fuseaux horaires, la traduction ou une file de demandes de l’autre côté du monde.",
    },
    {
      id: "engineering-talent",
      title: "Talent d’ingénierie",
      lead: "Une capacité d’ingénierie à Madagascar, organisée par ICS.",
      body: "Vous travaillez toujours avec ICS au Canada. L’ingénierie relève du modèle de livraison d’ICS — pas d’un banc anonyme de place de marché, et pas d’une boutique malgache tierce qu’ICS revend. Madagascar est l’endroit où vit une partie de la capacité; la responsabilité reste chez ICS.",
    },
    {
      id: "cost-efficient-delivery",
      title: "Livraison efficiente",
      lead: "Plus de capacité d’ingénierie qu’une équipe entièrement locale, pour le même budget.",
      body: "L’efficience des coûts est une propriété du modèle, pas l’argument de vente. Vous obtenez une capacité de livraison supplémentaire sans porter toute la structure de coûts d’une équipe équivalente embauchée entièrement au Canada.",
    },
    {
      id: "technical-oversight",
      title: "Supervision technique",
      lead: "Le processus, les normes et la qualité sont le travail d’ICS — tenus par quelqu’un qui a déjà livré ce type de mandat.",
      body: "L’équipe d’ingénierie n’est pas laissée seule à interpréter l’entreprise. ICS tient la barre technique : architecture, révisions et qualité de ce qui est livré. Cette supervision vient d’une fondatrice qui a dirigé des plateformes d’entreprise, des développeurs juniors, le CI/CD et le soutien en production — pas d’une boutique neuve qui apprend le travail sur votre compte.",
    },
    {
      id: "long-term-partnership",
      title: "Partenariat à long terme",
      lead: "Un prolongement de votre équipe, pas une pile de tâches isolées.",
      body: "La version utile de ce travail, c’est la continuité. Des gens qui connaissent le produit, un partenaire qui se souvient de la dernière décision, et un rythme de livraison autour duquel vous pouvez planifier.",
    },
  ],
};

export function getPillars(locale: Locale) {
  return pillarsByLocale[locale];
}

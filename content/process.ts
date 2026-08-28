import type { Locale } from "@/lib/i18n";

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
};

const processByLocale: Record<Locale, ProcessStep[]> = {
  en: [
    {
      id: "discovery",
      number: "01",
      title: "Discovery",
      summary:
        "Understand the business, the product, and the technical constraints before anyone writes production code.",
      detail:
        "We start with the problem, the users, and the systems already in place. Discovery is a structured conversation — not a questionnaire dumped into a backlog. The outcome is a shared picture of what needs to be built, what can wait, and where the risks sit.",
    },
    {
      id: "solution-team",
      number: "02",
      title: "Solution & Team",
      summary:
        "Choose the technical approach and the engineering capacity the work actually needs.",
      detail:
        "ICS proposes a delivery shape: a defined project, an ongoing team, or a shorter consulting engagement. You see who is involved, how communication will run, and what the first increment looks like. No surprise bench. No vague “we’ll figure it out in sprint one.”",
    },
    {
      id: "development",
      number: "03",
      title: "Development",
      summary:
        "The engineering team in Madagascar builds in short, reviewable cycles.",
      detail:
        "Work is planned, built, and shown. You stay in the loop through the Canadian side of ICS — progress, decisions, and trade-offs — while engineers focus on implementation. Changes are expected; they are managed, not absorbed in silence.",
    },
    {
      id: "quality-assurance",
      number: "04",
      title: "Quality Assurance",
      summary: "Test, review, and validate against what was agreed.",
      detail:
        "QA is part of the same delivery loop. Features are checked against requirements, regressions are caught before they reach you as surprises, and technical review sits with ICS, not solely with the person who wrote the code.",
    },
    {
      id: "delivery",
      number: "05",
      title: "Delivery",
      summary:
        "Release the work and stay available for the next iteration when you need it.",
      detail:
        "Shipping is not the end of the relationship. We hand over a working increment, document what matters, and remain in place for support, improvements, or the next piece of the product. ICS is built for partnerships that last longer than a single launch.",
    },
  ],
  fr: [
    {
      id: "discovery",
      number: "01",
      title: "Découverte",
      summary:
        "Comprendre l’entreprise, le produit et les contraintes techniques avant qu’on n’écrive du code de production.",
      detail:
        "Nous commençons par le problème, les utilisateurs et les systèmes déjà en place. La découverte est une conversation structurée — pas un questionnaire versé dans un carnet de commandes. Le résultat est une image partagée de ce qu’il faut construire, de ce qui peut attendre et de l’endroit où se situent les risques.",
    },
    {
      id: "solution-team",
      number: "02",
      title: "Solution et équipe",
      summary:
        "Choisir l’approche technique et la capacité d’ingénierie dont le travail a réellement besoin.",
      detail:
        "ICS propose une forme de livraison : un projet défini, une équipe continue ou un mandat de conseil plus court. Vous voyez qui participe, comment la communication se déroulera et à quoi ressemble le premier incrément. Pas de banc surprise. Pas de « on verra au premier sprint ».",
    },
    {
      id: "development",
      number: "03",
      title: "Développement",
      summary:
        "L’équipe d’ingénierie à Madagascar construit par cycles courts et révisables.",
      detail:
        "Le travail est planifié, construit et montré. Vous restez dans la boucle par le côté canadien d’ICS — progrès, décisions et compromis — pendant que les ingénieurs se concentrent sur la mise en œuvre. Les changements sont attendus; ils sont gérés, pas absorbés en silence.",
    },
    {
      id: "quality-assurance",
      number: "04",
      title: "Assurance qualité",
      summary: "Tester, réviser et valider par rapport à ce qui a été convenu.",
      detail:
        "L’assurance qualité fait partie de la même boucle de livraison. Les fonctionnalités sont vérifiées par rapport aux besoins, les régressions sont détectées avant de vous arriver comme des surprises, et la révision technique relève d’ICS, pas seulement de la personne qui a écrit le code.",
    },
    {
      id: "delivery",
      number: "05",
      title: "Livraison",
      summary:
        "Mettre en production le travail et rester disponible pour la prochaine itération lorsque vous en avez besoin.",
      detail:
        "La mise en production n’est pas la fin de la relation. Nous remettons un incrément fonctionnel, documentons ce qui compte et restons en place pour le soutien, les améliorations ou la prochaine pièce du produit. ICS est conçue pour des partenariats qui durent plus longtemps qu’un seul lancement.",
    },
  ],
};

export function getProcessSteps(locale: Locale) {
  return processByLocale[locale];
}

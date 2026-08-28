import type { Locale } from "@/lib/i18n";

export type TechGroup = {
  id: string;
  label: string;
  items: string[];
};

const technologyNoteByLocale: Record<Locale, string> = {
  en: "Stack from founder-led professional work and selected technical work — not a partner catalogue.",
  fr: "Ensemble technologique issu du travail professionnel dirigé par la fondatrice et de travaux techniques sélectionnés — pas le catalogue d’un partenaire.",
};

const groupsByLocale: Record<Locale, TechGroup[]> = {
  en: [
    {
      id: "languages",
      label: "Languages",
      items: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "C++", "HTML / CSS"],
    },
    {
      id: "frameworks",
      label: "Frameworks",
      items: [
        "Spring Boot",
        "Angular",
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Electron",
      ],
    },
    {
      id: "data-access",
      label: "Data access & APIs",
      items: ["REST"],
    },
    {
      id: "databases",
      label: "Databases",
      items: ["PostgreSQL", "Oracle", "MongoDB", "SQLite"],
    },
    {
      id: "devops",
      label: "DevOps & cloud",
      items: ["Docker", "GCP", "GitHub Actions", "Jenkins", "CI/CD"],
    },
    {
      id: "practices",
      label: "Practices",
      items: ["Agile / Scrum", "Kanban", "Waterfall", "SOLID", "OOP", "TDD"],
    },
    {
      id: "ai",
      label: "AI & data",
      items: ["scikit-learn", "Vertex AI"],
    },
  ],
  fr: [
    {
      id: "languages",
      label: "Langages",
      items: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "C++", "HTML / CSS"],
    },
    {
      id: "frameworks",
      label: "Cadres d’applications",
      items: [
        "Spring Boot",
        "Angular",
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Electron",
      ],
    },
    {
      id: "data-access",
      label: "Accès aux données et API",
      items: ["REST"],
    },
    {
      id: "databases",
      label: "Bases de données",
      items: ["PostgreSQL", "Oracle", "MongoDB", "SQLite"],
    },
    {
      id: "devops",
      label: "DevOps et infonuagique",
      items: ["Docker", "GCP", "GitHub Actions", "Jenkins", "CI/CD"],
    },
    {
      id: "practices",
      label: "Pratiques",
      items: ["Agile / Scrum", "Kanban", "Waterfall", "SOLID", "OOP", "TDD"],
    },
    {
      id: "ai",
      label: "IA et données",
      items: ["scikit-learn", "Vertex AI"],
    },
  ],
};

export function getTechnologyNote(locale: Locale) {
  return technologyNoteByLocale[locale];
}

export function getTechnologyGroups(locale: Locale) {
  return groupsByLocale[locale];
}

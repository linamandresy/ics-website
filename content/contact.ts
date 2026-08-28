import type { Locale } from "@/lib/i18n";

export const projectTypeIds = [
  "software-development",
  "web-application",
  "mobile-application",
  "maintenance-support",
  "dedicated-team",
  "technical-consulting",
  "qa-testing",
  "ai-automation",
  "not-sure",
] as const;

export const projectScopeIds = [
  "defined-project",
  "ongoing-capacity",
  "assessment-consulting",
  "not-sure",
] as const;

export type ProjectTypeId = (typeof projectTypeIds)[number];
export type ProjectScopeId = (typeof projectScopeIds)[number];

const projectTypeLabels: Record<Locale, Record<ProjectTypeId, string>> = {
  en: {
    "software-development": "Software development",
    "web-application": "Web application",
    "mobile-application": "Mobile application",
    "maintenance-support": "Maintenance & support",
    "dedicated-team": "Dedicated team",
    "technical-consulting": "Technical consulting",
    "qa-testing": "QA & testing",
    "ai-automation": "AI & automation",
    "not-sure": "Not sure yet",
  },
  fr: {
    "software-development": "Développement logiciel",
    "web-application": "Application web",
    "mobile-application": "Application mobile",
    "maintenance-support": "Maintenance et soutien",
    "dedicated-team": "Équipe dédiée",
    "technical-consulting": "Conseil technique",
    "qa-testing": "Assurance qualité et tests",
    "ai-automation": "IA et automatisation",
    "not-sure": "Pas encore certain",
  },
};

const projectScopeLabels: Record<Locale, Record<ProjectScopeId, string>> = {
  en: {
    "defined-project": "A defined project",
    "ongoing-capacity": "Ongoing team capacity",
    "assessment-consulting": "Assessment / consulting",
    "not-sure": "Not sure yet",
  },
  fr: {
    "defined-project": "Un projet défini",
    "ongoing-capacity": "Capacité d’équipe continue",
    "assessment-consulting": "Évaluation / conseil",
    "not-sure": "Pas encore certain",
  },
};

export function getProjectTypes(locale: Locale) {
  return projectTypeIds.map((id) => ({
    id,
    label: projectTypeLabels[locale][id],
  }));
}

export function getProjectScopes(locale: Locale) {
  return projectScopeIds.map((id) => ({
    id,
    label: projectScopeLabels[locale][id],
  }));
}

export function projectTypeLabel(id: string, locale: Locale = "en") {
  if (!projectTypeIds.includes(id as ProjectTypeId)) return id;
  return projectTypeLabels[locale][id as ProjectTypeId];
}

export function projectScopeLabel(id: string, locale: Locale = "en") {
  if (!projectScopeIds.includes(id as ProjectScopeId)) return id;
  return projectScopeLabels[locale][id as ProjectScopeId];
}

export function isProjectTypeId(value: string): value is ProjectTypeId {
  return projectTypeIds.includes(value as ProjectTypeId);
}

export function isProjectScopeId(value: string): value is ProjectScopeId {
  return projectScopeIds.includes(value as ProjectScopeId);
}

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

export const site = {
  name: "ICS",
  legalName: "IT Consulting Services",
  url: trimTrailingSlash(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  twitter: process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/lina-mandresy/",
  portfolio:
    process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://linamandresy.github.io",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  /** Optional public inbox for static (GitHub Pages) mailto contact. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

/**
 * Join site origin + path without `new URL('/x', origin)` wiping a project
 * Pages base path (e.g. `/ics-website`).
 */
export function absoluteUrl(path = "/"): string {
  const origin = trimTrailingSlash(site.url);
  if (!path || path === "/") return `${origin}/`;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export const navLinks = [
  { href: "/services", key: "services" },
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/about", key: "about" },
  { href: "/case-studies", key: "caseStudies" },
] as const;

export const footerNav = {
  services: [
    { href: "/services#software-development", key: "softwareDevelopment" },
    { href: "/services#web-development", key: "webDevelopment" },
    { href: "/services#mobile-development", key: "mobileDevelopment" },
    { href: "/services#dedicated-teams", key: "dedicatedTeams" },
    { href: "/services#technical-consulting", key: "technicalConsulting" },
  ],
  company: [
    { href: "/about", key: "aboutIcs" },
    { href: "/how-it-works", key: "howItWorks" },
    { href: "/case-studies", key: "caseStudies" },
    { href: "/contact", key: "contact" },
  ],
} as const;

export const siteKeywords = {
  en: [
    "IT consulting Canada",
    "software development Canada",
    "dedicated development teams",
    "software development Madagascar",
    "software engineering teams",
    "software development services",
  ],
  fr: [
    "conseil TI Canada",
    "développement logiciel Canada",
    "équipes de développement dédiées",
    "développement logiciel Madagascar",
    "équipes d’ingénierie logicielle",
    "services de développement logiciel",
  ],
} as const;

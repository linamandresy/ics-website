import type { Locale } from "@/lib/i18n";

export type PastCustomer = {
  id: string;
  name: string;
  logo?: string;
  legalName: string;
  url: string;
  location: string;
  period: string;
  relationship: string;
  summary: string;
};

/**
 * Past customers / clients — not delivery partners.
 *
 * BICI Madagascar was a client of the founder’s independent consulting
 * (Dec 2021 – Dec 2024), before ICS existed as a company. Do not present
 * BICI as who delivers ICS work. Do not copy BICI headcount, years in
 * business, staff, client logos, or published skillset as ICS’s own.
 */
const pastCustomersByLocale: Record<Locale, PastCustomer[]> = {
  en: [
    {
      id: "bici",
      name: "BICI Madagascar",
      logo: "/clients/bici.png",
      legalName: "Bureau International de Consultance en Informatique",
      url: "https://www.bici.mg",
      location: "Madagascar",
      period: "Dec 2021 – Dec 2024",
      relationship: "Founder experience — past client",
      summary:
        "BICI Madagascar was a client of the founder’s independent consulting — not ICS’s Madagascar delivery partner, and not a subsidiary or rebrand. The founder served BICI as IT Project Manager & Lead Developer (independent consultant / sole proprietor). ICS does not deliver through BICI, and does not claim BICI’s staff, clients, or published skillset as its own.",
    },
  ],
  fr: [
    {
      id: "bici",
      name: "BICI Madagascar",
      logo: "/clients/bici.png",
      legalName: "Bureau International de Consultance en Informatique",
      url: "https://www.bici.mg",
      location: "Madagascar",
      period: "déc. 2021 – déc. 2024",
      relationship: "Expérience de la fondatrice — ancien client",
      summary:
        "BICI Madagascar était un client de la consultation indépendante de la fondatrice — pas le partenaire de livraison d’ICS à Madagascar, ni une filiale ni un changement de marque. La fondatrice a servi BICI comme cheffe de projet TI et développeuse principale (consultante indépendante / entreprise individuelle). ICS ne livre pas par l’entremise de BICI, et ne revendique ni le personnel, ni les clients, ni l’ensemble de compétences publié de BICI comme les siens.",
    },
  ],
};

export function getPastCustomers(locale: Locale) {
  return pastCustomersByLocale[locale];
}

export function getBici(locale: Locale) {
  return pastCustomersByLocale[locale][0];
}

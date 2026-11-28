import { getLocale, getTranslations } from "next-intl/server";
import { getFounder } from "@/content/founder";
import { asLocale } from "@/lib/i18n";
import { absoluteUrl, site } from "@/lib/site";

export async function JsonLd() {
  const locale = asLocale(await getLocale());
  const t = await getTranslations();
  const founder = getFounder(locale);
  const home = absoluteUrl("/");

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: site.legalName,
    description: t("meta.description"),
    url: home,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    areaServed: ["Canada", "Madagascar"],
    slogan: t("meta.shortDescription"),
    founder: {
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.role,
      url: home,
      sameAs: [founder.linkedin, founder.portfolio],
    },
    knowsAbout: [
      t("jsonLd.softwareDevelopment"),
      t("jsonLd.itConsulting"),
      t("jsonLd.dedicatedTeams"),
      t("jsonLd.webApplications"),
      t("jsonLd.qualityAssurance"),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { htmlLang, localizedPath, ogLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function pageMetadata({
  title,
  description,
  path,
  locale,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
}): Metadata {
  const canonical = localizedPath(locale, path);
  const url = new URL(canonical, site.url).toString();
  const en = localizedPath("en", path);
  const fr = localizedPath("fr", path);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "en-CA": en,
        "fr-CA": fr,
        en,
        fr,
        "x-default": en,
      },
    },
    openGraph: {
      title: `${title} — ICS`,
      description,
      url,
      siteName: "ICS",
      locale: ogLocale(locale),
      alternateLocale: locale === "fr" ? ["en_CA"] : ["fr_CA"],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ICS`,
      description,
    },
    other: {
      language: htmlLang(locale),
    },
  };
}

import type { MetadataRoute } from "next";
import { getCaseStudySlugs } from "@/content/case-studies";
import { routing } from "@/i18n/routing";
import { localizedPath } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/services",
    "/how-it-works",
    "/about",
    "/case-studies",
    "/contact",
    ...getCaseStudySlugs().map((slug) => `/case-studies/${slug}`),
  ];

  return routes.flatMap((path) =>
    routing.locales.map((locale) => {
      const locPath = localizedPath(locale, path);
      return {
        url: new URL(locPath, site.url).toString(),
        lastModified: new Date(),
        changeFrequency:
          path === "/" || path === "/contact" ? "weekly" : "monthly",
        priority:
          path === "/" ? 1 : path.startsWith("/case-studies/") ? 0.6 : 0.7,
        alternates: {
          languages: {
            en: new URL(localizedPath("en", path), site.url).toString(),
            fr: new URL(localizedPath("fr", path), site.url).toString(),
            "x-default": new URL(localizedPath("en", path), site.url).toString(),
          },
        },
      };
    }),
  );
}

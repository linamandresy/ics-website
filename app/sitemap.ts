import type { MetadataRoute } from "next";
import { getCaseStudySlugs } from "@/content/case-studies";
import { routing } from "@/i18n/routing";
import { localizedPath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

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
        url: absoluteUrl(locPath),
        lastModified: new Date(),
        changeFrequency:
          path === "/" || path === "/contact" ? "weekly" : "monthly",
        priority:
          path === "/" ? 1 : path.startsWith("/case-studies/") ? 0.6 : 0.7,
        alternates: {
          languages: {
            en: absoluteUrl(localizedPath("en", path)),
            fr: absoluteUrl(localizedPath("fr", path)),
            "x-default": absoluteUrl(localizedPath("en", path)),
          },
        },
      };
    }),
  );
}

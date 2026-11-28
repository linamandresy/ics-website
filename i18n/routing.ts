import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  },
  // Disabled only for the Pages static export (see scripts/build-pages.mjs).
  localeDetection: process.env.GITHUB_PAGES !== "true",
  alternateLinks: true,
});

export type Locale = (typeof routing.locales)[number];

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
  // Middleware is unavailable with `output: 'export'` (GitHub Pages).
  // Locale is always in the URL; the language switcher handles switching.
  localeDetection: false,
  alternateLinks: true,
});

export type Locale = (typeof routing.locales)[number];

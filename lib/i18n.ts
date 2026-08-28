import { routing, type Locale } from "@/i18n/routing";

export type { Locale };

export const locales = routing.locales;
export const defaultLocale = routing.defaultLocale;

export function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value);
}

export function asLocale(value: string | undefined | null): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}

export function htmlLang(locale: Locale) {
  return locale === "fr" ? "fr-CA" : "en-CA";
}

export function ogLocale(locale: Locale) {
  return locale === "fr" ? "fr_CA" : "en_CA";
}

export function localizedPath(locale: Locale, path: string) {
  const normalised = path === "/" ? "" : path;
  return `/${locale}${normalised}`;
}

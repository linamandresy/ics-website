"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cx } from "@/lib/utils";

export function LanguageSwitch({
  tone = "light",
}: {
  tone?: "light" | "dark" | "footer";
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const dark = tone === "dark";
  const footer = tone === "footer";

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-[0.18em]"
    >
      {routing.locales.map((code, index) => {
        const active = locale === code;
        const label = code === "en" ? t("english") : t("french");
        return (
          <span key={code} className="inline-flex items-center gap-1">
            {index > 0 ? (
              <span
                className={cx(
                  "select-none",
                  dark ? "text-white/35" : footer ? "text-white/25" : "text-ics-muted/50",
                )}
                aria-hidden
              >
                |
              </span>
            ) : null}
            <Link
              href={pathname}
              locale={code as Locale}
              hrefLang={code === "fr" ? "fr-CA" : "en-CA"}
              lang={code === "fr" ? "fr-CA" : "en-CA"}
              aria-label={label}
              aria-current={active ? "true" : undefined}
              className={cx(
                "rounded-sm px-1.5 py-1 transition-colors",
                active
                  ? dark
                    ? "text-white"
                    : footer
                      ? "text-white"
                      : "text-ics-black"
                  : dark
                    ? "text-white/55 hover:text-white"
                    : footer
                      ? "text-white/45 hover:text-white"
                      : "text-ics-muted hover:text-ics-black",
              )}
            >
              {code.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </div>
  );
}

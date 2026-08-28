import { getLocale, getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { getFounder } from "@/content/founder";
import { Link } from "@/i18n/navigation";
import { asLocale } from "@/lib/i18n";
import { footerNav, site } from "@/lib/site";

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="text-sm text-white/55 transition-colors hover:text-white"
      rel="noreferrer noopener"
      target="_blank"
    >
      {label}
    </a>
  );
}

export async function Footer() {
  const locale = asLocale(await getLocale());
  const t = await getTranslations("footer");
  const founder = getFounder(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ics-black text-ics-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo variant="lockup" tone="dark" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              {t("tagline1")}
              <br />
              {t("tagline2")}
              <br />
              {t("tagline3")}
            </p>
            <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-ics-green-bright">
              Canada ↔ Madagascar
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-white/40">
                {t("services")}
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerNav.services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-white/40">
                {t("company")}
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerNav.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-white/40">
                {t("contact")}
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {t("startConversation")}
                  </Link>
                </li>
                <li className="flex flex-col gap-2 pt-2">
                  <SocialLink href={site.linkedin} label="LinkedIn" />
                  <SocialLink href={site.portfolio} label={t("founderPortfolio")} />
                  {site.github ? (
                    <SocialLink href={site.github} label="GitHub" />
                  ) : null}
                  {site.twitter ? (
                    <SocialLink
                      href={`https://twitter.com/${site.twitter.replace(/^@/, "")}`}
                      label="X / Twitter"
                    />
                  ) : null}
                </li>
                <li className="pt-2 text-xs leading-relaxed text-white/40">
                  {founder.shortName}, {founder.role}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">{t("copyright", { year })}</p>
          <div className="flex flex-col gap-3 sm:items-end">
            <LanguageSwitch tone="footer" />
            <p className="text-xs text-white/35">{t("legalLine")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

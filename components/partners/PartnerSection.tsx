import { getLocale, getTranslations } from "next-intl/server";
import { ClientLogo } from "@/components/clients/ClientLogo";
import { getBici } from "@/content/partners";
import { Link } from "@/i18n/navigation";
import { asLocale } from "@/lib/i18n";
import { cx } from "@/lib/utils";

export async function PartnerSection({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const t = await getTranslations("partner");
  const common = await getTranslations("common");
  const locale = asLocale(await getLocale());
  const bici = getBici(locale);
  const dark = tone === "dark";

  return (
    <aside
      className={cx(
        "relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10",
        dark
          ? "border border-white/10 bg-ics-black/60"
          : "border border-ics-line bg-white",
      )}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p
            className={cx(
              "font-mono text-[0.65rem] uppercase tracking-[0.24em]",
              dark ? "text-ics-green-bright" : "text-ics-green-deep",
            )}
          >
            {bici.relationship}
          </p>
          <h3
            className={cx(
              "mt-3 font-display text-2xl sm:text-3xl",
              dark ? "text-ics-paper" : "text-ics-black",
            )}
          >
            {t("headline", { name: bici.name })}
          </h3>
        </div>
        {bici.logo ? (
          <ClientLogo
            src={bici.logo}
            alt={common("logoAlt", { name: bici.name })}
            size="lg"
            plate={dark ? undefined : "dark"}
            className="shrink-0"
          />
        ) : null}
      </div>
      <p
        className={cx(
          "mt-4 max-w-2xl text-sm leading-relaxed sm:text-base",
          dark ? "text-white/65" : "text-ics-muted",
        )}
      >
        {bici.summary}
      </p>
      <p
        className={cx(
          "mt-4 text-sm",
          dark ? "text-white/55" : "text-ics-muted",
        )}
      >
        {bici.legalName}. {bici.period}.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        <Link
          href="/case-studies/bici-madagascar"
          className={cx(
            "inline-flex font-mono text-[0.65rem] uppercase tracking-[0.22em] transition-colors",
            dark
              ? "text-ics-green-bright hover:text-white"
              : "text-ics-green-deep hover:text-ics-black",
          )}
        >
          {t("founderExperience")}
        </Link>
        <a
          href={bici.url}
          className={cx(
            "inline-flex font-mono text-[0.65rem] uppercase tracking-[0.22em] transition-colors",
            dark
              ? "text-white/55 hover:text-white"
              : "text-ics-muted hover:text-ics-black",
          )}
          rel="noreferrer noopener"
          target="_blank"
        >
          {bici.url.replace(/^https:\/\/(www\.)?/, "")} ↗
        </a>
      </div>
    </aside>
  );
}

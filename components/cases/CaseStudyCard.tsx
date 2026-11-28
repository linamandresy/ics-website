import { getLocale, getTranslations } from "next-intl/server";
import { ClientLogo } from "@/components/clients/ClientLogo";
import type { CaseStudy } from "@/content/case-studies";
import { getCaseStudyKindLabel } from "@/content/case-studies";
import { Link } from "@/i18n/navigation";
import { asLocale } from "@/lib/i18n";
import { cx } from "@/lib/utils";

export async function CaseStudyCard({ study }: { study: CaseStudy }) {
  const t = await getTranslations("common");
  const locale = asLocale(await getLocale());
  const inProgress = study.status === "in-progress";

  return (
    <article
      className={cx(
        "flex h-full flex-col bg-white p-6 shadow-[inset_0_0_0_1px_var(--ics-line)]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep">
          {getCaseStudyKindLabel(locale, study.kind)}
        </p>
        {inProgress ? (
          <span className="border border-ics-green/40 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ics-green-deep">
            {t("currentlyBuilding")}
          </span>
        ) : null}
      </div>
      {study.logo ? (
        <ClientLogo
          src={study.logo}
          alt={study.logoAlt ?? t("logoAlt", { name: study.project })}
          className="mt-4"
          plate={study.logoContained === false ? "light" : "dark"}
          size="md"
        />
      ) : null}
      <h3 className="mt-4 font-display text-xl font-medium text-ics-black">
        {study.project}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ics-muted">
        {study.summary}
      </p>
      <p className="mt-4 text-xs leading-relaxed text-ics-muted/80">{study.role}</p>
      <Link
        href={`/case-studies/${study.slug}`}
        className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep hover:text-ics-black"
      >
        {t("viewDetails")}
      </Link>
    </article>
  );
}

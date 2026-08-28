import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ClientLogo } from "@/components/clients/ClientLogo";
import { CTASection } from "@/components/cta/CTASection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import {
  getCaseStudy,
  getCaseStudyKindLabel,
  getCaseStudyKindNote,
  getCaseStudySlugs,
} from "@/content/case-studies";
import { routing } from "@/i18n/routing";
import { asLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getCaseStudySlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  const study = getCaseStudy(slug, locale);
  if (!study) return {};
  return pageMetadata({
    title: study.project,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    locale,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const study = getCaseStudy(slug, locale);
  if (!study) notFound();

  const t = await getTranslations("caseStudies");
  const common = await getTranslations("common");

  const fields = [
    { label: t("challenge"), value: study.challenge },
    { label: t("solution"), value: study.solution },
    { label: t("architecture"), value: study.architecture },
    { label: t("outcome"), value: study.outcome },
    { label: t("role"), value: study.role },
  ];

  const inProgress = study.status === "in-progress";

  return (
    <main id="main">
      <PageHero
        eyebrow={getCaseStudyKindLabel(locale, study.kind)}
        title={study.project}
        description={study.summary}
      >
        {study.logo ? (
          study.logoContained === false ? (
            <div className="mt-8 inline-flex items-center rounded-sm bg-white px-3 py-2">
              <ClientLogo
                src={study.logo}
                alt={study.logoAlt ?? common("logoAlt", { name: study.project })}
                size="lg"
              />
            </div>
          ) : (
            <ClientLogo
              src={study.logo}
              alt={study.logoAlt ?? common("logoAlt", { name: study.project })}
              className="mt-8"
              size="lg"
            />
          )
        ) : null}
        {inProgress ? (
          <p className="mt-6 inline-block border border-ics-green/50 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ics-green-bright">
            {common("currentlyBuilding")}
          </p>
        ) : null}
      </PageHero>
      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-10 text-sm leading-relaxed text-ics-muted">
            {getCaseStudyKindNote(locale, study.kind)}
          </p>
          <dl className="space-y-8">
            {fields.map((field) => (
              <div key={field.label}>
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep">
                  {field.label}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-ics-muted">
                  {field.value}
                </dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep">
                {t("technology")}
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {study.technology.map((item) => (
                  <span
                    key={item}
                    className="border border-ics-line bg-white px-3 py-1.5 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          {(study.liveUrl || study.repoUrl) && (
            <div className="mt-10 flex flex-wrap gap-5 border-t border-ics-line pt-8">
              {study.liveUrl ? (
                <a
                  href={study.liveUrl}
                  className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep hover:text-ics-black"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {common("liveSite")}
                </a>
              ) : null}
              {study.repoUrl ? (
                <a
                  href={study.repoUrl}
                  className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep hover:text-ics-black"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {common("source")}
                </a>
              ) : null}
            </div>
          )}
        </Container>
      </section>
      <CTASection
        title={t("detailCtaTitle")}
        description={t("detailCtaDescription")}
        actionLabel={t("detailCtaAction")}
      />
    </main>
  );
}

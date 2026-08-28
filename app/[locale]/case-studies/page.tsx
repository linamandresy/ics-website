import { getTranslations, setRequestLocale } from "next-intl/server";
import { CaseStudyCard } from "@/components/cases/CaseStudyCard";
import { CTASection } from "@/components/cta/CTASection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import {
  getCaseStudyKindNote,
  getFounderExperience,
  getIcsClientProjects,
  getSelectedTechnicalWork,
  type CaseStudy,
} from "@/content/case-studies";
import { asLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const t = await getTranslations({ locale, namespace: "caseStudies" });
  return pageMetadata({
    title: t("eyebrow"),
    description: t("metaDescription"),
    path: "/case-studies",
    locale,
  });
}

async function WorkSection({
  title,
  note,
  studies,
  empty,
}: {
  title: string;
  note: string;
  studies: CaseStudy[];
  empty?: string;
}) {
  const common = await getTranslations("common");

  return (
    <section className="mt-16 first:mt-0">
      <Reveal>
        <h2 className="font-display text-2xl text-ics-black sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ics-muted">
          {note}
        </p>
      </Reveal>
      {studies.length === 0 ? (
        <Reveal className="mt-6 border border-dashed border-ics-line bg-white px-6 py-10">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-muted">
            {common("nothingPublished")}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ics-muted">
            {empty}
          </p>
        </Reveal>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {studies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 50} className="h-full">
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const t = await getTranslations("caseStudies");

  return (
    <main id="main">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <WorkSection
            title={t("icsClientTitle")}
            note={getCaseStudyKindNote(locale, "ics-client")}
            studies={getIcsClientProjects(locale)}
            empty={t("icsClientEmpty")}
          />
          <WorkSection
            title={t("founderTitle")}
            note={getCaseStudyKindNote(locale, "founder-experience")}
            studies={getFounderExperience(locale)}
          />
          <WorkSection
            title={t("technicalTitle")}
            note={getCaseStudyKindNote(locale, "technical-work")}
            studies={getSelectedTechnicalWork(locale)}
          />
        </Container>
      </section>

      <CTASection
        title={t("ctaTitle")}
        description={t("ctaDescription")}
        actionLabel={t("ctaAction")}
      />
    </main>
  );
}

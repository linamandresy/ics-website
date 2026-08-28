import { getLocale, getTranslations } from "next-intl/server";
import { CaseStudyCard } from "@/components/cases/CaseStudyCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFeaturedWork, getIcsClientProjects } from "@/content/case-studies";
import { asLocale } from "@/lib/i18n";

export async function WorkPreview() {
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const locale = asLocale(await getLocale());
  const featured = getFeaturedWork(locale);
  const icsClientProjects = getIcsClientProjects(locale);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              eyebrow={t("workEyebrow")}
              title={t("workTitle")}
              description={t("workDescription")}
            />
          </Reveal>
          <Reveal delay={80}>
            <ButtonLink href="/case-studies" variant="secondary">
              {nav("caseStudies")}
            </ButtonLink>
          </Reveal>
        </div>

        {icsClientProjects.length === 0 ? (
          <Reveal className="mt-10 border border-dashed border-ics-line bg-white px-6 py-8">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-muted">
              {t("icsClientProjects")}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ics-muted">
              {t("icsClientEmpty")}
            </p>
          </Reveal>
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {featured.map((study, index) => (
            <Reveal key={study.slug} delay={index * 60} className="h-full">
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

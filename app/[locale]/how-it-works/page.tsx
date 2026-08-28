import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/cta/CTASection";
import { CanadaMadagascarDiagram } from "@/components/diagrams/CanadaMadagascarDiagram";
import { ProcessExplorer } from "@/components/process/ProcessExplorer";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { asLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const t = await getTranslations({ locale, namespace: "howItWorks" });
  return pageMetadata({
    title: t("eyebrow"),
    description: t("metaDescription"),
    path: "/how-it-works",
    locale,
  });
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const t = await getTranslations("howItWorks");

  return (
    <main id="main">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="bg-ics-black py-16 sm:py-24">
        <Container>
          <Reveal>
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-bright">
              {t("deliveryEyebrow")}
            </p>
            <h2 className="max-w-2xl font-display text-3xl text-ics-paper sm:text-4xl">
              {t("deliveryTitle")}
            </h2>
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <CanadaMadagascarDiagram />
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-deep">
              {t("processEyebrow")}
            </p>
            <h2 className="max-w-2xl font-display text-3xl text-ics-black sm:text-4xl">
              {t("processTitle")}
            </h2>
            <p className="mt-4 max-w-2xl text-ics-muted">{t("processLead")}</p>
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <ProcessExplorer />
          </Reveal>
        </Container>
      </section>

      <CTASection tone="light" />
    </main>
  );
}

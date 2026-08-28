import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { CTASection } from "@/components/cta/CTASection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { HomeHero } from "@/components/home/HomeHero";
import { ModelSection } from "@/components/home/ModelSection";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TechnologySection } from "@/components/home/TechnologySection";
import { WhyIcsSection } from "@/components/home/WhyIcsSection";
import { WorkPreview } from "@/components/home/WorkPreview";
import { asLocale } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(asLocale(locale));
  const t = await getTranslations("home");

  return (
    <main id="main">
      <HomeHero />
      <ModelSection />
      <ServicesPreview />
      <WhyIcsSection />
      <ProcessPreview />
      <TechnologySection />
      <WorkPreview />
      <AboutPreview />
      <CTASection
        title={t("ctaTitle")}
        description={t("ctaDescription")}
        actionLabel={t("ctaAction")}
      />
    </main>
  );
}

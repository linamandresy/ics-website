import { getLocale, getTranslations } from "next-intl/server";
import { ProcessStepItem } from "@/components/process/ProcessStep";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getProcessSteps } from "@/content/process";
import { asLocale } from "@/lib/i18n";

export async function ProcessPreview() {
  const t = await getTranslations("home");
  const locale = asLocale(await getLocale());
  const processSteps = getProcessSteps(locale);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              eyebrow={t("processEyebrow")}
              title={t("processTitle")}
              description={t("processDescription")}
            />
          </Reveal>
          <Reveal delay={80}>
            <ButtonLink href="/how-it-works" variant="secondary">
              {t("seeProcess")}
            </ButtonLink>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <Reveal key={step.id} delay={index * 40}>
              <ProcessStepItem step={step} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

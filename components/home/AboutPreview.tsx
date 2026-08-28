import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFounder } from "@/content/founder";
import { asLocale } from "@/lib/i18n";

export async function AboutPreview() {
  const t = await getTranslations("home");
  const locale = asLocale(await getLocale());
  const founder = getFounder(locale);

  return (
    <section className="border-t border-ics-line bg-white py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <SectionHeader
            eyebrow={t("aboutEyebrow")}
            title={t("aboutTitle")}
            description={t("aboutDescription", { name: founder.shortName })}
          />
        </Reveal>
        <Reveal className="lg:col-span-4 lg:justify-self-end" delay={80}>
          <ButtonLink href="/about" variant="secondary">
            {t("aboutIcs")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

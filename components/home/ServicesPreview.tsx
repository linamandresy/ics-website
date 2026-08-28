import { getLocale, getTranslations } from "next-intl/server";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getServices } from "@/content/services";
import { asLocale } from "@/lib/i18n";

export async function ServicesPreview() {
  const t = await getTranslations("home");
  const locale = asLocale(await getLocale());
  const services = getServices(locale);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              eyebrow={t("servicesEyebrow")}
              title={t("servicesTitle")}
              description={t("servicesDescription")}
            />
          </Reveal>
          <Reveal delay={80}>
            <ButtonLink href="/services" variant="secondary">
              {t("allServices")}
            </ButtonLink>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 40}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

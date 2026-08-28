import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/cta/CTASection";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { getServices } from "@/content/services";
import { asLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  return pageMetadata({
    title: t("eyebrow"),
    description: t("metaDescription"),
    path: "/services",
    locale,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");
  const services = getServices(locale);

  return (
    <main id="main">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="py-16 sm:py-24">
        <Container className="space-y-6">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 30}>
              <article
                id={service.id}
                className="scroll-mt-28 grid gap-8 border border-ics-line bg-white p-6 sm:p-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <ServiceIcon
                    name={service.id}
                    className="h-12 w-12 text-ics-black"
                  />
                  <h2 className="mt-5 font-display text-2xl text-ics-black sm:text-3xl">
                    {service.title}
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-ics-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-ics-ink"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ics-green" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <CTASection title={t("ctaTitle")} description={t("ctaDescription")} />
    </main>
  );
}

import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getPillars } from "@/content/why-ics";
import { asLocale } from "@/lib/i18n";

export async function WhyIcsSection() {
  const t = await getTranslations("home");
  const locale = asLocale(await getLocale());
  const pillars = getPillars(locale);

  return (
    <section className="border-y border-ics-line bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={t("whyEyebrow")}
            title={t("whyTitle")}
            description={t("whyDescription")}
          />
        </Reveal>

        <ol className="mt-14 divide-y divide-ics-line border-y border-ics-line">
          {pillars.map((pillar, index) => (
            <Reveal as="li" key={pillar.id} delay={index * 50}>
              <article className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8 sm:py-10">
                <p className="font-mono text-[0.7rem] text-ics-green-deep sm:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-xl text-ics-black sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-ics-muted">{pillar.lead}</p>
                </div>
                <p className="text-sm leading-relaxed text-ics-muted sm:col-span-6 sm:text-base">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

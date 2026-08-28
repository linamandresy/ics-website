import { getLocale, getTranslations } from "next-intl/server";
import { TechnologyBadge } from "@/components/tech/TechnologyBadge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getTechnologyGroups, getTechnologyNote } from "@/content/technologies";
import { asLocale } from "@/lib/i18n";

export async function TechnologySection() {
  const t = await getTranslations("home");
  const locale = asLocale(await getLocale());
  const technologyGroups = getTechnologyGroups(locale);
  const technologyNote = getTechnologyNote(locale);

  return (
    <section className="bg-ics-mist/60 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={t("techEyebrow")}
            title={t("techTitle")}
            description={technologyNote}
          />
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 50}>
              <div>
                <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-ics-green-deep">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <TechnologyBadge key={item} label={item} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

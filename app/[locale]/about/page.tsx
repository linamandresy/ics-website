import { getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerSection } from "@/components/partners/PartnerSection";
import { Credentials } from "@/components/about/Credentials";
import { FounderProfile } from "@/components/about/FounderProfile";
import { TrackRecord } from "@/components/about/TrackRecord";
import { CTASection } from "@/components/cta/CTASection";
import { TechnologyBadge } from "@/components/tech/TechnologyBadge";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { getFounder } from "@/content/founder";
import { getTechnologyGroups, getTechnologyNote } from "@/content/technologies";
import { asLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata({
    title: t("eyebrow"),
    description: t("metaDescription"),
    path: "/about",
    locale,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const founder = getFounder(locale);
  const technologyGroups = getTechnologyGroups(locale);
  const technologyNote = getTechnologyNote(locale);

  return (
    <main id="main">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl text-ics-black">{t("storyTitle")}</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ics-muted">
              <p>{t("story1")}</p>
              <p>{t("story2")}</p>
              <p>{t("story3")}</p>
            </div>
          </Reveal>
          <Reveal className="border border-ics-line bg-white p-8 lg:col-span-5" delay={80}>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ics-green-deep">
              {t("holdsEyebrow")}
            </p>
            <ul className="mt-6 space-y-4 text-sm text-ics-ink">
              {[t("hold1"), t("hold2"), t("hold3"), t("hold4"), t("hold5")].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ics-green" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ics-line bg-white py-16 sm:py-24">
        <Container>
          <FounderProfile />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ics-green-deep">
              {t("trackEyebrow")}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-ics-black sm:text-4xl">
              {t("trackTitle")}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ics-muted">
              {t("trackLead", { name: founder.shortName })}
            </p>
          </Reveal>
          <div className="mt-12">
            <TrackRecord />
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <Reveal>
            <PartnerSection />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ics-line bg-white py-16 sm:py-24">
        <Container>
          <Credentials />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ics-green-deep">
              {t("techEyebrow")}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-ics-black sm:text-4xl">
              {t("techTitle")}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ics-muted">
              {technologyNote}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {technologyGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 40}>
                <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-ics-green-deep">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <TechnologyBadge key={item} label={item} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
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

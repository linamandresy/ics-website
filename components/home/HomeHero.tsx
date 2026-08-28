import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroNetwork } from "@/components/diagrams/HeroNetwork";

export async function HomeHero() {
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const common = await getTranslations("common");

  return (
    <section className="relative overflow-hidden bg-ics-black pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-[-20%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-ics-green/10 blur-[120px]" />
      </div>

      <Container className="relative grid items-center gap-12 pb-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="mb-6 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-bright">
            <span className="h-1.5 w-1.5 rounded-full bg-ics-green-bright" />
            {t("eyebrow")}
          </p>
          <h1 className="font-display text-[2.35rem] font-medium leading-[1.08] tracking-tight text-ics-paper sm:text-5xl lg:text-[3.35rem]">
            {t("title")}
            <span className="mt-2 block text-white/55">{t("titleAccent")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/68 sm:text-lg">
            {t("lead")}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg">
              {nav("startConversation")}
            </ButtonLink>
            <ButtonLink href="/services" variant="on-dark" size="lg">
              {t("exploreServices")}
            </ButtonLink>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <HeroNetwork className="mx-auto max-w-lg lg:max-w-none" />
          <p className="mt-2 text-center font-mono text-[0.65rem] uppercase tracking-[0.28em] text-white/35 lg:sr-only">
            {common("corridor")}
          </p>
        </div>
      </Container>
    </section>
  );
}

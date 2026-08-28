import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main id="main" className="bg-ics-black py-32 text-ics-paper">
      <Container>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-bright">
          {t("code")}
        </p>
        <h1 className="mt-4 font-display text-4xl">{t("title")}</h1>
        <p className="mt-4 max-w-md text-white/65">{t("description")}</p>
        <div className="mt-8">
          <ButtonLink href="/">{t("back")}</ButtonLink>
        </div>
      </Container>
    </main>
  );
}

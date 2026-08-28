import { getTranslations } from "next-intl/server";
import { CanadaMadagascarDiagram } from "@/components/diagrams/CanadaMadagascarDiagram";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function ModelSection() {
  const t = await getTranslations("home");

  return (
    <section className="bg-ics-black py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            tone="dark"
            eyebrow={t("modelEyebrow")}
            title={t("modelTitle")}
            description={t("modelDescription")}
          />
        </Reveal>
        <Reveal className="mt-12" delay={80}>
          <CanadaMadagascarDiagram />
        </Reveal>
      </Container>
    </section>
  );
}

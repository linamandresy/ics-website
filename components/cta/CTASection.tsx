import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/utils";

export async function CTASection({
  tone = "dark",
  title,
  description,
  actionLabel,
}: {
  tone?: "dark" | "light";
  title?: string;
  description?: string;
  actionLabel?: string;
}) {
  const t = await getTranslations("cta");
  const dark = tone === "dark";
  const resolvedTitle = title ?? t("defaultTitle");
  const resolvedDescription = description ?? t("defaultDescription");
  const resolvedAction = actionLabel ?? t("defaultAction");
  const nextStep = await getTranslations("common");

  return (
    <section className={cx(dark ? "bg-ics-black" : "bg-ics-paper")}>
      <Container className="py-20 sm:py-24">
        <div
          className={cx(
            "relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16",
            dark
              ? "bg-ics-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              : "bg-white shadow-[inset_0_0_0_1px_var(--ics-line)]",
          )}
        >
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-ics-green/30"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-8 right-16 h-2 w-2 rounded-full bg-ics-green"
            aria-hidden
          />
          <p
            className={cx(
              "mb-4 font-mono text-[0.7rem] uppercase tracking-[0.28em]",
              dark ? "text-ics-green-bright" : "text-ics-green-deep",
            )}
          >
            {nextStep("nextStep")}
          </p>
          <h2
            className={cx(
              "max-w-xl font-display text-3xl font-medium tracking-tight sm:text-4xl",
              dark ? "text-ics-paper" : "text-ics-black",
            )}
          >
            {resolvedTitle}
          </h2>
          <p
            className={cx(
              "mt-4 max-w-xl text-base leading-relaxed",
              dark ? "text-white/65" : "text-ics-muted",
            )}
          >
            {resolvedDescription}
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" size="lg">
              {resolvedAction}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

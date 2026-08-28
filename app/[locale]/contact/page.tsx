import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { asLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata({
    title: t("eyebrow"),
    description: t("metaDescription"),
    path: "/contact",
    locale,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const common = await getTranslations("common");

  return (
    <main id="main">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl text-ics-black">
              {t("nextTitle")}
            </h2>
            <ol className="mt-6 space-y-5">
              {[t("next1"), t("next2"), t("next3")].map((item, index) => (
                <li key={item} className="flex gap-4 text-sm leading-relaxed text-ics-muted">
                  <span className="font-mono text-[0.7rem] text-ics-green-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="mt-10 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-muted">
              {common("corridor")}
            </p>
          </div>
          <div className="border border-ics-line bg-white p-6 sm:p-8 lg:col-span-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}

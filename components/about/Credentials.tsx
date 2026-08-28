import { getLocale, getTranslations } from "next-intl/server";
import { getCertifications, getEducation } from "@/content/founder";
import { Reveal } from "@/components/ui/Reveal";
import { asLocale } from "@/lib/i18n";

export async function Credentials() {
  const t = await getTranslations("about");
  const locale = asLocale(await getLocale());
  const education = getEducation(locale);
  const certifications = getCertifications(locale);

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <Reveal>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ics-green-deep">
          {t("education")}
        </p>
        <ul className="mt-6 space-y-6">
          {education.map((item) => (
            <li key={item.title} className="border-t border-ics-line pt-5">
              <p className="font-display text-xl text-ics-black">{item.title}</p>
              <p className="mt-1 text-sm text-ics-ink">{item.org}</p>
              {item.detail ? (
                <p className="mt-2 text-sm leading-relaxed text-ics-muted">
                  {item.detail}
                </p>
              ) : null}
              {item.date ? (
                <p className="mt-2 font-mono text-[0.68rem] text-ics-muted">
                  {item.date}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={60}>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ics-green-deep">
          {t("certifications")}
        </p>
        <ul className="mt-6 space-y-6">
          {certifications.map((item) => (
            <li key={item.title} className="border-t border-ics-line pt-5">
              <p className="font-display text-xl text-ics-black">{item.title}</p>
              <p className="mt-1 text-sm text-ics-ink">{item.org}</p>
              {item.date ? (
                <p className="mt-2 font-mono text-[0.68rem] text-ics-muted">
                  {item.date}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

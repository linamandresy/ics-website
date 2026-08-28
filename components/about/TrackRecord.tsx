import { getLocale, getTranslations } from "next-intl/server";
import { getTrackRecord } from "@/content/founder";
import { Reveal } from "@/components/ui/Reveal";
import { asLocale } from "@/lib/i18n";
import { cx } from "@/lib/utils";

export async function TrackRecord() {
  const t = await getTranslations("common");
  const locale = asLocale(await getLocale());
  const trackRecord = getTrackRecord(locale);

  return (
    <ol className="relative space-y-0 border-l border-ics-line pl-0">
      {trackRecord.map((entry, index) => (
        <Reveal as="li" key={entry.id} delay={index * 40}>
          <article
            className={cx(
              "relative grid gap-4 border-b border-ics-line py-10 sm:grid-cols-12 sm:gap-8",
              index === 0 && "pt-0",
            )}
          >
            <div className="sm:col-span-4">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep">
                {entry.stage}
              </p>
              <h3 className="mt-2 font-display text-xl text-ics-black sm:text-2xl">
                {entry.title}
              </h3>
              <p className="mt-2 text-sm text-ics-ink">{entry.org}</p>
              <p className="mt-1 text-sm text-ics-muted">{entry.location}</p>
              <p className="mt-3 font-mono text-[0.68rem] text-ics-muted">
                {entry.period}
              </p>
              {entry.current ? (
                <p className="mt-3 inline-block border border-ics-green px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ics-green-deep">
                  {t("current")}
                </p>
              ) : null}
            </div>
            <div className="sm:col-span-8">
              <div className="space-y-4 text-sm leading-relaxed text-ics-muted sm:text-base">
                {entry.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
              {entry.stack ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {entry.stack.map((item) => (
                    <li
                      key={item}
                      className="border border-ics-line bg-white px-2.5 py-1 text-xs text-ics-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        </Reveal>
      ))}
    </ol>
  );
}

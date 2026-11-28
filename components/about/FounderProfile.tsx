import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getFounder } from "@/content/founder";
import { asLocale } from "@/lib/i18n";
import { assetPath } from "@/lib/paths";
import { site } from "@/lib/site";

function ProfileLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep hover:text-ics-black"
      rel="noreferrer noopener"
      target="_blank"
    >
      {label}
    </a>
  );
}

export async function FounderProfile() {
  const t = await getTranslations("about");
  const locale = asLocale(await getLocale());
  const founder = getFounder(locale);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        {founder.portrait ? (
          <div className="clip-cut relative overflow-hidden bg-ics-mist">
            <Image
              src={assetPath(founder.portrait)}
              alt={`${founder.name}, ${founder.role} at ${site.name}`}
              width={682}
              height={1024}
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
              className="aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          </div>
        ) : (
          <div
            className="relative flex aspect-[4/5] items-end overflow-hidden bg-ics-black p-8"
            aria-hidden
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute right-8 top-8 h-2 w-2 rounded-full bg-ics-green-bright" />
            <p className="font-display text-7xl font-medium tracking-tight text-ics-paper sm:text-8xl">
              {founder.initials}
            </p>
          </div>
        )}
        <dl className="mt-6 space-y-3 border-t border-ics-line pt-6 text-sm">
          <div>
            <dt className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ics-muted">
              {t("role")}
            </dt>
            <dd className="mt-1 text-ics-ink">
              {founder.role}, {founder.company}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ics-muted">
              {t("based")}
            </dt>
            <dd className="mt-1 text-ics-ink">{founder.location}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ics-muted">
              {t("languages")}
            </dt>
            <dd className="mt-1 text-ics-ink">{founder.languages}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-5">
          <ProfileLink href={founder.linkedin} label="LinkedIn" />
          <ProfileLink href={founder.portfolio} label={t("portfolio")} />
        </div>
      </div>

      <div className="lg:col-span-8">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ics-green-deep">
          {t("founder")}
        </p>
        <h2 className="mt-3 font-display text-3xl text-ics-black sm:text-4xl">
          {founder.name}
        </h2>
        <p className="mt-2 text-base text-ics-muted">
          {founder.role}, {site.legalName}
        </p>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-ics-muted">
          {founder.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: t("engineering"), value: t("years", { years: founder.yearsEngineering }) },
            { label: t("credentials"), value: t("msc") },
            { label: t("workingLanguages"), value: founder.languages },
          ].map((item) => (
            <li key={item.label} className="border border-ics-line bg-white px-4 py-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ics-muted">
                {item.label}
              </p>
              <p className="mt-2 text-sm text-ics-ink">{item.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

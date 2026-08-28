import { getTranslations } from "next-intl/server";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import type { Service } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { cx } from "@/lib/utils";

export async function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  const t = await getTranslations("common");

  return (
    <Link
      href={`/services#${service.id}`}
      className={cx(
        "group relative flex flex-col bg-white p-6 shadow-[inset_0_0_0_1px_var(--ics-line)] transition-shadow duration-300",
        "hover:shadow-[inset_0_0_0_1px_var(--ics-green)]",
      )}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <span
        className="pointer-events-none absolute right-0 top-0 h-4 w-4 bg-ics-paper transition-colors group-hover:bg-ics-green"
        aria-hidden
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
      />
      <ServiceIcon
        name={service.id}
        className="h-10 w-10 text-ics-black transition-colors group-hover:text-ics-green-deep"
      />
      <h3 className="mt-5 font-display text-lg font-medium text-ics-black">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ics-muted">
        {service.summary}
      </p>
      <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ics-green-deep">
        {t("learnMore")}
      </p>
    </Link>
  );
}

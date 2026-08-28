import { cx } from "@/lib/utils";

export function TechnologyBadge({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 border border-ics-line bg-white px-3 py-1.5 text-sm text-ics-ink transition-colors hover:border-ics-green",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-ics-green" aria-hidden />
      {label}
    </span>
  );
}

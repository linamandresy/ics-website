import { cx } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cx(
            "mb-4 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.28em]",
            align === "center" && "justify-center",
            tone === "dark" ? "text-ics-green-bright" : "text-ics-green-deep",
          )}
        >
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 rounded-full bg-ics-green"
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cx(
          "font-display text-3xl font-medium tracking-tight sm:text-4xl",
          tone === "dark" ? "text-ics-paper" : "text-ics-black",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cx(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-white/70" : "text-ics-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

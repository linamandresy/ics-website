import type { ProcessStep } from "@/content/process";
import { cx } from "@/lib/utils";

export function ProcessStepItem({
  step,
  active = false,
  onSelect,
}: {
  step: ProcessStep;
  active?: boolean;
  onSelect?: () => void;
}) {
  const content = (
    <>
      <span className="font-mono text-[0.7rem] text-ics-green-deep">{step.number}</span>
      <span className="mt-2 block font-display text-lg text-ics-black">{step.title}</span>
      <span className="mt-2 block text-sm leading-relaxed text-ics-muted">
        {step.summary}
      </span>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={cx(
          "w-full border-l-2 px-4 py-4 text-left transition-colors",
          active
            ? "border-ics-green bg-white"
            : "border-ics-line hover:border-ics-green/50 hover:bg-white/60",
        )}
        aria-pressed={active}
      >
        {content}
      </button>
    );
  }

  return (
    <article className="border-l-2 border-ics-green bg-white px-5 py-5">
      {content}
    </article>
  );
}

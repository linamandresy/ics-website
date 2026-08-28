import { cx } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-ics-black pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      >
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full border border-ics-green/25" />
        <div className="absolute bottom-8 left-12 h-2 w-2 rounded-full bg-ics-green-bright" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <p className="mb-5 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-bright">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-ics-green-bright" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium tracking-tight text-ics-paper sm:text-5xl">
          {title}
        </h1>
        <p className={cx("mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg")}>
          {description}
        </p>
        {children}
      </div>
    </header>
  );
}

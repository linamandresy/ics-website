"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { ProcessStepItem } from "@/components/process/ProcessStep";
import { getProcessSteps } from "@/content/process";
import { asLocale } from "@/lib/i18n";

export function ProcessExplorer() {
  const locale = asLocale(useLocale());
  const processSteps = getProcessSteps(locale);
  const [active, setActive] = useState(processSteps[0].id);
  const current = processSteps.find((step) => step.id === active) ?? processSteps[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex flex-col">
          {processSteps.map((step) => (
            <ProcessStepItem
              key={step.id}
              step={step}
              active={step.id === active}
              onSelect={() => setActive(step.id)}
            />
          ))}
        </div>
      </div>
      <div className="border border-ics-line bg-white p-8 lg:col-span-7">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-deep">
          {current.number} — {current.title}
        </p>
        <h3 className="mt-4 font-display text-3xl text-ics-black">{current.title}</h3>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ics-muted">
          {current.detail}
        </p>
        <div className="mt-10 flex items-center gap-3" aria-hidden>
          {processSteps.map((step) => (
            <span
              key={step.id}
              className={
                step.id === active
                  ? "h-2 w-8 bg-ics-green"
                  : "h-2 w-2 rounded-full bg-ics-line"
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

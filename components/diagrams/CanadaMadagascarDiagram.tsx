import { Fragment } from "react";
import { getTranslations } from "next-intl/server";

function Connector() {
  return (
    <div
      className="relative flex h-10 shrink-0 items-center justify-center lg:h-auto lg:w-12"
      aria-hidden
    >
      <span className="absolute h-10 w-px bg-gradient-to-b from-transparent via-ics-green-bright to-transparent lg:h-px lg:w-12 lg:bg-gradient-to-r" />
      <span className="relative h-2 w-2 rounded-full bg-ics-green-bright shadow-[0_0_16px_rgba(31,184,90,0.8)]" />
    </div>
  );
}

export async function CanadaMadagascarDiagram() {
  const t = await getTranslations("diagram");
  const nodes = [
    {
      id: "canada",
      label: t("canadaLabel"),
      kicker: t("canadaKicker"),
      items: [t("canada1"), t("canada2"), t("canada3"), t("canada4")],
    },
    {
      id: "ics",
      label: t("icsLabel"),
      kicker: t("icsKicker"),
      items: [t("ics1"), t("ics2"), t("ics3"), t("ics4")],
    },
    {
      id: "madagascar",
      label: t("madagascarLabel"),
      kicker: t("madagascarKicker"),
      items: [
        t("madagascar1"),
        t("madagascar2"),
        t("madagascar3"),
        t("madagascar4"),
      ],
    },
  ];

  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 800 420"
        fill="none"
        aria-hidden
      >
        <path
          d="M80 80 C 250 140, 550 250, 720 340"
          stroke="rgba(31,184,90,0.35)"
          strokeWidth="1"
          className="flow-line"
          strokeDasharray="5 14"
        />
        <circle cx="80" cy="80" r="3" fill="#1FB85A" />
        <circle cx="720" cy="340" r="3" fill="#1FB85A" />
      </svg>

      <div className="relative flex flex-col lg:flex-row lg:items-stretch">
        {nodes.map((node, index) => (
          <Fragment key={node.id}>
            {index > 0 ? <Connector /> : null}
            <article className="relative flex-1 border border-white/10 bg-ics-black/60 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-3">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.26em] text-ics-green-bright">
                  {node.kicker}
                </p>
                <span className="h-2 w-2 rounded-full bg-ics-green-bright" />
              </div>
              <h3 className="font-display text-2xl text-ics-paper sm:text-3xl">
                {node.label}
              </h3>
              <ul className="mt-6 space-y-3">
                {node.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/70"
                  >
                    <span className="h-px w-4 bg-ics-green/80" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

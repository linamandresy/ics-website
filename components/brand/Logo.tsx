import type { SVGProps } from "react";
import { cx } from "@/lib/utils";

type LogoTone = "light" | "dark";
type LogoVariant = "mark" | "lockup";

type LogoProps = {
  variant?: LogoVariant;
  tone?: LogoTone;
  className?: string;
  markClassName?: string;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "className">;

const TITLE = "ICS — IT Consulting Services";

export function LogoMark({
  tone = "light",
  className,
  title = TITLE,
  ...props
}: {
  tone?: LogoTone;
  className?: string;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "className">) {
  const ink = tone === "dark" ? "#F4F6F4" : "#0B0D0C";
  const green = tone === "dark" ? "#1FB85A" : "#159A4A";

  return (
    <svg
      viewBox="0 0 200 252"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      className={className}
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      {/* Top arc of the broken circle */}
      <path
        d="M33.05 80.19 A 68 68 0 0 1 166.95 80.19"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Bottom-right and bottom-left arcs, gapped for the stem */}
      <path
        d="M166.95 103.81 A 68 68 0 0 1 109.46 159.34"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M90.54 159.34 A 68 68 0 0 1 33.05 103.81"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="92" r="4.2" fill={green} />
      <circle cx="168" cy="92" r="4.2" fill={green} />
      <text
        x="100"
        y="106"
        textAnchor="middle"
        fill={ink}
        fontFamily="var(--font-space-grotesk), 'Space Grotesk', ui-sans-serif, sans-serif"
        fontSize="44"
        fontWeight="700"
        letterSpacing="0.06em"
      >
        ICS
      </text>
      <path d="M100 118 V 204" stroke={ink} strokeWidth="2.2" />
      <circle cx="100" cy="218" r="12" stroke={green} strokeWidth="2.2" />
      <circle cx="100" cy="218" r="3.4" fill={green} />
    </svg>
  );
}

export function Logo({
  variant = "mark",
  tone = "light",
  className,
  markClassName,
  title = TITLE,
}: LogoProps) {
  if (variant === "mark") {
    return (
      <LogoMark
        tone={tone}
        title={title}
        className={cx("w-auto", className ?? "h-10")}
      />
    );
  }

  const ink = tone === "dark" ? "text-ics-paper" : "text-ics-black";

  return (
    <span className={cx("inline-flex items-center gap-3", className)}>
      <LogoMark
        tone={tone}
        title={title}
        className={cx("h-11 w-auto shrink-0", markClassName)}
      />
      <span className={cx("flex flex-col leading-none", ink)}>
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.18em]">
          ICS
        </span>
        <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ics-muted">
          IT Consulting Services
        </span>
      </span>
    </span>
  );
}

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Frame(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      {props.children}
    </svg>
  );
}

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const common = { className, stroke: "currentColor", strokeWidth: 1.6 };

  switch (name) {
    case "software-development":
      return (
        <Frame {...common}>
          <rect x="8" y="10" width="32" height="22" rx="2" />
          <path d="M8 16 H40" />
          <circle cx="12.5" cy="13" r="1" fill="currentColor" stroke="none" />
          <circle cx="16.5" cy="13" r="1" fill="currentColor" className="text-ics-green" stroke="none" />
          <path d="M18 24 H30 M18 28 H26" />
        </Frame>
      );
    case "web-development":
      return (
        <Frame {...common}>
          <circle cx="24" cy="24" r="14" />
          <path d="M24 10 V38 M10 24 H38" />
          <path d="M15 16 C20 20, 28 20, 33 16 M15 32 C20 28, 28 28, 33 32" />
          <circle cx="24" cy="24" r="2" fill="currentColor" className="text-ics-green" stroke="none" />
        </Frame>
      );
    case "mobile-development":
      return (
        <Frame {...common}>
          <rect x="16" y="8" width="16" height="32" rx="3" />
          <path d="M16 14 H32 M16 34 H32" />
          <circle cx="24" cy="37.5" r="1.2" fill="currentColor" className="text-ics-green" stroke="none" />
        </Frame>
      );
    case "software-maintenance":
      return (
        <Frame {...common}>
          <circle cx="24" cy="24" r="10" />
          <path d="M24 14 V18 M24 30 V34 M14 24 H18 M30 24 H34" />
          <path d="M24 21 V25.5 H28" className="text-ics-green" />
        </Frame>
      );
    case "qa-testing":
      return (
        <Frame {...common}>
          <circle cx="22" cy="22" r="10" />
          <path d="M29 29 L36 36" />
          <path d="M18 22 L21 25 L27 18" className="text-ics-green" />
        </Frame>
      );
    case "ai-automation":
      return (
        <Frame {...common}>
          <circle cx="16" cy="18" r="4" />
          <circle cx="32" cy="16" r="3" />
          <circle cx="28" cy="32" r="5" className="text-ics-green" />
          <path d="M20 18 H29 M18 22 L24 28 M32 19 L30 27" />
        </Frame>
      );
    case "dedicated-teams":
      return (
        <Frame {...common}>
          <circle cx="18" cy="18" r="5" />
          <circle cx="30" cy="18" r="5" />
          <circle cx="24" cy="30" r="5" className="text-ics-green" />
          <path d="M22 20 L24 25 M26 20 L24 25" />
        </Frame>
      );
    case "technical-consulting":
      return (
        <Frame {...common}>
          <path d="M12 34 L24 12 L36 34 Z" />
          <circle cx="24" cy="26" r="2" fill="currentColor" className="text-ics-green" stroke="none" />
          <path d="M24 22 V18" />
        </Frame>
      );
    default:
      return (
        <Frame {...common}>
          <circle cx="24" cy="24" r="10" />
          <circle cx="24" cy="24" r="2" fill="currentColor" className="text-ics-green" stroke="none" />
        </Frame>
      );
  }
}

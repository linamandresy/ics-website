export function HeroNetwork({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <svg
        viewBox="0 0 560 520"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroArc" x1="80" y1="80" x2="480" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1FB85A" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#F4F6F4" stopOpacity="0.35" />
            <stop offset="1" stopColor="#1FB85A" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <circle cx="280" cy="250" r="210" stroke="rgba(244,246,244,0.08)" strokeWidth="1" />
        <circle cx="280" cy="250" r="148" stroke="rgba(244,246,244,0.1)" strokeWidth="1" />
        <circle
          cx="280"
          cy="250"
          r="148"
          stroke="rgba(31,184,90,0.18)"
          strokeWidth="1"
          strokeDasharray="4 18"
          className="flow-line"
        />

        <path
          id="ca-mg"
          d="M120 120 C 210 170, 350 300, 440 400"
          stroke="url(#heroArc)"
          strokeWidth="1.35"
        />
        <path
          d="M120 120 C 210 170, 350 300, 440 400"
          stroke="rgba(31,184,90,0.55)"
          strokeWidth="1.35"
          strokeDasharray="4 16"
          className="flow-line"
        />

        <circle r="3.2" fill="#1FB85A" className="travel-dot" style={{ offsetPath: "path('M120 120 C 210 170, 350 300, 440 400')" }} />

        {/* Canada node */}
        <g>
          <circle cx="120" cy="120" r="18" stroke="rgba(244,246,244,0.45)" />
          <circle cx="120" cy="120" r="5" fill="#1FB85A" className="pulse-node" />
          <text
            x="120"
            y="92"
            textAnchor="middle"
            fill="#F4F6F4"
            fontSize="11"
            letterSpacing="0.28em"
            fontFamily="var(--font-ibm-plex-mono), ui-monospace, monospace"
          >
            CANADA
          </text>
        </g>

        {/* Madagascar node */}
        <g>
          <circle cx="440" cy="400" r="18" stroke="rgba(244,246,244,0.45)" />
          <circle cx="440" cy="400" r="5" fill="#1FB85A" className="pulse-node" />
          <text
            x="440"
            y="438"
            textAnchor="middle"
            fill="#F4F6F4"
            fontSize="11"
            letterSpacing="0.28em"
            fontFamily="var(--font-ibm-plex-mono), ui-monospace, monospace"
          >
            MADAGASCAR
          </text>
        </g>

        {/* ICS hub */}
        <g transform="translate(280 250)">
          <circle r="36" stroke="rgba(244,246,244,0.28)" />
          <circle r="4.5" fill="#1FB85A" />
          <text
            y="4"
            textAnchor="middle"
            fill="#F4F6F4"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.22em"
            fontFamily="var(--font-space-grotesk), sans-serif"
          >
            ICS
          </text>
        </g>

        <g fill="rgba(244,246,244,0.35)">
          <circle cx="390" cy="150" r="2.2" />
          <circle cx="170" cy="340" r="2.2" />
          <circle cx="455" cy="250" r="2.2" />
          <circle cx="95" cy="250" r="2.2" />
        </g>
        <path d="M280 214 V 186 M280 286 V 314 M244 250 H 216 M316 250 H 344" stroke="rgba(244,246,244,0.18)" />
      </svg>
    </div>
  );
}

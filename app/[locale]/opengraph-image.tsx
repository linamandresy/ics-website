import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";
import { asLocale } from "@/lib/i18n";

export const dynamic = "force-static";
export const alt = "ICS — IT Consulting Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const copy = {
  en: {
    kicker: "ICS · IT Consulting Services",
    line1: "Canadian technology consulting.",
    line2: "Engineering capacity in Madagascar.",
  },
  fr: {
    kicker: "ICS · IT Consulting Services",
    line1: "Conseil technologique canadien.",
    line2: "Capacité d’ingénierie à Madagascar.",
  },
} as const;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const text = copy[locale];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0D0C",
          color: "#F4F6F4",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#159A4A",
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
            }}
          >
            {text.kicker}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 500 }}>
            {text.line1}
          </div>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.05,
              color: "rgba(244,246,244,0.55)",
            }}
          >
            {text.line2}
          </div>
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#1FB85A",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          Canada ↔ Madagascar
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "ICS — IT Consulting Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
            ICS · IT Consulting Services
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 500 }}>
            Canadian technology consulting.
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.05, color: "rgba(244,246,244,0.55)" }}>
            Engineering capacity in Madagascar.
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

import { ImageResponse } from "next/og";
import { portfolio } from "@/src/content/portfolio";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const alt = `${portfolio.hero.name} — ${portfolio.hero.title}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1b2fd1",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            border: "2px solid rgba(255,255,255,0.35)",
            padding: "8px 16px",
            alignSelf: "flex-start",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#ffd21f",
          }}
        >
          Frame 01 · The designer
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 0.9,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
            }}
          >
            {portfolio.hero.name}
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: "#ffd21f",
            }}
          >
            {portfolio.hero.title}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "rgba(255,255,255,0.88)",
              maxWidth: 820,
              lineHeight: 1.35,
            }}
          >
            {portfolio.hero.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255,255,255,0.25)",
            paddingTop: "24px",
            fontSize: 22,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          <span>{portfolio.contact.location}</span>
          <span style={{ color: "#ffd21f", fontWeight: 700 }}>
            {portfolio.contact.email}
          </span>
        </div>
      </div>
    ),
    size
  );
}

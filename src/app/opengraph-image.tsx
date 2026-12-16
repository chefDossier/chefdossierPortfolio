import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

// Image d'aperçu par défaut (partage sur LinkedIn, WhatsApp, X…), générée au build.
export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#0066FF";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ width: 56, height: 56, background: ACCENT, transform: "rotate(45deg)" }} />
          <div style={{ fontSize: 30, letterSpacing: 8, textTransform: "uppercase", color: "#ffffff99" }}>Portfolio</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{`${SITE.name}.`}</div>
          <div style={{ fontSize: 52, color: ACCENT }}>{SITE.jobTitle}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#ffffff80",
            borderTop: "1px solid #ffffff26",
            paddingTop: 28,
          }}
        >
          <div>Next.js · React · Django</div>
          <div>{SITE.url.replace(/^https?:\/\//, "")}</div>
        </div>
      </div>
    ),
    size,
  );
}

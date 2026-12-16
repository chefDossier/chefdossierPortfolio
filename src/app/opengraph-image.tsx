import { ImageResponse } from "next/og";
import { OG_COLORS, OG_SIZE, OgFrise, OgLogo } from "@/components/og/OgParts";
import { SITE } from "@/config/site";

// Image d'aperçu par défaut (partage sur LinkedIn, WhatsApp, X…), générée au build.
export const alt = SITE.title;
export const size = OG_SIZE;
export const contentType = "image/png";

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
          position: "relative",
          background: OG_COLORS.noir,
          color: OG_COLORS.blanc,
          padding: "70px 80px 90px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 5, color: OG_COLORS.rose }}>
          {"DÉVELOPPEUR FULL-STACK · ENTREPRENEUR"}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 34, color: "#E9E4E1" }}>{"Mountessou Nsangou"}</div>
          <OgLogo width={760} letters={OG_COLORS.framboise} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: OG_COLORS.gris }}>
          <div>{"Next.js · React · Django · Douala"}</div>
          <div>{SITE.url.replace(/^https?:\/\//, "")}</div>
        </div>

        <OgFrise />
      </div>
    ),
    size,
  );
}

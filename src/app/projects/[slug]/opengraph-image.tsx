import { ImageResponse } from "next/og";
import { PROJECTS, getProject } from "@/data/projects";
import { SITE } from "@/config/site";

// Image d'aperçu propre à chaque projet, générée au build pour chaque slug.
export const alt = "Projet réalisé par Mounir";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#00FF66";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  const name = project?.name ?? "Projet";
  const label = project
    ? `${project.category === "app" ? "Application" : "Réalisation client"} · ${project.sector}`
    : "Projet";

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
          <div style={{ width: 44, height: 44, background: ACCENT, transform: "rotate(45deg)" }} />
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: ACCENT }}>{label}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: name.length > 18 ? 88 : 112, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {name}
          </div>
          {project && <div style={{ fontSize: 38, color: "#ffffffb3", lineHeight: 1.3 }}>{project.tagline}</div>}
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
          <div>{`${SITE.name} — ${SITE.jobTitle}`}</div>
          <div>{project ? project.stack.slice(0, 3).join(" · ") : ""}</div>
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { OG_COLORS, OG_SIZE, OgFrise, OgLogo } from "@/components/og/OgParts";
import { PROJECTS, getProject, keyStackOf } from "@/data/projects";

// Image d'aperçu propre à chaque projet, générée au build pour chaque slug.
export const alt = "Projet réalisé par Mounir";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  const name = project?.name ?? "Projet";
  const label = project
    ? `${project.category === "app" ? "APPLICATION" : "RÉALISATION CLIENT"} · ${project.sector.toUpperCase()}`
    : "PROJET";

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
          padding: "64px 80px 90px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <OgLogo width={190} letters={OG_COLORS.blanc} />
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: OG_COLORS.rose }}>{label}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: name.length > 18 ? 84 : 112, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>
            {name}
          </div>
          {project && <div style={{ display: "flex", fontSize: 36, color: "#E9E4E1", lineHeight: 1.3 }}>{project.tagline}</div>}
        </div>

        <div style={{ display: "flex", fontSize: 24, color: OG_COLORS.gris }}>
          {project ? keyStackOf(project).slice(0, 4).join(" · ") : ""}
        </div>

        <OgFrise />
      </div>
    ),
    size,
  );
}

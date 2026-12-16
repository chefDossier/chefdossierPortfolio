// Éléments communs des images de partage (rendues par next/og au build, styles inline obligatoires).
import { LOGO_DIAMOND_PATH, LOGO_LETTERS_PATH, LOGO_VIEWBOX } from "@/components/ui/Logo";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_COLORS = { noir: "#0E0D0D", framboise: "#CD0043", rose: "#FF8AAE", blanc: "#FFFFFF", gris: "#B5ADA8" };

/** Logo vectoriel (aucune police nécessaire). */
export function OgLogo({ width, letters }: { width: number; letters: string }) {
  const height = Math.round((width * 178) / 630);
  return (
    <svg width={width} height={height} viewBox={LOGO_VIEWBOX}>
      <path fill={letters} d={LOGO_LETTERS_PATH} />
      <path fill={OG_COLORS.framboise} d={LOGO_DIAMOND_PATH} />
    </svg>
  );
}

/** Frise de losanges framboise en bas de l'image. */
export function OgFrise() {
  return (
    <div style={{ display: "flex", position: "absolute", left: 0, right: 0, bottom: 0, height: 22, overflow: "hidden" }}>
      {Array.from({ length: 56 }, (_, i) => (
        <div
          key={i}
          style={{ width: 16, height: 16, marginTop: 11, marginRight: 6, background: OG_COLORS.framboise, transform: "rotate(45deg)", flexShrink: 0 }}
        />
      ))}
    </div>
  );
}

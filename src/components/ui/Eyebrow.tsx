/**
 * Sur-titre : Geist 700, majuscules, interlettrage 3 px.
 * Rose sur fond noir (la framboise n'y est pas assez contrastée en petit), framboise sur fond clair.
 */
export default function Eyebrow({
  children,
  tone = "dark",
  as: Tag = "span",
  className = "",
}: {
  children: React.ReactNode;
  /** dark : sur fond noir (rose) · light : sur blanc (framboise) · neutral : gris sur noir · ink : noir sur biscuit · biscuit : sur fond framboise. */
  tone?: "dark" | "light" | "neutral" | "ink" | "biscuit";
  as?: "span" | "p" | "h2";
  className?: string;
}) {
  const color = {
    dark: "text-rose",
    light: "text-framboise",
    neutral: "text-texte-noir-3",
    ink: "text-noir",
    biscuit: "text-biscuit-clair",
  }[tone];
  return (
    <Tag className={`text-[13px] font-bold uppercase tracking-[2.5px] md:text-sm md:tracking-[3px] ${color} ${className}`}>
      {children}
    </Tag>
  );
}

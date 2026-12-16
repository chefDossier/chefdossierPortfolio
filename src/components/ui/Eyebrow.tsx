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
  tone?: "dark" | "light" | "neutral";
  as?: "span" | "p" | "h2";
  className?: string;
}) {
  const color = tone === "dark" ? "text-rose" : tone === "light" ? "text-framboise" : "text-texte-noir-3";
  return (
    <Tag className={`text-[13px] font-bold uppercase tracking-[2.5px] md:text-sm md:tracking-[3px] ${color} ${className}`}>
      {children}
    </Tag>
  );
}

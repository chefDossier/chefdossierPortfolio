/** Étiquette de techno en pilule. `tone` = couleur du fond sur lequel elle est posée. */
export default function TechPill({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <li
      className={`rounded-full border px-3.5 py-[7px] text-[13px] font-medium ${
        tone === "dark" ? "border-blanc/25 text-blanc" : "border-noir/25 text-noir"
      }`}
    >
      {children}
    </li>
  );
}

/** Liste d'étiquettes de technos. */
export function TechPills({ items, tone = "dark", label = "Technologies" }: { items: readonly string[]; tone?: "dark" | "light"; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <TechPill key={item} tone={tone}>
          {item}
        </TechPill>
      ))}
    </ul>
  );
}

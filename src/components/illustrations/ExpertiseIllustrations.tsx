// Illustrations de la page Expertise, reprises telles quelles des maquettes (design/maquettes/Expertise.dc.html).
// SVG inline, moins de 1 Ko chacune. Couleurs via les tokens CSS du design system.

/** 01 — Trois couches empilées : interface, API, base de données. */
export function LayersIllustration() {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="Trois couches empilées : interface, API, base de données" className="w-[72%]">
      <path d="M160 150 L280 190 L160 230 L40 190 Z" fill="var(--color-biscuit)" />
      <path d="M160 100 L280 140 L160 180 L40 140 Z" fill="#fff" />
      <path d="M160 50 L280 90 L160 130 L40 90 Z" fill="var(--color-framboise)" />
      <rect x="150" y="10" width="20" height="20" fill="#fff" transform="rotate(45 160 20)" />
    </svg>
  );
}

/** 02 — Une fenêtre de navigateur avec une page web. */
export function BrowserIllustration() {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="Une fenêtre de navigateur avec une page web" className="w-[74%]">
      <rect x="20" y="20" width="280" height="200" rx="16" fill="var(--color-noir)" />
      <circle cx="44" cy="42" r="6" fill="var(--color-framboise)" />
      <circle cx="64" cy="42" r="6" fill="var(--color-biscuit)" />
      <circle cx="84" cy="42" r="6" fill="#fff" />
      <rect x="44" y="72" width="140" height="22" rx="4" fill="#fff" />
      <rect x="44" y="104" width="100" height="10" rx="5" fill="var(--color-biscuit)" />
      <rect x="44" y="136" width="70" height="26" rx="13" fill="var(--color-framboise)" />
      <rect x="200" y="72" width="76" height="120" rx="10" fill="var(--color-noir-4)" />
      <rect x="44" y="176" width="140" height="16" rx="4" fill="var(--color-noir-4)" />
    </svg>
  );
}

/** 03 — Un bouclier avec une coche, entouré de tests validés. */
export function ShieldIllustration() {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="Un bouclier avec une coche, entouré de tests validés" className="w-[66%]">
      <path d="M160 22 L232 50 V118 C232 166 200 198 160 216 C120 198 88 166 88 118 V50 Z" fill="var(--color-noir)" />
      <path
        d="M126 120 L152 146 L198 96"
        fill="none"
        stroke="var(--color-framboise)"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="250" y="70" width="40" height="12" rx="6" fill="#fff" />
      <rect x="250" y="100" width="28" height="12" rx="6" fill="#fff" />
      <rect x="30" y="120" width="40" height="12" rx="6" fill="#fff" />
      <rect x="42" y="150" width="28" height="12" rx="6" fill="#fff" />
    </svg>
  );
}

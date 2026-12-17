// Parcours d'un projet (design/expertise/parcours-expertise.svg), en SVG inline.
// Animation CSS jouée une fois au chargement (.chemin, .trace, .st dans globals.css), neutralisée par « réduire les animations ».
// Les textes utilisent les polices du site (classes font-sans / font-display) : les noms « Geist » / « Anton » du fichier
// source ne correspondent pas aux polices auto-hébergées par next/font.

const label = "font-sans text-[13px] font-bold";

export default function ParcoursExpertise() {
  const route = "M70 52 C 300 40 440 70 400 128 S 120 196 130 250 S 440 300 400 360 S 150 420 190 474";
  return (
    <svg
      className="chemin w-full max-w-[560px]"
      viewBox="0 0 520 540"
      role="img"
      aria-label="Le parcours d'un projet : besoin, maquette, code, serveur, mise en ligne"
    >
      <path d={route} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" strokeDasharray="4 8" />
      <path className="trace" d={route} fill="none" stroke="#CD0043" strokeWidth="5" strokeLinecap="round" pathLength={1000} />

      <g className="st s0">
        <rect x="54" y="36" width="32" height="32" fill="#CD0043" transform="rotate(45 70 52)" />
        <text x="104" y="40" className={label} letterSpacing="2.5" fill="#FF8AAE">
          LE BESOIN
        </text>
      </g>

      <g className="st s1">
        <circle cx="400" cy="128" r="44" fill="#1E1B1B" stroke="rgba(255,255,255,.14)" />
        <rect x="380" y="112" width="40" height="32" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="380" y1="121" x2="420" y2="121" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="385" y="126" width="12" height="13" fill="#FBCB9A" />
        <text x="400" y="196" textAnchor="middle" className={label} letterSpacing="2.5" fill="#FF8AAE">
          MAQUETTE
        </text>
      </g>

      <g className="st s2">
        <circle cx="130" cy="250" r="44" fill="#1E1B1B" stroke="rgba(255,255,255,.14)" />
        <path
          d="M116 238 L104 250 L116 262 M144 238 L156 250 L144 262 M134 234 L126 266"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="130" y="318" textAnchor="middle" className={label} letterSpacing="2.5" fill="#FF8AAE">
          CODE
        </text>
      </g>

      <g className="st s3">
        <circle cx="400" cy="360" r="44" fill="#1E1B1B" stroke="rgba(255,255,255,.14)" />
        <path d="M400 336 L424 346 L400 356 L376 346 Z" fill="#FBCB9A" />
        <path d="M376 356 L400 366 L424 356" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        <path d="M376 368 L400 378 L424 368" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        <text x="400" y="428" textAnchor="middle" className={label} letterSpacing="2.5" fill="#FF8AAE">
          SERVEUR
        </text>
      </g>

      <g className="st s4">
        <circle cx="190" cy="474" r="50" fill="#CD0043" />
        <circle cx="190" cy="474" r="24" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        <ellipse cx="190" cy="474" rx="10" ry="24" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="166" y1="474" x2="214" y2="474" stroke="#FFFFFF" strokeWidth="3" />
        <circle className="live" cx="226" cy="444" r="9" fill="#4ADE80" stroke="#0E0D0D" strokeWidth="3" />
        <text x="260" y="480" className="font-display text-[30px]" fill="#FFFFFF">
          EN LIGNE.
        </text>
      </g>
    </svg>
  );
}

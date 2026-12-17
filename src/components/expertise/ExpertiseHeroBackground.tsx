// Fond de l'en-tête Expertise (design/expertise/expertise-hero-structure.html) : halo, grille, losanges en filigrane,
// signature. Purement décoratif : placé en premier dans la section, ignoré par les lecteurs d'écran.
// Styles : classes .fond, .halo, .grille, .losanges, .signature dans globals.css.

export default function ExpertiseHeroBackground() {
  return (
    <div className="fond" aria-hidden="true">
      <div className="fond halo" />
      <div className="fond grille" />
      {/* design/expertise/fond-losanges.svg */}
      <svg className="losanges" viewBox="0 0 400 400" fill="none" overflow="visible">
        <rect x="60" y="60" width="280" height="280" transform="rotate(45 200 200)" stroke="rgba(205,0,67,.35)" strokeWidth="1" />
        <rect
          x="100"
          y="100"
          width="200"
          height="200"
          transform="rotate(45 200 200)"
          stroke="rgba(255,255,255,.08)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <rect x="20" y="20" width="360" height="360" transform="rotate(45 200 200)" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        <rect x="196" y="-58" width="8" height="8" transform="rotate(45 200 -54)" fill="#CD0043" />
        <rect x="196" y="450" width="8" height="8" transform="rotate(45 200 454)" fill="#FF8AAE" />
      </svg>
      <span className="signature">BESOIN → PRODUCTION · DOUALA 4.05°N 9.70°E</span>
    </div>
  );
}

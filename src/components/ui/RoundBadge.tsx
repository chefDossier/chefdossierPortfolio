/** Badge rond : disque framboise, texte circulaire, losange blanc au centre. Tourne de 180° au survol. */
export default function RoundBadge({ id, className = "" }: { id: string; className?: string }) {
  const pathId = `badge-${id}`;
  return (
    <svg
      viewBox="0 0 150 150"
      role="img"
      aria-label="Développeur, entrepreneur, Douala"
      className={`badge-tourne ${className}`}
    >
      <circle cx="75" cy="75" r="74" fill="var(--color-framboise)" />
      <defs>
        <path id={pathId} d="M75 75 m-54 0 a54 54 0 1 1 108 0 a54 54 0 1 1 -108 0" />
      </defs>
      <text fontFamily="var(--font-geist-sans), sans-serif" fontSize="12" fontWeight="700" fill="#fff">
        <textPath href={`#${pathId}`} textLength="336" lengthAdjust="spacing">
          DÉVELOPPEUR · ENTREPRENEUR · DOUALA ·
        </textPath>
      </text>
      <rect x="63" y="63" width="24" height="24" fill="#fff" transform="rotate(45 75 75)" />
    </svg>
  );
}

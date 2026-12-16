/** Badge rond : disque framboise, texte circulaire, losange blanc avec le « M » du monogramme. Tourne de 180° au survol. */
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
      <rect x="59" y="59" width="32" height="32" fill="#fff" transform="rotate(45 75 75)" />
      {/* « M » du monogramme (assets/brand/mounir-monogramme.svg), réduit et centré dans le losange. */}
      <path
        fill="var(--color-framboise)"
        transform="translate(59.133 56.232) scale(0.07331)"
        d="M110.114 392.4V119.6H193.194L216.134 285.915L238.919 119.6H322.774V392.4H272.864V195.86L241.554 392.4H192.574L159.404 195.86V392.4Z"
      />
    </svg>
  );
}

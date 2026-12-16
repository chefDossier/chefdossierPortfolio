/** Frise de losanges framboise, placée à chaque passage noir → blanc. Décorative. */
export default function Frise({ className = "" }: { className?: string }) {
  return <div aria-hidden data-reveal className={`frise ${className}`} />;
}

/** Grand texte décoratif en contour derrière un en-tête (« BÂTIR », « 08 »…). Ignoré par les lecteurs d'écran. */
export default function OutlineText({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div aria-hidden className={`texte-contour absolute ${className}`}>
      {children}
    </div>
  );
}

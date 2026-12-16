import Image from "next/image";

/**
 * Cadre de téléphone pour une capture mobile (9:19).
 * Tant qu'aucune capture mobile n'existe (src absent), le composant ne rend rien.
 */
export default function PhoneFrame({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  if (!src) return null;
  return (
    <div className={`rounded-[26px] border border-blanc/15 bg-[#080707] p-2 ${className}`}>
      <div className="relative aspect-[9/19] overflow-hidden rounded-[20px] bg-noir-4">
        <Image src={src} alt={alt} fill sizes="200px" className="object-cover object-top" />
      </div>
    </div>
  );
}

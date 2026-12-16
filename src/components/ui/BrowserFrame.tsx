import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** Attribut `sizes` de next/image : largeur réelle d'affichage selon l'écran. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Cadre de navigateur en CSS autour d'une capture 16:10 (barre à 3 points framboise, biscuit, blanc). */
export default function BrowserFrame({ src, alt, sizes, priority = false, className = "" }: Props) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-blanc/15 bg-noir-2 ${className}`}>
      <div aria-hidden className="flex gap-1.5 bg-noir-3 px-3.5 py-2.5">
        <span className="h-[9px] w-[9px] rounded-full bg-framboise" />
        <span className="h-[9px] w-[9px] rounded-full bg-biscuit" />
        <span className="h-[9px] w-[9px] rounded-full bg-blanc" />
      </div>
      <div className="relative aspect-[16/10] bg-noir-4">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={60} className="object-cover object-top" />
      </div>
    </div>
  );
}

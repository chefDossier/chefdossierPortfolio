import { getImageProps } from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import RoundBadge from "@/components/ui/RoundBadge";
import { SOCIALS } from "@/data/socials";

const heroSocials = SOCIALS.filter((s) => s.short);

const PORTRAIT_ALT = "Portrait de Mounir, la main contre la tempe, regard pensif";

/* Portrait : une seule image téléchargée selon l'écran (<picture>, via getImageProps de next/image).
   Sous 1024 px : photo d'origine dans l'arche (comme avant l'accueil v2).
   Dès 1024 px : portrait détouré. Largeur affichée ≈ 604 à 770 px : paliers 640 / 750 / 828. */
const mobilePortrait = getImageProps({
  src: "/me/portrait_framboise.jpg",
  alt: PORTRAIT_ALT,
  width: 1586,
  height: 1837,
  priority: true,
  quality: 60,
  sizes: "(min-width: 768px) 800px, (min-width: 480px) 600px, 360px",
}).props;
const desktopPortrait = getImageProps({
  src: "/me/portrait_couleur_detoure.webp",
  alt: PORTRAIT_ALT,
  width: 916,
  height: 900,
  quality: 75,
  sizes: "(min-width: 1441px) 780px, (min-width: 1100px) 750px, 640px",
}).props;

/**
 * En-tête de l'accueil sur fond framboise. La navigation (layout) est posée par-dessus, en absolute.
 * Sous 1024 px : portrait en arche, badge en bas à droite, puis le texte, les boutons et les réseaux en ligne.
 * Dès 1024 px : tient dans la hauteur de l'écran (moins la frise) ; portrait détouré à gauche qui « sort » du bas,
 * réseaux en colonne et badge à gauche, texte aligné à droite (nom borné par la largeur et la hauteur de l'écran).
 */
export default function HomeHero() {
  return (
    <section className="fond-framboise overflow-hidden [--lueur-pos:50%_34%] [--lueur-taille:90%_60%] lg:[--lueur-pos:34%_62%] lg:[--lueur-taille:55%_75%]">
      <div className="relative mx-auto flex max-w-340 flex-col px-5 pt-23 md:px-12 md:pt-32 lg:h-[calc(100dvh-22px)] lg:min-h-150 lg:pt-24">
        {/* Portrait + badge. En desktop, ces blocs deviennent statiques : portrait et badge se placent par rapport au conteneur. */}
        <div className="relative lg:static">
          <div className="relative aspect-[4/4.4] max-h-155 w-full overflow-hidden rounded-[180px_180px_20px_20px] bg-framboise md:aspect-4/5 md:rounded-[240px_240px_24px_24px] lg:static lg:aspect-auto lg:max-h-none lg:overflow-visible lg:rounded-none lg:bg-transparent">
            <picture>
              <source media="(min-width: 1024px)" srcSet={desktopPortrait.srcSet} sizes={desktopPortrait.sizes} width={916} height={900} />
              <img
                {...mobilePortrait}
                alt={PORTRAIT_ALT}
                className="absolute inset-0 size-full object-cover object-[50%_30%] lg:inset-auto lg:bottom-0 lg:left-[clamp(0px,calc(9vw_-_34px),110px)] lg:h-[min(86%,760px,58vw)] lg:w-auto lg:max-w-none lg:mask-r-from-72% lg:mask-r-to-98%"
              />
            </picture>
          </div>
          <RoundBadge
            id="hero"
            variant="outline"
            className="absolute -bottom-5 -right-1.5 w-24 md:-right-9 md:bottom-12 md:w-37.5 lg:bottom-10 lg:left-12 lg:right-auto lg:w-28"
          />
        </div>

        {/* Texte : au-dessus du portrait (z-10) */}
        <div className="entree z-10 flex flex-col gap-5 pb-6 pt-7 lg:my-auto lg:ml-auto lg:w-[min(560px,50%)] lg:items-end lg:gap-6 lg:pb-16 lg:pt-8 lg:text-right">
          <p className="max-w-110 text-[13px] font-medium uppercase leading-[1.6] tracking-[1px] lg:max-w-100 lg:text-sm lg:tracking-[1.4px]">
            Développeur full-stack et entrepreneur. Je transforme des idées en produits concrets, rapides et qui tiennent la
            route.
          </p>
          <h1 className="titre-display flex flex-col text-[clamp(68px,12vw,104px)] leading-[0.98] text-biscuit lg:items-end lg:text-[length:clamp(72px,min(7vw,13dvh),120px)]">
            <span>Mountessou</span>
            <span className="flex items-center gap-[0.14em]">
              <span aria-hidden className="block size-[0.3em] rotate-45 border-[0.05em] border-biscuit" />
              Mounir
            </span>
          </h1>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:justify-end lg:gap-3">
            <ButtonLink href="/projects" variant="biscuit">
              Voir mes réalisations
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-biscuit" arrow="none">
              Parlons de votre projet
            </ButtonLink>
          </div>
        </div>
        {/* Réseaux : en ligne sous les boutons (mobile), en colonne à gauche (desktop).
            Hors du bloc animé : son transform (.entree) servirait sinon de référence au positionnement. */}
        <ul
          aria-label="Réseaux"
          className="z-10 flex gap-6.5 pb-11 text-[13px] font-semibold tracking-[2px] lg:absolute lg:left-12 lg:top-[30%] lg:flex-col lg:pb-0"
        >
          {heroSocials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="transition-colors hover:text-biscuit">
                {s.short}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

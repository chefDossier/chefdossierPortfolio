import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import RoundBadge from "@/components/ui/RoundBadge";
import { SOCIALS } from "@/data/socials";

const heroSocials = SOCIALS.filter((s) => s.short);

/**
 * En-tête de l'accueil sur fond framboise. La navigation (layout) est posée par-dessus, en absolute.
 * Sous 1024 px : portrait centré en haut, badge à sa droite, puis le texte, les boutons et les réseaux en ligne.
 * Dès 1024 px : portrait à gauche qui « sort » du bas, réseaux en colonne et badge à gauche, texte aligné à droite.
 */
export default function HomeHero() {
  return (
    <section className="fond-framboise overflow-hidden [--lueur-pos:50%_34%] [--lueur-taille:90%_60%] lg:[--lueur-pos:34%_62%] lg:[--lueur-taille:55%_75%]">
      <div className="relative mx-auto flex max-w-340 flex-col px-5 pt-15 md:px-12 md:pt-18 lg:min-h-215 lg:pt-24">
        {/* Portrait + badge. En desktop, ce bloc devient statique : ils se placent par rapport au conteneur.
            Position du portrait en desktop : il recule vers la gauche quand le nom grandit (au-delà de 1440 px),
            pour que le nom ne passe jamais sur le visage ; il atteint le bord du conteneur à 1600 px (les réseaux
            tombent alors dans la zone transparente de l'image). Hauteur bornée à 58vw entre 1024 et 1300 px. */}
        <div className="relative -mx-5 h-100 md:-mx-12 md:h-130 lg:static lg:mx-0 lg:h-auto">
          <Image
            src="/me/portrait_couleur_detoure.webp"
            alt="Portrait de Mounir, la main contre la tempe, regard pensif"
            width={916}
            height={900}
            priority
            quality={75}
            // Largeur affichée : ≈ 604 px à 1024, 650 px à 1100, 770 px dès 1300. Paliers servis : 640, 750 (≤ 2,6 % agrandi), 828.
            sizes="(min-width: 1441px) 780px, (min-width: 1100px) 750px, (min-width: 1024px) 640px, (min-width: 768px) 528px, 400px"
            className="absolute bottom-0 left-1/2 h-98 w-auto max-w-none translate-x-[-46%] mask-r-from-72% mask-r-to-98% md:h-128 lg:left-[clamp(0px,calc(9vw_-_34px),calc((1600px_-_100vw)_*_0.6))] lg:h-[min(88%,780px,58vw)] lg:translate-x-0"
          />
          <RoundBadge
            id="hero"
            variant="outline"
            className="absolute bottom-4.5 right-3.5 w-23 md:right-12 md:w-30 lg:bottom-14 lg:left-12 lg:right-auto lg:w-33"
          />
        </div>

        {/* Texte : au-dessus du portrait (z-10) */}
        <div className="entree z-10 flex flex-col gap-5 pb-6 pt-7 lg:my-auto lg:ml-auto lg:w-[min(640px,52%)] lg:items-end lg:gap-6.5 lg:pb-20 lg:pt-10 lg:text-right">
          <p className="max-w-110 text-[13px] font-medium uppercase leading-[1.6] tracking-[1px] lg:text-base lg:tracking-[1.2px]">
            Développeur full-stack et entrepreneur. Je transforme des idées en produits concrets, rapides et qui tiennent la
            route.
          </p>
          <h1 className="titre-display flex flex-col text-[clamp(68px,12vw,104px)] leading-[0.98] text-biscuit lg:items-end lg:text-[clamp(96px,10.5vw,168px)]">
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
          className="z-10 flex gap-6.5 pb-11 text-[13px] font-semibold tracking-[2px] lg:absolute lg:left-12 lg:top-65 lg:flex-col lg:pb-0"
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

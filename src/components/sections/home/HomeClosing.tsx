import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import RoundBadge from "@/components/ui/RoundBadge";
import { SOCIALS } from "@/data/socials";

const whatsapp = SOCIALS.find((s) => s.name === "WhatsApp");

/** 04 — Appel final de l'accueil, sur fond framboise (le pied de page noir suit). */
export default function HomeClosing() {
  return (
    <section className="fond-framboise relative overflow-hidden [--lueur-pos:70%_40%] [--lueur-taille:90%_70%] md:[--lueur-pos:78%_40%] md:[--lueur-taille:60%_90%]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-10 px-5 pb-12 pt-18 md:px-12 md:pb-[clamp(80px,9vw,120px)] md:pt-[clamp(96px,11vw,160px)]">
        <div className="flex min-w-0 flex-col gap-5.5 md:gap-7">
          <Eyebrow tone="biscuit">04 — Et maintenant ?</Eyebrow>
          <p data-reveal className="titre-display text-[clamp(52px,16vw,96px)] text-biscuit md:text-[clamp(96px,11vw,168px)]">
            Construisons
            <br />
            la suite.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contact" variant="biscuit" size="lg">
              Démarrer un projet
            </ButtonLink>
            {whatsapp && (
              <ButtonLink href={whatsapp.href} variant="outline-biscuit" size="lg" arrow="none">
                Écrire sur WhatsApp
              </ButtonLink>
            )}
          </div>
        </div>
        <RoundBadge id="closing" variant="outline" className="hidden w-37.5 md:block" />
      </div>
    </section>
  );
}

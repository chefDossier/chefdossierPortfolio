import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import OutlineText from "@/components/ui/OutlineText";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative min-h-[70dvh] overflow-hidden bg-noir">
      <OutlineText className="-bottom-[24%] -right-[8%] text-[clamp(300px,46vw,660px)] [-webkit-text-stroke:2px_rgb(205_0_67/0.4)]">
        404
      </OutlineText>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-5 pb-24 pt-20 md:px-12 md:pt-32">
        <Eyebrow>Erreur 404</Eyebrow>
        <h1 className="titre-display max-w-[760px] text-[clamp(56px,8vw,120px)] leading-[0.92]">
          Cette page n&apos;est pas encore <span className="text-framboise">construite.</span>
        </h1>
        <p className="max-w-[520px] text-lg text-texte-noir-2 md:text-[19px]">
          Le lien est peut-être ancien, ou mal saisi. Les fondations, elles, sont toujours là.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/" arrow="none">
            Retour à l&apos;accueil
          </ButtonLink>
          <ButtonLink href="/projects" variant="outline" arrow="none">
            Voir les projets
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

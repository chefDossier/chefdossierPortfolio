import Eyebrow from "@/components/ui/Eyebrow";
import { SUMMARY } from "@/data/sustainability";

type Principle = { id: string; title: string; text: string };

const PRINCIPLES: readonly Principle[] = [
  {
    id: "leger",
    title: "Léger",
    text: `Des pages qui s'ouvrent vite, même sur un réseau lent. Ce portfolio pèse environ ${SUMMARY.avgKo} Ko par page.`,
  },
  { id: "solide", title: "Solide", text: "Du code typé, testé et déployé proprement, pour qu'il tienne une fois en production." },
  { id: "utile", title: "Utile", text: "Pensé pour les gens qui l'utilisent vraiment, du premier croquis à la mise en ligne." },
];

/** 01 — Manifeste (fond blanc) : la phrase, puis trois principes en colonnes. */
export default function HomeManifesto() {
  return (
    <section className="surface-claire bg-blanc text-noir">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 py-14 md:px-12 md:pb-[clamp(72px,8vw,112px)] md:pt-[clamp(88px,10vw,140px)]">
        <div className="flex flex-wrap items-start gap-x-12 gap-y-4.5 md:gap-y-8">
          <Eyebrow tone="light" className="shrink-0 md:pt-4.5">
            01 — Manifeste
          </Eyebrow>
          <p data-reveal className="titre-display min-w-0 flex-[1_1_640px] text-[clamp(40px,6.4vw,96px)] leading-none">
            Je ne livre pas des sites. Je construis des outils <span className="text-framboise">qui tiennent la route.</span>
          </p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] border-t-2 border-noir">
          {PRINCIPLES.map((p) => (
            <li key={p.id} className="flex flex-col gap-2.5 pr-7 pt-7">
              <span className="titre-display flex items-center gap-3 text-[30px] leading-[1.1]">
                <span aria-hidden className="size-3 rotate-45 bg-framboise" />
                {p.title}
              </span>
              <span className="text-[17px] leading-[1.55] text-texte-blanc-2">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

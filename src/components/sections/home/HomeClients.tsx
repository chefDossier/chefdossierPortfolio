import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Eyebrow from "@/components/ui/Eyebrow";
import { CLIENT_PROJECTS, getProject, type Project } from "@/data/projects";

/** Réalisations clients mises en avant sur l'accueil (slugs de src/data/projects.ts). */
const HOME_CLIENT_SLUGS = ["be-bright", "divine-care", "sidess"];

const homeClients = HOME_CLIENT_SLUGS.map(getProject).filter((p): p is Project => p !== undefined);

/**
 * 03 — Ils m'ont fait confiance (fond blanc) : liste éditoriale, une ligne par client, chacune lien vers sa fiche.
 * Dès 1024 px : numéro | nom et infos | capture | flèche. En dessous : numéro + nom, puis capture pleine largeur.
 */
export default function HomeClients() {
  return (
    <section className="surface-claire bg-blanc text-noir">
      <div className="mx-auto flex max-w-7xl flex-col gap-11 px-5 py-14 md:px-12 md:py-[clamp(88px,10vw,140px)]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3.5">
            <Eyebrow tone="light">03 — Ils m&apos;ont fait confiance</Eyebrow>
            <h2 data-reveal className="titre-display text-[clamp(34px,10vw,84px)] leading-[1.08] md:text-[clamp(56px,5.6vw,84px)]">
              {CLIENT_PROJECTS.length} sites livrés
              <br />
              pour des écoles, ONG
              <br />
              et entreprises.
            </h2>
          </div>
          <Link href="/projects" className="border-b-2 border-noir pb-1 font-semibold">
            Toutes les réalisations →
          </Link>
        </div>

        <ul className="flex flex-col border-b border-filet-clair">
          {homeClients.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 gap-y-5 border-t border-filet-clair py-6 lg:grid-cols-[64px_minmax(0,1fr)_300px_48px] lg:items-center lg:gap-7 lg:py-6.5"
              >
                <span className="titre-display text-[28px] text-framboise">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex min-w-0 flex-col gap-2">
                  <span className="titre-display text-[clamp(34px,3.4vw,52px)] leading-[1.05] transition-colors group-hover:text-framboise">
                    {p.name}
                  </span>
                  <span className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[15px] text-texte-blanc-2">
                    <span>{p.sector}</span>
                    {p.liveUrl && (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-vert-etat">
                        <span aria-hidden className="size-2 rounded-full bg-vert-etat" />
                        En ligne
                      </span>
                    )}
                  </span>
                  <span className="text-base text-texte-blanc-2">{p.tagline}</span>
                </div>
                <div className="relative col-span-2 aspect-16/10 overflow-hidden rounded-[14px] bg-biscuit-clair lg:col-span-1">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={`Aperçu du site ${p.name}`}
                      fill
                      quality={60}
                      sizes="(min-width: 1024px) 300px, (min-width: 768px) 672px, 350px"
                      className="object-cover object-top"
                    />
                  )}
                </div>
                <span
                  aria-hidden
                  className="hidden size-12 items-center justify-center rounded-full border-[1.5px] border-noir transition-colors group-hover:bg-noir group-hover:text-blanc lg:flex"
                >
                  <FiArrowRight size={20} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

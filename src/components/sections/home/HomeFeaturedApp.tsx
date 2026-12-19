import Link from "next/link";
import BrowserFrame from "@/components/ui/BrowserFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import OutlineText from "@/components/ui/OutlineText";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { TechPills } from "@/components/ui/TechPill";
import { keyStackOf, type Project } from "@/data/projects";

type Point = { id: string; text: string; /** Chiffre affiché en tête de ligne ; sinon un losange décoratif. */ figure?: string };

const POINTS: readonly Point[] = [
  { id: "roles", figure: "03", text: "rôles : cuisinier, client, livreur, chacun avec son parcours" },
  { id: "wallet", text: "Portefeuille intégré, commandes et livraisons" },
  { id: "realtime", text: "Notifications en temps réel (WebSocket)" },
];

/**
 * 02 — L'application que je développe (fond noir).
 * Grille : en mobile, sur-titre → capture → texte ; dès 1024 px, texte à gauche (centré verticalement) et visuel à droite.
 */
export default function HomeFeaturedApp({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;
  return (
    <section className="relative overflow-hidden bg-noir">
      <OutlineText className="-right-[2%] top-10 hidden text-[clamp(200px,30vw,440px)] md:block">{project.name.toUpperCase()}</OutlineText>
      <div className="relative mx-auto grid max-w-7xl gap-x-16 gap-y-5.5 px-5 py-14 md:px-12 md:py-[clamp(88px,10vw,140px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:grid-rows-[1fr_auto_auto_1fr]">
        <Eyebrow className="lg:col-start-1 lg:row-start-2">02 — L&apos;application que je développe</Eyebrow>

        {/* Visuel : cadres inclinés (propriété rotate, compatible avec le translate de .soulever au survol) */}
        <div className="relative lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-center lg:pb-12 lg:pt-6">
          {project.image && (
            <Link href={href} aria-label={`Étude de cas ${project.name}`} className="soulever relative block lg:mr-[16%] lg:-rotate-2">
              <BrowserFrame
                src={project.image}
                alt={`Aperçu de ${project.name}`}
                sizes="(min-width: 1024px) 576px, (min-width: 768px) 672px, 360px"
              />
            </Link>
          )}
          {/* Capture mobile : le cadre ne s'affiche que lorsqu'elle existera. */}
          <PhoneFrame alt={`${project.name} sur mobile`} className="soulever absolute bottom-0 right-0 w-[27%] min-w-30 rotate-4" />
          <span aria-hidden className="absolute -left-3.5 bottom-7.5 hidden size-11.5 rotate-45 bg-biscuit lg:block" />
        </div>

        <div className="flex min-w-0 flex-col gap-5.5 lg:col-start-1 lg:row-start-3">
          <h2 data-reveal className="titre-display text-[clamp(56px,8vw,128px)] leading-[0.95]">
            {project.name}
          </h2>
          <p className="text-[17px] leading-relaxed text-texte-noir-2 md:text-[19px]">
            Une plateforme de repas faits maison qui relie cuisiniers amateurs, clients et livreurs.
          </p>
          <ul className="flex flex-col border-t border-blanc/14">
            {POINTS.map((point) => (
              <li key={point.id} className="flex items-baseline gap-4 border-b border-blanc/14 py-3.5">
                {point.figure ? (
                  <span className="titre-display min-w-10 text-[22px] text-biscuit">{point.figure}</span>
                ) : (
                  <span aria-hidden className="titre-display min-w-10 text-[22px] text-biscuit">
                    ◆
                  </span>
                )}
                <span className="text-base text-texte-noir-2">{point.text}</span>
              </li>
            ))}
          </ul>
          <TechPills items={keyStackOf(project)} />
          <div className="flex flex-wrap items-center gap-4.5 pt-1">
            <ButtonLink href={href}>Lire l&apos;étude de cas</ButtonLink>
            {project.studio && <span className="text-sm text-texte-noir-3">Réalisé par {project.studio}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

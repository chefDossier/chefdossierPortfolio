import Link from "next/link";
import { BrowserIllustration, LayersIllustration, ShieldIllustration } from "@/components/illustrations/ExpertiseIllustrations";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
import OutlineText from "@/components/ui/OutlineText";
import { TechPills } from "@/components/ui/TechPill";
import { getProject, shortNameOf, type Project } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Expertise",
  description:
    "Applications web full-stack, sites pour entreprises et organisations, qualité et mise en production : Next.js, React, Django.",
  path: "/expertise",
});

type Expertise = {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  Illustration: () => React.JSX.Element;
  /** Fond du cadre de l'illustration. */
  surface: string;
  /** Slugs de src/data/projects.ts qui prouvent cette expertise. */
  proof: readonly string[];
};

const EXPERTISES: readonly Expertise[] = [
  {
    id: "01",
    title: "Applications web full-stack",
    description:
      "Des applications complètes, du frontend à l'API : authentification, rôles utilisateurs, paiements et portefeuille, notifications en temps réel, interface multilingue.",
    tags: ["Next.js", "React", "TypeScript", "Django REST", "PostgreSQL"],
    Illustration: LayersIllustration,
    surface: "bg-noir",
    proof: ["yutys"],
  },
  {
    id: "02",
    title: "Sites pour entreprises et organisations",
    description:
      "Des sites rapides, responsives et soignés pour des entreprises, écoles et ONG : présentation de l'activité, formulaires de contact, dons, blog, contenus bilingues.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    Illustration: BrowserIllustration,
    surface: "bg-framboise",
    proof: ["be-bright", "divine-care", "she-thrives", "world-changers"],
  },
  {
    id: "03",
    title: "Qualité et mise en production",
    description:
      "Un code fiable et maintenable : typage strict, validation des données, tests automatisés, intégration continue, conteneurisation et déploiement.",
    tags: ["TypeScript strict", "Zod", "Vitest", "pytest", "GitHub Actions", "Docker"],
    Illustration: ShieldIllustration,
    surface: "bg-biscuit",
    proof: ["yutys"],
  },
];

const PROCESS = [
  { title: "Comprendre le besoin", desc: "Objectifs, utilisateurs et contraintes avant la première ligne de code." },
  { title: "Développer par itérations", desc: "Des livraisons régulières pour valider chaque étape avec vous." },
  { title: "Tester et mettre en ligne", desc: "Vérifications, déploiement et suivi après la mise en production." },
] as const;

const proofProjects = (slugs: readonly string[]): Project[] =>
  slugs.map(getProject).filter((p): p is Project => p !== undefined);

export default function ExpertisePage() {
  return (
    <>
      {/* ---------- EN-TÊTE ---------- */}
      <section className="relative overflow-hidden bg-noir">
        <OutlineText className="-bottom-[8%] -right-[2%] hidden text-[clamp(160px,24vw,340px)] md:block">SAVOIR-FAIRE</OutlineText>
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-12 md:pb-[104px] md:pt-24">
          <div className="flex max-w-[860px] flex-col gap-[22px]">
            <Eyebrow>Expertise · Next.js · React · Django</Eyebrow>
            <h1 className="titre-display text-[clamp(64px,10vw,150px)] leading-[0.98]">
              Du besoin
              {/* Marge avant la 2e ligne : l'accent du « À » en Anton monte jusqu'à la ligne du dessus. */}
              <span className="mt-[0.14em] block text-framboise">à la mise en ligne.</span>
            </h1>
          </div>
        </div>
      </section>

      <Frise />

      {/* ---------- 3 DOMAINES (blanc) ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-[clamp(64px,8vw,104px)] px-5 py-14 md:px-12 md:py-[clamp(64px,8vw,112px)]">
          {EXPERTISES.map(({ id, title, description, tags, Illustration, surface, proof }, index) => (
            <article key={id} className="flex flex-col items-center gap-10 lg:flex-row lg:gap-14">
              <div
                className={`flex aspect-[5/4] w-full min-w-0 items-center justify-center rounded-[28px] lg:flex-[1_1_360px] ${surface} ${
                  index % 2 === 1 ? "lg:order-last" : ""
                }`}
              >
                <Illustration />
              </div>
              <div className="flex min-w-0 flex-col gap-[18px] lg:flex-[1.3_1_440px]">
                <span className="font-display text-[28px] leading-none text-framboise">{id}</span>
                <h2 data-reveal className="titre-display text-[clamp(40px,4.4vw,64px)]">
                  {title}
                </h2>
                <p className="text-[17px] leading-relaxed text-texte-blanc-2 md:text-lg">{description}</p>
                <TechPills items={tags} tone="light" />
                <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
                  <span className="text-[13px] font-bold uppercase tracking-[2px]">En pratique</span>
                  {proofProjects(proof).map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-noir px-4 py-2.5 text-sm font-semibold text-blanc transition-colors hover:bg-framboise"
                    >
                      {shortNameOf(p)} →
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- MA MÉTHODE + APPEL (noir) ---------- */}
      <section className="bg-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 pb-14 pt-[clamp(72px,9vw,120px)] md:px-12">
          <h2 data-reveal className="titre-display text-[clamp(48px,6vw,88px)]">
            Ma méthode
          </h2>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3.5 rounded-3xl bg-noir-2 p-8">
                <span className="font-display text-[64px] leading-none text-rose">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[22px] font-bold">{step.title}</h3>
                <p className="text-base leading-relaxed text-texte-noir-2">{step.desc}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-blanc/[0.14] pt-10">
            <p className="titre-display text-[clamp(36px,4vw,56px)] leading-none">Un site ou une app à construire ?</p>
            <ButtonLink href="/contact" size="lg">
              Démarrer un projet
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

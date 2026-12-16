import Link from "next/link";
import type { IconType } from "react-icons";
import { FiArrowRight, FiLayers, FiMonitor, FiShield } from "react-icons/fi";
import { getProject, type Project } from "@/data/projects";
import { CONTACT_MAILTO } from "@/data/socials";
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
  icon: IconType;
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
    icon: FiLayers,
    proof: ["yutys"],
  },
  {
    id: "02",
    title: "Sites pour entreprises et organisations",
    description:
      "Des sites rapides, responsives et soignés pour des entreprises, écoles et ONG : présentation de l'activité, formulaires de contact, dons, blog, contenus bilingues.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: FiMonitor,
    proof: ["be-bright", "divine-care", "she-thrives", "world-changers"],
  },
  {
    id: "03",
    title: "Qualité et mise en production",
    description:
      "Un code fiable et maintenable : typage strict, validation des données, tests automatisés, intégration continue, conteneurisation et déploiement.",
    tags: ["TypeScript strict", "Zod", "Vitest", "pytest", "GitHub Actions", "Docker"],
    icon: FiShield,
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
    <div className="relative min-h-screen bg-black font-sans text-white selection:bg-[#FF0033]/20">
      {/* HEADER */}
      <header className="mx-auto max-w-7xl px-6 pb-24 pt-32 text-center">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 rotate-45 items-center justify-center bg-[#FF0033]">
              <div className="h-8 w-8 -rotate-45 border-l-2 border-t-2 border-black" />
            </div>
            <h1 className="text-6xl font-bold tracking-tight">Expertise</h1>
          </div>
          <p className="text-[clamp(2rem,5vw,4rem)] font-light tracking-tighter text-white/90">
            Du besoin à la <span className="text-[#FF0033]">mise en ligne.</span>
          </p>
        </div>
        <p className="mt-12 text-sm font-light uppercase tracking-[0.2em] text-white/40">
          Développement full-stack Next.js · React · Django
        </p>
      </header>

      {/* EXPERTISES */}
      {EXPERTISES.map((item, index) => {
        const Icon = item.icon;
        const reversed = index % 2 !== 0;
        return (
          <section
            key={item.id}
            className={`border-t border-[#FF0033]/10 py-24 ${reversed ? "bg-[#FF0033]/2" : ""}`}
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12">
              <div className={`space-y-8 lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF0033]">{item.id}</span>
                <h2 className="text-5xl font-bold tracking-tighter">{item.title}</h2>
                <p className="max-w-lg border-l-2 border-[#FF0033] pl-6 text-lg font-light leading-relaxed text-white/60">
                  {item.description}
                </p>
                <ul className="flex flex-wrap gap-3 pl-6" aria-label="Technologies">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm border border-[#FF0033]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#FF0033]/70"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="space-y-3 pl-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Voir en pratique</p>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {proofProjects(item.proof).map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 text-sm text-white/80 underline-offset-4 transition-colors hover:text-[#FF0033] hover:underline"
                        >
                          {project.name} <FiArrowRight size={12} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                className={`flex aspect-square items-center justify-center border border-[#FF0033]/20 bg-[#FF0033]/5 lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}
              >
                <Icon size={80} className="text-[#FF0033]" aria-hidden />
              </div>
            </div>
          </section>
        );
      })}

      {/* PROCESSUS */}
      <section className="border-t border-[#FF0033]/10 py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="mb-16 text-3xl font-bold">Ma méthode</h2>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="border border-[#FF0033]/10 p-8 text-left transition-colors hover:border-[#FF0033]/50">
                <div className="mb-4 text-xl font-bold text-[#FF0033]">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-widest">{step.title}</h3>
                <p className="text-sm font-light leading-relaxed text-white/60">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA FINAL */}
      <div className="border-t border-[#FF0033]/10 py-40 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <p className="mb-12 text-lg leading-relaxed text-white/60">
            Un site ou une application à construire ? Parlons de votre projet.
          </p>
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center gap-4 border border-[#FF0033] px-12 py-6 text-xs font-bold uppercase tracking-[0.3em] text-[#FF0033] transition-all duration-300 hover:bg-[#FF0033] hover:text-black"
          >
            Démarrer une collaboration <FiArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

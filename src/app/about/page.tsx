import Image from "next/image";
import CtaBanner from "@/components/ui/CtaBanner";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "À propos",
  description:
    "Parcours, compétences et formation de Mountessou Nsangou Mounir, développeur full-stack : Licence Pro génie logiciel, Next.js, React, Django.",
  path: "/about",
});

const SKILLS = [
  { id: "01", category: "Frontend & Mobile", items: ["React & Next.js", "TypeScript", "Tailwind CSS", "Flutter & React Native"] },
  { id: "02", category: "Backend & API", items: ["Django & Django REST", "Laravel", "Node.js", "API REST & temps réel"] },
  { id: "03", category: "Données & Qualité", items: ["PostgreSQL & MySQL", "Tests (Vitest, pytest)", "CI/CD GitHub Actions", "Docker"] },
] as const;

type Etape = { period: string; title: string; detail: string };

// Règle absolue (CLAUDE.md §7) : le poste actuel s'affiche sans nom d'entreprise.
const EXPERIENCE: readonly Etape[] = [
  { period: "2026 — Présent", title: "Full Stack Developer", detail: "Conception et développement d'applications web et mobiles full-stack." },
  { period: "2024 — 2025", title: "Stagiaire développeur · Estuaire Emploi, Douala", detail: "Réalisation d'une plateforme de BTP et d'un site web." },
  { period: "2023", title: "Stagiaire informaticien · Avenir Voyage, Bafoussam", detail: "Développement d'une plateforme de gestion des réservations." },
];

const FORMATION: readonly Etape[] = [
  { period: "2024 — 2025", title: "Licence Pro Génie Logiciel", detail: "JFN Institute" },
  { period: "2022 — 2024", title: "BTS Génie Logiciel", detail: "ISG / ISSAD Douala" },
];

function Parcours({ title, steps }: { title: string; steps: readonly Etape[] }) {
  return (
    <div className="flex min-w-0 flex-col">
      <h2 data-reveal className="titre-display mb-6 text-[clamp(40px,4.4vw,60px)]">
        {title}
      </h2>
      <ol>
        {steps.map((step) => (
          <li key={`${step.period}-${step.title}`} className="flex flex-wrap gap-x-6 gap-y-2 border-t border-blanc/[0.16] py-[22px]">
            <span className="shrink-0 basis-[150px] text-[13px] font-bold uppercase tracking-[2px] text-rose">{step.period}</span>
            <span className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5">
              <span className="text-xl font-semibold">{step.title}</span>
              <span className="text-texte-noir-2">{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* ---------- EN-TÊTE (blanc) ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-[clamp(32px,5vw,72px)] px-5 pb-[clamp(56px,8vw,112px)] pt-12 md:px-12 md:pt-[72px]">
          <div className="flex min-w-0 flex-[1.3_1_520px] flex-col gap-6">
            <Eyebrow tone="light">À propos</Eyebrow>
            <h1 className="titre-display text-[clamp(56px,8.4vw,128px)] leading-[1.02]">
              Bâtisseur de produits{" "}
              {/* Marge : l'accent du « É » en Anton monte jusqu'à la ligne du dessus. */}
              <span className="mt-[0.14em] block text-framboise">numériques.</span>
            </h1>
            <p className="max-w-[600px] text-[17px] leading-relaxed text-texte-blanc-2 md:text-[clamp(18px,1.6vw,21px)]">
              Développeur full-stack, je conçois des produits de bout en bout : l&apos;interface, l&apos;API, la base de données,
              jusqu&apos;à la mise en production. Je travaille depuis Douala.
            </p>
          </div>
          <div className="relative min-w-0 flex-[1_1_340px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px_24px_220px_24px] bg-biscuit-clair">
              <Image
                src="/me/portrait_nb_detoure_web.webp"
                alt="Portrait de Mounir"
                fill
                priority
                quality={60}
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 560px, 360px"
                className="object-cover object-bottom"
              />
            </div>
            <span aria-hidden className="absolute -left-[22px] top-10 h-[60px] w-[60px] rotate-45 bg-framboise" />
          </div>
        </div>
      </section>

      {/* ---------- MISSION (biscuit) ---------- */}
      <section className="surface-claire bg-biscuit text-noir">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start gap-10 px-5 py-[clamp(56px,8vw,104px)] md:px-12">
          <Eyebrow tone="ink" className="shrink-0 md:pt-3">
            Mission
          </Eyebrow>
          <p data-reveal className="titre-display flex-[1_1_560px] text-[clamp(36px,4.6vw,66px)] leading-[1.16]">
            Construire, depuis l&apos;Afrique, des produits numériques utiles, sobres et faits pour durer.
          </p>
        </div>
      </section>

      {/* ---------- COMPÉTENCES (blanc) ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-[clamp(64px,9vw,120px)] md:px-12">
          <h2 data-reveal className="titre-display text-[clamp(44px,5vw,72px)]">
            Compétences
          </h2>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {SKILLS.map((skill) => (
              <div key={skill.id} className="flex flex-col">
                <h3 className="pb-3 text-[13px] font-bold uppercase tracking-[2px] text-framboise">
                  {skill.id} · {skill.category}
                </h3>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item} className="border-t border-noir/[0.14] py-2 text-base">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Frise />

      {/* ---------- PARCOURS (noir) ---------- */}
      <section className="bg-noir">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-14 px-5 pt-[clamp(64px,9vw,120px)] md:px-12">
          <div className="min-w-0 flex-[1_1_480px]">
            <Parcours title="Expérience" steps={EXPERIENCE} />
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <Parcours title="Formation" steps={FORMATION} />
          </div>
        </div>
      </section>

      <CtaBanner line1="Construisons" line2="ensemble." />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import BrowserFrame from "@/components/ui/BrowserFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import DiamondList from "@/components/ui/DiamondList";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
import { TechPills } from "@/components/ui/TechPill";
import { PROJECTS, getProject } from "@/data/projects";
import { excerpt, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} — Projets`,
    description: excerpt(project.description),
    path: `/projects/${project.slug}`,
  });
}

/** Taille du nom géant selon sa longueur : « YUTYS » en très grand, les noms longs sur 2-3 lignes maximum. */
const titleSize = (name: string) =>
  name.length <= 8
    ? "text-[clamp(96px,14vw,210px)] leading-[0.85]"
    : name.length <= 16
      ? "text-[clamp(72px,10vw,150px)] leading-[0.9]"
      : "text-[clamp(56px,7.5vw,112px)] leading-[0.95]";

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      {/* ---------- EN-TÊTE + CAPTURE (noir) ---------- */}
      <section className="relative bg-noir">
        <div className="mx-auto max-w-7xl px-5 md:px-12">
          <Link
            href="/projects"
            className="mt-12 inline-flex items-center gap-2 text-[15px] font-medium text-texte-noir-3 transition-colors hover:text-blanc md:mt-16"
          >
            <FiArrowLeft aria-hidden /> Tous les projets
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-8 pb-14 pt-5">
            <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[18px]">
              <Eyebrow>
                {project.category === "app" ? "Application" : "Réalisation client"} · {project.sector}
              </Eyebrow>
              <h1 className={`titre-display break-words ${titleSize(project.name)}`}>{project.name}</h1>
              <p className="max-w-[620px] text-[19px] leading-[1.45] text-texte-noir-2 md:text-[clamp(19px,1.8vw,24px)]">
                {project.tagline}
              </p>
              {project.studio && (
                <p className="text-[15px] text-texte-noir-3">
                  Réalisé par <span className="font-semibold text-blanc">{project.studio}</span>
                </p>
              )}
              {project.client && project.client !== project.name && (
                <p className="text-[15px] text-texte-noir-3">
                  Réalisé pour <span className="font-semibold text-blanc">{project.client}</span>
                </p>
              )}
            </div>
            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <ButtonLink href={project.liveUrl} arrow="external">
                    Voir le site
                  </ButtonLink>
                )}
                {project.repoUrl && (
                  <ButtonLink href={project.repoUrl} variant="outline" arrow="external">
                    Code source
                  </ButtonLink>
                )}
              </div>
            )}
          </div>

          {project.image && (
            <div className="relative pb-12 md:pb-[72px]">
              {/* Formes décoratives en CSS (proportions conservées quelle que soit la taille de la capture) */}
              <span aria-hidden className="absolute -top-6 right-0 hidden h-28 w-28 rounded-full border-[12px] border-framboise md:block" />
              <span aria-hidden className="absolute bottom-10 left-1 hidden h-14 w-14 rotate-45 bg-biscuit md:block" />
              <BrowserFrame
                src={project.image}
                alt={`Page d'accueil du site ${project.name}`}
                sizes="(min-width: 1280px) 1060px, 90vw"
                priority
                className="relative md:mx-[6%]"
              />
            </div>
          )}
        </div>
      </section>

      <Frise />

      {/* ---------- CONTENU (blanc) ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-16 px-5 py-14 md:px-12 md:py-[clamp(72px,9vw,120px)]">
          <div className="flex min-w-0 flex-[1.5_1_520px] flex-col gap-10">
            <div className="flex flex-col gap-4">
              <Eyebrow tone="light" as="h2">
                Le projet
              </Eyebrow>
              <p className="text-[19px] leading-normal md:text-[clamp(20px,1.9vw,26px)]">{project.description}</p>
            </div>
            <div className="flex flex-col">
              <Eyebrow tone="light" as="h2" className="pb-3">
                Points clés
              </Eyebrow>
              <DiamondList items={project.highlights} />
            </div>
          </div>

          <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
            <div className="flex flex-col gap-2.5 rounded-3xl bg-noir p-7 text-blanc">
              <Eyebrow as="h2">Mon rôle</Eyebrow>
              <p className="text-lg leading-normal">{project.role}</p>
            </div>
            <div className="flex flex-col gap-3.5 rounded-3xl border-[1.5px] border-noir/[0.18] p-7">
              <Eyebrow tone="light" as="h2">
                Stack
              </Eyebrow>
              <TechPills items={project.stack} tone="light" />
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- PROJET SUIVANT (noir) ---------- */}
      <section className="bg-noir">
        <Link
          href={`/projects/${next.slug}`}
          className="group mx-auto block max-w-7xl px-5 pb-12 pt-[clamp(64px,8vw,104px)] md:px-12"
        >
          <Eyebrow tone="neutral">Projet suivant</Eyebrow>
          <span className="flex items-end justify-between gap-5 pt-3">
            <span className="titre-display min-w-0 text-[clamp(52px,7vw,104px)] transition-colors group-hover:text-rose">{next.name}</span>
            <FiArrowRight aria-hidden className="h-14 w-14 shrink-0 text-framboise transition-transform group-hover:translate-x-2 md:h-[72px] md:w-[72px]" />
          </span>
        </Link>
      </section>
    </>
  );
}

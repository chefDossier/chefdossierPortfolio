import Image from "next/image";
import Link from "next/link";
import BrowserFrame from "@/components/ui/BrowserFrame";
import CtaBanner from "@/components/ui/CtaBanner";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
import OutlineText from "@/components/ui/OutlineText";
import { TechPills } from "@/components/ui/TechPill";
import { APP_PROJECTS, CLIENT_PROJECTS, PROJECTS, keyStackOf, type Project } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projets",
  description: "Une application full-stack et des sites réalisés pour des entreprises, écoles et ONG : Next.js, React, Django.",
  path: "/projects",
});

const NOMBRES = ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"];
/** Nombre en toutes lettres jusqu'à dix (« sept sites »), en chiffres au-delà. */
const enLettres = (n: number) => NOMBRES[n] ?? String(n);
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

const intro = `${
  APP_PROJECTS.length === 1 ? "Une application que je développe" : `${enLettres(APP_PROJECTS.length)} applications que je développe`
} de bout en bout, et ${enLettres(CLIENT_PROJECTS.length)} sites livrés pour des écoles, des ONG et des entreprises, la plupart en ligne aujourd'hui.`;

function LiveBadge({ tone }: { tone: "dark" | "light" }) {
  return tone === "dark" ? (
    <span className="shrink-0 whitespace-nowrap rounded-full bg-blanc/[0.12] px-2.5 py-1 text-[13px] font-semibold normal-case tracking-normal text-blanc">● En ligne</span>
  ) : (
    <span className="shrink-0 whitespace-nowrap text-[13px] font-semibold text-vert-etat">● En ligne</span>
  );
}

/** Grande carte noire pour une application (posée sur fond blanc). */
function AppCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="soulever flex flex-wrap items-center gap-10 rounded-[28px] bg-noir p-5 text-blanc md:p-[clamp(20px,3vw,40px)]"
    >
      {project.image && (
        <BrowserFrame
          src={project.image}
          alt={`Aperçu de ${project.name}`}
          sizes="(min-width: 1024px) 680px, 90vw"
          className="min-w-0 flex-[1.4_1_480px]"
        />
      )}
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <span className="flex flex-wrap items-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-rose">
          {project.sector}
          {project.liveUrl && <LiveBadge tone="dark" />}
        </span>
        <span className="titre-display text-[clamp(52px,5vw,76px)]">{project.name}</span>
        <span className="text-[17px] leading-relaxed text-texte-noir-2">
          {project.tagline} Trois rôles (cuisinier, client, livreur), portefeuille intégré et notifications en temps réel.
        </span>
        <span className="text-[15px] text-texte-noir-3">{keyStackOf(project).join(" · ")}</span>
        {/* Rose et non framboise : texte de petite taille sur fond noir. */}
        <span className="font-semibold text-rose">Lire l&apos;étude de cas →</span>
      </div>
    </Link>
  );
}

/** Carte de site client (sur fond blanc). */
function ClientCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.slug}`} className="soulever flex flex-col gap-3.5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-biscuit-clair">
        {project.image && (
          <Image
            src={project.image}
            alt={`Aperçu du site ${project.name}`}
            fill
            quality={60}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-bold uppercase tracking-[2px] text-framboise">
          {String(index + 1).padStart(2, "0")} · {project.sector}
        </span>
        {project.liveUrl && <LiveBadge tone="light" />}
      </div>
      <span className="text-[22px] font-bold leading-tight">{project.name}</span>
      <span className="text-[15px] text-texte-blanc-2">{project.tagline}</span>
      <TechPills items={keyStackOf(project).slice(0, 3)} tone="light" />
    </Link>
  );
}

export default function ProjectsPage() {
  return (
    <>
      {/* ---------- EN-TÊTE ---------- */}
      <section className="relative overflow-hidden bg-noir">
        <OutlineText className="right-[2%] top-10 hidden text-[clamp(220px,34vw,480px)] sm:block">
          {String(PROJECTS.length).padStart(2, "0")}
        </OutlineText>
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-12 md:pb-[88px] md:pt-24">
          <div className="flex max-w-[820px] flex-col gap-[22px]">
            <Eyebrow>
              Réalisations · {plural(APP_PROJECTS.length, "application")} ·{" "}
              {plural(CLIENT_PROJECTS.length, "site client", "sites clients")}
            </Eyebrow>
            <h1 className="titre-display text-[clamp(72px,12vw,176px)] leading-[0.85]">Projets</h1>
            <p className="text-[17px] leading-normal text-texte-noir-2 md:text-[clamp(18px,1.6vw,22px)]">
              {intro}
            </p>
          </div>
        </div>
      </section>

      <Frise />

      {/* ---------- APPLICATION(S) ---------- */}
      <section aria-labelledby="applications" className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 md:px-12 md:py-[clamp(64px,8vw,112px)]">
          <Eyebrow tone="light" as="h2">
            <span id="applications">{APP_PROJECTS.length > 1 ? "Applications" : "Application phare"}</span>
          </Eyebrow>
          {APP_PROJECTS.map((p) => (
            <AppCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* ---------- RÉALISATIONS CLIENTS ---------- */}
      <section aria-labelledby="clients" className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pb-[clamp(80px,9vw,128px)] md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-noir pt-8">
            <h2 id="clients" data-reveal className="titre-display text-[clamp(40px,5vw,72px)]">
              Réalisations clients
            </h2>
            <p className="max-w-[380px] text-[15px] text-texte-blanc-2">
              Des sites conçus et livrés pour des entreprises, des écoles et des ONG.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_PROJECTS.map((p, i) => (
              <li key={p.slug}>
                <ClientCard project={p} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner line1="Un projet en tête ?" line2="Parlons-en." />
    </>
  );
}

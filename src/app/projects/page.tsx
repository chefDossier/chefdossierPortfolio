import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { APP_PROJECTS, CLIENT_PROJECTS, type Project } from "@/data/projects";
import { CONTACT_MAILTO } from "@/data/socials";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projets",
  description: "Une application full-stack et des sites réalisés pour des entreprises, écoles et ONG : Next.js, React, Django.",
  path: "/projects",
});

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative flex flex-col justify-between gap-8 border border-[#00FF66]/10 p-8 transition-colors hover:border-[#00FF66]/50">
      <div className="space-y-5">
        {project.image && (
          <div className="relative -mx-8 -mt-8 mb-8 aspect-[16/10] overflow-hidden border-b border-[#00FF66]/10">
            <Image
              src={project.image}
              alt={`Aperçu du site ${project.name}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top opacity-80 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
            />
          </div>
        )}
        <div className="flex items-start justify-between gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">
            {String(index + 1).padStart(2, "0")}. {project.sector}
          </span>
          {project.liveUrl && (
            <span className="shrink-0 rounded-full border border-[#00FF66]/30 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#00FF66]">
              En ligne
            </span>
          )}
        </div>
        <h3 className="text-3xl font-bold tracking-tighter">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.name}
          </Link>
        </h3>
        <p className="text-sm font-light leading-relaxed text-white/60">{project.tagline}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-sm border border-[#00FF66]/20 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-[#00FF66]/60"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white transition-colors group-hover:text-[#00FF66]">
        Voir le projet <FiArrowUpRight size={14} />
      </span>
    </article>
  );
}

/** Carte pleine largeur, utilisée quand une section ne contient qu'un seul projet. */
function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative grid grid-cols-1 border border-[#00FF66]/10 transition-colors hover:border-[#00FF66]/50 lg:grid-cols-12">
      {project.image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-[#00FF66]/10 lg:col-span-7 lg:aspect-auto lg:border-b-0 lg:border-r">
          <Image
            src={project.image}
            alt={`Aperçu du site ${project.name}`}
            fill
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
            className="object-cover object-top opacity-80 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
          />
        </div>
      )}
      <div className="flex flex-col justify-between gap-8 p-8 lg:col-span-5 lg:p-12">
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">{project.sector}</span>
            {project.liveUrl && (
              <span className="shrink-0 rounded-full border border-[#00FF66]/30 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#00FF66]">
                En ligne
              </span>
            )}
          </div>
          <h3 className="text-5xl font-bold tracking-tighter">
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.name}
            </Link>
          </h3>
          <p className="font-light leading-relaxed text-white/60">{project.description}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-sm border border-[#00FF66]/20 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-[#00FF66]/60"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white transition-colors group-hover:text-[#00FF66]">
          Voir l’étude de cas <FiArrowUpRight size={14} />
        </span>
      </div>
    </article>
  );
}

function ProjectSection({ id, title, intro, projects }: { id: string; title: string; intro: string; projects: readonly Project[] }) {
  return (
    <section aria-labelledby={id} className="border-t border-[#00FF66]/10 py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-6">
        <div className="max-w-2xl space-y-4">
          <h2 id={id} className="text-5xl font-bold tracking-tighter">
            {title}
          </h2>
          <p className="border-l-2 border-[#00FF66] pl-6 text-lg font-light leading-relaxed text-white/60">{intro}</p>
        </div>
        {projects.length === 1 ? (
          <FeaturedProjectCard project={projects[0]} />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen bg-black font-sans text-white selection:bg-[#00FF66]/20">
      {/* HEADER */}
      <header className="mx-auto max-w-7xl px-6 pb-24 pt-32 text-center">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 rotate-45 items-center justify-center bg-[#00FF66]">
              <div className="h-8 w-8 -rotate-45 border-l-2 border-t-2 border-black" />
            </div>
            <h1 className="text-6xl font-bold tracking-tight">Projets</h1>
          </div>
          <p className="text-[clamp(2rem,5vw,4rem)] font-light tracking-tighter text-white/90">
            Réalisations <span className="text-[#00FF66]">sélectionnées.</span>
          </p>
        </div>
        <p className="mt-12 text-sm font-light uppercase tracking-[0.2em] text-white/40">
          {plural(APP_PROJECTS.length, "application")} · {plural(CLIENT_PROJECTS.length, "site client", "sites clients")}
        </p>
      </header>

      <ProjectSection
        id="applications"
        title={APP_PROJECTS.length > 1 ? "Applications." : "Application phare."}
        intro="Un produit complet, de l'architecture à la mise en production : authentification, paiements, temps réel, tests et intégration continue."
        projects={APP_PROJECTS}
      />

      <ProjectSection
        id="clients"
        title="Réalisations clients."
        intro="Des sites conçus et livrés pour des entreprises, écoles et ONG, la plupart en production aujourd'hui."
        projects={CLIENT_PROJECTS}
      />

      {/* CTA FINAL */}
      <div className="border-t border-[#00FF66]/10 py-40 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <p className="mb-12 text-lg leading-relaxed text-white/60">
            Un projet de site ou d’application ? Parlons-en.
          </p>
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center gap-4 border border-[#00FF66] px-12 py-6 text-xs font-bold uppercase tracking-[0.3em] text-[#00FF66] transition-all duration-300 hover:bg-[#00FF66] hover:text-black"
          >
            Démarrer une collaboration <FiArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { PROJECTS, getProject } from "@/data/projects";
import { CONTACT_MAILTO } from "@/data/socials";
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

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <div className="relative min-h-screen bg-black font-sans text-white selection:bg-[#00FF66]/20">
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/50 transition-colors hover:text-[#00FF66]"
        >
          <FiArrowLeft size={14} /> Tous les projets
        </Link>
      </div>

      {/* HEADER */}
      <header className="mx-auto max-w-7xl px-6 pb-24 pt-20">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">
          {project.category === "app" ? "Application" : "Réalisation client"} · {project.sector}
        </span>
        <h1 className="mt-6 text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tighter">{project.name}</h1>
        <p className="mt-8 max-w-2xl text-xl font-light text-white/70">{project.tagline}</p>
        {project.client && (
          <p className="mt-4 text-sm text-white/40">
            Réalisé pour <span className="text-white/80">{project.client}</span>
          </p>
        )}

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-12 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#00FF66] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-white"
              >
                Voir le site <FiArrowUpRight size={14} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-[#00FF66]/40 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#00FF66] transition-colors hover:border-[#00FF66]"
              >
                <FiGithub size={14} /> Code source
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <div className="mx-auto max-w-7xl px-6 pb-24">
          <div className="relative aspect-[16/10] overflow-hidden border border-[#00FF66]/20">
            <Image
              src={project.image}
              alt={`Page d'accueil du site ${project.name}`}
              fill
              priority
              sizes="(min-width: 1280px) 1232px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      {/* CONTENU */}
      <section className="border-t border-[#00FF66]/10 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-7">
            <div className="space-y-6">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">Le projet</h2>
              <p className="text-lg font-light leading-relaxed text-white/70">{project.description}</p>
            </div>
            <div className="space-y-6">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">Points clés</h2>
              <ul className="space-y-4">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-4 border-l-2 border-[#00FF66]/40 pl-6 font-light text-white/70">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-12 lg:col-span-5">
            <div className="space-y-4 border border-[#00FF66]/10 p-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">Mon rôle</h2>
              <p className="font-light text-white/70">{project.role}</p>
            </div>
            <div className="space-y-4 border border-[#00FF66]/10 p-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FF66]">Stack</h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-[#00FF66]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#00FF66]/70"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* CTA FINAL */}
      <div className="border-t border-[#00FF66]/10 py-32 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <p className="mb-12 text-lg leading-relaxed text-white/60">Besoin d&apos;un projet similaire ?</p>
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center gap-4 border border-[#00FF66] px-12 py-6 text-xs font-bold uppercase tracking-[0.3em] text-[#00FF66] transition-all duration-300 hover:bg-[#00FF66] hover:text-black"
          >
            Discutons-en <FiArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

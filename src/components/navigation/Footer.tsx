import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { SOCIALS } from "@/data/socials";
import { SUMMARY } from "@/data/sustainability";

export default function Footer() {
  return (
    <footer className="w-full bg-black py-20 border-t border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section "Let's Build" */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-20 pb-20 border-b border-[#1f1f1f] gap-10">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
            Let’s <br className="hidden md:block"/>Build.
          </h2>
          <Link 
            href="/contact"
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-black font-bold bg-white/80 px-8 py-3 rounded-full hover:bg-white transition-colors duration-300"
          >
            Discutons de votre projet <FiArrowRight size={14} />
          </Link>
        </div>

        {/* Section principale */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Branding avec Image */}
          <div className="flex items-center gap-6">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-[#333] grayscale hover:grayscale-0 transition-[filter] duration-500">
              <Image 
                src="/me.webp" 
                alt="Mounir" 
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-black text-lg uppercase tracking-[0.2em]">Mounir</span>
              <p className="text-[#444] text-[10px] uppercase font-bold tracking-[0.3em]">Software Engineering</p>
            </div>
          </div>

          {/* Socials Grid */}
          <div className="flex flex-wrap gap-8 md:justify-end">
            {SOCIALS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[#333] hover:text-white transition-colors duration-300"
                aria-label={name}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Bas de page */}
        <div className="mt-20 pt-8 border-t border-[#1f1f1f] flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Mounir. Tous droits réservés.
          </p>
          <Link
            href="/ce-site"
            className="inline-flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-widest transition-colors hover:text-[#10B981]"
          >
            <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden />
            Site écoconçu · ≈ {SUMMARY.avgCo2g.toLocaleString("fr-FR")} g CO₂e par visite
          </Link>
        </div>
      </div>
    </footer>
  );
}
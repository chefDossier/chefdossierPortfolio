import Link from "next/link";
import { SOCIALS } from "@/data/socials";
import { SUMMARY } from "@/data/sustainability";

export default function Footer() {
  return (
    <footer className="bg-noir text-texte-noir-3">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-blanc/[0.14] px-5 pb-10 pt-7 md:px-12">
        <ul aria-label="Réseaux" className="flex flex-wrap gap-5">
          {SOCIALS.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={name}
                className="transition-colors hover:text-blanc"
              >
                <Icon size={18} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap justify-between gap-4 text-sm">
          <span>© {new Date().getFullYear()} Mounir · Douala, Cameroun</span>
          <Link href="/ce-site" className="inline-flex items-center gap-2 transition-colors hover:text-blanc">
            <span aria-hidden className="inline-block h-2 w-2 rotate-45 bg-framboise" />
            Site écoconçu · ≈ {SUMMARY.avgCo2g.toLocaleString("fr-FR")} g CO₂e par visite
          </Link>
        </div>
      </div>
    </footer>
  );
}

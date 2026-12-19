"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiX } from "react-icons/fi";
import Logo from "@/components/ui/Logo";
import { SOCIALS } from "@/data/socials";

const NAV_ITEMS = [
  { name: "Projets", href: "/projects" },
  { name: "Expertise", href: "/expertise" },
  { name: "À propos", href: "/about" },
] as const;

/** Pages dont l'en-tête est posé sur fond blanc. */
const LIGHT_PAGES = ["/about"];

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

type Theme = "dark" | "light" | "framboise";

/** Classes de l'en-tête selon le fond sur lequel il est posé. */
const THEMES: Record<
  Theme,
  { header: string; container: string; pill: string; active: string; hover: string; cta: string; burger: string; bar: string }
> = {
  dark: {
    header: "bg-noir text-blanc",
    container: "max-w-7xl",
    pill: "bg-blanc/7",
    active: "bg-blanc/14",
    hover: "hover:bg-blanc/7",
    cta: "bg-framboise text-blanc hover:bg-[#b0003a]",
    burger: "bg-blanc/10",
    bar: "bg-blanc",
  },
  light: {
    header: "surface-claire bg-blanc text-noir",
    container: "max-w-7xl",
    pill: "bg-noir/6",
    active: "bg-noir/10",
    hover: "hover:bg-noir/6",
    cta: "bg-noir text-blanc hover:bg-noir-2",
    burger: "bg-noir/10",
    bar: "bg-noir",
  },
  // Accueil : en-tête transparent posé sur le fond framboise du héros (même conteneur que le héros).
  framboise: {
    header: "absolute inset-x-0 top-0 z-20 text-biscuit-clair [--focus:var(--color-biscuit-clair)]",
    container: "max-w-340",
    pill: "bg-framboise-ombre/28",
    active: "bg-framboise-ombre/45",
    hover: "hover:bg-framboise-ombre/30",
    cta: "bg-biscuit text-noir hover:bg-biscuit-clair",
    burger: "bg-framboise-ombre/30",
    bar: "bg-biscuit-clair",
  },
};

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const themeName: Theme =
    pathname === "/" ? "framboise" : LIGHT_PAGES.some((p) => isActive(pathname, p)) ? "light" : "dark";
  const theme = THEMES[themeName];

  // Fermeture du menu avec la touche Échap
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={theme.header}>
      <div className={`mx-auto flex items-center justify-between gap-4 px-5 pt-5 md:px-12 md:pt-6 ${theme.container}`}>
        <Logo tone={themeName === "framboise" ? "biscuit" : "default"} />

        {/* Barre en pilule, dès 1024 px */}
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className={`flex items-center gap-1 rounded-full p-1.5 ${theme.pill}`}>
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-4.5 py-2.5 text-[15px] transition-colors ${
                      active ? `font-semibold ${theme.active}` : `font-medium ${theme.hover}`
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/contact"
                aria-current={isActive(pathname, "/contact") ? "page" : undefined}
                className={`block rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${theme.cta}`}
              >
                Démarrer un projet
              </Link>
            </li>
          </ul>
        </nav>

        {/* Bouton hamburger rond, sous 1024 px */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          aria-controls="menu-mobile"
          className={`flex h-12 w-12 flex-col items-center justify-center gap-1.25 rounded-full lg:hidden ${theme.burger}`}
        >
          <span className={`h-0.5 w-5 ${theme.bar}`} />
          <span className={`h-0.5 w-5 ${theme.bar}`} />
        </button>
      </div>

      {/* Menu plein écran (mobile et tablette) */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-0 z-100 flex flex-col gap-2 overflow-y-auto bg-noir p-5 text-blanc [--focus:var(--color-rose)] lg:hidden"
      >
        <div className="flex items-center justify-between pb-10">
          <Logo size="sm" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fermer le menu"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-framboise"
          >
            <FiX size={22} aria-hidden />
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="flex flex-col">
            {[...NAV_ITEMS, { name: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`titre-display block text-[56px] leading-[1.1] ${item.href === "/contact" ? "text-framboise" : ""}`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div aria-hidden className="frise mt-8" style={{ "--frise-taille": "16px" } as React.CSSProperties} />
        <ul aria-label="Réseaux" className="mt-8 flex flex-wrap gap-6 text-texte-noir-3">
          {SOCIALS.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={name}
                className="transition-colors hover:text-blanc"
              >
                <Icon size={20} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

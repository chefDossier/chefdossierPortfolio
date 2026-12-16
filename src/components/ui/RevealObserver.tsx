"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Seul composant d'animation au défilement du site (monté une fois dans le layout).
 * Observe les éléments [data-reveal] avec <main> comme racine, puisque c'est <main> qui défile.
 * Seuls les éléments situés sous l'écran au chargement sont masqués puis révélés :
 * rien de ce qui est déjà visible ne clignote. Désactivé avec « réduire les animations ».
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const limit = root.getBoundingClientRect().bottom;
    const pending = [...root.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => !el.classList.contains("reveal-visible") && el.getBoundingClientRect().top > limit,
    );
    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      },
      { root, rootMargin: "0px 0px -10% 0px" },
    );

    for (const el of pending) {
      el.classList.add("reveal-attente");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

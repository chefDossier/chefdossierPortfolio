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

    const waiting = new Set(pending);
    const reveal = (el: Element) => {
      el.classList.add("reveal-visible");
      waiting.delete(el as HTMLElement);
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
      },
      { root, rootMargin: "0px 0px -10% 0px" },
    );

    // Sécurité : un saut de défilement (touche Fin, ancre, défilement très rapide) peut faire passer un élément
    // au-dessus de l'écran sans qu'il ait jamais croisé la zone observée. On révèle alors tout élément déjà dépassé.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bottom = root.getBoundingClientRect().bottom;
        for (const el of waiting) if (el.getBoundingClientRect().top < bottom) reveal(el);
        if (waiting.size === 0) root.removeEventListener("scroll", onScroll);
      });
    };

    for (const el of pending) {
      el.classList.add("reveal-attente");
      observer.observe(el);
    }
    root.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}

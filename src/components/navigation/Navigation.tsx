"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import { SOCIALS } from "@/data/socials";

export default function Navigation() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Fermeture du menu avec la touche Échap
  useEffect(() => {
    if (!isSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSidebarOpen]);

  const navItems = [
    { name: "Projets", href: "/projects", color: "text-[#00FF66]" },
    { name: "Expertise", href: "/expertise", color: "text-[#FF0033]" },
    { name: "À Propos", href: "/about", color: "text-[#FFD700]" },
    { name: "Contact", href: "/contact", color: "text-[#0066FF]" },
  ];

  return (
    <> 
      {/* HEADER SLIM & NON-INTRUSIF */}
      <header className="sticky top-0 w-full bg-white/80 backdrop-blur-md z-[60] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white font-black text-[10px]">
                
                <Image 
                    src="/logo.png"
                    alt="Logo"
                    width={25}
                    height={25}
                />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-black tracking-widest">Mounir</span>
            </div>
          </Link>

          <button 
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={isSidebarOpen}
            className="p-2 text-black hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiMenu size={18} />
          </button>
        </div>
      </header>

      {/* SIDEBAR NOIRE */}
      <div className={`fixed inset-0 z-[100] bg-black transition-transform duration-500 ease-in-out ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="h-full max-w-7xl mx-auto flex flex-col p-6 md:p-12">
          <div className="flex justify-between items-center w-full mb-20">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Menu</span>
            <button onClick={() => setIsSidebarOpen(false)} aria-label="Fermer le menu" className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <FiX size={24} className="text-white" />
            </button>
          </div>

          <nav className="flex flex-col gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                onClick={() => setIsSidebarOpen(false)} 
                className={`text-4xl md:text-6xl font-black transition-colors ${item.color} hover:opacity-70`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Socials en blanc/gris pour contraste sur fond noir */}
          <div className="mt-auto flex flex-wrap gap-6 text-white/60">
            {SOCIALS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={name}
                className="hover:text-white transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
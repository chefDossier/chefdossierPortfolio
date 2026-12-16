import { FiClock, FiMail, FiMessageCircle } from "react-icons/fi";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT_EMAIL, CONTACT_MAILTO, SOCIALS } from "@/data/socials";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Un site ou une application à construire ? Décrivez votre projet, je vous réponds sous 48 heures.",
  path: "/contact",
});

const whatsapp = SOCIALS.find((s) => s.name === "WhatsApp");

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-black font-sans text-white selection:bg-[#0066FF]/30">
      {/* HEADER */}
      <header className="mx-auto max-w-7xl px-6 pb-24 pt-32 text-center">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 rotate-45 items-center justify-center bg-[#0066FF]">
              <div className="h-8 w-8 -rotate-45 border-l-2 border-t-2 border-black" />
            </div>
            <h1 className="text-6xl font-bold tracking-tight">Contact</h1>
          </div>
          <p className="text-[clamp(2rem,5vw,4rem)] font-light tracking-tighter text-white/90">
            Parlons de votre <span className="text-[#0066FF]">projet.</span>
          </p>
        </div>
      </header>

      <section className="border-t border-[#0066FF]/10 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-10 lg:col-span-5">
            <div className="space-y-4 border border-[#0066FF]/10 p-8">
              <FiClock size={24} className="text-[#0066FF]" aria-hidden />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0066FF]">Délai de réponse</h2>
              <p className="font-light text-white/70">Je réponds en général sous 48 heures, avec une première estimation.</p>
            </div>
            <div className="space-y-4 border border-[#0066FF]/10 p-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0066FF]">Vous préférez écrire directement ?</h2>
              <ul className="space-y-3 font-light text-white/70">
                <li>
                  <a href={CONTACT_MAILTO} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                    <FiMail size={16} aria-hidden /> {CONTACT_EMAIL}
                  </a>
                </li>
                {whatsapp && (
                  <li>
                    <a
                      href={whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 transition-colors hover:text-white"
                    >
                      <FiMessageCircle size={16} aria-hidden /> WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

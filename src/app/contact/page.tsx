import ContactForm from "@/components/contact/ContactForm";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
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
    <>
      <section className="bg-noir">
        <div className="mx-auto max-w-7xl px-5 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-6 pb-10 pt-12 md:pt-[72px]">
            <h1>
              <Eyebrow>Contact · Réponse sous 48 h</Eyebrow>
            </h1>
            <div className="flex flex-wrap gap-5 text-[15px] font-semibold">
              <a href={CONTACT_MAILTO} className="border-b-[1.5px] border-blanc/40 pb-0.5 transition-colors hover:border-blanc">
                {CONTACT_EMAIL}
              </a>
              {whatsapp && (
                <a
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-[1.5px] border-blanc/40 pb-0.5 transition-colors hover:border-blanc"
                >
                  WhatsApp ↗
                </a>
              )}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <Frise />
    </>
  );
}

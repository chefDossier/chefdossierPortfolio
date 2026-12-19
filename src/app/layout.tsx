// src/app/layout.tsx
import type { Metadata } from "next";
import { Anton, Geist } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/navigation/Footer";
import RevealObserver from "@/components/ui/RevealObserver";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/data/socials";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s — ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    url: "/",
    title: SITE.title,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};

// Données structurées « Person » (schema.org) pour les moteurs de recherche.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.fullName,
  alternateName: SITE.name,
  jobTitle: SITE.jobTitle,
  url: SITE.url,
  image: `${SITE.url}/me/portrait_framboise.jpg`,
  sameAs: SOCIALS.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Police des titres, du nom et des chiffres (toujours en majuscules). Une seule graisse, auto-hébergée.
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${anton.variable} h-full antialiased`}>
      <body className="h-full overflow-hidden bg-noir text-blanc">
        <script
          type="application/ld+json"
          // Exception justifiée à la règle « pas de dangerouslySetInnerHTML » : JSON statique issu de nos propres
          // données, avec « < » échappé pour empêcher toute fermeture prématurée de la balise <script>.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        {/* C'est <main> qui défile (body en overflow: hidden) : l'en-tête défile avec la page, comme dans les maquettes.
            « relative » : sur l'accueil, l'en-tête est en absolute par-dessus le héros et doit défiler avec lui. */}
        <main className="custom-scroll relative flex h-dvh w-full flex-col">
          <Navigation />
          <div className="flex-1">{children}</div>
          <Footer />
        </main>
        <RevealObserver />
      </body>
    </html>
  );
}
// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/navigation/Footer";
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
  image: `${SITE.url}/me.webp`,
  sameAs: SOCIALS.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="h-full overflow-hidden bg-background text-foreground">
        <script
          type="application/ld+json"
          // Exception justifiée à la règle « pas de dangerouslySetInnerHTML » : JSON statique issu de nos propres
          // données, avec « < » échappé pour empêcher toute fermeture prématurée de la balise <script>.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="relative h-[100dvh] w-full flex flex-col overflow-hidden">
          <Navigation />
          <main className="flex-1 w-full overflow-y-auto custom-scroll flex flex-col">
            <div className="flex-1">{children}</div>
            
            {/* Pied de page */}
            <Footer />
          </main>
        </div>
      </body>
    </html>
  );
}
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { pageMetadata } from "@/lib/metadata";
import { LIGHTHOUSE, LIMITS, MEASURED_AT, METHOD, PAGES, PRACTICES, SUMMARY } from "@/data/sustainability";

export const metadata = pageMetadata({
  title: "Comment ce site est construit",
  description: `Un portfolio écoconçu : ${SUMMARY.avgKo} Ko par page en moyenne, environ ${SUMMARY.avgCo2g.toLocaleString("fr-FR")} g de CO₂e par visite, zéro traceur. Mesures et méthode.`,
  path: "/ce-site",
});

const ACCENT = "#10B981";

const measuredOn = new Date(MEASURED_AT).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

const fr = (n: number) => n.toLocaleString("fr-FR");

export default function SustainabilityPage() {
  const stats = [
    { value: `${SUMMARY.avgKo} Ko`, label: "par page en moyenne", note: "La moyenne du web dépasse 2 Mo." },
    { value: `≈ ${fr(SUMMARY.avgCo2g)} g`, label: "de CO₂e par visite", note: `Soit environ ${fr(Math.round(SUMMARY.avgCo2g * 1000))} g pour 1 000 visites.` },
    { value: SUMMARY.rating, label: "note Website Carbon", note: `Plus léger que ${SUMMARY.cleanerThanPercent} % des pages testées.` },
    { value: "0", label: "traceur ou cookie", note: "Aucun outil d'analyse ni service tiers." },
  ];

  return (
    <div className="relative min-h-screen bg-black font-sans text-white selection:bg-[#10B981]/30">
      {/* HEADER */}
      <header className="mx-auto max-w-7xl px-6 pb-24 pt-32 text-center">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 rotate-45 items-center justify-center" style={{ background: ACCENT }}>
              <div className="h-8 w-8 -rotate-45 border-l-2 border-t-2 border-black" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">Ce site</h1>
          </div>
          <p className="max-w-4xl text-[clamp(2rem,5vw,4rem)] font-light tracking-tighter text-white/90">
            Sobre par <span className="text-[#10B981]">conception.</span>
          </p>
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-lg font-light leading-relaxed text-white/60">
          Je défends un numérique plus léger. Ce portfolio en est la démonstration : voici ce qu&apos;il pèse, ce qu&apos;il
          émet, et comment il a été construit.
        </p>
      </header>

      {/* CHIFFRES CLÉS */}
      <section aria-labelledby="chiffres" className="border-t border-[#10B981]/10 py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-6">
          <h2 id="chiffres" className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#10B981]">
            Mesuré en production le {measuredOn}
          </h2>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="space-y-3 border border-[#10B981]/15 p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-5xl font-bold tracking-tighter text-white">{s.value}</dd>
                <dd className="text-sm font-bold uppercase tracking-widest text-[#10B981]">{s.label}</dd>
                <dd className="text-sm font-light text-white/50">{s.note}</dd>
              </div>
            ))}
          </dl>

          {LIGHTHOUSE && (
            <ul className="grid grid-cols-2 gap-6 md:grid-cols-4" aria-label="Scores Lighthouse (mobile)">
              {[
                ["Performance", LIGHTHOUSE.performance],
                ["Accessibilité", LIGHTHOUSE.accessibility],
                ["Bonnes pratiques", LIGHTHOUSE.bestPractices],
                ["SEO", LIGHTHOUSE.seo],
              ].map(([label, score]) => (
                <li key={label} className="flex items-center gap-4 border border-[#10B981]/15 p-6">
                  <span className="text-3xl font-bold text-[#10B981]">{score}</span>
                  <span className="text-sm text-white/60">
                    {label}
                    <span className="block text-[10px] uppercase tracking-widest text-white/30">Lighthouse mobile</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* DÉTAIL PAR PAGE */}
      <section aria-labelledby="detail" className="border-t border-[#10B981]/10 py-24">
        <div className="mx-auto max-w-5xl space-y-10 px-6">
          <h2 id="detail" className="text-4xl font-bold tracking-tighter">
            Page par page.
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Poids, requêtes et émissions estimées de chaque page</caption>
              <thead>
                <tr className="border-b border-[#10B981]/20 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  <th scope="col" className="py-4 pr-4 font-bold">Page</th>
                  <th scope="col" className="py-4 pr-4 text-right font-bold">Poids</th>
                  <th scope="col" className="py-4 pr-4 text-right font-bold">Requêtes</th>
                  <th scope="col" className="py-4 text-right font-bold">CO₂e / visite</th>
                </tr>
              </thead>
              <tbody>
                {PAGES.map((p) => (
                  <tr key={p.path} className="border-b border-white/5">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <Link href={p.path} className="text-white/80 transition-colors hover:text-[#10B981]">
                        {p.label}
                      </Link>
                    </th>
                    <td className="py-4 pr-4 text-right tabular-nums text-white/70">{p.ko} Ko</td>
                    <td className="py-4 pr-4 text-right tabular-nums text-white/70">{p.requests}</td>
                    <td className="py-4 text-right tabular-nums text-white/70">{fr(p.co2g)} g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm font-light text-white/50">
            Répartition moyenne d&apos;une page : JavaScript {SUMMARY.breakdown.javascript} Ko, police {SUMMARY.breakdown.police} Ko,
            HTML {SUMMARY.breakdown.html} Ko, CSS {SUMMARY.breakdown.css} Ko, images {SUMMARY.breakdown.images} Ko. Le préchargement
            des pages liées ajoute environ {SUMMARY.prefetchKo} Ko.
          </p>
        </div>
      </section>

      {/* PRATIQUES */}
      <section aria-labelledby="pratiques" className="border-t border-[#10B981]/10 py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-6">
          <h2 id="pratiques" className="text-4xl font-bold tracking-tighter">
            Ce que j&apos;ai fait.
          </h2>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICES.map((p) => (
              <li key={p.title} className="space-y-3 border-l-2 border-[#10B981]/60 pl-6">
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-sm font-light leading-relaxed text-white/60">{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LIMITES */}
      <section aria-labelledby="limites" className="border-t border-[#10B981]/10 py-24">
        <div className="mx-auto max-w-4xl space-y-10 px-6">
          <h2 id="limites" className="text-4xl font-bold tracking-tighter">
            Ce qui reste à améliorer.
          </h2>
          <ul className="space-y-6">
            {LIMITS.map((limit) => (
              <li key={limit} className="font-light leading-relaxed text-white/70">
                — {limit}
              </li>
            ))}
          </ul>
          <details className="border border-white/10 p-6 text-sm text-white/60">
            <summary className="cursor-pointer font-bold uppercase tracking-widest text-white/80">Méthode de mesure</summary>
            <p className="mt-4 font-light leading-relaxed">{METHOD}</p>
          </details>
        </div>
      </section>

      {/* CTA */}
      <div className="border-t border-[#10B981]/10 py-32 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <p className="mb-12 text-lg leading-relaxed text-white/60">
            Vous voulez un site rapide, léger et durable ?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 border border-[#10B981] px-12 py-6 text-xs font-bold uppercase tracking-[0.3em] text-[#10B981] transition-colors duration-300 hover:bg-[#10B981] hover:text-black"
          >
            Parlons-en <FiArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

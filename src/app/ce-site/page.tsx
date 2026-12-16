import Link from "next/link";
import CtaBanner from "@/components/ui/CtaBanner";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
import OutlineText from "@/components/ui/OutlineText";
import { pageMetadata } from "@/lib/metadata";
import { LIGHTHOUSE, LIMITS, MEASURED_AT, METHOD, PAGES, PRACTICES, SUMMARY } from "@/data/sustainability";

export const metadata = pageMetadata({
  title: "Comment ce site est construit",
  description: `Un portfolio écoconçu : ${SUMMARY.avgKo} Ko par page en moyenne, environ ${SUMMARY.avgCo2g.toLocaleString("fr-FR")} g de CO₂e par visite, zéro traceur. Mesures et méthode.`,
  path: "/ce-site",
});

const measuredOn = new Date(MEASURED_AT).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const fr = (n: number) => n.toLocaleString("fr-FR");

export default function SustainabilityPage() {
  const stats = [
    { value: `${SUMMARY.avgKo} Ko`, label: "par page en moyenne", note: "La moyenne du web dépasse 2 Mo." },
    { value: `≈ ${fr(SUMMARY.avgCo2g)} g`, unitLower: true, label: "de CO₂e par visite", note: `Soit environ ${fr(Math.round(SUMMARY.avgCo2g * 1000))} g pour 1 000 visites.` },
    { value: SUMMARY.rating, label: "note Website Carbon", note: `Plus léger que ${SUMMARY.cleanerThanPercent} % des pages testées.` },
    { value: "0", label: "traceur ou cookie", note: "Aucun outil d'analyse ni service tiers." },
  ];
  const scores = LIGHTHOUSE
    ? [
        { label: "Performance", value: LIGHTHOUSE.performance },
        { label: "Accessibilité", value: LIGHTHOUSE.accessibility },
        { label: "Bonnes pratiques", value: LIGHTHOUSE.bestPractices },
        { label: "SEO", value: LIGHTHOUSE.seo },
      ]
    : [];

  return (
    <>
      {/* ---------- EN-TÊTE (noir) ---------- */}
      <section className="relative overflow-hidden bg-noir">
        <OutlineText className="-bottom-[10%] -right-[2%] hidden text-[clamp(160px,24vw,340px)] md:block">{SUMMARY.rating}</OutlineText>
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-12 md:pb-[96px] md:pt-24">
          <div className="flex max-w-[880px] flex-col gap-[22px]">
            <Eyebrow>Ce site · Mesuré en production le {measuredOn}</Eyebrow>
            <h1 className="titre-display text-[clamp(64px,10vw,150px)] leading-[0.95]">
              Sobre par <span className="text-framboise">conception.</span>
            </h1>
            <p className="max-w-[640px] text-[17px] leading-relaxed text-texte-noir-2 md:text-[clamp(18px,1.6vw,22px)]">
              Je défends un numérique plus léger. Ce portfolio en est la démonstration : voici ce qu&apos;il pèse, ce qu&apos;il
              émet, et comment il a été construit.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- CHIFFRES CLÉS (biscuit) ---------- */}
      <section aria-label="Chiffres clés" className="surface-claire bg-biscuit text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 md:px-12 md:py-16">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <dt className="order-2 text-[13px] font-bold md:text-[15px]">{s.label}</dt>
                {/* « g » reste en minuscule : un « G » majuscule signifierait « giga ». */}
                <dd className={`titre-display order-1 text-[44px] leading-none md:text-[64px] ${"unitLower" in s ? "normal-case" : ""}`}>{s.value}</dd>
                <dd className="order-3 text-[13px] text-texte-blanc-2 md:text-sm">{s.note}</dd>
              </div>
            ))}
          </dl>
          {scores.length > 0 && (
            <ul aria-label="Scores Lighthouse (mobile)" className="flex flex-wrap gap-3 border-t border-noir/20 pt-8">
              {scores.map((s) => (
                <li key={s.label} className="flex items-center gap-3 rounded-full bg-noir py-2 pl-2 pr-5 text-blanc">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-framboise font-display text-lg">{s.value}</span>
                  <span className="text-sm font-semibold">{s.label}</span>
                </li>
              ))}
              <li className="self-center text-[13px] text-texte-blanc-2">Lighthouse · mobile</li>
            </ul>
          )}
        </div>
      </section>

      <Frise />

      {/* ---------- PAGE PAR PAGE + PRATIQUES (blanc) ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:px-12 md:py-[clamp(64px,8vw,112px)]">
          <h2 data-reveal className="titre-display text-[clamp(40px,5vw,72px)]">
            Page par page
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-noir/[0.18] text-left text-[15px]">
              <caption className="sr-only">Poids, requêtes et émissions estimées de chaque page</caption>
              <thead>
                <tr className="bg-noir text-[13px] uppercase tracking-[1.5px] text-blanc">
                  <th scope="col" className="px-4 py-3 font-bold">Page</th>
                  <th scope="col" className="px-4 py-3 text-right font-bold">Poids</th>
                  <th scope="col" className="px-4 py-3 text-right font-bold">Requêtes</th>
                  <th scope="col" className="px-4 py-3 text-right font-bold">CO₂e / visite</th>
                </tr>
              </thead>
              <tbody>
                {PAGES.map((p, i) => {
                  const border = i < PAGES.length - 1 ? "border-b border-noir/[0.12]" : "";
                  return (
                    <tr key={p.path}>
                      <th scope="row" className={`px-4 py-3 font-semibold ${border}`}>
                        <Link href={p.path} className="underline-offset-4 hover:text-framboise hover:underline">
                          {p.label}
                        </Link>
                      </th>
                      <td className={`px-4 py-3 text-right tabular-nums ${border}`}>{p.ko} Ko</td>
                      <td className={`px-4 py-3 text-right tabular-nums ${border}`}>{p.requests}</td>
                      <td className={`px-4 py-3 text-right tabular-nums ${border}`}>{fr(p.co2g)} g</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="max-w-[860px] text-[15px] text-texte-blanc-2">
            Répartition moyenne d&apos;une page : JavaScript {SUMMARY.breakdown.javascript} Ko, polices {SUMMARY.breakdown.police} Ko, HTML{" "}
            {SUMMARY.breakdown.html} Ko, CSS {SUMMARY.breakdown.css} Ko, images {SUMMARY.breakdown.images} Ko. Le préchargement des
            pages liées ajoute environ {SUMMARY.prefetchKo} Ko.
          </p>

          <h2 data-reveal className="titre-display pt-10 text-[clamp(40px,5vw,72px)]">
            Ce que j&apos;ai fait
          </h2>
          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICES.map((p) => (
              <li key={p.title} className="flex gap-4 border-t border-noir/15 py-6">
                <span aria-hidden className="mt-1.5 h-3 w-3 shrink-0 rotate-45 bg-framboise" />
                <span className="flex flex-col gap-2">
                  <span className="text-lg font-bold">{p.title}</span>
                  <span className="text-[15px] leading-relaxed text-texte-blanc-2">{p.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- LIMITES + MÉTHODE (noir) ---------- */}
      <section className="bg-noir">
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-5 pt-[clamp(64px,8vw,112px)] md:px-12">
          <h2 data-reveal className="titre-display text-[clamp(40px,5vw,72px)] leading-[1.12]">
            Ce qui reste à améliorer
          </h2>
          <ul className="flex flex-col gap-5">
            {LIMITS.map((limit) => (
              <li key={limit} className="flex gap-4 leading-relaxed text-texte-noir-2">
                <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 bg-framboise" />
                {limit}
              </li>
            ))}
          </ul>
          <details className="rounded-2xl border border-blanc/15 p-6 text-[15px] text-texte-noir-2">
            <summary className="cursor-pointer text-[13px] font-bold uppercase tracking-[2.5px] text-blanc">Méthode de mesure</summary>
            <p className="mt-4 leading-relaxed">{METHOD}</p>
          </details>
        </div>
      </section>

      <CtaBanner line1="Un site léger" line2="et durable ?" buttonLabel="Parlons-en" />
    </>
  );
}

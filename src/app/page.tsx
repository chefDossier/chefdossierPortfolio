import Image from "next/image";
import Link from "next/link";
import BrowserFrame from "@/components/ui/BrowserFrame";
import ButtonLink from "@/components/ui/ButtonLink";
import CtaBanner from "@/components/ui/CtaBanner";
import Eyebrow from "@/components/ui/Eyebrow";
import Frise from "@/components/ui/Frise";
import OutlineText from "@/components/ui/OutlineText";
import PhoneFrame from "@/components/ui/PhoneFrame";
import RoundBadge from "@/components/ui/RoundBadge";
import { TechPills } from "@/components/ui/TechPill";
import { APP_PROJECTS, CLIENT_PROJECTS, PROJECTS, getProject, keyStackOf, type Project } from "@/data/projects";
import { SOCIALS } from "@/data/socials";
import { LIGHTHOUSE, SUMMARY } from "@/data/sustainability";

/** Réalisations clients mises en avant sur l'accueil (slugs de src/data/projects.ts). */
const HOME_CLIENT_SLUGS = ["be-bright", "divine-care", "sidess"];

const featuredApp = APP_PROJECTS[0];
const homeClients = HOME_CLIENT_SLUGS.map(getProject).filter((p): p is Project => p !== undefined);
const heroSocials = SOCIALS.filter((s) => s.short);

export default function Home() {
  const stats = [
    { value: String(PROJECTS.length), label: `projets livrés, dont ${APP_PROJECTS.length} application${APP_PROJECTS.length > 1 ? "s" : ""}` },
    { value: `${SUMMARY.avgKo} Ko`, label: "par page sur ce site" },
    { value: SUMMARY.rating, label: "note d'empreinte carbone" },
    // Score Lighthouse s'il a été relevé sur la version en ligne, sinon un autre chiffre vrai.
    LIGHTHOUSE
      ? { value: String(LIGHTHOUSE.performance), label: "score de performance mobile" }
      : { value: "0", label: "traceur ou cookie sur ce site" },
  ];

  return (
    <>
      {/* ---------- HÉROS ---------- */}
      <section className="relative overflow-hidden bg-noir">
        <OutlineText className="-bottom-[6%] -left-[2%] hidden text-[clamp(160px,26vw,380px)] md:block">BÂTIR</OutlineText>
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-6 md:px-12 md:pb-[72px] md:pt-14">
          <div className="flex flex-wrap items-end gap-[clamp(24px,4vw,56px)]">
            {/* Réseaux (desktop) + portrait en arche */}
            <div className="relative flex min-w-0 flex-[1_1_380px] gap-7">
              <ul aria-label="Réseaux" className="hidden flex-col gap-[22px] pt-10 text-[13px] font-semibold tracking-[2px] text-texte-noir-3 md:flex">
                {heroSocials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="transition-colors hover:text-blanc">
                      {s.short}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="relative min-w-0 flex-1">
                <div className="relative aspect-[4/4.4] max-h-[620px] w-full overflow-hidden rounded-[180px_180px_20px_20px] bg-framboise md:aspect-[4/5] md:rounded-[240px_240px_24px_24px]">
                  <Image
                    src="/me/portrait_framboise.jpg"
                    alt="Portrait de Mounir"
                    fill
                    priority
                    quality={60}
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 560px, 360px"
                    className="object-cover object-[50%_30%]"
                  />
                </div>
                <RoundBadge
                  id="hero"
                  className="absolute -bottom-5 -right-1.5 w-24 md:-right-9 md:bottom-12 md:w-[150px]"
                />
              </div>
            </div>

            {/* Identité */}
            <div className="entree flex min-w-0 flex-[1.3_1_520px] flex-col gap-[22px] pb-3">
              <Eyebrow>Développeur full-stack · Entrepreneur</Eyebrow>
              <h1 className="flex flex-col gap-1.5">
                <span className="text-[17px] font-medium tracking-[1px] text-texte-noir-2 md:text-[clamp(18px,1.8vw,24px)]">
                  Mountessou Nsangou
                </span>
                <span className="titre-display text-[clamp(96px,13vw,200px)] leading-[0.85] text-framboise">Mounir</span>
              </h1>
              <p className="max-w-[560px] text-[17px] leading-[1.5] text-texte-noir-2 md:text-[clamp(18px,1.6vw,22px)]">
                Je transforme des idées en produits concrets, rapides et qui tiennent la route. Depuis Douala, pour ceux qui
                construisent l&apos;Afrique de demain.
              </p>
              <div className="flex flex-col gap-3 pt-1.5 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/projects" variant="light">
                  Voir mes réalisations
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" arrow="none">
                  Parlons de votre projet
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Frise />

      {/* ---------- 01 — MANIFESTE ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start gap-12 px-5 py-14 md:px-12 md:py-[clamp(72px,9vw,128px)]">
          <Eyebrow tone="light" className="shrink-0 md:pt-3.5">
            01 — Manifeste
          </Eyebrow>
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-7">
            <p data-reveal className="titre-display text-[clamp(40px,5.4vw,76px)] leading-[1]">
              Je ne livre pas des sites. Je construis des outils <span className="text-framboise">qui tiennent la route.</span>
            </p>
            <p className="max-w-[640px] text-[17px] leading-relaxed text-texte-blanc-2 md:text-[19px]">
              Du premier croquis à la mise en production, je conçois des applications et des sites légers, solides et pensés
              pour leurs utilisateurs. Ce portfolio lui-même pèse environ {SUMMARY.avgKo} Ko par page.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 02 — APPLICATION ---------- */}
      {featuredApp && (
        <section className="relative overflow-hidden bg-noir">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-14 px-5 py-14 md:px-12 md:py-[clamp(72px,9vw,120px)]">
            <div className="relative min-w-0 flex-[1.2_1_520px] md:py-10">
              <svg aria-hidden viewBox="0 0 600 420" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full md:block">
                <circle cx="520" cy="70" r="46" fill="none" stroke="var(--color-framboise)" strokeWidth="10" />
                <rect x="30" y="330" width="44" height="44" fill="#fff" transform="rotate(45 52 352)" />
                <circle cx="560" cy="360" r="14" fill="var(--color-biscuit)" />
                <rect x="470" y="250" width="22" height="22" fill="var(--color-framboise)" transform="rotate(45 481 261)" />
              </svg>
              {featuredApp.image && (
                <Link href={`/projects/${featuredApp.slug}`} aria-label={`Étude de cas ${featuredApp.name}`} className="soulever relative block md:mr-[8%]">
                  <BrowserFrame src={featuredApp.image} alt={`Aperçu de ${featuredApp.name}`} sizes="(min-width: 1024px) 576px, (min-width: 640px) 560px, 360px" />
                </Link>
              )}
              {/* Capture mobile : le cadre ne s'affiche que lorsqu'elle existera. */}
              <PhoneFrame alt={`${featuredApp.name} sur mobile`} className="soulever absolute bottom-0 right-[2%] w-[26%] min-w-[120px]" />
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
              <Eyebrow>02 — L&apos;application que je développe</Eyebrow>
              <h2 data-reveal className="titre-display text-[56px] leading-[0.95] md:text-[clamp(56px,6vw,88px)]">
                {featuredApp.name}
              </h2>
              <p className="text-base leading-relaxed text-texte-noir-2 md:text-lg">
                Une plateforme de repas faits maison qui relie cuisiniers amateurs, clients et livreurs : portefeuille intégré,
                commandes, livraisons et notifications en temps réel.
              </p>
              <TechPills items={keyStackOf(featuredApp)} />
              <ButtonLink href={`/projects/${featuredApp.slug}`} className="self-start">
                Lire l&apos;étude de cas
              </ButtonLink>
            </div>
          </div>
        </section>
      )}

      {/* ---------- 03 — RÉALISATIONS CLIENTS ---------- */}
      <section className="surface-claire bg-blanc text-noir">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:px-12 md:py-[clamp(72px,9vw,120px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-3.5">
              <Eyebrow tone="light">03 — Ils m&apos;ont fait confiance</Eyebrow>
              <h2 data-reveal className="titre-display text-[clamp(40px,5vw,72px)] leading-[1.12]">
                {CLIENT_PROJECTS.length} sites livrés pour des écoles, ONG et entreprises
              </h2>
            </div>
            <Link href="/projects" className="border-b-2 border-noir pb-1 font-semibold">
              Toutes les réalisations →
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeClients.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="soulever flex flex-col gap-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-biscuit-clair">
                    {p.image && (
                      <Image src={p.image} alt={`Aperçu du site ${p.name}`} fill quality={60} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw" className="object-cover object-top" />
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xl font-bold">{p.name}</span>
                    <span className="text-right text-[13px] text-texte-blanc-2">{p.sector}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- CHIFFRES (biscuit) ---------- */}
      <section className="surface-claire bg-biscuit text-noir">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-7 px-5 py-10 md:grid-cols-4 md:gap-8 md:px-12 md:py-14">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1.5">
              <dt className="text-[13px] font-semibold md:text-[15px]">{s.label}</dt>
              <dd className="titre-display text-[44px] leading-none md:text-[64px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- 04 — APPEL FINAL ---------- */}
      <CtaBanner eyebrow="04 — Et maintenant ?" line1="Construisons" line2="la suite." layout="stack" size="xl" />
    </>
  );
}

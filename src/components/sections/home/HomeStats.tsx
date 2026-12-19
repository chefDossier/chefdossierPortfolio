import { APP_PROJECTS, PROJECTS } from "@/data/projects";
import { LIGHTHOUSE, SUMMARY } from "@/data/sustainability";

/** Chiffres clés (bandeau biscuit), tous calculés depuis les données. */
const STATS = [
  { value: String(PROJECTS.length), label: `projets livrés, dont ${APP_PROJECTS.length} application${APP_PROJECTS.length > 1 ? "s" : ""}` },
  { value: `${SUMMARY.avgKo} Ko`, label: "par page sur ce site" },
  { value: SUMMARY.rating, label: "note d'empreinte carbone" },
  // Score Lighthouse s'il a été relevé sur la version en ligne, sinon un autre chiffre vrai.
  LIGHTHOUSE
    ? { value: String(LIGHTHOUSE.performance), label: "score de performance mobile" }
    : { value: "0", label: "traceur ou cookie sur ce site" },
];

export default function HomeStats() {
  return (
    <section className="surface-claire bg-biscuit text-noir">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-7 px-5 py-10 md:px-12 md:py-16 lg:grid-cols-4 lg:gap-0">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="flex flex-col-reverse gap-2 lg:border-r lg:border-noir/18 lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
          >
            <dt className="text-[13px] font-semibold md:text-[15px]">{s.label}</dt>
            <dd className="titre-display text-[44px] leading-none md:text-[clamp(64px,6vw,88px)]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

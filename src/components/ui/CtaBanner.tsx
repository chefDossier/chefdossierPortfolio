import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";

type Props = {
  /** Première ligne (blanche). */
  line1: string;
  /** Seconde ligne (framboise). */
  line2: string;
  eyebrow?: string;
  buttonLabel?: string;
  href?: string;
  /** "stack" : texte puis bouton dessous ; "row" : texte et bouton sur une ligne (desktop). */
  layout?: "stack" | "row";
  /** "xl" : titre plus grand (accueil). */
  size?: "lg" | "xl";
};

/** Appel final en grand (Anton) sur fond noir, avec bouton framboise. */
export default function CtaBanner({
  line1,
  line2,
  eyebrow,
  buttonLabel = "Démarrer un projet",
  href = "/contact",
  layout = "row",
  size = "lg",
}: Props) {
  return (
    <section className="bg-noir">
      <div
        className={`mx-auto flex max-w-7xl gap-8 px-5 pb-14 pt-[clamp(80px,9vw,128px)] md:px-12 ${
          layout === "row" ? "flex-wrap items-end justify-between" : "flex-col items-start"
        }`}
      >
        <div className="flex flex-col gap-8">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <p data-reveal className={`titre-display leading-[0.95] ${size === "xl" ? "text-[clamp(64px,10vw,150px)]" : "text-[clamp(52px,7vw,104px)]"}`}>
            {line1}
            <br />
            <span className="text-framboise">{line2}</span>
          </p>
        </div>
        <ButtonLink href={href} size="lg">
          {buttonLabel}
        </ButtonLink>
      </div>
    </section>
  );
}

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

type Variant = "primary" | "light" | "outline" | "dark" | "biscuit" | "outline-biscuit";

const VARIANTS: Record<Variant, string> = {
  // Framboise, texte blanc : action principale.
  primary: "bg-framboise text-blanc hover:bg-[#b0003a]",
  // Blanc, texte noir : sur fond noir.
  light: "bg-blanc text-noir hover:bg-texte-noir-2",
  // Contour blanc 40 % : action secondaire sur fond noir.
  outline: "border-[1.5px] border-blanc/40 text-blanc hover:border-blanc",
  // Noir, texte blanc : action principale sur fond clair quand la framboise est déjà très présente.
  dark: "bg-noir text-blanc hover:bg-noir-2",
  // Biscuit, texte noir : action principale sur fond framboise.
  biscuit: "bg-biscuit text-noir hover:bg-biscuit-clair",
  // Contour biscuit-clair 50 % : action secondaire sur fond framboise.
  "outline-biscuit": "border-[1.5px] border-biscuit-clair/50 text-biscuit-clair hover:border-biscuit-clair",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Flèche après le texte : → (interne), ↗ (externe, nouvel onglet) ou aucune. */
  arrow?: "right" | "external" | "none";
  size?: "md" | "lg";
  className?: string;
};

/** Bouton pilule (lien). Les liens http(s) s'ouvrent dans un nouvel onglet. */
export default function ButtonLink({ href, children, variant = "primary", arrow = "right", size = "md", className = "" }: Props) {
  const external = href.startsWith("http");
  const classes = `inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors ${
    size === "lg" ? "px-7.5 py-4.5 text-[17px]" : "px-6.5 py-4 text-base"
  } ${VARIANTS[variant]} ${className}`;
  const icon =
    arrow === "right" ? <FiArrowRight aria-hidden size={18} /> : arrow === "external" ? <FiArrowUpRight aria-hidden size={18} /> : null;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children} {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children} {icon}
    </Link>
  );
}

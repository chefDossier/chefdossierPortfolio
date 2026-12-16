import Link from "next/link";

/** Logo provisoire : losange framboise + « MOUNIR » en Anton. */
export default function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const small = size === "sm";
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Mounir, retour à l'accueil">
      <span aria-hidden className={`block rotate-45 bg-framboise ${small ? "h-3.5 w-3.5" : "h-[18px] w-[18px]"}`} />
      <span className={`font-display tracking-[1px] ${small ? "text-[22px]" : "text-[26px]"}`}>MOUNIR</span>
    </Link>
  );
}

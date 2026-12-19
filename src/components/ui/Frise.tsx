type Props = {
  /** diamonds : losanges framboise (passage noir → blanc) · teeth : dents framboise-nuit (passage framboise → blanc). */
  variant?: "diamonds" | "teeth";
  className?: string;
};

/** Frise décorative placée entre deux sections. */
export default function Frise({ variant = "diamonds", className = "" }: Props) {
  return <div aria-hidden data-reveal className={`frise ${variant === "teeth" ? "frise-dents" : ""} ${className}`} />;
}

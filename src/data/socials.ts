import type { IconType } from "react-icons";
import { FiGithub, FiLinkedin, FiInstagram, FiMessageCircle, FiMail } from "react-icons/fi";
import { FaFacebook, FaTiktok, FaXTwitter } from "react-icons/fa6";

export const CONTACT_EMAIL = "mmounirmohamed22@gmail.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export type Social = {
  name: string;
  href: string;
  icon: IconType;
  /** Abréviation affichée dans la colonne verticale du héros (accueil), si le réseau y figure. */
  short?: string;
};

// Source unique des liens sociaux : utilisée par Navigation et Footer.
export const SOCIALS: readonly Social[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mo-mounir-70a836300", icon: FiLinkedin, short: "IN" },
  { name: "GitHub", href: "https://github.com/chefDossier", icon: FiGithub, short: "GH" },
  { name: "Instagram", href: "https://www.instagram.com/momounirchefdoss", icon: FiInstagram, short: "IG" },
  { name: "X", href: "https://x.com/MounirKx", icon: FaXTwitter },
  { name: "WhatsApp", href: "https://wa.me/237692854104", icon: FiMessageCircle, short: "WA" },
  { name: "TikTok", href: "https://www.tiktok.com/@lifedesigne", icon: FaTiktok },
  { name: "Facebook", href: "https://www.facebook.com/mounir.chefdossier", icon: FaFacebook },
  { name: "Email", href: CONTACT_MAILTO, icon: FiMail },
];

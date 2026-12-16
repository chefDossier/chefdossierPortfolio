import type { IconType } from "react-icons";
import { FiGithub, FiLinkedin, FiInstagram, FiMessageCircle, FiMail } from "react-icons/fi";
import { FaFacebook, FaTiktok, FaXTwitter } from "react-icons/fa6";

export const CONTACT_EMAIL = "mmounirmohamed22@gmail.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export type Social = {
  name: string;
  href: string;
  icon: IconType;
};

// Source unique des liens sociaux : utilisée par Navigation et Footer.
export const SOCIALS: readonly Social[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mo-mounir-70a836300", icon: FiLinkedin },
  { name: "GitHub", href: "https://github.com/chefDossier", icon: FiGithub },
  { name: "Instagram", href: "https://www.instagram.com/momounirchefdoss", icon: FiInstagram },
  { name: "X", href: "https://x.com/MounirKx", icon: FaXTwitter },
  { name: "WhatsApp", href: "https://wa.me/237692854104", icon: FiMessageCircle },
  { name: "TikTok", href: "https://www.tiktok.com/@lifedesigne", icon: FaTiktok },
  { name: "Facebook", href: "https://www.facebook.com/mounir.chefdossier", icon: FaFacebook },
  { name: "Email", href: CONTACT_MAILTO, icon: FiMail },
];

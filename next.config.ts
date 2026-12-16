import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Tailles intermédiaires 480 et 576 px : sans elles, une image affichée à ~460 px est servie en 640 px (≈ 2× plus lourde).
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480, 576],
    // Qualités autorisées (liste obligatoire depuis Next 16). 60 pour les captures d'écran et portraits, 75 par défaut.
    qualities: [60, 75],
  },
};

export default nextConfig;

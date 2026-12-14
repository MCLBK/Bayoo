import type { NextConfig } from "next";

/**
 * Export statique : le site est entièrement pré-généré (aucun serveur requis).
 * Déployable tel quel sur Vercel, Netlify, GitHub Pages ou tout hébergement statique.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

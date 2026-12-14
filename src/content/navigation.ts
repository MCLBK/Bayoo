/**
 * NAVIGATION — une seule source pour la barre, le menu plein écran et le pied de page.
 * Les numéros sont identiques partout.
 */
export const navigation = [
  { n: "01", href: "/artiste/", label: "L'artiste", en: "The Artist" },
  { n: "02", href: "/parcours/", label: "Le parcours", en: "The Journey" },
  { n: "03", href: "/musique/", label: "La musique", en: "The Music" },
  { n: "04", href: "/shogun-in-lagos/", label: "Shogun in Lagos", en: "Latest Album" },
  { n: "05", href: "/titres/", label: "Titres & histoires", en: "Tracks & Stories" },
  { n: "06", href: "/connexions/", label: "Connexions", en: "Collaborations" },
  { n: "07", href: "/scene/", label: "Sur scène", en: "On Stage" },
  { n: "08", href: "/distinctions/", label: "Distinctions", en: "Awards" },
  { n: "09", href: "/impact/", label: "Impact", en: "Numbers" },
  { n: "10", href: "/galerie/", label: "Galerie", en: "Gallery" },
  { n: "11", href: "/actus/", label: "Actualités", en: "News" },
  { n: "12", href: "/heritage/", label: "Héritage", en: "The Legacy" },
] as const;

/** Raccourcis visibles dans la barre fixe (ordinateur) */
export const primaryNav = ["/musique/", "/shogun-in-lagos/", "/parcours/", "/scene/", "/actus/"];

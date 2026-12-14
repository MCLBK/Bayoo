/**
 * IDENTITÉ & TEXTES ÉDITORIAUX GÉNÉRAUX
 */
export const artist = {
  name: "Didi B",
  fullName: "Bassa Zéréhoué Diyilem",
  born: "1992-04-03",
  bornLabel: "3 avril 1992",
  birthplace: "Abidjan, Côte d'Ivoire",
  roles: ["Rappeur", "Chanteur", "Compositeur"],
  /** Phrase d'ouverture (texte original du site) */
  tagline: "D'Abidjan à Lagos, la construction d'un trône.",
  intro:
    "Il y a eu la couronne, puis l'armure, puis le shogun. Depuis plus de quinze ans, Didi B écrit l'une des trajectoires les plus marquantes du rap ivoirien — de Kiff No Beat aux stades, d'Abidjan au reste du continent.",
  identity: [
    { label: "Nom", value: "Bassa Zéréhoué Diyilem" },
    { label: "Naissance", value: "3 avril 1992, Abidjan" },
    { label: "Groupe", value: "Kiff No Beat (2009)" },
    { label: "Premier projet solo", value: "Mojo Trône, Vol. 1 (2013)" },
    { label: "Labels", value: "Universal Music Africa · Repat Agency" },
  ],
  links: {
    youtube: "https://www.youtube.com/@DidiBKiffnobeatTV",
    deezer: "https://www.deezer.com/artist/6412878",
    appleMusic: "https://music.apple.com/ci/artist/didi-b/549549219",
    audiomack: "https://audiomack.com/didib",
    spotify: "https://open.spotify.com/search/Didi%20B",
  },
};

/**
 * THE LEGACY — lecture éditoriale, présentée comme telle.
 * Chaque pilier s'appuie sur des faits sourcés ; aucune déclaration n'est prêtée à l'artiste.
 */
export const legacy = {
  intro:
    "Mesurer un héritage en cours d'écriture demande de la prudence. Ce qui suit n'est pas un verdict : c'est une lecture, appuyée sur des faits, de ce que le parcours de Didi B a déjà déplacé.",
  pillars: [
    {
      number: "I",
      title: "Le groupe comme école",
      text:
        "Avec Kiff No Beat, Didi B appartient à la génération qui a structuré le rap ivoirien moderne : albums, mixtapes, prix nationaux, puis en 2017 une signature en major — une première pour un groupe de rap du pays.",
      sources: ["wiki-knb", "wiki-en"],
    },
    {
      number: "II",
      title: "Le rap ivoirien certifié",
      text:
        "En mai 2025, History (Mojotrône II) obtient un disque de diamant, présenté comme le premier du rap ivoirien. Une étape qui donne au genre une mesure commerciale, au-delà de sa popularité.",
      sources: ["wiki-fr", "wiki-en"],
    },
    {
      number: "III",
      title: "Le stade",
      text:
        "Le 3 mai 2025, plus de 30 000 personnes au stade Félix-Houphouët-Boigny, à guichets fermés. La presse y voit une première pour un artiste urbain ivoirien en tête d'affiche, quarante ans après Alpha Blondy.",
      sources: ["abidjannet-fhb", "fratmat-fhb", "connectionivoirienne-fhb"],
    },
    {
      number: "IV",
      title: "Le continent",
      text:
        "AFRIMA à Dakar, Kundé d'Or à Ouagadougou, TRACE Awards à Kigali et Zanzibar, AFRIMMA à Dallas, puis un album entier pensé avec la scène de Lagos : la reconnaissance de Didi B s'est construite bien au-delà des frontières ivoiriennes.",
      sources: ["aljazeera-afrima", "afriquesur7-kunde", "afriquesur7-trace2023", "bizcommunity-trace2025", "beninwebtv-afrimma2026"],
    },
  ],
  outro:
    "La suite reste à écrire. Ce site sera mis à jour au fil des sorties, des scènes et des distinctions.",
};

export const site = {
  name: "DIDI B — The Experience",
  shortName: "Didi B",
  description:
    "Une expérience éditoriale consacrée à Didi B : son parcours, de Kiff No Beat à SHOGUN IN LAGOS, sa discographie, ses scènes et ses distinctions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bayo-conspiration.vercel.app",
  disclaimer:
    "Site non officiel · Projet éditorial. Les marques, pochettes et clips appartiennent à leurs ayants droit.",
  lastUpdate: "2026-12-14",
};

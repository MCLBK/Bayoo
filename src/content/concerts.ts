import type { Concert } from "./types";

/**
 * CONCERTS
 * Les dates futures apparaissent automatiquement dans « À venir » (comparaison avec la
 * date du jour au moment de la génération du site). N'ajouter une date à venir qu'après
 * confirmation officielle (artiste, salle ou billetterie officielle), avec le lien `tickets`.
 */
export const concerts: Concert[] = [
  {
    date: "2026-11-08",
    venue: "New Afrika Shrine",
    city: "Lagos",
    country: "Nigeria",
    title: "Lancement de SHOGUN IN LAGOS",
    description:
      "Deux jours après la sortie de l'album, Didi B le présente dans le lieu fondé en hommage à Fela Kuti. Il s'y produit seul en scène : les artistes nigérians de l'album ne sont pas de la soirée.",
    highlight: true,
    status: "verified",
    sources: ["zapping-shrine"],
  },
  {
    date: "2026-08-26",
    venue: "L'Olympia de Montréal",
    city: "Montréal",
    country: "Canada",
    status: "to-confirm",
    sources: ["ticketsales"],
    note: "Une seule source (agrégateur de billetterie).",
  },
  {
    date: "2026-04-19",
    venue: "Zénith Paris – La Villette",
    city: "Paris",
    country: "France",
    description: "Deux ans après l'Olympia, Didi B investit l'une des plus grandes salles de la capitale.",
    highlight: true,
    status: "verified",
    sources: ["bandsintown"],
  },
  {
    date: "2025-10-31",
    venue: "WeLoveEya — Esplanade des Amazones",
    city: "Cotonou",
    country: "Bénin",
    photo: "cotonou-2025",
    status: "verified",
    sources: ["commons"],
  },
  {
    date: "2025-05-03",
    venue: "Stade Félix-Houphouët-Boigny",
    city: "Abidjan",
    country: "Côte d'Ivoire",
    title: "Le Félicia",
    description:
      "Plus de 30 000 spectateurs, guichets fermés. La presse le présente comme le premier artiste urbain ivoirien à remplir le stade en tête d'affiche — et rappelle qu'Alpha Blondy, quarante ans plus tôt, avait réussi un concert payant à guichets fermés dans la même enceinte. Alpha Blondy est l'invité de « THE TOP », sur GENIUS.",
    highlight: true,
    status: "verified",
    sources: ["abidjannet-fhb", "fratmat-fhb", "connectionivoirienne-fhb", "africanews-genius"],
  },
  {
    date: "2024-02-15",
    venue: "L'Olympia",
    city: "Paris",
    country: "France",
    description: "Le concert annoncé par l'EP Before Olympia, sur la scène du boulevard des Capucines.",
    highlight: true,
    status: "verified",
    sources: ["olympia", "fratmat-olympia"],
  },
  {
    date: "2023-04-28",
    venue: "FEMUA 15 — Festival des musiques urbaines d'Anoumabo",
    city: "Abidjan",
    country: "Côte d'Ivoire",
    photo: "femua-scene-large",
    status: "verified",
    sources: ["commons"],
  },
  {
    date: "2023-02-04",
    venue: "Élysée Montmartre",
    city: "Paris",
    country: "France",
    description: "Son premier concert solo en France.",
    status: "verified",
    sources: ["wiki-en", "wiki-fr"],
  },
  {
    date: "2022-08-27",
    venue: "Palais de la Culture",
    city: "Abidjan",
    country: "Côte d'Ivoire",
    status: "verified",
    sources: ["wiki-en", "wiki-fr"],
  },
  {
    date: "2022-05-27",
    venue: "Palais de la Culture",
    city: "Abidjan",
    country: "Côte d'Ivoire",
    description: "Premier grand concert de l'ère History.",
    status: "verified",
    sources: ["wiki-en", "wiki-fr"],
  },
];

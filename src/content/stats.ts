import type { Stat } from "./types";

/**
 * CHIFFRES EXTERNES — chaque valeur est datée (asOf) et sourcée.
 * Les compteurs internes (projets, certifications, distinctions, invités…) sont
 * calculés automatiquement à partir des autres fichiers de contenu (voir lib/content.ts).
 * Mettre à jour : modifier value + asOf, ajouter la source si elle change.
 */
export const stats: Stat[] = [
  {
    id: "fhb",
    value: 30000,
    prefix: "+",
    label: "spectateurs au stade Félix-Houphouët-Boigny",
    detail: "Concert du 3 mai 2025 à Abidjan, à guichets fermés.",
    asOf: "2025-05-04",
    status: "verified",
    sources: ["abidjannet-fhb", "africanews-genius"],
  },
  {
    id: "en-haut-views",
    value: 44.6,
    suffix: " M",
    label: "vues pour le clip « En Haut »",
    detail: "Clip officiel sur la chaîne YouTube de Didi B.",
    asOf: "2026-12-14",
    status: "verified",
    sources: ["youtube-didib"],
  },
  {
    id: "boomplay-2024",
    value: 87,
    suffix: " M",
    label: "écoutes sur Boomplay en 2024",
    detail: "Artiste ivoirien le plus écouté de la plateforme sur l'année 2024.",
    asOf: "2024-12-31",
    status: "verified",
    sources: ["yop-boomplay2024"],
  },
  {
    id: "deezer-fans",
    value: 83010,
    label: "abonnés sur Deezer",
    detail: "Profil artiste officiel.",
    asOf: "2026-12-14",
    status: "verified",
    sources: ["deezer-api"],
  },
  {
    id: "history-streams",
    value: 50,
    prefix: "+",
    suffix: " M",
    label: "streams pour History (Mojotrône II)",
    detail: "Chiffre cité par Wikipédia sans source primaire.",
    asOf: "2025",
    status: "to-confirm",
    sources: ["wiki-en"],
  },
];

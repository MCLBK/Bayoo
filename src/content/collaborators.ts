import type { Collaborator } from "./types";

/**
 * COLLABORATIONS
 * Les titres partagés avec chaque artiste sont déduits AUTOMATIQUEMENT des tracklists
 * (releases.ts) : il suffit d'ajouter un invité à un titre pour qu'il apparaisse ici.
 * Ce fichier sert à classer les artistes (pays / région) et à ajouter des collaborations
 * hors discographie de Didi B (extraTitles), par exemple un couplet sur le titre d'un autre artiste.
 * Un artiste invité absent de cette liste apparaît dans « Autres connexions ».
 */
export const collaborators: Collaborator[] = [
  // Côte d'Ivoire
  { name: "Alpha Blondy", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  { name: "Black K", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified", sources: ["wiki-knb"] },
  { name: "Tamsir", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  { name: "Jr La Mélo", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  { name: "Josey", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  { name: "Doupi Papillon", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  { name: "Sindika", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  { name: "Team Paiya", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified", sources: ["pulse-afrima2025"] },
  { name: "Ameka Zrai", country: "Côte d'Ivoire", region: "cote-divoire", status: "verified" },
  {
    name: "Paulo Chakal",
    country: "Côte d'Ivoire",
    region: "cote-divoire",
    status: "verified",
    extraTitles: [{ title: "Y'a Dieu dedans", year: 2023 }],
  },
  {
    name: "Elow'n",
    country: "Côte d'Ivoire",
    region: "cote-divoire",
    status: "verified",
    sources: ["wiki-knb"],
    extraTitles: [{ title: "Dosez — Revolution feat. Elow'n & Didi B", year: 2022 }],
  },

  // Afrique
  { name: "Davido", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Phyno", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Zlatan", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Chley", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Khaid", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Young Jonn", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Qing Madi", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Mavo", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Naira Marley", country: "Nigeria", region: "afrique", status: "verified" },
  { name: "Zinoleesky", country: "Nigeria", region: "afrique", status: "verified" },
  {
    name: "Pheelz",
    country: "Nigeria",
    region: "afrique",
    status: "verified",
    extraTitles: [{ title: "All Night Long", year: 2026 }],
  },
  { name: "King Promise", country: "Ghana", region: "afrique", status: "verified" },
  { name: "Focalistic", country: "Afrique du Sud", region: "afrique", status: "verified" },

  // International
  { name: "Tayc", country: "France", region: "international", status: "verified" },
  { name: "MHD", country: "France", region: "international", status: "verified" },
  { name: "SDM", country: "France", region: "international", status: "verified" },
  { name: "Leto", country: "France", region: "international", status: "verified" },
  { name: "NSG", country: "Royaume-Uni", region: "international", status: "verified" },
  {
    name: "Harley",
    status: "verified",
    extraTitles: [{ title: "T'malade", year: 2023 }],
  },
];

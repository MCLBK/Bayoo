import { deezerAlbum, dz, youtube } from "./cdn";
import type { Story } from "./types";

/**
 * TRACKS & STORIES — une sélection de morceaux-repères, racontés en quelques lignes.
 * Aucun extrait de paroles : uniquement le contexte, les faits, et un lien d'écoute.
 */
export const stories: Story[] = [
  {
    slug: "party",
    title: "PARTY",
    releaseSlug: "shogun-in-lagos",
    year: 2026,
    feat: ["Davido"],
    cover: dz("ecd43553e330f8709dd0d98790dd0219", 500),
    video: "5YsDbyY-UYU",
    marker: "+3,9 M de vues en neuf jours",
    text:
      "La rencontre la plus attendue de SHOGUN IN LAGOS. Dévoilé la veille de l'album, « PARTY » assume la différence entre les deux voix plutôt que de la gommer, selon DancehallMag. Le clip officiel est publié début décembre sur la chaîne de Didi B.",
    links: { deezer: deezerAlbum(1132773231), youtube: youtube("5YsDbyY-UYU") },
    status: "verified",
    sources: ["youtube-didib", "dancehallmag-party"],
  },
  {
    slug: "je-m-appelle",
    title: "JE M'APPELLE",
    releaseSlug: "shogun-in-lagos",
    year: 2026,
    feat: ["Zlatan", "Chley"],
    cover: dz("cf5be7d69890c1485b6982bc28e1346c", 500),
    video: "CDRZnWCGPY4",
    marker: "Premier single de l'ère Shogun",
    text:
      "Avril 2026 : sept mois avant l'album, Didi B ouvre le chapitre nigérian avec Zlatan et Chley. Le titre ouvre la série de collaborations nigérianes qui composera l'album.",
    links: { deezer: deezerAlbum(1128033051), youtube: youtube("CDRZnWCGPY4") },
    status: "verified",
    sources: ["deezer-api", "youtube-didib"],
  },
  {
    slug: "juventus",
    title: "Juventus",
    releaseSlug: "juventus-nueva-era",
    year: 2025,
    feat: ["Sindika"],
    cover: dz("38bab7969f12506e0f30c2d7d33465b2", 500),
    video: "7avPSwnQdxk",
    marker: "Ouverture de Juventus Nueva Era",
    text:
      "Le titre qui donne son nom au projet de novembre 2025, partagé avec Sindika. La complicité se prolonge : les deux artistes se retrouvent sur « Rodela », puis sur SKELELU en décembre 2026.",
    links: { deezer: deezerAlbum(842459852), youtube: youtube("7avPSwnQdxk") },
    status: "verified",
    sources: ["deezer-api", "youtube-didib"],
  },
  {
    slug: "padre-veli",
    title: "Padré Veli",
    releaseSlug: "diyilem-bazarhoff-genius",
    year: 2025,
    cover: dz("9f217fbedd2a5f415834082886314bf1", 500),
    video: "8yQv8iXGg5o",
    marker: "AFRIMA 2025 · Best African Rapper/Lyricist",
    text:
      "D'abord un freestyle — « PADRÉ VELI / VODOO » —, puis « BAZARHOFF II : LE PADRÉ VÉLI » sur GENIUS. C'est ce titre qui vaut à Didi B le prix du meilleur parolier africain aux AFRIMA 2025.",
    links: { deezer: deezerAlbum(761565621), youtube: youtube("8yQv8iXGg5o") },
    status: "verified",
    sources: ["pulse-afrima2025", "youtube-didib"],
  },
  {
    slug: "the-top",
    title: "THE TOP",
    releaseSlug: "diyilem-bazarhoff-genius",
    year: 2025,
    feat: ["Alpha Blondy"],
    cover: dz("9f217fbedd2a5f415834082886314bf1", 500),
    marker: "Deux générations",
    text:
      "GENIUS s'ouvre sur une rencontre entre deux époques de la musique ivoirienne. Un mois plus tard, Didi B remplit le stade Félix-Houphouët-Boigny, quarante ans après le concert historique d'Alpha Blondy dans la même enceinte.",
    links: { deezer: deezerAlbum(761565621) },
    status: "verified",
    sources: ["deezer-api", "fratmat-fhb"],
  },
  {
    slug: "shogun",
    title: "Shogun",
    releaseSlug: "shogun",
    year: 2023,
    cover: dz("fe6ff0940f18b38691e6189b754fdb2d", 500),
    video: "cXnZDCD4OV0",
    marker: "Le mot avant l'album",
    text:
      "En mars 2023, un single et un clip titré « SHOGÜN / 将軍 ». Trois ans et demi plus tard, le mot revient en tête d'affiche d'un album entier, cette fois accolé à Lagos.",
    links: { deezer: deezerAlbum(416557537), youtube: youtube("cXnZDCD4OV0") },
    status: "verified",
    sources: ["deezer-api", "youtube-didib"],
  },
  {
    slug: "en-haut",
    title: "En Haut",
    releaseSlug: "en-haut",
    year: 2022,
    feat: ["Tamsir", "Jr La Mélo"],
    cover: dz("fbf0eae26d11a7dd95cb7cfc36199226", 500),
    video: "e0K3OjNHTtA",
    marker: "+44 M de vues",
    text:
      "Publié en août 2022, quelques mois après History, « En Haut », partagé avec Tamsir et Jr La Mélo, devient l'un des plus grands succès de Didi B : son clip dépasse aujourd'hui les 44 millions de vues.",
    links: { deezer: deezerAlbum(347731367), youtube: youtube("e0K3OjNHTtA") },
    status: "verified",
    sources: ["deezer-api", "youtube-didib"],
  },
  {
    slug: "tala",
    title: "Tala",
    releaseSlug: "history-mojotrone-ii",
    year: 2022,
    cover: dz("58ed24b25daaa953e3124147650d634f", 500),
    video: "VHI2QPzlThk",
    marker: "AFRIMA · Chanson de l'année",
    text:
      "Extrait de History (Mojotrône II), « Tala » est sacré Chanson de l'année aux All Africa Music Awards, à Dakar, en janvier 2023. Une reconnaissance continentale pour un titre porté par le rap ivoirien.",
    links: { deezer: deezerAlbum(322538237), youtube: youtube("VHI2QPzlThk") },
    status: "verified",
    sources: ["aljazeera-afrima", "wiki-en"],
  },
  {
    slug: "arafat",
    title: "Arafat",
    releaseSlug: "history-mojotrone-ii",
    year: 2022,
    cover: dz("c0b9fba3fd02d7ebc233baf846f75b4c", 500),
    video: "WyxI-5TUJDU",
    marker: "Hommage",
    text:
      "Un titre-hommage à DJ Arafat, figure du coupé-décalé disparue en 2019, que Didi B présente comme une « idole de jeunesse ». Le clip est publié sous le titre « Arafat Level 2.0 ».",
    links: { deezer: deezerAlbum(318262817), youtube: youtube("WyxI-5TUJDU") },
    status: "verified",
    sources: ["beninwebtv-arafat", "youtube-didib"],
  },
];

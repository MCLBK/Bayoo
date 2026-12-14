import { dz } from "./cdn";
import type { NewsItem } from "./types";

/**
 * ACTUALITÉS — l'ordre est calculé automatiquement (date décroissante) :
 * la publication la plus récente est mise en avant sur l'accueil et en tête de /actus.
 */
export const news: NewsItem[] = [
  {
    slug: "skelelu",
    date: "2026-12-12",
    category: "Collaboration",
    title: "SKELELU : Didi B rejoint Ameka Zrai, TRK, Sindika et Team Paiya",
    excerpt:
      "Le single d'Ameka Zrai, porté par cinq voix ivoiriennes, est disponible sur les plateformes et en clip sur YouTube.",
    body: [
      "Annoncé fin novembre, SKELELU est sorti le 12 décembre 2026 sous le label Diby Production, distribué par Virgin Music Africa. Le titre est crédité à Ameka Zrai, Didi B et TRK, avec Sindika et Team Paiya en invités.",
      "Team Paiya, récompensé aux AFRIMA 2025 dans la catégorie Best African Duo/Group, avait partagé cette édition avec Didi B, sacré Best African Rapper/Lyricist.",
    ],
    image: { type: "cover", src: dz("58954cde784865dfcff284adc54838e6"), alt: "Pochette du single SKELELU" },
    link: { label: "Voir la sortie", href: "/musique/skelelu/" },
    status: "verified",
    sources: ["deezer-api", "apple-skelelu", "yt-skelelu", "pulse-afrima2025"],
  },
  {
    slug: "party-clip-davido",
    date: "2026-12-05",
    category: "Clip",
    title: "« PARTY » avec Davido : le clip est en ligne",
    excerpt: "Le titre phare de SHOGUN IN LAGOS dévoile son clip officiel, un mois après la sortie de l'album.",
    body: [
      "Révélé la veille de la sortie de l'album, « PARTY » réunit Didi B et Davido. Le clip officiel est publié début décembre sur la chaîne de Didi B.",
    ],
    image: { type: "cover", src: dz("ecd43553e330f8709dd0d98790dd0219"), alt: "Pochette de SHOGUN IN LAGOS" },
    link: { label: "Regarder le clip", href: "https://www.youtube.com/watch?v=5YsDbyY-UYU" },
    status: "verified",
    sources: ["youtube-didib", "dancehallmag-party"],
  },
  {
    slug: "adios-clip",
    date: "2026-12-02",
    category: "Clip",
    title: "« ADIOS » avec Qing Madi, en images",
    excerpt: "Nouveau clip extrait de SHOGUN IN LAGOS, après « JE M'APPELLE », « JURU » et « MALADE ».",
    link: { label: "Regarder le clip", href: "https://www.youtube.com/watch?v=G5LOMysC75s" },
    image: { type: "cover", src: dz("ecd43553e330f8709dd0d98790dd0219"), alt: "Pochette de SHOGUN IN LAGOS" },
    status: "verified",
    sources: ["youtube-didib"],
  },
  {
    slug: "new-afrika-shrine",
    date: "2026-11-08",
    category: "Concert",
    title: "SHOGUN IN LAGOS présenté au New Afrika Shrine",
    excerpt: "Deux jours après la sortie, Didi B défend l'album seul en scène dans le lieu emblématique de Lagos.",
    image: { type: "photo", src: "femua-bras-leve", alt: "Didi B sur scène, bras levé (photo d'archive, FEMUA 2023)" },
    status: "verified",
    sources: ["zapping-shrine"],
  },
  {
    slug: "shogun-in-lagos-sortie",
    date: "2026-11-06",
    category: "Sortie",
    title: "SHOGUN IN LAGOS est disponible",
    excerpt:
      "23 titres, avec Davido, Tayc, Phyno, Zlatan, Chley, Khaid, Qing Madi, Focalistic, King Promise, NSG, Young Jonn, Mavo, 6uff et Saraï.",
    image: { type: "cover", src: dz("ecd43553e330f8709dd0d98790dd0219"), alt: "Pochette de SHOGUN IN LAGOS" },
    link: { label: "Découvrir l'album", href: "/shogun-in-lagos/" },
    status: "verified",
    sources: ["deezer-api", "voxtrendy-shogun"],
  },
  {
    slug: "afrimma-2026",
    date: "2026-09-12",
    category: "Distinction",
    title: "AFRIMMA 2026 : le prix du public francophone pour Didi B",
    excerpt:
      "À Dallas, il remporte le Francophone Viewers Choice Award. Nommé en Best Male West Africa, il voit le trophée revenir à Ruger.",
    link: { label: "Toutes les distinctions", href: "/distinctions/" },
    status: "verified",
    sources: ["beninwebtv-afrimma2026", "linfodrome-afrimma2026"],
  },
  {
    slug: "juru-tayc",
    date: "2026-09-25",
    category: "Sortie",
    title: "« JURU » avec Tayc",
    excerpt: "Nouveau single extrait du futur SHOGUN IN LAGOS, accompagné d'un clip officiel.",
    image: { type: "cover", src: dz("40afe2d6decc02b545bd763702540189"), alt: "Pochette du single JURU" },
    link: { label: "Regarder le clip", href: "https://www.youtube.com/watch?v=oJpfbw2uQAc" },
    status: "verified",
    sources: ["deezer-api", "youtube-didib"],
  },
  {
    slug: "zenith-paris-2026",
    date: "2026-04-19",
    category: "Concert",
    title: "Didi B au Zénith Paris – La Villette",
    excerpt: "Deux ans après l'Olympia, nouvelle étape dans la capitale française.",
    image: { type: "photo", src: "femua-scene-large", alt: "Didi B sur une grande scène (photo d'archive, FEMUA 2023)" },
    status: "verified",
    sources: ["bandsintown"],
  },
  {
    slug: "primud-2026",
    date: "2026-10",
    category: "Annonce",
    title: "Didi B décline sa nomination aux PRIMUD 2026",
    excerpt: "L'artiste, plusieurs fois Primud d'Or, a choisi de ne pas concourir cette année.",
    status: "to-confirm",
    sources: ["linfodrome-primud2026"],
    note: "Date exacte de l'annonce à confirmer.",
  },
];

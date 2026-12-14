import { deezerAlbum, dz } from "./cdn";
import type { Release } from "./types";

/**
 * SHOGUN IN LAGOS — la route vers l'album : singles publiés avant la sortie
 * (dates et visuels : catalogue Deezer). Sert aussi de galerie « visuels de campagne ».
 */
export const shogunRoad: Release[] = [
  { slug: "je-m-appelle", title: "JE M'APPELLE", format: "single", date: "2026-04-03", cover: dz("cf5be7d69890c1485b6982bc28e1346c"), tint: "#D5803D", tracks: [{ title: "JE M'APPELLE", feat: ["Zlatan", "Chley"], video: "CDRZnWCGPY4" }], links: { deezer: deezerAlbum(1128033051) }, status: "verified", sources: ["deezer-api"] },
  { slug: "fire-in-your-eyes", title: "FIRE IN YOUR EYES", format: "single", date: "2026-04-20", cover: dz("8b1dd99c321788bebb4a1238c035aa52"), tint: "#D5803D", tracks: [{ title: "FIRE IN YOUR EYES", feat: ["Mavo"] }], links: { deezer: deezerAlbum(1128033171) }, status: "verified", sources: ["deezer-api"] },
  { slug: "raba", title: "RABA", format: "single", date: "2026-05-15", cover: dz("04859464aa876f9f49aa045da3b37f7c"), tint: "#D5803D", tracks: [{ title: "RABA", feat: ["Young Jonn"] }], links: { deezer: deezerAlbum(1128033121) }, status: "verified", sources: ["deezer-api"] },
  { slug: "igbo", title: "IGBO", format: "single", date: "2026-06-12", cover: dz("0a804ec5ddc8db38049d173bcb612364"), tint: "#D5803D", tracks: [{ title: "IGBO" }], links: { deezer: deezerAlbum(1000434781) }, status: "verified", sources: ["deezer-api"] },
  { slug: "gaou-la", title: "GAOU LA", format: "single", date: "2026-08-21", cover: dz("bd6bec8305c4bf6f5ed47be6f0ee6242"), tint: "#D5803D", tracks: [{ title: "GAOU LA", feat: ["6uff"], video: "_EgvWOVlJ5E" }], links: { deezer: deezerAlbum(1050813292) }, status: "verified", sources: ["deezer-api"] },
  { slug: "juru", title: "JURU", format: "single", date: "2026-09-25", cover: dz("40afe2d6decc02b545bd763702540189"), tint: "#D5803D", tracks: [{ title: "JURU", feat: ["Tayc"], video: "oJpfbw2uQAc" }], links: { deezer: deezerAlbum(1078476872) }, status: "verified", sources: ["deezer-api"] },
  { slug: "malade", title: "MALADE", format: "single", date: "2026-10-28", cover: dz("a94e4df6d345f1d592031347759ddd1b"), tint: "#D5803D", tracks: [{ title: "MALADE", feat: ["Khaid"], video: "v2p1IwUcYp0" }], links: { deezer: deezerAlbum(1128035891) }, status: "verified", sources: ["deezer-api"] },
];

/** Repères éditoriaux de l'ère, affichés sur la page dédiée. */
export const shogunMoments = [
  { date: "2026-06", label: "Juin 2026", text: "« 4am in Lekki Freestyle #ShoguninLagos » : le hashtag de l'album apparaît pour la première fois sur la chaîne de Didi B.", sources: ["youtube-didib"] },
  { date: "2026-11-05", label: "5 novembre 2026", text: "Veille de la sortie : PARTY (avec Davido), ADIOS, HUM HUM, HOLIDAY et FASHION NOVA sont dévoilés.", sources: ["deezer-api"] },
  { date: "2026-11-06", label: "6 novembre 2026", text: "Sortie de SHOGUN IN LAGOS : 23 titres, REPAT Agency / Sony Music Entertainment.", sources: ["deezer-api", "voxtrendy-shogun"] },
  { date: "2026-11-08", label: "8 novembre 2026", text: "Didi B présente l'album sur la scène du New Afrika Shrine, à Lagos.", sources: ["zapping-shrine"] },
  { date: "2026-12", label: "Décembre 2026", text: "Les clips de « ADIOS » avec Qing Madi puis de « PARTY » avec Davido sont publiés.", sources: ["youtube-didib", "dancehallmag-party"] },
];

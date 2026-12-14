import generated from "./data/photos.generated.json";
import type { Photo, Video } from "./types";

/**
 * PHOTOGRAPHIES
 * Fichiers et crédits : générés par scripts/process_photos.py (photos.generated.json).
 * Ici : description éditoriale (texte alternatif, légende, point focal pour le recadrage).
 * Toutes les photographies actuelles proviennent de Wikimedia Commons (CC BY-SA).
 * Pour ajouter des photos fournies par l'équipe de l'artiste : voir README › Médias.
 */
const FEMUA = "FEMUA 15 · Abidjan · 28 avril 2023";

export const photos: Photo[] = [
  { id: "femua-portrait-nb", alt: "Didi B en noir et blanc, de profil, lunettes de soleil, sur la scène du FEMUA", caption: "Sur la scène du FEMUA", focus: "50% 30%", tags: ["portrait", "live"], event: FEMUA },
  { id: "femua-micro-nb", alt: "Didi B chante au micro, en noir et blanc, devant des faisceaux de lumière", caption: "Faisceaux", focus: "40% 40%", tags: ["live"], event: FEMUA },
  { id: "femua-bras-leve", alt: "Didi B lève le bras vers le public, dans la pénombre de la scène", caption: "Le salut", focus: "55% 35%", tags: ["live", "portrait"], event: FEMUA },
  { id: "femua-bleu", alt: "Didi B, micro levé, sous une lumière bleue", caption: "Bleu nuit", focus: "45% 30%", tags: ["live"], event: FEMUA },
  { id: "femua-crew", alt: "Didi B entouré de son équipe sur scène, lumières bleues", caption: "L'équipe", focus: "50% 40%", tags: ["live", "coulisses"], event: FEMUA },
  { id: "femua-magenta", alt: "Didi B chante sous des lumières magenta et jaunes", caption: "Incandescence", focus: "40% 35%", tags: ["live"], event: FEMUA },
  { id: "femua-salut", alt: "Didi B fait un signe de la main, micro en main, devant des projecteurs", caption: "Signe", focus: "50% 30%", tags: ["live"], event: FEMUA },
  { id: "femua-gros-plan", alt: "Gros plan de Didi B chantant, lunettes noires", caption: "Gros plan", focus: "50% 35%", tags: ["live", "portrait"], event: FEMUA },
  { id: "femua-rouge", alt: "Didi B chante dans une lumière rouge et orangée", caption: "Rouge", focus: "50% 35%", tags: ["live"], event: FEMUA },
  { id: "femua-or", alt: "Didi B au micro, baigné de lumière dorée", caption: "Or", focus: "45% 35%", tags: ["live"], event: FEMUA },
  { id: "femua-scene-large", alt: "Vue large de la scène du FEMUA, Didi B bras levé sous les lumières rouges", caption: "La grande scène", focus: "45% 50%", tags: ["live"], event: FEMUA },
  { id: "femua-orchestre", alt: "Didi B et ses musiciens sur la scène du FEMUA, lumière rouge", caption: "Avec l'orchestre", focus: "55% 55%", tags: ["live"], event: FEMUA },
  { id: "femua-foule", alt: "La scène du FEMUA vue depuis le public, projecteurs blancs", caption: "Depuis la foule", focus: "50% 50%", tags: ["live"], event: FEMUA },
  { id: "femua-faisceaux", alt: "Didi B, bras tendu, au centre de faisceaux colorés", caption: "Lumières", focus: "50% 45%", tags: ["live"], event: FEMUA },
  { id: "femua-final", alt: "Didi B chante, veste claire, lumières rouges et vertes en arrière-plan", caption: "Final", focus: "40% 35%", tags: ["live"], event: FEMUA },
  { id: "femua-ouverture-01", alt: "Portrait de Didi B assis, t-shirt beige, lors de la cérémonie d'ouverture du FEMUA", caption: "Cérémonie d'ouverture", focus: "50% 25%", tags: ["portrait", "editorial"], event: "FEMUA 15 · Abidjan · 25 avril 2023" },
  { id: "femua-ouverture-02", alt: "Didi B assis, lunettes de soleil, lors de la cérémonie d'ouverture du FEMUA", caption: "Cérémonie d'ouverture", focus: "50% 25%", tags: ["portrait", "editorial"], event: "FEMUA 15 · Abidjan · 25 avril 2023" },
  { id: "cotonou-2025", alt: "Didi B sur scène à Cotonou, en veste claire, dans l'obscurité", caption: "Cotonou", focus: "50% 40%", tags: ["live"], event: "WeLoveEya · Cotonou · 31 octobre 2025" },
];

export interface PhotoFile {
  width: number;
  height: number;
  widths: number[];
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  date: string;
}

export const photoFiles = generated as Record<string, PhotoFile>;

/**
 * CLIPS — vidéos publiées sur les chaînes officielles (Didi B ou artiste principal).
 * Les vidéos ne sont chargées qu'au clic (façade légère, aucune lecture automatique).
 */
export const videos: Video[] = [
  { id: "5YsDbyY-UYU", title: "PARTY (feat. Davido)", kind: "clip", date: "2026-12-05", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib", "dancehallmag-party"] },
  { id: "G5LOMysC75s", title: "ADIOS (feat. Qing Madi)", kind: "clip", date: "2026-12-02", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib"] },
  { id: "0u84doPEkLc", title: "SKELELU — Ameka Zrai, Didi B, TRK, Sindika, Team Paiya", kind: "clip", date: "2026-12-12", releaseSlug: "skelelu", channel: "Ameka Zrai", status: "verified", sources: ["yt-skelelu"] },
  { id: "v2p1IwUcYp0", title: "MALADE (feat. Khaid)", kind: "clip", date: "2026-11", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib"] },
  { id: "oJpfbw2uQAc", title: "JURU (feat. Tayc)", kind: "clip", date: "2026-10", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib"] },
  { id: "_EgvWOVlJ5E", title: "GAOU LA (feat. 6uff)", kind: "visualizer", date: "2026-09", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib"] },
  { id: "CDRZnWCGPY4", title: "JE M'APPELLE (feat. Zlatan & Chley)", kind: "clip", date: "2026-04", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib"] },
  { id: "Jui49Jthu2Q", title: "4am in Lekki Freestyle #ShoguninLagos", kind: "freestyle", date: "2026-06", releaseSlug: "shogun-in-lagos", status: "verified", sources: ["youtube-didib"] },
  { id: "7avPSwnQdxk", title: "Juventus (feat. Sindika)", kind: "clip", date: "2025-11", releaseSlug: "juventus-nueva-era", status: "verified", sources: ["youtube-didib"] },
  { id: "2HxJ1R8_xV4", title: "FATÚMATA (feat. Naira Marley)", kind: "clip", date: "2025", releaseSlug: "diyilem-bazarhoff-genius", status: "verified", sources: ["youtube-didib"] },
  { id: "wLdtn45riSc", title: "Good Vibes (feat. Zinoleesky)", kind: "visualizer", date: "2025-03", releaseSlug: "diyilem-bazarhoff-genius", status: "verified", sources: ["youtube-didib"] },
  { id: "ESVsB0QLe74", title: "Holiday Season", kind: "clip", date: "2025-02", releaseSlug: "diyilem-bazarhoff-genius", status: "verified", sources: ["youtube-didib"] },
  { id: "8yQv8iXGg5o", title: "PADRÉ VELI / VODOO FREESTYLE (QULTUR 1)", kind: "freestyle", date: "2025", releaseSlug: "diyilem-bazarhoff-genius", status: "verified", sources: ["youtube-didib"] },
  { id: "3madRVVh00I", title: "DX3 (feat. MHD)", kind: "clip", date: "2024-12", releaseSlug: "dx3", status: "verified", sources: ["youtube-didib"] },
  { id: "U71b1i0s2qo", title: "3023 / Revenge", kind: "clip", date: "2023-11", releaseSlug: "3023", status: "verified", sources: ["youtube-didib"] },
  { id: "cXnZDCD4OV0", title: "SHOGÜN / 将軍", kind: "clip", date: "2023-03", releaseSlug: "shogun", status: "verified", sources: ["youtube-didib"] },
  { id: "e0K3OjNHTtA", title: "En Haut (feat. Jr La Mélo & Tamsir)", kind: "clip", date: "2022-08", releaseSlug: "en-haut", status: "verified", sources: ["youtube-didib"] },
  { id: "VHI2QPzlThk", title: "Tala", kind: "clip", date: "2022", releaseSlug: "history-mojotrone-ii", status: "verified", sources: ["youtube-didib"] },
  { id: "Lx8Nw9mjEWU", title: "History", kind: "clip", date: "2022", releaseSlug: "history-mojotrone-ii", status: "verified", sources: ["youtube-didib"] },
  { id: "WyxI-5TUJDU", title: "Arafat Level 2.0", kind: "clip", date: "2022", releaseSlug: "history-mojotrone-ii", status: "verified", sources: ["youtube-didib"] },
];

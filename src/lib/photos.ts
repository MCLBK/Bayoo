import { photoFiles } from "@/content/media";

export const photoSrc = (id: string, w: 640 | 1280 | 1920 = 1280) => `/media/photos/${id}-${w}.webp`;

export const photoSrcSet = (id: string) =>
  (photoFiles[id]?.widths ?? [640, 1280, 1920]).map((w) => `/media/photos/${id}-${w}.webp ${w}w`).join(", ");

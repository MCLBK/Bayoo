/**
 * Pochettes officielles servies par le CDN public de Deezer.
 * Les pochettes restent la propriété de leurs ayants droit ; elles sont affichées
 * à des fins éditoriales et d'identification des œuvres.
 * Pour utiliser un fichier local à la place : remplacer dz("…") par "/media/covers/xxx.jpg".
 */
export const dz = (hash: string, size: 250 | 500 | 1000 = 1000) =>
  `https://cdn-images.dzcdn.net/images/cover/${hash}/${size}x${size}-000000-80-0-0.jpg`;

/** Re-dimensionne une URL de pochette Deezer (sans effet sur les autres URL). */
export const coverAt = (url: string, size: 250 | 500 | 1000) =>
  url.replace(/\/\d+x\d+-000000-80-0-0\.jpg$/, `/${size}x${size}-000000-80-0-0.jpg`);

export const deezerAlbum = (id: number | string) => `https://www.deezer.com/album/${id}`;
export const youtube = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const spotifySearch = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;

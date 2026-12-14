/**
 * Modèle de données du site.
 *
 * Toute information affichée provient de src/content/*. Les composants ne contiennent
 * aucun contenu éditorial en dur : pour ajouter un album, une actualité, une récompense…
 * il suffit d'ajouter un objet dans le fichier correspondant.
 *
 * Statut de vérification (obligatoire sur chaque entrée) :
 *  - "verified"     : confirmé par au moins une source fiable (listée dans `sources`).
 *  - "to-confirm"   : information trouvée mais contradictoire ou mal sourcée.
 *  - "to-complete"  : emplacement prévu, contenu à fournir.
 * Seules les entrées "verified" sont publiées. Pour prévisualiser les autres :
 *   NEXT_PUBLIC_SHOW_DRAFTS=1 npm run dev
 */

export type Status = "verified" | "to-confirm" | "to-complete";

/** Clé d'une source déclarée dans src/content/sources.ts */
export type SourceKey = string;

export interface Source {
  label: string;
  url: string;
  /** Date de consultation (AAAA-MM-JJ) */
  accessed: string;
}

export interface Entry {
  status: Status;
  sources?: SourceKey[];
  /** Note interne de vérification (jamais affichée en production) */
  note?: string;
}

/** Date ISO (AAAA-MM-JJ), ou AAAA-MM / AAAA quand la précision n'est pas connue */
export type ISODate = string;

export type ReleaseFormat = "album" | "ep" | "mixtape" | "single" | "deluxe";

export type Platform =
  | "deezer"
  | "appleMusic"
  | "spotify"
  | "youtube"
  | "audiomack"
  | "boomplay";

export type PlatformLinks = Partial<Record<Platform, string>>;

export interface Track {
  title: string;
  /** Durée en secondes */
  duration?: number;
  /** Artistes invités (noms tels qu'ils apparaissent dans les crédits) */
  feat?: string[];
  /** Identifiant YouTube du clip officiel s'il existe */
  video?: string;
  /** Titre présent uniquement dans l'édition deluxe */
  bonus?: boolean;
}

export interface Release extends Entry {
  slug: string;
  title: string;
  /** Artiste principal tel que crédité (« Didi B » par défaut) */
  credit?: string;
  format: ReleaseFormat;
  date: ISODate;
  label?: string;
  cover?: string;
  /** Teinte de l'ère, extraite de la pochette (utilisée pour la page projet et la timeline) */
  tint: string;
  /** Résumé éditorial (factuel) */
  summary?: string;
  /** Paragraphes éditoriaux complémentaires */
  body?: string[];
  tracks?: Track[];
  links?: PlatformLinks;
  /** Clé d'une ère (voir eras dans timeline.ts) */
  era?: string;
  /** Mise en avant particulière (ex. SHOGUN IN LAGOS) */
  flagship?: boolean;
  /** Projet d'un autre artiste sur lequel Didi B est invité */
  appearance?: boolean;
  certifications?: Certification[];
}

export interface Certification extends Entry {
  level: "Or" | "Platine" | "Diamant";
  body: string;
  date: ISODate;
}

export type Region = "cote-divoire" | "afrique" | "international";

export interface Collaborator extends Entry {
  name: string;
  /** Pays d'origine — laisser vide tant qu'il n'est pas vérifié */
  country?: string;
  /** Sans région vérifiée, l'artiste apparaît dans « Autres connexions » */
  region?: Region;
  /** Lien vers le profil officiel de l'artiste */
  url?: string;
  /** Titres ajoutés manuellement (en plus de ceux déduits automatiquement des tracklists) */
  extraTitles?: { title: string; year: number; releaseSlug?: string }[];
}

export type AwardResult = "win" | "nomination" | "declined";

export interface Award extends Entry {
  ceremony: string;
  edition: string;
  date: ISODate;
  place?: string;
  category: string;
  /** Œuvre récompensée, le cas échéant */
  work?: string;
  result: AwardResult;
}

export interface Concert extends Entry {
  date: ISODate;
  venue: string;
  city: string;
  country: string;
  title?: string;
  description?: string;
  photo?: string;
  /** Lien billetterie (dates à venir uniquement) */
  tickets?: string;
  highlight?: boolean;
}

export interface Photo {
  id: string;
  alt: string;
  caption: string;
  /** Point focal CSS (object-position) pour le recadrage mobile */
  focus?: string;
  tags: ("portrait" | "live" | "coulisses" | "editorial")[];
  event?: string;
}

export interface Video extends Entry {
  id: string;
  title: string;
  kind: "clip" | "visualizer" | "audio" | "freestyle" | "live";
  date: ISODate;
  releaseSlug?: string;
  channel?: string;
}

export interface NewsItem extends Entry {
  slug: string;
  date: ISODate;
  category: "Sortie" | "Clip" | "Concert" | "Distinction" | "Annonce" | "Collaboration";
  title: string;
  excerpt: string;
  body?: string[];
  image?: { type: "cover" | "photo"; src: string; alt: string };
  link?: { label: string; href: string };
}

export interface Stat extends Entry {
  id: string;
  value: number;
  /** Format d'affichage : suffixe, préfixe… */
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  /** Date de relevé */
  asOf: ISODate;
}

export interface TimelineEntry extends Entry {
  date: ISODate;
  /** Libellé de date affiché (ex. « Avril 2013 ») */
  dateLabel?: string;
  title: string;
  text: string;
  era: string;
  releaseSlug?: string;
  photo?: string;
  cover?: string;
  href?: string;
}

export interface Era {
  id: string;
  name: string;
  years: string;
  tint: string;
}

export interface BioChapter extends Entry {
  id: string;
  number: string;
  kicker: string;
  title: string;
  /** Mot du titre à mettre en italique éditorial */
  accent?: string;
  years: string;
  paragraphs: string[];
  photo?: string;
  quote?: Quote;
}

export interface Quote extends Entry {
  text: string;
  author: string;
  context: string;
}

export interface Story extends Entry {
  slug: string;
  title: string;
  releaseSlug: string;
  year: number;
  feat?: string[];
  cover: string;
  video?: string;
  links?: PlatformLinks;
  text: string;
  /** Repère factuel mis en exergue */
  marker?: string;
}

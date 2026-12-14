import type { BioChapter, Quote } from "./types";

/**
 * BIOGRAPHIE — récit en chapitres.
 * Règle : chaque phrase repose sur une information sourcée. Les citations sont
 * reproduites telles que rapportées par la source, avec leur contexte.
 * La vie privée de l'artiste n'est pas abordée au-delà de son parcours public.
 */
export const bio: BioChapter[] = [
  {
    id: "origines",
    number: "01",
    kicker: "Les origines",
    title: "Né sur une scène",
    accent: "scène",
    years: "1992 — 2005",
    photo: "femua-ouverture-01",
    paragraphs: [
      "Bassa Zéréhoué Diyilem naît le 3 avril 1992 à Abidjan, au village Ki-Yi. Son père, Abou Bassa Bomou, est pianiste, acteur et arrangeur ; sa mère, Péhoula Zéréhoué, danseuse et chorégraphe.",
      "La scène n'est pas une découverte, c'est un environnement. À trois ans, il apparaît dans un clip de Meiway ; à dix, il tient le rôle principal d'un clip de Paul Madys et participe à une série télévisée produite par l'UNICEF.",
    ],
    status: "verified",
    sources: ["wiki-en", "wiki-fr"],
  },
  {
    id: "premieres-experiences",
    number: "02",
    kicker: "Premières expériences",
    title: "L'écran avant le micro",
    accent: "écran",
    years: "2006",
    paragraphs: [
      "En 2006, il est le héros des Frères Kadogo, film de Joseph Muganga distingué au FESPACO et à Vues d'Afrique. L'adolescent connaît déjà le cadre, la lumière, le public.",
    ],
    status: "verified",
    sources: ["wiki-en", "wiki-fr"],
  },
  {
    id: "kiff-no-beat",
    number: "03",
    kicker: "Kiff No Beat",
    title: "Une bande, un son",
    accent: "son",
    years: "2009 — 2021",
    photo: "femua-crew",
    paragraphs: [
      "En 2009, Didi B, Black K et Elow'n s'associent au duo Jekboyz — Joochar et Eljay. Kiff No Beat remporte en 2010 le concours rap de Faya Flow TV, publie Cadeau de Noël en 2011 et est désigné révélation de l'année.",
      "Suivent la mixtape Jackson Five (2012), l'album Pétards d'ados (2014), deux titres de meilleur groupe rap aux Awards de la musique ivoirienne, puis, en 2017, une signature chez Universal Music Africa — une première pour un groupe de rap ivoirien. Made in Bled (2018) et Blédard Is the New Fresh (2019) prolongent l'aventure.",
    ],
    status: "verified",
    sources: ["wiki-knb", "wiki-en"],
  },
  {
    id: "solo",
    number: "04",
    kicker: "La construction solo",
    title: "Poser la couronne",
    accent: "couronne",
    years: "2013 — 2022",
    paragraphs: [
      "Dès 2013, sans quitter le groupe, Didi B publie Mojo Trône, Vol. 1 — une couronne sur la pochette, déjà. Les singles s'enchaînent : « Assinie » en 2019, « Puissant » en 2020, « Big Boss » en 2021.",
      "Le 31 mai 2022 paraît History (Mojotrône II). Sur la pochette, le rappeur pose en armure, en portrait d'apparat. Seize titres, dont « Tala » et « Arafat », hommage à DJ Arafat. Le trône a désormais une histoire.",
    ],
    status: "verified",
    sources: ["deezer-api", "wiki-en", "wiki-fr"],
  },
  {
    id: "reconnaissance",
    number: "05",
    kicker: "La reconnaissance",
    title: "Abidjan, puis le continent",
    accent: "continent",
    years: "2022 — 2023",
    photo: "femua-bras-leve",
    paragraphs: [
      "En 2022, il remplit deux fois le Palais de la Culture d'Abidjan et publie « En Haut » avec Tamsir et Jr La Mélo. En novembre, History est sacré meilleur album aux PRIMUD.",
      "En janvier 2023, à Dakar, « Tala » devient Chanson de l'année aux AFRIMA. Suivent le Kundé d'Or du meilleur artiste d'Afrique de l'Ouest à Ouagadougou, un TRACE Award à Kigali, un Primud d'Or et un premier disque d'or.",
    ],
    status: "verified",
    sources: ["wiki-en", "wiki-fr", "aljazeera-afrima", "afriquesur7-kunde", "fratmat-primud2023", "beninwebtv-or"],
  },
  {
    id: "international",
    number: "06",
    kicker: "L'ouverture",
    title: "De l'Olympia au Félicia",
    accent: "Félicia",
    years: "2023 — 2025",
    photo: "femua-scene-large",
    paragraphs: [
      "Février 2023 : premier concert solo en France, à l'Élysée Montmartre. Février 2024 : l'EP Before Olympia, puis l'Olympia de Paris.",
      "En avril 2025, le double album DIYILEM & BAZARHOFF : GENIUS réunit Alpha Blondy, Naira Marley, Zinoleesky ou MHD. Le 3 mai, plus de 30 000 personnes se pressent au stade Félix-Houphouët-Boigny d'Abidjan, à guichets fermés. Le même mois, History devient disque de diamant.",
    ],
    status: "verified",
    sources: ["wiki-en", "olympia", "deezer-api", "abidjannet-fhb", "africanews-genius"],
  },
  {
    id: "aujourdhui",
    number: "07",
    kicker: "Aujourd'hui",
    title: "Shogun in Lagos",
    accent: "Lagos",
    years: "2025 — 2026",
    photo: "cotonou-2025",
    paragraphs: [
      "Après Juventus Nueva Era (novembre 2025), Didi B tourne son regard vers le Nigeria. Il s'en explique sur scène, à Abidjan, en des termes rapportés par la presse ivoirienne.",
      "Le 6 novembre 2026 paraît SHOGUN IN LAGOS : 23 titres, Davido, Phyno, Zlatan, Tayc, King Promise, Focalistic. Deux jours plus tard, il présente l'album au New Afrika Shrine de Lagos.",
    ],
    quote: {
      text: "Moi je quitte votre championnat où j'ai tout gagné.",
      author: "Didi B",
      context: "Sur son orientation vers le Nigeria, propos rapportés par Linfodrome",
      status: "verified",
      sources: ["linfodrome-championnat"],
    },
    status: "verified",
    sources: ["deezer-api", "linfodrome-championnat", "zapping-shrine"],
  },
];

/** Citations vérifiées utilisables ailleurs sur le site */
export const quotes: Quote[] = [
  {
    text: "Moi je quitte votre championnat où j'ai tout gagné.",
    author: "Didi B",
    context: "Propos rapportés par Linfodrome",
    status: "verified",
    sources: ["linfodrome-championnat"],
  },
];

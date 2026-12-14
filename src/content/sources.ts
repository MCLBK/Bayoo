import type { Source } from "./types";

/**
 * Registre des sources. Chaque entrée de contenu référence une ou plusieurs clés.
 * Les sources sont listées sur la page « Sources & crédits ».
 */
const A = "2026-12-14";

export const sources: Record<string, Source> = {
  "deezer-api": { label: "Deezer — catalogue officiel (API publique)", url: "https://www.deezer.com/artist/6412878", accessed: A },
  "apple-music": { label: "Apple Music — catalogue Didi B", url: "https://music.apple.com/ci/artist/didi-b/549549219", accessed: A },
  "youtube-didib": { label: "YouTube — chaîne officielle Didi B", url: "https://www.youtube.com/@DidiBKiffnobeatTV", accessed: A },
  "wiki-en": { label: "Wikipedia (EN) — Didi B", url: "https://en.wikipedia.org/wiki/Didi_B", accessed: A },
  "wiki-fr": { label: "Wikipédia (FR) — Didi B", url: "https://fr.wikipedia.org/wiki/Didi_B", accessed: A },
  "wiki-knb": { label: "Wikipédia (FR) — Kiff No Beat", url: "https://fr.wikipedia.org/wiki/Kiff_No_Beat", accessed: A },
  "audiomack-shogun": { label: "Audiomack — SHOGUN IN LAGOS", url: "https://audiomack.com/didib/album/shogun-in-lagos-3922020", accessed: A },
  "voxtrendy-shogun": { label: "Voxtrendy — SHOGUN IN LAGOS (Album)", url: "https://web.voxtrendy.net/albums/didi-b-shogun-in-lagos-album/", accessed: A },
  "mbote-shogun": { label: "Mbote — Didi B à la conquête du Nigeria", url: "https://mbote.cd/international/cote-divoire/didi-b-a-la-conquete-du-nigeria-avec-son-album-shogun-in-lagos-aux-cotes-de-davido-et-tayc/208459/", accessed: A },
  "zapping-shrine": { label: "Zappingmedias — Didi B au New Afrika Shrine de Lagos", url: "https://www.zappingmedias.com/didi-b-new-afrika-shrine-lagos-concert-solo/", accessed: A },
  "dancehallmag-party": { label: "DancehallMag — Didi B and Davido link up on « Party »", url: "https://www.dancehallmag.com/2026/12/06/news/didi-b-and-davido-link-up-on-club-ready-collab-party.html", accessed: A },
  "apple-skelelu": { label: "Apple Music — SKELELU (feat. Sindika & Team Paiya)", url: "https://music.apple.com/ci/album/skelelu-feat-sindika-team-paiya-single/6837518381", accessed: A },
  "yt-skelelu": { label: "YouTube — AMEKA ZRAI · SKELELU", url: "https://www.youtube.com/watch?v=0u84doPEkLc", accessed: A },
  "africanews-genius": { label: "Africanews — Didi B releases new album ahead of historic concert", url: "https://www.africanews.com/2025/04/28/ivorian-rapper-didi-b-releases-new-album-ahead-of-historic-concert-in-abidjan-on-3rd-may/", accessed: A },
  "fratmat-genius-retrait": { label: "Fraternité Matin — GENIUS temporairement retiré des plateformes", url: "https://www.fratmat.info/article/2634133/culture/rap-ivoire-diyilem-bazarhoff-genius-de-didi-b-temporairement-retire-des-plateformes-lartiste-serein", accessed: A },
  "abidjannet-fhb": { label: "Abidjan.net — Didi B fait vibrer le stade FHB à guichets fermés", url: "https://news.abidjan.net/articles/741426/musique-didi-b-fait-vibrer-le-stade-felix-houphouet-boigny-a-guichets-fermes", accessed: A },
  "fratmat-fhb": { label: "Fraternité Matin — 40 ans après Alpha Blondy, Didi B dompte le Félicia", url: "https://www.fratmat.info/article/2633635/culture/concert-live40-ans-apres-alpha-blondy-didi-b-dompte-le-felicia-", accessed: A },
  "connectionivoirienne-fhb": { label: "Connection Ivoirienne — Didi B, 1er artiste urbain au stade FHB", url: "https://connectionivoirienne.net/2025/05/04/didi-b-devient-le-1er-artistestade-felix-houphouet-boigny/", accessed: A },
  "olympia": { label: "L'Olympia — Didi B", url: "https://www.olympiahall.com/en/upcoming-events/didi-b/", accessed: A },
  "fratmat-olympia": { label: "Fraternité Matin — Didi B se produit à l'Olympia le 15 février", url: "https://www.fratmat.info/article/237150/culture/concert-didi-b-se-produit-a-lolympia-de-paris-le-15-fevrier", accessed: A },
  "bandsintown": { label: "Bandsintown — Didi B", url: "https://www.bandsintown.com/a/551375-didi-b", accessed: A },
  "ticketsales": { label: "TicketSales — Didi B", url: "https://www.ticketsales.com/didi-b-tickets", accessed: A },
  "pulse-afrima2025": { label: "Pulse.ci — AFRIMA 2025 : Didi B, Team Paiya et Milo", url: "https://www.pulse.ci/article/recompense-au-afrima-2025-didi-b-team-paiya-et-milo-portent-haut-la-musique-ivoirienne-2026011313433491312", accessed: A },
  "aljazeera-afrima": { label: "Al Jazeera — African musicians awarded in Senegal", url: "https://www.aljazeera.com/amp/news/2023/1/16/african-musicians-awarded-in-senegal-at-annual-ceremony", accessed: A },
  "fratmat-primud2023": { label: "Fraternité Matin — PRIMUD 2023 : Didi B grand vainqueur", url: "https://www.fratmat.info/article/234883/culture/primud-2023-didi-b-designe-grand-vainqueur-quand-roseline-layo-remporte-deux-prix", accessed: A },
  "afriquesur7-kunde": { label: "Afrique-sur7 — Didi B sur le toit de l'Afrique de l'Ouest (Kundé)", url: "https://www.afrique-sur7.fr/492947-burkina-faso-le-rappeur-ivoirien-didi-b-sur-le-toit-de-lafrique-de-louest", accessed: A },
  "fratmat-african-rap-awards": { label: "Fraternité Matin — African Rap Awards : Didi B meilleur rappeur d'Afrique de l'Ouest", url: "https://www.fratmat.info/article/232620/culture/musique/african-rap-awards-didi-b-couronne-meilleur-rappeur-de-lafrique-de-louest", accessed: A },
  "afriquesur7-trace2023": { label: "Afrique-sur7 — Didi B, KS Bloom, Roseline Layo et Tamsir triomphent au Rwanda", url: "https://www.afrique-sur7.fr/496161-cote-divoire-didi-b-ks-bloom-roseline-layo-et-tamsir-triomphent-au-rwanda", accessed: A },
  "bizcommunity-trace2025": { label: "Bizcommunity — Trace Awards 2025 winners announced", url: "https://www.bizcommunity.com/article/trace-awards-2025-winners-announced-921004a", accessed: A },
  "afriquesur7-afrimma2023": { label: "Afrique-sur7 — Didi B à la conquête des AFRIMMA 2023", url: "https://www.afrique-sur7.fr/494453-didi-b-a-la-conquete-des-afrimma-2023-de-dallas-aux-etats-unis", accessed: A },
  "beninwebtv-afrimma2026": { label: "Benin Web TV — Didi B wins Francophone Viewers Choice Award at AFRIMMA 2026", url: "https://beninwebtv.com/en/didi-b-wins-francophone-viewers-choice-award-at-afrimma-2026/", accessed: A },
  "linfodrome-afrimma2026": { label: "Linfodrome — AFRIMMA 2026 : Didi B reçoit le prix du public", url: "https://www.linfodrome.com/culture/125459-afrimma-2026-didi-b-recoit-le-prix-du-public-le-trophee-de-meilleur-artiste-masculin-africain-revient-a-ruger", accessed: A },
  "linfodrome-primud2026": { label: "Linfodrome — Didi B décline sa nomination aux Primud 2026", url: "https://amp.linfodrome.com/culture/126859-awards-didi-b-decline-sa-nomination-aux-primud-2026", accessed: A },
  "linfodrome-championnat": { label: "Linfodrome — Didi B sur sa nouvelle orientation", url: "https://www.linfodrome.com/culture/122712-didi-b-sur-sa-nouvelle-orientation-moi-je-quitte-votre-championnat-ou-j-ai-tout-gagne", accessed: A },
  "beninwebtv-or": { label: "Benin Web TV — Didi B reçoit son premier disque d'or", url: "https://beninwebtv.bj/didi-b-le-rappeur-ivoirien-recoit-son-premier-disque-dor/", accessed: A },
  "yop-boomplay2024": { label: "YOP L-FRII — l'artiste ivoirien le plus écouté sur Boomplay en 2024", url: "https://yop.l-frii.com/cote-divoire-voici-lartiste-ivoirien-le-plus-ecoute-sur-boomplay-en-2024-avec-87-millions-decoutes/", accessed: A },
  "beninwebtv-arafat": { label: "Benin Web TV — « C'est notre idole de jeunesse » : Didi B justifie son titre hommage à DJ Arafat", url: "https://beninwebtv.bj/cest-notre-idole-de-jeunesse-didi-b-justifie-son-titre-hommage-a-arafat-dj/", accessed: A },
  "commons": { label: "Wikimedia Commons — photographies sous licence CC BY-SA", url: "https://commons.wikimedia.org/w/index.php?search=Didi+B&title=Special:MediaSearch&type=image", accessed: A },
  "qobuz": { label: "Qobuz — biographie Didi B", url: "https://www.qobuz.com/be-nl/interpreter/didi-b/3017465", accessed: A },
};

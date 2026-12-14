# DIDI B — The Digital Artist Experience

Expérience éditoriale non officielle consacrée à Didi B (Bassa Zéréhoué Diyilem). Next.js 16 (App Router, export statique), TypeScript, Tailwind CSS v4, Motion.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export statique dans out/
npm run start      # sert out/ localement
npm run typecheck
```

## Déployer (Vercel)

1. Importer le dépôt sur Vercel (preset Next.js, aucune configuration requise).
2. Définir la variable `NEXT_PUBLIC_SITE_URL` avec l'URL finale (actuellement `https://bayo-conspiration.vercel.app`, valeur par défaut si la variable est absente) : elle sert aux balises canoniques, à l'Open Graph, au sitemap et à robots.txt.

Le site étant exporté en statique (`out/`), il peut aussi être hébergé sur n'importe quel serveur de fichiers.

## Où sont les données

Tout le contenu est dans `src/content/`. Les composants n'en contiennent aucun.

| Fichier | Contenu |
|---|---|
| `artist.ts` | Identité, liens officiels, piliers de l'héritage, réglages du site |
| `releases.ts` | Albums, EP, singles, apparitions, avec tracklists, crédits et certifications |
| `shogun.ts` | Données propres à la page SHOGUN IN LAGOS |
| `timeline.ts` | Ères et étapes de la chronologie |
| `bio.ts` | Chapitres de la biographie et citations |
| `stories.ts` | Titres & histoires |
| `collaborators.ts` | Pays et région des artistes invités (la liste est dérivée des `feat` des tracklists) |
| `awards.ts` | Distinctions : `win`, `nomination` ou `declined` |
| `concerts.ts` | Concerts passés et à venir |
| `media.ts` | Photos (texte alternatif, légende, cadrage) et clips YouTube |
| `news.ts` | Actualités (la plus récente est mise en avant automatiquement) |
| `stats.ts` | Chiffres externes, toujours sourcés et datés |
| `sources.ts` | Registre des sources citées |

### Statuts de vérification

Chaque entrée porte un `status` :

- `verified` : publiée sur le site ;
- `to-confirm` : information trouvée mais non recoupée, **masquée** en production ;
- `to-complete` : emplacement prévu, **masqué** en production.

Pour afficher les brouillons en local : `NEXT_PUBLIC_SHOW_DRAFTS=1 npm run dev`.

Chaque entrée publiée doit citer au moins une source déclarée dans `sources.ts` (`sources: ["id"]`).

### Ajouter un album

Ajouter un objet au tableau `releases` de `releases.ts` (l'ordre n'a pas d'importance, le tri par date est automatique). Le champ `format` vaut `album`, `ep`, `mixtape`, `single` ou `deluxe`, et `appearance: true` marque une apparition sur le projet d'un autre artiste. Ajouter ensuite le `slug`, le `title`, la `date` (AAAA-MM-JJ), la pochette `cover`, la couleur `tint` et les `tracks`. La page `/musique/<slug>/`, la discographie, les connexions et les chiffres se mettent à jour à la construction.

### Ajouter une actualité

Ajouter un objet dans `news.ts`, avec le statut `verified` et au moins une source. Le tri par date est automatique.

### Ajouter un concert

Ajouter un objet dans `concerts.ts`. Une date future avec le statut `verified` apparaît dans « À venir ». N'y mettre que des dates confirmées par une billetterie ou une annonce officielle.

### Ajouter des photos

- **Wikimedia Commons** : ajouter le fichier à la liste de `scripts/process_photos.py`, puis lancer `npm run images` (Python 3 et Pillow requis). Le script télécharge le fichier, génère des WebP en 640, 1280 et 1920 px, et écrit les crédits et la licence dans `src/content/data/photos.generated.json`.
- **Photos fournies** : déposer les fichiers dans `public/media/photos/` sous la forme `<id>-<largeur>.webp`, puis compléter `photos.generated.json` (auteur, licence) et `media.ts`.

Les crédits s'affichent automatiquement sous chaque photo et sur la page `/sources/`.

## Règles éditoriales

- Aucune information non sourcée : ni chiffre, ni récompense, ni date, ni collaboration.
- Une nomination n'est jamais présentée comme une récompense.
- Aucune image générée par IA de l'artiste, aucune photo générique.
- Aucune lecture automatique de musique. Les clips sont des façades YouTube (`youtube-nocookie`) chargées uniquement au clic.
- Pas de paroles reproduites.

## Crédits

Photographies : Wikimedia Commons, CC BY-SA 4.0 (auteurs listés sur `/sources/`). Pochettes : © leurs ayants droit, affichées à titre d'illustration.

import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/content/artist";
import { photoFiles, photos } from "@/content/media";
import { allSources } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sources & crédits",
  description: "Méthode de vérification, sources consultées et crédits photographiques du site.",
  path: "/sources/",
});

export default function SourcesPage() {
  return (
    <>
      <PageHero
        number="—"
        kicker="Méthode"
        title="Sources & / crédits"
        accent="crédits"
        intro={
          <p>
            {site.disclaimer} Toutes les informations publiées sont vérifiées auprès d'au moins une source identifiée. Les informations
            contradictoires ou isolées restent en attente et ne sont pas publiées.
          </p>
        }
      />
      <section className="container-x grid gap-16 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className="display mb-8 text-4xl">Méthode</h2>
          <dl className="space-y-6 text-bone/75">
            <div>
              <dt className="font-semibold text-bone">Vérifié</dt>
              <dd className="mt-1">Confirmé par une source fiable (catalogue officiel, presse, organisateur). Publié.</dd>
            </div>
            <div>
              <dt className="font-semibold text-bone">À confirmer</dt>
              <dd className="mt-1">
                Information trouvée mais contradictoire ou portée par une seule source secondaire — par exemple « Mojotrône III » et « OG GOLD »,
                cités par certaines biographies mais absents des catalogues officiels. Non publié.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-bone">À compléter</dt>
              <dd className="mt-1">Emplacement prévu, contenu à fournir (photographies officielles, dates de concerts à venir…). Non publié.</dd>
            </div>
            <div>
              <dt className="font-semibold text-bone">Dernière mise à jour</dt>
              <dd className="mt-1">{formatDate(site.lastUpdate)}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="display mb-8 text-4xl">Sources consultées</h2>
          <ul className="divide-y divide-bone/10 border-y border-bone/10 text-sm">
            {allSources.map((s) => (
              <li key={s.key} className="flex items-baseline justify-between gap-4 py-3">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline text-bone/80 hover:text-bone">
                  {s.label}
                </a>
                <span className="mono shrink-0 text-[0.62rem] text-bone/40">{s.accessed}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x border-t border-bone/10 py-16 md:py-24">
        <h2 className="display mb-8 text-4xl">Crédits photographiques</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="kicker text-[0.6rem]">
              <tr className="border-b border-bone/15">
                <th className="py-3 pr-4 font-normal">Image</th>
                <th className="py-3 pr-4 font-normal">Événement</th>
                <th className="py-3 pr-4 font-normal">Auteur</th>
                <th className="py-3 font-normal">Licence</th>
              </tr>
            </thead>
            <tbody>
              {photos.map((p) => {
                const f = photoFiles[p.id];
                return (
                  <tr key={p.id} className="border-b border-bone/10">
                    <td className="py-3 pr-4">
                      <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                        {p.caption}
                      </a>
                    </td>
                    <td className="py-3 pr-4 text-bone/60">{p.event}</td>
                    <td className="py-3 pr-4">{f.author}</td>
                    <td className="py-3">
                      <a href={f.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-bone/70">
                        {f.license}
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-8 max-w-3xl text-sm text-bone/50">
          Photographies redimensionnées et converties au format WebP ; un traitement noir et blanc est appliqué à l'affichage (couleur au
          survol). Les pochettes et vignettes de clips sont la propriété de leurs ayants droit et sont affichées à titre d'identification
          des œuvres, depuis les services Deezer et YouTube. Polices : Big Shoulders, Instrument Serif, Inter Tight, Geist Mono (SIL Open Font License).
        </p>
      </section>
    </>
  );
}

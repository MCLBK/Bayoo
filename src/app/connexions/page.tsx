import { Connections, type ConnectionView } from "@/components/connections/Connections";
import { releaseHref } from "@/components/music/Release";
import { PageHero } from "@/components/ui/PageHero";
import { Counter } from "@/components/ui/Counter";
import { connections, getRelease, regionLabels } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Connexions",
  description: "Les collaborations de Didi B : artistes ivoiriens, africains et internationaux, de Black K à Davido, d'Alpha Blondy à Tayc, déduites des tracklists officielles.",
  path: "/connexions/",
});

export default function ConnectionsPage() {
  const items: ConnectionView[] = connections.map((c) => ({
    name: c.name,
    country: c.country,
    group: c.region ?? "autres",
    titles: c.titles.map((t) => {
      const r = t.releaseSlug ? getRelease(t.releaseSlug) : undefined;
      return { title: t.title, year: t.year, href: r ? releaseHref(r) : undefined, releaseTitle: t.releaseTitle };
    }),
  }));
  const groups = (["cote-divoire", "afrique", "international", "autres"] as const)
    .map((id) => ({ id, label: regionLabels[id], count: items.filter((i) => i.group === id).length }))
    .filter((g) => g.count > 0);
  const countries = new Set(items.map((i) => i.country).filter(Boolean)).size;

  return (
    <>
      <PageHero
        number="06"
        kicker="Collaborations"
        title="Connexions"
        accent="Connexions"
        photo="femua-orchestre"
        intro={
          <p>
            Chaque nom ci-dessous est relié à au moins un titre publié. La liste est déduite automatiquement des tracklists officielles :
            elle s'enrichit à chaque nouvelle sortie.
          </p>
        }
        aside={
          <dl className="grid grid-cols-2 gap-8">
            <div>
              <dt className="kicker text-[0.6rem]">Artistes</dt>
              <dd className="display mt-1 text-6xl">
                <Counter value={items.length} />
              </dd>
            </div>
            <div>
              <dt className="kicker text-[0.6rem]">Pays vérifiés</dt>
              <dd className="display mt-1 text-6xl">
                <Counter value={countries} />
              </dd>
            </div>
          </dl>
        }
      />
      <section className="container-x py-16 md:py-24">
        <Connections items={items} groups={groups} />
        <p className="mt-8 max-w-2xl text-sm text-bone/50">
          « Autres connexions » regroupe les artistes dont l'origine n'a pas encore été vérifiée : ils seront classés dès confirmation.
        </p>
      </section>
    </>
  );
}

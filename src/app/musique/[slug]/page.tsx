import Link from "next/link";
import { notFound } from "next/navigation";
import { ReleaseMeta, Tracklist, releaseHref } from "@/components/music/Release";
import { EraScope, PlatformLinks, SourceNote } from "@/components/ui/Links";
import { Cover } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Typography";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { eraById, formatLabel, getRelease, projects, releases, videos } from "@/lib/content";
import { formatDate, joinNames, year } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

/** Toutes les pages projets sont pré-générées. SHOGUN IN LAGOS a sa page dédiée. */
export function generateStaticParams() {
  return releases.filter((r) => !r.flagship).map((r) => ({ slug: r.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRelease(slug);
  if (!r) return {};
  return pageMeta({
    title: `${r.title} (${year(r.date)})`,
    description: r.summary ?? `${formatLabel[r.format]} de ${r.credit ?? "Didi B"}, paru le ${formatDate(r.date)}.`,
    path: `/musique/${r.slug}/`,
    image: r.cover,
  });
}

export default async function ReleasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRelease(slug);
  if (!r || r.flagship) notFound();

  const era = eraById(r.era);
  const clips = videos.filter((v) => v.releaseSlug === r.slug);
  const guests = [...new Set((r.tracks ?? []).flatMap((t) => t.feat ?? []))];
  const idx = projects.findIndex((p) => p.slug === r.slug);
  const prev = idx >= 0 ? projects[idx + 1] : undefined; // plus ancien
  const next = idx > 0 ? projects[idx - 1] : undefined; // plus récent

  return (
    <EraScope tint={r.tint}>
      <article>
        <header className="relative overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-16 md:pt-[calc(var(--header-h)+5rem)] md:pb-24">
          {r.cover && (
            <div aria-hidden className="absolute inset-0 opacity-25 blur-3xl saturate-150">
              <img src={r.cover} alt="" className="h-full w-full scale-125 object-cover" />
            </div>
          )}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,#0a0a0b_0%,rgba(10,10,11,0.7)_100%)]" />
          <div className="container-x relative grid items-end gap-12 lg:grid-cols-[minmax(0,28rem)_1fr] lg:gap-20">
            <Reveal>
              <Cover src={r.cover} alt={`Pochette de ${r.title}`} size={1000} priority />
            </Reveal>
            <div>
              <nav aria-label="Fil d'Ariane" className="kicker mb-6">
                <Link href="/musique/" className="link-underline hover:text-bone">
                  La musique
                </Link>{" "}
                / <span className="text-[var(--era)]">{formatLabel[r.format]}</span>
              </nav>
              <div className="flex flex-wrap gap-2">
                <Tag tone="era">{formatLabel[r.format]}</Tag>
                <Tag>{year(r.date)}</Tag>
                {era && <Tag>Ère {era.name}</Tag>}
                {r.appearance && <Tag>Apparition</Tag>}
              </div>
              <h1 className="display mt-6 text-[clamp(3rem,8vw,7.5rem)]">{r.title}</h1>
              {r.credit && <p className="mt-3 text-lg text-bone/70">{r.credit}</p>}
              {r.summary && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">{r.summary}</p>}
              <div className="mt-8">
                <PlatformLinks links={r.links} />
              </div>
            </div>
          </div>
        </header>

        <div className="container-x grid gap-16 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-24 md:py-24">
          <div className="space-y-14">
            <ReleaseMeta release={r} />
            {r.body && (
              <div className="prose-edito text-[1.05rem] leading-[1.75] text-bone/80">
                {r.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
            {guests.length > 0 && (
              <div>
                <p className="kicker mb-4">Invités</p>
                <p className="display text-3xl leading-tight">{joinNames(guests)}</p>
              </div>
            )}
            {r.certifications && r.certifications.length > 0 && (
              <div>
                <p className="kicker mb-4">Certifications</p>
                <ul className="flex flex-wrap gap-3">
                  {r.certifications.map((c) => (
                    <li key={c.level} className="border border-bone/15 px-5 py-4">
                      <p className="display text-3xl text-[var(--era)]">{c.level}</p>
                      <p className="mono mt-1 text-[0.65rem] tracking-[0.14em] text-bone/55 uppercase">
                        {c.body} · {formatDate(c.date)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <SourceNote keys={r.sources} />
          </div>
          <div className="space-y-14">
            <Tracklist release={r} />
            {clips.length > 0 && (
              <div>
                <p className="kicker mb-5">Clips</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  {clips.map((v) => (
                    <VideoFacade key={v.id} id={v.id} title={v.title} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {(prev || next) && (
          <nav aria-label="Projets voisins" className="container-x grid gap-px border-y border-bone/10 sm:grid-cols-2">
            {[prev, next].map((p, i) =>
              p ? (
                <Link key={p.slug} href={releaseHref(p)} className={`group flex items-center gap-5 py-8 ${i === 1 ? "sm:flex-row-reverse sm:text-right" : ""}`}>
                  <Cover src={p.cover} alt="" size={250} className="!w-20" shadow={false} />
                  <span>
                    <span className="kicker block">{i === 0 ? "← Projet précédent" : "Projet suivant →"}</span>
                    <span className="display mt-1 block text-3xl transition-colors group-hover:text-[var(--era)]">{p.title}</span>
                  </span>
                </Link>
              ) : (
                <span key={i} />
              ),
            )}
          </nav>
        )}
      </article>
    </EraScope>
  );
}

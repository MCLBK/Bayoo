"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface TimelineItem {
  key: string;
  dateLabel: string;
  year: string;
  title: string;
  text: string;
  era: string;
  eraName: string;
  tint: string;
  image?: { src: string; alt: string; kind: "cover" | "photo" };
  href?: string;
}

/**
 * Chronologie interactive.
 * Ordinateur : défilement horizontal (molette, glisser, boutons, flèches du clavier).
 * Mobile : lecture verticale. Filtre par ère dans les deux cas.
 */
export function Timeline({ items, eras }: { items: TimelineItem[]; eras: { id: string; name: string; years: string; tint: string }[] }) {
  const [era, setEra] = useState<string | null>(null);
  const track = useRef<HTMLOListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const visible = era ? items.filter((i) => i.era === era) : items;

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };

  useEffect(() => {
    update();
    track.current?.scrollTo({ left: 0 });
  }, [era]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      {/* Filtres par ère */}
      <div className="container-x">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="group" aria-label="Filtrer par période">
          <FilterChip active={era === null} onClick={() => setEra(null)} tint="#ede8df">
            Toutes les périodes
          </FilterChip>
          {eras.map((e) => (
            <FilterChip key={e.id} active={era === e.id} onClick={() => setEra(e.id)} tint={e.tint}>
              {e.name} <span className="opacity-50">{e.years}</span>
            </FilterChip>
          ))}
        </div>
        <div className="mt-6 hidden items-center justify-between md:flex">
          <p className="mono text-xs tracking-[0.14em] text-bone/45 uppercase" aria-live="polite">
            {visible.length} étapes
          </p>
          <div className="flex gap-2">
            <NavButton label="Étapes précédentes" disabled={edge.start} onClick={() => scrollBy(-1)} dir={-1} />
            <NavButton label="Étapes suivantes" disabled={edge.end} onClick={() => scrollBy(1)} dir={1} />
          </div>
        </div>
      </div>

      <ol
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label="Chronologie"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollBy(1);
          if (e.key === "ArrowLeft") scrollBy(-1);
        }}
        className="relative mt-8 flex flex-col gap-0 px-[clamp(1.25rem,4vw,3.5rem)] focus-visible:outline-offset-[-2px] md:no-scrollbar md:snap-x md:snap-mandatory md:scroll-px-[clamp(1.25rem,4vw,3.5rem)] md:flex-row md:overflow-x-auto md:pb-6"
      >
        {visible.map((item, i) => {
          const newEra = i === 0 || visible[i - 1].era !== item.era;
          return (
            <li
              key={item.key}
              className="relative flex shrink-0 snap-start gap-5 pb-12 md:w-[22rem] md:flex-col md:gap-0 md:pr-10 md:pb-0 lg:w-[24rem]"
              style={{ "--era": item.tint } as React.CSSProperties}
            >
              {/* rail */}
              <div className="relative flex flex-col items-center md:flex-row md:items-center">
                <span className="relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-[var(--era)] bg-ink md:mt-0" />
                <span aria-hidden className="absolute top-4 bottom-[-3rem] left-1/2 w-px -translate-x-1/2 bg-bone/15 md:top-1/2 md:right-[-2.5rem] md:bottom-auto md:left-3 md:h-px md:w-auto md:translate-x-0" />
                {newEra && (
                  <span className="kicker ml-4 hidden whitespace-nowrap text-[0.6rem] text-[var(--era)] md:inline">{item.eraName}</span>
                )}
              </div>
              <article className="min-w-0 flex-1 md:mt-8">
                {newEra && <p className="kicker mb-2 text-[0.6rem] text-[var(--era)] md:hidden">{item.eraName}</p>}
                <p className="display text-[clamp(3rem,5vw,4.5rem)] leading-none text-transparent [-webkit-text-stroke:1px_var(--era)]">{item.year}</p>
                <p className="mono mt-2 text-[0.68rem] tracking-[0.14em] text-bone/50 uppercase">{item.dateLabel}</p>
                <h3 className="display mt-4 text-[1.9rem] leading-[0.95]">{item.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/70">{item.text}</p>
                {item.image && (
                  <div className={`mt-5 overflow-hidden ${item.image.kind === "cover" ? "w-36" : "aspect-[4/3] w-full max-w-xs"}`}>
                    <img src={item.image.src} alt={item.image.alt} loading="lazy" className={`h-full w-full object-cover ${item.image.kind === "photo" ? "photo-treat" : ""}`} />
                  </div>
                )}
                {item.href && (
                  <Link href={item.href} className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--era)]">
                    <span className="link-underline">En savoir plus</span>
                    <span aria-hidden>→</span>
                  </Link>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function FilterChip({ active, onClick, tint, children }: { active: boolean; onClick: () => void; tint: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[0.8rem] whitespace-nowrap transition-colors duration-300 ${
        active ? "border-transparent text-ink" : "border-bone/20 text-bone/75 hover:border-bone/50"
      }`}
      style={active ? { background: tint } : undefined}
    >
      {!active && <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: tint }} />}
      {children}
    </button>
  );
}

function NavButton({ label, disabled, onClick, dir }: { label: string; disabled: boolean; onClick: () => void; dir: 1 | -1 }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/25 transition-colors hover:border-[var(--era)] hover:bg-[var(--era)] hover:text-ink disabled:pointer-events-none disabled:opacity-30"
    >
      <svg viewBox="0 0 16 16" className={`h-4 w-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </button>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

export interface ConnectionView {
  name: string;
  country?: string;
  group: string;
  titles: { title: string; year: number; href?: string; releaseTitle?: string }[];
}

/** Grille des collaborations, filtrable par région. */
export function Connections({ items, groups }: { items: ConnectionView[]; groups: { id: string; label: string; count: number }[] }) {
  const [group, setGroup] = useState<string | null>(null);
  const visible = group ? items.filter((i) => i.group === group) : items;
  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filtrer par région">
        {[{ id: null as string | null, label: "Tous", count: items.length }, ...groups].map((g) => (
          <button
            key={g.label}
            type="button"
            aria-pressed={group === g.id}
            onClick={() => setGroup(g.id)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
              group === g.id ? "border-bone bg-bone text-ink" : "border-bone/20 text-bone/75 hover:border-bone/60"
            }`}
          >
            {g.label}
            <span className="mono text-[0.65rem] opacity-60">{g.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} artistes affichés
      </p>
      <ul className="grid border-t border-l border-bone/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((c) => (
          <li key={c.name} className="group border-r border-b border-bone/10 p-6 transition-colors duration-500 hover:bg-ink-2 md:p-7">
            <p className="mono text-[0.62rem] tracking-[0.16em] text-bone/45 uppercase">{c.country ?? "—"}</p>
            <h3 className="display mt-2 text-[2.1rem] leading-[0.95] transition-colors group-hover:text-[var(--era)]">{c.name}</h3>
            <ul className="mt-5 space-y-1.5 text-sm">
              {c.titles.map((t) => (
                <li key={t.title} className="flex justify-between gap-4 text-bone/70">
                  {t.href ? (
                    <Link href={t.href} className="link-underline hover:text-bone">
                      {t.title}
                    </Link>
                  ) : (
                    <span>{t.title}</span>
                  )}
                  <span className="mono text-xs text-bone/40">{t.year}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

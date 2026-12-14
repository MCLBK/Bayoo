"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface GalleryItem {
  id: string;
  thumb: string;
  srcSet?: string;
  full: string;
  alt: string;
  caption: string;
  meta?: string;
  credit?: string;
  ratio: number; // largeur / hauteur
  focus?: string;
  tags?: string[];
  color?: boolean;
}

/**
 * Galerie + visionneuse plein écran.
 * Clavier (← → Échap), boutons, glisser sur mobile. Le focus revient à la vignette à la fermeture.
 */
export function Gallery({
  items,
  filters,
  layout = "masonry",
}: {
  items: GalleryItem[];
  filters?: { id: string; label: string }[];
  layout?: "masonry" | "grid";
}) {
  const [filter, setFilter] = useState<string | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const visible = filter ? items.filter((i) => i.tags?.includes(filter)) : items;

  const close = useCallback(() => {
    const i = index;
    setIndex(null);
    if (i !== null) requestAnimationFrame(() => triggers.current[i]?.focus());
  }, [index]);

  return (
    <div>
      {filters && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filtrer les images">
          {[{ id: null as string | null, label: "Tout" }, ...filters].map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === f.id ? "border-bone bg-bone text-ink" : "border-bone/20 text-bone/75 hover:border-bone/60"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <ul className={layout === "masonry" ? "columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4" : "grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4"}>
        {visible.map((item, i) => (
          <li key={item.id} className={layout === "masonry" ? "mb-3 break-inside-avoid md:mb-5" : ""}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden bg-graphite text-left"
              style={{ aspectRatio: layout === "grid" ? "1 / 1" : String(item.ratio) }}
              aria-label={`Agrandir : ${item.alt}`}
            >
              <img
                src={item.thumb}
                srcSet={item.srcSet}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                alt=""
                loading="lazy"
                decoding="async"
                style={{ objectPosition: item.focus }}
                className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] ${item.color ? "" : "photo-treat"}`}
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-10 text-sm opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Viewer items={visible} index={index} setIndex={setIndex} onClose={close} />
    </div>
  );
}

function Viewer({
  items,
  index,
  setIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number | null;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const go = useCallback((d: number) => index !== null && setIndex((index + d + items.length) % items.length), [index, items.length, setIndex]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse"
          className="fixed inset-0 z-[80] flex flex-col bg-ink/97 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.35 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <p className="mono text-xs tracking-[0.14em] text-bone/60" aria-live="polite">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              className="flex h-10 items-center gap-3 rounded-full border border-bone/25 px-4 text-sm hover:border-bone"
            >
              Fermer <span aria-hidden>✕</span>
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <AnimatePresence mode="wait">
              <motion.img
                key={item.id}
                src={item.full}
                alt={item.alt}
                className="max-h-full max-w-full object-contain"
                initial={reduce ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
            {items.length > 1 && (
              <>
                <ArrowBtn label="Image précédente" onClick={() => go(-1)} className="left-3 md:left-8" dir={-1} />
                <ArrowBtn label="Image suivante" onClick={() => go(1)} className="right-3 md:right-8" dir={1} />
              </>
            )}
          </div>
          <div className="container-x flex shrink-0 flex-col gap-1 py-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="display text-2xl">{item.caption}</p>
              {item.meta && <p className="text-sm text-bone/60">{item.meta}</p>}
            </div>
            {item.credit && <p className="mono text-[0.65rem] tracking-[0.1em] text-bone/45">{item.credit}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ArrowBtn({ label, onClick, className, dir }: { label: string; onClick: () => void; className: string; dir: 1 | -1 }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone/25 bg-ink/60 transition-colors hover:border-[var(--era)] hover:bg-[var(--era)] hover:text-ink ${className}`}
    >
      <svg viewBox="0 0 16 16" className={`h-4 w-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </button>
  );
}

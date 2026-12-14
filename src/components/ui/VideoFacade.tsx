"use client";

import { useState } from "react";

/**
 * Façade YouTube : seule la vignette est chargée. Le lecteur (youtube-nocookie)
 * ne s'insère qu'après un clic explicite de l'utilisateur.
 */
export function VideoFacade({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className={`group relative aspect-video overflow-hidden bg-graphite ${className}`}>
      {active ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="absolute inset-0 h-full w-full cursor-pointer text-left"
          aria-label={`Lire la vidéo : ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="photo-treat h-full w-full scale-[1.02] object-cover group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
          <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone/50 bg-ink/40 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-[var(--era)] group-hover:bg-[var(--era)]">
            <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-bone group-hover:fill-ink" aria-hidden>
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
          </span>
          <span className="absolute right-4 bottom-4 left-4 text-sm font-medium leading-snug md:text-base">{title}</span>
        </button>
      )}
    </div>
  );
}

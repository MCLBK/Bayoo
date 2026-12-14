"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Introduction « The Experience » — une fois par session.
 * Contenu accessible en < 1 s : bouton d'entrée, touche Échap, ou simple défilement.
 */
export function Intro({ photoSrc, photoSrcSet, fullName, tagline }: { photoSrc: string; photoSrcSet: string; fullName: string; tagline: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const button = useRef<HTMLButtonElement>(null);

  const enter = useCallback(() => {
    try {
      sessionStorage.setItem("didib-intro", "1");
    } catch {}
    setOpen(false);
    document.documentElement.classList.remove("intro-open");
    requestAnimationFrame(() => document.getElementById("contenu")?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("didib-intro");
    } catch {}
    if (seen) {
      setOpen(false);
      return;
    }
    document.documentElement.classList.add("intro-open");
    const t = setTimeout(() => button.current?.focus({ preventScroll: true }), 600);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && enter();
    const onWheel = (e: WheelEvent) => e.deltaY > 30 && enter();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      document.documentElement.classList.remove("intro-open");
    };
  }, [enter]);

  const letters = "DIDI B".split("");
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="intro-overlay fixed inset-0 z-[70] flex flex-col overflow-hidden bg-ink"
          role="dialog"
          aria-modal="true"
          aria-label="Introduction"
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.img
            src={photoSrc}
            srcSet={photoSrcSet}
            sizes="(min-width: 768px) 55vw, 100vw"
            alt=""
            fetchPriority="high"
            className="absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_25%] grayscale md:w-[62%] md:[mask-image:linear-gradient(90deg,transparent,#000_35%)]"
            initial={reduce ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.55, scale: 1 }}
            transition={{ duration: 2.2, ease }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0b_8%,rgba(10,10,11,0.75)_45%,rgba(10,10,11,0.2)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#0a0a0b_0%,transparent_45%)]" />

          <div className="container-x relative flex flex-1 flex-col justify-end pb-[9vh]">
            <motion.p
              className="kicker mb-6"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="text-[var(--era)]">The Experience</span> — {fullName}
            </motion.p>
            <h1 className="display text-[clamp(5.5rem,24vw,22rem)] leading-[0.78]" aria-label="Didi B">
              {letters.map((l, i) => (
                <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 1, ease }}
                  >
                    {l === " " ? " " : l}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.9, ease }}
            >
              <p className="max-w-md font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight italic text-bone/85">{tagline}</p>
              <div className="flex items-center gap-6">
                <button
                  ref={button}
                  type="button"
                  onClick={enter}
                  className="group inline-flex items-center gap-4 rounded-full bg-bone py-4 pr-4 pl-7 text-sm font-semibold text-ink transition-colors duration-500 hover:bg-[var(--era)]"
                >
                  Entrer dans l'univers
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bone transition-transform duration-500 group-hover:translate-x-1">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </button>
                <span className="kicker hidden text-[0.6rem] text-bone/40 md:inline">Échap pour passer</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

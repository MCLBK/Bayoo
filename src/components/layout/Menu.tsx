"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { navigation } from "@/content/navigation";

export interface MenuFeature {
  kicker: string;
  title: string;
  meta: string;
  cover?: string;
  href: string;
}

/** Menu plein écran numéroté — Échap pour fermer, focus piégé, défilement bloqué. */
export function Menu({
  open,
  onClose,
  features,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  features: MenuFeature[];
  pathname: string;
}) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a,button");
        const a = f[0];
        const b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          b.focus();
        } else if (!e.shiftKey && document.activeElement === b) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-[var(--header-h)]"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="container-x grid gap-12 pt-8 pb-16 lg:grid-cols-[1fr_22rem] lg:gap-20 lg:pt-14">
            <nav aria-label="Toutes les rubriques">
              <ol className="grid gap-x-12 sm:grid-cols-2">
                {navigation.map((item, i) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.035, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-bone/10"
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-3 sm:py-3.5"
                      >
                        <span className="mono w-6 text-xs text-[var(--era)]">{item.n}</span>
                        <span
                          className={`display text-[clamp(2rem,4.6vw,3.6rem)] transition-all duration-500 group-hover:translate-x-2 ${active ? "text-[var(--era)]" : "group-hover:text-bone text-bone/90"}`}
                        >
                          {item.label}
                        </span>
                        <span className="kicker ml-auto hidden text-[0.6rem] opacity-0 transition-opacity group-hover:opacity-100 md:inline">
                          {item.en}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ol>
            </nav>

            <aside className="space-y-8" aria-label="À la une">
              {features.map((f) => (
                <Link key={f.href + f.kicker} href={f.href} onClick={onClose} className="group flex items-center gap-5">
                  {f.cover && (
                    <img src={f.cover} alt="" width={96} height={96} className="h-24 w-24 shrink-0 object-cover transition-transform duration-700 group-hover:scale-105" />
                  )}
                  <span>
                    <span className="kicker block text-[var(--era)]">{f.kicker}</span>
                    <span className="display mt-1 block text-2xl">{f.title}</span>
                    <span className="mt-1 block text-sm text-bone/60">{f.meta}</span>
                  </span>
                </Link>
              ))}
              <p className="kicker border-t border-bone/10 pt-6 leading-relaxed normal-case tracking-normal text-bone/45">
                Échap pour fermer
              </p>
            </aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

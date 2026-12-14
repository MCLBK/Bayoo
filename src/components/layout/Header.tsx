"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, primaryNav } from "@/content/navigation";
import { Menu, type MenuFeature } from "./Menu";

export function Header({ features }: { features: MenuFeature[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  // Barre qui se masque en descendant et réapparaît en remontant
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 320 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = navigation.filter((n) => primaryNav.includes(n.href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "border-b border-bone/10 bg-ink/80 backdrop-blur-md" : "border-b border-transparent"}`}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="group flex items-baseline gap-3" aria-label="Didi B — accueil">
            <span className="display text-[1.9rem] leading-none tracking-tight">Didi B</span>
            <span className="kicker hidden text-[0.6rem] sm:inline">The Experience</span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {links.map((l) => {
                const active = pathname?.startsWith(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative text-[0.82rem] tracking-wide transition-colors ${active ? "text-bone" : "text-bone/65 hover:text-bone"}`}
                    >
                      <span className="mono mr-1.5 text-[0.62rem] text-[var(--era)]">{l.n}</span>
                      {l.label}
                      <span
                        className={`absolute -bottom-1.5 left-0 h-px bg-[var(--era)] transition-all duration-500 ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/shogun-in-lagos/#ecouter"
              className="hidden rounded-full bg-bone px-4 py-2 text-[0.8rem] font-semibold text-ink transition-colors hover:bg-[var(--era)] sm:inline-flex"
            >
              Écouter
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex h-10 items-center gap-3 rounded-full border border-bone/25 pr-4 pl-3.5 text-[0.8rem] transition-colors hover:border-bone"
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
              </span>
              <span>{open ? "Fermer" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} features={features} pathname={pathname ?? "/"} />
    </>
  );
}

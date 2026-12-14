import Link from "next/link";
import { navigation } from "@/content/navigation";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col justify-center pt-[var(--header-h)]">
      <p className="kicker mb-6 text-[var(--era)]">Erreur 404</p>
      <h1 className="display text-[clamp(5rem,18vw,16rem)] leading-[0.8]">
        Hors <span className="accent">scène</span>
      </h1>
      <p className="mt-8 max-w-lg text-lg text-bone/70">Cette page n'existe pas, ou plus. Reprenez le fil depuis l'une des rubriques.</p>
      <ul className="mt-10 flex flex-wrap gap-2">
        <li>
          <Link href="/" className="inline-block rounded-full bg-bone px-5 py-2.5 text-sm font-semibold text-ink">
            Accueil
          </Link>
        </li>
        {navigation.slice(0, 6).map((n) => (
          <li key={n.href}>
            <Link href={n.href} className="inline-block rounded-full border border-bone/20 px-5 py-2.5 text-sm hover:border-bone">
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

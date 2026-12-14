import type { ReactNode } from "react";
import { Photo } from "./Media";
import { RevealLines, Reveal } from "./Reveal";
import { AccentTitle } from "./Typography";

/** En-tête de page intérieure : numéro, sur-titre, titre monumental, chapeau, visuel optionnel. */
export function PageHero({
  number,
  kicker,
  title,
  accent,
  intro,
  photo,
  aside,
  children,
}: {
  number: string;
  kicker: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
  photo?: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const words = title.split(" / ");
  return (
    <section className="relative overflow-hidden border-b border-bone/10 pt-[calc(var(--header-h)+4rem)] pb-16 md:pt-[calc(var(--header-h)+6rem)] md:pb-24">
      {photo && (
        <>
          <div className="absolute inset-0 opacity-45 md:left-[45%] md:opacity-70">
            <Photo id={photo} priority sizes="(min-width: 768px) 55vw, 100vw" className="h-full w-full" credit={false} />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#0a0a0b_0%,rgba(10,10,11,0.6)_60%,rgba(10,10,11,0.3)_100%)] md:bg-[linear-gradient(90deg,#0a0a0b_45%,rgba(10,10,11,0.35)_75%,rgba(10,10,11,0.1)_100%),linear-gradient(0deg,#0a0a0b_0%,transparent_40%)]" />
        </>
      )}
      <div className="container-x relative">
        <p className="kicker mb-6 flex items-center gap-3">
          <span className="text-[var(--era)]">{number}</span>
          <span aria-hidden className="h-px w-8 bg-current opacity-40" />
          {kicker}
        </p>
        <h1 className="display text-[clamp(3.6rem,12vw,11rem)]">
          <RevealLines lines={words.map((w, i) => <AccentTitle key={i} text={w} accent={accent} />)} />
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,38rem)_1fr] md:items-end">
          {intro && (
            <Reveal delay={0.2}>
              <div className="text-lg leading-relaxed text-bone/75 md:text-xl">{intro}</div>
            </Reveal>
          )}
          {aside && <Reveal delay={0.3} className="md:justify-self-end">{aside}</Reveal>}
        </div>
        {children}
      </div>
    </section>
  );
}

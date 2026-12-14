import type { ReactNode } from "react";

/** Rend un titre en mettant un mot (ou groupe de mots) en italique éditorial. */
export function AccentTitle({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [before, after] = text.split(accent);
  return (
    <>
      {before}
      <span className="accent">{accent}</span>
      {after}
    </>
  );
}

/** En-tête de section : numéro · sur-titre · titre. */
export function SectionHeader({
  number,
  kicker,
  title,
  accent,
  intro,
  align = "left",
  as: Tag = "h2",
  size = "lg",
  children,
}: {
  number?: string;
  kicker: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg" | "xl";
  children?: ReactNode;
}) {
  const sizes = {
    md: "text-[clamp(2.4rem,6vw,4.5rem)]",
    lg: "text-[clamp(3rem,8.5vw,7.5rem)]",
    xl: "text-[clamp(3.6rem,13vw,12rem)]",
  };
  return (
    <header className={align === "center" ? "mx-auto max-w-5xl text-center" : "max-w-6xl"}>
      <p className="kicker mb-5 flex items-center gap-3" style={align === "center" ? { justifyContent: "center" } : undefined}>
        {number && <span className="text-[var(--era)]">{number}</span>}
        {number && <span aria-hidden className="h-px w-8 bg-current opacity-40" />}
        <span>{kicker}</span>
      </p>
      <Tag className={`display ${sizes[size]}`}>
        <AccentTitle text={title} accent={accent} />
      </Tag>
      {intro && (
        <div
          className={`mt-7 max-w-2xl text-lg leading-relaxed text-bone/75 md:text-xl ${align === "center" ? "mx-auto" : ""}`}
        >
          {intro}
        </div>
      )}
      {children}
    </header>
  );
}

/** Pastille éditoriale (catégorie, format, rôle…) */
export function Tag({ children, tone = "line" }: { children: ReactNode; tone?: "line" | "era" | "solid" }) {
  const tones = {
    line: "border border-bone/20 text-bone/80",
    era: "border border-[var(--era)] text-[var(--era)]",
    solid: "bg-bone text-ink",
  };
  return (
    <span className={`mono inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.14em] ${tones[tone]}`}>
      {children}
    </span>
  );
}

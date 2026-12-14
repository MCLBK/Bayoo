import { coverAt } from "@/content/cdn";
import { getPhoto } from "@/lib/content";
import { photoFiles } from "@/content/media";

/**
 * Photographie responsive (WebP 640/1280/1920), recadrage par point focal,
 * traitement monochrome → couleur au survol. Le crédit est toujours accessible.
 */
export function Photo({
  id,
  sizes = "100vw",
  className = "",
  imgClassName = "",
  priority = false,
  color = false,
  credit = true,
  treat = true,
  alt,
}: {
  id: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  color?: boolean;
  credit?: boolean;
  treat?: boolean;
  alt?: string;
}) {
  const photo = getPhoto(id);
  const file = photoFiles[id];
  if (!photo || !file) return <MediaPlaceholder className={className} label="Photographie à venir" />;
  const srcSet = file.widths.map((w) => `/media/photos/${id}-${w}.webp ${w}w`).join(", ");
  const src = `/media/photos/${id}-${file.widths[1] ?? file.widths[0]}.webp`;
  return (
    <figure className={`group relative overflow-hidden bg-graphite ${className}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        width={file.width}
        height={file.height}
        alt={alt ?? photo.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={{ objectPosition: photo.focus ?? "50% 50%" }}
        className={`h-full w-full object-cover ${treat ? "photo-treat" : ""} ${color ? "is-color" : ""} ${imgClassName}`}
      />
      {credit && (
        <figcaption className="mono pointer-events-none absolute right-2 bottom-2 max-w-[80%] truncate rounded-sm bg-ink/70 px-1.5 py-0.5 text-[0.58rem] tracking-wide text-bone/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
          © {file.author} · {file.license}
        </figcaption>
      )}
    </figure>
  );
}

/** Pochette officielle — objet éditorial avec ombre portée. */
export function Cover({
  src,
  alt,
  size = 500,
  className = "",
  priority = false,
  shadow = true,
}: {
  src?: string;
  alt: string;
  size?: 250 | 500 | 1000;
  className?: string;
  priority?: boolean;
  shadow?: boolean;
}) {
  if (!src) return <MediaPlaceholder className={`aspect-square ${className}`} label="Pochette à venir" />;
  return (
    <img
      src={coverAt(src, size)}
      srcSet={size === 1000 ? undefined : `${coverAt(src, size)} 1x, ${coverAt(src, size === 250 ? 500 : 1000)} 2x`}
      alt={alt}
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`aspect-square w-full bg-graphite object-cover ${shadow ? "shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]" : ""} ${className}`}
    />
  );
}

/** Emplacement élégant quand un média n'est pas encore disponible. */
export function MediaPlaceholder({ className = "", label }: { className?: string; label: string }) {
  return (
    <div
      className={`relative flex items-end overflow-hidden border border-bone/10 bg-[radial-gradient(120%_80%_at_20%_0%,color-mix(in_oklab,var(--era)_22%,transparent),transparent_60%),linear-gradient(180deg,#151518,#0d0d0f)] p-4 ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="display pointer-events-none absolute -top-[0.12em] -left-[0.04em] text-[9rem] leading-none text-bone/[0.04]">
        DB
      </span>
      <span className="kicker relative">{label}</span>
    </div>
  );
}

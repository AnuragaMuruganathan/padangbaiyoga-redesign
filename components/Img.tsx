/* eslint-disable @next/next/no-img-element -- next.config sets images.unoptimized,
   so this component builds the responsive srcset from the pre-sized WebP files itself. */
import data from "@/lib/images.json";

export type PhotoName = keyof typeof data.photos;

type Props = {
  name: PhotoName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

export function srcFor(name: PhotoName, target = 1280) {
  const p = data.photos[name];
  const w = p.sizes.find((s) => s >= target) ?? p.sizes[p.sizes.length - 1];
  return `/img/${name}-${w}.webp`;
}

export default function Img({ name, alt, sizes, priority, className, position }: Props) {
  const p = data.photos[name];
  const srcSet = p.sizes.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
  return (
    <img
      src={srcFor(name)}
      srcSet={srcSet}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className ? `img ${className}` : "img"}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

/** Painted-tile square. 2×2 crops ("tile-xx") ship at 320 and 560px; single tiles ("solo-xx") at 480px. */
export function Tile({ name, className, eager, sizes = "(min-width: 1024px) 13vw, 34vw" }: { name: string; className?: string; eager?: boolean; sizes?: string }) {
  const solo = name.startsWith("solo-");
  return (
    <img
      src={`/tiles/${name}.webp`}
      srcSet={solo ? undefined : `/tiles/${name}-320.webp 320w, /tiles/${name}.webp 560w`}
      sizes={solo ? undefined : sizes}
      width={solo ? 480 : 560}
      height={solo ? 480 : 560}
      alt=""
      aria-hidden="true"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className ? `img ${className}` : "img"}
    />
  );
}

/** Wide strip of floor tiles, used as a texture field. */
export function Strip({ n, className = "", sizes = "(min-width: 1024px) 40vw, 100vw" }: { n: number; className?: string; sizes?: string }) {
  return (
    <img
      src={`/tiles/strip-${n}-800.webp`}
      srcSet={`/tiles/strip-${n}-800.webp 800w, /tiles/strip-${n}.webp 1600w`}
      sizes={sizes}
      width={1600}
      height={784}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`img ${className}`}
    />
  );
}

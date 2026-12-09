"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const COLS = 4;
const ROWS = 3;
const SHADES = ["var(--indigo)", "var(--teal)", "var(--shell)", "var(--teal-deep)"];

/** Deterministic 0–1 value per cell, so server and client render the same markup. */
const rand = (i: number, seed: number) => {
  const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Kinetic tile reveal: a 4×3 grid of glazed "tiles" covers the photo and is lifted tile by tile
 * when the cell scrolls into view. An IntersectionObserver flips one data attribute and CSS
 * transitions do the rest (transform + opacity only), so there are no layout reads per cell.
 * Everything stays inside the cell (overflow clip). Reduced-motion visitors never see the cover.
 */
export default function TileReveal({ children, className = "", seed = 0 }: { children: ReactNode; className?: string; seed?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={`tr ${className}`}>
      {children}
      <div className="tr-grid" aria-hidden="true">
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const order = seed % 2 ? COLS * ROWS - 1 - i : Math.floor(rand(i, seed) * COLS * ROWS);
          const style = {
            background: SHADES[(i * 7 + seed) % SHADES.length],
            "--d": `${order * 35}ms`,
            "--r": `${Math.round(rand(i, seed + 3) * 24 - 12)}deg`,
          } as CSSProperties;
          return <span key={i} className="tr-cell" style={style} />;
        })}
      </div>
    </div>
  );
}

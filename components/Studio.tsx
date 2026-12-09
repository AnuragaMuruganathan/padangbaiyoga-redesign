"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Img, { type PhotoName } from "./Img";
import TileReveal from "./TileReveal";
import { scrollToId } from "./Header";

const PHOTOS: { name: PhotoName; alt: string; cls: string; pos?: string; sizes: string }[] = [
  { name: "studio-bale", alt: "The empty balé: timber roof, tiled floor and the green hillside", cls: "g-a", pos: "40% 50%", sizes: "(min-width: 1024px) max(33vw, 137vh), 100vw" },
  { name: "studio-dancers", alt: "Two students in dancer pose, palms touching, against the bay", cls: "g-b", sizes: "(min-width: 1024px) max(22vw, 70vh), 78vw" },
  { name: "studio-wheel", alt: "Wheel pose silhouetted at the edge of the balé", cls: "g-c", sizes: "(min-width: 1024px) max(22vw, 88vh), 100vw" },
  { name: "studio-fold", alt: "Students folding forward on blue mats across the painted tiles", cls: "g-d", pos: "50% 60%", sizes: "(min-width: 1024px) max(50vw, 90vh), 100vw" },
  { name: "studio-beach", alt: "White sand beach of Padang Bai seen from a shaded shelter", cls: "g-f", pos: "40% 50%", sizes: "(min-width: 1024px) max(22vw, 62vh), 100vw" },
];

const noopSubscribe = () => () => {};

export default function Studio() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + PHOTOS.length) % PHOTOS.length)), []);
  const close = useCallback(() => setOpen(null), []);

  const dialogRef = useRef<HTMLDivElement>(null);
  // false on the server and during hydration, true afterwards: the portal never causes a mismatch.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    // Everything behind the viewer is inert: no focus, no clicks, hidden from screen readers.
    const behind = Array.from(document.querySelectorAll<HTMLElement>("body > header, body > main, body > footer, body > .skip-link"));
    behind.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => (el.inert = false));
      // Focus goes back to the photo that opened the viewer, once the page is interactive again.
      lastTrigger.current?.focus();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  return (
    <section id="studio" className="frame studio" aria-labelledby="studio-title">
      {PHOTOS.map((p, k) => (
        <TileReveal key={p.name} className={`cell ${p.cls}`} seed={k}>
          <button
            type="button"
            className="g-btn"
            aria-label={`Enlarge photo: ${p.alt}`}
            onClick={(e) => {
              lastTrigger.current = e.currentTarget;
              setOpen(k);
            }}
          >
            <Img name={p.name} alt={p.alt} sizes={p.sizes} position={p.pos} />
          </button>
        </TileReveal>
      ))}
      <div className="cell g-e panel panel--indigo">
        <h2 id="studio-title" data-reveal>Our studio</h2>
        <p data-reveal>Situated above Padang Bai with incredible views, our balé is an amazing place to practise yoga.</p>
        <a href="#reviews" className="link-arrow" data-reveal onClick={(e) => { e.preventDefault(); scrollToId("reviews"); }}>
          What our students say
        </a>
      </div>

      {mounted &&
        createPortal(
      <AnimatePresence>
        {open !== null && (
          <motion.div
            ref={dialogRef}
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Studio photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                className="lightbox-figure"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Img name={PHOTOS[open].name} alt={PHOTOS[open].alt} sizes="90vw" priority />
              </motion.div>
            </AnimatePresence>
            <button ref={closeRef} type="button" className="lb-btn lb-close" aria-label="Close photo" onClick={close}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

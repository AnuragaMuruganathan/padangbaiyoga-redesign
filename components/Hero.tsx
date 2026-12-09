"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Img, { Tile, type PhotoName } from "./Img";
import data from "@/lib/images.json";
import { scrollToId } from "./Header";

const SLIDES: { name: PhotoName; alt: string; pos: string }[] = [
  { name: "hero-bay-class", alt: "Students in a seated twist on the tiled balé floor, Padang Bai bay behind them", pos: "50% 45%" },
  { name: "hero-meditation", alt: "Teacher leading meditation with students facing the bay", pos: "50% 55%" },
  { name: "hero-circle", alt: "Class meditating in the open balé above the harbour", pos: "50% 50%" },
];

const TILE_SETS = [
  ["tile-21", "tile-41", "tile-30"],
  ["tile-10", "tile-31", "tile-00"],
  ["tile-40", "tile-20", "tile-11"],
];

const WORDS = "Find union of body, mind and spirit.".split(" ");
const SIZES = "(min-width: 1024px) max(64vw, 190vh), 155vw";

/** Warm the browser cache with the photo that will fade in next, using the same srcset the <img> will use. */
function preload(name: PhotoName) {
  const im = new Image();
  im.sizes = SIZES;
  im.srcset = data.photos[name].sizes.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [running, setRunning] = useState(true);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // The slideshow only runs while the hero is on screen and the tab is visible (no pause button needed).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let onScreen = true;
    const update = () => setRunning(onScreen && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (reduce || !running) return;
    const next = SLIDES[(i + 1) % SLIDES.length].name;
    const warm = window.setTimeout(() => preload(next), 1500);
    const t = window.setTimeout(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => {
      window.clearTimeout(warm);
      window.clearTimeout(t);
    };
  }, [reduce, running, i]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section ref={ref} id="home" className="frame hero" aria-label="Welcome">
      <div className="hero-photo">
        {/* First slide is server-rendered so the LCP image never waits for JS. */}
        <div className="hero-slide hero-slide--base">
          <Img name={SLIDES[0].name} alt={SLIDES[0].alt} sizes={SIZES} priority position={SLIDES[0].pos} />
        </div>
        <AnimatePresence initial={false}>
          {i !== 0 && (
            <motion.div
              key={i}
              className="hero-slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <motion.div className="hero-zoom" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 7, ease: "linear" }}>
                <Img name={SLIDES[i].name} alt={SLIDES[i].alt} sizes={SIZES} position={SLIDES[i].pos} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="hero-panel">
        <h1 className="hero-title" aria-label="Find union of body, mind and spirit.">
          {WORDS.map((w, k) => (
            <motion.span
              key={k}
              className="word"
              aria-hidden="true"
              initial={reduce ? false : { y: "0.9em", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 + k * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p className="hero-lead" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.6 }}>
          Hatha yoga in an open balé high above Padang Bai bay. Every level welcome.
        </motion.p>
        <motion.div className="btn-row" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
          <a href="#classes" className="btn btn--light" onClick={(e) => go(e, "classes")}>
            View class schedule
          </a>
          <a href="#contact" className="btn btn--ghost" onClick={(e) => go(e, "contact")}>
            How to find us
          </a>
        </motion.div>
      </div>

      <div className="hero-tiles" aria-hidden="true">
        {[0, 1, 2].map((slot) => (
          <div key={slot} className="hero-tile">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={TILE_SETS[i][slot]}
                className="hero-tile-face"
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.55, delay: slot * 0.12, ease: [0.4, 0, 0.2, 1] }}
              >
                <Tile name={TILE_SETS[i][slot]} eager sizes="(min-width: 1024px) 12vw, 33vw" />
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

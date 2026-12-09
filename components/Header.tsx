"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { NAV } from "@/lib/site";

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector<HTMLElement>(".site-header");
  const offset = header ? header.getBoundingClientRect().height : 0;
  const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - offset;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.round(top), behavior: reduce ? "auto" : "smooth" });
  history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  const headerRef = useRef<HTMLElement>(null);

  // Active link follows the section crossing a line a third of the way down the screen.
  // IntersectionObserver keeps layout reads off the scroll path.
  useEffect(() => {
    const ids: string[] = NAV.map((n) => n.id);
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const owner = new Map<Element, string>();
    let current = "home";
    for (const s of sections) {
      if (ids.includes(s.id)) current = s.id;
      owner.set(s, current); // sections without a menu item belong to the item above them
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(owner.get(e.target) ?? "home");
      },
      { rootMargin: "-72px 0px -64% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    // A tap anywhere outside the header closes the menu.
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const go = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    // Let the mobile panel collapse first so the header height is final.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  }, []);

  return (
    <header ref={headerRef} className={`site-header${open ? " is-open" : ""}`}>
      <div className="header-bar">
        <a href="#home" className="wordmark" onClick={(e) => go(e, "home")} aria-label="Padang Bai Yoga Balé, back to top" translate="no">
          Padang Bai Yoga Balé
        </a>
        <nav className="nav-desktop" aria-label="Main">
          {NAV.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={(e) => go(e, id)} className={active === id ? "is-active" : undefined} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
        </button>
      </div>
      <nav id="mobile-nav" className="nav-mobile" aria-label="Main" hidden={!open}>
        {NAV.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={(e) => go(e, id)} className={active === id ? "is-active" : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

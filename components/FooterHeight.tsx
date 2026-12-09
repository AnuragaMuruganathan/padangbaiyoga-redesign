"use client";
import { useEffect } from "react";

/** Writes the real header and footer heights into CSS variables so the frames always add up to one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".header-bar");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const sync = () => {
      if (header) root.style.setProperty("--header-h", `${header.offsetHeight}px`);
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    };
    sync();
    const ro = new ResizeObserver(sync);
    if (header) ro.observe(header);
    if (footer) ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}

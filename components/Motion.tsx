"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Reveals sections and pages as they scroll into view, in every browser.
// Content stays visible without JavaScript, and nothing moves under reduced motion.
const targets = [
  ".home-section:not(.home-section--hero) .home-head", ".home-strip__row", ".home-cell", ".home-cases",
  ".dash", ".flow__box", ".flow__verdict", ".flow__note", ".dash__stats li", ".dash__row", ".home-tiles__row", ".home-faq > *", ".home-section--cta .home-head",
  ".page-band h1", ".page-body > *", ".page-cards > *", ".page-toc", ".site-footer__top > *", ".ui-footer-wordmark",
].join(",");

function countUp(el: HTMLElement) {
  const node = el.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE) return;
  const text = node.textContent ?? "";
  const end = Number(text.replace(/,/g, ""));
  if (!Number.isFinite(end) || end <= 0) return;
  const start = performance.now();
  const duration = 1200;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = Math.round(end * eased).toLocaleString("en-US");
    if (t < 1) requestAnimationFrame(step);
    else node.textContent = text;
  };
  requestAnimationFrame(step);
}

export function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    root.classList.add("motion");
    const els = Array.from(document.querySelectorAll<HTMLElement>(targets));
    els.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(targets)) : [el];
      el.style.setProperty("--i", String(Math.min(siblings.indexOf(el), 8)));
      el.classList.add("reveal");
    });
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add("is-in");
        el.querySelectorAll<HTMLElement>(".dash__stats strong").forEach(countUp);
        if (el.matches(".dash__stats li")) el.querySelectorAll<HTMLElement>("strong").forEach(countUp);
        io.unobserve(el);
      }
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

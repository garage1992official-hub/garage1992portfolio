"use client";

import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Smooth scrolling, matching the reference's eased page movement. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Let phones & tablets use native OS 60/120Hz touch inertia with zero competing rAF loop
    if (window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches) return;

    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    // Prevent native CSS smooth-scroll from fighting Lenis per-frame scroll updates
    document.documentElement.style.scrollBehavior = "auto";

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onAnchor = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      event.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0 });
    };
    document.addEventListener("click", onAnchor);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchor);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  return null;
}

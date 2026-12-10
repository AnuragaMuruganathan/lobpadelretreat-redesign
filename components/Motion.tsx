"use client";

import { useEffect } from "react";

/**
 * Scroll motion for the whole page. Every effect stays inside its own section:
 * no pins, no layout changes, only transform / opacity / clip-path.
 * GSAP is only downloaded and set up when the visitor first scrolls, touches
 * or uses the keyboard, so it never competes with the first paint. Sections
 * already on screen at that moment are left untouched.
 */
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Tiles open like a curtain when their section arrives (once).
        // Sections already scrolled past are left as they are.
        gsap.utils.toArray<HTMLElement>("main > section:not(.hero)").forEach((section) => {
          if (section.getBoundingClientRect().top < window.innerHeight * 0.78) return;
          const tiles = section.querySelectorAll<HTMLElement>("[data-tile]");
          const words = section.querySelectorAll<HTMLElement>(".kw > span");
          const fades = section.querySelectorAll<HTMLElement>("[data-fade]");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
            defaults: { ease: "expo.out" },
          });
          if (tiles.length)
            tl.from(tiles, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.8, stagger: { amount: 0.25 }, clearProps: "clipPath" }, 0);
          if (words.length) tl.from(words, { yPercent: 110, duration: 0.6, stagger: { amount: 0.2 }, clearProps: "transform" }, 0.1);
          if (fades.length) tl.from(fades, { y: 12, opacity: 0, duration: 0.45, stagger: { amount: 0.2 }, clearProps: "opacity,transform" }, 0.2);
        });

        // Photos settle inside their tile while the section scrolls past.
        gsap.utils.toArray<HTMLElement>(".drift").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // The logo ball in the hero turns as the page starts to scroll.
        if (document.querySelector(".hero-ball")) {
          gsap.to(".hero-ball", {
            rotate: 140,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
          });
        }

        // Community statement lights up word by word, scrubbed by scroll.
        const statement = document.querySelectorAll<HTMLElement>(".statement .w");
        if (statement.length) {
          gsap.fromTo(
            statement,
            { opacity: 0.28 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: ".statement", start: "top 85%", end: "top 30%", scrub: true },
            },
          );
        }
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      cleanup = () => {
        window.removeEventListener("load", refresh);
        ctx.revert();
      };
    };

    const events = ["scroll", "wheel", "touchstart", "keydown", "pointerdown"] as const;
    const kick = () => {
      events.forEach((ev) => window.removeEventListener(ev, kick));
      void start();
    };
    // A page opened mid-way (reload, deep link) starts straight away.
    if (window.scrollY > 0) kick();
    else events.forEach((ev) => window.addEventListener(ev, kick, { passive: true, once: true }));

    return () => {
      cancelled = true;
      events.forEach((ev) => window.removeEventListener(ev, kick));
      cleanup?.();
    };
  }, []);

  return null;
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide scroll motion. Everything animates transform / opacity / clip-path
 * only, stays inside its own section, and never pins.
 *
 *  [data-reveal]         fade + rise once on entry
 *  [data-stagger]        children rise one after another
 *  [data-tiles]          children uncover with a clip from below
 *  [data-arch]           circle → arch morph, scrubbed with scroll
 *  [data-drift]          slow vertical drift of an image inside a clipped box
 *  [data-draw]           vertical line drawn with scroll
 */
export default function ScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-tiles]").forEach((el) => {
        gsap.from(el.children, {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 0.8,
          stagger: { each: 0.07, grid: "auto", from: "start" },
          ease: "expo.out",
          clearProps: "clipPath",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-arch]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(7% 7% 7% 7% round 50% 50% 50% 50%)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 50% 50% 18px 18px)",
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top 85%",
              end: "top 15%",
              scrub: 0.6,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -1.6 },
          {
            yPercent: 1.6,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top 80%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });

  return null;
}

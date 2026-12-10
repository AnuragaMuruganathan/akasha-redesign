"use client";
/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { FEATURED, QUOTES, RATINGS } from "@/lib/content";
import Icon from "./Icon";
import Pic from "./Pic";

const DELAY = 6500;

export default function Reviews() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [manual, setManual] = useState(false);
  const reduce = useReducedMotion();
  const q = QUOTES[i];

  useEffect(() => {
    if (hold || reduce) return;
    const id = window.setTimeout(() => {
      if (document.visibilityState === "visible") setI((v) => (v + 1) % QUOTES.length);
    }, DELAY);
    return () => window.clearTimeout(id);
  }, [i, hold, reduce]);

  // warm the next photo so the crossfade never flashes
  useEffect(() => {
    const next = QUOTES[(i + 1) % QUOTES.length].img;
    const img = new Image();
    img.src = window.matchMedia("(max-width: 767px)").matches ? `/images/${next}-m.webp` : `/images/${next}.webp`;
  }, [i]);

  const step = (d: number) => {
    setManual(true);
    setI((v) => (v + d + QUOTES.length) % QUOTES.length);
  };

  return (
    <section id="reviews" className="frame flex flex-col bg-ink text-white">
      <div
        className="relative min-h-[560px] flex-1 overflow-hidden lg:min-h-0"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={q.img}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <motion.div
              className="h-full w-full"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: reduce ? 0 : 8, ease: "linear" }}
            >
              <Pic name={q.img} alt="" className="h-full w-full" pos={q.pos} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(20,20,18,0.78)_0%,rgba(20,20,18,0.45)_55%,rgba(20,20,18,0.25)_100%)]" />

        <div className="wrap pad relative flex h-full flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="h2 max-w-[20ch]" data-reveal>
              We know this is a big step for you
            </h2>
            <p className="lead max-w-[46ch] !text-white/80" data-reveal>
              So we do everything to make this the best investment of your life.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="min-h-[150px] max-w-[760px] lg:max-w-[min(760px,46%)]" aria-live={manual ? "polite" : "off"}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={q.by}
                  className="m-0"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <blockquote className="m-0 text-[clamp(21px,2.1vw,32px)] font-light leading-snug">&ldquo;{q.text}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-[16px] font-medium text-mint">{q.by}</figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-[var(--gap)]">
              <ul className="m-0 flex list-none flex-wrap gap-[var(--gap)] p-0">
                {RATINGS.map((r) => (
                  <li key={r.alt} className="flex items-center gap-[5px] rounded-[14px] bg-white px-4 py-2.5 text-ink">
                    <img src={`/images/${r.logo}.webp`} alt={r.alt} width={r.w} height={176} loading="lazy" className="h-9 w-auto" />
                    <span className="flex flex-col gap-1">
                      <img src={`/images/${r.stars}.webp`} alt="" width={400} height={96} loading="lazy" className="h-3.5 w-auto" />
                      <span className="text-[13px] leading-none text-ink-soft">{r.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-[var(--gap)]">
                <button type="button" onClick={() => step(-1)} aria-label="Previous review" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-ink">
                  <Icon name="arrow" size={20} className="rotate-180" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next review" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-ink">
                  <Icon name="arrow" size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* featured in */}
      <div className="relative h-[clamp(84px,12vh,108px)] shrink-0 overflow-hidden border-t border-white/10">
        <Pic name="featured-bg" alt="" className="absolute inset-0 h-full w-full" pos="50% 60%" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative flex h-full items-center">
          <p className="relative z-10 m-0 hidden h-full shrink-0 items-center bg-ink/80 pl-[var(--gutter)] pr-6 text-[16px] font-medium sm:flex">
            As featured in
          </p>
          <div className="marquee h-full flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <ul className="marquee-track m-0 flex h-full w-max list-none items-center p-0">
              {[...FEATURED, ...FEATURED].map((f, k) => (
                <li key={`${f.n}-${k}`} className="px-[clamp(18px,2.4vw,36px)]" aria-hidden={k >= FEATURED.length ? true : undefined}>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={k >= FEATURED.length ? -1 : undefined}
                    className="block opacity-80 transition-opacity hover:opacity-100"
                  >
                    <img
                      src={`/images/featured-${f.n}.webp`}
                      alt={f.alt}
                      width={f.w}
                      height={f.h}
                      loading="lazy"
                      className="h-[clamp(30px,4.6vh,44px)] w-auto max-w-[180px] object-contain"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

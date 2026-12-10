"use client";
/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { TEACHERS } from "@/lib/content";
import Icon from "./Icon";

export default function Teachers() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = TEACHERS[i];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const n = (i + dir + TEACHERS.length) % TEACHERS.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="teachers" className="frame bg-sand">
      <div className="wrap pad grid h-full items-stretch gap-[clamp(24px,3.6vw,56px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)]">
        <div className="flex min-h-0 flex-col gap-[clamp(14px,2.4vh,22px)]">
          <div className="flex flex-col gap-[clamp(8px,1.4vh,14px)]">
          <h2 className="h2" data-reveal>
            Meet your teachers
          </h2>
          <p className="lead max-w-[40ch]" data-reveal>
            Heart-centred senior teachers who live what they teach.
          </p>
          </div>
          <div role="tablist" aria-label="Teachers" aria-orientation="vertical" className="grid min-h-0 flex-1 auto-rows-fr gap-[var(--gap)]" onKeyDown={onKey} data-stagger>
            {TEACHERS.map((x, k) => (
              <button
                key={x.name}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                role="tab"
                id={`tab-${x.name}`}
                aria-selected={k === i}
                aria-controls="teacher-panel"
                tabIndex={k === i ? 0 : -1}
                onClick={() => setI(k)}
                className={`flex min-h-[76px] cursor-pointer items-center gap-[5px] rounded-[14px] px-4 py-3 text-left transition-colors duration-300 ${
                  k === i ? "bg-ink text-white" : "bg-white/60 text-ink hover:bg-white"
                }`}
              >
                <img src={x.img} alt="" width={510} height={502} loading="lazy" className="h-[clamp(48px,8vh,76px)] w-[clamp(48px,8vh,76px)] shrink-0 rounded-full object-cover" />
                <span className="flex-1">
                  <span className="block text-[clamp(20px,1.7vw,26px)] font-light leading-tight">{x.name}</span>
                  <span className={`block text-[14px] ${k === i ? "text-white/75" : "text-ink-soft"}`}>{x.role}</span>
                  <span className={`mt-1 hidden text-[14px] leading-snug lg:[@media(min-height:800px)]:block ${k === i ? "text-white/85" : "text-ink-soft"}`}>{x.bio}</span>
                </span>
                <Icon name="arrow" size={20} className={`transition-transform duration-300 ${k === i ? "translate-x-0" : "-translate-x-1 opacity-40"}`} />
              </button>
            ))}
          </div>
          <a
            href="https://www.youtube.com/channel/UC_it-VI0YKydHLZf7L5cnAA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 self-start font-medium text-orange-text transition-colors hover:text-ink"
          >
            <Icon name="youtube" size={22} /> Watch the interviews
          </a>
        </div>

        <div className="relative mx-auto aspect-square self-center w-[min(100%,clamp(260px,68vh,600px))]" aria-hidden="true">
          <motion.svg
            className="absolute -inset-[5%] h-[110%] w-[110%]"
            viewBox="0 0 100 100"
            animate={{ rotate: i * 120 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle cx="50" cy="50" r="49" fill="none" stroke="var(--orange)" strokeWidth="0.5" pathLength={1} strokeDasharray="0.72 0.28" strokeLinecap="round" />
          </motion.svg>
          <div className="absolute inset-0 overflow-hidden rounded-full bg-white">
            <AnimatePresence initial={false}>
              <motion.img
                key={t.img}
                src={t.img}
                alt=""
                width={510}
                height={502}
                loading="lazy"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>

        <div id="teacher-panel" role="tabpanel" aria-labelledby={`tab-${t.name}`} className="relative flex min-h-[260px] flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col gap-[5px]"
            >
              <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="text-orange">
                <path fill="currentColor" d="M0 26V15.6C0 6.9 4.6 1.7 13.2 0l1.5 3.4C9.9 4.9 7.6 7.8 7.4 12H14v14H0Zm19.3 0V15.6C19.3 6.9 23.9 1.7 32.5 0L34 3.4c-4.8 1.5-7.1 4.4-7.3 8.6h6.6v14H19.3Z" />
              </svg>
              <blockquote className="m-0 text-[clamp(19px,1.6vw,24px)] font-light leading-snug">{t.quote}</blockquote>
              <p className="m-0 text-[15px] font-medium">{t.by}</p>
              <div className="mt-2 flex items-center gap-[5px] border-t border-ink/15 pt-3">
                <img src="/images/e-ryt-500.webp" alt="E-RYT 500" width={258} height={258} loading="lazy" className="h-16 w-16 shrink-0" />
                <p className="m-0 text-[15px] leading-snug text-ink-soft">Experienced Registered Yoga Teacher, the highest Yoga Alliance level.</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { NAV, SOCIALS } from "@/lib/content";
import Icon from "./Icon";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // keep --footer-h equal to the real footer height so the last section and
  // the footer always share one screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="bg-ink text-white">
      <div className="wrap flex flex-col gap-5 py-[clamp(22px,3.2vh,32px)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <a href="#home" className="flex shrink-0 items-center gap-3" aria-label="Akasha Yoga Academy, back to top">
            <img src="/images/logo-emblem-white.png" alt="" width={472} height={453} className="h-11 w-auto" />
            <img src="/images/logo-wordmark-white.png" alt="Akasha Yoga Academy" width={880} height={212} className="h-[34px] w-auto" />
          </a>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-[clamp(14px,1.9vw,30px)] gap-y-1">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="inline-flex min-h-11 items-center text-[length:var(--nav-size)] font-medium text-white/85 transition-colors hover:text-mint">
                {n.label}
              </a>
            ))}
          </nav>

          <ul className="m-0 flex list-none gap-[var(--gap)] p-0">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition-colors hover:border-mint hover:bg-mint hover:text-ink"
                >
                  <Icon name={s.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-1 border-t border-white/15 pt-4 text-[14px] text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <p className="m-0">Yoga Alliance Registry ID 87485</p>
          <p className="m-0">Akasha Yoga Coaching LLC, Albuquerque NM, USA</p>
          <p className="m-0">&copy; 2011&ndash;2026 Akasha Yoga Academy</p>
        </div>
      </div>
    </footer>
  );
}

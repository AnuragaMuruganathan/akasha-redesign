"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";
import Icon from "./Icon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // highlight the section in view
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 40 && setActive("");
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  // lock page scroll while the phone menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.querySelectorAll("main, footer").forEach((el) => ((el as HTMLElement).inert = open));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.overflow = "";
    document.querySelectorAll("main, footer").forEach((el) => ((el as HTMLElement).inert = false));
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-ink/10 bg-ivory">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#home" onClick={(e) => go(e, "home")} className="flex shrink-0 items-center gap-3" aria-label="Akasha Yoga Academy, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-emblem-dark.png" alt="" width={472} height={453} className="h-11 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-wordmark-dark.png" alt="Akasha Yoga Academy" width={880} height={212} className="h-[34px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(14px,1.9vw,30px)] lg:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`relative py-2 text-[length:var(--nav-size)] font-medium transition-colors duration-200 hover:text-orange-text ${
                active === n.id ? "text-orange-text" : "text-ink"
              }`}
              aria-current={active === n.id ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
          <a href="#courses" className="btn btn-primary ml-1 !min-h-[44px] !px-5">
            Enroll now
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] flex flex-col gap-1 overflow-y-auto bg-ivory px-[var(--gutter)] py-6 lg:hidden"
          >
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => go(e, n.id)}
                className="flex min-h-12 items-center border-b border-ink/10 text-[22px] font-light"
              >
                {n.label}
              </a>
            ))}
            <a href="#courses" onClick={(e) => go(e, "courses")} className="btn btn-primary mt-5 self-start">
              Enroll now
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

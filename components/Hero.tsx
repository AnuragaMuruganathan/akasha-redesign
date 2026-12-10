"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import Icon from "./Icon";
import Pic from "./Pic";

const TITLE = ["Yoga", "teacher", "trainings", "online"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // start the loop only when motion is allowed; nothing downloads otherwise
  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.preload = "auto";
    v.play().catch(() => {});
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".hero-emblem", { opacity: 0, scale: 0.9, duration: 1.2 })
          .fromTo(
            ".hero-ring",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" },
            0.1,
          )
          .from(".hero-word", { yPercent: 110, duration: 1, stagger: 0.08 }, 0.25)
          .from(".hero-sub", { opacity: 0, y: 12, duration: 0.8 }, 0.7)
          .from(".hero-cta > *", { opacity: 0, y: 12, duration: 0.7, stagger: 0.08 }, 0.85)
          .from(".hero-offer", { yPercent: 100, duration: 0.9 }, 0.9);
      });
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="frame frame-hero flex flex-col bg-ink text-white" aria-label="Akasha Yoga Academy">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <Pic name="hero-poster" alt="" priority className="absolute inset-0 h-full w-full" />
        <video
          ref={video}
          className="hero-video absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="none"
          poster="/images/hero-poster.webp"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,20,18,0.35)_0%,rgba(20,20,18,0.62)_100%)]" />
      </div>

      <div className="wrap relative flex flex-1 flex-col items-center justify-center gap-[clamp(14px,2.2vh,26px)] py-6 text-center">
        <div className="hero-emblem relative grid place-items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-emblem-white.png"
            alt=""
            width={472}
            height={453}
            className="h-[clamp(84px,14vh,128px)] w-auto"
          />
          <svg className="pointer-events-none absolute -inset-[16%] h-[132%] w-[132%]" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              className="hero-ring"
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="var(--orange)"
              strokeWidth="0.7"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="0"
              transform="rotate(115 50 50)"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h1 className="h-display m-0 max-w-[16ch] text-[clamp(34px,5.4vw,78px)] lg:max-w-none">
          {TITLE.map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span className="hero-word inline-block">
                {w}
                {i < TITLE.length - 1 ? " " : ""}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-sub m-0 text-[clamp(16px,1.4vw,21px)] font-light tracking-[0.02em] text-white/90">
          Journey with us into the depths of Yoga
        </p>

        <div className="hero-cta flex flex-wrap items-center justify-center gap-[5px]">
          <a href="#courses" className="btn btn-primary">
            Explore courses <Icon name="arrow" size={18} className="arrow" />
          </a>
          <a href="#faq" className="btn btn-ghost-light">
            Free sample class
          </a>
        </div>
      </div>

      <div className="hero-offer relative bg-mint text-ink">
        <div className="wrap flex min-h-14 flex-wrap items-center justify-center gap-x-[5px] gap-y-1 py-2 text-center text-[15px] sm:text-base">
          <p className="m-0">
            <span className="font-semibold">Light Within offer:</span> 200-hour online training for US$299 instead of US$1,190, until Dec 16.
          </p>
          <a href="#courses" className="inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-white">
            Save 75% <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

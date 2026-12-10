"use client";
/* eslint-disable @next/next/no-img-element */

import { COURSES, FEATURED_COURSE } from "@/lib/content";
import Icon from "./Icon";

function pick(title: string) {
  window.dispatchEvent(new CustomEvent("akasha:course", { detail: title }));
}

const shade =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,18,0)_25%,rgba(20,20,18,0.55)_60%,rgba(20,20,18,0.9)_100%)]";

export default function Courses() {
  const f = FEATURED_COURSE;
  return (
    <section id="courses" className="frame bg-white">
      <div className="wrap pad flex h-full flex-col gap-[clamp(14px,2.4vh,24px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <h2 className="h2 max-w-[22ch]" data-reveal>
            Online yoga teacher trainings and courses
          </h2>
          <p className="lead max-w-[42ch]" data-reveal>
            Yoga Alliance certified. Learn at your own pace from home, guided by senior teachers.
          </p>
        </div>

        <div
          data-tiles
          className="grid min-h-0 flex-1 grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2"
        >
          {/* featured 200-hour tile */}
          <a
            href="#contact"
            onClick={() => pick(f.title)}
            className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[14px] p-[clamp(16px,1.6vw,24px)] text-white sm:row-span-2 lg:min-h-0"
          >
            <img
              src={f.img}
              alt=""
              width={738}
              height={720}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className={shade} />
            <span className="absolute left-4 top-4 rounded-full bg-orange-btn px-3 py-1.5 text-[13px] font-semibold">
              75% off until Dec 16
            </span>
            <div className="relative flex flex-col gap-[5px]">
              <h3 className="m-0 text-[clamp(20px,1.6vw,24px)] font-normal leading-tight">{f.title}</h3>
              <p className="m-0 text-[15px] leading-snug text-white/85 lg:[@media(max-height:760px)]:hidden">{f.text}</p>
              <dl className="m-0 grid grid-cols-2 gap-[var(--gap)]">
                {f.plans.map((p) => (
                  <div key={p.name} className="rounded-[12px] bg-white/12 p-3 backdrop-blur-sm">
                    <dt className="text-[14px] text-white/80">{p.name}</dt>
                    <dd className="m-0 flex flex-wrap items-baseline gap-x-2 text-[18px] font-semibold">
                      {p.price}
                      {p.was && <s className="text-[13px] font-normal text-white/60">{p.was}</s>}
                    </dd>
                    <dd className="m-0 text-[13px] leading-snug text-white/75">{p.note}</dd>
                  </div>
                ))}
              </dl>
              <span className="inline-flex items-center gap-2 text-[16px] font-medium">
                Enroll now <Icon name="arrow" size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </a>

          {COURSES.map((c) => (
            <a
              key={c.id}
              href="#contact"
              onClick={() => pick(c.title)}
              className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[14px] p-[clamp(14px,1.3vw,20px)] text-white lg:min-h-0"
            >
              <img
                src={c.img}
                alt=""
                width={738}
                height={720}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                style={{ objectPosition: c.pos ?? "50% 50%" }}
              />
              <div className={shade} />
              <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Icon name="arrow" size={18} />
              </span>
              <div className="relative flex flex-col gap-[5px]">
                <h3 className="m-0 text-[clamp(17px,1.25vw,19px)] font-normal leading-tight">{c.title}</h3>
                <p className="m-0 max-h-0 overflow-hidden text-[14px] leading-snug text-white/85 opacity-0 transition-[opacity] duration-300 group-hover:max-h-none group-hover:opacity-100 group-focus-visible:max-h-none group-focus-visible:opacity-100 [@media(hover:none)]:max-h-none [@media(hover:none)]:opacity-100">
                  {c.text}
                </p>
                <p className="m-0 flex items-baseline gap-[5px]">
                  <span className="rounded-full bg-mint px-2.5 py-0.5 text-[15px] font-semibold text-ink">{c.price}</span>
                  {c.was && <s className="text-[13px] text-white/70">{c.was}</s>}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

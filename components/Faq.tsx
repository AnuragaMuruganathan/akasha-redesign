"use client";

import { useState } from "react";
import { EMAIL, FAQS } from "@/lib/content";
import Icon from "./Icon";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);

  const request = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const kind = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ?? "brochure";
    const subject = kind === "sample" ? "Free sample class" : "Brochure request";
    const body = `Hello Akasha team,\n\nPlease send me the ${kind === "sample" ? "free sample classes" : "brochure"}.\n\nMy email: ${data.get("email")}`;
    setSent(true);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="faq" className="frame bg-ivory">
      <div className="wrap pad grid h-full items-center gap-[clamp(24px,4vw,64px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-[clamp(14px,2.4vh,24px)]">
          <div className="flex flex-col gap-[clamp(10px,1.6vh,16px)]">
          <h2 className="h2 max-w-[18ch]" data-reveal>
            Questions before you begin
          </h2>
          <p className="lead max-w-[44ch]" data-reveal>
            Everything about the courses, certification and how our online platform works.
          </p>
          </div>

          <form onSubmit={request} className="flex flex-col gap-[5px] rounded-[18px] bg-ink p-[clamp(18px,2vw,28px)] text-white" data-reveal>
            <p className="m-0 text-[clamp(18px,1.4vw,21px)] font-light leading-snug">Download the brochure or watch free sample classes</p>
            <div>
              <label htmlFor="brochure-email" className="label !text-white/85">
                Your email
              </label>
              <input id="brochure-email" name="email" type="email" required autoComplete="email" spellCheck={false} placeholder="you@example.com" className="field !border-white/20" />
            </div>
            <div className="mt-1 flex flex-wrap gap-[var(--gap)]">
              <button type="submit" value="brochure" className="btn btn-primary">
                Get the brochure
              </button>
              <button type="submit" value="sample" className="btn btn-ghost-light">
                Free sample class
              </button>
            </div>
            <p className="m-0 text-[13px] text-white/70" role="status" aria-live="polite">
              {sent ? `Your email app should open now. If it doesn't, write to ${EMAIL}.` : "No spam, ever. Unsubscribe anytime."}
            </p>
          </form>
        </div>

        <ul className="m-0 grid list-none content-center gap-[var(--gap)] p-0" data-stagger>
          {FAQS.map((f, k) => {
            const isOpen = open === k;
            return (
              <li key={f.q} className={`rounded-[14px] transition-colors duration-300 ${isOpen ? "bg-white" : "bg-white/55"}`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-q-${k}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${k}`}
                    onClick={() => setOpen(isOpen ? -1 : k)}
                    className={`flex w-full ${isOpen ? "min-h-[60px]" : "min-h-[clamp(56px,11.4vh,104px)]"} cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-[clamp(16px,1.15vw,18px)] font-medium`}
                  >
                    {f.q}
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300 ${
                        isOpen ? "rotate-45 bg-orange-btn text-white" : "bg-mint text-ink"
                      }`}
                    >
                      <Icon name="plus" size={16} stroke={2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${k}`}
                  role="region"
                  inert={!isOpen}
                  aria-hidden={!isOpen}
                  aria-labelledby={`faq-q-${k}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="m-0 px-5 pb-4 text-[clamp(15px,1.05vw,16px)] leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

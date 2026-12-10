"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/content";
import Icon from "./Icon";

export default function Contact() {
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setMsg(`I am interested in the ${(e as CustomEvent<string>).detail}. `);
    window.addEventListener("akasha:course", on);
    return () => window.removeEventListener("akasha:course", on);
  }, []);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get("question")}\n\nReply to: ${data.get("email")}`;
    setSent(true);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Question from the website")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="frame frame-last bg-white">
      <div className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative h-56 overflow-hidden sm:h-72 lg:h-auto">
          <img
            src="/images/course-200h-premium.webp"
            alt="A yoga class practising together in an open Bali shala"
            width={1000}
            height={667}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
          />
        </div>

        <div className="pad flex min-h-0 flex-col justify-center gap-[clamp(10px,1.8vh,18px)] px-[var(--gutter)] lg:pl-[clamp(24px,4vw,64px)]">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 className="h2" data-reveal>
              Contact us
            </h2>
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-orange-text transition-colors hover:text-ink">
              <Icon name="mail" size={18} /> {EMAIL}
            </a>
          </div>
          <p className="lead max-w-[60ch]" data-reveal>
            Ask us anything. We reply by WhatsApp or email within a few hours, with a special gift from us.
          </p>

          <form onSubmit={send} className="grid gap-[5px] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" data-reveal>
            <div className="sm:col-span-2">
              <label htmlFor="question" className="label">
                Your question
              </label>
              <textarea
                id="question"
                name="question"
                required
                rows={2}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Ask us any question here…"
                className="field block max-h-[22vh] min-h-[72px] resize-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="label">
                Your best email
              </label>
              <input id="contact-email" name="email" type="email" required autoComplete="email" spellCheck={false} placeholder="you@example.com" className="field" />
            </div>
            <div className="flex items-end">
              <button type="submit" className="btn btn-primary w-full">
                Ask question <Icon name="arrow" size={18} className="arrow" />
              </button>
            </div>
          </form>
          <p className="m-0 min-h-5 text-[14px] text-ink-soft" role="status" aria-live="polite">
            {sent ? `Your email app should open now. If it doesn't, write to ${EMAIL}.` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}

import { STEPS } from "@/lib/content";
import Icon from "./Icon";
import Pic from "./Pic";

export default function Approach() {
  return (
    <section id="approach" className="frame bg-mint-soft">
      <div className="grid h-full lg:grid-cols-2">
        <div className="pad flex min-h-0 flex-col justify-center gap-[clamp(16px,2.6vh,26px)] px-[var(--gutter)] lg:pr-[clamp(24px,4vw,64px)]">
          <h2 className="h2 max-w-[20ch]" data-reveal>
            Authentic yoga, deep yet simple
          </h2>
          <p className="lead max-w-[52ch]" data-reveal>
            We share the essence of breath-based yoga so you become a confident self-practitioner, deepen your understanding, and
            pass your love of yoga on to others.
          </p>

          <ol className="relative m-0 grid list-none gap-[5px] p-0" data-stagger>
            <span
              data-draw
              aria-hidden="true"
              className="absolute bottom-6 left-[23px] top-6 w-px origin-top bg-orange"
            />
            {STEPS.map((s) => (
              <li key={s.title} className="relative flex items-start gap-[5px]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-orange-btn shadow-[0_1px_0_rgba(43,43,42,0.06)]">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="pt-1">
                  <span className="block text-[17px] font-medium leading-snug">{s.title}</span>
                  <span className="block text-[15px] leading-snug text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>

          <div data-reveal>
            <a href="#courses" className="btn btn-ghost">
              Explore our courses <Icon name="arrow" size={18} className="arrow" />
            </a>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden lg:min-h-0">
          <div data-drift className="absolute -inset-y-[2%] inset-x-0">
            <Pic
              name="teachers-graduation"
              alt="Graduates and teachers of an Akasha yoga teacher training celebrating together"
              className="h-full w-full"
              pos="50% 50%"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

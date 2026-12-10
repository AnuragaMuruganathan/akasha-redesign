/* eslint-disable @next/next/no-img-element */
import Icon from "./Icon";

const BADGES = [
  { src: "rys-200", alt: "Registered Yoga School 200", w: 308, h: 300 },
  { src: "rys-300", alt: "Registered Yoga School 300", w: 314, h: 300 },
  { src: "yacep", alt: "Yoga Alliance Continuing Education Provider", w: 252, h: 252 },
  { src: "e-ryt-500", alt: "Experienced Registered Yoga Teacher 500", w: 258, h: 258 },
];

const FACTS = [
  "Yoga Alliance Registered School since 2012",
  "More than 1,100 graduates teaching on six continents",
  "Learn at your own pace, with live Zoom guidance",
];

export default function About() {
  return (
    <section id="about" className="frame bg-ivory">
      <div className="wrap pad grid h-full items-stretch gap-[clamp(24px,4vw,64px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative min-h-[360px] lg:min-h-0">
          <div data-arch className="absolute inset-0 overflow-hidden rounded-[18px] lg:[clip-path:inset(0%_0%_0%_0%_round_50%_50%_18px_18px)]">
            <img
              src="/images/certified-yoga-instructor.webp"
              alt="A student smiling during a yoga teacher training in Bali"
              width={838}
              height={792}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[50%_30%]"
            />
          </div>
        </div>

        <div className="flex min-h-0 flex-col justify-center gap-[clamp(14px,2.4vh,24px)]">
          <h2 className="h2" data-reveal>
            Become a certified yoga teacher online
          </h2>
          <p className="lead max-w-[54ch]" data-reveal>
            Turn your passion into a meaningful profession with Yoga Alliance certified training, rooted in classical Hatha Yoga,
            Pranayama, Meditation and Yin.
          </p>

          <ul className="m-0 flex list-none flex-wrap items-center gap-[5px] p-0" data-stagger aria-label="Accreditations">
            {BADGES.map((b) => (
              <li key={b.src}>
                <img
                  src={`/images/${b.src}.webp`}
                  alt={b.alt}
                  width={b.w}
                  height={b.h}
                  loading="lazy"
                  className="h-[clamp(64px,9.5vh,92px)] w-auto"
                />
              </li>
            ))}
          </ul>

          <ul className="m-0 grid list-none gap-1 p-0" data-stagger>
            {FACTS.map((f) => (
              <li key={f} className="flex items-start gap-[5px] text-[16px]">
                <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-ink">
                  <Icon name="check" size={13} stroke={2.4} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-[5px] rounded-[18px] bg-white p-3 pr-4 sm:flex-nowrap" data-reveal>
            <img
              src="/images/deepen-practice.webp"
              alt="Yoga practice in a Bali shala"
              width={736}
              height={728}
              loading="lazy"
              className="h-[clamp(64px,10vh,84px)] w-[clamp(64px,10vh,84px)] shrink-0 rounded-full object-cover"
            />
            <p className="m-0 flex-1 text-[15px] leading-snug text-ink-soft">
              <span className="block font-medium text-ink">Deepen your knowledge and practice</span>
              Experience a deeper level of Yoga in philosophy and practice.
            </p>
            <a href="#courses" className="btn btn-primary">
              Start today <Icon name="arrow" size={18} className="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { cost } from "../content";
import { CountUp, EASE, Reveal, Ring, useRingProgress } from "./primitives";

type Stat = (typeof cost.stats)[number];

/** Share of the pinned scroll at which the second and third figures join. */
const CUES = [0.28, 0.6];

const figure = "display text-[calc(var(--disc)*0.31)] leading-none";
const figureLong = "display text-[calc(var(--disc)*0.255)] leading-none";

/** A percentage, drawn as a loop that never closes. */
function OpenLoop({ stat }: { stat: Stat }) {
  const progress = useRingProgress(stat.value / 100, true);
  return (
    <Ring progress={progress} className="size-(--disc)">
      <CountUp to={stat.value} suffix={stat.suffix} className={figure} />
    </Ring>
  );
}

/** The bill: the one solid shape in the fold. */
function FullMoon({ stat }: { stat: Stat }) {
  return (
    <div className="flex size-(--disc) items-center justify-center rounded-full bg-moon text-night">
      <CountUp to={stat.value} decimals={1} prefix={stat.prefix} suffix={stat.suffix} className={figureLong} />
    </div>
  );
}

/** A short story told on scroll: how many are ghosted, how many talk, what it costs. */
export function Cost() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const arrived = useInView(stageRef, { once: true, amount: 0.55 });
  const [scrolledTo, setScrolledTo] = useState(1);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setScrolledTo(1 + CUES.filter((cue) => progress >= cue).length);
  });

  // Someone who jumps past the fold still finds it finished.
  const shown = reduced ? cost.stats.length : arrived || scrolledTo > 1 ? scrolledTo : 0;

  return (
    <section ref={sectionRef} className={`relative bg-night text-mist ${reduced ? "" : "h-[250svh]"}`}>
      <div
        ref={stageRef}
        className="sticky top-0 flex min-h-svh flex-col items-center justify-center px-6 pt-24 pb-10 [--disc:min(8.25rem,16svh)] sm:px-8 lg:[--disc:min(22rem,27vw,44svh)]"
      >
        <Reveal className="w-full">
          <h2 className="display mx-auto max-w-[20em] lg:text-center text-[clamp(2rem,4vw,3.75rem)]">
            <span className="text-haze">{cost.headline[0]}</span> {cost.headline[1]}
          </h2>
        </Reveal>

        {/* The figures arrive one at a time, so the whole set is also given to screen readers up front. */}
        <ul className="sr-only">
          {cost.stats.map((stat) => (
            <li key={stat.caption}>
              {stat.prefix}
              {stat.value}
              {stat.suffix} {stat.caption}
            </li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="mt-10 flex min-h-[calc(var(--disc)*3+3rem)] w-full max-w-7xl flex-col items-start justify-start gap-6 lg:mt-14 lg:min-h-[calc(var(--disc)+6rem)] lg:flex-row lg:justify-center lg:gap-[clamp(1.5rem,3.5vw,3.5rem)]"
        >
          <AnimatePresence initial={!reduced} mode="popLayout">
            {cost.stats.slice(0, shown).map((stat) => (
              <motion.div
                key={stat.caption}
                layout="position"
                className="flex items-center gap-5 lg:w-(--disc) lg:flex-col lg:gap-6"
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                transition={{ duration: 0.9, ease: EASE, opacity: { duration: 0.6, delay: 0.1 } }}
              >
                <div className="shrink-0">{stat.prefix ? <FullMoon stat={stat} /> : <OpenLoop stat={stat} />}</div>
                <p className="max-w-[15rem] text-[1.0625rem] leading-snug text-mist/85 lg:text-center lg:text-lg">
                  {stat.caption}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

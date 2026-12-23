import { useRef } from "react";
import { useInView } from "motion/react";
import { cost } from "../content";
import { CountUp, Reveal, Ring, useRingProgress } from "./primitives";

/** The dark fold. One number, drawn as a loop that never closes. */
export function Cost() {
  const ringRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ringRef, { once: true, margin: "0px 0px -25% 0px" });
  const progress = useRingProgress(cost.primary.value / 100, inView);

  return (
    <section className="relative overflow-hidden bg-night text-mist">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-36">
        <div ref={ringRef} className="lg:col-span-6">
          <Ring progress={progress} className="mx-auto w-full max-w-[19rem] sm:max-w-[27rem] lg:mx-0 lg:max-w-[31rem]">
            <CountUp
              to={cost.primary.value}
              suffix={cost.primary.suffix}
              duration={1.8}
              className="display text-[clamp(5.5rem,13vw,11.5rem)] leading-none"
            />
            <p className="mt-2 max-w-[13rem] text-sm leading-snug text-haze sm:mt-3 sm:max-w-[15rem] sm:text-base">
              {cost.primary.caption}
            </p>
            <p className="label mt-4 hidden text-haze/75 sm:block">{cost.primary.source}</p>
          </Ring>
        </div>

        <div className="lg:col-span-6">
          <Reveal>
            <p className="label mb-6 text-iris-bright">{cost.label}</p>
            <h2 className="display text-[clamp(2rem,3.7vw,3.25rem)]">
              <span className="text-haze">{cost.headline[0]}</span> {cost.headline[1]}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 border-t border-white/12 pt-10 sm:grid-cols-2 sm:gap-8 lg:mt-16">
            {cost.secondary.map((stat, i) => (
              <Reveal key={stat.caption} delay={0.1 + i * 0.1}>
                <CountUp
                  to={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="display block text-[3.5rem] leading-none"
                />
                <p className="mt-3 max-w-[17rem] leading-snug text-haze">{stat.caption}</p>
                <p className="label mt-3 text-haze/75">{stat.source}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

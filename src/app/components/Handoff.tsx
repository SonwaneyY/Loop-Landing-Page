import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import dawn from "../../assets/dawn.webp";
import { handoff } from "../content";
import { EASE, Reveal } from "./primitives";

const BEAT = 0.38;

/** One line from interview to closed thread. It crosses from your team's page into Loop's painting. */
export function Handoff() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduced = useReducedMotion();
  const drawn = inView || Boolean(reduced);

  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <h2 className="display text-[clamp(2.25rem,4.4vw,4rem)]">
            {handoff.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <div ref={ref} className="mt-12 grid overflow-hidden rounded-3xl lg:mt-16 lg:grid-cols-2">
          {handoff.sides.map((side, s) => (
            <div
              key={side.owner}
              className={`relative isolate flex flex-col justify-between gap-10 overflow-hidden p-7 sm:p-10 lg:min-h-[25rem] lg:p-12 ${
                s === 0 ? "bg-sheet" : "painting"
              }`}
            >
              {s === 1 && (
                <img
                  src={dawn}
                  alt=""
                  loading="lazy"
                  className="absolute inset-x-0 top-0 -z-10 h-[165%] w-full max-w-none object-cover object-[70%_0%]"
                />
              )}
              <h3 className="display text-[clamp(1.75rem,2.6vw,2.5rem)]">{side.owner}</h3>

              <ol className="relative flex flex-col gap-7 lg:grid lg:grid-cols-3 lg:gap-0">
                {/* Down the page on phones, across it on wider screens. */}
                <motion.span
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-[7px] w-0.5 origin-top bg-ink lg:hidden"
                  initial={false}
                  animate={{ scaleY: drawn ? 1 : 0 }}
                  transition={{ duration: BEAT * 3, ease: "linear", delay: s * BEAT * 3 }}
                />
                <motion.span
                  aria-hidden="true"
                  className={`absolute top-[7px] hidden h-0.5 origin-left bg-ink lg:block ${
                    s === 0 ? "-right-12 left-0" : "-left-12 w-[calc(66.67%+3rem)]"
                  }`}
                  initial={false}
                  animate={{ scaleX: drawn ? 1 : 0 }}
                  transition={{ duration: BEAT * 3, ease: "linear", delay: s * BEAT * 3 }}
                />
                {side.steps.map((step, i) => {
                  const delay = (s * 3 + i) * BEAT;
                  return (
                    <li key={step} className="relative flex items-center gap-5 lg:block">
                      <motion.span
                        aria-hidden="true"
                        className="block size-4 shrink-0 rounded-full bg-ink"
                        initial={false}
                        animate={{ scale: drawn ? 1 : 0 }}
                        transition={{ duration: 0.45, ease: EASE, delay }}
                      />
                      <motion.span
                        className="block text-lg font-medium lg:mt-5 lg:min-h-[2lh] lg:max-w-[7rem] lg:leading-snug"
                        initial={false}
                        animate={{ opacity: drawn ? 1 : 0.25 }}
                        transition={{ duration: 0.5, delay }}
                      >
                        {step}
                      </motion.span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Fragment, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import dawn from "../../assets/dawn.webp";
import { how } from "../content";
import { EASE, Reveal } from "./primitives";
import { AnalyzeVisual, ConverseVisual, OutreachVisual, SetupVisual } from "./StageVisuals";

const VISUALS = [SetupVisual, AnalyzeVisual, OutreachVisual, ConverseVisual];
const STEP_SECONDS = 7;
/** Each step looks at a different part of the painting. */
const VIEWS = ["6% 30%", "40% 62%", "78% 46%", "96% 100%"];

/** Four steps, one stage. The stage plays through on its own until someone takes over. */
export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const [hovering, setHovering] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(stageRef, { amount: 0.35 });
  const reduced = useReducedMotion();

  const autoplay = !manual && !reduced;
  const Visual = VISUALS[active];
  const step = how.steps[active];

  const choose = (index: number) => {
    setManual(true);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const delta =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? -1
          : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (active + delta + how.steps.length) % how.steps.length;
    choose(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="how-it-works" className="bg-sheet">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="flex flex-col lg:col-span-5">
          <Reveal>
            <h2 className="display text-[clamp(2.25rem,3.3vw,3rem)]">
              {how.headline.split(" ").map((word, i) => (
                // Hyphenated words stay on one line.
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">{word}</span>
                </Fragment>
              ))}
            </h2>
          </Reveal>

          <div
            role="tablist"
            aria-label="How Loop works"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="mt-8 flex justify-between gap-x-2 lg:mt-auto lg:grid lg:grid-cols-1 lg:pt-12"
          >
            {how.steps.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.stage}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="step-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  className="group relative py-3 text-left lg:pt-2 lg:pb-5"
                >
                  {/* Nothing to see: this times the step, and pauses with the pointer or off screen. */}
                  {selected && autoplay && (
                    <span
                      aria-hidden="true"
                      className="step-timer absolute"
                      style={{
                        animationDuration: `${STEP_SECONDS}s`,
                        animationPlayState: inView && !hovering ? "running" : "paused",
                      }}
                      onAnimationEnd={() => setActive((current) => (current + 1) % how.steps.length)}
                    />
                  )}

                  <span
                    className={`text-[15px] font-medium transition-colors duration-300 lg:hidden ${
                      selected ? "text-ink underline decoration-iris decoration-2 underline-offset-8" : "text-ink-3"
                    }`}
                  >
                    {item.stage}
                  </span>

                  <span className="hidden lg:block">
                    <span
                      className={`block font-serif text-[2rem] leading-tight tracking-[-0.015em] transition-colors duration-300 ${
                        selected ? "text-ink" : "text-ink-3 group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                    {/* Always takes its space, so the titles never move. */}
                    <span
                      className={`mt-1.5 block max-w-[26rem] leading-relaxed text-ink-2 transition-opacity duration-500 ${
                        selected ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.body}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={stageRef}
          role="tabpanel"
          id="step-panel"
          aria-labelledby={`step-tab-${active}`}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="lg:col-span-7"
        >
          <div className="relative isolate flex min-h-[34rem] items-center justify-center painting overflow-hidden rounded-2xl px-4 py-6 sm:min-h-[32rem] sm:px-8 lg:h-full lg:min-h-[38rem]">
            {/* The painting from the first fold, seen close. */}
            <img
              src={dawn}
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 size-full scale-110 object-cover transition-[object-position] duration-[1600ms] ease-loop motion-reduce:transition-none"
              style={{ objectPosition: VIEWS[active] }}
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                className="flex w-full justify-center"
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Visual />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* On small screens the step copy sits under the stage. */}
          <div className="mt-6 min-h-24 lg:hidden">
            <p className="font-serif text-2xl tracking-[-0.015em]">{step.title}</p>
            <p className="mt-2 leading-relaxed text-ink-2">{step.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

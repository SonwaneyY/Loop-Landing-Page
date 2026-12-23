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
    <section id="how-it-works" className="border-b border-ink/10 bg-sheet">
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
            className="mt-10 grid grid-cols-4 gap-x-2 lg:mt-auto lg:grid-cols-1 lg:pt-12"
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
                  className="group relative border-t border-ink/12 pt-4 pb-2 text-left lg:py-5"
                >
                  {/* The top rule fills while this step is on stage. */}
                  {selected && (
                    <span
                      key={autoplay ? "auto" : "static"}
                      className={`absolute -top-px left-0 h-px w-full bg-ink ${autoplay ? "step-progress" : ""}`}
                      style={
                        autoplay
                          ? {
                              animationDuration: `${STEP_SECONDS}s`,
                              animationPlayState: inView && !hovering ? "running" : "paused",
                            }
                          : undefined
                      }
                      onAnimationEnd={() => setActive((current) => (current + 1) % how.steps.length)}
                    />
                  )}

                  <span className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-3">
                    <span
                      className={`label transition-colors duration-300 ${selected ? "text-iris-deep" : "text-ink-3"}`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`label transition-colors duration-300 ${selected ? "text-ink" : "text-ink-3 group-hover:text-ink"}`}
                    >
                      {item.stage}
                    </span>
                    {item.tag && (
                      <span className="label hidden rounded-full border border-ink/15 px-2 py-0.5 text-ink-3 lg:inline">
                        {item.tag}
                      </span>
                    )}
                  </span>

                  <span className="hidden lg:block">
                    <span
                      className={`mt-3 block font-serif text-[1.75rem] leading-tight tracking-[-0.015em] transition-colors duration-300 ${
                        selected ? "text-ink" : "text-ink-3 group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                    <AnimatePresence initial={false}>
                      {selected && (
                        <motion.span
                          className="block overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                        >
                          <span className="block max-w-[26rem] pt-2.5 leading-relaxed text-ink-2">{item.body}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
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
          <div className="relative isolate flex min-h-[34rem] items-center justify-center overflow-hidden rounded-2xl bg-paper px-4 py-6 sm:min-h-[32rem] sm:px-8 lg:h-full lg:min-h-[38rem]">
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
          <div className="mt-6 lg:hidden">
            <p className="font-serif text-2xl tracking-[-0.015em]">
              {step.title}
              {step.tag && (
                <span className="label ml-3 rounded-full border border-ink/15 px-2 py-0.5 align-middle text-ink-3">
                  {step.tag}
                </span>
              )}
            </p>
            <p className="mt-2 leading-relaxed text-ink-2">{step.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

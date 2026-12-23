import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { hero, letter } from "../content";
import { Arrow, EASE, StatusRing } from "./primitives";
import { LETTER_LENGTH, LetterBody, LetterHeader } from "./Letter";

type Mode = "without" | "with";

const MODES: { id: Mode; label: string }[] = [
  { id: "without", label: "Without Loop" },
  { id: "with", label: "With Loop" },
];

/** The hero's one visual: a blank page that becomes a letter. */
function HeroLetter() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<Mode>(reduced ? "with" : "without");
  const [typed, setTyped] = useState(reduced ? LETTER_LENGTH : 0);
  const [day, setDay] = useState(reduced ? letter.silentDays : 1);
  const touched = useRef(false);

  // Count the silent days whenever the blank page is showing.
  useEffect(() => {
    if (reduced || mode !== "without") return;
    const controls = animate(1, letter.silentDays, {
      duration: 1.7,
      ease: "easeOut",
      onUpdate: (value) => setDay(Math.round(value)),
    });
    return () => controls.stop();
  }, [mode, reduced]);

  // On first load, let the silence sit for a moment, then answer it.
  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) setMode("with");
    }, 2900);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  // Write the letter.
  useEffect(() => {
    if (reduced) return;
    if (mode === "without") {
      setTyped(0);
      return;
    }
    setTyped(0);
    let count = 0;
    const timer = window.setInterval(() => {
      count = Math.min(LETTER_LENGTH, count + 3);
      setTyped(count);
      if (count >= LETTER_LENGTH) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [mode, reduced]);

  const select = (next: Mode) => {
    touched.current = true;
    setMode(next);
  };

  const sent = mode === "with" && typed >= LETTER_LENGTH;

  return (
    <div className="relative mx-auto w-full max-w-[31rem] lg:mr-0">
      <div
        role="group"
        aria-label="Compare the candidate's experience"
        className="relative z-10 mx-auto mb-5 flex w-fit rounded-full border border-ink/8 bg-sheet/70 p-1 backdrop-blur"
      >
        {MODES.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={mode === option.id}
            onClick={() => select(option.id)}
            className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
              mode === option.id ? "text-paper" : "text-ink-2 hover:text-ink"
            }`}
          >
            {mode === option.id && (
              <motion.span
                layoutId="hero-mode"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ duration: 0.5, ease: EASE }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        ))}
      </div>

      <div className="relative">
        {/* A second sheet underneath gives the letter some weight. */}
        <div
          aria-hidden="true"
          className="sheet absolute inset-0 origin-bottom-left translate-x-2 translate-y-2 rotate-[2.2deg] opacity-70"
        />

        <div className="sheet relative overflow-hidden">
          <LetterHeader className="border-b border-ink/8 px-6 py-5 sm:px-8" />

          <div className="relative px-6 py-6 sm:px-8 sm:py-7">
            <LetterBody
              typed={typed}
              className={`text-[1.0625rem] leading-[1.55] transition-opacity duration-300 ${
                mode === "with" ? "opacity-100" : "opacity-0"
              }`}
            />

            <AnimatePresence>
              {mode === "without" && (
                <motion.div
                  key="silence"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <p
                    className="display text-[4.5rem] text-ink"
                    style={{ fontVariantNumeric: "tabular-nums lining-nums" }}
                  >
                    Day {day}
                  </p>
                  <p className="text-[15px] text-ink-3">Still no reply.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex min-h-12 items-center gap-2.5 border-t border-ink/8 px-6 py-3 text-[13px] sm:px-8">
            {mode === "without" ? (
              <>
                <StatusRing closed={false} className="text-ember" />
                <span className="text-ember">{letter.silentStatus}</span>
              </>
            ) : (
              <motion.div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1"
                initial={false}
                animate={{ opacity: sent ? 1 : 0.35 }}
                transition={{ duration: 0.5 }}
              >
                <StatusRing closed={sent} className="text-iris" />
                <span className="text-ink">{letter.sentStatus}</span>
                <span className="text-ink-3">{letter.loggedStatus}</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const words = hero.headline.split(" ");

  return (
    <section id="top" className="relative overflow-hidden">
      {/* One large loop, mostly out of frame, behind the letter. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[62%] hidden size-[70rem] -translate-y-1/2 rounded-full border border-iris/15 lg:block"
      />

      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col px-6 pt-28 pb-8 sm:px-8">
        <div className="grid flex-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p
              className="label mb-7 text-iris-deep"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {hero.eyebrow}
            </motion.p>

            <h1 aria-label={hero.headline} className="display max-w-[11em] text-[clamp(2.75rem,5.6vw,5.25rem)]">
              {words.map((word, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={reduced ? false : { y: "115%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.95, ease: EASE, delay: 0.15 + i * 0.055 }}
                  >
                    {word}
                    {i < words.length - 1 ? "\u00a0" : ""}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.65 }}
            >
              <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-ink-2 sm:text-[1.1875rem]">{hero.body}</p>

              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href="#waitlist"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-ink py-3.5 pr-5 pl-6 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-iris-deep"
                >
                  {hero.primaryCta}
                  <Arrow className="transition-transform duration-300 ease-loop group-hover:translate-x-1" />
                </a>
                <a
                  href="#how-it-works"
                  className="text-[15px] font-medium text-ink underline decoration-ink/25 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-ink"
                >
                  {hero.secondaryCta}
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
          >
            <HeroLetter />
          </motion.div>
        </div>

        <motion.div
          className="mt-12 flex flex-col gap-x-8 gap-y-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="label shrink-0 text-ink-3">{hero.integrationsLabel}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-1.5 text-[15px] font-medium text-ink-2">
            {hero.integrations.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

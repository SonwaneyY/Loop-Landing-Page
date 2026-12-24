import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import dawn from "../../assets/dawn.webp";
import dawnTall from "../../assets/dawn-tall.webp";
import { hero, letter } from "../content";
import { Arrow, EASE, StatusRing } from "./primitives";
import { LETTER_LENGTH, LetterBody } from "./Letter";

type Mode = "without" | "with";

const MODES: { id: Mode; label: string }[] = [
  { id: "without", label: "Without Loop" },
  { id: "with", label: "With Loop" },
];

/** The hero's story: days of silence, then a letter. The letter and the painting both follow it. */
function useLetterStory() {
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
    setTyped(0);
    if (mode === "without") return;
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

  return { mode, typed, day, select };
}

/** True once the typefaces are in, or after a second without them, so the headline never re-wraps in view. */
function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const show = () => setReady(true);
    const timer = window.setTimeout(show, 1000);
    Promise.all([document.fonts.load('1em "Newsreader Variable"'), document.fonts.load('1em "Geist Variable"')]).then(
      show,
      show,
    );
    return () => window.clearTimeout(timer);
  }, []);
  return ready;
}

/** A painted morning. It stays grey through the silence and floods with colour when Loop replies. */
function Landscape({ mode }: { mode: Mode }) {
  const layer = (className: string) => (
    <picture>
      <source media="(min-width: 1024px)" srcSet={dawn} />
      <img src={dawnTall} alt="" className={`absolute inset-0 size-full object-cover object-bottom ${className}`} />
    </picture>
  );

  return (
    <div aria-hidden="true" className="painting absolute inset-x-0 top-0 bottom-16">
      {layer("brightness-[1.04] contrast-[0.86] grayscale")}
      <div
        className={`absolute inset-0 transition-[clip-path] duration-[1800ms] ease-loop motion-reduce:transition-none ${
          mode === "with"
            ? "[clip-path:circle(150%_at_50%_70%)] lg:[clip-path:circle(150%_at_75%_52%)]"
            : "[clip-path:circle(0%_at_50%_70%)] lg:[clip-path:circle(0%_at_75%_52%)]"
        }`}
      >
        {layer("")}
      </div>
      {/* Keeps the headline and the integration names legible over the paint. */}
      <div className="absolute inset-0 hidden bg-[radial-gradient(48%_52%_at_24%_46%,rgb(250_246_240/0.75),transparent)] lg:block" />
      {/* The meadow sinks into night, which is where the next fold begins. */}
      <div className="absolute inset-x-0 -bottom-px h-[24%] bg-linear-to-t from-night via-night/60 to-transparent" />
    </div>
  );
}

function HeroLetter({ mode, typed, day, select }: ReturnType<typeof useLetterStory>) {
  const sent = mode === "with" && typed >= LETTER_LENGTH;

  return (
    <div className="relative mx-auto w-full max-w-[31rem] lg:mr-0">
      <div
        role="group"
        aria-label="Compare the applicant's experience"
        className="relative z-10 mx-auto mb-5 flex w-fit rounded-full border border-white/60 bg-sheet/75 p-1 shadow-[0_8px_24px_-12px_rgb(23_21_43/0.35)] backdrop-blur-md"
      >
        {MODES.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={mode === option.id}
            onClick={() => select(option.id)}
            className={`relative rounded-full px-4.5 py-2.5 text-sm font-medium transition-colors duration-300 ${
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
        <div className="sheet relative overflow-hidden">
          <div className="relative px-6 pt-7 pb-6 sm:px-9 sm:pt-9">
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
                  <p className="text-lg text-ember">{letter.silentStatus}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.p
            aria-hidden={!sent}
            className="flex items-center gap-2.5 px-6 pb-7 text-sm text-ink-2 sm:px-9 sm:pb-8"
            initial={false}
            animate={{ opacity: sent ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <StatusRing closed className="text-iris" />
            {letter.sentStatus}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const story = useLetterStory();
  const ready = useFontsReady();

  return (
    <section id="top" className="relative isolate overflow-hidden bg-night">
      <div className="flex min-h-svh flex-col">
        <div className="absolute inset-0 -z-10">
          <Landscape mode={story.mode} />
        </div>

        <div
          className={`mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-24 pb-8 sm:px-8 sm:pt-28 ${ready ? "" : "invisible"}`}
        >
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1 aria-label={hero.headline} className="display max-w-[11em] text-[clamp(2.75rem,5.6vw,5.25rem)]">
                {hero.headline.split(" ").map((word, i, words) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={reduced ? false : { y: "115%" }}
                      animate={{ y: ready ? 0 : "115%" }}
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
                <p className="mt-7 max-w-[32rem] text-lg leading-relaxed text-ink sm:text-[1.1875rem]">{hero.body}</p>

                <div className="mt-9 flex flex-wrap items-center gap-2 sm:gap-3">
                  <a
                    href="#waitlist"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-ink py-3.5 pr-4 pl-5 text-[15px] sm:pr-5 sm:pl-6 font-medium text-paper transition-colors duration-200 hover:bg-iris-deep"
                  >
                    {hero.primaryCta}
                    <Arrow className="transition-transform duration-300 ease-loop group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#how-it-works"
                    className="rounded-full bg-sheet/70 px-4.5 py-3.5 sm:px-6 text-[15px] font-medium text-ink backdrop-blur-md transition-colors duration-200 hover:bg-sheet"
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
              <HeroLetter {...story} />
            </motion.div>
          </div>

          <motion.div
            className="mt-20 flex flex-col gap-x-8 gap-y-3 text-paper sm:flex-row sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <p className="shrink-0 text-sm text-paper/80">{hero.integrationsLabel}</p>
            <ul className="flex flex-wrap gap-x-7 gap-y-1.5 text-[15px] font-medium">
              {hero.integrations.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

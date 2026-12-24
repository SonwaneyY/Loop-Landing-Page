import { useState } from "react";
import { motion } from "motion/react";
import portraitOne from "../../assets/portrait-1.webp";
import portraitTwo from "../../assets/portrait-2.webp";
import { voices } from "../content";
import { Arrow, EASE, Reveal } from "./primitives";

/** Painted, faceless: real people who asked to stay anonymous. */
const PORTRAITS = [portraitOne, portraitTwo];

const arrowButton =
  "flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper";

/** One person, one quote at a time. */
export function Voices() {
  const [index, setIndex] = useState(0);
  const voice = voices[index];
  const step = (by: number) => setIndex((current) => (current + by + voices.length) % voices.length);

  return (
    <section aria-label="What talent leaders told us">
      <Reveal className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-36">
        <figure className="grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
          <figcaption
            aria-live="polite"
            className="flex items-center gap-5 lg:col-span-4 lg:flex-col lg:items-start lg:gap-7"
          >
            <span className="painting relative block size-24 shrink-0 overflow-hidden rounded-full sm:size-32 lg:size-60">
              {PORTRAITS.map((portrait, i) => (
                <motion.img
                  key={portrait}
                  src={portrait}
                  alt=""
                  width={560}
                  height={560}
                  className="absolute inset-0 size-full object-cover"
                  initial={false}
                  animate={{ opacity: i === index ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              ))}
            </span>
            <span className="text-[1.0625rem] leading-snug">
              <span className="block font-medium text-ink">{voice.role}</span>
              <span className="mt-0.5 block text-ink-2">{voice.company}</span>
            </span>
          </figcaption>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid">
              {voices.map((item, i) => (
                <motion.blockquote
                  key={item.quote}
                  aria-hidden={i !== index}
                  className="display col-start-1 row-start-1 max-w-[17em] text-[clamp(1.75rem,2.9vw,2.625rem)] leading-[1.16]"
                  initial={false}
                  animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 12 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i === index ? 0.15 : 0 }}
                >
                  &ldquo;{item.quote}&rdquo;
                </motion.blockquote>
              ))}
            </div>

            <div className="mt-10 flex gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous quote" className={arrowButton}>
                <Arrow className="rotate-180" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next quote" className={arrowButton}>
                <Arrow />
              </button>
            </div>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}

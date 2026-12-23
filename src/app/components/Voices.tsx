import { useState } from "react";
import { motion } from "motion/react";
import { voices } from "../content";
import { Arrow, EASE, Reveal } from "./primitives";

/** One quote at a time, set large. */
export function Voices() {
  const [index, setIndex] = useState(0);
  const voice = voices[index];
  const step = (by: number) => setIndex((current) => (current + by + voices.length) % voices.length);

  return (
    <section aria-label="What talent leaders told us" className="border-b border-ink/10">
      <Reveal className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <figure className="mx-auto max-w-4xl">
          <div className="grid">
            {voices.map((item, i) => (
              <motion.blockquote
                key={item.quote}
                aria-hidden={i !== index}
                className="display col-start-1 row-start-1 text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.14]"
                initial={false}
                animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 12 }}
                transition={{ duration: 0.6, ease: EASE, delay: i === index ? 0.15 : 0 }}
              >
                <span aria-hidden="true" className="text-iris">
                  &ldquo;
                </span>
                {item.quote}
                <span aria-hidden="true" className="text-iris">
                  &rdquo;
                </span>
              </motion.blockquote>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between gap-6 border-t border-ink/10 pt-6">
            <figcaption aria-live="polite" className="text-[15px]">
              <span className="font-medium text-ink">{voice.role}</span>
              <span className="text-ink-3">, {voice.company}</span>
            </figcaption>

            <div className="flex shrink-0 items-center gap-3">
              <span className="label text-ink-3">
                {index + 1} / {voices.length}
              </span>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous quote"
                className="flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Arrow className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next quote"
                className="flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Arrow />
              </button>
            </div>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}

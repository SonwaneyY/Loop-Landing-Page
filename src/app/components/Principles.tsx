import { principles } from "../content";
import { Reveal } from "./primitives";

/** The trust fold: one claim, four reasons. */
export function Principles() {
  return (
    <section className="bg-sheet">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <h2 className="display text-[clamp(2.25rem,4.4vw,4rem)]">{principles.headline}</h2>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {principles.items.map((item, i) => (
            <li key={item.title}>
              <Reveal
                delay={i * 0.08}
                className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-paper p-7 lg:min-h-[17rem]"
              >
                <h3 className="font-serif text-[1.75rem] leading-[1.12] tracking-[-0.015em]">{item.title}</h3>
                <p className="leading-relaxed text-ink-2">{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { principles } from "../content";
import { Reveal } from "./primitives";

/** Where the human work ends and Loop begins, drawn as one line. */
function Handoff() {
  const { human, loop } = principles.handoff;
  const groups = [
    { ...human, dot: "bg-ink", text: "text-ink", rule: "bg-ink" },
    { ...loop, dot: "bg-iris", text: "text-iris-deep", rule: "bg-iris" },
  ];

  return (
    <div
      className="grid gap-y-8 sm:grid-cols-2"
      role="img"
      aria-label="Your team handles the interview, scorecard and decision. Loop handles the reply, the thread and closing it."
    >
      {groups.map((group, g) => (
        <div
          key={group.owner}
          className={g === 1 ? "sm:border-l sm:border-dashed sm:border-ink/25 sm:pl-6" : "sm:pr-6"}
        >
          <p className={`label ${group.text}`}>{group.owner}</p>
          <div className="relative mt-5">
            <span className={`absolute top-[5px] right-0 left-0 h-px ${group.rule} opacity-30`} />
            <ol className="relative grid grid-cols-3">
              {group.steps.map((step) => (
                <li key={step}>
                  <span className={`block size-[11px] rounded-full ${group.dot}`} />
                  <span className="mt-3 block text-sm text-ink-2">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The trust fold. The statement leads; the handoff line and four guarantees back it. */
export function Principles() {
  return (
    <section className="border-b border-ink/10">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-32">
        <div className="flex flex-col justify-between gap-14 lg:col-span-6">
          <Reveal>
            <p className="label mb-6 text-iris-deep">{principles.label}</p>
            <h2 className="display text-[clamp(2.5rem,5.2vw,4.75rem)]">
              {principles.statement[0]}
              <br />
              <span className="text-ink-3">{principles.statement[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-[36rem]">
            <Handoff />
          </Reveal>
        </div>

        <ol className="lg:col-span-6 lg:pt-2">
          {principles.items.map((item, i) => (
            <li key={item.title}>
              <Reveal
                delay={i * 0.08}
                className="group grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-ink/12 py-6 sm:grid-cols-[3rem_14rem_1fr] lg:grid-cols-[2.5rem_1fr] xl:grid-cols-[3rem_14rem_1fr]"
              >
                <span className="label pt-1.5 text-ink-3 transition-colors duration-300 group-hover:text-iris-deep">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-[1.375rem] leading-snug tracking-[-0.01em]">{item.title}</h3>
                <p className="col-start-2 mt-2 leading-relaxed text-ink-2 sm:col-start-3 sm:mt-0.5 lg:col-start-2 lg:mt-2 xl:col-start-3 xl:mt-0.5">
                  {item.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

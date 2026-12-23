import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { letter, scorecard, setupSources, thread } from "../content";
import { Check, EASE, StatusRing } from "./primitives";
import { LetterBody } from "./Letter";

/** Steps a counter forward on a schedule, so each visual can play itself out. */
function useBeats(delays: number[]) {
  const reduced = useReducedMotion();
  const [beat, setBeat] = useState(reduced ? delays.length : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = delays.map((delay, i) => window.setTimeout(() => setBeat(i + 1), delay));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
    // The schedule is fixed for the life of the visual.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return beat;
}

function Footer({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-6 pb-6 text-sm sm:px-8">{children}</div>;
}

/** Loop learns the company before it writes a word. */
export function SetupVisual() {
  const beat = useBeats(setupSources.map((_, i) => 450 + i * 550));

  return (
    <div className="sheet w-full max-w-[22rem] overflow-hidden px-7 py-4 sm:px-8 sm:py-5">
      <ul>
        {setupSources.map((source, i) => {
          const done = beat > i;
          return (
            <li key={source} className="flex items-center gap-4 py-3.5">
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                  done ? "border-iris bg-iris text-white" : "border-ink/15 text-transparent"
                }`}
              >
                <Check className="size-3.5" />
              </span>
              <span className={`text-lg transition-colors duration-500 ${done ? "text-ink" : "text-ink-3"}`}>
                {source}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The raw scorecard: what informs the reply, and what never leaves the room. */
export function AnalyzeVisual() {
  const beat = useBeats([700, 1700]);

  return (
    <div className="sheet w-full max-w-[29rem] overflow-hidden">
      <div className="space-y-3.5 px-6 pt-7 pb-6 text-base leading-[1.6] text-ink-2 sm:px-8">
        {scorecard.lines.map((line, i) => (
          <p key={i}>
            {line.map((part, j) => {
              if (part.signal) {
                return (
                  <span
                    key={j}
                    className={`rounded-[3px] box-decoration-clone px-[0.2em] py-[0.15em] transition-colors duration-700 ${
                      beat >= 1 ? "bg-iris-soft text-ink" : "bg-transparent"
                    }`}
                  >
                    {part.text}
                  </span>
                );
              }
              if (part.withheld) {
                return (
                  <span
                    key={j}
                    className={`box-decoration-clone bg-no-repeat transition-[background-size,color] duration-700 ease-loop ${
                      beat >= 2 ? "text-ember/80" : ""
                    }`}
                    style={{
                      backgroundImage: "linear-gradient(currentColor, currentColor)",
                      backgroundPosition: "0 55%",
                      backgroundSize: beat >= 2 ? "100% 1px" : "0% 1px",
                    }}
                  >
                    {part.text}
                  </span>
                );
              }
              return <span key={j}>{part.text}</span>;
            })}
          </p>
        ))}
      </div>

      <Footer>
        <span className="flex items-center gap-2 text-ink">
          <span className="size-3 rounded-[3px] bg-iris-soft ring-1 ring-iris/30" />
          {scorecard.legend.signal}
        </span>
        <span className="ml-3 flex items-center gap-2 text-ember">
          <span className="h-px w-3.5 bg-ember" />
          {scorecard.legend.withheld}
        </span>
      </Footer>
    </div>
  );
}

/** The reply, with the sentences the scorecard informed. */
export function OutreachVisual() {
  const beat = useBeats([500, 1500]);

  return (
    <div className="sheet w-full max-w-[29rem] overflow-hidden">
      <LetterBody showSignals={beat >= 1} className="px-6 pt-7 pb-5 text-base leading-[1.5] sm:px-8" />
      <Footer>
        <StatusRing closed={beat >= 2} className={beat >= 2 ? "text-iris" : "text-ink-3"} />
        <span className={`transition-colors duration-500 ${beat >= 2 ? "text-ink" : "text-ink-3"}`}>
          {beat >= 2 ? letter.sentStatus : "Sending"}
        </span>
      </Footer>
    </div>
  );
}

/** The applicant writes back, and Loop sees the thread through. */
export function ConverseVisual() {
  const beat = useBeats([300, 1500, 2800, 3900]);
  const closed = beat >= 4;

  return (
    <div className="sheet flex w-full max-w-[27rem] flex-col overflow-hidden">
      <div className="flex flex-col gap-3 px-5 pt-6 pb-5 sm:px-7">
        {thread.messages.map((message, i) => {
          const fromLoop = message.from === "Loop";
          return (
            <motion.div
              key={i}
              className={`max-w-[85%] ${fromLoop ? "self-end" : "self-start"}`}
              initial={false}
              animate={{ opacity: beat > i ? 1 : 0, y: beat > i ? 0 : 10 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p
                className={`rounded-2xl px-4 py-3 text-[15px] leading-snug ${
                  fromLoop ? "rounded-br-md bg-ink text-paper" : "rounded-bl-md bg-paper text-ink"
                }`}
              >
                <span className="sr-only">{message.from}: </span>
                {message.text}
              </p>
            </motion.div>
          );
        })}
      </div>

      <Footer>
        <StatusRing closed={closed} className={closed ? "text-iris" : "text-ink-3"} />
        <span className={`transition-colors duration-500 ${closed ? "text-ink" : "text-ink-3"}`}>
          {closed ? thread.status : "Open"}
        </span>
      </Footer>
    </div>
  );
}

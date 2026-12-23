import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { letter, scorecard, setupSources, thread } from "../content";
import { Check, EASE, StatusRing } from "./primitives";
import { LetterBody, LetterHeader } from "./Letter";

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
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-ink/8 px-5 py-2.5 text-[13px] sm:px-6">
      {children}
    </div>
  );
}

/** 01. Loop learns the company before it writes a word. */
export function SetupVisual() {
  const beat = useBeats(setupSources.map((_, i) => 350 + i * 420).concat(350 + setupSources.length * 420));
  const ready = beat > setupSources.length;

  return (
    <div className="sheet w-full max-w-[27rem] overflow-hidden">
      <p className="label border-b border-ink/8 px-5 py-4 text-ink-3 sm:px-6">Learning Meridian</p>
      <ul>
        {setupSources.map((source, i) => {
          const done = beat > i;
          return (
            <li
              key={source.name}
              className="flex items-center gap-4 border-b border-ink/8 px-5 py-4 last:border-b-0 sm:px-6"
            >
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                  done ? "border-iris bg-iris text-white" : "border-ink/15 text-transparent"
                }`}
              >
                <Check className="size-3.5" />
              </span>
              <span className="font-medium whitespace-nowrap text-ink">{source.name}</span>
              <span
                className={`ml-auto text-right text-sm transition-opacity duration-500 ${
                  done ? "text-ink-2 opacity-100" : "opacity-0"
                }`}
              >
                {source.detail}
              </span>
            </li>
          );
        })}
      </ul>
      <Footer>
        <StatusRing closed={ready} className={ready ? "text-iris" : "text-ink-3"} />
        <span className={ready ? "text-ink" : "text-ink-3"}>{ready ? "Ready to write as your team" : "Reading"}</span>
      </Footer>
    </div>
  );
}

/** 02. The raw scorecard: what informs the reply, and what never leaves the room. */
export function AnalyzeVisual() {
  const beat = useBeats([700, 1700]);

  return (
    <div className="sheet w-full max-w-[29rem] overflow-hidden">
      <div className="flex items-center gap-3 border-b border-ink/8 px-5 py-3.5 sm:px-6">
        <span className="flex size-8 items-center justify-center rounded-full bg-paper text-xs font-medium text-ink-2">
          JM
        </span>
        <p className="text-sm">
          <span className="font-medium text-ink">{scorecard.author}</span>
          <span className="text-ink-3">, {scorecard.role}</span>
        </p>
        <span className="label ml-auto text-ink-3">Scorecard</span>
      </div>

      <div className="space-y-2 px-5 py-5 font-mono text-[12.5px] leading-[1.65] text-ink-2 sm:px-6 sm:text-[13px]">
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

/** 03. The reply, with the sentences the scorecard informed. */
export function OutreachVisual() {
  const beat = useBeats([500, 1500]);

  return (
    <div className="sheet w-full max-w-[29rem] overflow-hidden">
      <LetterHeader className="border-b border-ink/8 px-5 py-3.5 sm:px-6" />
      <LetterBody showSignals={beat >= 1} className="px-5 py-5 text-[14.5px] leading-[1.5] sm:px-6 sm:text-[15px]" />
      <Footer>
        <StatusRing closed={beat >= 2} className={beat >= 2 ? "text-iris" : "text-ink-3"} />
        <span className={`transition-colors duration-500 ${beat >= 2 ? "text-ink" : "text-ink-3"}`}>
          {beat >= 2 ? letter.sentStatus : "Sending"}
        </span>
        <span className={`text-ink-3 transition-opacity duration-500 ${beat >= 2 ? "opacity-100" : "opacity-0"}`}>
          {letter.loggedStatus}
        </span>
      </Footer>
    </div>
  );
}

/** 04. The candidate writes back, and Loop sees the thread through. */
export function ConverseVisual() {
  const beat = useBeats([300, 1500, 2800, 3900]);
  const closed = beat >= 4;

  return (
    <div className="sheet flex w-full max-w-[27rem] flex-col overflow-hidden">
      <p className="label border-b border-ink/8 px-5 py-4 text-ink-3 sm:px-6">Thread with {letter.to}</p>

      <div className="flex flex-col gap-3 px-5 py-5 sm:px-6">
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
              <p className={`label mb-1.5 text-ink-3 ${fromLoop ? "text-right" : ""}`}>{message.from}</p>
              <p
                className={`rounded-2xl px-4 py-2.5 text-[14.5px] leading-snug ${
                  fromLoop ? "rounded-br-md bg-ink text-paper" : "rounded-bl-md bg-paper text-ink"
                }`}
              >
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
        <span className={`text-ink-3 transition-opacity duration-500 ${closed ? "opacity-100" : "opacity-0"}`}>
          {thread.logged}
        </span>
      </Footer>
    </div>
  );
}

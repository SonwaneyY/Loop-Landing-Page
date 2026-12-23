import { letter } from "../content";

export const LETTER_LENGTH = letter.paragraphs.reduce(
  (sum, paragraph) => sum + paragraph.reduce((n, segment) => n + segment.text.length, 0),
  0,
);

/**
 * The rejection letter Loop writes. `typed` reveals it character by character
 * without reflowing, and `showSignals` marks the sentences a scorecard informed.
 */
export function LetterBody({
  typed = LETTER_LENGTH,
  showSignals = false,
  className = "",
}: {
  typed?: number;
  showSignals?: boolean;
  className?: string;
}) {
  let cursor = 0;
  const typing = typed > 0 && typed < LETTER_LENGTH;

  return (
    <div className={`font-serif text-ink ${className}`}>
      {letter.paragraphs.map((paragraph, i) => (
        <p key={i} className="mt-[0.9em] whitespace-pre-line first:mt-0">
          {paragraph.map((segment, j) => {
            const start = cursor;
            cursor += segment.text.length;
            const shown = Math.max(0, Math.min(segment.text.length, typed - start));
            const caretHere = typing && typed > start && typed <= cursor;
            const marked = showSignals && segment.signal;
            return (
              <span
                key={j}
                className={
                  marked
                    ? "rounded-[3px] bg-iris-soft box-decoration-clone px-[0.15em] py-[0.08em] transition-colors duration-700"
                    : undefined
                }
              >
                {segment.text.slice(0, shown)}
                {caretHere && (
                  <span
                    aria-hidden="true"
                    className="ml-px inline-block h-[1.05em] w-[1.5px] translate-y-[0.18em] animate-caret bg-iris"
                  />
                )}
                <span className="opacity-0">{segment.text.slice(shown)}</span>
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}

export function LetterHeader({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid grid-cols-[2.25rem_1fr] gap-y-1 text-[13px] ${className}`}>
      <dt className="label pt-0.5 text-ink-3">To</dt>
      <dd className="text-ink">{letter.to}</dd>
      <dt className="label pt-0.5 text-ink-3">Re</dt>
      <dd className="text-ink-2">{letter.re}</dd>
    </dl>
  );
}

import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades content up once as it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to `to` the first time it scrolls into view. */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const final = `${prefix}${to.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (value) => {
        node.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, to, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums lining-nums" }}>
      {final}
    </span>
  );
}

/**
 * The loop itself: a ring whose arc is driven by a 0 to 1 motion value.
 * An unfinished arc is an open loop; a full one is closed.
 */
export function Ring({
  progress,
  className,
  trackClassName = "stroke-white/12",
  arcClassName = "stroke-iris-bright",
  dotClassName = "bg-iris-bright",
  strokeWidth = 1.5,
  children,
}: {
  progress: MotionValue<number>;
  className?: string;
  trackClassName?: string;
  arcClassName?: string;
  dotClassName?: string;
  strokeWidth?: number;
  children?: ReactNode;
}) {
  const rotate = useTransform(progress, (value) => value * 360);
  const dotOpacity = useTransform(progress, [0, 0.02, 0.985, 1], [0, 1, 1, 0]);

  return (
    <div className={`relative aspect-square ${className ?? ""}`}>
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full -rotate-90" fill="none" aria-hidden="true">
        <circle
          cx="200"
          cy="200"
          r="196"
          className={trackClassName}
          strokeWidth={strokeWidth}
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
        <motion.circle
          cx="200"
          cy="200"
          r="196"
          className={arcClassName}
          strokeWidth={strokeWidth * 1.6}
          strokeLinecap="round"
          style={{ pathLength: progress }}
        />
      </svg>
      <motion.div className="absolute inset-0" style={{ rotate }} aria-hidden="true">
        <motion.span
          className={`absolute top-[1%] left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${dotClassName}`}
          style={{ opacity: dotOpacity }}
        />
      </motion.div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}

/** Drives a Ring arc to `target` once `active` turns true. */
export function useRingProgress(target: number, active: boolean, from = 0) {
  const reduced = useReducedMotion();
  const progress = useMotionValue(reduced ? target : from);

  useEffect(() => {
    if (reduced) {
      progress.set(target);
      return;
    }
    if (!active) return;
    const controls = animate(progress, target, { duration: 1.8, ease: EASE });
    return () => controls.stop();
  }, [active, target, reduced, progress]);

  return progress;
}

/** A small status mark beside text: an open arc while pending, a sealed ring once closed. */
export function StatusRing({ closed, className = "" }: { closed: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 shrink-0 -rotate-90 ${className}`} fill="none" aria-hidden="true">
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeDasharray={closed ? undefined : "23 37.7"}
      />
      {closed && <circle cx="8" cy="8" r="2.75" fill="currentColor" />}
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-4 ${className}`} fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-4 ${className}`} fill="none" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

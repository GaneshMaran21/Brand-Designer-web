"use client";

import { motion, useReducedMotion } from "framer-motion";

type CarouselNavProps = {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  current: number;
  total: number;
  prevLabel?: string;
  nextLabel?: string;
};

export function CarouselNav({
  onPrev,
  onNext,
  canPrev,
  canNext,
  current,
  total,
  prevLabel = "Previous",
  nextLabel = "Next",
}: CarouselNavProps) {
  const reduce = useReducedMotion();

  return (
    <div className="mt-4 flex flex-col items-center gap-3 border-t border-[var(--glass-border)] pt-4 sm:flex-row sm:justify-between">
      <motion.p
        className="text-sm font-medium tabular-nums text-[var(--fg-muted)]"
        key={current}
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {current} <span className="opacity-70">of</span> {total}
      </motion.p>
      <motion.div
        className="flex items-center gap-2"
        initial={reduce ? false : { opacity: 0, x: 12 }}
        whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        <motion.button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          className="glass-button focus-ring inline-flex min-w-[7.5rem] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={prevLabel}
          whileHover={reduce || !canPrev ? undefined : { scale: 1.04, x: -2 }}
          whileTap={reduce || !canPrev ? undefined : { scale: 0.96 }}
        >
          <span aria-hidden>‹</span>
          Previous
        </motion.button>
        <motion.button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className="glass-button focus-ring inline-flex min-w-[7.5rem] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={nextLabel}
          whileHover={reduce || !canNext ? undefined : { scale: 1.04, x: 2 }}
          whileTap={reduce || !canNext ? undefined : { scale: 0.96 }}
        >
          Next
          <span aria-hidden>›</span>
        </motion.button>
      </motion.div>
    </div>
  );
}

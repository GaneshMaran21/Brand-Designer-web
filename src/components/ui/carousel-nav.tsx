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
  return (
    <div className="mt-4 flex flex-col items-center gap-3 border-t border-[var(--glass-border)] pt-4 sm:flex-row sm:justify-between">
      <p className="text-sm font-medium tabular-nums text-[var(--fg-muted)]">
        {current} <span className="opacity-70">of</span> {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          className="glass-button focus-ring inline-flex min-w-[7.5rem] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={prevLabel}
        >
          <span aria-hidden>‹</span>
          Previous
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className="glass-button focus-ring inline-flex min-w-[7.5rem] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={nextLabel}
        >
          Next
          <span aria-hidden>›</span>
        </button>
      </div>
    </div>
  );
}

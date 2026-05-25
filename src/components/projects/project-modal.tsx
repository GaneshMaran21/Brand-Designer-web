"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MultiFormatImage } from "@/components/multi-format-image";
import {
  projectFinalCandidates,
  projectMockupCandidates,
  projectRoute,
  type Project,
} from "@/lib/projects";

type Tab = "mockups" | "finals";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("mockups");

  // If a project has no mockups, default the active tab to finals.
  useEffect(() => {
    if (!project) return;
    setTab(project.mockupCount > 0 ? "mockups" : "finals");
  }, [project]);

  // Lock body scroll while open.
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [project]);

  // Esc to close.
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key={project.id}
          className="fixed inset-0 z-[100] flex items-stretch justify-center px-2 py-4 sm:items-center sm:px-6 sm:py-10"
          initial={reduce ? false : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            aria-label="Close preview"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} preview`}
            className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-base)] shadow-2xl"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={
              reduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ModalHeader project={project} onClose={onClose} />

            <ModalTabs
              project={project}
              active={tab}
              onChange={setTab}
            />

            <div className="flex-1 overflow-hidden">
              <ProjectCarousel project={project} tab={tab} />
            </div>

            <ModalFooter project={project} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────

function ModalHeader({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[var(--glass-border)] px-5 py-4 sm:px-7 sm:py-5">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
          {project.category}
        </p>
        <h2 className="font-display mt-1 truncate text-2xl font-semibold tracking-tight sm:text-3xl">
          <span className="text-gradient-neon">{project.title}</span>
        </h2>
        {project.summary ? (
          <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-[var(--fg-muted)]">
            {project.summary}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="glass-button focus-ring inline-flex size-10 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-[var(--fg)]"
      >
        ×
      </button>
    </div>
  );
}

function ModalTabs({
  project,
  active,
  onChange,
}: {
  project: Project;
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  const reduce = useReducedMotion();
  const tabs: Array<{ key: Tab; label: string; count: number }> = [];
  if (project.mockupCount > 0) {
    tabs.push({ key: "mockups", label: "Mockups", count: project.mockupCount });
  }
  tabs.push({ key: "finals", label: "Final output", count: project.finalCount });

  if (tabs.length < 2) {
    return null;
  }

  return (
    <div className="flex items-center gap-1 border-b border-[var(--glass-border)] px-5 py-2 sm:px-7">
      {tabs.map((t) => {
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            className="relative px-4 py-2 text-sm font-semibold tracking-tight focus:outline-none"
          >
            <span
              className={
                isActive
                  ? "text-[var(--fg)]"
                  : "text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              }
            >
              {t.label}{" "}
              <span className="ml-1 text-xs font-medium text-[var(--fg-muted)]">
                {t.count}
              </span>
            </span>
            {isActive ? (
              <motion.span
                layoutId="project-modal-tab"
                className="absolute inset-x-3 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[var(--neon-a)] to-[var(--neon-c)]"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 32 }
                }
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function ModalFooter({ project }: { project: Project }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-[var(--glass-border)] px-5 py-4 sm:px-7">
      <p className="text-xs text-[var(--fg-muted)]">
        Drag · arrow keys · or use the dots to browse
      </p>
      <Link
        href={projectRoute(project)}
        className="glass-button focus-ring inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--fg)]"
      >
        Open case study
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

function ProjectCarousel({ project, tab }: { project: Project; tab: Tab }) {
  const reduce = useReducedMotion();
  const slides = useMemo(() => buildSlides(project, tab), [project, tab]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: slides.length > 1,
    skipSnaps: false,
  });

  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
    sync();
    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi]);

  // Re-init Embla when tab changes (slides count differs).
  useEffect(() => {
    emblaApi?.reInit();
    setSelected(0);
  }, [emblaApi, tab]);

  // Arrow-key nav while modal is focused.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") emblaApi?.scrollPrev();
      else if (e.key === "ArrowRight") emblaApi?.scrollNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [emblaApi]);

  if (slides.length === 0) {
    return (
      <div className="flex h-full min-h-[40vh] items-center justify-center p-10 text-sm text-[var(--fg-muted)]">
        No images uploaded for this section yet.
      </div>
    );
  }

  return (
    <div className="relative">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide, i) => (
            <div
              key={`${tab}-${i}`}
              className="relative min-w-0 shrink-0 basis-full"
            >
              <div className="relative mx-auto aspect-[16/10] w-full max-h-[68vh] bg-black">
                <MultiFormatImage
                  candidates={slide.candidates}
                  alt={`${project.title} — ${tab === "mockups" ? "Mockup" : "Final"} ${i + 1}`}
                  sizes="(max-width: 1024px) 96vw, 960px"
                  className="object-contain"
                  priority={i === 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous"
            onClick={scrollPrev}
            className="glass-button focus-ring absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-lg text-[var(--fg)]"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={scrollNext}
            className="glass-button focus-ring absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-lg text-[var(--fg)]"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => emblaApi?.scrollTo(i)}
                className="size-2 rounded-full bg-white/45 transition-all"
                style={{
                  width: selected === i ? 22 : 8,
                  background:
                    selected === i
                      ? "linear-gradient(90deg, var(--neon-a), var(--neon-c))"
                      : undefined,
                  transition: reduce
                    ? "none"
                    : "width 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.35s",
                }}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function buildSlides(project: Project, tab: Tab) {
  const count = tab === "mockups" ? project.mockupCount : project.finalCount;
  return Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const candidates =
      tab === "mockups"
        ? projectMockupCandidates(project, n)
        : projectFinalCandidates(project, n);
    return { candidates };
  });
}

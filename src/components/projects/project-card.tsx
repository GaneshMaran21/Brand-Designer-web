"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MultiFormatImage } from "@/components/multi-format-image";
import {
  projectCoverCandidates,
  projectRoute,
  type Project,
} from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  /**
   * Layout span hint within a 6-column bento grid.
   * Falls back to the project's own `span` property when omitted.
   */
  span?: "sm" | "md" | "lg";
  /** Eager-load and prioritize first 4 covers above the fold. */
  priority?: boolean;
  /** Triggers the modal preview (mock + finals tabs). */
  onPreview: (project: Project) => void;
};

/**
 * Bento tile for a single case study. Click anywhere → quick-preview modal.
 * The "View case study →" pill below is a real <a> for sharing/right-click.
 */
export function ProjectCard({
  project,
  span,
  priority,
  onPreview,
}: ProjectCardProps) {
  const reduce = useReducedMotion();
  const sizeClass = sizeClasses[span ?? project.span ?? "sm"];
  const candidates = projectCoverCandidates(project);
  const route = projectRoute(project);

  const totalImages = project.mockupCount + project.finalCount;

  return (
    <motion.article
      layout
      className={`group relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[0_18px_48px_rgba(0,0,0,0.08)] backdrop-blur-md ${sizeClass}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      whileHover={
        reduce
          ? undefined
          : {
              y: -6,
              transition: { type: "spring", stiffness: 360, damping: 26 },
            }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={() => onPreview(project)}
        className="focus-ring absolute inset-0 z-20 block w-full"
        aria-label={`Preview ${project.title}`}
      >
        <span className="sr-only">Preview</span>
      </button>

      <div className="relative h-full w-full">
        <motion.div
          className="absolute inset-0"
          whileHover={
            reduce
              ? undefined
              : { scale: 1.06, transition: { duration: 1.1, ease: "easeOut" } }
          }
        >
          <MultiFormatImage
            candidates={candidates}
            alt={`${project.title} — ${project.category} cover`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 p-5 text-white sm:p-6">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
            <span
              className="size-1.5 rounded-full bg-[var(--neon-a)]"
              aria-hidden
            />
            {project.category}
          </span>
          <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">
            {project.title}
          </h3>
          <p className="text-xs text-white/75">
            {project.mockupCount > 0
              ? `${project.mockupCount} mockup${project.mockupCount === 1 ? "" : "s"} · `
              : ""}
            {project.finalCount} final{project.finalCount === 1 ? "" : "s"}
            {totalImages > 0 ? "" : " · case study"}
          </p>
        </div>

        <motion.a
          href={route}
          className="focus-ring pointer-events-auto absolute right-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-black/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
          aria-label={`Open ${project.title} case study`}
          whileHover={reduce ? undefined : { scale: 1.05 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          onClick={(e) => e.stopPropagation()}
        >
          Case study
          <span aria-hidden>→</span>
        </motion.a>
      </div>
    </motion.article>
  );
}

const sizeClasses: Record<NonNullable<ProjectCardProps["span"]>, string> = {
  sm: "col-span-6 sm:col-span-3 lg:col-span-2 aspect-[4/3] sm:aspect-[4/5] lg:aspect-[4/3]",
  md: "col-span-6 sm:col-span-3 lg:col-span-3 aspect-[4/3] lg:aspect-[5/4]",
  lg: "col-span-6 sm:col-span-6 lg:col-span-4 aspect-[16/10] lg:aspect-[5/3]",
};

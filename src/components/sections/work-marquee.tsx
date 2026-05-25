"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { MultiFormatImage } from "@/components/multi-format-image";
import {
  projectCoverCandidates,
  projectRoute,
  projects,
} from "@/lib/projects";

export function WorkMarquee() {
  const reduce = useReducedMotion();
  // Duplicate the project list for seamless looping.
  const loop = [...projects, ...projects];

  return (
    <section
      id="work"
      aria-label="Featured work strip"
      className="relative overflow-hidden py-10"
    >
      <motion.div
        className="mx-auto mb-6 max-w-6xl px-4 sm:px-6"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[var(--fg-muted)]">
          Selected projects · scrolls automatically · hover to pause
        </p>
      </motion.div>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg-base)] to-transparent" />
      <motion.div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg-base)] to-transparent"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={reduce ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      />

      <motion.div
        className="marquee-track gap-4 px-4"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={reduce ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {loop.map((project, i) => {
          const cover = projectCoverCandidates(project);
          return (
            <motion.div
              key={`${project.id}-${i}`}
              className="marquee-item glass-card relative h-36 w-28 shrink-0 overflow-hidden rounded-xl sm:h-40 sm:w-32"
              whileHover={
                reduce
                  ? undefined
                  : { y: -6, transition: { duration: 0.25 } }
              }
            >
              <Link
                href={projectRoute(project)}
                className="absolute inset-0 z-10"
                aria-label={`Open ${project.title} case study`}
              />
              <MultiFormatImage
                candidates={cover}
                alt={`${project.title} cover`}
                sizes="(max-width: 640px) 128px, 160px"
                className="object-cover transition-transform duration-700 hover:scale-110"
                draggable={false}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-6">
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85">
                  {project.category}
                </p>
                <p className="truncate text-[11px] font-semibold text-white">
                  {project.title}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

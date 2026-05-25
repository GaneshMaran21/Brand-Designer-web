"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useMemo, useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectModal } from "@/components/projects/project-modal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  PROJECT_CATEGORIES,
  projects,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

type Filter = "All" | ProjectCategory;

const filterPills: Filter[] = ["All", ...PROJECT_CATEGORIES];

export function ProjectsGrid({ initialFilter }: { initialFilter?: Filter } = {}) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>(initialFilter ?? "All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section
      id="still"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
      aria-labelledby="projects-grid-heading"
    >
      <FadeIn>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="projects-grid-heading"
            eyebrow="Case studies"
            title={<span className="text-gradient-neon">Selected work</span>}
            description={`${projects.length} projects across brand, social, logo, and digital design—tap any tile to flip through mockups and final outputs.`}
            className="max-w-2xl"
          />
          <p className="shrink-0 text-sm font-medium tabular-nums text-[var(--fg-muted)]">
            {filtered.length} of {projects.length}
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.05} className="mt-8">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="glass-panel flex flex-wrap items-center gap-1 p-1.5"
        >
          <LayoutGroup id="projects-filter">
            {filterPills.map((p) => {
              const isActive = filter === p;
              return (
                <button
                  key={p}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(p)}
                  className="focus-ring relative rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-tight sm:text-sm"
                >
                  {isActive ? (
                    <motion.span
                      layoutId="projects-filter-active"
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[var(--neon-a)] to-[var(--neon-c)] opacity-90"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }
                      }
                    />
                  ) : null}
                  <span
                    className={`relative z-[1] ${isActive ? "text-white" : "text-[var(--fg-muted)] hover:text-[var(--fg)]"}`}
                  >
                    {p}
                  </span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-8">
        <LayoutGroup id="projects-bento">
          <motion.div
            layout
            className="grid auto-rows-min grid-cols-6 gap-4 [grid-auto-flow:dense] sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  priority={idx < 3}
                  onPreview={setActive}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-sm text-[var(--fg-muted)]">
            No projects in this category yet.
          </p>
        ) : null}
      </FadeIn>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

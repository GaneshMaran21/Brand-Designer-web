"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { MultiFormatImage } from "@/components/multi-format-image";
import { FadeIn } from "@/components/motion/fade-in";
import {
  projectCoverCandidates,
  projectFinalCandidates,
  projectMockupCandidates,
  projectNeighbours,
  projectRoute,
  type Project,
} from "@/lib/projects";

const ease = [0.22, 1, 0.36, 1] as const;

export function CaseStudy({ project }: { project: Project }) {
  const reduce = useReducedMotion();
  const cover = projectCoverCandidates(project);
  const { prev, next } = projectNeighbours(project);

  const mockups = Array.from({ length: project.mockupCount }, (_, i) =>
    projectMockupCandidates(project, i + 1),
  );
  const finals = Array.from({ length: project.finalCount }, (_, i) =>
    projectFinalCandidates(project, i + 1),
  );

  return (
    <article>
      {/* Hero */}
      <section className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12">
        <FadeIn>
          <Link
            href="/#still"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <span aria-hidden>←</span> All projects
          </Link>
        </FadeIn>

        <motion.header
          className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_minmax(0,1.4fr)] lg:items-center"
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
          }}
        >
          <motion.div variants={fade}>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[var(--fg-muted)]">
              {project.category}
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{project.title}</span>
            </h1>
            {project.summary ? (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
                {project.summary}
              </p>
            ) : null}

            <dl className="mt-7 grid grid-cols-2 gap-4 sm:max-w-md">
              <Stat label="Mockups" value={project.mockupCount} />
              <Stat label="Final outputs" value={project.finalCount} />
            </dl>
          </motion.div>

          <motion.div
            className="profile-ring w-full"
            variants={fade}
            transition={{ duration: 0.7, ease }}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(1.25rem-3px)] bg-black/20">
              <MultiFormatImage
                candidates={cover}
                alt={`${project.title} cover image`}
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </motion.header>
      </section>

      {/* Mockups */}
      {mockups.length > 0 ? (
        <CaseStudyGallery
          id="mockups"
          eyebrow="Process"
          heading="Mockups"
          description="Concept directions, layouts, and in-context renders."
          slides={mockups}
          captionPrefix="Mockup"
        />
      ) : null}

      {/* Finals */}
      {finals.length > 0 ? (
        <CaseStudyGallery
          id="finals"
          eyebrow="Outcome"
          heading="Final output"
          description="Delivered, production-ready artwork."
          slides={finals}
          captionPrefix="Final"
        />
      ) : null}

      {/* Prev / Next */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <NeighbourCard direction="prev" project={prev} />
          <NeighbourCard direction="next" project={next} />
        </div>
      </section>
    </article>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-3 backdrop-blur-md">
      <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
        {label}
      </dt>
      <dd className="font-display mt-1 text-2xl font-semibold tabular-nums text-[var(--fg)]">
        {value}
      </dd>
    </div>
  );
}

function CaseStudyGallery({
  id,
  eyebrow,
  heading,
  description,
  slides,
  captionPrefix,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  slides: string[][];
  captionPrefix: string;
}) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <FadeIn>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
              {eyebrow}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              <span className="text-gradient-neon">{heading}</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--fg-muted)]">
              {description}
            </p>
          </div>
          <p className="shrink-0 text-xs font-medium tabular-nums text-[var(--fg-muted)]">
            {slides.length} {slides.length === 1 ? "image" : "images"}
          </p>
        </div>
      </FadeIn>

      <div className="mt-8 grid gap-5 sm:gap-6 lg:grid-cols-2">
        {slides.map((candidates, i) => (
          <motion.figure
            key={`${id}-${i}`}
            className="group relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{
              duration: 0.6,
              ease,
              delay: reduce ? 0 : Math.min(i * 0.06, 0.3),
            }}
            whileHover={reduce ? undefined : { y: -4 }}
          >
            <div className="relative aspect-[4/3] w-full">
              <CaseStudyImage candidates={candidates} index={i} captionPrefix={captionPrefix} />
            </div>
            <figcaption className="px-5 py-3 text-xs font-medium text-[var(--fg-muted)]">
              {captionPrefix} {i + 1}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

function CaseStudyImage({
  candidates,
  index,
  captionPrefix,
}: {
  candidates: string[];
  index: number;
  captionPrefix: string;
}) {
  const reduce = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setZoomed(true)}
        className="focus-ring absolute inset-0 block w-full overflow-hidden"
        aria-label={`Zoom ${captionPrefix} ${index + 1}`}
      >
        <motion.div
          className="absolute inset-0"
          whileHover={
            reduce
              ? undefined
              : { scale: 1.04, transition: { duration: 0.9, ease: "easeOut" } }
          }
        >
          <MultiFormatImage
            candidates={candidates}
            alt={`${captionPrefix} ${index + 1}`}
            sizes="(max-width: 1024px) 95vw, 600px"
            className="object-cover"
          />
        </motion.div>
      </button>

      {zoomed ? (
        <button
          type="button"
          aria-label="Close zoom"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div className="relative h-full max-h-[88vh] w-full max-w-5xl">
            <MultiFormatImage
              candidates={candidates}
              alt={`${captionPrefix} ${index + 1} (zoomed)`}
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </button>
      ) : null}
    </>
  );
}

function NeighbourCard({
  direction,
  project,
}: {
  direction: "prev" | "next";
  project: Project;
}) {
  const reduce = useReducedMotion();
  const cover = projectCoverCandidates(project);
  const label = direction === "prev" ? "Previous project" : "Next project";

  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <Link
        href={projectRoute(project)}
        className={`focus-ring group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-3 backdrop-blur-md ${direction === "next" ? "sm:flex-row-reverse sm:text-right" : ""}`}
      >
        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-black/15 sm:size-24">
          <MultiFormatImage
            candidates={cover}
            alt={`${project.title} cover`}
            sizes="96px"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
            {direction === "prev" ? "← " : ""}
            {label}
            {direction === "next" ? " →" : ""}
          </p>
          <p className="font-display mt-1 truncate text-lg font-semibold">
            {project.title}
          </p>
          <p className="truncate text-xs text-[var(--fg-muted)]">
            {project.category}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

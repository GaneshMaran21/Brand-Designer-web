"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  className?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  id,
}: SectionHeadingProps) {
  const reduce = useReducedMotion();

  return (
    <motion.header
      className={`relative max-w-2xl ${className}`}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? (
        <motion.p
          className="text-sm font-medium uppercase tracking-[0.22em] text-[var(--fg-muted)]"
          initial={reduce ? false : { opacity: 0, x: -8 }}
          whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <h2
        id={id}
        className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem]"
      >
        {title}
      </h2>

      <motion.span
        className="mt-4 block h-1 w-16 origin-left rounded-full bg-gradient-to-r from-[var(--neon-a)] via-[var(--neon-c)] to-transparent"
        initial={reduce ? false : { scaleX: 0, opacity: 0 }}
        whileInView={reduce ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        aria-hidden
      />

      {description ? (
        <motion.p
          className="mt-4 text-lg text-[var(--fg-muted)]"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.header>
  );
}

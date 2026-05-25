"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  PROJECT_CATEGORIES,
  projectsByCategory,
  type ProjectCategory,
} from "@/lib/projects";

const hints: Record<ProjectCategory, string> = {
  "Business Cards": "Identity essentials, print-ready",
  "Logo Design": "Marks, monograms & wordmarks",
  "Social Media": "Posters, campaigns & feeds",
  "Website Banners": "Hero artwork & promo banners",
};

export function WorkCategoriesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="categories"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6"
      aria-labelledby="categories-heading"
    >
      <SectionHeading
        id="categories-heading"
        eyebrow="Portfolio"
        title={<span className="text-gradient-neon">My works</span>}
        description="Four focus areas — tap any card to filter the project grid below."
      />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROJECT_CATEGORIES.map((category, i) => {
          const count = projectsByCategory(category).length;
          return (
            <motion.li
              key={category}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: reduce ? 0 : Math.min(i * 0.06, 0.35),
              }}
            >
              <Link href="#still" className="focus-ring block h-full">
                <GlassCard draggable className="flex h-full flex-col gap-3 rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-lg font-semibold text-gradient-neon">
                      {category}
                    </p>
                    <span className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-highlight)]/40 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-[var(--fg-muted)]">
                      {count}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--fg-muted)]">
                    {hints[category]}
                  </p>
                </GlassCard>
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

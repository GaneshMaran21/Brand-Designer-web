"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { GlassCard } from "@/components/ui/glass-card";
import { siteConfig } from "@/lib/site-config";

export function WorkCategoriesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="categories"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6"
      aria-labelledby="categories-heading"
    >
      <FadeIn>
        <div className="max-w-2xl">
          <h2
            id="categories-heading"
            className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            <span className="text-gradient-neon">My works</span>
          </h2>
          <p className="mt-2 max-w-xl text-[var(--fg-muted)]">
            Explore categories—each jumps to posters or motion samples below.
          </p>
        </div>
      </FadeIn>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {siteConfig.workCategories.map((cat, i) => (
          <motion.li
            key={cat.title}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: reduce ? 0 : Math.min(i * 0.05, 0.35),
            }}
          >
            <Link href={cat.href} className="focus-ring block h-full">
              <GlassCard draggable className="h-full rounded-2xl p-5">
                <p className="font-display text-lg font-semibold text-gradient-neon">
                  {cat.title}
                </p>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">{cat.hint}</p>
              </GlassCard>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

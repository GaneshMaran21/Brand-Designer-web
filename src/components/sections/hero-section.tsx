"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ProfilePortrait } from "@/components/profile-portrait";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16"
    >
      <div className="glass-panel relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[var(--bg-orbit-a)] opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 size-80 rounded-full bg-[var(--bg-orbit-b)] opacity-35 blur-3xl" />

        <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              {siteConfig.roleTitle}
            </p>

            <h1 className="font-display mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">I&apos;m {siteConfig.name}</span>
              <span className="mt-2 block text-[var(--fg)]">{siteConfig.tagline}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              {siteConfig.heroLead}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#categories"
                className="glass-button focus-ring inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--fg)]"
              >
                View work areas
              </Link>
              <Link
                href="#still"
                className="focus-ring inline-flex items-center justify-center rounded-full border border-[var(--glass-border)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--glass-bg)]"
              >
                Browse posters
              </Link>
              <Link
                href="#motion"
                className="focus-ring inline-flex items-center justify-center rounded-full border border-[var(--glass-border)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--glass-bg)]"
              >
                Motion reel
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="order-1 mx-auto w-[min(100%,260px)] shrink-0 lg:order-2 lg:mx-0 lg:w-full lg:justify-self-end"
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
              delay: reduce ? 0 : 0.08,
            }}
          >
            <div className="profile-ring profile-ring--pulse w-full">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[calc(1.25rem-3px)] bg-black/30">
                <ProfilePortrait variant="hero" priority />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

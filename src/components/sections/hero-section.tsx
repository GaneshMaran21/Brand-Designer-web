"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GlowButton } from "@/components/ui/glow-button";
import { ProfilePortrait } from "@/components/profile-portrait";
import { siteConfig } from "@/lib/site-config";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16"
    >
      <motion.div
        className="glass-panel relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[var(--bg-orbit-a)] opacity-40 blur-3xl" />
        <motion.div
          className="pointer-events-none absolute -bottom-28 -left-16 size-80 rounded-full bg-[var(--bg-orbit-b)] opacity-35 blur-3xl"
          animate={
            reduce
              ? undefined
              : { scale: [1, 1.15, 1], opacity: [0.35, 0.5, 0.35] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, color-mix(in srgb, var(--neon-a) 18%, transparent), transparent 70%)",
          }}
          animate={reduce ? undefined : { opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        <motion.div
          className="grid gap-10 lg:grid-cols-[1fr_280px] lg:items-center"
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
          }}
        >
          <motion.div className="order-2 lg:order-1" variants={item}>
            <motion.p
              className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]"
              variants={item}
            >
              {siteConfig.roleTitle}
            </motion.p>

            <motion.h1
              className="font-display mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              variants={item}
            >
              <span className="text-gradient">
                I&apos;m {siteConfig.name}
              </span>
              <motion.span
                className="mt-2 block text-[var(--fg)]"
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={reduce ? undefined : { opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.6, ease }}
              >
                {siteConfig.tagline}
              </motion.span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg"
              variants={item}
            >
              {siteConfig.heroLead}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              variants={item}
            >
              <GlowButton href="#categories">View work areas</GlowButton>
              <GlowButton href="#still" variant="ghost">
                Browse posters
              </GlowButton>
              <GlowButton href="#motion" variant="ghost">
                Motion reel
              </GlowButton>
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 mx-auto w-[min(100%,260px)] shrink-0 lg:order-2 lg:mx-0 lg:w-full lg:justify-self-end"
            variants={item}
          >
            <motion.div
              className="profile-ring profile-ring--pulse profile-float w-full"
              whileHover={
                reduce
                  ? undefined
                  : { scale: 1.02, rotate: 0.5, transition: { duration: 0.35 } }
              }
            >
              <motion.div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[calc(1.25rem-3px)] bg-black/30"
                initial={reduce ? false : { scale: 0.94, opacity: 0 }}
                animate={reduce ? undefined : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease, delay: 0.2 }}
              >
                <ProfilePortrait variant="hero" priority />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

const item = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease },
  },
};

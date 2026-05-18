"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { ProfilePortrait } from "@/components/profile-portrait";
import { GlassCard } from "@/components/ui/glass-card";
import { siteConfig } from "@/lib/site-config";

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <FadeIn>
        <div className="glass-panel overflow-hidden px-6 py-10 sm:px-10 sm:py-12">
          <motion.div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
            <motion.div
              className="flex flex-col items-center gap-6 lg:items-start"
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div className="profile-ring profile-ring--pulse w-full max-w-sm">
                <motion.div className="relative aspect-[3/4] w-full overflow-hidden rounded-[calc(1.25rem-3px)] bg-black/30">
                  <ProfilePortrait variant="about" />
                </motion.div>
              </motion.div>
              <GlassCard draggable className="w-full max-w-sm rounded-2xl p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                  Tools
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {siteConfig.tools.map((t) => (
                    <li key={t}>
                      <span className="inline-block rounded-full border border-[var(--glass-border)] bg-[var(--glass-highlight)]/40 px-3 py-1 text-xs font-medium">
                        {t}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                  Languages
                </p>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">
                  {siteConfig.languages.join(" · ")}
                </p>
              </GlassCard>
            </motion.div>

            <motion.div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                About me
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                I&apos;m{" "}
                <span className="text-gradient-neon">{siteConfig.name}</span>
              </h2>
              <p className="mt-2 text-lg font-semibold text-[var(--fg)]">
                {siteConfig.roleTitle}
              </p>

              <motion.div className="mt-8 space-y-5 text-pretty leading-relaxed text-[var(--fg-muted)]">
                {siteConfig.bioParagraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-12% 0px" }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                      delay: reduce ? 0 : 0.06 + i * 0.05,
                    }}
                  >
                    {para}
                  </motion.p>
                ))}
              </motion.div>

              <motion.div className="mt-10 grid gap-4 sm:grid-cols-2">
                <GlassCard draggable className="rounded-2xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                    Education
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[var(--fg)]">
                    {siteConfig.education.period}
                  </p>
                  <p className="mt-1 font-medium">{siteConfig.education.school}</p>
                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                    {siteConfig.education.degree}
                  </p>
                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                    {siteConfig.education.location}
                  </p>
                </GlassCard>
                <GlassCard draggable className="rounded-2xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                    Experience
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[var(--fg)]">
                    {siteConfig.experience.period}
                  </p>
                  <p className="mt-1 font-medium">{siteConfig.experience.company}</p>
                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                    {siteConfig.experience.role}
                  </p>
                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                    {siteConfig.experience.location}
                  </p>
                </GlassCard>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </FadeIn>
    </section>
  );
}

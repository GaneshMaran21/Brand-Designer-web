"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

export function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
      aria-labelledby="services-heading"
    >
      <SectionHeading
        id="services-heading"
        eyebrow="Services"
        title={<span className="text-gradient-neon">What I create</span>}
        description={siteConfig.servicesIntro}
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: reduce ? 0 : Math.min(i * 0.06, 0.42),
            }}
          >
            <GlassCard draggable className="flex h-full flex-col gap-3 rounded-2xl p-6">
              <motion.span
                className="flex size-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-highlight)]/50 text-2xl shadow-inner"
                aria-hidden
                whileHover={
                  reduce
                    ? undefined
                    : { scale: 1.15, rotate: [0, -8, 8, 0], transition: { duration: 0.45 } }
                }
              >
                {s.icon}
              </motion.span>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {s.description}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <FadeIn delay={0.12} className="mt-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.05 }}
            >
              <GlassCard className="rounded-2xl px-5 py-6 text-center">
                <p className="font-display text-3xl font-semibold text-gradient-neon">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                  {stat.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

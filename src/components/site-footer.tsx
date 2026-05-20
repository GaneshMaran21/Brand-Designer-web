"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const reduce = useReducedMotion();

  return (
    <motion.footer
      className="mt-auto border-t border-[var(--glass-border)] bg-[var(--scrim)]/60 backdrop-blur-md"
      initial={reduce ? false : { opacity: 0 }}
      whileInView={reduce ? undefined : { opacity: 1 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        initial={reduce ? false : { y: 20 }}
        whileInView={reduce ? undefined : { y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="font-display text-lg font-semibold text-gradient-neon">
            {siteConfig.name}
          </p>
          <p className="mt-1 max-w-md text-sm text-[var(--fg-muted)]">
            {siteConfig.tagline}
          </p>
        </div>
        <motion.div
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {siteConfig.socials.map((s) => (
            <motion.div key={s.href} variants={linkItem}>
              <Link
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
              >
                {s.label}
              </Link>
            </motion.div>
          ))}
          <motion.div variants={linkItem}>
            <Link
              href={`mailto:${siteConfig.publicEmail}`}
              className="text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
            >
              Email
            </Link>
          </motion.div>
          <motion.div variants={linkItem}>
            <Link
              href={siteConfig.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
            >
              WhatsApp
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="section-divider mx-auto max-w-6xl" aria-hidden />
      <motion.div
        className="py-4 text-center text-xs text-[var(--fg-muted)]"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={reduce ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
      >
        © {new Date().getFullYear()} {siteConfig.name}. Crafted with care.
      </motion.div>
    </motion.footer>
  );
}

const linkItem = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

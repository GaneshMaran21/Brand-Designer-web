"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { siteConfig } from "@/lib/site-config";

function ThemeIcon({ theme }: { theme: string | undefined }) {
  if (theme === "dark") {
    return (
      <svg
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <path d="M12 3v1M12 20v1M4.22 4.22l.7.7M18.78 18.78l.7.7M3 12h1M20 12h1M4.22 19.78l.7-.7M18.78 5.22l.7-.7" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    );
  }
  return (
    <svg
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path d="M21 14.5A8.5 8.5 0 0111.5 3a8.35 8.35 0 004.11 14.5z" />
    </svg>
  );
}

export function SiteHeader() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useHasMounted();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const headerShadow = useTransform(
    scrollY,
    [0, 80],
    [
      "0 0 0 transparent",
      "0 12px 40px color-mix(in srgb, var(--neon-a) 12%, transparent)",
    ],
  );

  const nav = [
    { href: "#work", label: "Work" },
    { href: "#categories", label: "Focus" },
    { href: "#still", label: "Posters" },
    { href: "#motion", label: "Motion" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--scrim)]/75 backdrop-blur-xl"
      style={reduce ? undefined : { boxShadow: headerShadow }}
      initial={reduce ? false : { y: -20, opacity: 0 }}
      animate={reduce ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <motion.div whileHover={reduce ? undefined : { scale: 1.02 }}>
          <Link
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-gradient-neon focus-ring rounded-md"
          >
            {siteConfig.name}
          </Link>
        </motion.div>
        <nav className="nav-scroll -mx-1 flex max-w-[52vw] items-center gap-1 overflow-x-auto px-1 sm:max-w-none">
          {nav.map((item, i) => (
            <motion.div
              key={item.href}
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.4 }}
            >
              <Link
                href={item.href}
                className="nav-link focus-ring shrink-0 rounded-full px-3 py-1.5 text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] sm:text-sm"
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>
        <motion.div
          className="flex items-center gap-2"
          initial={reduce ? false : { opacity: 0, x: 12 }}
          animate={reduce ? undefined : { opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <motion.button
            type="button"
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="glass-button focus-ring inline-flex size-10 items-center justify-center rounded-full text-[var(--fg)]"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            whileHover={reduce ? undefined : { scale: 1.08, rotate: 12 }}
            whileTap={reduce ? undefined : { scale: 0.92 }}
          >
            {mounted ? (
              <ThemeIcon theme={resolvedTheme} />
            ) : (
              <span className="size-5 rounded-full bg-[var(--fg-muted)]/25" />
            )}
          </motion.button>
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.04 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
          >
            <Link
              href="#contact"
              className="glass-button focus-ring hidden px-4 py-2 text-sm font-medium text-[var(--fg)] sm:inline-flex"
            >
              Book a call
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.header>
  );
}

"use client";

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
    <header className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--scrim)]/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[var(--fg)] focus-ring rounded-md"
        >
          {siteConfig.name}
        </Link>
        <nav className="-mx-1 flex max-w-[52vw] items-center gap-1 overflow-x-auto px-1 pb-0.5 sm:max-w-none md:pb-0">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring shrink-0 rounded-full px-3 py-1.5 text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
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
          >
            {mounted ? (
              <ThemeIcon theme={resolvedTheme} />
            ) : (
              <span className="size-5 rounded-full bg-[var(--fg-muted)]/25" />
            )}
          </button>
          <Link
            href="#contact"
            className="glass-button focus-ring hidden px-4 py-2 text-sm font-medium text-[var(--fg)] sm:inline-flex"
          >
            Book a call
          </Link>
        </div>
      </div>
    </header>
  );
}

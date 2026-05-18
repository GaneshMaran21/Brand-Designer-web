import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--glass-border)] bg-[var(--scrim)]/60 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-1 max-w-md text-sm text-[var(--fg-muted)]">
            {siteConfig.tagline}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {siteConfig.socials.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
            >
              {s.label}
            </Link>
          ))}
          <Link
            href={`mailto:${siteConfig.publicEmail}`}
            className="text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
          >
            Email
          </Link>
          <Link
            href={siteConfig.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
          >
            WhatsApp
          </Link>
        </div>
      </div>
      <div className="border-t border-[var(--glass-border)] py-4 text-center text-xs text-[var(--fg-muted)]">
        © {new Date().getFullYear()} {siteConfig.name}. Crafted with care.
      </div>
    </footer>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    setState("loading");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setState("error");
        setErrorMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setState("success");
      form.reset();
    } catch {
      setState("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <FadeIn>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build the next launch"
              className="max-w-lg"
            />
            <p className="mt-2 max-w-md text-[var(--fg-muted)]">
              Share a brief, timeline, and references. Messages go to{" "}
              <span className="font-medium text-[var(--fg)]">
                {siteConfig.publicEmail}
              </span>{" "}
              when Resend is configured. Prefer WhatsApp?{" "}
              <a
                href={siteConfig.whatsapp.href}
                className="font-medium text-[var(--fg)] underline-offset-4 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.whatsapp.display}
              </a>
              .
            </p>
            <div className="mt-8 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-highlight)]/35 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                Quick facts
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[var(--fg-muted)]">
                <li>Brand styling, campaigns, and motion-ready artwork.</li>
                <li>Clear timelines and milestone-based delivery.</li>
                <li>Pitch references as links—PDFs or drives welcome.</li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel space-y-5 p-6 sm:p-8"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
              aria-hidden
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Name
                <input
                  required
                  name="name"
                  className="input-glow focus-ring rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-3 text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
                  placeholder="Jordan Lee"
                  maxLength={200}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  className="input-glow focus-ring rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-3 text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
                  placeholder="you@studio.com"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium">
              Company / project name{" "}
              <span className="font-normal text-[var(--fg-muted)]">(optional)</span>
              <input
                name="company"
                className="focus-ring rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-3 text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--fg-muted)]"
                placeholder="Nova Athletics · Series B"
                maxLength={200}
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium">
              Message
              <textarea
                required
                name="message"
                rows={5}
                minLength={10}
                maxLength={5000}
                className="input-glow focus-ring resize-y rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-3 text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
                placeholder="Share goals, references, deadlines, and links…"
              />
            </label>

            {state === "error" && errorMessage ? (
              <p className="text-sm text-rose-600 dark:text-rose-400" role="alert">
                {errorMessage}
              </p>
            ) : null}

            {state === "success" ? (
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Sent—thank you! You&apos;ll hear back shortly.
              </p>
            ) : null}

            <motion.button
              type="submit"
              disabled={state === "loading"}
              className="glass-button focus-ring w-full py-3 text-sm font-semibold text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
              whileHover={reduce || state === "loading" ? undefined : { scale: 1.03 }}
              whileTap={reduce || state === "loading" ? undefined : { scale: 0.97 }}
            >
              {state === "loading" ? "Sending…" : "Send message"}
            </motion.button>
          </form>
        </div>
      </FadeIn>
    </section>
  );
}

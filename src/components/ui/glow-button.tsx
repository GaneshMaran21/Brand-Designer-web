"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ComponentProps } from "react";

type GlowButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">;

export function GlowButton({
  href,
  children,
  variant = "primary",
  className = "",
  ...rest
}: GlowButtonProps) {
  const reduce = useReducedMotion();
  const base =
    variant === "primary"
      ? "glass-button glow-button glow-button--primary focus-ring"
      : "focus-ring glow-button glow-button--ghost";

  return (
    <motion.div
      className="inline-flex"
      whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
    >
      <Link href={href} className={`${base} ${className}`} {...rest}>
        <span className="glow-button__shine" aria-hidden />
        <span className="relative z-[1]">{children}</span>
      </Link>
    </motion.div>
  );
}

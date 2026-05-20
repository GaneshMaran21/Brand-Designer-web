"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  draggable?: boolean;
  interactive?: boolean;
} & HTMLMotionProps<"div">;

export function GlassCard({
  children,
  className = "",
  draggable = false,
  interactive = true,
  ...rest
}: GlassCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`glass-card group ${className}`}
      whileHover={
        interactive && !reduce
          ? {
              y: -8,
              scale: 1.02,
              rotate: -0.4,
              transition: { type: "spring", stiffness: 380, damping: 22 },
            }
          : undefined
      }
      whileTap={
        interactive && !reduce ? { scale: 0.985, transition: { duration: 0.12 } } : undefined
      }
      drag={draggable && !reduce}
      dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 420, bounceDamping: 28 }}
      {...rest}
    >
      <motion.div className="glass-card-content h-full w-full">{children}</motion.div>
    </motion.div>
  );
}

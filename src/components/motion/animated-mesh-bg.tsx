"use client";

import { motion, useReducedMotion } from "framer-motion";

const orbTransition = {
  duration: 20,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
};

export function AnimatedMeshBg() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="mesh-bg" aria-hidden>
        <span />
      </div>
    );
  }

  return (
    <div className="mesh-bg mesh-bg--animated" aria-hidden>
      <motion.div
        className="mesh-orb mesh-orb--a"
        animate={{
          x: [0, 48, -24, 0],
          y: [0, -32, 40, 0],
          scale: [1, 1.12, 0.95, 1],
        }}
        transition={{ ...orbTransition, duration: 24 }}
      />
      <motion.div
        className="mesh-orb mesh-orb--b"
        animate={{
          x: [0, -56, 32, 0],
          y: [0, 44, -28, 0],
          scale: [1, 0.92, 1.1, 1],
        }}
        transition={{ ...orbTransition, duration: 28, delay: 2 }}
      />
      <motion.div
        className="mesh-orb mesh-orb--c"
        animate={{
          x: [0, 36, -40, 0],
          y: [0, -48, 24, 0],
          scale: [1, 1.08, 1.02, 1],
        }}
        transition={{ ...orbTransition, duration: 22, delay: 4 }}
      />
      <div className="mesh-grain" />
    </div>
  );
}

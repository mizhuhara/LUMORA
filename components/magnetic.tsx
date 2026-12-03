"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
};

export function Magnetic({ children, className = "" }: MagneticProps) {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 18 });
  const y = useSpring(rawY, { stiffness: 280, damping: 18 });

  return (
    <motion.span
      className={`inline-flex ${className}`}
      style={reduceMotion ? undefined : { x, y }}
      onPointerMove={(event) => {
        if (reduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        rawX.set((event.clientX - rect.left - rect.width / 2) * 0.24);
        rawY.set((event.clientY - rect.top - rect.height / 2) * 0.24);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

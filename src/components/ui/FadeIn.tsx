"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Fades content up into view once. Reduced-motion users are handled by
 * <MotionConfig reducedMotion="user"> in Providers: the slide is skipped
 * and only the opacity fade runs. Always rendering motion.div keeps the
 * server HTML and the first client render identical (no hydration mismatch).
 */
export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

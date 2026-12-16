"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

export function AboutCornerAccent() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="pointer-events-none absolute -top-[18px] -left-[18px] hidden h-[120px] w-[120px] origin-top-left rounded-tl-brand border-t-4 border-l-4 border-gold md:block"
    />
  );
}

export function AboutBadge({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      className="absolute right-4 bottom-[34px] max-w-[250px] rounded-brand bg-teal px-[26px] py-[22px] text-white shadow-card-lg lg:-right-6"
    >
      {children}
    </motion.div>
  );
}

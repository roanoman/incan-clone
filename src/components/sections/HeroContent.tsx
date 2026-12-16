"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { siteInfo } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function HeroBackdrop({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className="absolute inset-0">{children}</div>;
  }

  return (
    <motion.div
      initial={{ scale: 1.08 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.6, ease: "easeOut" }}
      className="absolute inset-0 will-change-transform"
    >
      {children}
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export function HeroContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
      variants={containerVariants}
      className="max-w-[640px] space-y-6"
    >
      <motion.div variants={itemVariants}>
        <Eyebrow>{siteInfo.tagline}</Eyebrow>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="text-[clamp(2.25rem,5vw,3.4rem)] font-extrabold leading-[1.15] text-ocean"
      >
        Building Value.
        <span className="block text-teal">Transforming Properties.</span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="max-w-[520px] text-[1.125rem] leading-relaxed text-text"
      >
        Construction, renovation and design-build services for commercial,
        hospitality and multifamily property owners across Los Angeles and
        Orange County.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="flex flex-wrap items-center gap-4 pt-2"
      >
        <Button href="#contact" variant="primary" showArrow>
          Discuss Your Project
        </Button>
        <Button href="#projects" variant="outline">
          View Our Work
        </Button>
      </motion.div>
    </motion.div>
  );
}

"use client";

import { motion } from "motion/react";

export function ProcessConnector() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="bg-process-dashes pointer-events-none absolute top-[35px] right-[8%] left-[8%] hidden h-[2px] origin-left lg:block"
    />
  );
}

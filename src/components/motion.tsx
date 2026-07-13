"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

export function FadeRise({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? {} : { opacity: 0, y: 24 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export function staggerItem(reduce: boolean | null): Variants {
  return {
    hidden: reduce ? {} : { opacity: 0, y: 24 },
    visible: reduce
      ? {}
      : { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };
}

export { motion, useReducedMotion };

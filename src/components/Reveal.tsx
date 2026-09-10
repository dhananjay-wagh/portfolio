"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.65, 0.16, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <Reveal className="mb-12 text-center sm:text-left">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-800">
        <span className="h-1.5 w-1.5 rounded-full bg-black" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-zinc-600 sm:text-lg">{sub}</p>}
    </Reveal>
  );
}

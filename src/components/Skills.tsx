"use client";

import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import { skills } from "@/data/portfolio";

const groups = [
  { title: "Languages", items: skills.languages },
  { title: "Frontend", items: skills.frontend },
  { title: "Backend & DB", items: skills.backend },
  { title: "DevOps & Tools", items: skills.tools },
];

export default function Skills() {
  const marquee = [...skills.frontend, ...skills.languages, ...skills.backend];

  return (
    <section id="skills" className="relative py-24">
      {/* marquee */}
      <div className="marquee-mask mb-14 overflow-hidden border-y border-black/10 bg-white py-4 dark:border-white/10 dark:bg-zinc-900">
        <div className="flex w-max animate-marquee gap-4">
          {[...marquee, ...marquee].map((s, i) => (
            <span
              key={`${s}-${i}`}
              className="whitespace-nowrap rounded-full border border-black/10 bg-white px-5 py-2 font-mono text-sm text-zinc-700 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-300"
            >
              ✦ {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech stack"
          title="Tools I build with"
          sub="Modern, production-grade stack — typed end-to-end, tested, containerized and cloud-deployed."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.08}>
              <div className="group h-full rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-black hover:shadow-xl dark:border-white/10 dark:bg-zinc-900 dark:hover:border-white">
                <div className="mb-5 h-1.5 w-12 rounded-full bg-black transition-all group-hover:w-20 dark:bg-white" />
                <h3 className="mb-4 font-bold text-black dark:text-white">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s, si) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.08 + si * 0.05 }}
                      whileHover={{ scale: 1.08 }}
                      className="cursor-default rounded-lg border border-black/10 bg-zinc-100 px-3 py-1.5 text-xs text-zinc-700 hover:border-black hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

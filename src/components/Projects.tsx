"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2, HeartPulse, ChartNoAxesColumn, ShoppingCart } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { projects } from "@/data/portfolio";

const icons: Record<string, typeof Code2> = {
  code: Code2,
  hospital: HeartPulse,
  chart: ChartNoAxesColumn,
  cart: ShoppingCart,
};

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Featured work"
        title="Projects that shipped"
        sub="A mix of hackathons, internships and late-night builds — each one taught me something new."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = icons[p.icon] ?? Code2;
          return (
            <Reveal key={p.title} delay={(i % 2) * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition hover:border-black hover:shadow-xl dark:border-white/10 dark:bg-zinc-900 dark:hover:border-white"
              >
                <div className="p-7">
                  <div className="mb-5 flex items-start justify-between">
                    <div className="rounded-2xl bg-black p-3 text-white shadow-lg dark:bg-white dark:text-black">
                      <Icon size={22} />
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="rounded-full border border-black/10 bg-white p-2.5 text-zinc-500 transition hover:scale-110 hover:text-black hover:border-black dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-white dark:hover:text-white"
                      >
                        <GithubIcon size={16} />
                      </a>
                      <a
                        href={p.demo}
                        aria-label="Live demo"
                        className="rounded-full border border-black/10 bg-white p-2.5 text-zinc-500 transition hover:scale-110 hover:text-black hover:border-black dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-white dark:hover:text-white"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-black/10 bg-zinc-100 px-3 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

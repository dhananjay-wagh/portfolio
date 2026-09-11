"use client";

import { motion } from "framer-motion";
import { GraduationCap, Trophy, Code2 } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { education, achievements } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="About me"
        title="Final-year engineer, full-time builder"
        sub="I love turning ambiguous ideas into shipped products — clean architecture on the backend, delightful motion on the frontend."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900">
            <div className="mb-5 inline-flex rounded-2xl bg-black p-3 text-white dark:bg-white dark:text-black">
              <Code2 size={22} />
            </div>
            <h3 className="text-xl font-bold text-black dark:text-white">What I do</h3>
            <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
              I&apos;m a 4th-year B.Tech CSE student focused on full-stack development.
              I build with <span className="font-semibold text-black dark:text-white">Next.js, TypeScript, Node.js and PostgreSQL</span>,
              deploy on AWS/Vercel with Docker, and care deeply about performance,
              accessibility and smooth UX. When I&apos;m not shipping, I&apos;m solving DSA,
              contributing to open source, or mentoring juniors.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <span key={c} className="rounded-full border border-black/10 bg-zinc-100 px-3.5 py-1.5 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm transition hover:border-black dark:border-white/10 dark:bg-zinc-900 dark:hover:border-white">
              <div className="mb-4 inline-flex rounded-2xl bg-black p-3 text-white dark:bg-white dark:text-black">
                <GraduationCap size={22} />
              </div>
              <h3 className="font-bold text-black dark:text-white">{education.degree}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{education.college} · {education.period}</p>
              <p className="mt-2 font-mono text-sm font-semibold text-black dark:text-white">CGPA: {education.cgpa}</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm transition hover:border-black dark:border-white/10 dark:bg-zinc-900 dark:hover:border-white">
              <div className="mb-4 inline-flex rounded-2xl bg-black p-3 text-white dark:bg-white dark:text-black">
                <Trophy size={22} />
              </div>
              <h3 className="font-bold text-black dark:text-white">Highlights</h3>
              <ul className="mt-3 space-y-2.5">
                {achievements.map((a, i) => (
                  <motion.li
                    key={a}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black dark:bg-white" />
                    {a}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

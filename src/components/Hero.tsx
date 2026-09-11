"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { profile, typingRoles } from "@/data/portfolio";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx % words.length];
    const speed = deleting ? 35 : 70;
    const t = setTimeout(() => {
      if (!deleting && text === word) {
        setTimeout(() => setDeleting(true), 1400);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIdx((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, idx, deleting, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(typingRoles);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      {/* Grid confined to the hero — fades smoothly to transparent by the bottom edge */}
      <div aria-hidden className="hero-grid absolute inset-0" />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-sm text-zinc-700 shadow-sm dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Open to 2026 opportunities · {profile.location}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl font-extrabold leading-[1.05] tracking-tight text-black sm:text-6xl lg:text-7xl dark:text-white"
            >
              Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 font-mono text-xl text-zinc-800 sm:text-2xl dark:text-zinc-200"
            >
              &gt; {typed}<span className="animate-pulse">▌</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group rounded-full bg-black px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zinc-300 transition hover:scale-105 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-none dark:hover:bg-zinc-200"
              >
                View My Work
                <ArrowDown size={16} className="ml-2 inline transition group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="rounded-full border border-black/20 bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:scale-105 hover:bg-zinc-100 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
              >
                Get in Touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 flex items-center gap-3"
            >
              {[
                { icon: GithubIcon, href: profile.socials.github, label: "GitHub" },
                { icon: LinkedinIcon, href: profile.socials.linkedin, label: "LinkedIn" },
                { icon: XIcon, href: profile.socials.twitter, label: "Twitter" },
                { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-black/15 bg-white p-3 text-zinc-600 shadow-sm transition hover:scale-110 hover:text-black hover:border-black dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white dark:hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* avatar / code card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="relative hidden lg:block"
          >
            <div className="animate-float">
              <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl shadow-zinc-200 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black">
                <div className="flex items-center gap-2 border-b border-black/10 bg-zinc-50 px-5 py-3.5 dark:border-white/10 dark:bg-white/5">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-3 font-mono text-xs text-zinc-500">developer.ts</span>
                </div>
                <pre className="overflow-x-auto bg-white p-6 font-mono text-[13px] leading-7 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                  <code>
                    <span className="text-zinc-500 dark:text-zinc-400">const</span> <span className="text-black dark:text-white font-bold">developer</span> <span className="text-zinc-500 dark:text-zinc-400">= {"{"}</span>{"\n"}
                    {"  "}name: <span className="text-black dark:text-white">&apos;{profile.name}&apos;</span>,{"\n"}
                    {"  "}year: <span className="text-black dark:text-white">&apos;4th Year B.Tech&apos;</span>,{"\n"}
                    {"  "}stack: [<span className="text-black dark:text-white">&apos;Next.js&apos;</span>, <span className="text-black dark:text-white">&apos;TS&apos;</span>, <span className="text-black dark:text-white">&apos;Node&apos;</span>],{"\n"}
                    {"  "}coffee: <span className="text-zinc-500 dark:text-zinc-400">true</span>,{"\n"}
                    {"  "}hireable: <span className="text-zinc-500 dark:text-zinc-400">function</span>() {"{"}{"\n"}
                    {"    "}<span className="text-zinc-500 dark:text-zinc-400">return</span> <span className="text-black dark:text-white font-bold">this</span>.passion{"\n"}
                    {"      "}&& <span className="text-black dark:text-white font-bold">this</span>.skills.length {">"} <span className="text-black dark:text-white">10</span>;{"\n"}
                    {"  "}{"}"}{"\n"}
                    <span className="text-zinc-500 dark:text-zinc-400">{"}"}</span>;
                  </code>
                </pre>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-black shadow-xl dark:border-white/10 dark:bg-zinc-900 dark:text-white">
              <MapPin size={16} /> {profile.location}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

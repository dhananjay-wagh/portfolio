"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-white pt-24 pb-16">
      {/* backdrop */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 grid-bg" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-zinc-200/70 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-zinc-300/50 blur-[120px] animate-blob" style={{ animationDelay: "-6s" }} />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-zinc-100 blur-[110px]" />

      <motion.div style={{ opacity }} className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-sm text-zinc-700 shadow-sm"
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
              className="text-5xl font-extrabold leading-[1.05] tracking-tight text-black sm:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 font-mono text-xl text-zinc-800 sm:text-2xl"
            >
              &gt; {typed}<span className="animate-pulse">▌</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600"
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
                className="group rounded-full bg-black px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zinc-300 transition hover:scale-105 hover:bg-zinc-800"
              >
                View My Work
                <ArrowDown size={16} className="ml-2 inline transition group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="rounded-full border border-black/20 bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:scale-105 hover:bg-zinc-100"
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
                  className="rounded-full border border-black/15 bg-white p-3 text-zinc-600 shadow-sm transition hover:scale-110 hover:text-black hover:border-black"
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
              <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl shadow-zinc-200">
                <div className="flex items-center gap-2 border-b border-black/10 bg-zinc-50 px-5 py-3.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-3 font-mono text-xs text-zinc-500">developer.ts</span>
                </div>
                <pre className="overflow-x-auto bg-white p-6 font-mono text-[13px] leading-7 text-zinc-800">
                  <code>
                    <span className="text-zinc-500">const</span> <span className="text-black font-bold">developer</span> <span className="text-zinc-500">= {"{"}</span>{"\n"}
                    {"  "}name: <span className="text-black">&apos;{profile.name}&apos;</span>,{"\n"}
                    {"  "}year: <span className="text-black">&apos;4th Year B.Tech&apos;</span>,{"\n"}
                    {"  "}stack: [<span className="text-black">&apos;Next.js&apos;</span>, <span className="text-black">&apos;TS&apos;</span>, <span className="text-black">&apos;Node&apos;</span>],{"\n"}
                    {"  "}coffee: <span className="text-zinc-500">true</span>,{"\n"}
                    {"  "}hireable: <span className="text-zinc-500">function</span>() {"{"}{"\n"}
                    {"    "}<span className="text-zinc-500">return</span> <span className="text-black font-bold">this</span>.passion{"\n"}
                    {"      "}&& <span className="text-black font-bold">this</span>.skills.length {">"} <span className="text-black">10</span>;{"\n"}
                    {"  "}{"}"}{"\n"}
                    <span className="text-zinc-500">{"}"}</span>;
                  </code>
                </pre>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-black shadow-xl">
              <MapPin size={16} /> {profile.location}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

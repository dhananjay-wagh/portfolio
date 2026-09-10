"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative mx-auto max-w-6xl bg-white px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something great"
        sub="Actively looking for SDE / full-stack roles and internships for 2026. My inbox is always open."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl bg-black p-8 text-white">
            <div>
              <h3 className="text-2xl font-bold">
                Have an opportunity, or just want to chat?
              </h3>
              <p className="mt-3 text-zinc-400">
                I reply within 24 hours. Fastest via email — or find me on these platforms.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-mono text-sm transition hover:bg-white hover:text-black"
              >
                <Mail size={16} /> {profile.email}
              </a>
            </div>
            <div className="mt-8 flex gap-3">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/25 p-3.5 text-zinc-300 transition hover:scale-110 hover:bg-white hover:text-black">
                <GithubIcon size={19} />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/25 p-3.5 text-zinc-300 transition hover:scale-110 hover:bg-white hover:text-black">
                <LinkedinIcon size={19} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Your name"
                className="rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10"
              />
              <input
                required
                type="email"
                placeholder="Your email"
                className="rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10"
              />
            </div>
            <input
              placeholder="Subject (e.g. Internship opportunity)"
              className="mt-4 w-full rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10"
            />
            <textarea
              required
              rows={5}
              placeholder="Tell me about your project, role or idea…"
              className="mt-4 w-full resize-none rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-black py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-zinc-800"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={17} /> Message noted! I&apos;ll reply soon.
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </motion.button>
            <p className="mt-3 text-center font-mono text-[11px] text-zinc-400">
              Demo form — wire it to Resend / Formspree to receive emails.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

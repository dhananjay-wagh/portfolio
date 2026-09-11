"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, CheckCircle2, TriangleAlert, LoaderCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sendError, setSendError] = useState<null | "offline" | "blocked">(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setSendError(null);
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeFormId}`, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      e.currentTarget.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      // The request never reached Formspree from this browser. Most common
      // cause is an ad-blocker / Brave Shields / strict tracking protection
      // blocking formspree.io — the endpoint itself is healthy.
      setStatus("idle");
      setSendError(typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "blocked");
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something great"
        sub="Actively looking for SDE / full-stack roles and internships for 2026. My inbox is always open."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl bg-zinc-800 p-8 text-white dark:border dark:border-white/10 dark:bg-zinc-900">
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
              <a href={profile.socials.twitter} target="_blank" rel="noreferrer" aria-label="X" className="rounded-full border border-white/25 p-3.5 text-zinc-300 transition hover:scale-110 hover:bg-white hover:text-black">
                <XIcon size={19} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="name"
                placeholder="Your name"
                className="rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:ring-white/20"
              />
              <input
                required
                name="email"
                type="email"
                placeholder="Your email"
                className="rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:ring-white/20"
              />
            </div>
            <input
              name="_subject"
              placeholder="Subject (e.g. Internship opportunity)"
              className="mt-4 w-full rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:ring-white/20"
            />
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell me about your project, role or idea…"
              className="mt-4 w-full resize-none rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:ring-white/20"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status === "sending"}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-black py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-zinc-800 disabled:cursor-wait disabled:opacity-70 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" /> Sending…
                </>
              ) : status === "sent" ? (
                <>
                  <CheckCircle2 size={17} /> Message sent! I&apos;ll reply soon.
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </motion.button>
            {sendError === "offline" && (
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm text-red-600 dark:text-red-400">
                <TriangleAlert size={15} /> You appear to be offline — reconnect and try again.
              </p>
            )}
            {sendError === "blocked" && (
              <p className="mt-3 text-center text-sm leading-relaxed text-red-600 dark:text-red-400">
                <TriangleAlert size={15} className="mr-1.5 inline" />
                Your browser or ad-blocker stopped the submission. Try disabling it for this
                site, or{" "}
                <a href={`mailto:${profile.email}`} className="font-semibold underline">
                  email me directly
                </a>
                .
              </p>
            )}
            <p className="mt-3 text-center font-mono text-[11px] text-zinc-400">
              Messages go straight to my inbox via Formspree.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

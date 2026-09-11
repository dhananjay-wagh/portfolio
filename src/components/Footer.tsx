import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
        <p className="font-mono text-sm text-zinc-500">
          <span className="font-bold text-black dark:text-white">&lt;{profile.firstName.toLowerCase()} /&gt;</span>
          {"  "}© {new Date().getFullYear()} · Built with Next.js, Tailwind & Framer Motion
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm text-zinc-700 shadow-sm transition hover:scale-105 hover:bg-black hover:text-white dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-white dark:hover:text-black"
        >
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

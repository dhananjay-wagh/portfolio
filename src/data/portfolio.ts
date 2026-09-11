export const profile = {
  name: "Dhananjay Wagh",
  firstName: "Dhananjay",
  role: "B.Tech CSE '27 · Full-Stack Developer",
  tagline: "Final-year Computer Science undergrad building fast, accessible web apps — from distributed backends to pixel-perfect frontends.",
  location: "Nanded, India",
  email: "idhananjaywagh@gmail.com",
  resumeUrl: "#",
  // Paste your Formspree form ID here (formspree.io → New Form → copy the ID
  // from the endpoint https://formspree.io/f/YOUR_ID)
  formspreeFormId: "xkjnyzro",
  socials: {
    github: "https://github.com/dhananjay-wagh",
    linkedin: "https://www.linkedin.com/in/dhananjay--wagh",
    twitter: "https://x.com/dhananjay_404",
    leetcode: "https://leetcode.com",
  },
};

export const typingRoles = [
  "Full-Stack Developer",
  "Next.js Enthusiast",
  "Open Source Contributor",
  "DSA Problem Solver",
  "Cloud Explorer",
];

export const stats = [
  { value: "7", label: "CGPA" },
  { value: "15+", label: "Projects" },
  { value: "500+", label: "DSA Problems" },
  { value: "3", label: "Internships" },
];

export const skills = {
  languages: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"],
  frontend: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Redux", "Shadcn UI"],
  backend: ["Node.js", "Express", "FastAPI", "Django", "PostgreSQL", "MongoDB", "Redis", "Prisma"],
  tools: ["Docker", "AWS", "Git & GitHub", "Vercel", "Postman", "Linux"],
};

export const projects = [
  {
    title: "AI PR Reviewer — Automated Code Review",
    description:
      "FastAPI webhook service that reviews PR diffs with Groq (llama-3.3-70b), posts inline comments, verifies webhook signatures and auto-labels PRs approved / needs-changes. Includes pytest coverage.",
    tags: ["Python", "FastAPI", "Groq", "GitHub API", "Render"],
    github: "https://github.com/dhananjay-wagh/ai-pr-reviewer",
    demo: "https://ai-pr-reviewer-18ai.onrender.com/",
    gradient: "from-black to-zinc-700",
    icon: "code",
  },
  {
    title: "MediQueue — Smart Hospital Queue",
    description:
      "Token & appointment system for OPDs with SMS alerts, admin analytics and load prediction. Piloted with 2 clinics, cutting wait times by 35%.",
    tags: ["React", "Node.js", "MongoDB", "Twilio", "Chart.js"],
    github: "https://github.com",
    demo: "#",
    gradient: "from-zinc-800 to-black",
    icon: "hospital",
  },
  {
    title: "StockSense — AI Market Insights",
    description:
      "LSTM-based stock forecasting dashboard with sentiment analysis on financial news. 72% directional accuracy on NIFTY-50 backtests.",
    tags: ["Python", "FastAPI", "Next.js", "TensorFlow", "Pinecone"],
    github: "https://github.com",
    demo: "#",
    gradient: "from-black to-zinc-600",
    icon: "chart",
  },
  {
    title: "CampusKart — College Marketplace",
    description:
      "Buy/sell marketplace for students with auth, chat, image uploads and Razorpay integration. 800+ listings in first month on campus.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary", "Razorpay"],
    github: "https://github.com",
    demo: "#",
    gradient: "from-zinc-900 to-zinc-500",
    icon: "cart",
  },
];

export const experience = [
  {
    role: "Full-Stack Developer Intern",
    company: "ZyloTech, Bengaluru",
    period: "May 2025 — Jul 2025",
    points: [
      "Shipped payments dashboard in Next.js + tRPC used by 2k+ merchants",
      "Cut API p95 latency 40% by adding Redis caching + query batching",
      "Wrote CI pipelines with GitHub Actions + Docker, zero-downtime deploys",
    ],
  },
  {
    role: "Web Dev Lead — GDSC",
    company: "College Developer Club",
    period: "Aug 2024 — Present",
    points: [
      "Lead 25-member team; ran 8 workshops on React, Git & GenAI",
      "Built club site (Next.js) — 10k+ monthly visits, 95+ Lighthouse",
      "Mentored 40 juniors for Smart India Hackathon (2 teams in finals)",
    ],
  },
  {
    role: "Backend Intern",
    company: "Freelance / Open Source",
    period: "Dec 2024 — Mar 2025",
    points: [
      "Contributed to 5 OSS repos; 30+ merged PRs in Supabase & Hoppscotch",
      "Built REST + GraphQL APIs for 3 early-stage startups",
    ],
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  college: "Matoshri Pratishthan Group of Institutions, Nanded",
  period: "2023 — 2027",
  cgpa: "7 / 10",
  coursework: ["DSA", "OS", "DBMS", "CN", "ML", "System Design"],
};

export const achievements = [
  "Finalist — Smart India Hackathon 2024 (Top 5 / 300 teams)",
  "Knight — LeetCode (Top 5%, 1900+ rating)",
  "Hacktoberfest 2024 & GSSoC Contributor",
  "AWS Cloud Practitioner Certified",
];

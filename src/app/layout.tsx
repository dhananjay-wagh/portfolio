import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dhananjay Wagh — Full-Stack Developer | B.Tech CSE '26",
  description:
    "Portfolio of Dhananjay Wagh, final-year B.Tech Computer Science student building full-stack apps with Next.js, TypeScript and cloud.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-zinc-950 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

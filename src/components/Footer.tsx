"use client";

import { Heart, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <h3 className="text-xl font-semibold text-white">
            Vinit Patel
          </h3>

          <p className="mt-2 text-zinc-400">
            React Native Developer • Full Stack Developer
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/vinit315"
            target="_blank"
            className="transition hover:text-indigo-400"
          >
            <FaGithub size={24} />
          </a>

          <a
            href="https://www.linkedin.com/in/vinit-patel-484337260/"
            target="_blank"
            className="transition hover:text-indigo-400"
          >
            <FaLinkedin size={24} />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 transition hover:border-indigo-500"
          >
            Resume
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl items-center justify-center border-t border-white/10 pt-6 text-sm text-zinc-500">
        Built with Next.js, Tailwind CSS & Framer Motion
        <Heart className="mx-2 h-4 w-4 fill-red-500 text-red-500" />
        © {new Date().getFullYear()}
      </div>
    </footer>
  )
}
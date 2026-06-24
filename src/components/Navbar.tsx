"use client";

import Link from "next/link";

const links = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-5 z-50 flex justify-center px-6">
      <nav className="flex w-full max-w-6xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-xl">
        {/* Logo */}
        <Link href="#home">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-bold">
            VP
          </div>
        </Link>

        {/* Links */}
        <div className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-300 transition hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Resume */}
        <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:scale-105">
            <a target="_blank" href="/resume.pdf">
              Resume ↗
                </a>
        </button>
      </nav>
    </header>
  );
}
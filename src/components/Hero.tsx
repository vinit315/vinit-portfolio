"use client";

import HeroTerminal from "./HeroTerminal";


export default function Hero() {
  return (
    <section
  id="home"
  className="relative flex min-h-screen items-center overflow-hidden pt-32 lg:pt-26"
>
      <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[150px]" />
      <div className="absolute -right-32 top-1/2 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[170px]" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left */}

        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
    Available for opportunities
</div>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Vinit Patel
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-zinc-300 md:text-4xl">
            React Native Developer
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            Building high-performance mobile apps and modern full-stack web
            applications using React Native, Next.js, TypeScript and Node.js.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-xl bg-indigo-600 px-6 py-3 font-medium transition hover:bg-indigo-500">
                <a target="_blank" href="/resume.pdf">
              Resume
                </a>
            </button>

            <button className="rounded-xl border border-zinc-700 px-6 py-3 transition hover:border-zinc-500">
                <a target="_blank" href="https://github.com/vinit315">
              GitHub
                </a>
            </button>

            <button className="rounded-xl border border-zinc-700 px-6 py-3 transition hover:border-zinc-500">
                <a target="_blank" href="https://www.linkedin.com/in/vinit-patel-484337260/">
              LinkedIn
                </a>
            </button>
          </div>
        </div>

        {/* Right */}

        {/* Right */}

{/* Right */}

<div className="relative flex justify-center lg:justify-end">
    <HeroTerminal />
</div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const lines = [
  "> whoami",
  "Vinit Patel",
  "",
  "> role",
  "React Native & Full Stack Developer",
  "",
  "> stack",
  "React Native",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Supabase",
  "PostgreSQL",
  "",
  "> status",
  "Available for Work",
];

export default function HeroTerminal() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      whileHover={{
        rotateX: 4,
        rotateY: -4,
        scale: 1.02,
      }}
      className="relative w-full max-w-xl"
      style={{ perspective: 1200 }}
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-[32px] bg-indigo-500/10 blur-3xl" />

      {/* Terminal */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d1117] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-5 py-4">
          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>

          <span className="text-sm text-zinc-400">
            vinit@portfolio
          </span>

          <span className="text-zinc-500">bash</span>
        </div>

        {/* Body */}
        <div className="space-y-2 p-8 font-mono text-[15px] leading-7">
          {lines.map((line, index) => {
            const isCommand = line.startsWith(">");

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: -15,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                className={
                  isCommand
                    ? "text-emerald-400"
                    : "text-zinc-300"
                }
              >
                {line || <div className="h-3" />}
              </motion.div>
            );
          })}

          {/* Cursor */}
          <motion.div
            animate={{
              opacity: [1, 0, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
            className="mt-2 h-5 w-2 bg-emerald-400"
          />
        </div>
      </div>

      {/* Floating Tags */}

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute -left-6 top-12 hidden rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300 backdrop-blur lg:block"
      >
        React Native
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute -right-8 top-24 hidden rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 backdrop-blur lg:block"
      >
        Next.js
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute bottom-30 -left-8 hidden rounded-xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300 backdrop-blur lg:block"
      >
        TypeScript
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 5.5 }}
        className="absolute -right-6 bottom-12 hidden rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300 backdrop-blur lg:block"
      >
        PostgreSQL
      </motion.div>
    </motion.div>
  );
}
"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Smartphone,
  Triangle,
  Database,
  Server,
  GitBranch,
  Code2,
  BrainCircuit,
  Layers3,
  MonitorSmartphone,
} from "lucide-react";

const skills = [
  { name: "React Native", icon: Smartphone, color: "from-sky-500/20 to-cyan-500/20" },
  { name: "React.js", icon: Atom, color: "from-cyan-500/20 to-blue-500/20" },
  { name: "Next.js", icon: Triangle, color: "from-zinc-700/30 to-zinc-900/30" },
  { name: "TypeScript", icon: Code2, color: "from-blue-500/20 to-indigo-500/20" },
  { name: "Node.js", icon: Server, color: "from-green-500/20 to-emerald-500/20" },
  { name: "Supabase", icon: Database, color: "from-emerald-500/20 to-green-500/20" },
  { name: "PostgreSQL", icon: Database, color: "from-sky-500/20 to-blue-500/20" },
  { name: "Expo", icon: MonitorSmartphone, color: "from-zinc-700/20 to-zinc-900/20" },
  { name: "Redux", icon: Layers3, color: "from-violet-500/20 to-purple-500/20" },
  { name: "Git", icon: GitBranch, color: "from-orange-500/20 to-red-500/20" },
  { name: "GitHub", icon: GitBranch, color: "from-zinc-700/20 to-zinc-900/20" },
  { name: "Cursor AI", icon: BrainCircuit, color: "from-indigo-500/20 to-violet-500/20" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-5 py-24 sm:px-6 lg:px-8"
    >
      <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center"
        >
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-indigo-400 sm:text-sm">
            Tech Stack
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-6xl">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            Building performant applications across mobile, web and backend.
          </p>
        </motion.div>

        {/* Desktop */}

        <div className="mt-16 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * .05,
                }}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 transition duration-500 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="mb-6 inline-flex rounded-2xl bg-white/10 p-4">
                    <Icon className="h-8 w-8 text-indigo-400" />
                  </div>

                  <h3 className="text-xl font-semibold">
                    {skill.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    Modern development with {skill.name}.
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile */}

        <div className="mt-12 flex flex-wrap justify-center gap-3 sm:hidden">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                whileTap={{ scale: .95 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl"
              >
                <Icon className="h-4 w-4 text-indigo-400" />

                <span className="text-sm font-medium">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
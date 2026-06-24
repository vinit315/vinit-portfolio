"use client";

import { BriefcaseBusiness, Code2, Smartphone, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: BriefcaseBusiness,
    title: "11 Months",
    subtitle: "Experience",
  },
  {
    icon: Code2,
    title: "4+",
    subtitle: "Projects",
  },
  {
    icon: Smartphone,
    title: "Production",
    subtitle: "React Native Apps",
  },
  {
    icon: Rocket,
    title: "Full Stack",
    subtitle: "Next.js & Node.js",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 sm:px-6 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 left-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center lg:mb-16 lg:text-left"
        >
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-indigo-400 sm:text-sm">
            About Me
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl">
            Building products,
            <br className="hidden lg:block" />
            not just interfaces.
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">
              I'm a{" "}
              <span className="font-semibold text-white">
                React Native Developer
              </span>{" "}
              with experience building production-ready mobile applications and
              modern full-stack web applications.

              <br />
              <br />

              I enjoy transforming ideas into polished digital experiences
              using React Native, Next.js, TypeScript, Node.js, PostgreSQL and
              Supabase.

              <br />
              <br />

              I'm passionate about writing clean, scalable code, improving
              performance, and continuously learning new technologies to build
              better software.
            </p>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 sm:gap-5"
          >
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{
                    y: -6,
                    scale: 1.03,
                  }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all sm:rounded-3xl sm:p-7"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-indigo-500/10 p-3 sm:rounded-2xl">
                    <Icon className="h-5 w-5 text-indigo-400 sm:h-7 sm:w-7" />
                  </div>

                  <h3 className="text-xl font-bold sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400 sm:text-base">
                    {item.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
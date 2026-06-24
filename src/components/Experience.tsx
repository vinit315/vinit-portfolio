"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    company: "Tristate Technology",
    role: "React Native Developer",
    duration: "Jul 2025 – Dec 2025",
    type: "Full Time",
    points: [
      "Built and maintained production React Native applications.",
      "Improved application performance and fixed complex UI bugs.",
      "Integrated REST APIs and optimized navigation flows.",
      "Collaborated with designers and backend developers.",
    ],
  },
  {
    company: "Tristate Technology",
    role: "React Native Developer Intern",
    duration: "Jan 2025 – Jun 2025",
    type: "Internship",
    points: [
      "Developed reusable React Native components.",
      "Worked with Redux, Context API and REST APIs.",
      "Fixed UI issues across Android & iOS.",
      "Learned production development workflow and Git.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-6 py-28"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-indigo-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-400">
            Experience
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-6xl">
            Professional Journey
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            My journey as a React Native developer building scalable mobile
            applications and modern web solutions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                } items-start gap-10`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-5 top-10 z-20 h-5 w-5 rounded-full border-4 border-zinc-950 bg-indigo-500 md:left-1/2 md:-translate-x-1/2" />

                {/* Spacer */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -6,
                  }}
                  className="ml-14 w-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:ml-0 md:w-1/2"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-indigo-500/10 p-3">
                      <BriefcaseBusiness className="h-6 w-6 text-indigo-400" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold">
                        {exp.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Building2 size={16} />
                          {exp.company}
                        </span>

                        <span className="flex items-center gap-1">
                          <CalendarDays size={16} />
                          {exp.duration}
                        </span>

                        <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-indigo-300">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    {exp.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-400" />

                        <p className="text-zinc-400 leading-7">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
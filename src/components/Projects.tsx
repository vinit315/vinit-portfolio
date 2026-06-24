"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Smartphone,
  Globe,
} from "lucide-react";

const projects = [
  {
    title: "TDHS Charity Event App",
    type: "React Native",
    icon: Smartphone,
    description:
      "Production React Native application for managing charity events. Improved performance, fixed UI/UX issues and enhanced navigation flow.",
    tech: ["React Native", "TypeScript", "Redux", "REST API"],
    live: "https://play.google.com/store/apps/details?id=com.tdhs&pcampaignid=web_share",
    color: "from-sky-500 to-cyan-500",
  },
  {
    title: "ThreadRadar",
    type: "Full Stack SaaS",
    icon: Globe,
    description:
      "AI-powered Reddit lead generation platform with keyword tracking, email notifications, authentication and dashboard.",
    tech: ["Next.js", "Supabase", "TypeScript", "Tailwind"],
    live: "https://threadradar.vercel.app/",
    color: "from-violet-500 to-indigo-500",
  },
  {
    title: "Applicant Tracking System",
    type: "Full Stack",
    icon: Globe,
    description:
      "Modern ATS platform with authentication, dashboard, job tracking and PostgreSQL database.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind"],
    live: "#",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Favourite Bags",
    type: "Business Website",
    icon: Globe,
    description:
      "Responsive catalogue website with admin panel, Supabase integration and modern UI.",
    tech: ["Next.js", "Supabase", "Tailwind", "TypeScript"],
    live: "https://favourite-bags.vercel.app/",
    color: "from-emerald-500 to-green-500",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 sm:px-6 lg:px-8"
    >
      <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-20"
        >
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-indigo-400 sm:text-sm">
            Portfolio
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-6xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            Some projects I've worked on ranging from production mobile
            applications to full-stack web platforms.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -6,
                }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                {/* Browser */}

                <div className="border-b border-white/10 bg-zinc-900 p-4">
                  <div className="mb-4 flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>

                  <div
                    className={`flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br sm:h-56 ${project.color}`}
                  >
                    <Icon className="h-20 w-20 text-white opacity-80 sm:h-24 sm:w-24" />
                  </div>
                </div>

                {/* Content */}

                <div className="p-5 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <h3 className="text-xl font-bold leading-tight sm:text-2xl">
                      {project.title}
                    </h3>

                    <span className="w-fit rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300 sm:px-4 sm:py-2 sm:text-sm">
                      {project.type}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-zinc-400 sm:mt-6 sm:text-base sm:leading-8">
                    {project.description}
                  </p>

                  {/* Tech */}

                  <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 sm:px-4 sm:py-2 sm:text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Button */}

                  <div className="mt-8">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium transition hover:bg-indigo-500 sm:w-fit"
                    >
                      Live Demo
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
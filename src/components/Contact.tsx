"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Download,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

export default function Contact() {
    const [copied, setCopied] = useState(false);
    // const email = "vinit7282@gmail.com";
    const email = process.env.NEXT_PUBLIC_EMAIL!;



    const handleContact = (e:any) => {
    e.preventDefault();
    // Fallback: Try to open mail app, but also copy to clipboard
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    window.location.href = `mailto:${email}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[180px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl"
        >
          <div className="p-10 md:p-16">
            <span className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-400">
              Contact
            </span>

            <h2 className="mt-5 text-4xl font-bold md:text-6xl">
              Let's Build Something Amazing.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              I'm currently open to React Native, React and Full Stack
              opportunities. If you have an exciting project or opportunity,
              let's connect.
            </p>

            {/* CTA Buttons */}

            <div className="mt-12 flex flex-wrap gap-4">
              <button
                onClick={handleContact}
                className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-indigo-500 cursor-pointer"
              >
                <Mail size={20} />
                {copied ? "Email Copied!" : "Email Me"}
                <ArrowRight size={18} />
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 transition-all duration-300 hover:border-indigo-500"
              >
                <Download size={20} />
                Resume
              </a>
            </div>

            {/* Socials */}

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              <a
                href="https://github.com/vinit315"
                target="_blank"
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500"
              >
                <FaGithub className="mb-5 text-indigo-400" size={32} />

                <h3 className="text-xl font-semibold">
                  GitHub
                </h3>

                <p className="mt-2 text-zinc-400">
                  View my repositories and open-source work.
                </p>
              </a>

              <a
                href="https://www.linkedin.com/in/vinit-patel-484337260/"
                target="_blank"
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500"
              >
                <FaLinkedin className="mb-5 text-indigo-400" size={32} />

                <h3 className="text-xl font-semibold">
                  LinkedIn
                </h3>

                <p className="mt-2 text-zinc-400">
                  Let's connect professionally.
                </p>
              </a>

              <button
                onClick={handleContact}
                className="text-left group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 cursor-pointer"
              >
                <Mail className="mb-5 text-indigo-400" size={32} />
                <h3 className="text-xl font-semibold">
                  {copied ? "Copied!" : "Email"}
                </h3>
                <p className="mt-2 text-zinc-400">
                  {copied ? "Address saved to your clipboard." : "Reach out anytime for collaborations."}
                </p>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
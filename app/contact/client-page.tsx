"use client";

import {
  ArrowLeft,
  Download,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { VoidFrame } from "@/app/_components/ui-primitives";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "#",
    description: "Professional network",
  },
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/iori205",
    description: "Code and projects",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:sodoo53@gmail.com",
    description: "Direct contact",
  },
];

export default function ClientInfoPage() {
  return (
    <div className="min-h-screen page-top pb-nav">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
        }}
        className="void-shell space-y-[var(--section-gap)]"
      >
        <motion.div variants={fadeInUp}>
          <Link
            href="/"
            className="void-link mb-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
          <p className="void-eyebrow text-[10px]">Get in touch</p>
          <h1 className="section-title mt-3">Connect</h1>
          <p className="void-copy mt-4 max-w-lg text-[15px]">
            Find me on social media or download my resume.
          </p>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <VoidFrame className="void-card border-0 bg-transparent px-6 py-6 md:px-8 md:py-8">
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[var(--void-border)] bg-white/[0.04]">
                <Download className="h-6 w-6 text-[var(--void-accent)]" />
              </div>
              <div className="flex-1 space-y-2">
                <h2 className="font-mono text-lg font-bold uppercase tracking-[0.06em] text-white">
                  Download resume
                </h2>
                <p className="void-copy text-sm">
                  Experience, projects, and technical skills overview.
                </p>
              </div>
              <a href="/Sodbilegt.pdf" download="Sodbilegt.pdf" className="void-btn">
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </VoidFrame>
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-4">
          <h2 className="void-eyebrow text-[10px]">Follow me</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="void-card group flex items-center gap-4 border-white/[0.08] bg-transparent p-5 transition-colors hover:border-white/[0.18]"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-[var(--void-border)] bg-black/30">
                  <social.icon className="h-5 w-5 text-zinc-400 transition-colors group-hover:text-[var(--void-accent)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-mono text-sm uppercase tracking-[0.12em] text-white">
                    {social.name}
                  </h3>
                  <p className="void-copy text-xs">{social.description}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:text-white" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <VoidFrame className="bg-black px-6 py-8 text-center md:px-8">
            <h2 className="section-title text-[clamp(1.5rem,4vw,2rem)]">
              Work together
            </h2>
            <p className="void-copy mx-auto mt-3 max-w-lg text-sm">
              Open to opportunities where I can build real-world products and
              grow as a full-stack developer.
            </p>
            <a
              href="mailto:sodoo53@gmail.com"
              className="void-btn-outline mt-6 inline-flex"
            >
              <Mail className="h-4 w-4" />
              sodoo53@gmail.com
            </a>
          </VoidFrame>
        </motion.div>
      </motion.div>
    </div>
  );
}

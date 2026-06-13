"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader, SectionShell } from "./ui-primitives";

const projects = [
  {
    title: "Supermoon Capital",
    description: "Website for Supermoon Capital, a sleep-focused venture fund.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    domainTags: ["Venture capital", "Wellness"],
    techTags: ["Next.js", "Tailwind"],
    link: "#",
  },
  {
    title: "Balerion AI",
    description: "Silicon Valley AI Startup for Mortgage Lending",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    domainTags: ["AI", "Software"],
    techTags: ["React", "Node.js"],
    link: "#",
  },
  {
    title: "Liveflow",
    description: "Financial operating system for modern startups.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop",
    domainTags: ["SaaS", "Finance"],
    techTags: ["TypeScript", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Noise Studio",
    description: "Creative studio focused on film and visual effects.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
    domainTags: ["Film", "Visual FX"],
    techTags: ["React", "WebGL"],
    link: "#",
  },
  {
    title: "Immutable",
    description: "Web3 gaming platform for NFT marketplace.",
    image:
      "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&h=500&fit=crop",
    domainTags: ["Gaming", "Web3"],
    techTags: ["Next.js", "GraphQL"],
    link: "#",
  },
  {
    title: "Honey",
    description: "Smart savings app for everyday purchases.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    domainTags: ["Mobile app", "AI"],
    techTags: ["React Native", "Node.js"],
    link: "#",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

export function FeaturedProjectsSection() {
  return (
    <SectionShell id="projects" variant="wide">
      <SectionHeader
        eyebrow="Selected work"
        title="Selected Projects"
        meta={`(${projects.length})`}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden pb-6"
      >
        {projects.map((project) => (
          <motion.a
            key={project.title}
            href={project.link}
            variants={itemVariants}
            className="void-project-card group relative min-w-[85vw] snap-center overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0A0A0A] md:min-w-[520px] xl:min-w-[620px]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            </div>

            <div className="p-7 md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="flex gap-10">
                  <div>
                    <span className="void-eyebrow mb-2 block text-[10px]">
                      Project
                    </span>
                    <h3 className="text-2xl font-medium tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>
                  <div className="hidden md:block">
                    <span className="void-eyebrow mb-2 block text-[10px]">
                      About
                    </span>
                    <p className="void-copy max-w-[240px] text-sm">
                      {project.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.domainTags.map((tag) => (
                    <span key={tag} className="void-tag-domain">
                      {tag}
                    </span>
                  ))}
                  {project.techTags.map((tag) => (
                    <span key={tag} className="void-tag-tech">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
        className="mt-[var(--header-mb)] flex justify-center"
      >
        <Link href="/projects" className="void-btn-outline group">
          View all projects
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </motion.div>
    </SectionShell>
  );
}

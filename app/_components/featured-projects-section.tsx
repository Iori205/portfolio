"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader, SectionShell } from "./ui-primitives";

const projects = [
  {
    title: "Supermoon Capital",
    description: "Website for Supermoon Capital, a sleep-focused venture fund.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    tags: ["VENTURE CAPITAL", "WELLNESS"],
    link: "#",
  },
  {
    title: "Balerion AI",
    description: "Silicon Valley AI Startup for Mortgage Lending",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["AI", "SOFTWARE"],
    link: "#",
  },
  {
    title: "Liveflow",
    description: "Financial operating system for modern startups.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop",
    tags: ["SAAS", "FINANCE"],
    link: "#",
  },
  {
    title: "Noise Studio",
    description: "Creative studio focused on film and visual effects.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
    tags: ["FILM", "VISUAL FX"],
    link: "#",
  },
  {
    title: "Immutable",
    description: "Web3 gaming platform for NFT marketplace.",
    image:
      "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&h=500&fit=crop",
    tags: ["GAMING", "WEB3"],
    link: "#",
  },
  {
    title: "Honey",
    description: "Smart savings app for everyday purchases.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    tags: ["MOBILE APP", "AI"],
    link: "#",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

function ViewToggle({
  viewMode,
  setViewMode,
}: {
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
}) {
  return (
    <div className="flex items-center rounded-full border border-[var(--void-border)] p-1">
      <button
        type="button"
        onClick={() => setViewMode("grid")}
        className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
          viewMode === "grid"
            ? "bg-white text-black"
            : "text-[var(--void-text-subtle)] hover:text-white"
        }`}
      >
        <LayoutGrid className="h-4 w-4" />
        Grid
      </button>
      <button
        type="button"
        onClick={() => setViewMode("list")}
        className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
          viewMode === "list"
            ? "bg-white text-black"
            : "text-[var(--void-text-subtle)] hover:text-white"
        }`}
      >
        <List className="h-4 w-4" />
        List
      </button>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <SectionShell id="projects" variant="wide">
      <SectionHeader
        eyebrow="Selected work"
        title="Selected Projects"
        meta={`(${projects.length})`}
        trailing={<ViewToggle viewMode={viewMode} setViewMode={setViewMode} />}
      />

      {viewMode === "grid" && (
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
              className="group relative min-w-[85vw] snap-center overflow-hidden rounded-[24px] bg-[#0A0A0A] transition-all duration-500 hover:-translate-y-1 md:min-w-[520px] xl:min-w-[620px]"
              whileHover={{
                boxShadow: "0 25px 80px rgba(0,0,0,0.45)",
              }}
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
                    {project.tags.map((tag) => (
                      <span key={tag} className="void-tag rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      )}

      {viewMode === "list" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col"
        >
          {projects.map((project, index) => {
            const isHovered = hoveredItem === project.title;
            return (
              <motion.a
                key={project.title}
                href={project.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="border-t border-[var(--void-border)] first:border-t-0"
                onMouseEnter={() => setHoveredItem(project.title)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="group flex items-center justify-between py-6">
                  <div className="w-48 shrink-0">
                    <h3
                      className={`text-lg font-medium transition-colors duration-200 ${
                        isHovered
                          ? "text-white"
                          : "text-[var(--void-text-subtle)] group-hover:text-white"
                      }`}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <div className="hidden flex-1 px-8 md:block">
                    <p
                      className={`text-sm transition-all duration-200 ${
                        isHovered
                          ? "void-copy opacity-100"
                          : "text-transparent opacity-0"
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>
                  <div className="mr-8 flex shrink-0 gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`void-tag rounded-full transition-colors duration-200 ${
                          isHovered ? "text-white" : "text-[var(--void-text-subtle)]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="relative mr-6 hidden h-28 w-48 shrink-0 lg:block">
                    <div
                      className={`absolute inset-0 overflow-hidden rounded-lg transition-all duration-300 ${
                        isHovered
                          ? "scale-100 opacity-100"
                          : "scale-95 opacity-0"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-200 ${
                      isHovered
                        ? "text-white opacity-100"
                        : "text-[var(--void-text-subtle)] opacity-0"
                    }`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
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

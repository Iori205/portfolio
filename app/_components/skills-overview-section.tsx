"use client";

import {
  ArrowUpRight,
  Braces,
  Database,
  Layers3,
  Server,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
} from "react-icons/si";
import {
  SectionHeader,
  SectionShell,
  StatusEyebrow,
  VoidFrame,
} from "./ui-primitives";

const stackHighlights = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
];

const skillGroups = [
  {
    title: "Interface",
    icon: Layers3,
    description:
      "Responsive product interfaces with React, Next.js, Tailwind CSS, and motion details that support the workflow.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    description:
      "API-first systems with authentication, role-based access, validation, and service logic built around real product needs.",
    items: ["Node.js", "Express", "REST API", "GraphQL"],
  },
  {
    title: "Data",
    icon: Database,
    description:
      "Practical database work across relational and document storage, with attention to schema shape and query behavior.",
    items: ["PostgreSQL", "MongoDB", "Prisma", "Drizzle"],
  },
  {
    title: "Delivery",
    icon: Wrench,
    description:
      "Shipping habits around Git, deployment, testing, and small automation that keep projects easier to maintain.",
    items: ["GitHub", "Vercel", "Cypress", "Jest"],
  },
];

export function SkillsOverviewSection() {
  return (
    <SectionShell id="skills" variant="wide">
      <SectionHeader
        eyebrow="Capabilities"
        title="Tech Stack"
        description="A focused set of tools I use to turn product ideas into working full-stack systems."
        trailing={
          <Link href="/skills" className="void-btn-outline group">
            See full stack
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        }
      />

      <VoidFrame className="overflow-hidden bg-black/35">
        <div className="grid border-b border-[var(--void-border)] md:grid-cols-[1.05fr_1.6fr]">
          <div className="border-b border-[var(--void-border)] p-6 md:border-b-0 md:border-r md:p-8">
            <StatusEyebrow label="Current focus" />
            <h3 className="mt-5 font-mono text-[clamp(1.55rem,4vw,2.35rem)] font-bold uppercase leading-[0.95] text-white">
              Full-stack product engineering
            </h3>
            <p className="void-copy mt-4 max-w-md font-mono text-[14px]">
              I work across the interface, API, and database layer with a bias
              toward practical systems that are clear to use and easier to
              extend.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3">
            {stackHighlights.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="group flex min-h-[132px] flex-col justify-between border-b border-r border-[var(--void-border)] p-5 last:border-r-0 sm:[&:nth-child(3n)]:border-r-0 md:min-h-[150px]"
                >
                  <Icon className="text-[2rem] text-zinc-400 transition-colors group-hover:text-[var(--void-accent)]" />
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white">
                    {tech.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.title}
                className="border-b border-r border-[var(--void-border)] p-6 last:border-b-0 md:p-7 md:[&:nth-child(2n)]:border-r-0 md:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="void-eyebrow font-mono text-[10px] uppercase">
                      Skill area
                    </p>
                    <h3 className="mt-3 font-mono text-xl font-bold uppercase tracking-[0.02em] text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--void-border)] bg-white/[0.03]">
                    <Icon className="h-5 w-5 text-[var(--void-accent)]" />
                  </div>
                </div>
                <p className="void-copy mt-4 text-sm">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="void-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </VoidFrame>

      <div className="mt-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-text-subtle)]">
        <Braces className="h-4 w-4 text-[var(--void-accent)]" />
        Built around React, Next.js, Node.js, and data-driven product work
      </div>
    </SectionShell>
  );
}

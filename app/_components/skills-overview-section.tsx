"use client";

import Marquee from "react-fast-marquee";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
  SiFigma,
  SiGraphql,
  SiGit,
} from "react-icons/si";
import { SectionHeader, SectionShell } from "./ui-primitives";

const technologies = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: SiDocker },
  { name: "Figma", icon: SiFigma },
  { name: "GraphQL", icon: SiGraphql },
  { name: "Git", icon: SiGit },
];

export function SkillsOverviewSection() {
  return (
    <SectionShell
      id="skills"
      variant="fullBleed"
      className="relative overflow-hidden"
    >
      <div className="void-shell void-shell--wide">
        <SectionHeader eyebrow="Technologies" title="Tech Stack" />
      </div>

      <div
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#0c0c0d] to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#0c0c0d] to-transparent"
        aria-hidden
      />

      <Marquee speed={35} gradient={false} pauseOnHover>
        {technologies.map((tech) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className="group mx-3 flex h-[140px] w-[280px] items-center justify-between rounded-[28px] border border-[var(--void-border)] bg-[#0A0A0A] px-8 transition-all duration-500 hover:border-white/[0.12] hover:bg-[#101010]"
            >
              <div>
                <p className="text-2xl font-medium tracking-tight text-white">
                  {tech.name}
                </p>
                <p className="void-eyebrow mt-2 text-[11px]">Technology</p>
              </div>
              <Icon className="text-5xl text-zinc-300 transition-all duration-500 group-hover:scale-110 group-hover:text-white" />
            </div>
          );
        })}
      </Marquee>
    </SectionShell>
  );
}

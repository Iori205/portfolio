"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ScrambleText } from "./ScrambleText";
import { Github, LinkedinIcon, Mail } from "lucide-react";
import { SectionShell, StatusEyebrow, VoidFrame } from "./ui-primitives";

export function HeroSection() {
  return (
    <SectionShell
      id="hero"
      variant="narrow"
      className="!py-0 page-top"
      innerClassName="flex justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-[600px] max-w-full"
      >
        <div className=" w-[600px] mb-6 flex justify-between items-center">
          <StatusEyebrow label="AVAILABLE FOR WEB PROJECTS" />

          <div className="flex items-center gap-4">
            <Link
              href="https://linkedin.com"
              target="_blank"
              className="text-[var(--void-text-muted)] transition hover:text-[#00ffc6]"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={20} strokeWidth={1.7} />
            </Link>

            <Link
              href="mailto:sodoo53@gmail.com"
              target="_blank"
              className="text-[var(--void-text-muted)] transition hover:text-white"
              aria-label="Send email"
            >
              <Mail size={20} strokeWidth={1.7} />
            </Link>

            <Link
              href="https://github.com"
              target="_blank"
              className="text-[var(--void-text-muted)] transition hover:text-white"
              aria-label="GitHub profile"
            >
              <Github size={20} strokeWidth={1.7} />
            </Link>
          </div>
        </div>

        <VoidFrame className="box-border w-[600px] h-[280px] overflow-hidden p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="overflow-hidden">
              <Image
                src="/images/design-mode/my_face.png"
                alt="Baatar-Ochir Sodbilegt"
                width={80}
                height={80}
                priority
                className="h-[80px] w-[80px] object-cover grayscale contrast-110"
              />
            </div>

            <Link href="/contact" className="shrink-0 pt-5">
              <Button
                className="
                  void-btn
                  box-border
                  !h-[40px]
                  !min-h-[40px]
                  !w-[109px]
                  !min-w-[109px]
                  !px-0
                  text-[11px]
                  tracking-[0.18em]
                  uppercase
                "
              >
                <ScrambleText text="Get In Touch" className="font-mono" />
              </Button>
            </Link>
          </div>

          <h1
            className="
              mt-8
              font-mono
              text-[28px]
              font-bold
              leading-[0.95]
              tracking-[-0.03em]
              text-white
            "
          >
            Full-stack developer
          </h1>

          <p
            className="
              mt-4
              font-mono
              text-[13px]
              leading-[1.55]
              tracking-[-0.01em]
              text-[#9a9a9a]
            "
          >
            I&apos;m Baatar-Ochir Sodbilegt, a developer focused on React,
            Next.js, backend APIs, and responsive interfaces that feel sharp
            from first click to final deploy.
          </p>
        </VoidFrame>
      </motion.div>
    </SectionShell>
  );
}

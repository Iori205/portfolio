"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import Link from "next/link";
import { ScrambleText } from "./ScrambleText";

export function HomeFooter() {
  return (
    <footer className="void-shell flex flex-col items-start justify-between gap-7 border-t border-[var(--void-border)] pt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 md:flex-row md:items-center">
      <div>
        <p className="text-zinc-300">Baatar-Ochir Sodbilegt</p>
        <p className="mt-2 text-[var(--void-text-subtle)]">
          Full-stack developer / Ulaanbaatar
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText("sodoo53@gmail.com")}
          className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-[var(--void-accent)]"
        >
          <Copy className="h-3.5 w-3.5" />
          <ScrambleText text="Copy Email" />
        </button>
        <Link
          href="/Sodbilegt.pdf"
          target="_blank"
          className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-white"
        >
          Resume
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </footer>
  );
}

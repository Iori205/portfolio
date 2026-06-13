"use client";

import { Copy } from "lucide-react";
import { ScrambleText } from "./ScrambleText";

export function HomeFooter() {
  return (
    <footer className="void-shell flex flex-col items-start justify-between gap-7 border-t border-[var(--void-border)] pt-7 text-xs uppercase tracking-[0.16em] text-zinc-500 md:flex-row md:items-center">
      <p>Baatar-Ochir Sodbilegt / Full-stack developer</p>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText("sodoo53@gmail.com")}
          className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-lime-400"
        >
          {/* <Copy className="h-3.5 w-3.5" />
          <ScrambleText text="Copy Email" /> */}
        </button>
        <span>Ulaanbaatar</span>
      </div>
    </footer>
  );
}

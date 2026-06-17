"use client";

import type React from "react";
import { sendEmail } from "@/app/actions/send-email";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ScrambleText } from "./ScrambleText";
import { SectionShell, StatusEyebrow, VoidFrame } from "./ui-primitives";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const result = await sendEmail(formData);

      if (result.success) {
        setStatusMessage("Message sent. I will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatusMessage("Something went wrong. Please email me directly.");
      }
    } catch (error) {
      console.error(error);
      setStatusMessage("Something went wrong. Please email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionShell id="contact" variant="default">
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <StatusEyebrow label="Let's collaborate" />
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText("sodoo53@gmail.com")}
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-text-subtle)] transition-colors hover:text-[#00ffc6]"
        >
          <Copy className="h-3.5 w-3.5" />
          <ScrambleText text="Copy Email" />
        </button>
      </div>

      <VoidFrame className="bg-black px-7 py-7 md:px-8 md:py-8">
        <div className="mb-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 className="section-title text-[clamp(2rem,5vw,2.625rem)]">
              Let&apos;s Build
            </h2>
            <p className="void-copy mt-3 max-w-[440px] font-mono text-[14px] leading-[1.6]">
              Send a project idea, internship opportunity, freelance brief, or
              a product problem that needs a careful developer.
            </p>
          </div>

          <div className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-text-subtle)]">
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[var(--void-accent)]" />
              Full-stack web
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[var(--void-accent)]" />
              Backend APIs
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="YOUR NAME"
              className="h-11 w-full border border-[var(--void-border)] bg-transparent px-4 font-mono text-[13px] uppercase text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#00ffc6]"
            />
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="YOUR EMAIL"
              className="h-11 w-full border border-[var(--void-border)] bg-transparent px-4 font-mono text-[13px] uppercase text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#00ffc6]"
            />
          </div>

          <textarea
            required
            rows={6}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="YOUR MESSAGE"
            className="w-full resize-none border border-[var(--void-border)] bg-transparent px-4 py-3 font-mono text-[13px] uppercase leading-[1.7] text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#00ffc6]"
          />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" disabled={isSubmitting} className="void-btn">
              <ScrambleText
                text={isSubmitting ? "SENDING..." : "SEND MESSAGE"}
              />
            </Button>

            <Link
              href="/contact"
              className="void-link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]"
            >
              More contact options
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {statusMessage ? (
            <p className="flex items-center gap-2 border border-[var(--void-border)] bg-white/[0.03] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-300">
              <Mail className="h-4 w-4 text-[var(--void-accent)]" />
              {statusMessage}
            </p>
          ) : null}
        </form>
      </VoidFrame>
    </SectionShell>
  );
}

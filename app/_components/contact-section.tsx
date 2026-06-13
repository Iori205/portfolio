"use client";

import type React from "react";
import { sendEmail } from "@/app/actions/send-email";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { ScrambleText } from "./ScrambleText";
import { SectionShell, StatusEyebrow, VoidFrame } from "./ui-primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await sendEmail(formData);

      if (result.success) {
        alert("Message sent successfully.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionShell id="contact" variant="default">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="mb-4 flex items-center justify-between">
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
        <div className="mb-8">
          <h2 className="section-title text-[clamp(2rem,5vw,2.625rem)]">
            Let&apos;s Build
          </h2>
          <p className="void-copy mt-3 max-w-[420px] font-mono text-[14px] leading-[1.6]">
            Send a project idea, internship opportunity, freelance brief, or a
            product problem that needs a careful developer.
          </p>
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

          <Button type="submit" disabled={isSubmitting} className="void-btn">
            <ScrambleText text={isSubmitting ? "SENDING..." : "SEND MESSAGE"} />
          </Button>
        </form>
      </VoidFrame>
      </motion.div>
    </SectionShell>
  );
}

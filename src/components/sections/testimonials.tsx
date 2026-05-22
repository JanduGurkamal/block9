"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { ComplianceStrip } from "@/components/trust/compliance-strip";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="section-divider mx-auto mb-32 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <RevealItem>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Testimonials
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Trusted by technical leaders
            </h2>
          </RevealItem>
        </SectionReveal>

        <SectionReveal
          className="mt-16 grid gap-6 md:grid-cols-3"
          stagger={0.1}
        >
          {testimonials.map((t) => (
            <RevealItem key={t.author}>
              <motion.blockquote
                whileHover={{ y: -4 }}
                className="gradient-border flex h-full flex-col rounded-2xl glass p-8"
              >
                <Quote className="h-8 w-8 text-indigo-500/30" />
                <p className="mt-6 flex-1 text-base leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-8 border-t border-border pt-6">
                  <cite className="not-italic">
                    <p className="font-semibold tracking-tight">{t.author}</p>
                    <p className="mt-1 text-sm text-muted">{t.role}</p>
                  </cite>
                </footer>
              </motion.blockquote>
            </RevealItem>
          ))}
        </SectionReveal>

        <div className="mx-auto mt-20 max-w-3xl border-t border-border pt-10">
          <ComplianceStrip variant="inline" className="flex flex-col items-center text-center sm:items-center" />
        </div>
      </div>
    </section>
  );
}

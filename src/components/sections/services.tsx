"use client";

import { motion } from "framer-motion";
import { ServicesCarousel } from "@/components/services/services-carousel";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.02] to-transparent" />

      <motion.div
        className="pointer-events-none absolute top-1/4 left-0 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <RevealItem>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-indigo-500">
              Capabilities
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Engineering disciplines,
              <br />
              <span className="gradient-text-accent">crafted in motion</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Scroll through our full-spectrum capabilities—each discipline
              visualized with living technical systems, not static icons.
            </p>
          </RevealItem>
        </SectionReveal>
      </div>

      <SectionReveal delay={0.15}>
        <RevealItem>
          <ServicesCarousel />
        </RevealItem>
      </SectionReveal>
    </section>
  );
}

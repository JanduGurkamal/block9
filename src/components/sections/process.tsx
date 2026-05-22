"use client";

import { motion } from "framer-motion";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section id="process" className="relative py-32">
      <div className="section-divider mx-auto mb-32 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <RevealItem>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-500">
              How we work
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              A process engineered for clarity
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 text-lg text-muted">
              Transparent phases, measurable outcomes, and zero black-box
              delivery.
            </p>
          </RevealItem>
        </SectionReveal>

        <div className="relative mt-20">
          <div className="absolute top-8 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          <SectionReveal
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.12}
          >
            {processSteps.map((step, i) => (
              <RevealItem key={step.step}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div className="mb-6 flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl glass font-mono text-sm font-semibold text-indigo-500 shadow-lg shadow-indigo-500/10">
                      {step.step}
                      <motion.div
                        className="absolute -inset-1 rounded-2xl border border-indigo-500/20"
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.5,
                        }}
                      />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </motion.div>
              </RevealItem>
            ))}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

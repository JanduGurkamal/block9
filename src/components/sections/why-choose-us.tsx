"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { whyChooseUs } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.03] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <SectionReveal>
            <RevealItem>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                Why Block9
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Built for teams who
                <br />
                <span className="gradient-text-accent">ship at scale</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                We&apos;re not another body shop. Block9 embeds senior
                engineers into your organization—designing systems that last,
                not slide decks that gather dust.
              </p>
            </RevealItem>
          </SectionReveal>

          <SectionReveal stagger={0.1}>
            <div className="space-y-4">
              {whyChooseUs.map((item) => (
                <RevealItem key={item.title}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="gradient-border group rounded-2xl glass p-6 transition-shadow hover:shadow-lg hover:shadow-indigo-500/5"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                        <Check className="h-4 w-4" strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 className="font-semibold tracking-tight">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </RevealItem>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

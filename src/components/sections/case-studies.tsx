"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { caseStudies } from "@/lib/data";

export function CaseStudies() {
  return (
    <section id="work" className="relative py-32">
      <div className="absolute inset-0 bg-foreground/[0.015] dark:bg-white/[0.02]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionReveal className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <RevealItem>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-indigo-500">
                Selected work
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Case studies that
                <br />
                speak in metrics
              </h2>
            </RevealItem>
          </div>
          <RevealItem>
            <motion.a
              href="#"
              whileHover={{ x: 4 }}
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              View all projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </RevealItem>
        </SectionReveal>

        <SectionReveal className="mt-16 grid gap-6 lg:grid-cols-3" stagger={0.1}>
          {caseStudies.map((study, i) => (
            <RevealItem key={study.client}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group gradient-border relative flex h-full flex-col overflow-hidden rounded-3xl glass"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-indigo-500/10 via-background to-cyan-500/10 p-8">
                  <div className="absolute inset-0 grid-overlay opacity-40" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-widest text-muted">
                        {study.industry}
                      </span>
                      <p className="mt-2 font-mono text-2xl font-semibold tracking-tight opacity-30">
                        0{i + 1}
                      </p>
                    </div>
                    <p className="font-mono text-sm font-medium text-indigo-500">
                      {study.metric}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <p className="text-xs font-medium text-muted">{study.client}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-indigo-500">
                    {study.title}
                  </h3>
                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-foreground/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </RevealItem>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}

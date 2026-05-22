"use client";

import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { metrics } from "@/lib/data";

export function Metrics() {
  return (
    <section id="metrics" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="gradient-border overflow-hidden rounded-3xl glass">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-cyan-500/5" />
          <div className="relative grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, i) => (
              <SectionReveal key={metric.label} delay={i * 0.05}>
                <RevealItem>
                  <div className="group bg-background/80 p-10 transition-colors hover:bg-background">
                    <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
                      <AnimatedCounter
                        value={metric.value}
                        suffix={metric.suffix}
                        prefix={metric.prefix}
                        decimals={metric.value % 1 !== 0 ? 1 : 0}
                      />
                    </p>
                    <p className="mt-3 text-sm text-muted">{metric.label}</p>
                  </div>
                </RevealItem>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

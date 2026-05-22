"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { BackgroundMesh } from "@/components/ui/background-mesh";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";

function FloatingCard({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.3]);

  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-24 lg:pt-40">
      <BackgroundMesh />
      <motion.div style={{ y, opacity }} className="relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionReveal className="flex flex-col items-center text-center">
            <RevealItem>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted"
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                <span>Engineering consultancy for ambitious teams</span>
                <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-600 dark:text-emerald-400">
                  Accepting Q3 engagements
                </span>
              </motion.div>
            </RevealItem>

            <RevealItem>
              <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                Build systems that
                <br />
                <span className="gradient-text-accent">define the future</span>
              </h1>
            </RevealItem>

            <RevealItem>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                We partner with enterprises and venture-backed startups to
                architect, ship, and scale software, AI, and connected
                infrastructure—with the polish of a product company and the
                rigor of an engineering firm.
              </p>
            </RevealItem>

            <RevealItem>
              <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
                <MagneticButton href="#contact" variant="primary">
                  Book a strategy call
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="#work" variant="secondary">
                  View case studies
                </MagneticButton>
              </div>
            </RevealItem>
          </SectionReveal>

          <div className="relative mx-auto mt-24 max-w-5xl">
            <FloatingCard
              delay={0.3}
              className="absolute -left-4 top-8 z-10 hidden lg:block"
            >
              <div className="glass gradient-border rounded-2xl px-4 py-3 shadow-xl shadow-black/5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Deploy status
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  ● Production healthy
                </p>
              </div>
            </FloatingCard>

            <FloatingCard
              delay={0.6}
              className="absolute -right-4 top-24 z-10 hidden lg:block"
            >
              <div className="glass gradient-border rounded-2xl px-4 py-3 shadow-xl shadow-black/5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  p99 latency
                </p>
                <p className="mt-1 font-mono text-sm font-semibold">18ms</p>
              </div>
            </FloatingCard>

            <motion.div
              initial={{ opacity: 0, y: 48, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="gradient-border relative overflow-hidden rounded-3xl glass shadow-2xl shadow-indigo-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5" />
              <div className="relative border-b border-border p-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-4 font-mono text-xs text-muted">
                    block9 — platform overview
                  </span>
                </div>
              </div>
              <div className="grid gap-px bg-border p-6 sm:grid-cols-3">
                {[
                  { label: "Services", value: "7", sub: "disciplines" },
                  { label: "Uptime", value: "99.97%", sub: "SLA" },
                  { label: "Teams", value: "240+", sub: "delivered" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-background/80 p-6 transition-colors hover:bg-background"
                  >
                    <p className="text-xs text-muted">{stat.label}</p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{stat.sub}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border p-6">
                <div className="flex h-32 items-end gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map(
                    (h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500/80 to-cyan-400/60"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          delay: 0.8 + i * 0.05,
                          duration: 0.6,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

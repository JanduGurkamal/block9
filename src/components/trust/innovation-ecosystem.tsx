"use client";

import { motion } from "framer-motion";
import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { ConnectionMesh } from "@/components/trust/connection-mesh";
import { EcosystemNode } from "@/components/trust/ecosystem-node";
import { affiliatedVentures } from "@/lib/data";

export function InnovationEcosystem() {
  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden border-t border-white/[0.05] bg-[#030306] py-24 text-white sm:py-28"
      aria-label="Innovation ecosystem"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[320px] w-[600px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <SectionReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <RevealItem>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-violet-400/70">
                Innovation ecosystem
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Connected ventures
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="mt-3 text-sm leading-relaxed text-white/40">
                A broader operational network of affiliated platforms and
                ventures extending Block9&apos;s engineering footprint.
              </p>
            </RevealItem>
          </div>
          <RevealItem>
            <motion.span
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/30"
              animate={{ opacity: [0.4, 0.75, 0.4] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400/80" />
              7 affiliated platforms
            </motion.span>
          </RevealItem>
        </SectionReveal>

        <div className="relative mt-14">
          <ConnectionMesh
            nodeCount={7}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          />
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {affiliatedVentures.map((venture, i) => (
              <EcosystemNode
                key={venture.id}
                name={venture.name}
                size="sm"
                delay={i * 0.05}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

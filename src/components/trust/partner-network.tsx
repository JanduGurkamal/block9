"use client";

import { RevealItem, SectionReveal } from "@/components/ui/section-reveal";
import { ConnectionMesh } from "@/components/trust/connection-mesh";
import { EcosystemNode } from "@/components/trust/ecosystem-node";
import { strategicPartners } from "@/lib/data";

const PARTNER_LAYOUT = [
  "lg:absolute lg:left-[4%] lg:top-[38%] lg:w-[160px]",
  "lg:absolute lg:left-[28%] lg:top-[12%] lg:w-[160px]",
  "lg:absolute lg:right-[28%] lg:top-[12%] lg:w-[160px]",
  "lg:absolute lg:right-[4%] lg:top-[38%] lg:w-[160px]",
];

export function PartnerNetwork() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-[#030306] py-24 text-white sm:py-32"
      aria-label="Trusted collaboration network"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59,130,246,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59,130,246,0.035) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 50%, black 10%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <SectionReveal className="max-w-2xl">
          <RevealItem>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-cyan-400/75">
              Strategic network
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
              Trusted collaboration{" "}
              <span className="gradient-text-accent">network</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/45 sm:text-base">
              Collaborating with specialized operators, technology partners, and
              growth-focused organizations across multiple industries.
            </p>
          </RevealItem>
        </SectionReveal>

        <div className="relative mt-16 lg:mt-20 lg:min-h-[300px]">
          <ConnectionMesh className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-60 lg:block" />

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
            {strategicPartners.map((partner, i) => (
              <EcosystemNode
                key={partner.id}
                name={partner.name}
                tag={partner.tag}
                delay={i * 0.08}
              />
            ))}
          </div>

          <div className="relative hidden lg:block lg:min-h-[300px]">
            {strategicPartners.map((partner, i) => (
              <EcosystemNode
                key={partner.id}
                name={partner.name}
                tag={partner.tag}
                delay={i * 0.08}
                className={PARTNER_LAYOUT[i]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

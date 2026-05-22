"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FooterInfrastructure } from "@/components/layout/footer-infrastructure";
import {
  accreditations,
  footerNavLinks,
  footerStatement,
  systemStatusIndicators,
  trustBadges,
} from "@/lib/data";
import { cn } from "@/lib/utils";

function StatusIndicator({
  label,
  state,
  delay = 0,
}: {
  label: string;
  state: "active" | "progress";
  delay?: number;
}) {
  const isActive = state === "active";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 backdrop-blur-md transition-colors duration-300 hover:border-cyan-500/25 hover:bg-white/[0.05]"
    >
      <span className="relative flex h-2 w-2">
        <motion.span
          className={cn(
            "absolute inset-0 rounded-full",
            isActive ? "bg-emerald-400" : "bg-amber-400"
          )}
          animate={isActive ? { opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] } : { opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        {isActive && (
          <motion.span
            className="absolute inset-0 rounded-full bg-emerald-400/40"
            animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        )}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 transition-colors group-hover:text-white/80">
        {label}
      </span>
    </motion.div>
  );
}

function VerificationModule({
  name,
  shortName,
  status,
  logo,
  accent,
  delay = 0,
}: {
  name: string;
  shortName: string;
  status: string;
  logo?: string;
  accent: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay }}
      className="group relative min-w-[140px] flex-1"
    >
      <div
        className="pointer-events-none absolute -inset-2 rounded-xl opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle, ${accent}22, transparent 70%)` }}
      />
      <div className="relative flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3.5 backdrop-blur-md transition-all duration-300 group-hover:border-white/[0.12]">
        {logo ? (
          <div className="flex h-7 items-center">
            <Image
              src={logo}
              alt={name}
              width={88}
              height={28}
              className="h-5 w-auto max-w-[80px] object-contain opacity-60 transition-opacity duration-300 group-hover:opacity-95"
            />
          </div>
        ) : (
          <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">{shortName}</p>
        )}
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-medium text-white/70">{shortName}</p>
          <span
            className="font-mono text-[8px] uppercase tracking-wider"
            style={{ color: `${accent}cc` }}
          >
            {status}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden text-white">
      <FooterInfrastructure />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 pb-10 pt-28 sm:px-10 sm:pt-36 lg:pt-44 lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-400/70">
            block9.ops / endpoint
          </p>

          <h2 className="mt-8 max-w-[14ch] text-[2.75rem] font-semibold leading-[0.92] tracking-[-0.045em] sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem]">
            {footerStatement.primary}
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/40 sm:text-base">
            {footerStatement.secondary}
          </p>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-wrap gap-2.5 sm:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          {systemStatusIndicators.map((item, i) => (
            <StatusIndicator key={item.id} label={item.label} state={item.state} delay={i * 0.06} />
          ))}
        </motion.div>

        <div className="mt-16 border-t border-white/[0.06] pt-12 sm:mt-20">
          <p className="mb-6 font-mono text-[9px] uppercase tracking-[0.24em] text-white/28">
            Verification systems
          </p>
          <div className="flex flex-wrap gap-3">
            {accreditations.map((item, i) => (
              <VerificationModule
                key={item.id}
                name={item.name}
                shortName={item.shortName}
                status={item.status}
                logo={item.logo}
                accent={item.accent}
                delay={i * 0.05}
              />
            ))}
            {trustBadges.map((badge, i) => (
              <VerificationModule
                key={badge.label}
                name={badge.label}
                shortName={badge.label}
                status={badge.status === "active" ? "Aligned" : "In progress"}
                accent={badge.status === "active" ? "#34d399" : "#fbbf24"}
                delay={0.15 + i * 0.05}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-10 border-t border-white/[0.06] pt-10 sm:mt-20 sm:flex-row sm:items-end sm:justify-between">
          <Link href="#" className="group inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors group-hover:border-cyan-500/30">
              <Layers className="h-4 w-4 text-white/80" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-tight text-white/90">
                Block<span className="text-white/40">9</span>
              </span>
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                Engineering systems
              </p>
            </div>
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm text-white/45"
          >
            {footerNavLinks.map((link, i) => (
              <span key={link.href} className="inline-flex items-center">
                {i > 0 && <span className="mx-2 text-white/15">·</span>}
                <Link
                  href={link.href}
                  className="transition-colors hover:text-cyan-300/90"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.05] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
            © {year} Block9 Technologies
          </p>
          <motion.span
            className="font-mono text-[10px] text-white/30"
            animate={{ opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            all systems nominal · v2.4.1
          </motion.span>
        </div>
      </div>
    </footer>
  );
}

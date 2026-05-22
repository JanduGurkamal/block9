"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { operationalPhases, type OpsPhaseId } from "@/lib/data";
import { cn } from "@/lib/utils";

export function OperationalWorkflow() {
  const [activeId, setActiveId] = useState<OpsPhaseId | null>(null);

  return (
    <section
      id="process"
      className="relative overflow-hidden py-28 sm:py-36 lg:py-44"
      aria-label="How we work — operational execution model"
    >
      <WorkflowAtmosphere activeId={activeId} />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <header className="max-w-4xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-cyan-400/80">
            How we work
          </p>
          <h2 className="mt-8 text-[2.5rem] font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem]">
            Connected{" "}
            <span className="gradient-text-accent">operational</span>
            <br />
            architecture
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/45 lg:text-lg">
            Three interconnected states—Optimize, Facilitate, Grow—orchestrated as
            one enterprise execution system.
          </p>
        </header>

        <div className="relative mt-20 lg:mt-28">
          <WorkflowOrchestration activeId={activeId} />

          <div className="relative z-10 grid gap-10 lg:grid-cols-3 lg:gap-0">
            {operationalPhases.map((phase, index) => (
              <PhaseState
                key={phase.id}
                phase={phase}
                index={index}
                isActive={activeId === phase.id}
                isDimmed={activeId !== null && activeId !== phase.id}
                onEnter={() => setActiveId(phase.id)}
                onLeave={() => setActiveId(null)}
              />
            ))}
          </div>

          <motion.div
            className="mt-14 hidden items-center justify-center gap-6 font-mono text-[10px] uppercase tracking-[0.28em] text-white/25 lg:flex"
            animate={{ opacity: activeId ? 0.35 : 0.55 }}
          >
            <span>optimize</span>
            <OrchestrationArrow />
            <span>facilitate</span>
            <OrchestrationArrow />
            <span>grow</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WorkflowAtmosphere({ activeId }: { activeId: OpsPhaseId | null }) {
  const phase = operationalPhases.find((p) => p.id === activeId);

  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[#030306]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 40%, black 15%, transparent 75%)",
        }}
      />
      <motion.div
        className="absolute top-[20%] left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full blur-[120px]"
        animate={{
          backgroundColor: phase ? `${phase.accent}18` : "rgba(34,211,238,0.06)",
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px w-px rounded-full bg-cyan-300/40"
          style={{ left: `${10 + i * 11}%`, top: `${18 + (i % 4) * 14}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.5, 0.1] }}
          transition={{ duration: 5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

function WorkflowOrchestration({ activeId }: { activeId: OpsPhaseId | null }) {
  const activeIndex = operationalPhases.findIndex((p) => p.id === activeId);

  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
      <svg
        viewBox="0 0 1200 200"
        className="absolute top-[38%] left-0 h-[180px] w-full -translate-y-1/2"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ops-flow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <motion.path
          d="M 200 100 C 320 100, 380 100, 500 100"
          stroke="url(#ops-flow)"
          strokeWidth="1"
          strokeDasharray="6 10"
          animate={{ strokeDashoffset: [0, -32] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          style={{ opacity: activeId && activeIndex !== 0 ? 0.2 : 0.6 }}
        />
        <motion.path
          d="M 700 100 C 820 100, 880 100, 1000 100"
          stroke="url(#ops-flow)"
          strokeWidth="1"
          strokeDasharray="6 10"
          animate={{ strokeDashoffset: [0, -32] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.4 }}
          style={{ opacity: activeId && activeIndex !== 2 ? 0.2 : 0.6 }}
        />
        <motion.path
          d="M 200 100 L 600 100 L 1000 100"
          stroke="url(#ops-flow)"
          strokeWidth="0.5"
          strokeOpacity="0.25"
          strokeDasharray="2 12"
          animate={{ strokeDashoffset: [0, -28] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {[200, 600, 1000].map((x, i) => (
          <motion.g key={x}>
            <motion.circle
              cx={x}
              cy={100}
              r={activeIndex === i ? 32 : 24}
              stroke={operationalPhases[i].accent}
              strokeWidth="0.75"
              fill={`${operationalPhases[i].accent}06`}
              animate={{
                opacity: activeId === null || activeIndex === i ? [0.3, 0.75, 0.3] : 0.15,
              }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
            />
          </motion.g>
        ))}

        {activeId === null && (
          <motion.circle
            r={4}
            fill="#22d3ee"
            cy={100}
            animate={{
              cx: [200, 400, 600, 800, 1000],
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
        )}
      </svg>
    </div>
  );
}

function OrchestrationArrow() {
  return (
    <svg width="32" height="8" viewBox="0 0 32 8" className="text-white/20">
      <path d="M0 4 H24 M20 1 L26 4 L20 7" stroke="currentColor" strokeWidth="0.75" fill="none" />
    </svg>
  );
}

function PhaseState({
  phase,
  index,
  isActive,
  isDimmed,
  onEnter,
  onLeave,
}: {
  phase: (typeof operationalPhases)[0];
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.article
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      tabIndex={0}
      className={cn(
        "group relative flex flex-col outline-none lg:px-6",
        index === 0 && "lg:pr-10",
        index === 2 && "lg:pl-10"
      )}
      animate={{
        opacity: isDimmed ? 0.42 : 1,
        y: isDimmed ? 6 : 0,
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-x-2 -inset-y-4 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ backgroundColor: phase.glow }}
        animate={{ opacity: isActive ? 1 : 0 }}
      />

      <div
        className={cn(
          "relative flex min-h-[420px] flex-col overflow-hidden rounded-2xl bg-white/[0.015] backdrop-blur-2xl transition-[box-shadow] duration-500",
          isActive
            ? "ring-1 ring-white/[0.12]"
            : "ring-1 ring-white/[0.05]"
        )}
        style={
          {
            boxShadow: isActive
              ? `0 32px 90px -36px ${phase.glow}, inset 0 1px 0 rgba(255,255,255,0.05)`
              : `inset 0 1px 0 rgba(255,255,255,0.03)`,
          } as React.CSSProperties
        }
      >
        <div
          className="relative h-[200px] shrink-0 border-b border-white/[0.06] sm:h-[220px]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59,130,246,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59,130,246,0.035) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        >
          <PhaseVisual id={phase.id} active={isActive} accent={phase.accent} />
        </div>

        <div className="flex flex-1 flex-col px-6 py-8 sm:px-8 sm:py-10">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: `${phase.accent}99` }}
          >
            {phase.phase}
          </p>
          <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.05]">
            {phase.title}
          </h3>
          <p className="mt-6 max-w-[22rem] text-sm leading-[1.8] text-white/48 sm:text-[0.95rem]">
            {phase.description}
          </p>

          <div className="mt-auto flex flex-wrap gap-2 pt-10">
            {phase.telemetry.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-white/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {index < operationalPhases.length - 1 && (
        <MobileConnector accent={phase.accent} nextAccent={operationalPhases[index + 1].accent} />
      )}
    </motion.article>
  );
}

function MobileConnector({
  accent,
  nextAccent,
}: {
  accent: string;
  nextAccent: string;
}) {
  return (
    <div className="flex justify-center py-2 lg:hidden" aria-hidden>
      <svg width="2" height="48" viewBox="0 0 2 48">
        <defs>
          <linearGradient id="mob-flow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor={nextAccent} />
          </linearGradient>
        </defs>
        <motion.line
          x1={1}
          y1={0}
          x2={1}
          y2={48}
          stroke="url(#mob-flow)"
          strokeWidth="1"
          strokeDasharray="4 6"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </div>
  );
}

function PhaseVisual({
  id,
  active,
  accent,
}: {
  id: OpsPhaseId;
  active: boolean;
  accent: string;
}) {
  if (id === "optimize") return <OptimizeVisual active={active} accent={accent} />;
  if (id === "facilitate") return <FacilitateVisual active={active} accent={accent} />;
  return <GrowVisual active={active} accent={accent} />;
}

function OptimizeVisual({ active, accent }: { active: boolean; accent: string }) {
  const bars = [42, 68, 55, 82, 60, 90, 72];
  return (
    <div className="flex h-full flex-col justify-end p-5">
      <svg viewBox="0 0 280 80" className="mb-4 w-full opacity-80" fill="none" style={{ color: accent }}>
        <motion.path
          d="M10 60 Q70 20 140 45 T270 25"
          stroke="currentColor"
          strokeWidth="1"
          animate={active ? { pathLength: [0.4, 1, 0.4] } : { pathLength: 0.5 }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </svg>
      <div className="flex h-24 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t"
            style={{ backgroundColor: `${accent}55` }}
            animate={
              active
                ? { height: [`${h * 0.5}%`, `${h}%`, `${h * 0.7}%`] }
                : { height: `${h * 0.4}%` }
            }
            transition={{ duration: 2.2, delay: i * 0.06, repeat: Infinity }}
          />
        ))}
      </div>
    </div>
  );
}

function FacilitateVisual({ active, accent }: { active: boolean; accent: string }) {
  const nodes = [
    [140, 70],
    [80, 45],
    [200, 45],
    [60, 95],
    [220, 95],
  ];
  return (
    <svg viewBox="0 0 280 120" className="h-full w-full p-4" fill="none" style={{ color: accent }}>
      {nodes.slice(1).map((n, i) => (
        <motion.line
          key={i}
          x1={nodes[0][0]}
          y1={nodes[0][1]}
          x2={n[0]}
          y2={n[1]}
          stroke="currentColor"
          strokeWidth="0.75"
          animate={active ? { opacity: [0.15, 0.7, 0.15] } : { opacity: 0.2 }}
          transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <motion.g key={i}>
          <circle cx={x} cy={y} r={i === 0 ? 8 : 5} fill={`${accent}30`} stroke="currentColor" strokeWidth="0.75" />
          {active && (
            <motion.circle
              cx={x}
              cy={y}
              r={14}
              stroke="currentColor"
              strokeWidth="0.5"
              fill="none"
              animate={{ r: [10, 22, 10], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.5, delay: i * 0.25, repeat: Infinity }}
            />
          )}
        </motion.g>
      ))}
    </svg>
  );
}

function GrowVisual({ active, accent }: { active: boolean; accent: string }) {
  return (
    <div className="relative flex h-full items-center justify-center p-5">
      {[1, 0.72, 0.48].map((scale, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{
            width: 120 * scale,
            height: 120 * scale,
            borderColor: `${accent}${i === 0 ? "55" : "25"}`,
          }}
          animate={
            active
              ? { scale: [scale, scale * 1.08, scale], opacity: [0.25, 0.6, 0.25] }
              : { opacity: 0.2 }
          }
          transition={{ duration: 3, delay: i * 0.35, repeat: Infinity }}
        />
      ))}
      <motion.div
        className="relative z-10 font-mono text-2xl font-semibold"
        style={{ color: accent }}
        animate={active ? { opacity: [0.7, 1, 0.7] } : {}}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        ↑
      </motion.div>
    </div>
  );
}

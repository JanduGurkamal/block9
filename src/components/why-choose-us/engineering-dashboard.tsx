"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
import type { StoryVisual } from "@/lib/data";

function Widget({
  className,
  children,
  active,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  active: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={false}
      animate={
        active
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0.35, y: 4, scale: 0.98 }
      }
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-lg border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

/** 01 — Architecture, topology, blueprint */
function ExpertiseDash({ active }: { active: boolean }) {
  return (
    <div className="grid h-full grid-cols-12 grid-rows-6 gap-2.5 p-3.5">
      <Widget active={active} className="col-span-12 row-span-1 flex items-center px-3 py-2" delay={0}>
        <p className="font-mono text-[8px] uppercase tracking-widest text-indigo-300/70">
          system topology · blueprint v2.4
        </p>
      </Widget>
      <Widget active={active} className="col-span-8 row-span-4 p-3" delay={0.08}>
        <svg viewBox="0 0 300 110" className="h-full w-full text-indigo-400/75" fill="none">
          <motion.rect
            x={90}
            y={20}
            width={120}
            height={70}
            rx={4}
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="5 4"
            animate={active ? { strokeDashoffset: [0, -18] } : {}}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          {[
            [50, 90],
            [90, 55],
            [150, 55],
            [210, 90],
            [150, 90],
          ].map(([x, y], i, arr) =>
            i < arr.length - 1 ? (
              <motion.line
                key={i}
                x1={x}
                y1={y}
                x2={arr[i + 1][0]}
                y2={arr[i + 1][1]}
                stroke="currentColor"
                strokeWidth="0.75"
                animate={active ? { opacity: [0.2, 0.75, 0.2] } : { opacity: 0.15 }}
                transition={{ duration: 2.2, delay: i * 0.15, repeat: Infinity }}
              />
            ) : null
          )}
          {[50, 90, 150, 210].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={[90, 55, 55, 90][i]}
              r={4}
              fill="currentColor"
              animate={active ? { opacity: [0.35, 1, 0.35] } : {}}
              transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </svg>
      </Widget>
      <Widget active={active} className="col-span-4 row-span-4 flex flex-col justify-between p-2.5" delay={0.12}>
        <p className="font-mono text-[8px] text-white/30">Layers</p>
        {["Infra", "Platform", "App"].map((l, i) => (
          <motion.div
            key={l}
            className="rounded border border-white/10 px-2 py-1.5 text-[9px] text-white/45"
            animate={active ? { opacity: [0.4, 0.9, 0.4] } : {}}
            transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
          >
            {l}
          </motion.div>
        ))}
      </Widget>
      <Widget active={active} className="col-span-12 row-span-1 px-3 py-2" delay={0.18}>
        <div className="flex justify-between font-mono text-[9px] text-white/35">
          <span>● architecture review</span>
          <span>complex systems ready</span>
        </div>
      </Widget>
    </div>
  );
}

/** 02 — Modular paths, adaptive workflows */
function CustomizationDash({ active }: { active: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2.5 p-3.5">
      <Widget active={active} className="flex-1 p-3" delay={0}>
        <svg viewBox="0 0 360 100" className="h-full w-full text-cyan-400/75" fill="none">
          <motion.path
            d="M40 50 H120 M120 50 V25 H200 M120 50 V75 H280"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            animate={active ? { opacity: [0.25, 0.85, 0.25] } : { opacity: 0.2 }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          {[
            { x: 40, y: 50 },
            { x: 120, y: 50 },
            { x: 200, y: 25 },
            { x: 200, y: 75 },
            { x: 280, y: 50 },
          ].map((p, i) => (
            <motion.rect
              key={i}
              x={p.x - 14}
              y={p.y - 10}
              width={28}
              height={20}
              rx={4}
              stroke="currentColor"
              strokeWidth="0.75"
              fill="rgba(34,211,238,0.06)"
              animate={active ? { scale: [1, 1.06, 1] } : {}}
              transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
            />
          ))}
          {active && (
            <motion.circle
              r={4}
              fill="currentColor"
              animate={{
                cx: [40, 120, 120, 200, 200, 280],
                cy: [50, 50, 50, 25, 75, 50],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
          )}
        </svg>
      </Widget>
      <div className="grid grid-cols-3 gap-2">
        {["Workflow", "Config", "Policy"].map((t, i) => (
          <Widget key={t} active={active} className="px-2 py-1.5 text-center" delay={0.15 + i * 0.05}>
            <p className="font-mono text-[8px] text-white/40">{t}</p>
          </Widget>
        ))}
      </div>
    </div>
  );
}

/** 03 — Neural / AI evolving network */
function InnovationDash({ active }: { active: boolean }) {
  const nodes = [
    [180, 55],
    [120, 35],
    [240, 35],
    [90, 70],
    [270, 70],
    [180, 85],
  ];
  return (
    <div className="relative h-full p-3.5">
      <Widget active={active} className="absolute inset-3 p-2" delay={0}>
        <svg viewBox="0 0 360 120" className="h-full w-full text-violet-400/80" fill="none">
          {nodes.slice(1).map((n, i) => (
            <motion.line
              key={i}
              x1={nodes[0][0]}
              y1={nodes[0][1]}
              x2={n[0]}
              y2={n[1]}
              stroke="currentColor"
              strokeWidth="0.75"
              animate={active ? { opacity: [0.15, 0.65, 0.15] } : { opacity: 0.12 }}
              transition={{ duration: 2, delay: i * 0.18, repeat: Infinity }}
            />
          ))}
          {nodes.map(([x, y], i) => (
            <motion.g key={i}>
              <circle cx={x} cy={y} r={i === 0 ? 7 : 4} fill="currentColor" opacity={0.7} />
              {active && (
                <motion.circle
                  cx={x}
                  cy={y}
                  r={10}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  fill="none"
                  animate={{ r: [8, 20, 8], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}
                />
              )}
            </motion.g>
          ))}
          {[...Array(6)].map((_, i) => (
            <motion.circle
              key={`p-${i}`}
              cx={60 + i * 45}
              cy={20 + (i % 2) * 8}
              r={1.5}
              fill="currentColor"
              animate={active ? { y: [0, -10, 0], opacity: [0, 0.7, 0] } : {}}
              transition={{ duration: 3, delay: i * 0.35, repeat: Infinity }}
            />
          ))}
        </svg>
      </Widget>
      <Widget active={active} className="absolute bottom-4 left-4 right-4 px-2 py-1.5" delay={0.12}>
        <div className="flex justify-between font-mono text-[9px] text-violet-300/60">
          <span>llm · automation</span>
          <span>models active</span>
        </div>
      </Widget>
    </div>
  );
}

/** 04 — Analytics, deployment metrics */
function ResultsDash({ active }: { active: boolean }) {
  const bars = [40, 58, 45, 72, 55, 88, 65, 95];
  return (
    <div className="grid h-full grid-rows-[auto_1fr_auto] gap-2.5 p-3.5">
      <div className="grid grid-cols-3 gap-2">
        {[
          { l: "deploy", v: "847" },
          { l: "p99", v: "18ms" },
          { l: "scale", v: "+34%" },
        ].map((m, i) => (
          <Widget key={m.l} active={active} className="px-2 py-2" delay={i * 0.05}>
            <p className="font-mono text-[8px] text-white/35">{m.l}</p>
            <p className="font-mono text-sm font-semibold text-emerald-300">{m.v}</p>
          </Widget>
        ))}
      </div>
      <Widget active={active} className="p-3" delay={0.1}>
        <div className="flex h-full items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-emerald-600/40 to-emerald-400/70"
              animate={
                active
                  ? { height: [`${h * 0.55}%`, `${h}%`, `${h * 0.8}%`] }
                  : { height: `${h * 0.35}%` }
              }
              transition={{ duration: 2.2, delay: i * 0.07, repeat: Infinity }}
            />
          ))}
        </div>
      </Widget>
      <Widget active={active} className="px-3 py-2" delay={0.18}>
        <p className="font-mono text-[9px] text-emerald-400/70">operational impact · live</p>
      </Widget>
    </div>
  );
}

/** 05 — Multi-layer ecosystem */
function ComprehensiveDash({ active }: { active: boolean }) {
  const layers = ["Consulting", "Software", "Infra", "AI", "Auto"];
  return (
    <div className="grid h-full grid-rows-[1fr_auto] gap-2.5 p-3.5">
      <Widget active={active} className="relative p-3" delay={0}>
        <svg viewBox="0 0 360 130" className="h-full w-full text-sky-400/75" fill="none">
          <motion.ellipse
            cx={180}
            cy={65}
            rx={140}
            ry={52}
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="4 8"
            animate={active ? { strokeDashoffset: [0, -24] } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          {[
            [180, 65],
            [100, 40],
            [260, 40],
            [80, 85],
            [280, 85],
            [180, 100],
          ].map(([x, y], i) => (
            <motion.g key={i}>
              {i > 0 && (
                <line
                  x1={180}
                  y1={65}
                  x2={x}
                  y2={y}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="opacity-25"
                />
              )}
              <motion.circle
                cx={x}
                cy={y}
                r={i === 0 ? 8 : 5}
                fill="currentColor"
                animate={active ? { opacity: [0.35, 1, 0.35] } : {}}
                transition={{ duration: 2.5, delay: i * 0.15, repeat: Infinity }}
              />
            </motion.g>
          ))}
        </svg>
      </Widget>
      <div className="flex gap-1.5">
        {layers.map((l, i) => (
          <Widget key={l} active={active} className="flex-1 py-1.5 text-center" delay={0.1 + i * 0.04}>
            <p className="font-mono text-[7px] uppercase tracking-wide text-white/40">{l}</p>
          </Widget>
        ))}
      </div>
    </div>
  );
}

const DASHBOARDS: Record<StoryVisual, ComponentType<{ active: boolean }>> = {
  expertise: ExpertiseDash,
  customization: CustomizationDash,
  innovation: InnovationDash,
  results: ResultsDash,
  comprehensive: ComprehensiveDash,
};

export function EngineeringDashboard({
  type,
  active,
}: {
  type: StoryVisual;
  active: boolean;
}) {
  const Component = DASHBOARDS[type];
  return <Component active={active} />;
}

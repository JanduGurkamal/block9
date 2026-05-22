"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
import type { ServiceDoodle } from "@/lib/data";

const stroke = "currentColor";
const dim = "opacity-20";
const mid = "opacity-40";
const bright = "opacity-70";

function GridDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-indigo-400/80" fill="none">
      <defs>
        <pattern id="svc-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" stroke={stroke} strokeWidth="0.5" className={dim} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#svc-grid)" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <motion.rect
            key={`${row}-${col}`}
            x={40 + col * 48}
            y={30 + row * 36}
            width={36}
            height={24}
            rx={4}
            stroke={stroke}
            strokeWidth="0.75"
            className={col % 2 === 0 ? mid : dim}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              active
                ? { opacity: [0.2, 0.5, 0.2], scale: [0.98, 1, 0.98] }
                : { opacity: 0.15, scale: 1 }
            }
            transition={{
              duration: 3,
              delay: (row + col) * 0.15,
              repeat: active ? Infinity : 0,
            }}
          />
        ))
      )}
      <motion.path
        d="M40 170 Q160 120 280 50"
        stroke={stroke}
        strokeWidth="1"
        className={bright}
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: [0, 1, 1] } : { pathLength: 0.6 }}
        transition={{ duration: 2.5, repeat: active ? Infinity : 0, repeatDelay: 1 }}
      />
    </svg>
  );
}

function NeuralDoodle({ active }: { active: boolean }) {
  const nodes = [
    [80, 100],
    [140, 60],
    [140, 140],
    [200, 80],
    [200, 120],
    [260, 100],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
    [3, 5],
    [4, 5],
    [1, 2],
  ];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-cyan-400/80" fill="none">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={stroke}
          strokeWidth="0.75"
          className={mid}
          animate={
            active
              ? { opacity: [0.2, 0.6, 0.2], strokeWidth: [0.5, 1, 0.5] }
              : { opacity: 0.25 }
          }
          transition={{ duration: 2, delay: i * 0.2, repeat: active ? Infinity : 0 }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <motion.g key={i}>
          <motion.circle
            cx={x}
            cy={y}
            r={active ? 6 : 4}
            fill="currentColor"
            className={bright}
            animate={
              active
                ? { r: [4, 7, 4], opacity: [0.5, 1, 0.5] }
                : { opacity: 0.4 }
            }
            transition={{ duration: 2.5, delay: i * 0.25, repeat: active ? Infinity : 0 }}
          />
          {active && (
            <motion.circle
              cx={x}
              cy={y}
              r={12}
              stroke={stroke}
              strokeWidth="0.5"
              className={dim}
              animate={{ r: [8, 18, 8], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
          )}
        </motion.g>
      ))}
      {[...Array(8)].map((_, i) => (
        <motion.circle
          key={`p-${i}`}
          cx={60 + i * 30}
          cy={40 + (i % 3) * 20}
          r={1.5}
          fill="currentColor"
          className={mid}
          animate={
            active
              ? { y: [0, -12, 0], opacity: [0, 0.8, 0] }
              : { opacity: 0.2 }
          }
          transition={{ duration: 3, delay: i * 0.4, repeat: active ? Infinity : 0 }}
        />
      ))}
    </svg>
  );
}

function WorkflowDoodle({ active }: { active: boolean }) {
  const paths = [
    "M40 100 H100",
    "M100 100 V60 H180",
    "M180 60 H240",
    "M100 100 V140 H200",
    "M200 140 H280",
  ];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-emerald-400/80" fill="none">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
          className={i % 2 === 0 ? bright : mid}
          initial={{ pathLength: 0 }}
          animate={
            active
              ? { pathLength: [0, 1, 1], opacity: [0.3, 0.8, 0.3] }
              : { pathLength: 0.7, opacity: 0.3 }
          }
          transition={{
            duration: 2,
            delay: i * 0.3,
            repeat: active ? Infinity : 0,
            repeatDelay: 0.8,
          }}
        />
      ))}
      {[40, 100, 180, 240, 280].map((x, i) => (
        <motion.rect
          key={i}
          x={x - 8}
          y={i % 2 === 0 ? 92 : (i === 2 ? 52 : 132)}
          width={16}
          height={16}
          rx={4}
          stroke={stroke}
          strokeWidth="0.75"
          fill="rgba(16,185,129,0.1)"
          animate={
            active
              ? { scale: [1, 1.15, 1], opacity: [0.4, 1, 0.4] }
              : { opacity: 0.35 }
          }
          transition={{ duration: 2, delay: i * 0.2, repeat: active ? Infinity : 0 }}
        />
      ))}
      {active && (
        <motion.circle
          cx={40}
          cy={100}
          r={4}
          fill="currentColor"
          className="text-emerald-300"
          animate={{
            cx: [40, 100, 100, 180, 240],
            cy: [100, 100, 60, 60, 60],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      )}
    </svg>
  );
}

function IotDoodle({ active }: { active: boolean }) {
  const nodes = [
    [160, 100],
    [100, 70],
    [220, 70],
    [80, 130],
    [240, 130],
    [160, 160],
  ];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-amber-400/80" fill="none">
      {nodes.slice(1).map((n, i) => (
        <motion.line
          key={i}
          x1={nodes[0][0]}
          y1={nodes[0][1]}
          x2={n[0]}
          y2={n[1]}
          stroke={stroke}
          strokeWidth="0.75"
          className={mid}
          animate={
            active
              ? { opacity: [0.2, 0.7, 0.2] }
              : { opacity: 0.25 }
          }
          transition={{ duration: 2, delay: i * 0.25, repeat: active ? Infinity : 0 }}
        />
      ))}
      <motion.circle
        cx={160}
        cy={100}
        r={28}
        stroke={stroke}
        strokeWidth="0.5"
        className={dim}
        animate={active ? { r: [26, 34, 26], opacity: [0.2, 0.5, 0.2] } : {}}
        transition={{ duration: 3, repeat: active ? Infinity : 0 }}
      />
      {nodes.map(([x, y], i) => (
        <motion.g key={i}>
          <circle cx={x} cy={y} r={i === 0 ? 8 : 5} fill="currentColor" className={bright} />
          {active && i > 0 && (
            <motion.circle
              cx={x}
              cy={y}
              r={10}
              stroke={stroke}
              strokeWidth="0.5"
              fill="none"
              animate={{ r: [8, 16, 8], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, delay: i * 0.35, repeat: Infinity }}
            />
          )}
        </motion.g>
      ))}
    </svg>
  );
}

function InfrastructureDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-rose-400/80" fill="none">
      <motion.rect
        x={120}
        y={40}
        width={80}
        height={100}
        rx={6}
        stroke={stroke}
        strokeWidth="0.75"
        className={mid}
        animate={active ? { opacity: [0.3, 0.7, 0.3] } : {}}
        transition={{ duration: 3, repeat: active ? Infinity : 0 }}
      />
      {[0, 1, 2].map((i) => (
        <motion.rect
          key={i}
          x={50 + i * 90}
          y={150}
          width={60}
          height={30}
          rx={4}
          stroke={stroke}
          strokeWidth="0.75"
          className={dim}
          initial={{ opacity: 0.2 }}
          animate={
            active
              ? { opacity: [0.2, 0.6, 0.2], y: [150, 148, 150] }
              : {}
          }
          transition={{ duration: 2.5, delay: i * 0.3, repeat: active ? Infinity : 0 }}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <motion.line
          key={`link-${i}`}
          x1={80 + i * 90}
          y1={150}
          x2={160}
          y2={140}
          stroke={stroke}
          strokeWidth="0.75"
          className={bright}
          animate={
            active
              ? { opacity: [0.2, 0.8, 0.2], pathLength: [0.5, 1, 0.5] }
              : { opacity: 0.3 }
          }
          transition={{ duration: 2, delay: i * 0.25, repeat: active ? Infinity : 0 }}
        />
      ))}
      <motion.path
        d="M130 70 H190 M160 70 V110"
        stroke={stroke}
        strokeWidth="0.5"
        className={bright}
        strokeDasharray="4 4"
        animate={active ? { strokeDashoffset: [0, -16] } : {}}
        transition={{ duration: 1.5, repeat: active ? Infinity : 0, ease: "linear" }}
      />
    </svg>
  );
}

function GrowthDoodle({ active }: { active: boolean }) {
  const bars = [50, 90, 70, 120, 100, 150];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-fuchsia-400/80" fill="none">
      <motion.path
        d={`M50 160 ${bars.map((h, i) => `L${70 + i * 38} ${160 - h}`).join(" ")} L270 160`}
        stroke={stroke}
        strokeWidth="1.5"
        fill="none"
        className={bright}
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: [0, 1, 1] } : { pathLength: 0.8 }}
        transition={{ duration: 2.5, repeat: active ? Infinity : 0, repeatDelay: 1.5 }}
      />
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={58 + i * 38}
          y={160 - h}
          width={20}
          height={h}
          rx={3}
          fill="currentColor"
          className={i % 2 === 0 ? mid : dim}
          initial={{ scaleY: 0 }}
          animate={
            active
              ? { scaleY: [0.6, 1, 0.85, 1], opacity: [0.3, 0.7, 0.3] }
              : { scaleY: 0.7, opacity: 0.25 }
          }
          style={{ transformOrigin: `${68 + i * 38}px 160px` }}
          transition={{ duration: 2.5, delay: i * 0.15, repeat: active ? Infinity : 0 }}
        />
      ))}
      <motion.path
        d="M50 50 Q160 20 270 40"
        stroke={stroke}
        strokeWidth="0.75"
        strokeDasharray="3 6"
        className={dim}
        animate={active ? { opacity: [0.2, 0.5, 0.2] } : {}}
        transition={{ duration: 3, repeat: active ? Infinity : 0 }}
      />
    </svg>
  );
}

function BlueprintDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-sky-400/80" fill="none">
      <motion.rect
        x={60}
        y={50}
        width={200}
        height={110}
        rx={2}
        stroke={stroke}
        strokeWidth="0.75"
        className={mid}
        strokeDasharray="6 4"
        animate={active ? { strokeDashoffset: [0, -20] } : {}}
        transition={{ duration: 4, repeat: active ? Infinity : 0, ease: "linear" }}
      />
      <motion.line
        x1={160}
        y1={50}
        x2={160}
        y2={160}
        stroke={stroke}
        strokeWidth="0.5"
        className={dim}
      />
      <motion.line
        x1={60}
        y1={105}
        x2={260}
        y2={105}
        stroke={stroke}
        strokeWidth="0.5"
        className={dim}
      />
      <motion.circle
        cx={110}
        cy={80}
        r={20}
        stroke={stroke}
        strokeWidth="0.75"
        className={bright}
        animate={active ? { rotate: [0, 360] } : {}}
        style={{ transformOrigin: "110px 80px" }}
        transition={{ duration: 20, repeat: active ? Infinity : 0, ease: "linear" }}
      />
      <motion.path
        d="M200 70 L240 70 L240 130 L200 130 Z M220 85 L220 115 M210 100 L230 100"
        stroke={stroke}
        strokeWidth="0.75"
        className={mid}
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: [0, 1, 1] } : { pathLength: 0.6 }}
        transition={{ duration: 3, repeat: active ? Infinity : 0, repeatDelay: 1 }}
      />
      {[0, 1, 2, 3].map((i) => (
        <motion.line
          key={i}
          x1={70 + i * 20}
          y1={120}
          x2={90 + i * 20}
          y2={140}
          stroke={stroke}
          strokeWidth="0.5"
          className={dim}
          animate={active ? { opacity: [0.2, 0.6, 0.2] } : {}}
          transition={{ duration: 2, delay: i * 0.2, repeat: active ? Infinity : 0 }}
        />
      ))}
    </svg>
  );
}

const DOODLE_MAP: Record<ServiceDoodle, ComponentType<{ active: boolean }>> = {
  grid: GridDoodle,
  neural: NeuralDoodle,
  workflow: WorkflowDoodle,
  iot: IotDoodle,
  infrastructure: InfrastructureDoodle,
  growth: GrowthDoodle,
  blueprint: BlueprintDoodle,
};

export function ServiceDoodle({
  type,
  active,
}: {
  type: ServiceDoodle;
  active: boolean;
}) {
  const Component = DOODLE_MAP[type];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-90">
      <Component active={active} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent" />
    </div>
  );
}

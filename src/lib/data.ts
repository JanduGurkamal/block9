import {
  Brain,
  Cpu,
  Globe,
  LineChart,
  Radio,
  Settings2,
  Workflow,
} from "lucide-react";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Insights", href: "#metrics" },
];

export type ServiceDoodle =
  | "grid"
  | "neural"
  | "workflow"
  | "iot"
  | "infrastructure"
  | "growth"
  | "blueprint";

export const services = [
  {
    id: "web",
    title: "Web & Software Development",
    description:
      "Full-stack platforms, design systems, and production-grade applications engineered for scale.",
    icon: Globe,
    doodle: "grid" as ServiceDoodle,
    glow: "rgba(139, 92, 246, 0.35)",
    accent: "#8b5cf6",
  },
  {
    id: "ai",
    title: "AI & Data Science",
    description:
      "LLM pipelines, predictive models, and intelligent products that ship with measurable impact.",
    icon: Brain,
    doodle: "neural" as ServiceDoodle,
    glow: "rgba(6, 182, 212, 0.35)",
    accent: "#06b6d4",
  },
  {
    id: "automation",
    title: "Automation Technologies",
    description:
      "Workflow orchestration, RPA, and event-driven systems that eliminate operational friction.",
    icon: Workflow,
    doodle: "workflow" as ServiceDoodle,
    glow: "rgba(16, 185, 129, 0.35)",
    accent: "#10b981",
  },
  {
    id: "iot",
    title: "IoT Solutions",
    description:
      "Edge computing, sensor networks, and real-time telemetry for connected enterprises.",
    icon: Radio,
    doodle: "iot" as ServiceDoodle,
    glow: "rgba(245, 158, 11, 0.35)",
    accent: "#f59e0b",
  },
  {
    id: "it",
    title: "IT Services",
    description:
      "Cloud infrastructure, security posture, and SRE practices built for 99.99% reliability.",
    icon: Settings2,
    doodle: "infrastructure" as ServiceDoodle,
    glow: "rgba(244, 63, 94, 0.35)",
    accent: "#f43f5e",
  },
  {
    id: "business",
    title: "Business Consultancy",
    description:
      "Digital transformation roadmaps aligned with revenue, risk, and time-to-market.",
    icon: LineChart,
    doodle: "growth" as ServiceDoodle,
    glow: "rgba(217, 70, 239, 0.35)",
    accent: "#d946ef",
  },
  {
    id: "engineering",
    title: "Engineering Consultancy",
    description:
      "Architecture reviews, platform strategy, and technical due diligence for high-stakes bets.",
    icon: Cpu,
    doodle: "blueprint" as ServiceDoodle,
    glow: "rgba(56, 189, 248, 0.35)",
    accent: "#38bdf8",
  },
];

export const whyChooseUs = [
  {
    title: "Engineering-first DNA",
    description:
      "Senior architects and staff engineers—not account managers—lead every engagement from day one.",
  },
  {
    title: "Ship velocity without debt",
    description:
      "We balance speed with maintainability using proven patterns from hyperscale product teams.",
  },
  {
    title: "Transparent delivery",
    description:
      "Real-time dashboards, sprint demos, and measurable KPIs keep stakeholders aligned.",
  },
  {
    title: "Global scale, boutique care",
    description:
      "Enterprise-grade delivery with the responsiveness of a dedicated product squad.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "Deep technical discovery, stakeholder alignment, and solution architecture with clear trade-offs.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    description:
      "High-fidelity UX, interactive prototypes, and validation loops before a single line of production code.",
  },
  {
    step: "03",
    title: "Build & Integrate",
    description:
      "Iterative delivery with CI/CD, automated testing, and seamless integration into your stack.",
  },
  {
    step: "04",
    title: "Scale & Optimize",
    description:
      "Performance tuning, observability, and continuous improvement backed by real production data.",
  },
];

export const caseStudies = [
  {
    client: "FinCore",
    industry: "Fintech",
    title: "Real-time risk engine processing 2M events/sec",
    metric: "47% latency reduction",
    tags: ["AI", "Kubernetes", "Go"],
  },
  {
    client: "MedAxis",
    industry: "HealthTech",
    title: "HIPAA-compliant patient intelligence platform",
    metric: "3× faster release cycles",
    tags: ["React", "AWS", "ML"],
  },
  {
    client: "LogiStream",
    industry: "Supply Chain",
    title: "IoT fleet telemetry across 12,000 edge nodes",
    metric: "99.97% uptime",
    tags: ["IoT", "Edge", "Azure"],
  },
];

export const metrics = [
  { value: 240, suffix: "+", label: "Enterprise engagements" },
  { value: 98, suffix: "%", label: "Client retention rate" },
  { value: 4.2, suffix: "B", label: "Value engineered", prefix: "$" },
  { value: 18, suffix: "ms", label: "Avg. API p99 latency" },
];

export const testimonials = [
  {
    quote:
      "Block9 delivered what three agencies couldn't—a production system our engineers actually want to maintain.",
    author: "Sarah Chen",
    role: "CTO, FinCore",
  },
  {
    quote:
      "Their architecture review saved us six months of rework. Genuinely world-class technical depth.",
    author: "Marcus Webb",
    role: "VP Engineering, MedAxis",
  },
  {
    quote:
      "The polish of a top-tier SaaS product team, with the rigor of an enterprise consultancy.",
    author: "Elena Vasquez",
    role: "Chief Digital Officer, LogiStream",
  },
];

export const trustedLogos = [
  "Stripe",
  "Vercel",
  "Datadog",
  "Linear",
  "Supabase",
  "Raycast",
  "Redis",
  "Notion",
];

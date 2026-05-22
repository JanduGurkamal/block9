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
  { label: "Partners", href: "#partners" },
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

export type StoryVisual =
  | "expertise"
  | "customization"
  | "innovation"
  | "results"
  | "comprehensive";

export const storyChapters = [
  {
    id: "expertise",
    chapter: "01",
    label: "Expertise",
    title: "Expertise",
    headline: "Engineering expertise built through complex systems",
    description:
      "Our team brings deep technical experience across scalable platforms, infrastructure architecture, automation systems, and enterprise-grade delivery.",
    philosophy:
      "Complexity is our baseline—we design for production reality, not demo environments.",
    outcomes: [
      "Scalable platform & infrastructure architecture",
      "Automation systems at enterprise depth",
      "Staff-level engineering from discovery to deploy",
    ],
    metric: "40+",
    metricLabel: "Senior engineers on programs",
    visual: "expertise" as StoryVisual,
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.45)",
  },
  {
    id: "customization",
    chapter: "02",
    label: "Customization",
    title: "Customization",
    headline: "Solutions tailored to operational reality",
    description:
      "We design around your workflows, constraints, and business objectives—not generic frameworks or one-size-fits-all implementations.",
    philosophy:
      "Your operating model defines the architecture—we adapt systems to how you actually run.",
    outcomes: [
      "Workflow-aligned system design",
      "Constraint-aware implementation paths",
      "Business-objective driven roadmaps",
    ],
    metric: "100%",
    metricLabel: "Tailored delivery model",
    visual: "customization" as StoryVisual,
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.4)",
  },
  {
    id: "innovation",
    chapter: "03",
    label: "Innovation",
    title: "Innovation",
    headline: "Built at the edge of modern technology",
    description:
      "We continuously integrate emerging technologies, AI systems, automation tooling, and scalable engineering practices to keep clients ahead.",
    philosophy:
      "Innovation is operational—new capability only matters when it ships safely into production.",
    outcomes: [
      "AI systems integrated with guardrails",
      "Modern automation & orchestration tooling",
      "Forward-compatible engineering practices",
    ],
    metric: "AI",
    metricLabel: "Native capability layer",
    visual: "innovation" as StoryVisual,
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.4)",
  },
  {
    id: "results",
    chapter: "04",
    label: "Results",
    title: "Results-Driven",
    headline: "Focused on measurable operational impact",
    description:
      "Our work is engineered to improve deployment speed, operational clarity, scalability, and long-term business performance.",
    philosophy:
      "Every initiative ties to metrics leadership can track—from latency to release cadence to cost of change.",
    outcomes: [
      "Faster, safer deployment velocity",
      "Clear operational & engineering telemetry",
      "Scalability that holds under growth",
    ],
    metric: "3×",
    metricLabel: "Avg. delivery acceleration",
    visual: "results" as StoryVisual,
    accent: "#34d399",
    glow: "rgba(52, 211, 153, 0.4)",
  },
  {
    id: "comprehensive",
    chapter: "05",
    label: "Comprehensive",
    title: "Comprehensive Approach",
    headline: "End-to-end transformation across the stack",
    description:
      "From infrastructure and software engineering to automation, AI, and operational consulting—we align every layer of the business transformation journey.",
    philosophy:
      "Transformation is a system problem—software, infrastructure, data, and operations must move together.",
    outcomes: [
      "Unified stack-wide engineering strategy",
      "Cross-layer automation & AI alignment",
      "Consulting tied to implementation outcomes",
    ],
    metric: "7",
    metricLabel: "Integrated disciplines",
    visual: "comprehensive" as StoryVisual,
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.4)",
  },
];

/** @deprecated Use storyChapters */
export const whyChooseUs = storyChapters;

export const whyTrustStats = [
  { value: "240+", label: "Programs delivered" },
  { value: "98%", label: "Retention rate" },
  { value: "4.2B", label: "Value engineered" },
];

export type OpsPhaseId = "optimize" | "facilitate" | "grow";

export const operationalPhases = [
  {
    id: "optimize" as OpsPhaseId,
    phase: "01",
    title: "Optimize",
    description:
      "We analyze and refine operational systems for clarity, efficiency, and scalable execution.",
    telemetry: ["process.map", "efficiency↑", "clarity.lock"],
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.35)",
  },
  {
    id: "facilitate" as OpsPhaseId,
    phase: "02",
    title: "Facilitate",
    description:
      "We provide guidance, training, and operational alignment that empowers teams to execute confidently.",
    telemetry: ["teams.sync", "enable.flow", "align.core"],
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.35)",
  },
  {
    id: "grow" as OpsPhaseId,
    phase: "03",
    title: "Grow",
    description:
      "We engineer measurable outcomes that scale operational performance and business growth.",
    telemetry: ["scale.out", "perf.accel", "growth.live"],
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.38)",
  },
];

/** @deprecated Use operationalPhases */
export const processSteps = operationalPhases.map((s) => ({
  step: s.phase,
  title: s.title,
  description: s.description,
}));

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

export const accreditations = [
  {
    id: "dnb",
    name: "Dun & Bradstreet",
    shortName: "D&B",
    description: "Verified business identity, credit profile, and operational transparency.",
    status: "Verified",
    logo: "/accreditations/dnb.svg",
    accent: "#6366f1",
  },
  {
    id: "bbb",
    name: "Better Business Bureau",
    shortName: "BBB",
    description: "Accredited business standards with commitment to ethical client practices.",
    status: "Accredited",
    logo: "/accreditations/bbb.svg",
    accent: "#06b6d4",
  },
  {
    id: "vancouver",
    name: "City of Vancouver",
    shortName: "Vancouver",
    description: "Licensed technology operator aligned with municipal business regulations.",
    status: "Licensed",
    logo: "/accreditations/vancouver.svg",
    accent: "#8b5cf6",
  },
];

export const trustBadges = [
  { label: "PIPEDA aligned", status: "active" as const },
  { label: "SOC 2 Type II", status: "progress" as const },
];

export const footerStatement = {
  primary: "Engineering what's next.",
  secondary: "Operational clarity at enterprise scale.",
};

export const systemStatusIndicators = [
  { id: "infra", label: "Infrastructure Online", state: "active" as const },
  { id: "pipeda", label: "PIPEDA Aligned", state: "active" as const },
  { id: "delivery", label: "Enterprise Delivery Ready", state: "active" as const },
  { id: "ai", label: "AI Systems Active", state: "active" as const },
];

export const footerNavLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#" },
  { label: "Security", href: "#" },
];

export const strategicPartners = [
  { id: "wise-wallets", name: "Wise Wallets", tag: "Fintech" },
  { id: "erik-madsen", name: "Erik Madsen", tag: "Advisory" },
  { id: "webnauts", name: "WebNauts", tag: "Technology" },
  { id: "webhive", name: "Webhive Digital", tag: "Growth" },
];

export const affiliatedVentures = [
  { id: "recyclorobo", name: "Recyclorobo" },
  { id: "eazy-return", name: "Eazy Return" },
  { id: "coast-to-coast", name: "Coast to Coast" },
  { id: "kik", name: "KIK" },
  { id: "goperiksa", name: "Goperiksa" },
  { id: "ignite-x", name: "Ignite-X.ai" },
  { id: "edge-mitra", name: "EDGE Mitra Teknologi" },
];

export const paymentMethods = [
  { id: "visa", name: "Visa" },
  { id: "mastercard", name: "Mastercard" },
  { id: "amex", name: "American Express" },
];

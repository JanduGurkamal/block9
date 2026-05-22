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

export const SITE = {
  name: "SCARAB TEC",
  shortName: "Scarab Tec",
  slogan: "Engineering Digital Solutions. Empowering Businesses.",
  email: "hello@scarabtec.com",
  year: 2026,
  tagline:
    "A technology company delivering intelligent software solutions, scalable SaaS platforms, and integrated enterprise systems that help businesses innovate, automate, and grow.",
  availability: "Accepting new business inquiries and partnerships",
  responseTime: "Within two business days",
  locations: ["Cairo", "London", "Remote"],
};

export const CLIENTS = [
  "SIGMA-SAFE",
  "SARHAN",
  "VIEW-TECH",
  "CUSTOM SOFTWARE",
  "SAAS PLATFORMS",
  "ERP & CRM",
  "AUTOMATION",
  "API INTEGRATION",
];

export interface Capability {
  index: string;
  title: string;
  description: string;
}

export const CAPABILITIES: Capability[] = [
  {
    index: "01",
    title: "Software Solutions",
    description: "Custom Business Software",
  },
  {
    index: "02",
    title: "Enterprise Solutions",
    description: "ERP & CRM Systems",
  },
  {
    index: "03",
    title: "SaaS Development",
    description: "Cloud-Based Platforms",
  },
  {
    index: "04",
    title: "Web Development",
    description: "Corporate Websites & Web Applications",
  },
  {
    index: "05",
    title: "Mobile Development",
    description: "Android & iOS Applications",
  },
  {
    index: "06",
    title: "Business Automation",
    description: "Workflow & Process Automation",
  },
  {
    index: "07",
    title: "AI Solutions",
    description: "AI Integration & Intelligent Systems",
  },
];

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export const STATS: StatItem[] = [
  { value: 7, label: "CORE SPECIALTIES" },
  { value: 3, suffix: "+", label: "DEPLOYED PLATFORMS" },
  { value: 100, suffix: "%", label: "TAILORED ARCHITECTURE" },
  { value: 24, suffix: "/7", label: "PLATFORM RELIABILITY" },
];

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description:
      "We map your business goals, bottlenecks, and existing systems to turn complex operational challenges into a clear technical blueprint.",
  },
  {
    index: "02",
    title: "Architecture",
    description:
      "System architecture, database models, UI/UX flows, and API integration points are designed and validated before development begins.",
  },
  {
    index: "03",
    title: "Engineering",
    description:
      "Iterative development across backend APIs, web & mobile interfaces, ERP/CRM modules, and automation workflows with full transparency.",
  },
  {
    index: "04",
    title: "Launch & Scale",
    description:
      "Comprehensive QA, smooth deployment, team onboarding, and ongoing engineering support to keep your business operating smarter as you grow.",
  },
];

export const TESTIMONIAL = {
  quote:
    "Scarab Tec transformed our complex daily operations into a single, dependable software platform — fast, intuitive, and engineered around how our business actually runs.",
  author: "Scarab Tec Partners",
  role: "ENTERPRISE SOFTWARE & DIGITAL SOLUTIONS",
};

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  bio: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Software Engineering",
    role: "Backend & Cloud Architecture",
    initials: "SE",
    bio: "Building scalable SaaS platforms, ERP/CRM systems, and secure, high-throughput APIs.",
  },
  {
    name: "Web & Mobile Product",
    role: "Frontend & UX Engineering",
    initials: "WM",
    bio: "Crafting fast, intuitive interfaces that turn complex business logic into effortless daily workflows.",
  },
  {
    name: "Automation & Integration",
    role: "Digital Transformation",
    initials: "AI",
    bio: "Connecting legacy tools, automating manual operations, and delivering reliable production launches.",
  },
];

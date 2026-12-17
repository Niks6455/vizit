/**
 * View-model for the mothilal-style page.
 * Facts come from app/_data/profile.ts (EN). Edit copy here; keep the data file as source of truth.
 */

import { profile } from "@/app/_data/profile";

const job = (company: string) => {
  const entry = profile.experience.find((item) => item.company === company);
  if (!entry) throw new Error(`Missing experience entry: ${company}`);
  return entry;
};

const work = (name: string) => {
  const entry = profile.projects.find((item) => item.name === name);
  if (!entry) throw new Error(`Missing project: ${name}`);
  return entry;
};

export const site = {
  url: "https://keykap.space",
  title: "Nikita Kapylov | Full-stack Developer",
  description: profile.summary,
  formEndpoint: "https://formsubmit.co/ajax/7929189niks64@gmail.com",
} as const;

export const person = {
  name: profile.name,
  firstName: "Nikita",
  lastName: "Kapylov",
  monogram: "N",
  role: profile.title,
  company: "SmartPlayer",
  companyUrl: "https://smartplayer.ru/",
  location: profile.location,
  email: "7929189niks64@gmail.com",
  availability: "Open to product work",
  heroBio:
    "I ship product web systems end to end — UI, API, business logic, and databases — with TypeScript, Node, React, and Vue.",
  links: {
    github: "https://github.com/Niks6455",
    telegram: "https://t.me/NiksKap",
    vk: "https://vk.com/nkapylov",
    resume: "/resume.pdf",
    site: "https://keykap.space",
  },
} as const;

export const marquee = {
  hero: ["TYPESCRIPT", "NODE", "EXPRESS", "REACT", "NEXT", "VUE", "POSTGRESQL", "MONGODB"],
  band: ["FULL PRODUCT CYCLE", "CLEAN ARCHITECTURE", "SYSTEMS THAT SCALE", "OPEN TO WORK"],
} as const;

export const about = {
  statement: "Interfaces, APIs, and databases — shipped as one product, not three handoffs.",
  paragraphs: [
    profile.summary,
    "I join a product team, lead a stream, or take a system that already exists and make it faster without breaking production. Comfortable owning the full cycle — discovery, architecture, build, launch, and support.",
  ],
  stats: ["TypeScript · Node · React · Vue", "Full product cycle", "Taganrog / Remote"],
} as const;

export interface SkillCategory {
  key: string;
  label: string;
  blurb: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    key: "backend",
    label: "Backend",
    blurb: "APIs and services that stay predictable in production.",
    skills: ["TypeScript", "Node.js", "Express", "REST API", "WebSocket", "Sequelize"],
  },
  {
    key: "data",
    label: "Data",
    blurb: "Models, queries, and CRUD that still feel fast as tables grow.",
    skills: ["PostgreSQL", "MongoDB", "Sequelize", "PgAdmin", "Database design"],
  },
  {
    key: "frontend",
    label: "Frontend",
    blurb: "Product UI in React and Vue, from forms to heavy tables.",
    skills: ["React", "Next.js", "Vue", "Nuxt", "TypeScript", "Tailwind CSS", "SCSS"],
  },
  {
    key: "state",
    label: "Product UI",
    blurb: "State, forms, and component systems I reach for on real products.",
    skills: ["Redux", "Zustand", "Pinia", "TanStack Query", "React Hook Form", "PrimeVue", "Material UI"],
  },
  {
    key: "delivery",
    label: "Delivery",
    blurb: "How the work gets into production and stays observable.",
    skills: ["Git", "Sentry", "Postman", "SSR", "SSG", "CSR", "Figma"],
  },
  {
    key: "practice",
    label: "Practice",
    blurb: "The way I like to work with a product team.",
    skills: ["Full product cycle", "Architecture", "Code review", "Tech debt", "Collaboration"],
  },
];

export interface TimelineEntry {
  kind: "work";
  title: string;
  org: string;
  orgUrl?: string;
  location: string;
  start: string;
  end: string;
  year: string;
  description: string;
  bullets: string[];
}

const smartPlayer = job("SmartPlayer");
const hantico = job("Hantico");
const rnd = job("Research & Development Center LLC");
const sova = job("SOVA-TECH");

export const timeline: TimelineEntry[] = [
  {
    kind: "work",
    title: smartPlayer.title,
    org: smartPlayer.company,
    orgUrl: "https://smartplayer.ru/",
    location: "Remote · Taganrog",
    start: "Nov 2025",
    end: "Present",
    year: "2025",
    description: "Digital Signage platform for centralized screen networks.",
    bullets: [...smartPlayer.bullets],
  },
  {
    kind: "work",
    title: hantico.title,
    org: hantico.company,
    orgUrl: "https://hantico.ru/",
    location: "Remote · Taganrog",
    start: "Mar 2025",
    end: "Nov 2025",
    year: "2025",
    description: "Taxi-fleet aggregator — client, API, and data flows.",
    bullets: [...hantico.bullets],
  },
  {
    kind: "work",
    title: rnd.title,
    org: rnd.company,
    location: "Taganrog",
    start: "Jun 2023",
    end: "Present · part-time",
    year: "2023",
    description: "Academic and corporate platforms, owned end to end.",
    bullets: [...rnd.bullets],
  },
  {
    kind: "work",
    title: sova.title,
    org: sova.company,
    orgUrl: "https://sova-tech.com",
    location: "Taganrog",
    start: "May 2022",
    end: "Jun 2023",
    year: "2022",
    description: "CRM for repair and maintenance.",
    bullets: [...sova.bullets],
  },
];

export interface Project {
  slug: string;
  title: string;
  problem: string;
  role: string;
  outcome: string;
  tags: string[];
  image?: string;
  links: { live?: string; repo?: string; video?: string };
  /** Bento sizing: lg = featured 2-col, tall = 1-col tall, wide = 2-col, sm = 1 cell */
  size: "lg" | "tall" | "wide" | "sm";
  /** Image already includes a device mockup — skip CSS laptop frame */
  preFramed?: boolean;
}

function projectFrom(
  name: string,
  extra: {
    slug: string;
    role: string;
    outcome: string;
    size: Project["size"];
    live?: string;
    preFramed?: boolean;
  },
): Project {
  const source = work(name);
  return {
    slug: extra.slug,
    title: source.name,
    problem: source.description,
    role: extra.role,
    outcome: extra.outcome,
    tags: (source.stack ?? []).slice(0, 5),
    image: source.images?.[0],
    links: { live: extra.live ?? source.href },
    size: extra.size,
    preFramed: extra.preFramed,
  };
}

export const projects: Project[] = [
  projectFrom("SmartPlayer", {
    slug: "smartplayer",
    role: "Full-stack on the editor, scheduling, device APIs, and playback sync.",
    outcome: "Central control of screen fleets used by brands like T-Bank, Hoff, Okey, and Dodo.",
    size: "lg",
    live: "https://smartplayer.ru/",
    preFramed: true,
  }),
  projectFrom("SportCut", {
    slug: "sportcut",
    role: "Editor UX, telestration tools, clip/playlist flows, and AI tracking modules.",
    outcome: "Coaches cut, tag, and annotate match video without foreign Sportscode-class pricing.",
    size: "sm",
    live: "https://sportcut.youchip.pro",
  }),
  projectFrom("Hantico", {
    slug: "hantico",
    role: "UI, REST, and real-time updates for fleets, drivers, and finance.",
    outcome: "A fleet CRM with Yandex integrations and tables built for large datasets.",
    size: "sm",
    live: "https://hantico.ru/",
  }),
  projectFrom("RUMC", {
    slug: "rumc",
    role: "Roles, cabinets, forms, and the data API for an inclusive platform.",
    outcome: "Students, universities, and employers share one accessible product.",
    size: "sm",
    live: "https://digitaltwin.sfedu.ru/",
  }),
  projectFrom("SSPS", {
    slug: "ssps",
    role: "Auth, submissions, and status pipelines on the client and the API.",
    outcome: "A conference service where materials move through real review states.",
    size: "sm",
    live: "https://ssas.sfedu.ru/",
  }),
  projectFrom("WORKLOAD", {
    slug: "workload",
    role: "Heavy CRUD: filters, roles, large tables, Sequelize, and PostgreSQL.",
    outcome: "Teaching load distributed through one system instead of scattered spreadsheets.",
    size: "lg",
  }),
  projectFrom("ICTIS", {
    slug: "ictis",
    role: "Cabinets, forms, and content workflows for the institute portal.",
    outcome: "Internal information for students, staff, and admins in one place.",
    size: "sm",
    live: "https://ictis.sfedu.ru/",
  }),
  projectFrom("SFedU applicants platform (ICTIS)", {
    slug: "abit-ictis",
    role: "Structure and navigation for programs, contests, and admission rules.",
    outcome: "Applicants can compare directions without hunting through scattered pages.",
    size: "sm",
    live: "https://abit-ictis.sfedu.ru/directions?level=1",
  }),
  projectFrom("SOVA-TECH", {
    slug: "sova-tech",
    role: "Frontend modules and API endpoints for repair and facility operations.",
    outcome: "Statuses, filters, and alerts — including Telegram — on one operational CRM.",
    size: "wide",
    live: "https://sova-tech.com",
  }),
];

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceMode {
  eyebrow: string;
  title: string;
  description: string;
}

export const services = {
  eyebrow: "Services",
  title: "Full cycle, or inside your team.",
  intro:
    "I can own a product end to end — from first discovery call to production and ongoing support — or plug into an existing team as a strong full-stack contributor or tech lead.",
  roadmapLabel: "Full product cycle",
  steps: [
    { title: "Discovery", description: "Goals, constraints, success metrics, and scope." },
    { title: "Research", description: "Users, competitors, risks, and technical options." },
    { title: "Architecture", description: "Domain model, API shape, data storage, and UX flows." },
    { title: "Build", description: "UI + API + DB: features, auth, integrations, quality." },
    { title: "Launch", description: "Deploy, CI/CD, monitoring, and production readiness." },
    { title: "Support", description: "Iterate, fix, optimize, and grow the product." },
  ] satisfies ServiceStep[],
  modes: [
    {
      eyebrow: "Collaboration",
      title: "Join your team",
      description:
        "I plug into existing squads: take ownership of features across frontend and backend, tighten delivery, and raise the bar on architecture and code quality.",
    },
    {
      eyebrow: "Leadership",
      title: "Lead & ship",
      description:
        "I can lead a small team or stream: break down work, review PRs, keep the roadmap honest, and drive the product from idea to stable release.",
    },
    {
      eyebrow: "Evolution",
      title: "Improve existing systems",
      description:
        "I take on mature products: audit the codebase, untangle tech debt, add features, fix bottlenecks, and modernize the stack without breaking production.",
    },
  ] satisfies ServiceMode[],
};

export interface Achievement {
  place: string;
  title: string;
  event: string;
  org: string;
}

/** Hackathon record from profile.achievements, split for the deck layout. */
export const achievements: Achievement[] = [
  {
    place: "Winner",
    title: "User engagement analytics for media content",
    event: "CuberGarden 19",
    org: "Neurotech",
  },
  {
    place: "Winner",
    title: "Host & DNS resolution checker",
    event: "Southern IT Forum 2025",
    org: "AEZA",
  },
  {
    place: "Winner",
    title: "Interactive office map",
    event: "CuberGarden 18",
    org: "IBS DUNICE",
  },
  {
    place: "Participant",
    title: "Product cases from IBS DUNICE and OJJETTO",
    event: "CuberGarden 16 / 17",
    org: "IBS DUNICE · OJJETTO",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "Who am I?",
    answer:
      "I'm a full-stack developer from Taganrog. I build product web systems end to end — from the interface through the API and the database — with clean architecture and apps that stay fast as data grows.",
  },
  {
    question: "What do I build with?",
    answer:
      "TypeScript on both sides. Backend: Node.js, Express, Sequelize, PostgreSQL, MongoDB, REST, and WebSocket. Frontend: React, Next.js, Vue, and Nuxt, plus Redux, Zustand, Pinia, and Tailwind.",
  },
  {
    question: "Can I own a product, or only join a team?",
    answer:
      "Both. I run a full cycle — discovery, architecture, build, launch, support — and I also join an existing squad, lead a small stream, or improve a system that is already in production.",
  },
  {
    question: "How can you reach me?",
    answer:
      "Email 7929189niks64@gmail.com, Telegram t.me/NiksKap, GitHub github.com/Niks6455, or VK vk.com/nkapylov. A PDF resume is at keykap.space/resume.pdf.",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Wins", href: "#achievements" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const contactChannels = [
  { label: "Email", value: person.email, href: `mailto:${person.email}` },
  { label: "Telegram", value: "@NiksKap", href: person.links.telegram },
  { label: "GitHub", value: "Niks6455", href: person.links.github },
  { label: "VK", value: "nkapylov", href: person.links.vk },
] as const;

export const footer = {
  blurb:
    "Full-stack product work: TypeScript, Node, Express, PostgreSQL, MongoDB, React, Next, Vue, and Nuxt. Open to new products and teams.",
  location: profile.location,
} as const;

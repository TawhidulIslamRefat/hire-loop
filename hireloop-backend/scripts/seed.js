import "dotenv/config";

import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import { connectDB, disconnectDB } from "../config/db.js";
import {
  Activity,
  Application,
  Company,
  Job,
  Payment,
  Plan,
  SavedJob,
  User,
} from "../models/index.js";

/**
 * Seeds the database with the content that used to live in
 * `src/app/_components/dashboard/data.js`, so every Figma screen stays
 * populated after the migration.
 *
 * Run with: npm run seed
 */

const SEED_PASSWORD = process.env.SEED_PASSWORD || "Password123!";

const now = Date.now();
const hoursAgo = (hours) => new Date(now - hours * 60 * 60 * 1000);
const daysAgo = (days) => new Date(now - days * 24 * 60 * 60 * 1000);
const daysAhead = (days) => new Date(now + days * 24 * 60 * 60 * 1000);

const PLANS = [
  {
    slug: "starter",
    name: "Starter",
    tagline: "Essentials to get moving",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
    highlighted: false,
    sortOrder: 1,
  },
  {
    slug: "growth",
    name: "Growth",
    tagline: "Everything you need to land the role",
    monthlyPrice: 1700,
    yearlyPrice: 15300,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
    highlighted: true,
    sortOrder: 2,
  },
  {
    slug: "pro",
    name: "Pro",
    tagline: "Advanced tools for a faster search",
    monthlyPrice: 2000,
    yearlyPrice: 18000,
    features: [
      "Everything in Growth",
      "Priority candidate badge",
      "Direct recruiter messaging",
      "Early access to new roles",
    ],
    highlighted: false,
    sortOrder: 3,
  },
  {
    slug: "premium",
    name: "Premium",
    tagline: "The full HireLoop experience",
    monthlyPrice: 9900,
    yearlyPrice: 89100,
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
    highlighted: false,
    sortOrder: 4,
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    tagline: "Hiring teams operating at scale",
    monthlyPrice: 129900,
    yearlyPrice: 1169100,
    features: [
      "Unlimited recruiter seats",
      "Custom pipelines and reports",
      "Dedicated success manager",
      "SSO and audit logs",
    ],
    highlighted: false,
    sortOrder: 5,
  },
];

const COMPANIES = [
  {
    name: "TechFlow Systems",
    slug: "techflow-systems",
    industry: "SaaS / Artificial Intelligence",
    size: "250 – 500 Employees",
    location: "San Francisco, CA",
    website: "techflow.systems",
    description: "Workflow automation for complex operational teams.",
  },
  {
    name: "FinGrid Solutions",
    slug: "fingrid-solutions",
    industry: "Fintech / SaaS",
    size: "100 – 250 Employees",
    location: "New York, NY",
    website: "fingrid.com",
    description: "The financial operations stack for modern treasury teams.",
  },
  {
    name: "CreativeStudio",
    slug: "creativestudio",
    industry: "Creative Tools",
    size: "50 – 100 Employees",
    location: "Austin, TX",
    website: "creativestudio.co",
    description: "Tools that help creative teams do their best work.",
  },
  {
    name: "HealthAI Corp",
    slug: "healthai-corp",
    industry: "Healthcare / AI",
    size: "100 – 250 Employees",
    location: "Boston, MA",
    website: "healthai.corp",
    description: "Applying foundation models to clinical documentation.",
  },
  {
    name: "HirePulse Network",
    slug: "hirepulse-network",
    industry: "HR Tech / SaaS",
    size: "250 – 500 Employees",
    location: "New York, NY",
    website: "hirepulse.network",
    description: "The hiring network behind thousands of growing teams.",
  },
  {
    name: "Vercel",
    slug: "vercel",
    industry: "Developer Tools",
    size: "500 – 1,000 Employees",
    location: "Remote, Global",
    website: "vercel.com",
    description: "The platform for the modern web.",
  },
  {
    name: "Linear",
    slug: "linear",
    industry: "Productivity Software",
    size: "100 – 250 Employees",
    location: "New York, NY",
    website: "linear.app",
    description: "Purpose-built tooling for planning and building products.",
  },
  {
    name: "Meta",
    slug: "meta",
    industry: "Social Technology",
    size: "10,000+ Employees",
    location: "Menlo Park, CA",
    website: "meta.com",
    description: "Products that connect billions of people.",
  },
  {
    name: "Spotify",
    slug: "spotify",
    industry: "Audio Streaming",
    size: "10,000+ Employees",
    location: "Stockholm, SE",
    website: "spotify.com",
    description: "Audio streaming and media services for the world.",
  },
  {
    name: "HirePulse Platform",
    slug: "hirepulse-platform",
    industry: "HR Tech",
    size: "500 – 1,000 Employees",
    location: "Berlin, Germany",
    website: "hirepulse.platform",
    description: "Infrastructure and reliability for the HirePulse network.",
  },
  {
    name: "Vanguard",
    slug: "vanguard",
    industry: "Financial Services",
    size: "10,000+ Employees",
    location: "Malvern, PA",
    website: "vanguard.com",
    description: "Long-term investing products that put clients first.",
  },
  {
    name: "CloudScale",
    slug: "cloudscale",
    industry: "Cloud Infrastructure",
    size: "1,000 – 5,000 Employees",
    location: "Seattle, WA",
    website: "cloudscale.io",
    description: "Observability and reliability for high-growth engineering teams.",
  },
  {
    name: "Humanize",
    slug: "humanize",
    industry: "Wellness Technology",
    size: "50 – 100 Employees",
    location: "Remote, US",
    website: "humanize.health",
    description: "Human-centred research and design partner for ambitious brands.",
  },
  {
    name: "Nexus Lab",
    slug: "nexus-lab",
    industry: "Design",
    size: "250 – 500 Employees",
    location: "San Francisco, CA",
    website: "nexuslab.design",
    description: "Product studio building calm, useful tools for modern teams.",
  },
  {
    name: "Quantum",
    slug: "quantum",
    industry: "Engineering",
    size: "100 – 250 Employees",
    location: "Austin, TX",
    website: "quantum.dev",
    description: "Infrastructure for the next decade of applied artificial intelligence.",
  },
];

const JOBS = [
  {
    slug: "senior-product-designer",
    title: "Senior Product Designer",
    company: "TechFlow Systems",
    location: "San Francisco, CA (Remote)",
    type: "full-time",
    workMode: "remote",
    seniority: "senior",
    category: "Design",
    salaryMin: 140000,
    salaryMax: 180000,
    salaryLabel: "$140k – $180k",
    easyApply: true,
    hot: false,
    publishedAt: hoursAgo(2),
    deadline: daysAhead(3),
    description:
      "At CloudScale AI, we are building the next generation of infrastructure monitoring tools. We are looking for a Senior Product Designer who is passionate about translating complex technical workflows into elegant, intuitive interfaces. You will be a key member of our design team, working closely with engineering and product leadership to define the vision for our core platform experience.",
    responsibilities: [
      "Lead the end-to-end design process for major platform features, from discovery to high-fidelity implementation.",
      "Collaborate with cross-functional partners to understand user needs and translate them into functional design requirements.",
      "Maintain and evolve our design system, ensuring consistency and accessibility across the entire product suite.",
      "Conduct user research and usability testing to validate design decisions and iterate based on feedback.",
    ],
    requirements: [
      "5+ years of experience designing complex B2B SaaS products or data-heavy applications.",
      "A strong portfolio showcasing your design process and problem-solving skills.",
    ],
    skills: ["Figma Expertise", "System Thinking", "UI/UX Design", "Basic Frontend"],
    benefits: ["Full Health & Dental", "Competitive 401k", "Latest Hardware Stipend", "Unlimited PTO"],
  },
  {
    slug: "lead-frontend-engineer",
    title: "Lead Frontend Engineer",
    company: "FinGrid Solutions",
    location: "New York, NY",
    type: "full-time",
    workMode: "hybrid",
    seniority: "lead",
    category: "Engineering",
    salaryMin: 165000,
    salaryMax: 210000,
    salaryLabel: "$165k – $210k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(1),
    deadline: daysAhead(30),
    description:
      "FinGrid Solutions is rebuilding the financial operations stack for modern treasury teams. As a Lead Frontend Engineer you will own the architecture of our React platform, mentor a team of engineers, and partner with design to ship fast, accessible, data-rich experiences.",
    responsibilities: [
      "Own the frontend architecture for the FinGrid treasury platform.",
      "Mentor engineers through code review and pairing.",
      "Partner with design and product to ship polished, accessible experiences.",
      "Drive performance budgets and observability for the web app.",
    ],
    requirements: [
      "6+ years of production JavaScript/TypeScript experience.",
      "Deep expertise with React and modern state-management patterns.",
      "Experience leading projects across multiple teams.",
    ],
    skills: ["React", "TypeScript", "Design Systems", "GraphQL"],
    benefits: ["Full Health & Dental", "Competitive 401k", "Latest Hardware Stipend", "Unlimited PTO"],
  },
  {
    slug: "ux-researcher",
    title: "UX Researcher",
    company: "CreativeStudio",
    location: "Austin, TX",
    type: "contract",
    workMode: "on-site",
    seniority: "mid",
    category: "Design",
    salaryMin: 110000,
    salaryMax: 145000,
    salaryLabel: "$110k – $145k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(3),
    deadline: daysAhead(45),
    description:
      "CreativeStudio is looking for a UX Researcher to help our product teams understand the people who use our creative tools. You will design mixed-method studies, synthesize findings, and turn them into actionable product direction.",
    responsibilities: [
      "Plan and run qualitative and quantitative research studies.",
      "Build a research repository that the whole company can use.",
      "Present insights to stakeholders with clear recommendations.",
    ],
    requirements: [
      "3+ years of UX research experience.",
      "Strong storytelling and facilitation skills.",
      "Experience with usability testing tools.",
    ],
    skills: ["User Interviews", "Usability Testing", "Survey Design"],
    benefits: ["Flexible schedule", "Remote stipend", "Learning budget", "Wellness allowance"],
  },
  {
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    company: "HealthAI Corp",
    location: "Boston, MA (Remote)",
    type: "full-time",
    workMode: "remote",
    seniority: "senior",
    category: "Engineering",
    salaryMin: 180000,
    salaryMax: 250000,
    salaryLabel: "$180k – $250k",
    easyApply: false,
    hot: true,
    publishedAt: hoursAgo(5),
    deadline: daysAhead(28),
    description:
      "HealthAI Corp is applying foundation models to clinical documentation so clinicians can spend more time with patients. You will design, train, and deploy models that run safely in regulated healthcare environments.",
    responsibilities: [
      "Build and evaluate NLP models for clinical documentation.",
      "Own model deployment, monitoring, and evaluation pipelines.",
      "Work with clinical experts to define safety requirements.",
    ],
    requirements: [
      "4+ years of applied ML experience.",
      "Strong Python and PyTorch fundamentals.",
      "Experience shipping models to production.",
    ],
    skills: ["Python", "PyTorch", "LLMs", "MLOps"],
    benefits: ["Full Health & Dental", "Equity", "Remote-first team", "Conference budget"],
  },
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    company: "HirePulse Network",
    location: "Remote (New York, USA)",
    type: "full-time",
    workMode: "remote",
    seniority: "mid",
    category: "Engineering",
    salaryMin: 25,
    salaryMax: 40,
    salaryCurrency: "EUR",
    salaryPeriod: "hour",
    salaryLabel: "€25 – €40 / hr",
    easyApply: true,
    hot: false,
    publishedAt: daysAgo(4),
    deadline: daysAhead(21),
    description:
      "We are looking for a Frontend Developer to join the HirePulse Network team. You will help build the next generation of hiring experiences used by thousands of companies every day.",
    responsibilities: [
      "Build responsive, accessible interfaces with React and Next.js.",
      "Work closely with designers to implement pixel-perfect experiences.",
      "Improve performance and maintain our component library.",
    ],
    requirements: [
      "3+ years of experience with React, TypeScript and modern state architectures.",
      "Solid understanding of DOM performance and component-driven design.",
      "Experience partnering closely with product teams and UI/UX designers.",
    ],
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    benefits: ["Full Health & Dental", "Competitive 401k", "Latest Hardware Stipend", "Unlimited PTO"],
  },
  {
    slug: "frontend-engineer",
    title: "Frontend Engineer",
    company: "Vercel",
    location: "Remote, Global",
    type: "full-time",
    workMode: "remote",
    seniority: "mid",
    category: "Engineering",
    salaryMin: 140000,
    salaryMax: 180000,
    salaryLabel: "$140k – $180k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(6),
    deadline: daysAhead(40),
    description:
      "Vercel is looking for a Frontend Engineer to help build the tools that power the modern web. You will work across the dashboard, design system, and developer experience surface area.",
    responsibilities: [
      "Ship product features across the Vercel dashboard.",
      "Contribute to our open-source design system.",
      "Improve accessibility and performance across the product.",
    ],
    requirements: [
      "Strong React and TypeScript skills.",
      "An eye for detail and interaction quality.",
      "Experience working asynchronously.",
    ],
    skills: ["React", "TypeScript", "Next.js", "CSS"],
    benefits: ["Remote-first", "Health & wellness", "Equity", "Home office budget"],
  },
  {
    slug: "staff-ux-researcher",
    title: "Staff UX Researcher",
    company: "Linear",
    location: "New York, NY (On-site)",
    type: "full-time",
    workMode: "on-site",
    seniority: "staff",
    category: "Design",
    salaryMin: 180000,
    salaryMax: 220000,
    salaryLabel: "$180k – $220k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(7),
    deadline: daysAhead(50),
    description:
      "Linear is hiring a Staff UX Researcher to shape how thousands of product teams plan and build. You will lead strategic research programs across the product.",
    responsibilities: [
      "Lead strategic research programs across multiple product areas.",
      "Build durable research processes and artifacts.",
      "Coach designers and PMs on research practice.",
    ],
    requirements: [
      "7+ years of product research experience.",
      "Experience with complex, technical products.",
      "Strong written communication.",
    ],
    skills: ["Research Strategy", "Mixed Methods", "Product Discovery"],
    benefits: ["Health & Dental", "Equity", "Learning budget", "Team offsites"],
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    company: "Meta",
    location: "Menlo Park, CA (Hybrid)",
    type: "full-time",
    workMode: "hybrid",
    seniority: "senior",
    category: "Engineering",
    salaryMin: 150000,
    salaryMax: 210000,
    salaryLabel: "$150k – $210k + Bonus",
    easyApply: true,
    hot: false,
    publishedAt: daysAgo(2),
    deadline: daysAhead(24),
    description:
      "Meta is looking for Full Stack Developers to build products that connect billions of people. You will work across web and mobile surfaces with a focus on quality and scale.",
    responsibilities: [
      "Design and build full-stack features at scale.",
      "Collaborate with product, design, and data science partners.",
      "Own reliability and performance of your surface area.",
    ],
    requirements: [
      "4+ years of full-stack development experience.",
      "Proficiency with React, GraphQL and backend services.",
      "Experience with large-scale systems.",
    ],
    skills: ["React", "GraphQL", "Node.js", "Relational Databases"],
    benefits: ["Health & Dental", "401k matching", "Wellness stipend", "Parental leave"],
  },
  {
    slug: "design-systems-lead",
    title: "Design Systems Lead",
    company: "Spotify",
    location: "Remote, USA",
    type: "full-time",
    workMode: "remote",
    seniority: "lead",
    category: "Design",
    salaryMin: 190000,
    salaryMax: 240000,
    salaryLabel: "$190k – $240k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(7),
    deadline: daysAhead(12),
    description:
      "Spotify is looking for a Design Systems Lead to evolve our design language across web, mobile, and TV. You will lead a multidisciplinary team of designers and engineers.",
    responsibilities: [
      "Set the vision and roadmap for Spotify's design system.",
      "Lead a team of designers and engineers.",
      "Partner with brand and accessibility teams.",
    ],
    requirements: [
      "6+ years in design systems or frontend platform roles.",
      "Experience leading design system teams.",
      "Deep knowledge of accessibility standards.",
    ],
    skills: ["Design Systems", "Figma", "React", "Accessibility"],
    benefits: ["Health & Dental", "Equity", "Flexible work", "Learning budget"],
  },
  {
    slug: "devops-specialist",
    title: "DevOps Specialist",
    company: "HirePulse Platform",
    location: "Berlin, Germany",
    type: "full-time",
    workMode: "on-site",
    seniority: "senior",
    category: "Infrastructure",
    salaryMin: 95000,
    salaryMax: 120000,
    salaryCurrency: "EUR",
    salaryLabel: "€95k – €120k / yr",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(2),
    deadline: daysAhead(60),
    description:
      "HirePulse Platform is hiring a DevOps Specialist to own our cloud infrastructure and developer platform. You will improve reliability, reduce deployment friction, and keep our services fast.",
    responsibilities: [
      "Own Terraform and Kubernetes infrastructure.",
      "Build golden paths for service deployment.",
      "Lead incident response and reliability work.",
    ],
    requirements: [
      "4+ years of DevOps or SRE experience.",
      "Deep knowledge of AWS and Kubernetes.",
      "Strong scripting skills.",
    ],
    skills: ["AWS", "Kubernetes", "Terraform", "Observability"],
    benefits: ["Health & Dental", "Relocation support", "Learning budget", "Public transport"],
  },
  {
    slug: "product-marketing-lead",
    title: "Product Marketing Lead",
    company: "HirePulse Network",
    location: "Remote (EU/US)",
    type: "full-time",
    workMode: "remote",
    seniority: "lead",
    category: "Marketing",
    salaryMin: 80000,
    salaryMax: 105000,
    salaryCurrency: "EUR",
    salaryLabel: "€80k – €105k / yr",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(5),
    deadline: daysAhead(75),
    description:
      "We are looking for a Product Marketing Lead to tell the HirePulse story. You will own positioning, launch strategy, and sales enablement across our hiring products.",
    responsibilities: [
      "Own product positioning and messaging.",
      "Lead go-to-market strategy for major launches.",
      "Partner with sales on enablement materials.",
    ],
    requirements: [
      "5+ years of product marketing experience.",
      "Strong writing and storytelling skills.",
      "Experience in B2B SaaS.",
    ],
    skills: ["Positioning", "Go-to-market", "Content Strategy"],
    benefits: ["Health & Dental", "Remote-first", "Learning budget", "Annual offsite"],
  },
  {
    slug: "qa-automation-engineer",
    title: "QA Automation Engineer",
    company: "HirePulse Platform",
    location: "Berlin, Germany (Hybrid)",
    type: "part-time",
    workMode: "hybrid",
    seniority: "mid",
    category: "Quality",
    salaryMin: 35,
    salaryMax: 50,
    salaryCurrency: "EUR",
    salaryPeriod: "hour",
    salaryLabel: "€35 – €50 / hr",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(1),
    deadline: daysAgo(30),
    status: "expired",
    description:
      "HirePulse Platform is looking for a part-time QA Automation Engineer to harden our release pipeline. You will build end-to-end test coverage for our web app and API.",
    responsibilities: [
      "Build and maintain Playwright end-to-end tests.",
      "Own the quality gates in CI.",
      "Triage flaky tests and improve reliability.",
    ],
    requirements: [
      "2+ years of test automation experience.",
      "Experience with Playwright or Cypress.",
      "Comfortable working in CI/CD environments.",
    ],
    skills: ["Playwright", "JavaScript", "CI/CD", "API Testing"],
    benefits: ["Flexible hours", "Remote-friendly", "Learning budget", "Wellness allowance"],
  },
  {
    slug: "marketing-director",
    title: "Marketing Director",
    company: "Vanguard",
    location: "Malvern, PA (Hybrid)",
    type: "full-time",
    workMode: "hybrid",
    seniority: "director",
    category: "Marketing",
    salaryMin: 150000,
    salaryMax: 190000,
    salaryLabel: "$150k – $190k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(3),
    deadline: daysAhead(55),
    description:
      "Vanguard is looking for a Marketing Director to lead brand and growth marketing for our retail investor products.",
    responsibilities: [
      "Lead a team of marketing managers.",
      "Own the annual marketing plan and budget.",
      "Partner with product and analytics teams.",
    ],
    requirements: [
      "8+ years of marketing leadership experience.",
      "Experience in financial services.",
      "Strong analytical skills.",
    ],
    skills: ["Brand Strategy", "Growth Marketing", "Team Leadership"],
    benefits: ["Health & Dental", "401k matching", "Profit sharing", "Tuition support"],
  },
  {
    slug: "backend-architect",
    title: "Backend Architect",
    company: "CloudScale",
    location: "Seattle, WA (Remote)",
    type: "full-time",
    workMode: "remote",
    seniority: "staff",
    category: "Engineering",
    salaryMin: 200000,
    salaryMax: 260000,
    salaryLabel: "$200k – $260k",
    easyApply: true,
    hot: true,
    publishedAt: daysAgo(1),
    deadline: daysAhead(32),
    description:
      "CloudScale is hiring a Backend Architect to design the next generation of our infrastructure platform. You will set technical direction across services and teams.",
    responsibilities: [
      "Define architecture for distributed services.",
      "Mentor senior engineers across the organization.",
      "Partner with product on technical strategy.",
    ],
    requirements: [
      "10+ years of backend engineering experience.",
      "Experience designing large-scale distributed systems.",
      "Strong communication skills.",
    ],
    skills: ["Distributed Systems", "Go", "Kubernetes", "PostgreSQL"],
    benefits: ["Health & Dental", "Equity", "Remote-first", "Hardware budget"],
  },
  {
    slug: "ux-research-lead",
    title: "UX Research Lead",
    company: "Humanize",
    location: "Remote (US)",
    type: "full-time",
    workMode: "hybrid",
    seniority: "lead",
    category: "Design",
    salaryMin: 170000,
    salaryMax: 215000,
    salaryLabel: "$170k – $215k",
    easyApply: false,
    hot: false,
    publishedAt: daysAgo(4),
    deadline: daysAhead(48),
    description:
      "Humanize is looking for a UX Research Lead to build our research practice from the ground up and help teams make evidence-based product decisions.",
    responsibilities: [
      "Build the research practice and team.",
      "Lead discovery for new product bets.",
      "Turn insights into measurable product outcomes.",
    ],
    requirements: [
      "6+ years of UX research experience.",
      "Experience building research teams.",
      "Strong facilitation skills.",
    ],
    skills: ["Research Operations", "Qualitative Research", "Strategy"],
    benefits: ["Health & Dental", "Equity", "Remote-first", "Learning budget"],
  },
];

const USERS = [
  {
    key: "jane",
    name: "Jane Doe",
    email: "jane.doe@example.com",
    role: "candidate",
    headline: "Senior UX/UI Designer",
    bio: "Passionate designer with 5+ years of experience crafting user-centric digital experiences for SaaS products and marketplaces.",
    skills: ["Figma", "UI Design", "Prototyping"],
    location: "New York, USA",
    resumeName: "Jane_Doe_Resume_2023.pdf",
    planSlug: "growth",
    planBilling: "monthly",
    planRenewsAt: daysAhead(18),
  },
  {
    key: "alex",
    name: "Alex Sterling",
    email: "alex.sterling@hirepulse.network",
    role: "recruiter",
    headline: "Senior Technical Recruiter",
    bio: "Recruiter helping engineering teams hire thoughtful builders. I focus on candidate experience, structured interviews and transparent processes.",
    skills: ["Sourcing", "Interviewing", "Employer Branding"],
    location: "London, UK",
    company: "HirePulse Network",
    planSlug: "premium",
    planBilling: "yearly",
    planRenewsAt: daysAhead(120),
  },
  {
    key: "admin",
    name: "Alex Rivera",
    email: "admin@hireloop.com",
    role: "admin",
    headline: "Platform Administrator",
    bio: "Operating the HireLoop marketplace: trust & safety, growth analytics and platform operations.",
    skills: ["Operations", "Trust & Safety", "Analytics"],
    location: "Remote",
  },
  {
    key: "julianne",
    name: "Julianne Moore",
    email: "julianne.moore@example.com",
    role: "candidate",
    headline: "Senior Product Designer",
    skills: ["Product Design", "Design Systems"],
    location: "Brooklyn, NY",
    planSlug: "pro",
    planBilling: "monthly",
  },
  {
    key: "robert",
    name: "Robert Downey",
    email: "robert.downey@example.com",
    role: "candidate",
    headline: "Backend Engineer",
    skills: ["Go", "Node.js", "PostgreSQL"],
    location: "Austin, TX",
  },
  {
    key: "emma",
    name: "Emma Stone",
    email: "emma.stone@example.com",
    role: "candidate",
    headline: "Marketing Lead",
    skills: ["Brand Strategy", "Content"],
    location: "Los Angeles, CA",
  },
  {
    key: "chris",
    name: "Chris Pratt",
    email: "chris.pratt@example.com",
    role: "candidate",
    headline: "Product Manager",
    skills: ["Roadmapping", "Analytics"],
    location: "Seattle, WA",
  },
  {
    key: "priya",
    name: "Priya Shah",
    email: "priya.shah@example.com",
    role: "candidate",
    headline: "Frontend Engineer",
    skills: ["React", "TypeScript", "Accessibility"],
    location: "London, UK",
  },
  {
    key: "jordan",
    name: "Jordan Davis",
    email: "jordan.davis@example.com",
    role: "candidate",
    headline: "Product Designer",
    skills: ["Figma", "Prototyping"],
    location: "Chicago, IL",
  },
  {
    key: "marcus",
    name: "Marcus Webb",
    email: "m.webb@outlook.com",
    role: "candidate",
    status: "suspended",
    headline: "Data Analyst",
    skills: ["SQL", "Python"],
    location: "Toronto, CA",
  },
  {
    key: "liam",
    name: "Liam Chen",
    email: "liam.chen@gmail.com",
    role: "candidate",
    headline: "Full Stack Developer",
    skills: ["React", "Node.js"],
    location: "Vancouver, CA",
  },
  {
    key: "elena",
    name: "Elena Rodriguez",
    email: "elena.r@talentflow.io",
    role: "recruiter",
    headline: "Talent Partner",
    company: "Nexus Lab",
  },
  {
    key: "tom",
    name: "Tom Hiddleston",
    email: "t.hiddles@loki-tech.com",
    role: "recruiter",
    headline: "Head of Talent",
    company: "Quantum",
  },
  {
    key: "marcusrec",
    name: "Marcus King",
    email: "marcus.k@techcorp.io",
    role: "recruiter",
    headline: "Engineering Manager",
    company: "TechFlow Systems",
    planSlug: "enterprise",
    planBilling: "monthly",
  },
  {
    key: "sarah",
    name: "Sarah Jenkins",
    email: "sarah.k@techflow.io",
    role: "recruiter",
    headline: "Design Director",
    company: "CreativeStudio",
    planSlug: "pro",
    planBilling: "yearly",
  },
];

const SAVED_JOB_SLUGS = [
  "senior-product-designer",
  "frontend-engineer",
  "staff-ux-researcher",
  "full-stack-developer",
  "design-systems-lead",
];

const JANE_APPLICATIONS = [
  { slug: "senior-product-designer", status: "review", days: 0.1, experience: 6 },
  { slug: "ux-researcher", status: "shortlisted", days: 4, experience: 6 },
  { slug: "machine-learning-engineer", status: "offered", days: 14, experience: 6 },
  { slug: "backend-architect", status: "rejected", days: 7, experience: 6 },
  { slug: "frontend-developer", status: "applied", days: 0.5, experience: 6 },
];

const RECRUITER_APPLICATIONS = [
  { slug: "frontend-developer", user: "julianne", status: "interviewing", days: 2, experience: 6 },
  { slug: "frontend-developer", user: "robert", status: "applied", days: 1, experience: 4 },
  { slug: "product-marketing-lead", user: "emma", status: "review", days: 3, experience: 8 },
  { slug: "lead-frontend-engineer", user: "chris", status: "rejected", days: 5, experience: 5 },
  { slug: "frontend-developer", user: "priya", status: "shortlisted", days: 4, experience: 5 },
];

const ACTIVITIES = [
  {
    type: "application_update",
    message:
      "Application for Senior Product Designer at TechFlow Systems updated to 'Under Review'",
    highlight: "Under Review",
    createdAt: hoursAgo(2),
  },
  {
    type: "job_alert",
    message: "New Job Alert: Lead Frontend Engineer at FinGrid Solutions matches your profile.",
    createdAt: hoursAgo(5),
  },
  {
    type: "message",
    message: "You have a new message from Sarah Jenkins (Hiring Manager at CloudOps).",
    createdAt: daysAgo(1),
  },
  {
    type: "application_update",
    message: "Application for UX Researcher at CreativeStudio moved to 'Shortlisted'.",
    highlight: "Shortlisted",
    createdAt: daysAgo(2),
  },
  {
    type: "job_alert",
    message: "New Job Alert: Backend Architect at CloudScale matches your profile.",
    createdAt: daysAgo(3),
  },
  {
    type: "message",
    message: "Your interview with HealthAI Corp is confirmed for Friday at 10:00.",
    createdAt: daysAgo(4),
  },
];

const BILLING_HISTORY = [
  { planSlug: "growth", billing: "monthly", amount: 2900, status: "succeeded", days: 0.3, email: "jane.doe@example.com", user: "jane" },
  { planSlug: "growth", billing: "monthly", amount: 2900, status: "succeeded", days: 31, email: "jane.doe@example.com", user: "jane" },
  { planSlug: "growth", billing: "monthly", amount: 2900, status: "succeeded", days: 62, email: "jane.doe@example.com", user: "jane" },
  { planSlug: "starter", billing: "monthly", amount: 1200, status: "succeeded", days: 93, email: "jane.doe@example.com", user: "jane" },
  { planSlug: "enterprise", billing: "monthly", amount: 450000, status: "succeeded", days: 0.2, email: "jordan.daniels@enterprise.co", user: "marcusrec" },
  { planSlug: "pro", billing: "monthly", amount: 29900, status: "succeeded", days: 1, email: "sarah.k@techflow.io", user: "sarah" },
  { planSlug: "starter", billing: "monthly", amount: 4900, status: "pending", days: 2, email: "marcus.lee@gmail.com", user: "liam" },
  { planSlug: "enterprise", billing: "yearly", amount: 1200000, status: "failed", days: 9, email: "e.lopez@globalfoundries.com", user: "marcus" },
  { planSlug: "premium", billing: "yearly", amount: 49900, status: "succeeded", days: 4, email: "sarah.j@creativestudio.com" },
  { planSlug: "enterprise", billing: "monthly", amount: 129900, status: "succeeded", days: 6, email: "marcus.k@techcorp.io", user: "marcusrec" },
];

const ADMIN_USER_ROWS = [
  { user: "jordan", action: "Make Recruiter" },
  { user: "elena", action: "Make Seeker" },
  { user: "marcus", action: "Activate" },
  { user: "tom", action: "Make Seeker" },
  { user: "priya", action: "Make Recruiter" },
  { user: "liam", action: "Make Recruiter" },
];

async function main() {
  await connectDB();

  console.log("Clearing existing data…");
  await Promise.all([
    Activity.deleteMany({}),
    Application.deleteMany({}),
    SavedJob.deleteMany({}),
    Payment.deleteMany({}),
    Job.deleteMany({}),
    User.deleteMany({}),
    Company.deleteMany({}),
    Plan.deleteMany({}),
  ]);

  console.log("Seeding plans…");
  const plans = await Plan.insertMany(PLANS);
  const planBySlug = Object.fromEntries(plans.map((plan) => [plan.slug, plan]));

  console.log("Seeding companies…");
  const companies = await Company.insertMany(COMPANIES);
  const companyByName = Object.fromEntries(companies.map((company) => [company.name, company]));

  console.log("Seeding users…");
  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 12);
  const users = {};

  for (const user of USERS) {
    const {
      key,
      company,
      planSlug,
      planBilling,
      planRenewsAt,
      ...data
    } = user;

    users[key] = await User.create({
      ...data,
      passwordHash,
      emailVerified: new Date(),
      companyId: company ? companyByName[company]?._id : undefined,
      planId: planSlug ? planBySlug[planSlug]?._id : undefined,
      planBilling: planBilling ?? "monthly",
      planRenewsAt: planRenewsAt ?? null,
    });
  }

  console.log("Seeding jobs…");
  const jobs = {};

  for (const job of JOBS) {
    const { company, ...data } = job;
    const companyRecord = companyByName[company];

    if (!companyRecord) {
      throw new Error(`Seed job "${job.slug}" references unknown company "${company}"`);
    }

    const postedById =
      company === "HirePulse Network"
        ? users.alex?._id
        : company === "HirePulse Platform"
          ? users.marcusrec?._id
          : undefined;

    jobs[data.slug] = await Job.create({
      ...data,
      salaryCurrency: data.salaryCurrency ?? "USD",
      salaryPeriod: data.salaryPeriod ?? "year",
      status: data.status ?? "active",
      isRemote: data.workMode === "remote",
      companyId: companyRecord._id,
      postedById,
    });
  }

  console.log("Seeding saved jobs…");
  await SavedJob.insertMany(
    SAVED_JOB_SLUGS.map((slug, index) => ({
      userId: users.jane._id,
      jobId: jobs[slug]._id,
      createdAt: daysAgo(index * 2 + 0.1),
    })),
  );

  console.log("Seeding applications…");
  await Application.insertMany([
    ...JANE_APPLICATIONS.map((application) => ({
      jobId: jobs[application.slug]._id,
      applicantId: users.jane._id,
      status: application.status,
      experienceYears: application.experience,
      createdAt: daysAgo(application.days),
    })),
    ...RECRUITER_APPLICATIONS.map((application) => ({
      jobId: jobs[application.slug]._id,
      applicantId: users[application.user]._id,
      status: application.status,
      experienceYears: application.experience,
      createdAt: daysAgo(application.days),
    })),
  ]);

  console.log("Seeding activity feed…");
  await Activity.insertMany(
    ACTIVITIES.map((activity) => ({
      ...activity,
      userId: users.jane._id,
    })),
  );

  console.log("Seeding payments…");
  for (const [index, payment] of BILLING_HISTORY.entries()) {
    const { days, user, ...data } = payment;
    const plan = planBySlug[data.planSlug];

    await Payment.create({
      ...data,
      planId: plan?._id,
      userId: user ? users[user]?._id : undefined,
      stripeSessionId: `seed_cs_${String(index + 1).padStart(4, "0")}`,
      createdAt: daysAgo(days),
    });
  }

  console.log("Seeding admin notes…");
  for (const [index, row] of ADMIN_USER_ROWS.entries()) {
    const user = users[row.user];

    if (!user) continue;

    await Activity.create({
      userId: users.admin._id,
      type: "admin_note",
      message: `${user.name} (${user.role}) — ${row.action}`,
      createdAt: daysAgo(index + 1),
    });
  }

  await Promise.all([
    Plan.syncIndexes(),
    Company.syncIndexes(),
    User.syncIndexes(),
    Job.syncIndexes(),
    SavedJob.syncIndexes(),
    Application.syncIndexes(),
    Payment.syncIndexes(),
    Activity.syncIndexes(),
  ]);

  console.log("\nSeed complete.");
  console.log(`Login with any seeded account using the password: ${SEED_PASSWORD}`);
  console.log("  Candidate: jane.doe@example.com");
  console.log("  Recruiter: alex.sterling@hirepulse.network");
  console.log("  Admin:     admin@hireloop.com");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
    await mongoose.connection.close().catch(() => {});
  });

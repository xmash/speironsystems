import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  HeartPulse,
  Landmark,
  Layers,
  LineChart,
  Monitor,
  Package,
  RefreshCw,
  Rocket,
  Server,
  Shield,
  ShoppingCart,
  Smartphone,
  Users,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

export type CardItem = {
  title: string;
  body: string;
  icon?: LucideIcon;
};

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
};

export type ServiceDetail = {
  intro: string;
  highlights: CardItem[];
  capabilities: CardItem[];
  ctaTitle: string;
  ctaBody: string;
};

export const aboutExpertise: CardItem[] = [
  {
    icon: Code2,
    title: "Application development",
    body: "Full-stack teams that ship production software — from greenfield builds to legacy rescue missions.",
  },
  {
    icon: Layers,
    title: "Oracle & Salesforce",
    body: "Deep bench in enterprise CRM and ERP — implementation, customization, and lifecycle support.",
  },
  {
    icon: Shield,
    title: "Cyber security & DevOps",
    body: "Secure pipelines, hardened infrastructure, and engineers who think in threats and uptime.",
  },
  {
    icon: Brain,
    title: "AI & machine learning",
    body: "Practical ML talent — model development, MLOps, and data science embedded in your roadmap.",
  },
  {
    icon: Monitor,
    title: "UI/UX & product",
    body: "Designers and front-end engineers who balance aesthetics with conversion and accessibility.",
  },
  {
    icon: Workflow,
    title: "Project & program delivery",
    body: "PMs and scrum leads who keep complex, multi-vendor programs on track and on budget.",
  },
];

export const aboutTestimonials: Testimonial[] = [
  {
    quote:
      "He's very bright and stays current with many IT sectors. Combined with his vast experience and deep industry connections, he makes a great partner for almost any digital project.",
    name: "Allan Todd",
  },
  {
    quote:
      "Knowledgeable, skilled, and personable in our discussion of a website audit and redesign. I hope to work with him again and would highly recommend his services.",
    name: "Clio Soiffer",
  },
  {
    quote:
      "Great experience learning about all the services they offer. Great value with a friendly and professional staff.",
    name: "Sanji Setty",
  },
  {
    quote: "They're legit — I've loved working with them on startup projects and they know their stuff.",
    name: "Mike Kilcoyne",
  },
  {
    quote: "Their Salesforce consulting expertise is useful to move any company forward.",
    name: "Nicole Bernal",
  },
  {
    quote: "E-commerce is not easy — they made my whole life easier than easy.",
    name: "Serenity Goggins",
  },
];

export const processSteps: CardItem[] = [
  {
    icon: Users,
    title: "Consultation first",
    body: "Every engagement starts with understanding your goals, constraints, and timeline — not a sales pitch.",
  },
  {
    icon: LineChart,
    title: "Tailored strategy",
    body: "We size the approach to your organization — startup, mid-market, or enterprise — and match the right model.",
  },
  {
    icon: Rocket,
    title: "Rapid deployment",
    body: "Pre-vetted talent and proven delivery playbooks mean you see momentum within days, not months.",
  },
  {
    icon: RefreshCw,
    title: "Continuous partnership",
    body: "Staffing, managed services, or project delivery — we stay engaged as your needs evolve.",
  },
];

export const contactReasons: CardItem[] = [
  {
    icon: Users,
    title: "Hiring & staffing",
    body: "Contract, contract-to-hire, or direct placement — we fill roles across engineering, verification, and IT.",
  },
  {
    icon: Server,
    title: "Managed services",
    body: "Offload operations to our team and focus on growth while we keep your stack running.",
  },
  {
    icon: Rocket,
    title: "Digital transformation",
    body: "Free digital maturity assessment and a roadmap to modernize processes, platforms, and data.",
  },
  {
    icon: Briefcase,
    title: "Join our team",
    body: "Explore open roles or send your resume — we'll reach out when there's a match.",
  },
];

export const careerPerks: CardItem[] = [
  {
    icon: Globe,
    title: "National reach",
    body: "Roles across the US — from Silicon Valley firmware to enterprise .NET teams on the East Coast.",
  },
  {
    icon: Zap,
    title: "Fast placement",
    body: "Dedicated account managers who advocate for you throughout the assignment lifecycle.",
  },
  {
    icon: Layers,
    title: "Diverse projects",
    body: "Work with Fortune 500 enterprises, high-growth startups, and everything in between.",
  },
  {
    icon: HeartPulse,
    title: "Benefits & support",
    body: "Consultant benefits, competitive pay, and a team that picks up the phone when you need help.",
  },
];

export const faqCategories: CardItem[] = [
  {
    icon: Users,
    title: "Staffing & placements",
    body: "Contract, temp-to-hire, direct hire, and on-site recruiter programs.",
  },
  {
    icon: Rocket,
    title: "Digital assessment",
    body: "Free online maturity evaluation with actionable insights for your organization.",
  },
  {
    icon: Wrench,
    title: "Professional services",
    body: "Consulting, NOC, data center, and full-lifecycle software engineering.",
  },
  {
    icon: LineChart,
    title: "Fees & engagement",
    body: "Transparent pricing — competitive percentages and fair hourly markups.",
  },
];

export const partnerPillars: CardItem[] = [
  {
    icon: Layers,
    title: "Comprehensive services",
    body: "Staff anything, build everything — our offerings help you manage clients and execute your vision with ease.",
  },
  {
    icon: Cpu,
    title: "Expert solutions",
    body: "Technology-specific specialists dedicated to advancing your organization toward digital maturity.",
  },
  {
    icon: Zap,
    title: "Innovative tools",
    body: "Proprietary platforms that give you the candidates, connections, and tools to scale faster.",
  },
];

export const partnerSteps: CardItem[] = [
  {
    title: "Align on opportunity",
    body: "We map your client base, service gaps, and growth targets — then identify where Speiron amplifies your reach.",
  },
  {
    title: "Co-deliver with confidence",
    body: "Your brand stays front and center. We provide the bench — staffing, engineering, or managed services — under your umbrella.",
  },
  {
    title: "Measure and grow",
    body: "Shared KPIs, regular check-ins, and a partnership built on delivery quality, not just referrals.",
  },
];

export const serviceDetails: Record<string, ServiceDetail> = {
  "digital-transformation": {
    intro:
      "For over two decades Speiron has been a dependable partner in digital transformation — offering cross-border capabilities, client-centered solutions, and strategies precisely sized for your organization.",
    highlights: [
      {
        icon: LineChart,
        title: "Digital maturity assessment",
        body: "Identify strengths and weaknesses with a structured evaluation — your score correlates directly with revenue growth and profit margins.",
      },
      {
        icon: Globe,
        title: "Cross-border delivery",
        body: "Flexible onshore, nearshore, and offshore models so you get the right talent at the right cost without sacrificing quality.",
      },
      {
        icon: RefreshCw,
        title: "Modernization roadmaps",
        body: "From legacy systems to cloud-native platforms — we build phased plans that minimize disruption and maximize ROI.",
      },
    ],
    capabilities: [
      { icon: Cloud, title: "Cloud migration", body: "Move workloads to AWS, Azure, or GCP with confidence and clear milestones." },
      { icon: Workflow, title: "Process automation", body: "Streamline manual workflows with intelligent automation and integration." },
      { icon: Shield, title: "Security & compliance", body: "Bake security into transformation — not bolt it on after the fact." },
    ],
    ctaTitle: "Ready for your digital maturity assessment?",
    ctaBody: "It's free, online, and designed to give you actionable insights — not a sales deck.",
  },
  "staffing-and-talent": {
    intro:
      "Speiron's mastery of staffing — expert recruiters, extensive networks, personalized solutions, and adaptability — makes us the partner of choice for clients and candidates alike.",
    highlights: [
      {
        icon: Users,
        title: "IT resourcing",
        body: "Boutique provider on many models — offshoring, onshoring, and augmentation. Just ask and we'll show you the options.",
      },
      {
        icon: Cpu,
        title: "Engineering talent",
        body: "We're engineers ourselves — we understand technical depth and can vet candidates others miss.",
      },
      {
        icon: Landmark,
        title: "Professional roles",
        body: "Non-IT resourcing across domains where good people make the difference between stagnation and results.",
      },
    ],
    capabilities: [
      { icon: Smartphone, title: "Telecom", body: "Carriers, device makers, and equipment manufacturers in the mobile ecosystem." },
      { icon: HeartPulse, title: "Healthcare", body: "Patient care, monitoring, diagnosis, and treatment — the talent healthcare deserves." },
      { icon: Landmark, title: "Financial services", body: "Retail, investment, federal, and corporate banking institutions." },
      { icon: Package, title: "Logistics", body: "Supply chain professionals who streamline operations end to end." },
      { icon: ShoppingCart, title: "Hospitality", body: "Experienced staff who elevate the guest experience." },
      { icon: Monitor, title: "Technology", body: "Social, gaming, media, networking, and open-source companies." },
    ],
    ctaTitle: "Your clients deserve the best",
    ctaBody: "Whether Fortune 500 or a buzzing startup — we'll build a gratifying, long-lasting collaboration.",
  },
  "managed-services": {
    intro:
      "Modern, agile managed services are essential as businesses adopt new engineering and digital technologies. We design, develop, and implement the right solutions to enhance outcomes, enable smarter decisions, and automate processes.",
    highlights: [
      {
        icon: Server,
        title: "Tailored operations",
        body: "Support, maintenance, operations, and enhancements — sized to your SLA requirements and stakeholder expectations.",
      },
      {
        icon: Shield,
        title: "Certainty of outcomes",
        body: "Deep domain knowledge and global partnerships so you focus on core business with confidence.",
      },
      {
        icon: Wrench,
        title: "Cross-industry expertise",
        body: "Technology and digital engineering skills that empower clients to innovate faster.",
      },
    ],
    capabilities: [
      { icon: LineChart, title: "Consulting", body: "Expert advice to optimize operations, improve efficiency, and hit goals." },
      { icon: ShoppingCart, title: "E-commerce", body: "Inventory, fulfillment, and customer support for seamless online operations." },
      { icon: RefreshCw, title: "Subscription", body: "Billing, retention, and content delivery for recurring-revenue businesses." },
      { icon: Cloud, title: "SaaS operations", body: "Infrastructure, updates, and customer support so your product team can build." },
    ],
    ctaTitle: "Offload operations, keep control",
    ctaBody: "Let us run the stack while you run the business — with SLAs you can take to the boardroom.",
  },
  "management-consulting": {
    intro:
      "Collaborating with Speiron fuels your development and propels success. We provide vital insights and technology solutions at the intersection of strategy, business performance, risk, and change.",
    highlights: [
      {
        icon: LineChart,
        title: "Clear strategy",
        body: "Business strategy that outlines the plan of action to achieve your vision and solve real problems.",
      },
      {
        icon: Rocket,
        title: "High performance",
        body: "Results characterized by measurable outcomes — not slide decks that gather dust.",
      },
      {
        icon: RefreshCw,
        title: "Innovation velocity",
        body: "Support to innovate rapidly in a fast-paced world where standing still means falling behind.",
      },
    ],
    capabilities: [
      { icon: LineChart, title: "Strategy", body: "Long-term vision, bigger-picture thinking, and paths to profitability and competitiveness." },
      { icon: Workflow, title: "Operations", body: "Enhance the systems and structures that fulfill your goals behind the scenes." },
      { icon: Shield, title: "Information technology", body: "Custom software design, security architecture, and confidential data protection." },
      { icon: Users, title: "Human resources", body: "Recruitment, well-being systems, change management, and outsourcing advisory." },
    ],
    ctaTitle: "We dream visions to life",
    ctaBody: "Strategy and innovation together — let's map the path from where you are to where you're going.",
  },
  "enterprise-solutions": {
    intro:
      "Speiron relieves your IT team while streamlining, securing, and simplifying business applications. Mission-critical integrity is hard — we work with you for best performance and resilience, on-premises or in the cloud.",
    highlights: [
      {
        icon: Server,
        title: "Mission-critical support",
        body: "Fanatical support for enterprise vendors in the hybrid IT era — proactive maintenance and fast resolution.",
      },
      {
        icon: Layers,
        title: "Channel partnership",
        body: "Comprehensive support ensuring smooth functioning of every implemented solution.",
      },
      {
        icon: Shield,
        title: "Hybrid IT expertise",
        body: "On-prem, cloud, and everything between — one partner who speaks every platform's language.",
      },
    ],
    capabilities: [
      { icon: Cloud, title: "Salesforce", body: "End-to-end CRM services that unleash customer relationship power." },
      { icon: Cloud, title: "Amazon Web Services", body: "The premier vendor leading the shift to hybrid IT environments." },
      { icon: Server, title: "VMware", body: "Two decades atop the virtualization industry it helped build." },
      { icon: Cpu, title: "HPE", body: "Edge-to-cloud — storage, virtualization, business apps, and deep learning." },
      { icon: Layers, title: "IBM Cloud", body: "IaaS, PaaS, and SaaS for compute, storage, and machine learning." },
      { icon: Shield, title: "Cisco", body: "Enterprise networking, collaboration, cloud, data center, and security." },
      { icon: Database, title: "Oracle", body: "Full lifecycle — EBS, JD Edwards, PeopleSoft, OBIEE, and Hyperion." },
      { icon: Monitor, title: "Microsoft", body: "Secure, scalable services from a Gold Partner and Azure Expert MSP." },
      { icon: Workflow, title: "SAP", body: "End-to-end application and platform expertise for SAP's full feature set." },
    ],
    ctaTitle: "Keep mission-critical apps running",
    ctaBody: "Your applications should power the business every day — we'll make sure they do.",
  },
  "software-engineering": {
    intro:
      "We stand out as the ultimate software engineering partner — proven excellence, innovative solutions, and unmatched expertise across the full development lifecycle.",
    highlights: [
      {
        icon: Code2,
        title: "Full lifecycle delivery",
        body: "Analysis, design, development, testing, implementation, and maintenance — one team, end to end.",
      },
      {
        icon: Rocket,
        title: "Innovation track record",
        body: "Superior solutions that drive your business forward — not just code that compiles.",
      },
      {
        icon: Layers,
        title: "Platform flexibility",
        body: "Low-code platforms or proven methodologies — we match the approach to your constraints.",
      },
    ],
    capabilities: [
      { icon: Layers, title: "Platform engineering", body: "Custom business platforms — quickly and cost-effectively." },
      { icon: RefreshCw, title: "DevOps", body: "Test automation, CI/CD, and best practices for faster, safer releases." },
      { icon: Cloud, title: "Cloud engineering", body: "Microsoft, Google, and AWS infrastructure your company depends on." },
      { icon: Wrench, title: "Legacy modernization", body: "Consulting-led roadmaps with minimal disruption to operations." },
    ],
    ctaTitle: "Build with engineers who ship",
    ctaBody: "From prototype to production — senior talent that treats your codebase like their own.",
  },
};

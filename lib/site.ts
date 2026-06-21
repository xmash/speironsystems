import type { LucideIcon } from "lucide-react";
import {
  Rocket,
  Users,
  Settings,
  Briefcase,
  Layers,
  Code2,
} from "lucide-react";

export const company = {
  name: "Speiron",
  full: "Speiron Systems",
  tagline: "Services You Can Trust",
  email: "info@speironsystems.com",
  phone: "+1 (408) 555-0140",
  promo: "Speiron is not about services — it's about YOU and your GROWTH.",
};

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  excerpt: string;
};

// Maps to recovered page slugs in content.json.
export const services: Service[] = [
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    icon: Rocket,
    excerpt: "We walk you to digital maturity with confidence — modernizing processes, platforms and data.",
  },
  {
    slug: "staffing-and-talent",
    title: "Staffing & Talent",
    icon: Users,
    excerpt: "Technology staffing — temporary, hybrid and permanent placements that fit your team.",
  },
  {
    slug: "managed-services",
    title: "Managed Services",
    icon: Settings,
    excerpt: "Offload operations to our experts so your team can focus on the business.",
  },
  {
    slug: "management-consulting",
    title: "Management Consulting",
    icon: Briefcase,
    excerpt: "Strategy and execution support to reach your goals faster and with less risk.",
  },
  {
    slug: "enterprise-solutions",
    title: "Enterprise Solutions",
    icon: Layers,
    excerpt: "End-to-end solutions engineered for scale, reliability and measurable outcomes.",
  },
  {
    slug: "software-engineering",
    title: "Software Engineering",
    icon: Code2,
    excerpt: "Custom software built by senior engineers — from prototype to production.",
  },
];

export const whyPoints = [
  { title: "Top-notch technology", body: "We bring modern engineering and the right tools to every engagement." },
  { title: "We understand our clients", body: "We start with a consultation and tailor our approach to your goals." },
  { title: "Save businesses time and money", body: "Efficient delivery and the right talent reduce cost and time-to-value." },
];

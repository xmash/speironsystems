import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { company, services } from "@/lib/site";
import { Button } from "./ui";

const pages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
  { label: "Partner", href: "/partner" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Website Terms of Use", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="container-x pt-14">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-white/5 px-6 py-6 ring-1 ring-white/10 sm:flex-row">
          <div>
            <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">
              It all starts with a consultation
            </h3>
            <p className="mt-1 text-sm text-white/70">Tell us your goals — we&apos;ll map the path.</p>
          </div>
          <Button href="/contact" variant="accent">
            Let&apos;s talk
          </Button>
        </div>
      </div>

      <div className="container-x grid grid-cols-2 gap-8 py-14 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="font-[family-name:var(--font-sora)] text-xl font-extrabold text-white">
            SPEIRON
          </div>
          <div className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-accent">Systems</div>
          <p className="mt-4 text-sm">
            Technology staffing, managed services and engineering — built around your growth.
          </p>
          <a href={`mailto:${company.email}`} className="mt-3 flex items-center gap-2 text-sm hover:text-accent">
            <Mail className="h-4 w-4" /> {company.email}
          </a>
          <a href={`tel:${company.phone}`} className="mt-1 flex items-center gap-2 text-sm hover:text-accent">
            <Phone className="h-4 w-4" /> {company.phone}
          </a>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Services</h4>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-accent">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Company</h4>
          <ul className="space-y-2 text-sm">
            {pages.map((p) => (
              <li key={p.label}>
                <Link href={p.href} className="hover:text-accent">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Legal</h4>
          <ul className="space-y-2 text-sm">
            {legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Speiron Systems — All rights reserved. Prototype rebuild.
      </div>
    </footer>
  );
}

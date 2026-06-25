import Link from "next/link";
import { ArrowRight, Mail, Phone, MessageSquare, Clock, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { CardGrid } from "@/components/cards";
import { contactReasons } from "@/lib/page-content";
import { company, services } from "@/lib/site";

export const metadata = { title: "Contact — Speiron Systems" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="It all starts with a consultation"
        subtitle="Tell us your goals — whether you're scaling a team or looking for your next role — and we'll get back to you within one business day."
        crumb="Contact"
      />

      <section className="py-16">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="How we can help"
            title="One conversation, many paths forward"
            intro="No matter who your clients are, Speiron is always here — for staffing, delivery, or a career conversation."
          />
          <div className="mt-12">
            <CardGrid items={contactReasons} columns={2} />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-ink">Talk to Speiron</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Your dedicated account manager is your primary point of contact for assignments and employment
              questions — reach out any time.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
                { icon: Phone, label: "Phone", value: company.phone, href: `tel:${company.phone}` },
                { icon: MessageSquare, label: "Careers", value: "View open roles", href: "/careers" },
              ].map((c) => (
                <a key={c.label} href={c.href} className="group flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-ink-soft">{c.label}</span>
                    <span className="block font-semibold text-ink group-hover:text-brand">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 text-sm text-ink-soft">
                <Clock className="h-4 w-4 text-brand" />
                Response within one business day
              </div>
              <div className="mt-3 flex items-center gap-3 text-sm text-ink-soft">
                <MapPin className="h-4 w-4 text-brand" />
                Serving clients across the United States
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Explore services</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-ink">Send us a message</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Share a few details and we&apos;ll route you to the right team.
            </p>
            <form className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" placeholder="Jane Doe" />
                <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company" name="company" placeholder="Company Inc." />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink">I&apos;m interested in</label>
                  <select className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand">
                    <option>General enquiry</option>
                    <option>Hiring / staffing</option>
                    <option>Applying for a role</option>
                    {services.map((s) => (
                      <option key={s.slug}>{s.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
              >
                Send message <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-ink-soft">Prototype form — submissions are not stored.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand"
      />
    </div>
  );
}

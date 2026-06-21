import { Mail, Phone, MessageSquare } from "lucide-react";
import PageHero from "@/components/PageHero";
import { company } from "@/lib/site";
import { services } from "@/lib/site";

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
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-ink">Talk to Speiron</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              No matter who your clients are, Speiron is always here to help — for staffing, delivery
              or a career conversation.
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
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
            <form className="space-y-5">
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
                className="w-full rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
              >
                Send message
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

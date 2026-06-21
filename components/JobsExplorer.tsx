"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Clock, BarChart3, ArrowRight, Search } from "lucide-react";
import type { Job } from "@/lib/content";

function uniq(values: string[]) {
  return Array.from(new Set(values.filter(Boolean))).sort();
}

export default function JobsExplorer({ jobs }: { jobs: Job[] }) {
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [type, setType] = useState("");

  const locations = useMemo(() => uniq(jobs.map((j) => j.location)), [jobs]);
  const types = useMemo(() => {
    // split combined values like "Full-time, Contract"
    const all = jobs.flatMap((j) => j.jobType.split(",").map((s) => s.trim()));
    return uniq(all);
  }, [jobs]);

  const filtered = jobs.filter((j) => {
    const matchesQ = !q || j.title.toLowerCase().includes(q.toLowerCase());
    const matchesLoc = !loc || j.location === loc;
    const matchesType = !type || j.jobType.toLowerCase().includes(type.toLowerCase());
    return matchesQ && matchesLoc && matchesType;
  });

  return (
    <div>
      {/* filter bar */}
      <div className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search roles…"
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
        <select
          value={loc}
          onChange={(e) => setLoc(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
        >
          <option value="">All locations</option>
          {locations.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
        >
          <option value="">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-sm text-ink-soft">
        Showing <span className="font-semibold text-ink">{filtered.length}</span> of {jobs.length} open roles
      </p>

      <div className="mt-4 grid gap-4">
        {filtered.map((job) => (
          <Link
            key={job.slug}
            href={`/careers/${job.slug}`}
            className="group flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold text-ink group-hover:text-brand">{job.title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-soft">
                {job.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-brand" /> {job.location}
                  </span>
                )}
                {job.jobType && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-brand" /> {job.jobType}
                  </span>
                )}
                {job.experience && (
                  <span className="flex items-center gap-1.5">
                    <BarChart3 className="h-4 w-4 text-brand" /> {job.experience}
                  </span>
                )}
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-brand/10 px-4 py-2 text-sm font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white sm:self-auto">
              View role <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-10 text-center text-ink-soft">
            No roles match your filters. Try clearing them.
          </div>
        )}
      </div>
    </div>
  );
}

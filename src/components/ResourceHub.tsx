"use client";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Clock } from "lucide-react";

export interface HubPost { slug: string; category: string; title: string; excerpt: string; readTime: string; feature: ReactNode; thumb: ReactNode }

export default function ResourceHub({ posts }: { posts: HubPost[] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const [lead, ...rest] = list;

  return (
    <div>
      <div role="tablist" aria-label="Filter resources" className="flex flex-wrap gap-2.5">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2 text-[15px] font-semibold transition-colors ${cat === c ? "border-brand-800 bg-brand-800 text-white" : "border-mist-200 bg-white text-ink-700 hover:border-brand-700 hover:text-brand-700"}`}>
            {c}
          </button>
        ))}
      </div>

      {lead && (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <a href="#contact" className="group block">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl">{lead.feature}</div>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <span className="rounded-full bg-flame-500/10 px-3 py-1 font-bold text-flame-500">{lead.category}</span>
              <span className="flex items-center gap-1.5 text-ink-700"><Clock size={15} aria-hidden />{lead.readTime} read</span>
            </div>
            <h3 className="mt-4 text-3xl font-semibold leading-tight text-brand-800 group-hover:text-brand-600 sm:text-[2.2rem]">{lead.title}</h3>
            <p className="mt-4 max-w-xl text-lg text-ink-700">{lead.excerpt}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-lg font-semibold text-flame-500">Read article <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </a>

          <ul className="divide-y divide-mist-200 border-y border-mist-200 lg:border-t-0">
            {rest.map((p) => (
              <li key={p.slug}>
                <a href="#contact" className="group grid grid-cols-[116px_1fr] items-center gap-5 py-5 sm:grid-cols-[140px_1fr]">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">{p.thumb}</div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-3 text-sm"><b className="text-flame-500">{p.category}</b><span className="text-ink-700">{p.readTime}</span></p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug text-brand-800 group-hover:text-brand-600 sm:text-xl">{p.title}</h3>
                  </div>
                </a>
              </li>
            ))}
            {rest.length === 0 && <li className="py-6 text-ink-700">More articles in this category are coming soon.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}

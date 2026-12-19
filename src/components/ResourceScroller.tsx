"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ResourceCard { slug: string; category: string; title: string; excerpt: string; media: ReactNode }

const dots = { backgroundImage: "radial-gradient(#0070C9 2px, transparent 2.5px)", backgroundSize: "26px 26px" };

export default function ResourceScroller({ cards }: { cards: ResourceCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: 1 | -1) => ref.current?.scrollBy({ left: d * 480, behavior: "smooth" });
  return (
    <div className="container-x">
      <div className="mb-6 flex justify-end gap-3">
        {([-1, 1] as const).map((d) => (
          <button key={d} onClick={() => go(d)} aria-label={d < 0 ? "Previous articles" : "Next articles"} className="grid h-14 w-14 place-items-center rounded-full bg-brand-700 text-white shadow-md transition hover:bg-brand-800">
            {d < 0 ? <ChevronLeft size={28} /> : <ChevronRight size={28} />}
          </button>
        ))}
      </div>
      <div ref={ref} tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="flex min-w-0 snap-x snap-mandatory gap-9 overflow-x-auto px-1 pb-10 pt-2 [scrollbar-width:thin]">
        {cards.map((p) => (
          <Link key={p.slug} href="#resources" className="relative flex w-[86%] flex-none snap-start flex-col bg-gradient-to-b from-sand-200 to-white shadow-[0_12px_30px_-10px_rgba(0,0,0,.28)] sm:w-[440px]">
            <div className="h-[300px] w-full overflow-hidden bg-sand-200" style={{ borderBottomRightRadius: 150 }}>{p.media}</div>
            <div className="relative pb-10 pl-[72px] pr-8 pt-9">
              <span aria-hidden className="absolute left-0 top-[44px] flex w-[56px] flex-col gap-1.5"><i className="block h-1.5 w-full bg-white" /><i className="block h-1.5 w-full bg-white" /></span>
              <p className="text-base font-semibold uppercase text-ink-900">{p.category}</p>
              <h3 className="mt-1 text-[1.65rem] font-semibold leading-snug text-brand-800">{p.title}</h3>
              <p className="mt-4 min-h-[5.5rem] pr-10 text-lg text-ink-700">{p.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-flame-500">Read More <ChevronRight size={18} /></span>
              <span aria-hidden className="absolute bottom-6 right-6 h-[110px] w-[84px]" style={dots} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

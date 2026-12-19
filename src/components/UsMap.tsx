"use client";
import { useState } from "react";
import { US_STATES } from "@/lib/usMap";

/** Real US map. Served states fill with the brand blues, others stay pale. */
export default function UsMap({ served, hq }: { served: Record<string, string[]> | "all"; hq: string }) {
  const [hover, setHover] = useState<string | null>(null);
  const isOn = (c: string) => served === "all" || !!served[c] || c === hq;
  const shade = (i: number) => ["#04508F", "#005AA8", "#0068BC", "#0074CC"][i % 4];
  const cities = (c: string) => (served !== "all" && served[c] ? served[c].join(", ") : "");
  return (
    <div>
      <svg viewBox="55 20 850 480" className="h-auto w-full" role="img" aria-label="Map of the United States showing service coverage">
        {US_STATES.filter((s) => s.code !== "AK" && s.code !== "HI").map((s, i) => (
          <path key={s.code} d={s.d}
            fill={isOn(s.code) ? (hover === s.code ? "#F0892B" : shade(i)) : "#DCE2EA"}
            stroke="#fff" strokeWidth="0.8" strokeLinejoin="round"
            onMouseEnter={() => setHover(s.code)} onMouseLeave={() => setHover(null)}>
            <title>{s.name}{cities(s.code) ? `: ${cities(s.code)}` : ""}</title>
          </path>
        ))}
      </svg>
      <p className="mt-2 min-h-[1.5rem] text-center text-sm text-ink-700" aria-live="polite">
        {hover ? `${US_STATES.find((s) => s.code === hover)?.name}${cities(hover) ? `: ${cities(hover)}` : ""}` : "Hover a state to see local branches."}
      </p>
    </div>
  );
}

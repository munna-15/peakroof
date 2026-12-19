import { Phone, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { resolveImage } from "@/lib/images";
import { US_STATES } from "@/lib/usMap";

const states = US_STATES.filter((s) => s.code !== "AK" && s.code !== "HI");

/**
 * Final CTA: one solid US silhouette (no state borders) with the photo showing through it and a light blue wash.
 * Content sits in the middle of the map on large screens and stacks under it on phones, where fine state borders come back.
 * The photo is a position:fixed layer inside the masked map box, so it stays put while the map and text scroll over it.
 * Photo: public/images/cta-bg.(jpg|png|webp).
 * Do not add transform/filter/will-change to the masked box or its parents: that turns "fixed" into "absolute".
 */
export default function FinalCta() {
  const c = site.finalCta;
  const img = resolveImage(c.image);
  const bg = img ? `url(/${img})` : "linear-gradient(135deg,#1e86dc 0%,#0070c9 50%,#04386b 100%)";
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 py-16 text-white lg:py-24">
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-ink-950 via-[#06264a] to-ink-950" aria-hidden />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[560px] w-[1000px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-3xl" aria-hidden />

      <div className="container-x relative">
        <div className="relative mx-auto w-full max-w-[1200px]">
          {/* Map box: every map layer lives in here so they line up exactly */}
          <div className="relative aspect-[840/520] w-full">
            {/* Soft shadow under the map (separate layer, so the fixed photo stays untouched) */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full translate-y-5 opacity-60 blur-xl" viewBox="50 45 840 520" aria-hidden>
              <g fill="#000">{states.map((s) => <path key={s.code} d={s.d} />)}</g>
            </svg>

            {/* The map: fixed photo + light blue wash, cut to the US shape */}
            <div className="us-mask absolute inset-0" role="img" aria-label="Map of the United States showing nationwide service">
              <div className="fixed inset-0 bg-brand-800 bg-cover bg-center" style={{ backgroundImage: bg }} />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,rgba(4,44,88,0.78)_0%,rgba(6,70,130,0.6)_55%,rgba(14,100,180,0.45)_100%)]" />
            </div>

            {/* Fine state borders: phones only, kept light so the photo stays visible (large screens keep one clean shape) */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full lg:hidden" viewBox="50 45 840 520" aria-hidden>
              {states.map((s) => <path key={s.code} d={s.d} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.6" strokeLinejoin="round" />)}
            </svg>
          </div>

          {/* Content: centered on the map (lg+), stacked below it on phones */}
          <div className="relative z-10 mt-10 text-center lg:absolute lg:inset-0 lg:mt-0 lg:flex lg:flex-col lg:items-center lg:justify-center lg:px-[16%]">
            <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-white/80">{c.eyebrow}</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight [text-shadow:0_2px_16px_rgba(2,20,45,0.6)] sm:text-4xl lg:text-[2.7rem]">{c.title}</h2>
            <span className="mx-auto mt-5 block h-1.5 w-20 rounded-full bg-gradient-to-r from-flame-500 to-flame-400" />
            <p className="mx-auto mt-5 max-w-xl text-base text-white/90 [text-shadow:0_1px_10px_rgba(2,20,45,0.6)] sm:text-lg">{c.text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a href="#contact" className="btn btn-red gap-2.5 !px-8 !py-3.5 text-base sm:text-lg">{c.primary}<ArrowRight size={20} aria-hidden /></a>
              <a href={`tel:${site.contact.emergency.replace(/\D/g, "")}`} className="btn gap-2.5 !px-8 !py-3.5 bg-white/10 text-base ring-1 ring-white/40 backdrop-blur-md hover:bg-white/20 sm:text-lg"><Phone size={19} aria-hidden />{site.contact.emergency}</a>
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-9 gap-y-3 text-sm font-semibold text-white/75">
          {c.points.map((p) => <li key={p} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-flame-400" aria-hidden />{p}</li>)}
        </ul>
      </div>
    </section>
  );
}

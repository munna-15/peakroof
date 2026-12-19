import { Plus, Phone, ArrowRight, MessageCircleQuestion } from "lucide-react";
import { site } from "@/config/site";

export default function Faqs() {
  return (
    <section id="faq" className="relative isolate overflow-hidden bg-mist-50 py-24 lg:py-32">
      <div className="absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-brand-600/10 blur-3xl" aria-hidden />
      <div className="absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-flame-400/10 blur-3xl" aria-hidden />
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-600/10 px-4 py-1.5 font-display text-sm font-bold uppercase tracking-[0.18em] text-brand-700"><MessageCircleQuestion size={16} aria-hidden />FAQ</p>
          <h2 className="h2 mt-5">Frequently Asked Questions</h2>
          <span className="title-bar" />
          <p className="mt-6 max-w-md text-lg text-ink-700">Straight answers on response times, occupied buildings, maintenance plans and portfolios.</p>

          <div className="relative mt-10 overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-[0_25px_60px_-25px_rgba(4,56,107,0.7)]">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" aria-hidden />
            <p className="font-display text-xl font-semibold">Still have a question?</p>
            <p className="mt-2 text-white/80">A project manager replies within one business day.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn btn-red gap-2 !px-6 !py-3 text-[15px]">Ask us<ArrowRight size={17} aria-hidden /></a>
              <a href={`tel:${site.contact.phone.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 font-semibold text-white/90 hover:text-white"><Phone size={17} aria-hidden />{site.contact.phone}</a>
            </div>
          </div>
        </div>

        {/* Accordion: one open at a time */}
        <div className="space-y-4">
          {site.faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="group relative overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm transition-all duration-300 open:border-brand-600/30 open:shadow-[0_20px_45px_-20px_rgba(4,56,107,0.35)] hover:border-brand-600/30"
            >
              <span className="absolute inset-y-0 left-0 w-1.5 origin-top scale-y-0 bg-gradient-to-b from-flame-500 to-flame-400 transition-transform duration-300 group-open:scale-y-100" aria-hidden />
              <summary className="flex cursor-pointer list-none items-center gap-5 p-6 pr-5 sm:p-7 [&::-webkit-details-marker]:hidden">
                <span className="hidden font-display text-2xl font-bold text-brand-600/30 transition-colors group-open:text-brand-600 sm:block" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-display text-lg font-semibold leading-snug text-ink-950 sm:text-xl">{f.q}</span>
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-brand-600/10 text-brand-700 transition-all duration-300 group-open:rotate-45 group-open:bg-cta group-open:text-white"><Plus size={22} aria-hidden /></span>
              </summary>
              <p className="faq-answer px-6 pb-7 text-lg text-ink-700 sm:pl-[4.75rem] sm:pr-8">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

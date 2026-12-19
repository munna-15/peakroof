"use client";
import { useState } from "react";
import { Phone, Mail, Siren, MapPin, Send, CheckCircle2, AlertCircle, Clock, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };
const field = "w-full rounded-xl border border-mist-200 bg-mist-50 px-4 py-3.5 text-base text-ink-950 outline-none transition placeholder:text-ink-700/40 hover:border-brand-600/40 focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-brand-600/15";
const label = "grid gap-2 text-sm font-bold text-ink-950";
const tel = (n: string) => `tel:${n.replace(/\D/g, "")}`;

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error);
      setStatus({ kind: "ok", msg: "Request sent. A project manager will reply within one business day." });
      form.reset();
    } catch (err) {
      setStatus({ kind: "error", msg: err instanceof Error ? err.message : "The request did not send. Check your connection and try again." });
    }
  }

  const items = [
    { icon: Phone, k: "Phone", v: site.contact.phone, href: tel(site.contact.phone) },
    { icon: Siren, k: "24/7 emergency line", v: site.contact.emergency, href: tel(site.contact.emergency), hot: true },
    { icon: Mail, k: "Email", v: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: MapPin, k: "Head office", v: site.contact.address },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-mist-50 py-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-white to-transparent" aria-hidden />
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_90px_-30px_rgba(4,56,107,0.4)] ring-1 ring-black/5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info panel */}
          <div className="relative isolate overflow-hidden bg-navy p-8 text-white sm:p-12">
            <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-white/10" aria-hidden />
            <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-brand-500/30 blur-2xl" aria-hidden />
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/70">Contact</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-[2.6rem]">{site.contactTitle}</h2>
            <span className="mt-6 block h-1.5 w-16 rounded-full bg-white" />
            <p className="mt-6 max-w-md text-lg text-white/80">{site.contactText}</p>
            <ul className="mt-10 space-y-4">
              {items.map(({ icon: Icon, k, v, href, hot }) => {
                const body = (
                  <>
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${hot ? "bg-cta shadow-lg" : "bg-white/12 ring-1 ring-white/20"}`}><Icon size={22} aria-hidden /></span>
                    <span><span className="block text-sm text-white/60">{k}</span><span className="block break-all text-lg font-semibold">{v}</span></span>
                  </>
                );
                const cls = "flex items-center gap-4 rounded-2xl p-2 -m-2 transition";
                return <li key={k}>{href ? <a href={href} className={`${cls} hover:bg-white/10`}>{body}</a> : <div className={cls}>{body}</div>}</li>;
              })}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3 border-t border-white/20 pt-8 text-sm font-semibold">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 ring-1 ring-white/20"><Clock size={16} aria-hidden />Reply within 1 business day</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 ring-1 ring-white/20"><ShieldCheck size={16} aria-hidden />Free, no-obligation</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} noValidate className="grid content-start gap-5 p-8 sm:grid-cols-2 sm:p-12">
            <div className="sm:col-span-2">
              <h3 className="text-2xl font-semibold text-ink-950 sm:text-3xl">Request a free roof assessment</h3>
              <p className="mt-2 text-ink-700">Tell us about the building and we will take it from there.</p>
            </div>
            <label className={label}>Full name *<input name="name" required autoComplete="name" placeholder="Jane Cooper" className={field} /></label>
            <label className={label}>Company<input name="company" autoComplete="organization" placeholder="Company name" className={field} /></label>
            <label className={label}>Email *<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} /></label>
            <label className={label}>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={field} /></label>
            <label className={`${label} sm:col-span-2`}>What do you need?
              <select name="type" className={`${field} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23454b52' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-11`}>{site.requestTypes.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label className={`${label} sm:col-span-2`}>Property address<input name="address" autoComplete="street-address" placeholder="Street, city, state" className={field} /></label>
            <label className={`${label} sm:col-span-2`}>Details<textarea name="message" rows={4} placeholder="Roof type, size, what you are seeing..." className={`${field} resize-y`} /></label>
            <button type="submit" disabled={status.kind === "sending"} className="btn btn-red gap-2.5 !py-4 text-lg sm:col-span-2 disabled:opacity-60">
              {status.kind === "sending" ? "Sending..." : <>Send request <Send size={18} aria-hidden /></>}
            </button>
            <p role="status" aria-live="polite" className={`flex min-h-[1.5rem] items-start gap-2 text-sm font-semibold sm:col-span-2 ${status.kind === "error" ? "text-flame-500" : "text-emerald-700"}`}>
              {status.kind === "ok" && <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden />}
              {status.kind === "error" && <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />}
              {status.msg}
            </p>
            {status.kind === "idle" && <p className="-mt-3 text-xs text-ink-700/70 sm:col-span-2">We only use your details to reply to this request.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

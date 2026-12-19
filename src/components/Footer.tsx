import { ArrowUp, Phone, Mail, MapPin, Siren } from "lucide-react";
import { site } from "@/config/site";
import Logo from "./Logo";

const head = "font-display text-sm font-bold uppercase tracking-[0.18em] text-white";
const link = "inline-block text-white/70 transition hover:translate-x-1 hover:text-white";
const tel = (n: string) => `tel:${n.replace(/\D/g, "")}`;

export default function Footer() {
  return (
    <footer className="relative isolate overflow-x-clip bg-ink-950 text-white/70">
      {/* Layered waves that flow up into the CTA above: two translucent blue swells, a red-to-orange wavy crest line (the old straight orange border, now a wave), then the solid footer */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-full block h-[48px] w-full sm:h-[80px] lg:h-[110px]" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <defs>
          
          <linearGradient id="crest" x1="0" x2="1"><stop offset="0" stopColor="#D8243C" /><stop offset="1" stopColor="#F0892B" /></linearGradient>
        </defs>
        <path d="M0 52 C220 6 430 8 650 46 S1110 100 1440 34 V120 H0 Z" fill="url(#wave1)" />
        <path d="M0 74 C240 112 470 30 720 58 S1180 108 1440 56 V120 H0 Z" fill="url(#wave2)" />
        <path d="M0 92 C250 54 480 118 740 86 S1190 54 1440 84 V120 H0 Z" fill="#0A1A2B" />
        <path d="M0 92 C250 54 480 118 740 86 S1190 54 1440 84" fill="none" stroke="url(#crest)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-brand-700/25 blur-3xl" aria-hidden />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed">{site.brand.tagline}</p>
          <a href={tel(site.contact.emergency)} className="btn btn-red mt-7 gap-2 !px-6 !py-3 text-[15px]"><Siren size={18} aria-hidden />Report a Leak</a>
        </div>
        <nav aria-label="Footer services">
          <h3 className={head}>Services</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {site.services.slice(0, 6).map((s) => <li key={s.slug}><a href="#services" className={link}>{s.title}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <h3 className={head}>Company</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {site.nav.map((n) => <li key={n.href}><a href={n.href} className={link}>{n.label}</a></li>)}
            <li><a href="#projects" className={link}>Projects</a></li>
            <li><a href="#contact" className={link}>Contact</a></li>
          </ul>
        </nav>
        <div>
          <h3 className={head}>Get in touch</h3>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-flame-400" aria-hidden /><a href={tel(site.contact.phone)} className="hover:text-white">{site.contact.phone}</a></li>
            <li className="flex gap-3"><Siren size={18} className="mt-0.5 shrink-0 text-flame-400" aria-hidden /><span><a href={tel(site.contact.emergency)} className="hover:text-white">{site.contact.emergency}</a><span className="block text-sm text-white/50">24/7 emergency</span></span></li>
            <li className="flex gap-3"><Mail size={18} className="mt-0.5 shrink-0 text-flame-400" aria-hidden /><a href={`mailto:${site.contact.email}`} className="break-all hover:text-white">{site.contact.email}</a></li>
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-flame-400" aria-hidden /><span>{site.contact.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.brand.legalName}</span>
          <span className="text-white/50">{site.footerNote}</span>
          <a href="#top" className="inline-flex items-center gap-2 font-semibold text-white/80 hover:text-white">Back to top <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 ring-1 ring-white/20"><ArrowUp size={16} aria-hidden /></span></a>
        </div>
      </div>
    </footer>
  );
}

import { BadgeCheck, HardHat, ShieldCheck, Siren } from "lucide-react";
import { site } from "@/config/site";

const icons = [HardHat, BadgeCheck, ShieldCheck, Siren];

export default function TrustStrip() {
  return (
    <section aria-label="Credentials" className="border-b border-mist-200 bg-white">
      <ul className="container-x grid grid-cols-2 gap-y-6 py-9 lg:grid-cols-4">
        {site.trust.map((t, i) => {
          const Icon = icons[i];
          return (
            <li key={t.title} className="flex items-center gap-4 lg:px-6 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-mist-200">
              <Icon size={34} strokeWidth={1.5} className="flex-none text-brand-700" aria-hidden />
              <span><b className="block font-display text-[17px] font-semibold text-ink-900">{t.title}</b><span className="text-sm text-ink-700">{t.text}</span></span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

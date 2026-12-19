import { site } from "@/config/site";
import { industryIcons } from "@/lib/icons";

export default function Industries() {
  return (
    <section className="bg-mist-50 py-20">
      <div className="container-x">
        <div className="flex flex-col items-center text-center"><h2 className="h2">{site.industriesTitle}</h2><span className="title-bar" /></div>
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {site.industries.map((i) => {
            const Icon = industryIcons[i.icon];
            return (
              <li key={i.title} className="flex flex-col items-center gap-4 rounded-2xl bg-white px-4 py-8 text-center shadow-[0_8px_24px_-12px_rgba(0,0,0,.2)]">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-700/10 text-brand-700"><Icon size={28} strokeWidth={1.6} aria-hidden /></span>
                <span className="font-display text-[17px] font-semibold leading-snug text-ink-900">{i.title}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

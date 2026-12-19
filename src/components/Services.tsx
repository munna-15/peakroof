import Link from "next/link";
import { site } from "@/config/site";
import { ServiceIcon, IconGradientDefs, industryIcons } from "@/lib/icons";
import SectionHead from "./SectionHead";

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <IconGradientDefs />
      <div className="container-x">
        <SectionHead title={site.servicesTitle} intro={site.servicesIntro} />
        <div className="mx-auto mt-16 grid max-w-[1100px] grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {site.services.map((s) => (
            <Link key={s.slug} href="#contact" className="group flex flex-col items-center gap-5 text-center">
              <span className="transition-transform duration-200 group-hover:-translate-y-1"><ServiceIcon name={s.icon} /></span>
              <span className="text-lg text-ink-700 group-hover:text-brand-700">{s.title}</span>
            </Link>
          ))}
        </div>
        <div className="mx-auto mt-20 max-w-[1100px] border-t border-mist-200 pt-10">
          <p className="text-center font-display text-lg font-semibold text-ink-900">{site.industriesTitle}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {site.industries.map((i) => {
              const Icon = industryIcons[i.icon];
              return <li key={i.title} className="flex items-center gap-2 rounded-full bg-mist-100 px-4 py-2 text-[15px] font-medium text-ink-700"><Icon size={17} className="text-brand-700" aria-hidden />{i.title}</li>;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

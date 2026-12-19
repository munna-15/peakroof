import { MapPin, Users, SquareCheckBig } from "lucide-react";
import { site } from "@/config/site";
import { locations } from "@/lib/data";
import UsMap from "./UsMap";

export function servedMap() {
  const m: Record<string, string[]> = {};
  locations.forEach((l) => (m[l.state] ||= []).push(l.city));
  return m;
}

export default function Coverage() {
  const rows = [
    { Icon: MapPin, s: site.stats[0] }, { Icon: Users, s: site.stats[1] }, { Icon: SquareCheckBig, s: site.stats[2] },
  ];
  return (
    <section id="locations" className="bg-mist-50 py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="h2">{site.coverage.title2}</h2>
          <span className="title-bar" />
          <ul className="mt-9 space-y-5">
            {rows.map(({ Icon, s }) => (
              <li key={s.label} className="flex items-center gap-4 text-xl text-ink-700"><Icon size={22} className="text-brand-600" aria-hidden /><span><b className="font-semibold text-ink-900">{s.value}</b> {s.label}</span></li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-blue mt-10">Find Your Local Branch</a>
        </div>
        <UsMap served={servedMap()} hq={site.coverage.hq} />
      </div>
    </section>
  );
}

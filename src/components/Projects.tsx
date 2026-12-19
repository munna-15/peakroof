import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/config/site";
import Photo from "./Photo";
import SectionHead from "./SectionHead";

/** Touch screens have no hover, so the details stay open there. */
const touchOpen = "[@media(hover:none)]:max-h-72 [@media(hover:none)]:opacity-100";

export default function Projects() {
  return (
    <section id="projects" className="bg-mist-50 py-24">
      <div className="container-x">
        <SectionHead title={site.projectsTitle} intro="Real roofs, real schedules. Here is how recent jobs finished." />
        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {site.projects.map((p, i) => (
            <article
              key={p.title}
              tabIndex={0}
              className="group relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden rounded-3xl bg-brand-900 text-white shadow-[0_20px_50px_-20px_rgba(4,56,107,0.45)] outline-none ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_30px_70px_-20px_rgba(4,56,107,0.6)] focus-visible:ring-4 focus-visible:ring-brand-600"
            >
              {/* Photo stays crisp and fully visible until hover */}
              <Photo src={p.image} alt={p.title} tone="dark" spec="1200x1500 project photo" sizes="(min-width:768px) 420px, 100vw" className="!absolute inset-0 -z-30 transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110" />
              {/* Light base shade so the heading is always readable, no blue tint */}
              <div className="absolute inset-0 -z-20 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden />
              {/* Blue overlay, appears on hover */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-900/95 via-brand-800/85 to-brand-700/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-90" aria-hidden />

              <span className="absolute left-6 top-6 font-display text-sm font-bold tracking-widest text-white/80">{String(i + 1).padStart(2, "0")}</span>
              <span className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-white/15 opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 group-hover:rotate-12 group-focus-visible:opacity-100" aria-hidden><ArrowUpRight size={20} /></span>

              <div className="p-7 sm:p-8">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-md"><MapPin size={14} aria-hidden />{p.place}</p>
                <h3 className="mt-4 text-2xl leading-snug drop-shadow-md sm:text-[1.65rem]">{p.title}</h3>
                <span className="mt-4 block h-1 w-12 rounded-full bg-gradient-to-r from-flame-500 to-flame-400 transition-all duration-500 group-hover:w-24" aria-hidden />
                <div className={`max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:max-h-72 group-hover:opacity-100 group-focus-visible:max-h-72 group-focus-visible:opacity-100 ${touchOpen}`}>
                  <p className="mt-5 text-white/90">{p.result}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/25 pt-5 text-sm">
                    {p.facts.map(([k, v]) => <div key={k}><dt className="text-white/65">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>)}
                  </dl>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

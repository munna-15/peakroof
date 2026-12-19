import { site } from "@/config/site";
import Photo from "./Photo";
import SectionHead from "./SectionHead";

export default function Testimonials() {
  return (
    <section className="bg-white py-24">
      <div className="container-x">
        <SectionHead title="What Property Teams Say" />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {site.testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-mist-200 bg-mist-50 p-8">
              <blockquote className="flex-1 text-lg text-ink-700">{t.quote}</blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <Photo src={t.avatar} alt={t.name} spec="400x400" sizes="56px" className="h-14 w-14 flex-none rounded-full" />
                <span><b className="block font-display text-brand-800">{t.name}</b><span className="text-sm text-ink-700">{t.role}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

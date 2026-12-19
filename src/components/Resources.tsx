import { ArrowRight, Clock } from "lucide-react";
import { site } from "@/config/site";
import Photo from "./Photo";
import SectionHead from "./SectionHead";

export default function Resources() {
  const posts = site.posts.slice(0, 3);
  return (
    <section id="resources" className="bg-white py-24">
      <div className="container-x">
        <SectionHead title={site.resourcesTitle} intro="Practical guidance from our inspectors and project managers, written for property teams." />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {posts.map((p) => (
            <a key={p.slug} href="#contact" className="group flex flex-col overflow-hidden rounded-2xl border border-mist-200 bg-white transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(0,40,90,.35)]">
              <Photo src={p.image} alt="" spec="1000x800 article photo" sizes="(min-width:768px) 400px, 100vw" className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-flame-500">{p.category}</span>
                  <span className="flex items-center gap-1.5 text-ink-700"><Clock size={15} aria-hidden />{p.readTime}</span>
                </div>
                <h3 className="mt-3 text-[1.45rem] leading-snug text-brand-800 group-hover:text-brand-600">{p.title}</h3>
                <p className="mt-3 text-ink-700">{p.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-flame-500">Read article <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

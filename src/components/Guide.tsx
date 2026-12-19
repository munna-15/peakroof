import { Check } from "lucide-react";
import { site } from "@/config/site";
import Photo from "./Photo";

/** Three covers side by side. No overlap, so every image is fully visible. */
export default function Guide() {
  const g = site.guide;
  const frame =
    "rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.55)] ring-1 ring-white/25 transition-transform duration-500 hover:-translate-y-2";
  return (
    <section className="relative isolate overflow-hidden bg-navy py-24 text-white">
      <div
        className="absolute -right-40 top-1/2 -z-10 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-brand-500/25 blur-3xl"
        aria-hidden
      />
      <div className="container-x grid items-center gap-16 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wider">
            {g.eyebrow}
          </p>
          <h2 className="mt-10 max-w-xl text-4xl font-semibold sm:text-5xl">
            {g.title}
          </h2>
          <span className="mt-9 block h-1.5 w-24 rounded-full bg-white" />
          <p className="mt-9 max-w-xl text-xl text-white/90">{g.text}</p>
          <ul className="mt-8 space-y-3">
            {g.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-lg">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 ring-1 ring-white/30">
                  <Check size={14} aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-red mt-10">
            {g.cta}
          </a>
        </div>
        <div className="mx-auto grid w-full max-w-[900px] grid-cols-[1fr_1.4fr_1fr] items-center gap-3 sm:gap-6 lg:gap-8">
          <Photo
            src="images/guide-page-left.webp"
            alt="Guide inner page, left"
            tone="dark"
            spec="500x640 guide inner page"
            sizes="(min-width:1024px) 280px, 30vw"
            className={`aspect-[5/6.4] ${frame}`}
          />
          <Photo
            src={site.images.guideCover}
            alt="Guide cover"
            tone="dark"
            spec="700x960 guide cover"
            sizes="(min-width:1024px) 400px, 42vw"
            className={`aspect-[7/9.6] ${frame} !ring-2 !ring-white/50`}
          />
          <Photo
            src="images/guide-page-right.webp"
            alt="Guide inner page, right"
            tone="dark"
            spec="500x640 guide inner page"
            sizes="(min-width:1024px) 280px, 30vw"
            className={`aspect-[5/6.4] ${frame}`}
          />
        </div>
      </div>
    </section>
  );
}

import { site } from "@/config/site";
import Photo from "./Photo";

export default function Process() {
  return (
    <section id="roofcare" className="bg-mist-50 py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="h2">{site.processTitle}</h2>
          <span className="title-bar" />
          <p className="mt-8 max-w-lg text-xl text-ink-700">
            {site.processIntro}
          </p>
          <ol className="mt-10 space-y-7">
            {site.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-brand-700 font-display text-xl font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl text-brand-800">{s.title}</h3>
                  <p className="mt-1 text-ink-700">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href="#contact" className="btn btn-red mt-10">
            Schedule a Roof Assessment
          </a>
        </div>
        <Photo
          src="images/roofcare.webp"
          alt="Inspector walking a commercial roof"
          spec="1200x1300 inspector with tablet on a roof"
          sizes="(min-width:1024px) 600px, 100vw"
          className="h-[420px] w-full lg:h-[560px]"
        />
      </div>
    </section>
  );
}

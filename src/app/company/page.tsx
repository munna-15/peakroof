import type { Metadata } from "next";
import { site } from "@/config/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: `Company | ${site.brand.name}`, description: site.company.title };

export default function CompanyPage() {
  const c = site.company;
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ label: "Company" }]} title={c.title} />
        <section className="bg-white py-20 lg:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-5 text-lg leading-relaxed text-ink-700">{c.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
            <Photo src={site.images.companyCrew} alt="Peekroof crew on a commercial roof" spec="1600x1000 crew in hi-vis on a roof" className="h-80 w-full rounded-xl sm:h-[420px]" sizes="(min-width:1024px) 600px, 100vw" />
          </div>
          <div className="container-x mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.stats.map((s) => <div key={s.label} className="border-l-2 border-brand-600 pl-4"><p className="font-display text-4xl font-extrabold tabular-nums">{s.value}</p><p className="mt-1 text-sm text-ink-700">{s.label}</p></div>)}
          </div>
        </section>
        <section className="bg-mist-50 py-20 lg:py-28">
          <div className="container-x">
            <h2 className="text-3xl font-bold sm:text-4xl">How we work</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">{c.values.map((v) => <div key={v.title} className="rounded-xl bg-white p-7 "><h3 className="text-xl font-bold">{v.title}</h3><p className="mt-2 text-ink-700">{v.text}</p></div>)}</div>
            <Photo src={site.images.companySite} alt="Roofing project in progress" spec="1920x900 wide jobsite panorama" className="mt-10 h-64 w-full rounded-xl sm:h-96" sizes="100vw" />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

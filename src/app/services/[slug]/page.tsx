import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { getService } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Contact from "@/components/Contact";

export const dynamicParams = false;
export function generateStaticParams() { return site.services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return { title: s ? `${s.title} | ${site.brand.name}` : site.brand.name, description: s?.blurb };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = site.services.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} title={s.title} text={s.blurb}>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" className="btn btn-red">Request a quote <ArrowRight size={18} aria-hidden /></a><Link href="/services" className="btn btn-blue">All services</Link></div>
        </PageHero>
        <section className="bg-white py-20 lg:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <Photo src={s.image} alt={s.title} spec="1200x800 jobsite photo for this service" className="h-72 w-full rounded-xl sm:h-[420px]" priority sizes="(min-width:1024px) 700px, 100vw" />
              <h2 className="mt-10 text-3xl font-bold">Overview</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-700">{s.overview}</p>
              <h2 className="mt-10 text-3xl font-bold">What is included</h2>
              <ul className="mt-5 grid gap-3">{s.includes.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 flex-none text-flame-500" size={20} aria-hidden />{i}</li>)}</ul>
            </div>
            <aside className="h-fit rounded-xl bg-brand-800 p-8 text-white lg:sticky lg:top-28">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15 text-white/80"><ServiceIcon name={s.icon} size={28} /></span>
              <h2 className="mt-5 text-2xl font-bold">Call us when</h2>
              <ul className="mt-4 space-y-3 text-white/75">{s.callWhen.map((c) => <li key={c} className="border-l-2 border-brand-600 pl-3">{c}</li>)}</ul>
              <a href="#contact" className="btn btn-red mt-8 w-full">Talk to a specialist</a>
              <p className="mt-4 text-center text-sm text-white/50">Emergency line <span className="select-all">{site.contact.emergency}</span></p>
            </aside>
          </div>
        </section>
        <section className="bg-mist-50 py-16">
          <div className="container-x"><h2 className="text-2xl font-bold">Related services</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">{others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-xl border border-mist-200 bg-white p-6 transition hover:"><b className="text-lg">{o.title}</b><p className="mt-2 text-sm text-ink-700">{o.blurb}</p></Link>)}</div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

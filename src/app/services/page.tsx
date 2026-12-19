import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { ServiceIcon, IconGradientDefs } from "@/lib/icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: `Services | ${site.brand.name}`, description: site.servicesIntro };

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <IconGradientDefs />
        <PageHero crumbs={[{ label: "Services" }]} title={site.servicesTitle} text={site.servicesIntro} />
        <section className="bg-white py-20 lg:py-28">
          <div className="container-x grid gap-6 md:grid-cols-2">
            {site.services.map((s) => {
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group overflow-hidden rounded-xl border border-mist-200 bg-mist-50 transition hover:">
                  <Photo src={s.image} alt={s.title} spec="1200x800 jobsite photo" className="h-56 w-full" sizes="(min-width:768px) 600px, 100vw" />
                  <div className="p-7">
                    <div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-flame-500 "><ServiceIcon name={s.icon} size={30} /></span><ArrowUpRight className="text-mist-200 transition group-hover:text-brand-600" aria-hidden /></div>
                    <h2 className="mt-5 text-2xl font-bold">{s.title}</h2>
                    <p className="mt-2 text-ink-700">{s.blurb}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

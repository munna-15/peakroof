import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { locations } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import UsMap from "@/components/UsMap";
import { servedMap } from "@/components/Coverage";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: `Locations | ${site.brand.name}`, description: site.coverage.text };

export default function LocationsPage() {
  const states = Array.from(new Set(locations.map((l) => l.state))).sort();
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ label: "Locations" }]} title={site.coverage.title} text={site.coverage.text} />
        <section className="bg-mist-50 py-16"><div className="container-x"><div className="mx-auto max-w-4xl"><UsMap served={servedMap()} hq={site.coverage.hq} /></div></div></section>
        <section className="bg-white py-20 lg:py-24">
          <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {states.map((st) => (
              <div key={st}>
                <h2 className="border-b border-mist-200 pb-2 text-xl font-bold">{st}</h2>
                <ul className="mt-3 space-y-2">
                  {locations.filter((l) => l.state === st).map((l) => (
                    <li key={l.slug}><Link href={`/locations/${l.slug}`} className="flex items-center gap-2 text-ink-700 transition hover:text-flame-500"><MapPin size={16} aria-hidden />{l.city}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

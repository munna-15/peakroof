import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: `Resources | ${site.brand.name}`, description: site.resourcesTitle };

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ label: "Resources" }]} title={site.resourcesTitle} />
        <section className="bg-white py-20 lg:py-28">
          <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {site.posts.map((p) => (
              <Link key={p.slug} href={`/resources/${p.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-mist-200 bg-mist-50 transition hover:">
                <Photo src={p.image} alt="" spec="1200x750 article cover" className="h-48 w-full" sizes="(min-width:1024px) 400px, 100vw" />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-sm font-bold text-flame-500">{p.category}</span>
                  <h2 className="mt-2 text-xl font-bold">{p.title}</h2>
                  <p className="mt-2 text-ink-700">{p.excerpt}</p>
                  <span className="mt-auto pt-5 text-sm text-ink-700">{p.readTime} read</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

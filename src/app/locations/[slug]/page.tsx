import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getLocation, locations } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Contact from "@/components/Contact";

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const l = getLocation(slug);
  return {
    title: l
      ? `Commercial roofing in ${l.city}, ${l.state} | ${site.brand.name}`
      : site.brand.name,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) notFound();
  const nearby = locations.filter(
    (x) => x.state === l.state && x.slug !== l.slug,
  );
  return (
    <>
      <Header />
      <main>
        <PageHero
          crumbs={[
            { label: "Locations", href: "/locations" },
            { label: `${l.city}, ${l.state}` },
          ]}
          title={`Commercial roofing in ${l.city}`}
          text={`Local certified crews, 24/7 emergency dispatch and RoofCare maintenance for properties across the ${l.city} area.`}
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-red">
              Request a roof assessment
            </a>
            <span className="btn btn-blue select-all">
              {site.contact.phone}
            </span>
          </div>
        </PageHero>
        <section className="bg-white py-20 lg:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <Photo
                src={`images/locations/${l.slug}.webp`}
                alt={`${l.city} skyline`}
                spec="1600x900 local skyline or recent local project"
                className="h-64 w-full rounded-xl sm:h-96"
                sizes="(min-width:1024px) 700px, 100vw"
              />
              <h2 className="mt-10 text-3xl font-bold">Services in {l.city}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {site.services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block rounded-xl border border-mist-200 px-4 py-3 font-medium transition hover:border-brand-600 hover:text-flame-500"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="h-fit rounded-xl bg-brand-800 p-8 text-white">
              <h2 className="text-2xl font-bold">{l.city} branch</h2>
              <dl className="mt-5 space-y-4 text-white/80">
                <div>
                  <dt className="text-sm text-white/55">Phone</dt>
                  <dd className="select-all">{site.contact.phone}</dd>
                </div>
                <div>
                  <dt className="text-sm text-white/55">Emergency</dt>
                  <dd className="select-all">{site.contact.emergency}</dd>
                </div>
                <div>
                  <dt className="text-sm text-white/55">Email</dt>
                  <dd className="select-all">{site.contact.email}</dd>
                </div>
              </dl>
              {nearby.length > 0 && (
                <>
                  <h3 className="mt-8 text-sm font-semibold text-white/55">
                    Also in {l.state}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {nearby.map((n) => (
                      <li key={n.slug}>
                        <Link
                          className="hover:text-white/80"
                          href={`/locations/${n.slug}`}
                        >
                          {n.city}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </aside>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

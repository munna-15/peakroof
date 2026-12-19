import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getPost } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Contact from "@/components/Contact";

export const dynamicParams = false;
export function generateStaticParams() { return site.posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return { title: p ? `${p.title} | ${site.brand.name}` : site.brand.name, description: p?.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ label: "Resources", href: "/resources" }, { label: p.category }]} title={p.title} text={`${p.readTime} read`} />
        <article className="bg-white py-16 lg:py-24">
          <div className="container-x max-w-3xl">
            <Photo src={p.image} alt="" spec="1200x750 article cover" className="h-64 w-full rounded-xl sm:h-96" priority sizes="768px" />
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink-700">{p.body.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</div>
            <Link href="/resources" className="btn btn-blue mt-12">All resources</Link>
          </div>
        </article>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";

export default function PageHero({ crumbs, title, text, children }: { crumbs?: { label: string; href?: string }[]; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="bg-navy text-white">
      <div className="container-x py-14 lg:py-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}</span>)}
          </nav>
        )}
        <h1 className="max-w-3xl text-4xl font-bold sm:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-white/75">{text}</p>}
        {children}
      </div>
    </section>
  );
}

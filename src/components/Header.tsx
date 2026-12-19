"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container-x flex h-[84px] items-center justify-between gap-6">
        <Link href="#top" aria-label={`${site.brand.name} home`}><Logo /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-14 lg:flex">
          {site.nav.map((n) => <a key={n.href} href={n.href} className="font-display text-lg font-semibold text-ink-900 hover:text-brand-700">{n.label}</a>)}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={`tel:${site.contact.emergency.replace(/\D/g, "")}`} className="btn btn-red !py-3">Report a Leak</a>
          <Link href="#contact" className="btn btn-blue !py-3">Get in Touch</Link>
        </div>
        <button className="p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="container-x flex flex-col gap-1 border-t border-mist-200 pb-6 lg:hidden">
          {site.nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 font-display text-lg font-semibold">{n.label}</a>)}
          <a href={`tel:${site.contact.emergency.replace(/\D/g, "")}`} className="btn btn-red mt-3">Report a Leak</a>
          <Link href="#contact" onClick={() => setOpen(false)} className="btn btn-blue mt-3">Get in Touch</Link>
        </div>
      )}
    </header>
  );
}

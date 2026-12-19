import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="grid min-h-[70vh] place-items-center bg-brand-900 px-5 text-center text-white">
        <div><h1 className="text-5xl">Page not found</h1><p className="mt-3 text-white/70">The page may have moved. Go back to the home page or call us.</p><Link href="/" className="btn btn-red mt-8">Back to home</Link></div>
      </main>
      <Footer />
    </>
  );
}

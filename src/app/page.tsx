import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Coverage from "@/components/Coverage";
import Resources from "@/components/Resources";
import Guide from "@/components/Guide";
import Testimonials from "@/components/Testimonials";
import Faqs from "@/components/Faqs";
import Contact from "@/components/Contact";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <Projects />
        <Coverage />
        <Resources />
        <Guide />
        <Testimonials />
        <Faqs />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

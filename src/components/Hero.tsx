import Link from "next/link";
import { site } from "@/config/site";
import Photo from "./Photo";

const slant = "polygon(16% 0, 100% 0, 100% 100%, 0 100%)";

export default function Hero() {
  const { hero, images } = site;
  return (
    <section id="top" className="relative isolate overflow-hidden bg-brand-900 text-white">
      <Photo src={images.heroLeft} alt="" sizes="100vw" priority tone="dark" spec="1920x1000 winter roof, calm left side" className="!absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-30 bg-navy" aria-hidden />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[38%] md:block" style={{ clipPath: slant, backgroundColor: "#fff" }} aria-hidden />
      <div className="absolute inset-y-0 right-0 -z-[5] hidden w-[38%] md:block" style={{ clipPath: slant }}>
        <div className="absolute inset-y-0 right-0 w-[calc(100%-6px)]" style={{ clipPath: slant }}>
          <Photo src={images.heroRight} alt="" sizes="45vw" priority tone="dark" spec="900x1000 roof drain detail" className="!absolute inset-0 !bg-brand-600" />
        </div>
      </div>
      <div className="absolute inset-0 -z-[12] bg-gradient-to-r from-brand-900/70 via-brand-900/30 to-transparent" aria-hidden />
      <div className="container-x relative flex min-h-[640px] flex-col justify-center py-20 lg:min-h-[760px]">
        <p className="text-lg font-semibold drop-shadow">{hero.tagline}<sup className="text-xs">TM</sup></p>
        <h1 className="mt-5 max-w-[12em] text-5xl font-bold leading-[1.08] drop-shadow-lg sm:text-6xl lg:text-[4.2rem]">{hero.headline}</h1>
        <p className="mt-8 max-w-2xl text-xl drop-shadow-md sm:text-2xl">{hero.sub}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="#contact" className="btn btn-red">{hero.primaryCta}</Link>
          <Link href="#roofcare" className="btn btn-blue">{hero.secondaryCta}</Link>
        </div>
      </div>
    </section>
  );
}

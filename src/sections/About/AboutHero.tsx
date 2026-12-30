import Image from "next/image";
import { Button } from "@/elements/Button";
import { ABOUT_PAGE } from "@/modules/about/function";

export function AboutHero() {
  const {hero}=ABOUT_PAGE;
  return (
    <section className="ee-about-hero relative isolate overflow-hidden bg-[#fffaf7]">
      <div aria-hidden="true" className="ee-about-hero-glow absolute inset-0 -z-10"/>
      <div className="container-emlen grid items-center gap-10 pb-[75px] pt-[154px] sm:pb-[96px] sm:pt-[170px] lg:grid-cols-[minmax(0,1fr)_minmax(0,.93fr)] lg:gap-14">
        <div className="max-w-[700px]">
          <p className="t-eyebrow mb-5">{hero.eyebrow}</p>
          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(44px,5.2vw,76px)] font-extrabold leading-[1.045] tracking-[-.055em] text-ink">
            {hero.lead} <span className="text-red">{hero.accent}</span>
          </h1>
          <p className="mt-6 max-w-[630px] text-[clamp(16px,1.35vw,19px)] leading-[1.8] text-slate">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact/" withArrow className="rounded-[14px] px-6">Discuss Your Event</Button>
            <Button href="/services/" variant="secondary" withArrow className="rounded-[14px] px-6">Explore Services</Button>
          </div>
          <div className="ee-about-hero-rule mt-11 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-medium text-slate" aria-label="How we work">
            <span>Business-focused</span><span>Flexible engagement</span><span>One coordinated approach</span>
          </div>
        </div>
        <div className="ee-about-photo relative">
          <div className="ee-about-hero-image relative overflow-hidden rounded-[34px] bg-[#b9a69e]">
            <Image src={hero.image} alt={hero.imageAlt} fill sizes="(max-width:1024px) 100vw, 47vw"
              priority className="object-cover"/>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"/>
          </div>
          <div className="ee-about-photo-caption absolute bottom-5 left-5 right-5 rounded-[22px] border border-white/70 bg-white/85 px-6 py-5 backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7">
            <span className="block text-[11px] font-bold uppercase tracking-[.14em] text-red">OUR APPROACH</span>
            <p className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(19px,1.8vw,26px)] font-bold leading-[1.18] tracking-[-.035em] text-ink">{hero.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

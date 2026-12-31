import Image from "next/image";
import { Button } from "@/elements/Button";
import { ABOUT_PAGE } from "@/modules/about/function";

export function AboutHero() {
  const { hero } = ABOUT_PAGE;

  return (
    <section className="ee-about-hero relative isolate overflow-hidden bg-[#fffaf7]">
      <div aria-hidden="true" className="ee-about-hero-glow absolute inset-0 -z-10" />
      <div className="container-emlen grid items-center gap-10 pb-[68px] pt-[154px] sm:pb-[84px] sm:pt-[170px] lg:grid-cols-[minmax(0,1fr)_minmax(0,.93fr)] lg:gap-14">
        <div className="max-w-[700px]">
          <h1 data-ebe="hero_heading" data-ebe-html className="font-[family-name:var(--font-heading)] text-[clamp(44px,5.2vw,76px)] font-extrabold leading-[1.045] tracking-[-.055em] text-ink">
            {hero.lead} <span className="text-red">{hero.accent}</span>
          </h1>
          <p data-ebe="hero_intro" className="mt-6 max-w-[630px] text-[clamp(16px,1.35vw,19px)] leading-[1.8] text-slate">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact/" withArrow className="rounded-[14px] px-6">Discuss Your Event</Button>
            <Button href="/services/" variant="secondary" withArrow className="rounded-[14px] px-6">Explore Services</Button>
          </div>
        </div>
        <div className="ee-about-photo relative">
          <div className="ee-about-hero-image relative overflow-hidden rounded-[34px] bg-[#302924]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              sizes="(max-width:1024px) 100vw, 47vw"
              priority
              className="object-cover object-[53%_center]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

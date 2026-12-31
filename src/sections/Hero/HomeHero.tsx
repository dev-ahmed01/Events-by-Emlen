import { Button } from "@/elements/Button";
import { HeroHighlights } from "@/elements/HeroHighlights";

/** Home and detail pages share their actual WE highlight component. */
export function HomeHero() {
 return <section className="ee-home-hero relative isolate overflow-hidden bg-ink text-white">
  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover"
    style={{backgroundImage:"linear-gradient(180deg,rgba(14,13,13,.59) 0%,rgba(14,13,13,.48) 38%,rgba(14,13,13,.82) 100%),url('/images/hero.webp')",backgroundPosition:"center 45%"}}/>
  <div className="container-emlen flex min-h-[780px] flex-col justify-between gap-8 pb-0 pt-[185px] text-center sm:min-h-[870px] sm:gap-10 sm:pb-0 lg:min-h-[min(100svh,980px)]">
   <div className="mx-auto flex max-w-[1090px] flex-1 flex-col items-center justify-center pb-4">
    <h1 data-ebe="hero_heading" data-ebe-html className="hero-reveal mt-0 font-[family-name:var(--font-heading)] text-[clamp(2.7rem,6.35vw,5.8rem)] font-extrabold leading-[1.015] tracking-[-.055em] [text-wrap:balance]">
     <span className="block text-white">Your events team,</span>
     <span className="block text-red">without the overhead.</span>
    </h1>
    <p data-ebe="hero_intro" className="hero-reveal mx-auto mt-6 max-w-[840px] text-[clamp(15px,1.35vw,18px)] leading-[1.72] text-white/90">
     From CXO meet-ups and launches to award shows and international delegations, we help businesses plan, promote and deliver events that bring the right people together.
    </p>
    <div className="hero-reveal mt-8 flex flex-wrap justify-center gap-3">
     <Button href="/contact/" withArrow className="rounded-full px-7">Discuss Your Event</Button>
     <Button href="/services/" variant="secondary" withArrow className="rounded-full border-white/35 bg-white/10 px-7 text-white shadow-none backdrop-blur-xl hover:bg-white/20">Explore Services</Button>
    </div>
   </div>
   <HeroHighlights/>
  </div>
 </section>;
}

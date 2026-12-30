"use client";

import { useState } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

/** Content stays on both sides of the WE-style highlighted card interaction. */
const CAPABILITIES = [
  { title:"Event Strategy",body:"Concept, format and planning built around your business objectives." },
  { title:"Guest Curation",body:"Thoughtful invitations and delegate coordination for the right audience." },
  { title:"Production & Staging",body:"Technical production, AV, lighting and show coordination." },
  { title:"Global Logistics",body:"Venues, travel and local event arrangements managed together." },
  { title:"On-the-Day Delivery",body:"Professional coordination to keep your event running to plan." },
];

export function HomeHero() {
  const [active,setActive]=useState<number|null>(1);
  return (
    <section className="ee-home-hero relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover"
        style={{
          backgroundImage:"linear-gradient(180deg,rgba(14,13,13,.59) 0%,rgba(14,13,13,.48) 38%,rgba(14,13,13,.82) 100%),url('/images/hero.webp')",
          backgroundPosition:"center 45%"
        }}/>
      <div className="container-emlen flex min-h-[780px] flex-col justify-between gap-8 pb-9 pt-[185px] text-center sm:min-h-[870px] sm:gap-10 sm:pb-12 lg:min-h-[min(100svh,980px)]">
        <div className="mx-auto flex max-w-[1090px] flex-1 flex-col items-center justify-center pb-4">
          <div className="hero-reveal flex items-center justify-center gap-4 text-white/85">
            <span className="h-px w-10 bg-white/60 sm:w-16"/>
            <span className="text-[11px] font-semibold uppercase tracking-[.26em] sm:text-[12px]">Corporate Events</span>
            <span className="h-px w-10 bg-white/60 sm:w-16"/>
          </div>
          <h1 className="hero-reveal mt-5 font-[family-name:var(--font-heading)] text-[clamp(2.7rem,6.35vw,5.8rem)] font-extrabold leading-[1.015] tracking-[-.055em] [text-wrap:balance]">
            <span className="block text-white">Your events team,</span>
            <span className="block text-red">without the overhead.</span>
          </h1>
          <p className="hero-reveal mx-auto mt-6 max-w-[840px] text-[clamp(15px,1.35vw,18px)] leading-[1.72] text-white/90">
            From CXO meet-ups and launches to award shows and international delegations, we help businesses plan, promote and deliver events that bring the right people together.
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact/" withArrow className="rounded-full px-7">Discuss Your Event</Button>
            <Button href="/services/" variant="secondary" withArrow className="rounded-full border-white/35 bg-white/10 px-7 text-white shadow-none backdrop-blur-xl hover:bg-white/20">Explore Services</Button>
          </div>
        </div>
        <div aria-label="How we support your event" className="ee-hero-highlights w-full">
          {CAPABILITIES.map((cap,index)=>{
            const selected=active===index;
            return (
              <button key={cap.title} type="button"
                className={cn("ee-highlight-card group",selected&&"is-active")}
                onMouseEnter={()=>setActive(index)}
                onFocus={()=>setActive(index)}
                onClick={()=>setActive(selected?null:index)}
                aria-pressed={selected}>
                <span className="ee-highlight-heading">
                  <strong>{cap.title}</strong>
                  <span className="ee-highlight-sign" aria-hidden="true">{selected?"−":"+"}</span>
                </span>
                <span className="ee-highlight-description">{cap.body}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

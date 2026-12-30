"use client";

import { useState } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  { title: "Event Strategy", body: "Concept, format and planning built around your business objectives." },
  { title: "Guest Curation", body: "Thoughtful invitations and delegate coordination for the right audience." },
  { title: "Production & Staging", body: "Technical production, AV, lighting and show coordination." },
  { title: "Global Logistics", body: "Venues, travel and local event arrangements managed together." },
  { title: "On-the-Day Delivery", body: "Professional coordination to keep your event running to plan." },
];

export function HomeHero() {
  const [active, setActive] = useState<number | null>(2);

  return (
    <section className="home-hero relative isolate overflow-hidden bg-ink text-white">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(14,13,13,.6) 0%, rgba(14,13,13,.43) 43%, rgba(14,13,13,.75) 100%), url('/images/hero.webp')",
          backgroundPosition: "center 42%",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-transparent to-black/20" />
      <div className="container-emlen flex min-h-[760px] flex-col items-center justify-end pb-6 pt-[160px] text-center sm:min-h-[800px] sm:pb-8 lg:min-h-[min(100svh,940px)] lg:pt-[145px]">
        <div className="mb-auto mt-auto max-w-[1050px] pb-8 sm:pb-10">
          <div className="hero-reveal flex items-center justify-center gap-4 text-white/85" style={{ animationDelay: "60ms" }}>
            <span className="h-px w-8 bg-white/50 sm:w-16" />
            <span className="text-[10px] font-semibold uppercase tracking-[.30em] sm:text-[12px]">Corporate Events</span>
            <span className="h-px w-8 bg-white/50 sm:w-16" />
          </div>
          <h1 className="hero-reveal mt-5 font-[family-name:var(--font-heading)] text-[clamp(2.5rem,6.7vw,5.6rem)] font-extrabold leading-[1.01] tracking-[-.045em] [text-wrap:balance]" style={{ animationDelay: "140ms" }}>
            <span className="block text-white">Your events team,</span>
            <span className="block text-red">without the overhead.</span>
          </h1>
          <p className="hero-reveal mx-auto mt-6 max-w-[820px] text-[clamp(.92rem,1.5vw,1.12rem)] leading-[1.72] text-white/90" style={{ animationDelay: "220ms" }}>
            From CXO meet-ups and launches to award shows and international delegations, we help businesses plan, promote and deliver events that bring the right people together.
          </p>
          <div className="hero-reveal mt-7 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "300ms" }}>
            <Button href="/contact/" withArrow className="rounded-full px-7">Discuss Your Event</Button>
            <Button href="/services/" variant="secondary" withArrow className="rounded-full border-white/35 bg-white/10 px-7 text-white shadow-none backdrop-blur-xl hover:border-white/60 hover:bg-white/20">Explore Services</Button>
          </div>
        </div>
        <div className="hero-reveal w-full max-w-[1280px]" style={{ animationDelay: "400ms" }}>
          <div className="flex snap-x gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible lg:flex lg:items-stretch">
            {CAPABILITIES.map((cap, i) => {
              const selected = active === i;
              return (
                <button
                  key={cap.title}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(selected ? null : i)}
                  aria-pressed={selected}
                  className={cn(
                    "group relative min-h-[112px] min-w-[205px] flex-1 snap-center rounded-[25px] border px-4 py-4 text-left shadow-[0_12px_30px_rgba(0,0,0,.12)] transition-[background-color,transform,box-shadow,border-color] duration-300 hover:-translate-y-2 focus-visible:-translate-y-2 sm:min-w-0 sm:px-5 sm:py-5 lg:min-h-[135px]",
                    selected ? "-translate-y-2 border-red bg-red text-white shadow-[0_18px_38px_rgba(237,32,36,.3)]" : "border-white/90 bg-white text-ink hover:border-red hover:bg-red hover:text-white"
                  )}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className={cn("font-[family-name:var(--font-heading)] text-[15px] font-bold leading-tight lg:text-[17px]",selected?"text-white":"text-ink group-hover:text-white")}>{cap.title}</span>
                    <span className={cn("text-[23px] font-light leading-none",selected?"text-white":"text-red group-hover:text-white")}>{selected?"−":"+"}</span>
                  </span>
                  <span className={cn(
                    "mt-2 block text-[12.5px] leading-relaxed transition-colors",
                    selected ? "text-white/95" : "text-slate group-hover:text-white/95"
                  )}>{cap.body}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

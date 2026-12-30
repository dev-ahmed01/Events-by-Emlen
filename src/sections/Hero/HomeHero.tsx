"use client";

import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

/** WE's quadrant treatment, retaining all five approved Events capabilities. */
const CAPABILITIES = [
  { title:"Event Strategy",body:"Concept, format and planning built around your business objectives." },
  { title:"Guest Curation",body:"Thoughtful invitations and delegate coordination for the right audience." },
  { title:"Production & Staging",body:"Technical production, AV, lighting and show coordination." },
  { title:"Global Logistics",body:"Venues, travel and local event arrangements managed together." },
  { title:"On-the-Day Delivery",body:"Professional coordination to keep your event running to plan." },
] as const;

export function HomeHero() {
  const [selected,setSelected]=useState<number|null>(null);
  const row=useRef<HTMLDivElement>(null);

  const moveFill=(event:MouseEvent<HTMLButtonElement>)=>{
    const rect=event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--we-fill-x", `${event.clientX-rect.left}px`);
    event.currentTarget.style.setProperty("--we-fill-y", `${event.clientY-rect.top}px`);
  };
  const slide=(direction:-1|1)=>{
    const el=row.current;
    if(!el)return;
    const card=el.querySelector<HTMLElement>(".ee-highlight-card");
    el.scrollBy({left:direction*((card?.offsetWidth??300)+24),behavior:"smooth"});
  };

  return (
    <section className="ee-home-hero relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover"
        style={{backgroundImage:"linear-gradient(180deg,rgba(14,13,13,.59) 0%,rgba(14,13,13,.48) 38%,rgba(14,13,13,.82) 100%),url('/images/hero.webp')",backgroundPosition:"center 45%"}} />
      <div className="container-emlen flex min-h-[780px] flex-col justify-between gap-8 pb-9 pt-[185px] text-center sm:min-h-[870px] sm:gap-10 sm:pb-12 lg:min-h-[min(100svh,980px)]">
        <div className="mx-auto flex max-w-[1090px] flex-1 flex-col items-center justify-center pb-4">
          <h1 className="hero-reveal mt-0 font-[family-name:var(--font-heading)] text-[clamp(2.7rem,6.35vw,5.8rem)] font-extrabold leading-[1.015] tracking-[-.055em] [text-wrap:balance]">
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

        <div className="ee-highlight-region">
          <div className="ee-hero-highlights" ref={row} role="group" aria-label="How we support your event">
            {CAPABILITIES.map((cap,index)=>{
              const active=selected===index;
              return (
                <button key={cap.title} type="button"
                  className={cn("ee-highlight-card",active&&"is-active")}
                  onMouseMove={moveFill}
                  onMouseEnter={()=>setSelected(index)}
                  onMouseLeave={()=>setSelected(current=>current===index?null:current)}
                  onFocus={()=>setSelected(index)}
                  onBlur={()=>setSelected(current=>current===index?null:current)}
                  onClick={()=>setSelected(current=>current===index?null:index)}
                  aria-pressed={active}>
                  <span className="ee-highlight-heading">
                    <strong>{cap.title}</strong>
                    <span className="ee-highlight-sign" aria-hidden="true">
                      <svg viewBox="0 0 48 48" className="ee-highlight-plus" focusable="false">
                        <line className="ee-q-horizontal" x1="3" y1="24" x2="45" y2="24"/>
                        <line className="ee-q-vertical" x1="24" y1="3" x2="24" y2="45"/>
                        <path className="ee-q-highlight" pathLength="1" d="M24 3 V24 H45"/>
                      </svg>
                    </span>
                  </span>
                  <span className="ee-highlight-description">{cap.body}</span>
                </button>
              );
            })}
          </div>
          <div className="ee-highlight-controls flex items-center justify-end gap-2 pt-2">
            <button type="button" aria-label="Previous event highlight" onClick={()=>slide(-1)}
              className="ee-highlight-scroll-control grid h-9 w-9 place-items-center rounded-full border border-white/50 text-white hover:bg-white/20">←</button>
            <button type="button" aria-label="Next event highlight" onClick={()=>slide(1)}
              className="ee-highlight-scroll-control grid h-9 w-9 place-items-center rounded-full border border-white/50 text-white hover:bg-white/20">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

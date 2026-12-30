"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Button } from "@/elements/Button";
import { Check } from "@/elements/icons";
import { cn } from "@/lib/utils";

/**
 * WE One-Person Office benefits pattern:
 * one pinned stage with overlaid cards that flip their expanded state
 * as the visitor scrolls. The next card covers the previous one, not a 3D spin.
 */
const BENEFITS = [
  {
    title: "Events built around your business goals",
    description: "From private CXO conversations to international delegations, we shape every brief around the audience, format and results you have in mind.",
    points: ["Executive meet-ups and networking", "Business and product launches", "Corporate award ceremonies", "International tours and delegations"],
    image: "/images/services/cxo-meetups.jpg",
  },
  {
    title: "One team. From idea to delivery.",
    description: "One point of coordination for the people, suppliers, production and planning needed to deliver your event professionally.",
    points: ["A defined event plan", "Venue and supplier coordination", "Production and programme support", "A clear delivery handover"],
    image: "/images/services/award-shows.jpg",
  },
  {
    title: "Flexible support, at every stage",
    description: "Bring us in to oversee a complete event or take ownership of an individual part of the process.",
    points: ["Full event management", "Guest and delegate coordination", "Event production and logistics", "Venue and hotel booking"],
    image: "/images/services/business-networking.jpg",
  },
  {
    title: "Clarity from the first conversation",
    description: "We make the scope, timelines and responsibilities clear before delivery begins, so you know how the engagement works.",
    points: ["Practical planning advice", "Agreed deliverables", "Clear communication", "Transparent commercial scope"],
    image: "/images/services/venue-hotel-booking.jpg",
  },
] as const;

const PEEK = 52;
const FULL = 340;
const STAGE = 510;
const STICKY_TOP = 112;
const clamp = (value:number,min:number,max:number) => Math.min(max,Math.max(min,value));
const mix = (a:number,b:number,t:number) => a+(b-a)*t;

function cardGeometry(index:number,active:number) {
  if (index < active) return { top:index*PEEK, height:PEEK };
  if (index === active) return { top:index*PEEK, height:FULL };
  // Wait below the pinned viewport until this panel is being revealed.
  return {top:STAGE+index*12,height:PEEK};
}

function cardStyle(index:number,progress:number):CSSProperties {
  const scaled=clamp(progress*(BENEFITS.length-1),0,BENEFITS.length-1);
  const left=Math.min(BENEFITS.length-1,Math.floor(scaled));
  const right=Math.min(BENEFITS.length-1,left+1);
  const t=scaled-left;
  const before=cardGeometry(index,left);
  const after=cardGeometry(index,right);
  const height=mix(before.height,after.height,t);
  const top=mix(before.top,after.top,t);
  const details=clamp((height-PEEK)/(FULL-PEEK),0,1);
  const tilt=right>left&&index===right?-9*Math.sin(Math.PI*t):0;
  return {
    "--we-stack-top":`${top}px`,
    "--we-stack-height":`${height}px`,
    "--we-stack-details":`${details}`,
    "--we-stack-tilt":`${tilt}deg`,
    zIndex:index+1,
  } as CSSProperties;
}

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  const storyRef=useRef<HTMLDivElement>(null);
  const stageRef=useRef<HTMLDivElement>(null);
  const [enhanced,setEnhanced]=useState(false);
  const [progress,setProgress]=useState(0);

  useEffect(()=>{
    const media=window.matchMedia("(min-width:1024px) and (prefers-reduced-motion: no-preference)");
    let raf=0;
    const read=()=>{
      raf=0;
      const story=storyRef.current,stage=stageRef.current;
      if(!story||!stage||!media.matches)return;
      const rect=story.getBoundingClientRect();
      const distance=Math.max(1,story.offsetHeight-stage.offsetHeight);
      const next=clamp((STICKY_TOP-rect.top)/distance,0,1);
      setProgress(prev=>Math.abs(prev-next)>.001?next:prev);
    };
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(read);};
    const syncMode=()=>{
      setEnhanced(media.matches);
      schedule();
    };
    syncMode();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    media.addEventListener("change",syncMode);
    return ()=>{
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      media.removeEventListener("change",syncMode);
      cancelAnimationFrame(raf);
    };
  },[]);

  const goTo=useCallback((index:number)=>{
    const story=storyRef.current,stage=stageRef.current;
    if(!story||!stage||window.innerWidth<1024)return;
    const rect=story.getBoundingClientRect();
    const distance=Math.max(1,story.offsetHeight-stage.offsetHeight);
    const target=window.scrollY+rect.top-STICKY_TOP+(index/(BENEFITS.length-1))*distance;
    window.scrollTo({top:target,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  },[]);

  const activeIndex=Math.round(progress*(BENEFITS.length-1));

  return (
    <section id="why-different" className={cn("we-benefits bg-[#fffaf7] py-20 sm:py-24",enhanced&&"is-enhanced")}>
      <div className="container-emlen">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-eyebrow mb-3">{eyebrow}</p>
            <h2 className="t-h2">Limitless opportunities with <span className="text-red">Events by Emlen</span></h2>
            <p className="t-lead mt-4 max-w-[750px]">From the first conversation to the final guest departure, we bring the details together so your business can focus on the outcome.</p>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Request a callback</Button>
        </div>
        <div ref={storyRef} className="we-benefit-story relative mt-10">
          <div ref={stageRef} className="we-benefit-stage relative mx-auto max-w-[1280px]">
            {BENEFITS.map((benefit,index)=>(
              <article
                key={benefit.title}
                className="we-benefit-card relative overflow-hidden rounded-[22px] border border-[#eee9e5] bg-white shadow-[0_15px_32px_rgba(76,47,36,.11)]"
                aria-current={enhanced && activeIndex===index ? "true" : undefined}
                style={cardStyle(index,progress)}
              >
                <div className="absolute inset-y-0 left-0 w-[5px]" style={{background:index%2===0?"#ed2024":"#ffb900"}} aria-hidden="true" />
                <div className="we-benefit-top relative flex min-h-[52px] items-center gap-2 px-6 py-2 sm:px-8">
                  <button
                    type="button"
                    className="hidden min-h-11 flex-1 items-center justify-between gap-4 text-left font-[family-name:var(--font-heading)] text-[clamp(18px,1.6vw,21px)] font-extrabold leading-tight tracking-[-.03em] text-ink transition-colors hover:text-red focus-visible:text-red lg:flex"
                    aria-expanded={activeIndex===index}
                    aria-label={`Show ${benefit.title} in the benefits stack`}
                    onClick={()=>goTo(index)}
                  >
                    <span>{benefit.title}</span>
                    <span className="sr-only">{activeIndex===index?"Active section":"Show section"}</span>
                  </button>
                  <h3 className="font-[family-name:var(--font-heading)] text-[clamp(18px,2.2vw,24px)] font-extrabold leading-tight tracking-[-.03em] text-ink lg:hidden">{benefit.title}</h3>
                </div>
                <div className="we-benefit-details px-6 pb-5 sm:px-8 sm:pb-6" style={enhanced ? {pointerEvents:activeIndex===index?"auto":"none"} : undefined}>
                  <div className="grid items-center gap-5 sm:grid-cols-[1.2fr_.8fr] sm:gap-7">
                    <div>
                      <p className="max-w-[590px] text-[14px] leading-[1.75] text-mute sm:text-[15px]">{benefit.description}</p>
                      <ul className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2">
                        {benefit.points.map(point=>(
                          <li key={point} className="flex items-start gap-2 text-[12.5px] font-semibold leading-[1.55] text-ink sm:text-[13px]">
                            <span className="mt-[2px] inline-grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative h-[185px] overflow-hidden rounded-[16px] bg-[#ece3dc] sm:h-[220px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={benefit.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

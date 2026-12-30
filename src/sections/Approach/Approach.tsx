"use client";
import { useEffect,useRef,useState } from "react";
import type { CSSProperties } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

const STEPS=[
 {n:"01",stage:"DISCOVER",accent:"#ed2024",title:"Tell us your brief",body:"Share your objectives, audience, dates and budget — the whole event or a single element."},
 {n:"02",stage:"PLAN",accent:"#ffb900",title:"We shape the plan",body:"We design the event and recommend the right format, suppliers and promotion for your goals."},
 {n:"03",stage:"DELIVER",accent:"#ed2024",title:"We deliver the day",body:"We handle production, logistics and on-the-day delivery, so you can focus on your guests."},
] as const;

export function Approach(){
 const root=useRef<HTMLDivElement>(null);
 const [play,setPlay]=useState(false);
 useEffect(()=>{
   const el=root.current;
   if(!el||!("IntersectionObserver" in window)){setPlay(true);return;}
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setPlay(true);return;}
   const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setPlay(true);io.disconnect();}},{threshold:.18});
   io.observe(el);
   return ()=>io.disconnect();
 },[]);
 return <section id="how-it-works" className="ee-process bg-[#fffaf8] py-[78px] sm:py-[96px]">
  <div className="container-emlen">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="t-eyebrow mb-3">How To Get Started</p>
        <h2 className="t-h2">Your event, <span className="text-red">made simple.</span></h2></div>
      <Button href="/contact/" withArrow className="rounded-[13px]">Talk with us</Button>
    </div>
    <div ref={root} className={cn("ee-process-grid relative mt-12 grid gap-6 md:grid-cols-3",play&&"is-animated")}>
      {/* WE's connector only runs in gaps, in steps—not through the middle of the cards. */}
      <svg className="ee-process-connectors pointer-events-none absolute inset-0 z-0 h-full w-full" viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden="true">
        <path d="M383 224 H408 V182 H415 M785 182 H809 V140 H816" fill="none" stroke="#ed2024" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="square"/>
      </svg>
      {STEPS.map((step,index)=><article key={step.n}
        className="ee-process-card relative z-10 min-w-0 rounded-[27px] border border-[#eee9e5] bg-white px-7 pb-9 pt-11 shadow-[0_15px_34px_rgba(76,47,36,.08)]"
        style={{"--step-accent":step.accent,"--step-index":index} as CSSProperties}>
        <span className="ee-process-topbar" aria-hidden="true"/>
        <span className="ee-process-number">{step.n}</span>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[.13em] text-red">{step.stage}</p>
        <h3 className="font-[family-name:var(--font-heading)] text-[clamp(23px,2.2vw,31px)] font-extrabold leading-[1.14] tracking-[-.04em]">{step.title}</h3>
        <p className="mt-3 max-w-[330px] text-[14px] leading-[1.75] text-slate">{step.body}</p>
      </article>)}
    </div>
  </div>
 </section>;
}

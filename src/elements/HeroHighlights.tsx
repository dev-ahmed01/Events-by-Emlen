"use client";
import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

export type HighlightContent = { title: string; body: string };

/** One source for the exact WE-style hero cards on Home and every service. */
export const HOME_HIGHLIGHTS: HighlightContent[] = [
  { title: "Event Strategy", body: "Concept, format and planning built around your business objectives." },
  { title: "Guest Curation", body: "Thoughtful invitations and delegate coordination for the right audience." },
  { title: "Production & Staging", body: "Technical production, AV, lighting and show coordination." },
  { title: "Global Logistics", body: "Venues, travel and local event arrangements managed together." },
  { title: "On-the-Day Delivery", body: "Professional coordination to keep your event running to plan." },
];

export function HeroHighlights({capabilities=HOME_HIGHLIGHTS,light=false}:{
 capabilities?:readonly HighlightContent[];light?:boolean;
}) {
 const [selected,setSelected]=useState<number|null>(null);
 const row=useRef<HTMLDivElement>(null);
 const moveFill=(event:MouseEvent<HTMLButtonElement>)=>{
   const rect=event.currentTarget.getBoundingClientRect();
   event.currentTarget.style.setProperty("--we-fill-x",`${event.clientX-rect.left}px`);
   event.currentTarget.style.setProperty("--we-fill-y",`${event.clientY-rect.top}px`);
 };
 const slide=(direction:-1|1)=>{
   const el=row.current;
   if(!el)return;
   const card=el.querySelector<HTMLElement>(".ee-highlight-card");
   el.scrollBy({left:direction*((card?.offsetWidth??300)+24),behavior:"smooth"});
 };

 return (
  <div className="ee-highlight-region">
   <div className="ee-hero-highlights" ref={row} role="group" aria-label="How we support your event">
    {capabilities.map((cap,index)=>{
     const active=selected===index;
     return <button key={cap.title} type="button"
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
     </button>;
    })}
   </div>
   <div className="ee-highlight-controls flex items-center justify-end gap-2 pt-2">
    <button type="button" aria-label="Previous event highlight" onClick={()=>slide(-1)}
     className={cn("ee-highlight-scroll-control grid h-9 w-9 place-items-center rounded-full border hover:bg-black/5",light?"border-black/25 text-ink":"border-white/50 text-white hover:bg-white/20")}>←</button>
    <button type="button" aria-label="Next event highlight" onClick={()=>slide(1)}
     className={cn("ee-highlight-scroll-control grid h-9 w-9 place-items-center rounded-full border hover:bg-black/5",light?"border-black/25 text-ink":"border-white/50 text-white hover:bg-white/20")}>→</button>
   </div>
  </div>
 );
}

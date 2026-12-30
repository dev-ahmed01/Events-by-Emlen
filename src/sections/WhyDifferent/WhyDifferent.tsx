"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";
import { Check } from "@/elements/icons";

/** Shared four-card Why Us content. Cards flip in place rather than sliding
 * or stacking over each other, preserving readable text at every viewport. */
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

function FlipBenefitCard({benefit,index}:{benefit:typeof BENEFITS[number];index:number}) {
 const [flipped,setFlipped]=useState(false);
 return (
  <article className="ee-why-flip-card" data-flipped={flipped}>
   <button
     type="button"
     className="ee-why-flip-control group"
     aria-pressed={flipped}
     aria-label={`${benefit.title}. ${flipped?"Show front":"Flip to see how we help"}`}
     onMouseEnter={()=>setFlipped(true)}
     onMouseLeave={()=>setFlipped(false)}
     onClick={()=>setFlipped(current=>!current)}
   >
    <span className="ee-why-flip-inner">
     <span className="ee-why-flip-face ee-why-flip-front">
      <Image src={benefit.image} alt="" fill sizes="(max-width:768px) 100vw, 50vw" className="ee-why-flip-image object-cover" />
      <span className="ee-why-flip-overlay"/>
      <span className="ee-why-flip-index">0{index+1} / 04</span>
      <span className="ee-why-flip-front-content">
       <strong>{benefit.title}</strong>
       <span className="ee-why-flip-hint">Discover how we help <span aria-hidden="true">↗</span></span>
      </span>
     </span>
     <span className="ee-why-flip-face ee-why-flip-back">
      <span className="ee-why-flip-index">0{index+1} / 04</span>
      <strong className="ee-why-flip-back-title">{benefit.title}</strong>
      <span className="ee-why-flip-description">{benefit.description}</span>
      <span className="ee-why-flip-points">
       {benefit.points.map(point=><span className="ee-why-flip-point" key={point}>
        <span className="ee-why-flip-check" aria-hidden="true"><Check className="h-3 w-3"/></span>
        {point}
       </span>)}
      </span>
      <span className="ee-why-flip-hint ee-why-flip-back-hint">Flip back <span aria-hidden="true">↩</span></span>
     </span>
    </span>
   </button>
  </article>
 );
}

export function WhyDifferent({eyebrow="Benefits"}:{eyebrow?:string}={}) {
 return <section id="why-different" className="ee-why-flip-section bg-[#fffaf7] py-20 sm:py-24">
  <div className="container-emlen">
   <div className="flex flex-wrap items-end justify-between gap-6">
    <div>
     <p className="t-eyebrow mb-3">{eyebrow}</p>
     <h2 className="t-h2">Built around your business. <span className="text-red">Delivered with care.</span></h2>
     <p className="t-lead mt-4 max-w-[750px]">A coordinated team to make the work behind your event easier, from defining the brief to taking care of the details.</p>
    </div>
    <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
   </div>
   <div className="ee-why-flip-grid mt-10">
    {BENEFITS.map((benefit,index)=><FlipBenefitCard key={benefit.title} benefit={benefit} index={index}/>)}
   </div>
  </div>
 </section>;
}

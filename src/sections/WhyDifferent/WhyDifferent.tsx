"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";
import { benefitStackFrames } from "./stackMotion";

/** WE-style benefits, shown as one full card at a time during a 360° overlay. */
const BENEFITS = [
  {
    tone: "red",
    title: "Events built around your goals",
    description: "From private CXO conversations to international delegations, we shape every brief around the audience, format and results you have in mind.",
    points: ["Executive meet-ups and networking", "Business and product launches", "Corporate award ceremonies", "International tours and delegations"],
    image: "/images/services/cxo-meetups.jpg",
  },
  {
    tone: "yellow",
    title: "One team, from idea to delivery",
    description: "A single point of coordination for the people, suppliers, production and planning needed to deliver your event professionally.",
    points: ["A defined event plan", "Venue and supplier coordination", "Production and programme support", "A clear delivery handover"],
    image: "/images/services/award-shows.jpg",
  },
  {
    tone: "red",
    title: "Flexible support, at every stage",
    description: "Bring us in to oversee a complete event or to take ownership of an individual part of the process.",
    points: ["Full event management", "Guest and delegate coordination", "Event production and logistics", "Venue and hotel booking"],
    image: "/images/services/business-networking.jpg",
  },
  {
    tone: "yellow",
    title: "Clarity from the first conversation",
    description: "We make the scope, timelines and responsibilities clear before delivery begins, so you always know how the engagement works.",
    points: ["Practical planning advice", "Agreed deliverables", "Clear communication", "Transparent commercial scope"],
    image: "/images/services/venue-hotel-booking.jpg",
  },
] as const;

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const track=trackRef.current,stage=stageRef.current;
    if(!track||!stage)return;
    const cards=Array.from(stage.querySelectorAll<HTMLElement>(".ee-bn-card"));
    const n=cards.length;
    if(!n)return;
    const compact=window.matchMedia("(max-width: 900px), (max-height: 479px)");
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
    const hold=.2,step=.55,span=step*(n-1)/(step*(n-1)+hold);
    let target=0,current=0,frame=0,lastFrame=0;

    const reset=()=>{
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      cards.forEach(card=>{
        for(const property of ["transform","opacity","visibility","z-index","pointer-events"])
          card.style.removeProperty(property);
      });
    };

    const paint=(position:number)=>{
      const poses=benefitStackFrames(position,n);
      cards.forEach((card,i)=>{
        const pose=poses[i];
        card.style.visibility=pose.visible?"visible":"hidden";
        card.style.pointerEvents=pose.interactive?"auto":"none";
        card.style.opacity=String(pose.opacity);
        card.style.zIndex=String(pose.layer);
        // Both cards occupy the SAME footprint. The new card spins over the
        // previous one with a positive Z lift, never into the previous text.
        card.style.transform=`translate3d(0,${pose.y}px,${pose.z}px) rotateX(${pose.rotation}deg) scale(${pose.scale})`;
      });
    };

    const tick=(time:number)=>{
      frame=0;
      const elapsed=lastFrame?Math.min(time-lastFrame,50):16;
      lastFrame=time;
      const distance=target-current;
      current=Math.abs(distance)<.0004?target:current+distance*(1-Math.exp(-elapsed/1000*6));
      paint(current);
      if(Math.abs(target-current)>.0004)frame=requestAnimationFrame(tick);
    };

    const readScroll=()=>{
      if(compact.matches||reduced.matches)return;
      const range=track.offsetHeight-window.innerHeight;
      const fraction=range>0?clamp(-track.getBoundingClientRect().top/range,0,1):0;
      const q=clamp(fraction/span,0,1)*(n-1),k=Math.floor(q);
      target=k>=n-1?n-1:k+clamp((q-k-.03)/.94,0,1);
      if(!frame){lastFrame=0;frame=requestAnimationFrame(tick);}
    };

    const updateMode=()=>{
      if(compact.matches||reduced.matches){reset();return;}
      readScroll();
      current=target;
      paint(current);
    };
    updateMode();
    window.addEventListener("scroll",readScroll,{passive:true});
    window.addEventListener("resize",updateMode);
    compact.addEventListener("change",updateMode);
    reduced.addEventListener("change",updateMode);
    return ()=>{
      window.removeEventListener("scroll",readScroll);
      window.removeEventListener("resize",updateMode);
      compact.removeEventListener("change",updateMode);
      reduced.removeEventListener("change",updateMode);
      reset();
    };
  }, []);

  return (
    <section id="why-different" className="ee-bn-section bg-[#fffaf7]" style={{ "--n": BENEFITS.length } as CSSProperties}>
      <div ref={trackRef} className="ee-bn-track">
        <div className="ee-bn-pin">
          <div className="container-emlen ee-bn-pininner">
            <header className="ee-bn-head">
              <div>
                <p className="t-eyebrow ee-bn-kicker">{eyebrow}</p>
                <h2 className="ee-bn-h2">
                  Built around your business. <span className="text-red">Delivered with care.</span>
                </h2>
              </div>
              <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
            </header>

            <div ref={stageRef} className="ee-bn-stage">
              {BENEFITS.map((benefit, i) => (
                <article
                  key={benefit.title}
                  className={"ee-bn-card " + (benefit.tone === "yellow" ? "is-yellow" : "is-red")}
                  style={{ zIndex: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
                >
                  <div className="ee-bn-face ee-bn-front">
                    <span className="ee-bn-bar" aria-hidden="true" />
                    <header className="ee-bn-strip">
                      <h3 className="ee-bn-title">{benefit.title}</h3>
                    </header>
                    <div className="ee-bn-body">
                      <div className="ee-bn-copy">
                        <p className="ee-bn-text">{benefit.description}</p>
                        <ul className="ee-bn-points">
                          {benefit.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                      </div>
                      <div className="ee-bn-photo">
                        <Image src={benefit.image} alt="" fill sizes="(max-width:900px) 100vw, 38vw" className="object-cover" />
                      </div>
                    </div>
                  </div>
                  <div className="ee-bn-face ee-bn-back" aria-hidden="true">
                    <span className="ee-bn-back-title">{benefit.title}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

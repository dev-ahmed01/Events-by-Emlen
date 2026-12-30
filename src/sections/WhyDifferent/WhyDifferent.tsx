"use client";

import { useState } from "react";
import { Check } from "@/elements/icons";
import { Button } from "@/elements/Button";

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

function StackCard({ benefit, index, flipped, toggle }: {
  benefit: (typeof BENEFITS)[number];
  index: number;
  flipped: boolean;
  toggle: () => void;
}) {
  return (
    <article
      className="relative lg:sticky"
      style={{ top: `${104 + index * 15}px`, zIndex: index + 1 }}
    >
      <div className="relative h-[440px] w-full rounded-[28px] [perspective:1400px] sm:h-[355px] lg:h-[390px]">
        <button
          type="button"
          aria-pressed={flipped}
          aria-label={`${benefit.title}: ${flipped ? "show overview" : "flip to see key details"}`}
          onClick={toggle}
          className="relative block h-full w-full rounded-[28px] text-left shadow-[0_24px_56px_rgba(40,26,24,.14)] transition-[box-shadow] hover:shadow-[0_30px_64px_rgba(40,26,24,.20)] focus-visible:outline-offset-4"
        >
          <div
            className="relative h-full w-full rounded-[28px] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] [transform-style:preserve-3d]"
            style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
          >
            <div
              className="absolute inset-0 flex flex-col overflow-hidden rounded-[28px] border border-[#eee7e2] bg-white [backface-visibility:hidden] sm:flex-row"
              style={{ backfaceVisibility: "hidden" }}
            >
              <span className="absolute left-0 right-0 top-0 z-10 h-[6px] bg-red" aria-hidden="true" />
              <div className="flex min-w-0 flex-1 flex-col justify-center px-6 py-7 sm:px-9 lg:px-12">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red text-[13px] font-extrabold text-white">0{index+1}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[.17em] text-red">Why Events by Emlen</span>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.45rem,2.7vw,2.1rem)] font-extrabold leading-[1.12] tracking-[-.04em] text-ink">{benefit.title}</h3>
                <p className="mt-4 max-w-[550px] text-[13px] leading-[1.7] text-mute sm:text-[14px]">{benefit.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold text-red">Flip to see the details <span aria-hidden="true">↗</span></span>
              </div>
              <div className="relative h-[135px] shrink-0 overflow-hidden bg-[#e9ded7] sm:mr-5 sm:my-5 sm:h-auto sm:w-[39%] sm:rounded-[21px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={benefit.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
            <div
              className="absolute inset-0 flex flex-col justify-center overflow-hidden rounded-[28px] border border-[#cf2528] bg-[#ed2024] px-7 py-7 text-white [backface-visibility:hidden] sm:px-12"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <span className="text-[11px] font-semibold uppercase tracking-[.18em] text-white/85">0{index+1} / 04 — What you get</span>
              <h3 className="mt-4 max-w-[900px] font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.5vw,2.05rem)] font-extrabold leading-tight text-white">{benefit.title}</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {benefit.points.map((point)=>(
                  <li key={point} className="flex items-start gap-3 text-[12.5px] font-medium leading-[1.5] sm:text-[14px]">
                    <span className="mt-0.5 inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-red"><Check className="h-4 w-4"/></span>
                    {point}
                  </li>
                ))}
              </ul>
              <span className="mt-5 text-[12px] font-semibold text-white/90">Tap again to return ↩</span>
            </div>
          </div>
        </button>
      </div>
    </article>
  );
}

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  const [flipped, setFlipped] = useState<number[]>([]);
  return (
    <section id="why-different" className="bg-[#fffaf7] py-16 sm:py-24">
      <div className="container-emlen">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-eyebrow mb-3">{eyebrow}</p>
            <h2 className="t-h2">Why work with <span className="text-red">Events by Emlen?</span></h2>
            <p className="t-lead mt-4 max-w-[720px]">Thoughtfully planned business events, with flexible support and one coordinated approach.</p>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Request a callback</Button>
        </div>
        <div className="relative mt-10 space-y-5 lg:space-y-[90px] lg:pb-28">
          {BENEFITS.map((benefit,index)=>(
            <StackCard key={benefit.title} benefit={benefit} index={index}
              flipped={flipped.includes(index)}
              toggle={() => setFlipped(old => old.includes(index) ? old.filter(x=>x!==index) : [...old,index])}/>
          ))}
        </div>
      </div>
    </section>
  );
}

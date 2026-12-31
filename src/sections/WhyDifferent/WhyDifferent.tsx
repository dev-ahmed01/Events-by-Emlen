"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";

/** Shared by Home, All Services and every service route.
 * A first half-turn reveals the back; leaving hover or flipping again completes
 * a continuous 360-degree turn (180 -> 360) rather than reversing direction.
 * Touch and keyboard users can toggle the two faces by activating the button.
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

type Benefit = typeof BENEFITS[number];

function BenefitFlipCard({ benefit, index }: { benefit: Benefit; index: number }) {
  const [halfTurns, setHalfTurns] = useState(0);
  const lastPointer = useRef<string | null>(null);
  const isBack = halfTurns % 2 === 1;
  const rotate = () => setHalfTurns(value => value + 1);
  const onEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      setHalfTurns(value => value % 2 === 0 ? value + 1 : value);
    }
  };
  const onLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      setHalfTurns(value => value % 2 === 1 ? value + 1 : value);
    }
  };
  const onActivate = (event: MouseEvent<HTMLButtonElement>) => {
    // Mouse hovering already reveals the back; click is for touch and keyboard.
    if (event.detail === 0 || lastPointer.current !== "mouse") rotate();
  };

  return (
    <article className="ee-why-rotation-card">
      <button
        type="button"
        className="ee-why-rotation-button"
        aria-label={`${benefit.title}. ${isBack ? "Show the front of the card" : "Show the benefits and details"}`}
        aria-pressed={isBack}
        style={{ "--ee-turn": `${halfTurns * 180}deg` } as CSSProperties}
        onPointerDown={event => { lastPointer.current = event.pointerType; }}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onClick={onActivate}
      >
        <span className="ee-why-rotation-inner">
          <span className="ee-why-rotation-face ee-why-rotation-front" aria-hidden={isBack}>
            <Image src={benefit.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" className="ee-why-rotation-photo object-cover" />
            <span className="ee-why-rotation-shade" />
            <span className="ee-why-rotation-number">0{index + 1} / 04</span>
            <span className="ee-why-rotation-glass">
              <strong>{benefit.title}</strong>
              <span>How we support your business <span aria-hidden="true">↗</span></span>
            </span>
          </span>
          <span className="ee-why-rotation-face ee-why-rotation-back" aria-hidden={!isBack}>
            <span className="ee-why-rotation-number">0{index + 1} / 04</span>
            <strong className="ee-why-rotation-back-heading">{benefit.title}</strong>
            <span className="ee-why-rotation-description">{benefit.description}</span>
            <span className="ee-why-rotation-points">
              {benefit.points.map(point => <span key={point} className="ee-why-rotation-point">
                <span className="ee-why-rotation-check" aria-hidden="true">✓</span>{point}
              </span>)}
            </span>
            <span className="ee-why-rotation-instruction">Turn back <span aria-hidden="true">↩</span></span>
          </span>
        </span>
      </button>
    </article>
  );
}

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  return (
    <section id="why-different" className="ee-why-rotation-section bg-[#fffaf7] py-20 sm:py-24">
      <div className="container-emlen">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 flex-1 basis-[560px]">
            <p className="t-eyebrow mb-3">{eyebrow}</p>
            <h2 className="t-h2" data-ebe="benefits_heading" data-ebe-html>Built around your business. <span className="text-red">Delivered with care.</span></h2>
            <p className="t-lead mt-4 max-w-[750px]">A coordinated team to make the work behind your event easier, from defining the brief to taking care of the details.</p>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
        </div>
        <div className="ee-why-rotation-grid mt-10">
          {BENEFITS.map((benefit, index) => <BenefitFlipCard key={benefit.title} benefit={benefit} index={index} />)}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type AnimationEvent, type MouseEvent, type PointerEvent } from "react";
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


type FlipFace = "front" | "back";
type FlipStage = "rest" | "start" | "middle" | "finish";

/** A genuine 360-degree rotation per flip. The opposite-facing content
 * is visible through the middle 180 degrees, then becomes the resting face.
 * Front and back are always readable at the end of the full revolution.
 */
function CardFace({ benefit, index, face, stage }: { benefit: Benefit; index: number; face: FlipFace; stage: FlipStage }) {
  const stageName = stage === "rest" ? "" : " ee-why-rotation-stage-" + stage;
  if (face === "front") {
    return (
      <span className={"ee-why-rotation-face ee-why-rotation-front" + stageName} aria-hidden="true">
        <span className="ee-why-rotation-photo" style={{ backgroundImage: "url('" + benefit.image + "')" }} />
        <span className="ee-why-rotation-shade" />
        <span className="ee-why-rotation-number">0{index + 1} / 04</span>
        <span className="ee-why-rotation-glass">
          <strong>{benefit.title}</strong>
          <span>How we support your business <span aria-hidden="true">↗</span></span>
        </span>
      </span>
    );
  }
  return (
    <span className={"ee-why-rotation-face ee-why-rotation-back" + stageName} aria-hidden="true">
      <span className="ee-why-rotation-number">0{index + 1} / 04</span>
      <strong className="ee-why-rotation-back-heading">{benefit.title}</strong>
      <span className="ee-why-rotation-description">{benefit.description}</span>
      <span className="ee-why-rotation-points">
        {benefit.points.map(point => (
          <span key={point} className="ee-why-rotation-point">
            <span className="ee-why-rotation-check" aria-hidden="true">✓</span>
            {point}
          </span>
        ))}
      </span>
      <span className="ee-why-rotation-instruction">Turn back <span aria-hidden="true">↩</span></span>
    </span>
  );
}

function BenefitFlipCard({ benefit, index }: { benefit: Benefit; index: number }) {
  const [showBack, setShowBack] = useState(false);
  const [desiredBack, setDesiredBack] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [spinId, setSpinId] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const lastPointer = useRef<string | null>(null);

  useEffect(() => { setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (spinning || desiredBack === showBack) return;
    if (reduceMotion) { setShowBack(desiredBack); return; }
    setSpinId(value => value + 1);
    setSpinning(true);
  }, [showBack, desiredBack, spinning, reduceMotion]);

  const onEnd = (event: AnimationEvent<HTMLSpanElement>) => {
    if (event.target !== event.currentTarget || event.animationName !== "ee-why-full-spin") return;
    setShowBack(value => !value);
    setSpinning(false);
  };
  const onEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") setDesiredBack(true);
  };
  const onLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") setDesiredBack(false);
  };
  const onActivate = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0 || lastPointer.current !== "mouse") {
      setDesiredBack(value => !value);
    }
  };
  const currentFace: FlipFace = showBack ? "back" : "front";
  const nextFace: FlipFace = showBack ? "front" : "back";
  return (
    <article className="ee-why-rotation-card">
      <button
        type="button"
        className="ee-why-rotation-button"
        aria-label={benefit.title + ". " + (showBack ? "Show photo" : "Show details")}
        aria-pressed={showBack}
        aria-busy={spinning}
        onPointerDown={event => { lastPointer.current = event.pointerType; }}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onClick={onActivate}
      >
        <span key={spinId} className={"ee-why-rotation-inner" + (spinning ? " is-spinning" : "")} onAnimationEnd={onEnd}>
          {spinning ? (
            <>
              <CardFace benefit={benefit} index={index} face={currentFace} stage="start" />
              <CardFace benefit={benefit} index={index} face={nextFace} stage="middle" />
              <CardFace benefit={benefit} index={index} face={nextFace} stage="finish" />
            </>
          ) : (
            <CardFace benefit={benefit} index={index} face={currentFace} stage="rest" />
          )}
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
            <h2 className="t-h2">Built around your business. <span className="text-red">Delivered with care.</span></h2>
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

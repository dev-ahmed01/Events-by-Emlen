"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";

/**
 * WE "Benefits" design. A pinned, scroll-driven 3D flip sequence that mirrors
 * Workspace by Emlen's own benefits section. The header pins while the cards
 * flip through on the X axis, one per scroll step: the top card flips up and
 * away to reveal the next card (already flat) beneath it. A scroll handler maps
 * scroll progress through the tall track to each card's rotateX. On small
 * screens the pin is dropped and the cards render as a plain stacked list.
 */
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
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>(".ee-bn-card"));
    const n = cards.length;
    const isCompact = window.matchMedia("(max-width: 900px), (max-height: 479px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
    const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
    // Match Workspace by Emlen's full-circle incoming card flip, title-strip stack,
    // stagger, dwell and deceleration, without adding GSAP to this React site.
    const hold = 0.2;
    const step = 0.55;
    const span = step * (n - 1) / (step * (n - 1) + hold);
    let stageHeight = 0;
    let strip = 56;
    let initialTop = 0;
    let target = 0;
    let current = 0;
    let frame = 0;
    let lastFrame = 0;

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      stage.style.removeProperty("--ee-bn-card-height");
      cards.forEach((card) => {
        card.style.removeProperty("transform");
        card.style.removeProperty("opacity");
        card.style.removeProperty("visibility");
        card.style.removeProperty("z-index");
        card.style.removeProperty("pointer-events");
        card.style.removeProperty("--ee-bn-bar");
      });
    };

    const paint = (progress: number) => {
      cards.forEach((card, i) => {
        const part = i === 0 ? 1 : clamp(progress - (i - 1), 0, 1);
        if (i > 0 && part <= 0.0005) {
          card.style.visibility = "hidden";
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          return;
        }
        const eased = ease(part);
        const rest = initialTop + i * strip;
        const travel = Math.max(110, stageHeight * 0.5 - rest);
        const lift = Math.sin(Math.PI * eased);
        const rotation = -360 * (1 - eased); // complete WE-style 360° X-axis spin
        card.style.visibility = "visible";
        card.style.zIndex = String(i + 1);
        card.style.opacity = String(i === 0 ? 1 : clamp(part / 0.18, 0, 1));
        card.style.transform = `translate3d(0,${rest + (1 - eased) * travel}px,0) rotateX(${rotation}deg) scale(${1 + lift * 0.035})`;
        card.style.setProperty("--ee-bn-bar", String(i === 0 ? 1 : clamp((part - 0.35) / 0.4, 0, 1)));
        card.style.pointerEvents = Math.round(progress) === i ? "auto" : "none";
      });
    };

    const measure = () => {
      if (isCompact.matches || reduceMotion.matches) {
        reset();
        return;
      }
      strip = cards[0]?.querySelector(".ee-bn-strip")?.getBoundingClientRect().height || 56;
      stageHeight = stage.clientHeight;
      const height = Math.round(clamp(stageHeight - (n - 1) * strip, 250, 480));
      stage.style.setProperty("--ee-bn-card-height", `${height}px`);
      initialTop = Math.max(0, Math.round((stageHeight - (height + (n - 1) * strip)) * 0.35));
      readScroll();
      current = target;
      paint(current);
    };

    const tick = (time: number) => {
      frame = 0;
      const elapsed = lastFrame ? Math.min(time - lastFrame, 50) : 16;
      lastFrame = time;
      const delta = target - current;
      current = Math.abs(delta) < 0.0004 ? target : current + delta * (1 - Math.exp(-(elapsed / 1000) * 4.2));
      paint(current);
      if (Math.abs(target - current) > 0.0004) frame = requestAnimationFrame(tick);
    };

    function readScroll() {
      if (isCompact.matches || reduceMotion.matches) return;
      const available = track!.offsetHeight - window.innerHeight;
      const fraction = available > 0 ? clamp(-track!.getBoundingClientRect().top / available, 0, 1) : 0;
      const q = clamp(fraction / span, 0, 1) * (n - 1);
      const k = Math.floor(q);
      target = k >= n - 1 ? n - 1 : k + clamp((q - k - 0.03) / 0.94, 0, 1);
      if (!frame) {
        lastFrame = 0;
        frame = requestAnimationFrame(tick);
      }
    }

    const handleMode = () => measure();
    measure();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", measure);
    isCompact.addEventListener("change", handleMode);
    reduceMotion.addEventListener("change", handleMode);
    return () => {
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", measure);
      isCompact.removeEventListener("change", handleMode);
      reduceMotion.removeEventListener("change", handleMode);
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
                  style={{ zIndex: i + 1, visibility: i === 0 ? "visible" : "hidden" }}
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

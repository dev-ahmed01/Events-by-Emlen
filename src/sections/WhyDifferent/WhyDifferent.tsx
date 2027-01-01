"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";
import "./whyDifferent.css";

/* The wording, bullets, and photography are deliberately unchanged. */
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

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smootherstep = (t: number) => { const x = clamp(t, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };

/**
 * Directly ports WE's managed-office Benefits interaction model:
 * pinned viewport; stacked absolute 3D cards; one scroll-controlled 360deg
 * rotation per transition; back face holds the large benefit title.
 * Unlike IntersectionObserver entrance animations this is deterministic
 * from scroll progress and can scrub smoothly backwards as in WE.
 */
export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string; serviceSlug?: string } = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const media = window.matchMedia("(min-width: 901px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)");
    let cleanup: (() => void) | undefined;

    const setup = () => {
      cleanup?.();
      cleanup = undefined;
      if (!media.matches) {
        section.classList.remove("ee-we-live");
        return;
      }
      const cards = Array.from(stage.querySelectorAll<HTMLElement>(".ee-we-card"));
      if (cards.length < 2) return;
      section.classList.add("ee-we-live");
      let stageH = 0, strip = 56, cardH = 340, current = 0, target = 0, raf = 0, last = -1, active = true;
      const length = cards.length;

      const measure = () => {
        stageH = stage.clientHeight;
        strip = cards[0].querySelector<HTMLElement>(".ee-we-strip")?.offsetHeight || 56;
        cardH = Math.round(clamp(stageH - (length - 1) * strip, 230, 500));
        stage.style.setProperty("--ee-we-cardh", cardH + "px");
      };

      const render = (p: number) => {
        cards.forEach((card, i) => {
          const amount = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
          if (i > 0 && amount <= 0.0005) {
            card.style.visibility = "hidden";
            return;
          }
          card.style.visibility = "visible";
          const eased = smootherstep(amount);
          const lift = Math.sin(Math.PI * eased);
          const rest = i * strip;
          const travel = Math.max(110, stageH * 0.5 - rest);
          const y = rest + (1 - eased) * travel;
          const x = -360 * (1 - eased);
          const scale = 1 + lift * 0.035;
          card.style.transform = "perspective(2200px) translate3d(0," + y.toFixed(2) + "px,0) rotateX(" + x.toFixed(2) + "deg) scale(" + scale.toFixed(4) + ")";
          card.style.opacity = i === 0 ? "1" : String(clamp(amount / 0.18, 0, 1));
          card.style.zIndex = String(i + 1);
          card.style.pointerEvents = Math.round(p) === i ? "auto" : "none";
        });
      };

      const updateTarget = () => {
        const rect = section.getBoundingClientRect();
        const distance = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = clamp(-rect.top / distance, 0, 1);
        // Match WE's small pause at the start of each scroll step.
        const q = progress * (length - 1);
        const k = Math.floor(q);
        target = k >= length - 1 ? length - 1 : k + clamp((q - k - 0.03) / 0.94, 0, 1);
      };

      let previousTime = 0;
      const tick = (time: number) => {
        if (!active) return;
        const dt = previousTime ? Math.min(50, time - previousTime) : 16;
        previousTime = time;
        if (Math.abs(target - current) > 0.0004) current += (target - current) * (1 - Math.exp(-dt / 1000 * 4.2));
        else current = target;
        if (Math.abs(last - current) > 0.00001) { render(current); last = current; }
        raf = window.requestAnimationFrame(tick);
      };
      const onResize = () => { measure(); updateTarget(); render(current); };
      measure();
      updateTarget();
      current = target;
      render(current);
      raf = window.requestAnimationFrame(tick);
      window.addEventListener("scroll", updateTarget, { passive: true });
      window.addEventListener("resize", onResize);
      cleanup = () => {
        active = false;
        window.cancelAnimationFrame(raf);
        window.removeEventListener("scroll", updateTarget);
        window.removeEventListener("resize", onResize);
        section.classList.remove("ee-we-live");
        stage.style.removeProperty("--ee-we-cardh");
        cards.forEach((card) => {
          card.style.transform = "";
          card.style.visibility = "";
          card.style.opacity = "";
          card.style.zIndex = "";
          card.style.pointerEvents = "";
        });
      };
    };
    setup();
    media.addEventListener("change", setup);
    return () => { media.removeEventListener("change", setup); cleanup?.(); };
  }, []);

  return (
    <section ref={sectionRef} id="why-different" className="ee-we-benefits" style={{ "--ee-we-count": BENEFITS.length } as CSSProperties}>
      <div className="ee-we-pin">
        <div className="container-emlen ee-we-inner">
          <header className="ee-we-head">
            <div>
              <p className="t-eyebrow ee-we-kicker">{eyebrow}</p>
              <h2 className="ee-we-heading">Built around your business. <span className="text-red">Delivered with care.</span></h2>
            </div>
            <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
          </header>
          <div ref={stageRef} className="ee-we-stage">
            {BENEFITS.map((benefit, i) => (
              <article key={benefit.title} className={"ee-we-card " + (benefit.tone === "yellow" ? "is-yellow" : "is-red")} style={{ "--ee-we-i": i } as CSSProperties}>
                <div className="ee-we-face ee-we-front">
                  <span className="ee-we-bar" aria-hidden="true"/>
                  <header className="ee-we-strip"><h3 className="ee-we-title">{benefit.title}</h3></header>
                  <div className="ee-we-body">
                    <div className="ee-we-copy">
                      <p className="ee-we-text">{benefit.description}</p>
                      <ul className="ee-we-points">{benefit.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    </div>
                    <div className="ee-we-photo">
                      <Image src={benefit.image} alt="" fill sizes="(max-width:900px) 100vw, 38vw" className="object-cover"/>
                    </div>
                  </div>
                </div>
                <div className="ee-we-face ee-we-back" aria-hidden="true"><span>{benefit.title}</span></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

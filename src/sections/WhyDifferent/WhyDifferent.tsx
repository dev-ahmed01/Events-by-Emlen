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

const smooth = (t: number) => t * t * (3 - 2 * t);

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const cards = Array.from(stage.querySelectorAll<HTMLElement>(".ee-bn-card"));
    const n = cards.length;
    const mqMobile = window.matchMedia("(max-width: 860px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const render = () => {
      raf = 0;
      // Mobile or reduced-motion: no flip, let the CSS stack handle layout.
      if (mqMobile.matches || mqReduce.matches) {
        cards.forEach((c) => {
          c.style.transform = "";
          c.style.zIndex = "";
        });
        return;
      }
      const total = track.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -track.getBoundingClientRect().top / total)) : 0;

      // Map progress to a continuous card index with a dwell on each card.
      const P = progress * (n - 1);
      const k = Math.min(Math.floor(P), n - 2);
      const raw = P - k;
      const eased = raw < 0.28 ? 0 : raw > 0.72 ? 1 : smooth((raw - 0.28) / 0.44);
      const s = k + eased;

      cards.forEach((card, i) => {
        // Card i stays flat (0deg) until its turn, then flips up and away to
        // -180deg, revealing the next card (flat) stacked beneath it. Once it
        // passes edge-on (-90deg) we fade it out, so the reveal is always clean
        // regardless of backface-visibility support.
        const rot = Math.max(-180, Math.min(0, -(s - i) * 180));
        card.style.transform = `rotateX(${rot}deg)`;
        card.style.opacity = rot <= -90 ? "0" : "1";
        card.style.zIndex = String(n - i);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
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
                  style={{ zIndex: BENEFITS.length - i }}
                >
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
                      <Image src={benefit.image} alt="" fill sizes="(max-width:860px) 100vw, 38vw" className="object-cover" />
                    </div>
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

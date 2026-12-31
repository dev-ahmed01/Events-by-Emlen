"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";

/**
 * WE "Benefits" design. A large hero line is pinned (position:sticky) behind
 * the card stack. The cards stack with position:sticky and each one flips a
 * full vertical 360 degrees — from the bottom — as it rises into view, then is
 * covered by the next card. Driven entirely by scroll via an
 * IntersectionObserver (not the newer CSS scroll-timeline), so it plays
 * reliably in every browser. One component, used on the home page and every
 * service page.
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

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    stack.classList.add("ee-bn-js");
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".ee-bn-card"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-open"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-open");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -42% 0px", threshold: 0.01 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section id="why-different" className="ee-bn-section bg-[#fffaf7] py-20 sm:py-24">
      <div className="container-emlen">
        <div className="ee-bn-intro">
          <p className="t-eyebrow">{eyebrow}</p>
          <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
        </div>

        <div className="ee-bn-stage">
          <h2 className="ee-bn-heroline">
            Built around your business. <span className="text-red">Delivered with care.</span>
          </h2>

          <div ref={stackRef} className="ee-bn-stack">
            {BENEFITS.map((benefit, i) => (
              <article
                key={benefit.title}
                className={"ee-bn-card " + (i % 2 ? "is-yellow" : "is-red")}
                style={{ "--i": i, zIndex: i + 1 } as CSSProperties}
              >
                <div className="ee-bn-flip">
                  <div className="ee-bn-strip">
                    <span className="ee-bn-bar" aria-hidden="true" />
                    <span className="ee-bn-num" aria-hidden="true">0{i + 1}</span>
                    <h3 className="ee-bn-title">{benefit.title}</h3>
                  </div>
                  <div className="ee-bn-body">
                    <div className="ee-bn-copy">
                      <p className="ee-bn-text">{benefit.description}</p>
                      <ul className="ee-bn-points">
                        {benefit.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                    <div className="ee-bn-photo">
                      <Image src={benefit.image} alt="" fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

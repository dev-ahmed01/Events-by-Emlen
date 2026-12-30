"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";

/**
 * WE "Benefits" design: a stacked card whose title strip (with a coloured
 * accent bar) is always visible, and whose active card folds open to reveal
 * copy, a two-column checklist and a photo. One component, used on the home
 * page and every service page.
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

const INTERVAL = 4600;

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % BENEFITS.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [inView, paused, active]);

  return (
    <section id="why-different" className="ee-bn-section bg-[#fffaf7] py-20 sm:py-24">
      <div className="container-emlen">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 flex-1 basis-[560px]">
            <p className="t-eyebrow mb-3">{eyebrow}</p>
            <h2 className="t-h2">Built around your business. <span className="text-red">Delivered with care.</span></h2>
            <p className="t-lead mt-4 max-w-[750px]">A coordinated team to make the work behind your event easier, from defining the brief to taking care of the details.</p>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
        </div>

        <div
          ref={stageRef}
          className="ee-bn-stage mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {BENEFITS.map((benefit, i) => {
            const open = active === i;
            return (
              <article
                key={benefit.title}
                className={"ee-bn-card " + (i % 2 ? "is-yellow" : "is-red")}
                data-open={open}
              >
                <button
                  type="button"
                  className="ee-bn-strip"
                  aria-expanded={open}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="ee-bn-bar" aria-hidden="true" />
                  <span className="ee-bn-num" aria-hidden="true">0{i + 1}</span>
                  <h3 className="ee-bn-title">{benefit.title}</h3>
                </button>
                <div className="ee-bn-fold">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}

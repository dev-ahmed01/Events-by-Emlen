import type { CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/elements/Button";

/**
 * WE-style benefits, shown as a stack of cards that pile one on top of another
 * as you scroll. Each card is position:sticky at a slightly lower offset than
 * the one before, so the previous card's title strip stays peeking above while
 * the newer card rests on top of it. Pure CSS — no scroll handler — so it is
 * server-rendered and degrades to a plain list on small screens.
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
  return (
    <section id="why-different" className="ee-bn-section bg-[#fffaf7]" style={{ "--n": BENEFITS.length } as CSSProperties}>
      <div className="container-emlen">
        <header className="ee-bn-head">
          <div>
            <p className="t-eyebrow ee-bn-kicker">{eyebrow}</p>
            <h2 className="ee-bn-h2">
              Built around your business. <span className="text-red">Delivered with care.</span>
            </h2>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
        </header>

        <div className="ee-bn-stack">
          {BENEFITS.map((benefit, i) => (
            <article
              key={benefit.title}
              className={"ee-bn-card " + (benefit.tone === "yellow" ? "is-yellow" : "is-red")}
              style={{ "--i": i } as CSSProperties}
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
                  <Image src={benefit.image} alt="" fill sizes="(max-width:900px) 100vw, 38vw" className="object-cover" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

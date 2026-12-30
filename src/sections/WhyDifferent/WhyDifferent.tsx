"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/elements/Button";
import { Check } from "@/elements/icons";
import { cn } from "@/lib/utils";

type Benefit = { title: string; text: string; points: string[]; photo: string };

const BENEFITS: Benefit[] = [
  {
    title: "Events built for every business goal",
    text: "From private boardrooms to global delegations, we design and deliver business events of every scale — the whole programme or a single specialist element, built around your objectives.",
    points: ["CXO meet-ups & roundtables", "Networking & launch events", "Award shows & galas", "International tours & delegations"],
    photo: "/images/services/cxo-meetups.jpg",
  },
  {
    title: "One team, first idea to final handover",
    text: "A single point of coordination across the whole event. We plan, promote and produce — so you have one accountable partner instead of a dozen suppliers to manage.",
    points: ["Strategy & planning", "Promotion & registration", "Production & staging", "On-the-day delivery"],
    photo: "/images/services/award-shows.jpg",
  },
  {
    title: "Flexible engagement, your way",
    text: "Outsource the entire event or just the part you need. We scale up or down as your plans evolve, with none of the rigid commitments of a traditional agency retainer.",
    points: ["Full event management", "A single specialist element", "Scales with your needs", "No rigid commitments"],
    photo: "/images/services/business-networking.jpg",
  },
  {
    title: "Clear scope, transparent pricing",
    text: "Honest advice up front and defined deliverables, so you know exactly what you are getting — and what it costs — before anything is committed.",
    points: ["Honest advice up front", "Defined deliverables", "No hidden charges", "Professional standard throughout"],
    photo: "/images/services/venue-hotel-booking.jpg",
  },
];

const INTERVAL = 6000;

export function WhyDifferent() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % BENEFITS.length), INTERVAL);
    return () => clearTimeout(t);
  }, [active, paused, inView]);

  const b = BENEFITS[active];

  return (
    <section id="why-different" className="bg-white py-20 sm:py-28">
      <div className="container-emlen" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {/* Head */}
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          <div>
            <p className="t-eyebrow mb-3">Benefits</p>
            <h2 className="t-h2">Limitless opportunities with <span className="text-red">Events by Emlen</span></h2>
            <p className="t-lead mt-4 max-w-xl">
              Plan, promote and deliver business events with zero hassle, a professional standard throughout and transparent, flexible terms.
            </p>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Request a callback</Button>
        </div>

        {/* Numbered nav */}
        <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Choose a benefit">
          {BENEFITS.map((item, i) => (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={active === i}
                className={cn(
                  "group flex w-full flex-col gap-2.5 rounded-2xl border px-4 py-3.5 text-left transition-colors",
                  active === i ? "border-red/30 bg-red-soft/50" : "border-line bg-white hover:border-red/20"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span className={cn("font-[family-name:var(--font-heading)] text-[15px] font-extrabold", active === i ? "text-red" : "text-mute-2")}>
                    0{i + 1}
                  </span>
                  <span className={cn("text-[12.5px] font-semibold leading-tight", active === i ? "text-ink" : "text-mute")}>{item.title}</span>
                </span>
                <span className="h-[3px] w-full overflow-hidden rounded-full bg-line">
                  <span
                    key={`${i === active ? active : "x"}-${paused}-${inView}`}
                    className={cn("block h-full rounded-full bg-red", active === i && !paused && inView && "bn-progress")}
                    style={{ width: active === i ? (paused || !inView ? "100%" : undefined) : "0%" }}
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* Stage */}
        <div className="mt-6 overflow-hidden rounded-[26px] border border-line bg-white shadow-card">
          <span className="block h-1.5 w-full bg-red" aria-hidden="true" />
          <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight tracking-[-0.03em] text-ink">
                {b.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-mute">{b.text}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {b.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-[14px] font-medium text-ink/85">
                    <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-red text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[240px] overflow-hidden rounded-[20px] lg:h-[320px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.photo} alt={b.title} className="h-full w-full object-cover" key={b.photo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

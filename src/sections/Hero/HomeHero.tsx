"use client";

import { useState } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

const BADGES = ["End-to-End Support", "Business-Focused Events", "Global Delivery"];

const CAPABILITIES = [
  { title: "Event Strategy", body: "We shape the concept, format and plan around your business objectives." },
  { title: "Guest Curation", body: "We build and manage the right audience, so the room is full of the right people." },
  { title: "Production & Staging", body: "Staging, lighting, AV and full show production — handled end to end." },
  { title: "Global Logistics", body: "Travel, venues and on-the-ground delivery, coordinated anywhere in the world." },
  { title: "On-the-Day Delivery", body: "A professional team running your event start to finish, so you can be present." },
];

function BadgeCheck() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M12 2l2.4 1.8 3 .1 1 2.8 2.4 1.7-.9 2.9.9 2.9-2.4 1.7-1 2.8-3 .1L12 22l-2.4-1.8-3-.1-1-2.8L3.2 15.6l.9-2.9-.9-2.9 2.4-1.7 1-2.8 3-.1L12 2z"
        fill="#F2B84B"
      />
      <path d="M8.5 12l2.3 2.3 4.7-4.8" stroke="#161616" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeHero() {
  const [active, setActive] = useState(2);

  return (
    <section className="home-hero relative isolate overflow-hidden bg-ink text-white">
      {/* Photographic plate */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(14,13,13,0.72) 0%, rgba(14,13,13,0.55) 42%, rgba(14,13,13,0.82) 100%), url('/images/hero.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center 42%",
        }}
      />
      {/* Fallback / ambience */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(1200px 520px at 50% 0%, rgba(237,32,36,0.20), transparent 60%), radial-gradient(900px 600px at 15% 95%, rgba(237,32,36,0.12), transparent 55%), #121010",
        }}
      />
      {/* Top glow to seat the floating nav */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/60 to-transparent" />

      <div className="container-emlen flex min-h-[100svh] flex-col items-center justify-center pb-10 pt-36 text-center sm:pt-40">
        {/* Eyebrow with flanking lines */}
        <div className="hero-reveal flex items-center gap-4 text-white/70" style={{ animationDelay: "60ms" }}>
          <span className="h-px w-10 bg-white/35 sm:w-16" />
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.34em]">Corporate Events</span>
          <span className="h-px w-10 bg-white/35 sm:w-16" />
        </div>

        <h1 className="hero-reveal mt-6 font-[family-name:var(--font-heading)] text-[clamp(2.6rem,7.5vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.03em]" style={{ animationDelay: "140ms" }}>
          <span className="block text-white">Your events team,</span>
          <span className="block text-red">without the overhead.</span>
        </h1>

        <p className="hero-reveal mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-white/80 sm:text-[1.18rem]" style={{ animationDelay: "220ms" }}>
          From CXO meet-ups and launches to award shows and international delegations, we help
          businesses plan, promote and deliver events that bring the right people together.
        </p>

        <div className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "300ms" }}>
          <Button href="/contact/" withArrow>Discuss Your Event</Button>
          <Button href="/services/" variant="secondary" withArrow className="border-white/25 bg-white/10 text-white shadow-none backdrop-blur hover:border-white/40 hover:bg-white/20">
            Explore Services
          </Button>
        </div>

        {/* Trust badges */}
        <div className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "380ms" }}>
          {BADGES.map((b) => (
            <span key={b} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur">
              <BadgeCheck />
              {b}
            </span>
          ))}
        </div>

        {/* Capability accordion strip */}
        <div className="hero-reveal mt-12 w-full max-w-5xl" style={{ animationDelay: "460ms" }}>
          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:items-stretch">
            {CAPABILITIES.map((c, i) => {
              const isActive = active === i;
              return (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-expanded={isActive}
                  className={cn(
                    "group relative overflow-hidden rounded-[20px] border p-5 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "border-transparent bg-red text-white shadow-cta lg:flex-[2.4]"
                      : "border-line bg-white/95 text-ink hover:bg-white lg:flex-[1]"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className={cn("font-[family-name:var(--font-heading)] text-[16px] font-bold leading-tight", isActive ? "text-white" : "text-ink")}>
                      {c.title}
                    </h3>
                    <span className={cn("mt-0.5 text-[18px] leading-none transition-transform", isActive ? "text-white" : "text-red")}>
                      {isActive ? "–" : "+"}
                    </span>
                  </div>
                  <div className={cn("grid transition-all duration-500", isActive ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <p className="overflow-hidden text-[13px] leading-relaxed text-white/90">{c.body}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

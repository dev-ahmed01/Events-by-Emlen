"use client";

import { useState } from "react";
import { BENEFITS } from "@/content/benefits";
import { SectionHeading } from "@/elements/SectionHeading";
import { cn } from "@/lib/utils";

function FlipCard({ title, body, index }: { title: string; body: string; index: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flip-card">
      <button
        type="button"
        className="flip-card-inner-btn"
        aria-pressed={flipped}
        aria-label={`${title}. ${flipped ? "Showing details" : "Reveal details"}`}
        onClick={() => setFlipped((v) => !v)}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
      >
        <div className={cn("flip-card-inner", flipped && "flipped")}>
          <div className="flip-face flip-front">
            <span className="font-[family-name:var(--font-heading)] text-[14px] font-bold text-red">0{index + 1}</span>
            <h3 className="mt-3 t-h3">{title}</h3>
            <span className="mt-auto inline-flex items-center gap-1 text-[13px] font-medium text-mute">Tap to read →</span>
          </div>
          <div className="flip-face flip-back">
            <h3 className="text-[15px] font-bold text-white">{title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/85">{body}</p>
          </div>
        </div>
      </button>
    </div>
  );
}

export function Benefits() {
  return (
    <section className="container-emlen py-20 sm:py-28">
      <SectionHeading
        eyebrow="Why We're Different"
        title="Why businesses work with us."
        lead="A dedicated events partner that plugs into your business, without the overhead of an internal team."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((b, i) => (
          <FlipCard key={b.title} title={b.title} body={b.body} index={i} />
        ))}
      </div>
    </section>
  );
}

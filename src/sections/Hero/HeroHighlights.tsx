"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const HIGHLIGHTS = [
  {
    title: "One team, start to finish",
    body: "A single point of coordination for planning, logistics and event-day delivery.",
  },
  {
    title: "Speakers & workshops",
    body: "Thoughtful sessions, speaker coordination and workshops shaped around your audience.",
  },
  {
    title: "Promotion with purpose",
    body: "Event communications and attendee outreach aligned with your business objectives.",
  },
  {
    title: "Flexible event support",
    body: "Outsource the full event or bring us in for the parts your team needs help with.",
  },
  {
    title: "Built around your brief",
    body: "We begin with your goals and design a practical route from idea to delivery.",
  },
] as const;

export function HeroHighlights() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      aria-label="Why businesses work with Events by Emlen"
      className="relative z-20 -mt-[100px] pb-7 sm:-mt-[112px] sm:pb-10"
    >
      <div className="container-emlen">
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-5 [scrollbar-width:thin] xl:grid xl:grid-cols-5 xl:overflow-visible xl:pb-0">
          {HIGHLIGHTS.map((item, index) => {
            const selected = active === index;

            return (
              <button
                key={item.title}
                type="button"
                aria-pressed={selected}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(selected ? null : index)}
                className={cn(
                  "group relative flex min-h-[226px] w-[min(84vw,310px)] shrink-0 snap-center flex-col rounded-[27px] border p-5 text-left shadow-[0_16px_45px_rgba(0,0,0,0.1)] transition-[background-color,border-color,color,transform,box-shadow] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-offset-4 sm:w-[calc(50%-10px)] xl:w-auto",
                  selected
                    ? "-translate-y-2 border-[#ed2024] bg-[#ed2024] text-white shadow-[0_20px_44px_rgba(237,32,36,0.23)]"
                    : "border-[#efe9e5] bg-white text-[#161616] hover:-translate-y-2 hover:border-[#ed2024] hover:bg-[#ed2024] hover:text-white"
                )}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <span className={cn(
                    "font-[family-name:var(--font-heading)] text-[14px] font-bold transition-colors",
                    selected ? "text-white/80" : "text-[#ed2024] group-hover:text-white/80"
                  )}>
                    0{index + 1}
                  </span>
                  <span aria-hidden="true" className={cn(
                    "text-[29px] font-light leading-none transition-[transform,color] duration-300",
                    selected ? "rotate-45 text-white" : "text-[#ed2024] group-hover:rotate-45 group-hover:text-white"
                  )}>+</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[18px] font-bold leading-[1.18] tracking-[-0.025em] sm:text-[19px]">
                  {item.title}
                </h2>
                <p className={cn(
                  "mt-3 text-[12.5px] leading-[1.65] transition-colors sm:text-[13px]",
                  selected ? "text-white/95" : "text-[#514e4c] group-hover:text-white/95"
                )}>
                  {item.body}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

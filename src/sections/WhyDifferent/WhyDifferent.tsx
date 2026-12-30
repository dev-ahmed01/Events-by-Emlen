"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Principle = { title: string; detail: string; icon: ReactNode };

const ICON = "h-6 w-6";

const PRINCIPLES: Principle[] = [
  {
    title: "No Deception in Dealing",
    detail:
      "Straight answers and honest advice. We tell you what your event actually needs — never what is easiest to sell.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={ICON}><path d="M12 3l7 3v5c0 4.2-2.8 7.6-7 9-4.2-1.4-7-4.8-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 12l2 2 4-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
  {
    title: "No Unnecessary Constraints",
    detail:
      "Outsource the whole event or a single specialist element. Flexible engagement built around how your business works.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={ICON}><path d="M8 11V8a4 4 0 118 0M6.5 11h11a1.5 1.5 0 011.5 1.5v6A1.5 1.5 0 0117.5 20h-11A1.5 1.5 0 015 18.5v-6A1.5 1.5 0 016.5 11z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
  {
    title: "No Compromise on Quality",
    detail:
      "Every detail handled to a professional standard — from the first plan to the final handover, and everything on the day.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={ICON}><path d="M12 3l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16l-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
    ),
  },
  {
    title: "No Hidden Terms & Charges",
    detail:
      "Clear scope and transparent pricing, so you know exactly what to expect — and what it costs — before committing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={ICON}><path d="M4 7a3 3 0 013-3h7l6 6v4a3 3 0 01-3 3H7a3 3 0 01-3-3V7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><circle cx="9" cy="9" r="1.4" fill="currentColor" /></svg>
    ),
  },
];

export function WhyDifferent() {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section id="why-different" className="bg-white py-20 sm:py-28">
      <div className="container-emlen">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Left — heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="t-eyebrow mb-3">Why Events by Emlen</p>
            <h2 className="t-h2">Before you brief an events team, <span className="text-red">check these first.</span></h2>
            <p className="t-lead mt-5 max-w-sm">
              The principles behind every Emlen engagement — the reasons businesses trust us with the events that matter.
            </p>
            <div className="mt-8 hidden rounded-[22px] border border-line bg-paper p-6 lg:block">
              <p className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-ink">One team, no surprises.</p>
              <p className="mt-2 text-[14px] leading-relaxed text-mute">
                A single point of coordination from first idea to final handover — planned, promoted and delivered.
              </p>
            </div>
          </div>

          {/* Right — principles */}
          <div className="space-y-3">
            {PRINCIPLES.map((p, i) => {
              const isOpen = open === i;
              const id = `${baseId}-${i}`;
              return (
                <div key={p.title} className={cn("overflow-hidden rounded-[22px] border transition-colors", isOpen ? "border-red/30 bg-white shadow-card" : "border-line bg-white")}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    id={`${id}-btn`}
                    onClick={() => setOpen(i)}
                    className="flex w-full items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-paper"
                  >
                    <span className={cn("grid h-12 w-12 flex-none place-items-center rounded-2xl transition-colors", isOpen ? "bg-red text-white" : "bg-red-soft text-red")}>
                      {p.icon}
                    </span>
                    <span className="flex-1 font-[family-name:var(--font-heading)] text-[17px] font-bold leading-tight text-ink sm:text-[18px]">
                      {p.title}
                    </span>
                    <span className={cn("grid h-8 w-8 flex-none place-items-center rounded-full border text-[18px] leading-none transition-all duration-300", isOpen ? "rotate-45 border-red bg-red text-white" : "border-line text-red")} aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-btn`}
                    className={cn("grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 pl-[5.5rem] text-[14.5px] leading-relaxed text-mute">{p.detail}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

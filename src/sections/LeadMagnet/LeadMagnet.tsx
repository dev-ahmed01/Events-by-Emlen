"use client";

import { useState } from "react";
import { BriefBuilder } from "./BriefBuilder";

const PREVIEW_SECTIONS = ["Event overview", "Business objective", "Intended audience", "Key requirements", "Planning considerations", "Suggested next steps"];

export function LeadMagnet() {
  const [open, setOpen] = useState(false);
  return (
    <section id="lead-magnet" className="container-emlen py-20 sm:py-28">
      <div className="overflow-hidden rounded-[30px] bg-ink text-white">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-red-soft">The Corporate Event Brief Builder</p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              Have an event in mind? Let&apos;s give it direction.
            </h2>
            <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-white/75">
              Turn your idea into a structured starting brief. Define your objectives, audience and event requirements so your next steps are clearer.
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-7 inline-flex h-[52px] items-center justify-center rounded-[13px] bg-red px-7 text-[15px] font-semibold text-white shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-dark"
            >
              Build Your Event Brief
            </button>
          </div>

          {/* Output preview */}
          <div className="relative">
            <div className="rotate-[1.5deg] rounded-[18px] bg-white p-6 text-ink shadow-float">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="font-[family-name:var(--font-heading)] text-[14px] font-extrabold">Corporate Event Brief</span>
                <span className="text-[11px] text-mute">ENQ-2026-••••</span>
              </div>
              <div className="mt-4 space-y-3">
                {PREVIEW_SECTIONS.map((s, i) => (
                  <div key={s}>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-red">{s}</p>
                    <div className="mt-1 space-y-1">
                      <div className="h-1.5 rounded-full bg-line" style={{ width: `${90 - i * 6}%` }} />
                      <div className="h-1.5 rounded-full bg-line" style={{ width: `${70 - i * 5}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <BriefBuilder open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

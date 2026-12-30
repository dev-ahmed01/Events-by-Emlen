"use client";

import { useState } from "react";
import { BriefBuilder } from "./BriefBuilder";

/** Things worth nailing down before an event — clarified by the brief builder. */
const CHECKS = [
  "Your objectives and what success looks like",
  "The right audience, format and timing",
  "Venue, suppliers and a realistic budget",
  "Clear owners and practical next steps",
];

export function LeadMagnet() {
  const [open, setOpen] = useState(false);
  return (
    <section id="lead-magnet" className="container-emlen py-20 sm:py-28">
      <div className="grid items-center gap-10 rounded-[30px] border border-line bg-white p-8 shadow-[0_18px_44px_rgba(70,38,22,0.08)] sm:p-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink">
            Before you plan your event,<br />
            <span className="text-red">check these first.</span>
          </h2>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-8 inline-flex h-[54px] items-center justify-center gap-3 rounded-[13px] bg-red px-7 text-[15px] font-semibold text-white shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-dark"
          >
            Build Your Event Brief
            <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
              <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <ul className="grid gap-6 lg:border-l lg:border-line lg:pl-12">
          {CHECKS.map((check) => (
            <li key={check} className="flex items-center gap-4">
              <span className="grid h-[22px] w-[22px] shrink-0 place-items-center" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px]">
                  <path d="M4 12.5l5 5 11-12" stroke="#ED2024" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-[clamp(15px,1.15vw,17px)] leading-[1.45] text-ink">{check}</span>
            </li>
          ))}
        </ul>
      </div>

      <BriefBuilder open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

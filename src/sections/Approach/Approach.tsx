"use client";

import { useEffect, useRef, useState } from "react";
import { APPROACH } from "@/content/approach";
import { SectionHeading } from "@/elements/SectionHeading";
import { Check } from "@/elements/icons";
import { cn } from "@/lib/utils";

const STEP_ICONS = [
  // Discover — target
  <svg key="d" viewBox="0 0 24 24" fill="none" className="h-6 w-6"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="3.3" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="0.6" fill="currentColor" /></svg>,
  // Plan — layers
  <svg key="p" viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="M12 3l8 4.3-8 4.3-8-4.3L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M4 12l8 4.3 8-4.3M4 16.4l8 4.3 8-4.3" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>,
  // Deliver — check-rocket
  <svg key="v" viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="M4 13l5 5M20 5c-5.5.6-9.4 3-12 7l-1.8 3.6L9.9 17C13.9 14.4 16.3 10.5 20 5z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-0" style={{ background: "radial-gradient(1000px 420px at 85% 0%, rgba(237,32,36,0.14), transparent 60%)" }} />
      <div className="container-emlen relative z-10">
        <SectionHeading
          eyebrow="Our Approach"
          title={<span className="text-white">A journey from your first idea to the final moment.</span>}
          lead={<span className="text-white/75">{APPROACH.message}</span>}
        />

        <div ref={ref} className="mt-16">
          {/* Timeline */}
          <div className="relative">
            {/* connecting rail (desktop) */}
            <div className="absolute left-0 right-0 top-7 hidden h-[3px] bg-white/10 lg:block">
              <div
                className="h-full origin-left bg-gradient-to-r from-red to-red-dark transition-transform duration-[1400ms] ease-out"
                style={{ transform: play ? "scaleX(1)" : "scaleX(0)" }}
              />
            </div>

            <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
              {APPROACH.steps.map((s, i) => (
                <div
                  key={s.key}
                  className={cn(
                    "relative transition-all duration-700 ease-out",
                    play ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  )}
                  style={{ transitionDelay: `${300 + i * 220}ms` }}
                >
                  <div className="flex items-center gap-4 lg:block">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-charcoal text-red shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
                      {STEP_ICONS[i]}
                    </div>
                    <div className="lg:mt-5">
                      <span className="font-[family-name:var(--font-heading)] text-[13px] font-bold tracking-[0.12em] text-red">0{i + 1}</span>
                      <h3 className="font-[family-name:var(--font-heading)] text-[22px] font-bold leading-tight text-white">{s.key}</h3>
                    </div>
                  </div>
                  <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-white/70 lg:mt-4">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Resolution */}
          <div className="mt-20 rounded-[28px] border border-white/10 bg-white/[0.03] p-8 sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[auto,1fr]">
              <h3 className="font-[family-name:var(--font-heading)] text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold tracking-[-0.03em] text-white">
                WE <span className="text-red">DELIVER.</span>
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {APPROACH.outcomes.map((o, i) => (
                  <li
                    key={o}
                    className={cn(
                      "flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-all duration-500",
                      play ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    )}
                    style={{ transitionDelay: `${550 + i * 80}ms` }}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red/15">
                      <Check className="h-3.5 w-3.5 text-red" />
                    </span>
                    <span className="text-[14px] text-white/85">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

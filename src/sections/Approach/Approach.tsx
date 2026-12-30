"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { APPROACH } from "@/content/approach";
import { SectionHeading } from "@/elements/SectionHeading";
import { cn } from "@/lib/utils";

const NODES = [16.5, 50, 83.5]; // card-centre positions as % of the stage width
const BAND = 124;
const Y_NODE = 100;
const Y_APEX = 28;

const STEP_ICONS = [
  <svg key="d" viewBox="0 0 24 24" fill="none" className="h-6 w-6"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" /><path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  <svg key="p" viewBox="0 0 24 24" fill="none" className="h-6 w-6"><rect x="3.5" y="5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  <svg key="v" viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="M6 21V4M6 4h11l-2 3 2 3H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];

const CAPABILITIES = [
  { t: "Event Planning & Management", icon: <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><rect x="3.5" y="4.5" width="17" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 9h17M8 3v3M16 3v3M8 13h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg> },
  { t: "Speakers & Workshops", icon: <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 20c.6-3.4 2.8-5.2 5.5-5.2s4.9 1.8 5.5 5.2M17 6.5a3 3 0 010 6M18.5 20c-.3-2-1-3.4-2.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg> },
  { t: "Event Promotion & Marketing", icon: <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M3.5 10v4a1 1 0 001 1h2l3.5 3.5V5.5L7 9H4.5a1 1 0 00-1 1zM16 8.5a4 4 0 010 7M18.5 6a7 7 0 010 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> },
  { t: "Audience Engagement", icon: <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><circle cx="8" cy="8" r="2.8" stroke="currentColor" strokeWidth="1.8" /><circle cx="16.5" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.8" /><path d="M3 19c.5-3 2.4-4.6 5-4.6s4.5 1.6 5 4.6M14.5 19c.3-2.2 1.5-3.6 3.3-3.6 1.4 0 2.5.9 3 2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg> },
  { t: "End-to-End Delivery", icon: <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M4 13l4 4 12-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> },
];

function YouCharacter() {
  return (
    <div className="you-char" aria-hidden="true">
      <span className="you-arm you-arm-l" />
      <span className="you-arm you-arm-r" />
      <div className="you-body">YOU</div>
      <span className="you-leg you-leg-l" />
      <span className="you-leg you-leg-r" />
    </div>
  );
}

function StepCard({ i }: { i: number }) {
  const s = APPROACH.steps[i];
  const active = i === 0;
  const isLast = i === APPROACH.steps.length - 1;
  return (
    <div className="relative">
      {isLast && (
        <span className="absolute -top-7 right-0 font-[family-name:var(--font-heading)] text-[14px] font-bold text-ink">
          Events<span className="text-red">.</span>by Emlen
        </span>
      )}
      <div
        className={cn(
          "flex items-center gap-4 rounded-[20px] px-5 py-5 transition-colors",
          active ? "bg-red text-white shadow-cta" : isLast ? "border border-red/40 bg-white" : "border border-line bg-white"
        )}
      >
        <span className={cn("grid h-11 w-11 flex-none place-items-center rounded-xl", active ? "bg-white/15 text-white" : "bg-red-soft text-red")}>
          {STEP_ICONS[i]}
        </span>
        <div>
          <h3 className={cn("font-[family-name:var(--font-heading)] text-[18px] font-bold leading-tight", active ? "text-white" : "text-ink")}>{s.label}</h3>
          <p className={cn("mt-1 text-[13px] leading-snug", active ? "text-white/85" : "text-mute")}>{s.detail}</p>
        </div>
      </div>
    </div>
  );
}

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dots = useMemo(() => {
    const out: { x: number; y: number }[] = [];
    for (let a = 0; a < NODES.length - 1; a++) {
      const xa = NODES[a], xb = NODES[a + 1], mid = (xa + xb) / 2, half = (xb - xa) / 2;
      for (let i = 1; i < 18; i++) {
        const x = xa + (xb - xa) * (i / 18);
        const t = (x - mid) / half;
        out.push({ x, y: Y_APEX + (Y_NODE - Y_APEX) * t * t });
      }
    }
    return out;
  }, []);

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-emlen">
        <SectionHeading
          eyebrow="Our Approach"
          title={<>A journey from your first idea to the <span className="text-red">final moment.</span></>}
          lead={APPROACH.message}
        />

        <div ref={ref} className={cn("journey mt-14", play && "play")}>
          {/* Desktop — walking journey */}
          <div className="relative hidden pt-16 lg:block">
            <div className="relative" style={{ height: BAND }}>
              {dots.map((d, i) => (
                <span key={i} className="absolute h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ddcabd]" style={{ left: `${d.x}%`, top: d.y }} />
              ))}
              {NODES.map((x, i) => (
                <span key={`n${i}`} className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-red bg-white" style={{ left: `${x}%`, top: Y_NODE }} />
              ))}
              <div className="journey-you"><YouCharacter /></div>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {APPROACH.steps.map((s, i) => <StepCard key={s.key} i={i} />)}
            </div>
          </div>

          {/* Mobile — stacked journey */}
          <div className="relative space-y-4 pl-10 lg:hidden">
            <span className="absolute left-[13px] top-3 bottom-3 w-0 border-l-2 border-dashed border-[#ddcabd]" aria-hidden="true" />
            <div className="absolute -left-1 -top-3"><div className="you-char" style={{ transform: "scale(0.7)" }}><div className="you-body">YOU</div></div></div>
            {APPROACH.steps.map((s, i) => <StepCard key={s.key} i={i} />)}
          </div>

          {/* WE DELIVER divider */}
          <div className="mt-14 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-line sm:w-24" />
            <span className="rounded-full border border-ink/15 px-6 py-2.5 font-[family-name:var(--font-heading)] text-[14px] font-bold tracking-[0.22em] text-ink">
              {APPROACH.resolution.replace(".", "")}
            </span>
            <span className="h-px w-16 bg-line sm:w-24" />
          </div>

          {/* Capability cards */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CAPABILITIES.map((c) => (
              <div key={c.t} className="flex items-center gap-3 rounded-[18px] border border-line bg-white px-4 py-4 shadow-card">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-red text-white">{c.icon}</span>
                <span className="text-[13px] font-semibold leading-tight text-ink">{c.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

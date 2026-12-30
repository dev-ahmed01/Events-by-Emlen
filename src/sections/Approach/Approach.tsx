"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

const STEPS = [
  { n: "01", stage: "DISCOVER", accent: "#ED2024", title: "Tell us your brief", body: "Share your objectives, audience, dates and budget — the whole event or a single element." },
  { n: "02", stage: "PLAN", accent: "#FFB900", title: "We shape the plan", body: "We design the event and recommend the right format, suppliers and promotion for your goals." },
  { n: "03", stage: "DELIVER", accent: "#ED2024", title: "We deliver the day", body: "We handle production, logistics and on-the-day delivery, so you can focus on your guests." },
] as const;

/** Shared with Home and All Services. Based on WE's three rising glass step cards. */
export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el=ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io=new IntersectionObserver(([entry])=> {
      if(entry.isIntersecting) {setPlay(true);io.disconnect();}
    },{threshold:.2});
    io.observe(el);
    setReady(true);
    return ()=>io.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="bg-[#fffaf7] py-[84px] sm:py-[104px]">
      <div className="container-emlen">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-eyebrow mb-4">Our Approach</p>
            <h2 className="t-h2">Your event, <span className="text-red">made simple.</span></h2>
          </div>
          <Button href="/contact/" withArrow className="rounded-full">Talk with us</Button>
        </div>
        <div ref={ref} className={cn("we-steps relative mt-16 grid items-start gap-7 md:grid-cols-3 md:gap-6",ready&&"ready",play&&"play")}>
          <div className="we-step-line" aria-hidden="true" />
          {STEPS.map(s=>(
            <div key={s.n} className="we-step-item">
              <article className="we-step-card relative px-7 pb-8 pt-10 sm:px-8" style={{"--step-accent":s.accent} as CSSProperties}>
                <div aria-hidden="true" className="absolute -top-[19px] left-6 z-10 grid h-12 w-12 place-items-center rounded-full text-[15px] font-extrabold text-white shadow-[0_12px_22px_rgba(22,22,22,.18)] ring-4 ring-white" style={{background:s.accent}}>{s.n}</div>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[.17em] text-red">{s.stage}</p>
                <h3 className="font-[family-name:var(--font-heading)] text-[clamp(22px,2vw,26px)] font-extrabold leading-[1.15] tracking-[-.04em] text-ink">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-mute">{s.body}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

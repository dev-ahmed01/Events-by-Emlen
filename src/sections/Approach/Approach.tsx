"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    n: "01",
    accent: "#ED2024",
    stage: "DISCOVER",
    title: "Tell us your brief",
    body: "Share your objectives, audience, dates and budget — the whole event or a single element.",
  },
  {
    n: "02",
    accent: "#ffb900",
    stage: "PLAN",
    title: "We shape the plan",
    body: "We design the event and recommend the right format, suppliers and promotion for your goals.",
  },
  {
    n: "03",
    accent: "#ED2024",
    stage: "DELIVER",
    title: "We deliver the day",
    body: "We handle production, logistics and on-the-day delivery end to end, so you can focus on your guests.",
  },
];

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setReady(true);
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-paper py-20 sm:py-28" id="how-it-works">
      <div className="container-emlen">
        {/* Heading row */}
        <div className="grid items-end gap-6 md:grid-cols-3 md:gap-8">
          <div className="md:col-span-2">
            <p className="t-eyebrow mb-3">How it works</p>
            <h2 className="t-h2">Your event, <span className="text-red">made simple.</span></h2>
          </div>
          <div className="md:justify-self-end">
            <Button href="/contact/" withArrow className="rounded-full">Talk with us</Button>
          </div>
        </div>

        {/* Staircase steps */}
        <div ref={ref} className={cn("hs-grid mt-14 grid gap-7 md:grid-cols-3 md:gap-8", ready && "ready", play && "play")}>
          {STEPS.map((s) => (
            <div key={s.n} className="hs-step">
              <article
                className="relative min-h-[172px] rounded-[22px] border border-[#f0e6e0] bg-white px-7 pb-6 pt-8 shadow-card"
                style={{ ["--ac" as string]: s.accent }}
              >
                {/* top-right accent tab */}
                <span className="absolute right-7 top-0 h-1.5 w-12 rounded-b-md" style={{ background: s.accent }} aria-hidden="true" />
                {/* number badge */}
                <span
                  className="absolute -top-[17px] left-6 grid h-11 w-11 place-items-center rounded-full font-[family-name:var(--font-heading)] text-[15px] font-extrabold text-white"
                  style={{ background: s.accent, boxShadow: "0 10px 22px -6px rgba(0,0,0,.35), 0 0 0 4px #fffaf7" }}
                >
                  {s.n}
                </span>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-red">{s.stage}</p>
                <h3 className="mb-2 font-[family-name:var(--font-heading)] text-[22px] font-extrabold leading-tight tracking-[-0.04em] text-ink">
                  {s.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-mute">{s.body}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

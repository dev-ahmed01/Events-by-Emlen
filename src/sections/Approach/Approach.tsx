"use client";

import { useEffect, useRef, useState } from "react";
import { APPROACH } from "@/content/approach";
import { SectionHeading } from "@/elements/SectionHeading";
import { Check } from "@/elements/icons";
import { cn } from "@/lib/utils";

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
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="container-emlen">
        <SectionHeading
          eyebrow="Our Approach"
          title={<span className="text-white">A journey from your first idea to the final moment.</span>}
          lead={<span className="text-white/75">{APPROACH.message}</span>}
        />

        <div ref={ref} className={cn("approach-stage mt-14", play && "play")}>
          {/* Journey rail */}
          <div className="approach-rail">
            <div className="approach-track">
              <YouCharacter />
              <div className="approach-line" />
              {APPROACH.steps.map((s, i) => (
                <div key={s.key} className={cn("approach-step", `approach-step-${i}`)}>
                  <span className="approach-dot" />
                  <div className="approach-block">
                    <span className="approach-block-key">{s.key}</span>
                    <p className="approach-block-detail">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Events by Emlen destination box */}
            <div className="approach-emlen">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Events by Emlen</p>
              <p className="mt-1 font-[family-name:var(--font-heading)] text-[20px] font-bold leading-tight">Your events team</p>
            </div>
          </div>

          {/* Resolution */}
          <div className="approach-outcome mt-14">
            <h3 className="font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3.4rem)] font-extrabold tracking-[-0.03em] text-white">
              {APPROACH.resolution}
            </h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {APPROACH.outcomes.map((o, i) => (
                <li key={o} className="approach-point flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3" style={{ animationDelay: `${3400 + i * 120}ms` }}>
                  <Check className="h-4 w-4 shrink-0 text-red" />
                  <span className="text-[14px] text-white/85">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

const panelBg = (slug: string, active: boolean) => ({
  backgroundImage: `linear-gradient(180deg, rgba(18,16,16,${active ? 0.35 : 0.55}) 0%, rgba(18,16,16,${active ? 0.78 : 0.82}) 100%), url('/images/services/${slug}.jpg')`,
  backgroundSize: "cover",
  backgroundPosition: "center",
});

export function Solutions() {
  const [active, setActive] = useState(0);

  return (
    <section id="solutions" className="container-emlen py-20 sm:py-28">
      <SectionHeading
        eyebrow="Our Solutions"
        title="The right support for every stage of your event."
        lead="Seven ways we help businesses plan, promote and deliver professional events."
      />

      {/* Desktop: horizontal expanding panels */}
      <div
        className="mt-12 hidden gap-3 lg:flex"
        style={{ height: 460 }}
        onMouseLeave={() => setActive(0)}
      >
        {SERVICES.map((s, i) => {
          const isActive = active === i;
          return (
            <div
              key={s.slug}
              className={cn(
                "group relative overflow-hidden rounded-[24px] border border-line bg-charcoal transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive ? "flex-[6]" : "flex-[1]"
              )}
              style={panelBg(s.slug, isActive)}
              onMouseEnter={() => setActive(i)}
            >
              <button
                type="button"
                className="absolute inset-0 h-full w-full cursor-pointer text-left"
                aria-expanded={isActive}
                aria-label={`${s.name}. ${isActive ? s.shortDesc : "Expand to read more"}`}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              />
              {/* Collapsed vertical label */}
              <div
                className={cn(
                  "pointer-events-none absolute left-1/2 top-16 flex max-h-[360px] -translate-x-1/2 justify-center overflow-hidden transition-opacity duration-300",
                  isActive ? "opacity-0" : "opacity-100"
                )}
              >
                <span className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[15px] font-bold text-white/90 [writing-mode:vertical-rl]">
                  {s.name}
                </span>
              </div>
              {/* number */}
              <span className={cn("pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 font-[family-name:var(--font-heading)] text-[16px] font-bold text-white/55", isActive && "opacity-0")}>
                0{i + 1}
              </span>

              {/* Expanded content */}
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 flex flex-col justify-end p-8 transition-opacity duration-300",
                  isActive ? "opacity-100 delay-150" : "opacity-0"
                )}
              >
                <div className="max-w-md">
                  <p className="t-eyebrow text-red-soft">Solution 0{i + 1}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[26px] font-bold leading-tight text-white">{s.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/85">{s.shortDesc}</p>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-[13px] bg-white px-5 py-3 text-[14px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Explore service →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / tablet: accessible accordion — all info visible, no hover */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
        {SERVICES.map((s, i) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}/`}
            className="group flex flex-col justify-between rounded-[24px] border border-line bg-white p-6 shadow-card transition-transform hover:-translate-y-0.5"
          >
            <div>
              <span className="font-[family-name:var(--font-heading)] text-[14px] font-bold text-red">0{i + 1}</span>
              <h3 className="mt-2 t-h3">{s.name}</h3>
              <p className="mt-2 text-[14px] text-mute">{s.shortDesc}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-[14px] font-semibold text-red">Explore service →</span>
          </Link>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Button href="/services/" variant="secondary">Explore All Services</Button>
      </div>
    </section>
  );
}

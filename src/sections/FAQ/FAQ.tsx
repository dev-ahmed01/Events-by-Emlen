"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/faqs";
import { cn } from "@/lib/utils";

function Item({ item, open, onToggle, id }: { item: FaqItem; open: boolean; onToggle: () => void; id: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[18px] border bg-white transition-colors", open ? "border-red/25 shadow-card" : "border-line")}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[16px] font-bold text-ink transition-colors hover:text-red"
        >
          <span>{item.q}</span>
          <span
            className={cn(
              "flex-none text-[28px] font-light leading-none text-red transition-transform duration-300",
              open && "rotate-45"
            )}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={cn("grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[14.5px] leading-relaxed text-mute">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ({
  items,
  eyebrow,
  title = "Before you decide.",
  lead = "Answers to the practical questions that matter when choosing an events partner.",
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  lead?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const dotted = title.endsWith(".");
  const titleText = dotted ? title.slice(0, -1) : title;

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-emlen">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          {/* Left — heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            {eyebrow && <p className="t-eyebrow mb-3">{eyebrow}</p>}
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2.1rem,4.5vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
              {titleText}{dotted && <span className="text-red">.</span>}
            </h2>
            {lead && <p className="t-lead mt-5 max-w-sm">{lead}</p>}
          </div>

          {/* Right — accordion */}
          <div className="space-y-3">
            {items.map((item, i) => (
              <Item
                key={item.q}
                id={`${baseId}-${i}`}
                item={item}
                open={openIndex === i}
                onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/faqs";
import { SectionHeading } from "@/elements/SectionHeading";
import { cn } from "@/lib/utils";

function Item({ item, open, onToggle, id }: { item: FaqItem; open: boolean; onToggle: () => void; id: string }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-white">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-ink transition-colors hover:bg-paper"
        >
          <span>{item.q}</span>
          <span className={cn("grid h-7 w-7 flex-none place-items-center rounded-full border border-line text-red transition-transform duration-300", open && "rotate-45")} aria-hidden="true">+</span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={cn("grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-mute">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ({
  items,
  eyebrow = "FAQ",
  title = "Questions, answered.",
  lead,
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  lead?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="container-emlen py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} align="center" />
        <div className="mt-10 space-y-3">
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
    </section>
  );
}

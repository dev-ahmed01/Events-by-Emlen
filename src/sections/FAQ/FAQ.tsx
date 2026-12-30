"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/faqs";
import { cn } from "@/lib/utils";

function FAQRow({ item, open, onToggle, id }: {item:FaqItem;open:boolean;onToggle:()=>void;id:string}) {
  return (
    <article className={cn(
      "overflow-hidden rounded-[24px] border bg-[linear-gradient(120deg,#fff,rgba(252,251,251,.97))] shadow-[0_12px_24px_rgba(28,28,28,.045)] transition-[box-shadow,border-color] duration-300",
      open ? "border-red/25 shadow-[0_12px_32px_rgba(22,22,22,.09)]" : "border-[#ece8e4]"
    )}>
      <h3>
        <button type="button" id={`${id}-button`} aria-controls={`${id}-panel`} aria-expanded={open} onClick={onToggle}
          className="flex min-h-[76px] w-full items-center justify-between gap-5 px-5 py-5 text-left font-[family-name:var(--font-heading)] text-[clamp(15px,1.35vw,17px)] font-bold leading-[1.45] tracking-[-.015em] text-ink transition-colors hover:text-red sm:px-7">
          <span>{item.q}</span>
          <span aria-hidden="true" className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fff5f2] text-[24px] font-medium leading-none text-red transition-[background-color,transform] duration-300",
            open && "rotate-45 bg-red/10"
          )}>+</span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} aria-hidden={!open}
        className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.22,1,.36,1)]",open?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0")}>
        <div className="overflow-hidden">
          <p className="px-5 pb-6 text-[14px] leading-[1.75] text-mute sm:px-7 sm:text-[14.5px]">{item.a}</p>
        </div>
      </div>
    </article>
  );
}

export function FAQ({items,eyebrow,title="Before you decide.",lead="Answers to the practical questions that matter when choosing an events partner."}:
  {items:FaqItem[];eyebrow?:string;title?:string;lead?:string}) {
  const [openIndex,setOpenIndex] = useState<number|null>(null);
  const id=useId();
  const dot=title.endsWith(".");
  return (
    <section className="bg-white py-20 sm:py-24" id="faqs">
      <div className="container-emlen grid items-start gap-8 lg:grid-cols-[minmax(0,.76fr)_minmax(0,1.24fr)] lg:items-center lg:gap-[65px]">
        <div className="lg:pt-3">
          {eyebrow && <p className="t-eyebrow mb-3">{eyebrow}</p>}
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,4vw,4rem)] font-extrabold leading-[1.04] tracking-[-.045em] text-ink">
            {dot ? title.slice(0,-1) : title}{dot && <span className="text-red">.</span>}
          </h2>
          {lead && <p className="mt-6 max-w-[410px] text-[clamp(14px,1.35vw,17px)] leading-[1.75] text-mute">{lead}</p>}
        </div>
        <div className="space-y-[14px]">
          {items.map((item,i)=>(
            <FAQRow key={item.q} item={item} id={`${id}-${i}`}
              open={openIndex===i} onToggle={()=>setOpenIndex(cur=>cur===i?null:i)}/>
          ))}
        </div>
      </div>
    </section>
  );
}

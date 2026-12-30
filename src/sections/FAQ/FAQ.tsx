"use client";
import {useId,useState} from "react";
import type {FaqItem} from "@/content/faqs";
import {cn} from "@/lib/utils";

function FAQRow({item,open,onToggle,id}:{item:FaqItem;open:boolean;onToggle:()=>void;id:string}) {
 return <article className={cn("ee-faq-item overflow-hidden rounded-[23px] border border-[#eae5e8] bg-white shadow-[0_10px_23px_rgba(22,22,22,.045)]",open&&"is-open")}>
    <h3><button type="button" id={id+"-button"} aria-controls={id+"-panel"} aria-expanded={open} onClick={onToggle}
      className="flex min-h-[73px] w-full items-center justify-between gap-6 px-5 py-5 text-left font-[family-name:var(--font-heading)] text-[clamp(15px,1.25vw,18px)] font-bold leading-[1.4] tracking-[-.02em] text-ink transition-colors hover:text-red sm:px-7">
      <span>{item.q}</span><span className="ee-faq-sign" aria-hidden="true">{open?"−":"+"}</span>
    </button></h3>
    <div id={id+"-panel"} role="region" aria-labelledby={id+"-button"} hidden={!open} className="ee-faq-answer">
      <p className="px-5 pb-6 text-[13.5px] leading-[1.83] text-mute sm:px-7 sm:text-[14px]">{item.a}</p>
    </div>
  </article>;
}
export function FAQ({items,eyebrow,title="Before you decide.",lead="Answers to the practical questions that matter when choosing an events partner."}:
{items:FaqItem[];eyebrow?:string;title?:string;lead?:string}) {
 const [open,setOpen]=useState<number|null>(0),prefix=useId();
 const hasDot=title.endsWith(".");
 return <section id="faqs" className="ee-faq bg-white py-[86px] sm:py-[104px]">
   <div className="container-emlen grid gap-10 lg:grid-cols-[minmax(0,.76fr)_minmax(0,1.24fr)] lg:items-start lg:gap-[65px]">
    <div className="ee-faq-intro self-start"><>{eyebrow&&<p className="t-eyebrow mb-3">{eyebrow}</p>}</>
      <h2 className="max-w-[425px] font-[family-name:var(--font-heading)] text-[clamp(38px,3.8vw,58px)] font-extrabold leading-[1.04] tracking-[-.05em] text-ink">{hasDot?title.slice(0,-1):title}{hasDot&&<span className="text-red">.</span>}</h2>
      {lead&&<p className="mt-6 max-w-[420px] text-[clamp(14px,1.23vw,16px)] leading-[1.85] text-mute">{lead}</p>}
    </div>
    <div className="grid gap-[13px]">
      {items.map((item,i)=><FAQRow key={item.q} item={item} open={open===i} onToggle={()=>setOpen(curr=>curr===i?null:i)} id={prefix+"-"+i}/>)}
    </div>
   </div>
 </section>;
}

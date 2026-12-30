import Image from "next/image";
import { Button } from "@/elements/Button";
import { ABOUT_PAGE } from "@/modules/about/function";

export function AboutFounder(){
 const {founder}=ABOUT_PAGE;
 return (
  <section id="founder-note" className="bg-[#fffaf7] py-[78px] sm:py-[98px]">
    <div className="container-emlen">
      <div className="ee-about-founder-panel relative isolate grid items-center gap-9 overflow-hidden rounded-[32px] border border-[#efe9e4] bg-white px-6 py-9 shadow-[0_18px_46px_rgba(48,25,20,.065)] sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,.35fr)_minmax(0,1fr)] lg:gap-14 lg:px-14">
        <div className="ee-about-founder-photo relative mx-auto h-[265px] w-full max-w-[290px] overflow-hidden rounded-[26px] bg-[#e5d7d0] sm:h-[320px]">
          <Image src={founder.image} alt={founder.name} fill sizes="(max-width:1024px) 290px, 280px" className="object-cover"/>
        </div>
        <div>
          <p className="t-eyebrow mb-4">{founder.eyebrow}</p>
          <h2 className="t-h2">{founder.lead} <span className="text-red">{founder.accent}</span></h2>
          <blockquote className="ee-about-founder-quote mt-6 max-w-[760px] text-[clamp(16px,1.55vw,20px)] leading-[1.8] text-slate">
            {founder.body}
          </blockquote>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t border-[#eee9e4] pt-5">
            <div><p className="font-[family-name:var(--font-heading)] text-[19px] font-bold text-ink">{founder.name}</p>
              <p className="mt-1 text-[12.5px] text-mute">{founder.role}</p>
            </div>
            <Button href="/contact/" withArrow className="rounded-[13px]">Let's discuss your event</Button>
          </div>
        </div>
      </div>
    </div>
  </section>
 );
}

import Image from "next/image";
import { EnquiryForm } from "./EnquiryForm";

const METRICS=[
 {value:"7+",label:"Countries of Presence"},
 {value:"10+",label:"Years of Group Experience"},
 {value:"12+",label:"Companies Helped"},
] as const;

/** Same WE trust + enquiry composition, used by Home and All Services. */
export function Enquiry({sourcePage,serviceSlug,hideFounderNote=false}:{sourcePage?:string;serviceSlug?:string;hideFounderNote?:boolean}) {
 return (
  <section id="enquiry" className="ee-enquiry bg-[#fff] py-[72px] sm:py-[94px]">
   <div className="container-emlen grid items-start gap-10 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,.94fr)] lg:gap-12">
    <div>
      <p className="t-eyebrow mb-3">Why Us</p>
      <h2 className="t-h2" data-ebe="enquiry_heading" data-ebe-html>An events partner for <span className="text-red">your next event.</span></h2>
      <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
        {METRICS.map((metric,index)=><div key={metric.label} className="ee-stat-card">
          <strong className={index===1?"text-ink":"text-red"}>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>)}
      </div>
      {!hideFounderNote&&<aside aria-label="A note from the founder" className="ee-founder-note mt-7">
        <div className="flex items-center gap-4">
          <Image src="/images/founder.webp" alt="Amaan Mirza" width={65} height={65} className="h-[65px] w-[65px] shrink-0 rounded-full object-cover"/>
          <div><strong className="block font-[family-name:var(--font-heading)] text-[19px] font-bold leading-[1.2] text-ink">Amaan Mirza</strong>
            <span className="mt-1 block text-[12.5px] text-mute">Founder, Emlen Global</span></div>
        </div>
        <p className="mt-5 max-w-[620px] text-[14px] leading-[1.85] text-slate">
          Events by Emlen is built around a simple promise: understand what your business needs, bring the right people together and take responsibility for the details. We believe an event should feel effortless for its hosts — and genuinely valuable for everyone attending.
        </p>
      </aside>}
    </div>
    <div className="min-w-0">
      <p className="t-eyebrow mb-3">Let&apos;s Talk</p>
      <h2 className="font-[family-name:var(--font-heading)] text-[clamp(28px,3vw,43px)] font-extrabold leading-[1.1] tracking-[-.045em] text-ink">Enquire about your event</h2>
      <p className="mt-3 text-[14px] leading-[1.7] text-mute">Tell us what you need and our team will be in touch about the next steps.</p>
      <div className="mt-7"><EnquiryForm sourcePage={sourcePage} serviceSlug={serviceSlug}/></div>
    </div>
   </div>
  </section>
 );
}

import Image from "next/image";
import { EnquiryForm } from "./EnquiryForm";

const METRICS = [
  { value: "7", label: "Countries of Presence" },
  { value: "6", label: "Event Solutions" },
  { value: "1", label: "Coordinated Partner" },
];

export function Enquiry({ sourcePage, serviceSlug }: { sourcePage?: string; serviceSlug?: string }) {
  return (
    <section id="enquiry" className="bg-paper py-14 sm:py-20">
      <div className="container-emlen">
        <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div>
            <p className="t-eyebrow mb-3">Why Us</p>
            <h2 className="t-h2">An events partner for <span className="text-red">your next event.</span></h2>
            <div className="mt-7 grid grid-cols-3 gap-2 border-y border-line py-6 sm:gap-5">
              {METRICS.map(m=>(
                <div key={m.label}>
                  <strong className="block font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none tracking-[-.05em] text-red">{m.value}</strong>
                  <span className="mt-2 block text-[12px] font-medium leading-tight text-mute sm:text-[13px]">{m.label}</span>
                </div>
              ))}
            </div>
            <aside className="mt-7 rounded-[26px] border border-line bg-white p-6 shadow-card sm:p-7" aria-label="A note from the founder">
              <div className="flex items-center gap-4">
                <Image src="/images/founder.webp" alt="Amaan Mirza" width={60} height={60} className="h-[60px] w-[60px] rounded-full object-cover" />
                <div>
                  <strong className="block font-[family-name:var(--font-heading)] text-[17px] font-bold text-ink">Amaan Mirza</strong>
                  <span className="text-[13px] text-mute">Founder, Emlen Global</span>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-mute">
                Events by Emlen is built on the same principles as every Emlen Global brand — honest advice, flexible engagement and no compromise on quality, so your event is handled the way it should be.
              </p>
            </aside>
          </div>
          <div>
            <p className="t-eyebrow mb-2">Let&apos;s Talk</p>
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-tight tracking-[-.03em] text-ink">Enquire about your event</h2>
            <p className="mt-2 text-[14px] text-mute">Tell us what you&apos;re planning and we&apos;ll be in touch about the next steps.</p>
            <div className="mt-6"><EnquiryForm sourcePage={sourcePage} serviceSlug={serviceSlug} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

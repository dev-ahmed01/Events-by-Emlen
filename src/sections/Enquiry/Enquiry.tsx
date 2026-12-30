import Image from "next/image";
import { EnquiryForm } from "./EnquiryForm";

const VALUES = [
  { t: "No Deception in Dealing", c: "Straightforward conversations and honest advice on what your event needs." },
  { t: "No Unnecessary Constraints", c: "Flexible engagement — the whole event or a single specialist element." },
  { t: "No Compromise on Quality", c: "Every detail handled to a professional standard, start to finish." },
  { t: "No Hidden Terms & Charges", c: "Clear scope and pricing, so you know what to expect before committing." },
];

const METRICS = [
  { v: "10+", l: "Years of Experience" },
  { v: "12+", l: "Companies Helped" },
  { v: "7", l: "Countries Served" },
];

function PlusMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6 flex-none text-red" aria-hidden="true">
      <line x1="3" y1="24" x2="45" y2="24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="24" y1="3" x2="24" y2="45" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Enquiry({ sourcePage, serviceSlug }: { sourcePage?: string; serviceSlug?: string }) {
  return (
    <section id="enquiry" className="bg-paper py-20 sm:py-28">
      <div className="container-emlen">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Left — why us + stats + founder */}
          <div>
            <p className="t-eyebrow mb-3">Why us</p>
            <h2 className="t-h2">An events partner for <span className="text-red">your next event.</span></h2>
            <p className="t-lead mt-4 max-w-md">
              Outsource the whole event or a single specialist element, scale at your pace and stay focused on your business.
            </p>

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {VALUES.map((v) => (
                <article key={v.t} className="flex gap-3">
                  <PlusMark />
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-[16px] font-bold leading-tight text-ink">{v.t}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-mute">{v.c}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-5 border-t border-line pt-8">
              {METRICS.map((m) => (
                <div key={m.l}>
                  <div className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-none tracking-[-0.04em] text-red">{m.v}</div>
                  <div className="mt-2 text-[13px] font-medium leading-tight text-mute">{m.l}</div>
                </div>
              ))}
            </div>

            <aside className="mt-10 rounded-[22px] border border-line bg-white p-6 shadow-card" aria-label="A note from the founder">
              <div className="flex items-center gap-4">
                <Image src="/images/founder.webp" alt="Amaan Mirza" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                <div>
                  <strong className="block font-[family-name:var(--font-heading)] text-[16px] font-bold text-ink">Amaan Mirza</strong>
                  <span className="text-[13px] text-mute">Founder, Emlen Global</span>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-mute">
                Events by Emlen is built on the same principles as every Emlen Global brand — honest advice, flexible engagement and no compromise on quality, so your event is handled the way it should be.
              </p>
            </aside>
          </div>

          {/* Right — form */}
          <div>
            <p className="t-eyebrow mb-2">Let&apos;s talk</p>
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-tight tracking-[-0.03em] text-ink">
              Enquire about your event
            </h2>
            <p className="mt-2 text-[14.5px] text-mute">Tell us what you&apos;re planning and our team will get back to you shortly.</p>
            <div className="mt-6">
              <EnquiryForm sourcePage={sourcePage} serviceSlug={serviceSlug} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

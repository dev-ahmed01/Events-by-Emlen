import { EnquiryForm } from "./EnquiryForm";

const VALUES = [
  { label: "Flexible outsourcing", detail: "Full event or a single specialist element." },
  { label: "Business-focused events", detail: "Built around your objectives and audience." },
  { label: "Planning through delivery", detail: "One team from first idea to final handover." },
  { label: "UK-focused support", detail: "Corporate events planned and run in the UK." },
];

export function Enquiry({ sourcePage, serviceSlug }: { sourcePage?: string; serviceSlug?: string }) {
  return (
    <section id="enquiry" className="bg-paper py-20 sm:py-28">
      <div className="container-emlen">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left — trust */}
          <div>
            <p className="t-eyebrow mb-3">Let&apos;s Work Together</p>
            <h2 className="t-h2">Let&apos;s bring your next event together.</h2>
            <p className="t-lead mt-4 max-w-md">
              Tell us what you&apos;re planning and what support you need. We&apos;ll review your brief and explore the next steps with you — no obligation.
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {VALUES.map((v) => (
                <div key={v.label} className="rounded-[18px] border border-line bg-white p-5 shadow-card">
                  <dt className="font-[family-name:var(--font-heading)] text-[16px] font-bold text-ink">{v.label}</dt>
                  <dd className="mt-1 text-[13.5px] text-mute">{v.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — form */}
          <EnquiryForm sourcePage={sourcePage} serviceSlug={serviceSlug} />
        </div>
      </div>
    </section>
  );
}

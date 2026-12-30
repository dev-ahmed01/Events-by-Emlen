import { EnquiryForm } from "./EnquiryForm";
import { Check } from "@/elements/icons";

const STATS = [
  { value: "10+", label: "Years of Experience" },
  { value: "12+", label: "Companies Helped" },
  { value: "7", label: "Countries Served" },
];

const VALUES = [
  "Full event or a single specialist element",
  "Built around your objectives and audience",
  "One team from first idea to final handover",
];

export function Enquiry({ sourcePage, serviceSlug }: { sourcePage?: string; serviceSlug?: string }) {
  return (
    <section id="enquiry" className="bg-paper py-20 sm:py-28">
      <div className="container-emlen">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left — trust + stats */}
          <div className="flex flex-col">
            <p className="t-eyebrow mb-3">Let&apos;s Talk</p>
            <h2 className="t-h2">Let&apos;s bring your next event <span className="text-red">together.</span></h2>
            <p className="t-lead mt-4 max-w-md">
              Tell us what you&apos;re planning and what support you need. We&apos;ll review your brief and explore the
              next steps with you — no obligation.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-[20px] border border-line bg-white p-4 text-center shadow-card sm:p-5">
                  <div className="font-[family-name:var(--font-heading)] text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-none tracking-[-0.03em] text-red">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[12px] font-medium leading-tight text-mute sm:text-[12.5px]">{s.label}</div>
                </div>
              ))}
            </div>

            <ul className="mt-7 space-y-3">
              {VALUES.map((v) => (
                <li key={v} className="flex items-center gap-3 text-[14.5px] text-ink/85">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-soft">
                    <Check className="h-3.5 w-3.5 text-red" />
                  </span>
                  {v}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — form */}
          <EnquiryForm sourcePage={sourcePage} serviceSlug={serviceSlug} />
        </div>
      </div>
    </section>
  );
}

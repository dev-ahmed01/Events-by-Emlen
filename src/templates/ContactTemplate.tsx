import Link from "next/link";
import { Hero } from "@/sections/Hero/Hero";
import { EnquiryForm } from "@/sections/Enquiry/EnquiryForm";
import { SITE } from "@/content/site";

const STEPS = [
  "Share your event details using the form.",
  "We review your brief and come back to you.",
  "We explore how we could support delivery.",
];

export function ContactTemplate() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        heading="Let's discuss your next event."
        subheading="Tell us what you're planning and what support you need. We'll review your brief and explore the next steps."
        headingBind="heading"
        subheadingBind="intro"
        minimal
      />

      <section className="container-emlen py-18 sm:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="t-eyebrow mb-3">Event Enquiry</p>
            <h2 className="t-h2">Start the conversation.</h2>
            <p className="t-lead mt-4 max-w-md">Whether you have a detailed brief or just an idea, we&apos;re happy to talk it through.</p>

            <ol className="mt-8 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-red-soft text-[13px] font-bold text-red">{i + 1}</span>
                  <span className="text-[14.5px] text-slate">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-[20px] border border-line bg-paper p-5">
              <p className="text-[13px] text-mute">
                {SITE.contactEmail ? <>Prefer email? <a data-ebe="contact_email" href={`mailto:${SITE.contactEmail}`} className="font-semibold text-red">{SITE.contactEmail}</a></> : "Direct contact details are being finalised — the form reaches us in the meantime."}
              </p>
            </div>

            <p className="mt-6 text-[13.5px] text-mute">
              Not ready to enquire? <Link href="/#lead-magnet" className="font-semibold text-red">Build a free event brief</Link> to shape your idea first.
            </p>
          </div>

          <EnquiryForm sourcePage="/contact/" />
        </div>
      </section>
    </>
  );
}

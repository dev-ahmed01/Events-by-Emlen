import { Hero } from "@/sections/Hero/Hero";
import { SectionHeading } from "@/elements/SectionHeading";
import { ServiceCard } from "@/elements/ServiceCard";
import { LeadMagnet } from "@/sections/LeadMagnet/LeadMagnet";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { SERVICES } from "@/content/services";
import { FAQS } from "@/content/faqs";

const SUPPORT_MODES = [
  { title: "Full event management", body: "Hand the whole event to us — from first concept through planning, suppliers and on-the-day delivery." },
  { title: "Specialist support", body: "Already have a plan? Bring us in for a single element — speakers, promotion, registration or delivery." },
];

export function ServicesTemplate() {
  return (
    <>
      <Hero
        eyebrow="Our Services"
        heading="Corporate event solutions, built around your business."
        subheading="Seven ways we help UK businesses plan, promote and deliver professional events — as your full events team or for a single specialist need."
        minimal
      />

      <section className="container-emlen py-18 sm:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
      </section>

      {/* Full vs specialist */}
      <section className="bg-paper py-18 sm:py-24">
        <div className="container-emlen">
          <SectionHeading eyebrow="How We Work" title="Full-service or specialist support." align="center" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {SUPPORT_MODES.map((m) => (
              <div key={m.title} className="rounded-[24px] border border-line bg-white p-7 shadow-card">
                <h3 className="t-h3">{m.title}</h3>
                <p className="mt-3 text-[14.5px] text-mute">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadMagnet />
      <Enquiry sourcePage="/services/" />
      <FAQ items={FAQS.filter((f) => f.category === "home")} />
    </>
  );
}

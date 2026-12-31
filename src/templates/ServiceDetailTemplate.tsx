import { ServiceDetailHero } from "@/sections/ServiceDetail/ServiceDetailHero";
import { EventTypeMosaic } from "@/sections/ServiceDetail/EventTypeMosaic";
import { OurPresence } from "@/sections/OurPresence/OurPresence";
import { Approach } from "@/sections/Approach/Approach";
import { WhyDifferent } from "@/sections/WhyDifferent/WhyDifferent";
import { LeadMagnet } from "@/sections/LeadMagnet/LeadMagnet";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import type { ServiceContent } from "@/content/services";
import type { FaqItem } from "@/content/faqs";

function serviceFaqs(s:ServiceContent):FaqItem[] {
 return [
  {q:`What is included in ${s.name.toLowerCase()}?`,a:s.fullDesc,category:s.slug},
  {q:"Which parts of the event can you handle?",a:`Depending on your brief, the scope can include ${s.included.slice(0,3).map(x=>x.toLowerCase()).join(", ")} and other agreed elements.`,category:s.slug},
  {q:"Can we outsource only one part of this service?",a:"Yes. You can engage us for an entire event or a defined part of the work. We discuss the scope and responsibilities before proceeding.",category:s.slug},
  {q:"How do you plan and deliver this service?",a:`We start by understanding your objectives, then shape the plan and coordinate delivery. ${s.process.map(x=>x.detail).join(" ")}`,category:s.slug},
  {q:"How far in advance should we get in touch?",a:"The more notice we have, the more options we can evaluate. Feasibility depends on your dates, location, requirements and available suppliers, so it is worth discussing your brief even for a shorter timeline.",category:s.slug},
  {q:"How is pricing agreed?",a:"We review your scope, audience, dates, location and requirements before proposing an approach. Any service fees and third-party costs are set out as part of the agreed proposal.",category:s.slug},
  {q:"How do we get started?",a:"Tell us about your event using the enquiry form. We'll review the details, discuss requirements and agree the next steps.",category:s.slug},
 ];
}

/** One reusable layout for all six service routes; no duplicated per-service pages. */
export function ServiceDetailTemplate({service}:{service:ServiceContent}) {
 return <>
  {/* 01A + 01B: WE illustrated hero and the same home highlight UI. */}
  <ServiceDetailHero service={service}/>
  {/* 02: Seven descriptive event-format tiles, deliberately no CTA links. */}
  <EventTypeMosaic service={service}/>
  {/* 03: Exact existing home map: seven highlighted countries. */}
  <OurPresence/>
  {/* 04: Same animated 3-step staircase, copy specific to this service. */}
  <Approach serviceDetail steps={service.process}/>
  {/* 05: WE-style pinned benefits with a single 360-degree flip over this service\'s hero linework. */}
  <WhyDifferent eyebrow="Why Choose Us" serviceSlug={service.slug}/>
  {/* 06: Actual brief-builder interaction, not an empty CTA. */}
  <LeadMagnet/>
  {/* 07: Existing 50/50 founder + enquiry layout, with service attribution. */}
  <Enquiry sourcePage={`/services/${service.slug}/`} serviceSlug={service.slug}/>
  {/* 08: Existing sticky-left WE accordions, with service-specific answers. */}
  <FAQ items={serviceFaqs(service)} title="Before you decide."
   lead={`Answers to the practical questions about ${service.name.toLowerCase()} and how we can help.`}/>
 </>;
}

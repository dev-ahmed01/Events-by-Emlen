import { Button } from "@/elements/Button";
import { HeroHighlights } from "@/elements/HeroHighlights";
import { ServiceIllustration } from "@/elements/ServiceIllustration";
import type { ServiceContent } from "@/content/services";
import { SERVICE_VISUALS } from "@/modules/service-detail/function";

/** WE illustrated hero and the identical interactive highlight card component as Home. */
export function ServiceDetailHero({service}:{service:ServiceContent}) {
 const visual=SERVICE_VISUALS[service.slug];
 if(!visual) return null;
 return (
 <section className="ee-home-hero ee-service-detail-hero relative isolate overflow-hidden text-ink"
  data-service={service.slug} style={{background:visual.background}}>
  <div className="ee-service-ambient" aria-hidden="true"/>
  <ServiceIllustration slug={service.slug} side="left"/>
  <ServiceIllustration slug={service.slug} side="right"/>
  <div className="container-emlen relative z-10 flex min-h-[720px] flex-col justify-between gap-8 pb-9 pt-[150px] text-center sm:min-h-[760px] sm:pb-12">
   <div className="ee-service-intro mx-auto flex max-w-[1050px] flex-1 flex-col items-center justify-center pb-5">
    <p className="ee-service-eyebrow">{service.name}</p>
    <h1 className="ee-service-detail-heading mt-4 font-[family-name:var(--font-heading)] font-extrabold tracking-[-.052em] leading-[1.075] text-ink">
     {visual.lead} <span className="text-red">{visual.accent}</span>
    </h1>
    <div className="ee-service-actions mt-7 flex flex-wrap justify-center gap-3">
     <Button href="#enquiry" withArrow className="rounded-[14px] px-7">Discuss Your Event</Button>
     <Button href="#lead-magnet" variant="secondary" withArrow className="rounded-[14px] px-6">Build Your Event Brief</Button>
    </div>
   </div>
   <HeroHighlights capabilities={visual.highlights}/>
  </div>
 </section>
 );
}

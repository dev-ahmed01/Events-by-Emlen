import Link from "next/link";
import { SERVICES, type ServiceContent } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";

const PHOTO_POSITION:Record<string,string>={
 "cxo-meetups":"center 35%",
 "business-networking":"center 48%",
 "business-launch":"center 40%",
 "international-tours-delegations":"center 46%",
 "award-shows":"center 42%",
 "venue-hotel-booking":"center 55%",
};

function ServiceTile({service,featured=false}:{service:ServiceContent;featured?:boolean}) {
 return (
   <article className={"ee-service-tile group relative isolate min-w-0 overflow-hidden rounded-[27px] bg-[#302926] "+(featured?"ee-service-tile-featured":"")}>
     <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover transition-transform duration-700 group-hover:scale-[1.035] group-focus-within:scale-[1.035]"
       style={{backgroundImage:`linear-gradient(to bottom,rgba(0,0,0,.03),rgba(0,0,0,.1)),url("/images/services/${service.slug}.jpg")`,backgroundPosition:PHOTO_POSITION[service.slug]||"center"}}/>
     <div className="ee-service-glass">
       <h3 className="ee-service-title">{service.name}</h3>
       <p className="ee-service-description">{service.shortDesc}</p>
       <Link href={`/services/${service.slug}/`} className="ee-service-cta">
         <span>Explore service</span><span className="text-[18px]" aria-hidden="true">→</span>
       </Link>
     </div>
   </article>
 );
}

/** This grid is shared by Home and All Services. One featured double-width tile. */
export function Solutions({eyebrow="Our Solutions"}:{eyebrow?:string}={}) {
 const first=SERVICES.slice(0,4),second=SERVICES.slice(4,6);
 return (
  <section id="solutions" className="bg-[#fffaf8] py-[72px] sm:py-[90px]" aria-labelledby="solutions-heading">
    <div className="container-emlen">
      <div id="solutions-heading">
        <SectionHeading eyebrow={eyebrow} titleBind="solutions_heading"
          title={<>The right support for every stage of <span className="text-red">your event.</span></>}
          lead="From planning and promotion to delivery and engagement, we provide flexible event solutions for businesses."/>
      </div>
      <div className="ee-solutions-top-row mt-9 grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-5">
        {first.map((service,index)=><div key={service.slug} className={index===0?"min-w-0 sm:col-span-2 xl:col-span-2":"min-w-0"}>
          <ServiceTile service={service} featured={index===0}/>
        </div>)}
      </div>
      <div className="ee-solutions-bottom-row mt-[18px] grid grid-cols-1 gap-[18px] sm:grid-cols-2">
        {second.map(service=><ServiceTile key={service.slug} service={service}/>)}
      </div>
    </div>
  </section>
 );
}

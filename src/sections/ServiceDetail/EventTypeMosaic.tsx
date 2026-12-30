import Image from "next/image";
import { SERVICE_VISUALS } from "@/modules/service-detail/function";
import type { ServiceContent } from "@/content/services";

const IMAGE_MAP:Record<string,string[]> = {
 "cxo-meetups":["cxo-meetups.webp","business-networking.webp","business-launch.jpg","cxo-meetups.jpg","business-networking.jpg","hero.webp","venue-hotel-booking.jpg"],
 "business-networking":["business-networking.webp","business-networking.jpg","cxo-meetups.webp","business-launch.jpg","hero.webp","award-shows.jpg","cxo-meetups.jpg"],
 "business-launch":["business-launch.jpg","hero.webp","business-networking.webp","award-shows.jpg","cxo-meetups.webp","business-networking.jpg","award-shows.jpg"],
 "international-tours-delegations":["international-tours-delegations.jpg","venue-hotel-booking.jpg","cxo-meetups.webp","hero.webp","business-networking.webp","business-launch.jpg","venue-hotel-booking.jpg"],
 "award-shows":["award-shows.jpg","hero.webp","business-launch.jpg","award-shows.jpg","venue-hotel-booking.jpg","business-networking.jpg","hero.webp"],
 "venue-hotel-booking":["venue-hotel-booking.jpg","cxo-meetups.webp","international-tours-delegations.jpg","business-launch.jpg","venue-hotel-booking.jpg","business-networking.jpg","cxo-meetups.jpg"],
};

export function EventTypeMosaic({service}:{service:ServiceContent}) {
 const visual=SERVICE_VISUALS[service.slug];
 if(!visual)return null;
 const photos=IMAGE_MAP[service.slug] ?? IMAGE_MAP["cxo-meetups"];
 return <section id="event-formats" className="ee-event-formats bg-white py-[72px] sm:py-[92px]">
  <div className="container-emlen">
   <div className="max-w-[930px]">
    <p className="t-eyebrow mb-3">Event formats</p>
    <h2 className="t-h2">{service.name}: <span className="text-red">built around your brief.</span></h2>
    <p className="t-lead mt-4 max-w-[750px]">Explore the event formats and arrangements we can help coordinate. The right approach starts with your audience, objectives and practical requirements.</p>
   </div>
   <div className="ee-event-format-grid mt-10">
    {visual.eventTypes.map((title,i)=>{
      const name=photos[i];const src=name==="hero.webp"?"/images/hero.webp":`/images/services/${name}`;
      return <article className={"ee-event-format-tile "+(i===2?"ee-event-format-featured":"")} key={title}>
        <Image src={src} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 50vw"
         className="ee-event-format-photo object-cover"/>
        <div className="ee-event-format-label">
         <h3>{title}</h3>
        </div>
       </article>;
    })}
   </div>
  </div>
 </section>;
}

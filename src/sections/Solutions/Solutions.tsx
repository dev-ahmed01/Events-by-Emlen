import Link from "next/link";
import { SERVICES, type ServiceContent } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";
import { Button } from "@/elements/Button";

const PHOTO_POSITION: Record<string, string> = {
  "cxo-meetups": "center 35%",
  "business-networking": "center 48%",
  "business-launch": "center 40%",
  "international-tours-delegations": "center 46%",
  "award-shows": "center 42%",
  "venue-hotel-booking": "center 55%",
};

function ServiceTile({ service, featured = false, index }: { service: ServiceContent; featured?: boolean; index: number }) {
  return (
    <article className="group relative isolate flex h-[380px] min-w-0 flex-col justify-end overflow-hidden rounded-[28px] bg-[#282320] shadow-[0_12px_30px_rgba(22,22,22,.09)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(22,22,22,.16)] focus-within:-translate-y-1.5 sm:h-[435px]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover transition-transform duration-700 group-hover:scale-105 group-focus-within:scale-105"
        style={{
          backgroundImage: `linear-gradient(180deg,rgba(16,12,12,.08),rgba(16,12,12,.08) 36%,rgba(16,12,12,.42)),url("/images/services/${service.slug}.jpg")`,
          backgroundPosition: PHOTO_POSITION[service.slug] || "center",
        }} />
      <div className="absolute left-5 top-5 rounded-full border border-white/45 bg-black/30 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-white backdrop-blur-md">
        {featured ? "FEATURED SERVICE" : `0${index+1} / 06`}
      </div>
      <div className="m-3 flex min-h-[214px] flex-col rounded-[24px] border border-white/70 bg-[#f5e9df]/[.88] px-5 py-5 text-ink shadow-[0_12px_30px_rgba(0,0,0,.12)] backdrop-blur-xl transition-[background-color,border-color] duration-300 group-hover:bg-[#fff4eb]/95 group-hover:border-white sm:m-4">
        <h3 className={featured ? "font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.2vw,2rem)] font-extrabold leading-[1.08] tracking-[-.035em]" : "font-[family-name:var(--font-heading)] text-[clamp(1.12rem,1.5vw,1.35rem)] font-bold leading-[1.14] tracking-[-.03em]"}>{service.name}</h3>
        <p className="mb-4 mt-3 flex-1 text-[12.5px] leading-[1.6] text-[#393532] sm:text-[13px]">{service.shortDesc}</p>
        <Link href={`/services/${service.slug}/`}
          className="inline-flex min-h-11 w-fit items-center gap-3 rounded-[12px] bg-[#161616] px-5 py-2 text-[13px] font-semibold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-red">
          Explore service <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export function Solutions({ eyebrow = "Our Solutions", showAllCta = true }: { eyebrow?: string; showAllCta?: boolean } = {}) {
  const first = SERVICES.slice(0,4);
  const second = SERVICES.slice(4,6);
  return (
    <section id="solutions" className="bg-white py-20 sm:py-24" aria-labelledby="solutions-heading">
      <div className="container-emlen">
        <div id="solutions-heading">
          <SectionHeading eyebrow={eyebrow}
            title={<>The right support for every stage of <span className="text-red">your event.</span></>}
            lead="From intimate executive meet-ups to international delegations, we plan, promote and deliver business events."/>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5 xl:gap-5">
          {first.map((service,i) => (
            <div className={i===0?"min-w-0 sm:col-span-2 xl:col-span-2":"min-w-0"} key={service.slug}>
              <ServiceTile service={service} featured={i===0} index={i}/>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-5 xl:gap-5">
          {second.map((service,i)=><ServiceTile key={service.slug} service={service} index={i+first.length}/>)}
        </div>
        {showAllCta && (
          <div className="mt-10 flex justify-center">
            <Button href="/services/" withArrow className="rounded-full">Explore All Services</Button>
          </div>
        )}
      </div>
    </section>
  );
}

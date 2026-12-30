import Link from "next/link";
import type { ServiceContent } from "@/content/services";
import { SERVICES } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";
import { Button } from "@/elements/Button";

/**
 * Editorial corporate-event photography, stored locally under
 * public/images/services/<slug>.jpg. Swap for approved Events by Emlen
 * photography when available — the card and copy stay sourced from the
 * canonical services file.
 */
const PHOTO_POS: Record<string, string> = {
  "cxo-meetups": "center 35%",
  "business-networking": "center",
  "business-launch": "center 40%",
  "international-tours-delegations": "center",
  "award-shows": "center",
  "venue-hotel-booking": "center 55%",
};

function PhotoServiceCard({
  service,
  index,
  total,
  featured = false,
}: {
  service: ServiceContent;
  index: number;
  total: number;
  featured?: boolean;
}) {
  return (
    <article className="group relative isolate flex h-[420px] min-w-0 flex-col justify-end overflow-hidden rounded-[28px] bg-[#282320] shadow-[0_12px_34px_rgba(22,22,22,0.08)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(22,22,22,0.16)] focus-within:-translate-y-1.5 sm:h-[460px] xl:h-[500px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055] group-focus-within:scale-[1.055]"
        style={{
          backgroundImage: `linear-gradient(180deg,rgba(20,16,16,0.02) 0%,rgba(20,16,16,0.05) 35%,rgba(20,16,16,0.36) 100%),url("/images/services/${service.slug}.jpg")`,
          backgroundPosition: PHOTO_POS[service.slug] ?? "center",
        }}
      />
      <span className="absolute left-5 top-5 rounded-full border border-white/60 bg-black/30 px-3 py-1.5 text-[11px] font-semibold tracking-[0.11em] text-white backdrop-blur-md">
        {featured ? "SIGNATURE" : `0${index + 1} / 0${total}`}
      </span>
      <div className="relative m-3 flex min-h-[230px] flex-col rounded-[24px] border border-white/65 bg-[#f7efe8]/[0.90] px-4 py-5 text-[#191715] shadow-[0_10px_30px_rgba(0,0,0,0.13)] backdrop-blur-xl transition-[background-color,border-color] duration-300 group-hover:border-white/85 group-hover:bg-[#fff8f1]/[0.96] sm:m-4 sm:px-5 sm:py-5">
        <h3
          className={
            featured
              ? "font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.25vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#191715]"
              : "font-[family-name:var(--font-heading)] text-[clamp(1.1rem,1.55vw,1.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#191715]"
          }
        >
          {service.name}
        </h3>
        <p className="mt-3 mb-5 flex-1 text-[12.5px] leading-[1.65] text-[#393532] sm:text-[13px]">{service.shortDesc}</p>
        <Link
          href={`/services/${service.slug}/`}
          aria-label={`Explore ${service.name}`}
          className="inline-flex min-h-11 w-fit items-center justify-center gap-2.5 rounded-[13px] bg-[#161616] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#ed2024] focus-visible:outline-offset-2 sm:px-5 sm:text-[13px]"
        >
          Explore service <span aria-hidden="true" className="text-[18px] leading-none">→</span>
        </Link>
      </div>
    </article>
  );
}

/**
 * Desktop row 1: featured card spans two of four tracks, then two standard
 * cards. Row 2: three equal cards. Mobile/tablet: natural stacking.
 */
export function Solutions() {
  const total = SERVICES.length;
  const firstRow = SERVICES.slice(0, 3);
  const secondRow = SERVICES.slice(3, 6);

  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="bg-white py-20 sm:py-28">
      <div className="container-emlen">
        <div id="solutions-heading">
          <SectionHeading
            eyebrow="Our Solutions"
            title={<>The right support for every stage of <span className="text-red">your event.</span></>}
            lead="From private CXO rooms to global delegations, we design and deliver business events end to end."
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-12 xl:grid-cols-4 xl:gap-5">
          {firstRow.map((service, index) => (
            <div key={service.slug} className={index === 0 ? "min-w-0 sm:col-span-2" : "min-w-0"}>
              <PhotoServiceCard service={service} index={index} total={total} featured={index === 0} />
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-5 xl:grid-cols-3 xl:gap-5">
          {secondRow.map((service, index) => (
            <PhotoServiceCard key={service.slug} service={service} index={index + firstRow.length} total={total} />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <Button href="/services/" withArrow>Explore All Services</Button>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ServiceContent } from "@/content/services";
import { SERVICES } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";
import { Chevron } from "@/elements/icons";

const PHOTO_POS: Record<string, string> = {
  "cxo-meetups": "center 35%",
  "business-networking": "center",
  "business-launch": "center 40%",
  "international-tours-delegations": "center",
  "award-shows": "center",
  "venue-hotel-booking": "center 55%",
};

function PhotoServiceCard({ service, featured = false }: { service: ServiceContent; featured?: boolean }) {
  return (
    <article
      className={
        "group relative isolate flex min-w-0 flex-col justify-end overflow-hidden rounded-[26px] bg-[#282320] shadow-[0_12px_34px_rgba(22,22,22,0.08)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(22,22,22,0.16)] focus-within:-translate-y-1.5 " +
        (featured ? "h-[420px] xl:h-full xl:min-h-[560px]" : "h-[340px]")
      }
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055] group-focus-within:scale-[1.055]"
        style={{
          backgroundImage: `linear-gradient(180deg,rgba(20,16,16,0.02) 0%,rgba(20,16,16,0.05) 35%,rgba(20,16,16,0.34) 100%),url("/images/services/${service.slug}.jpg")`,
          backgroundPosition: PHOTO_POS[service.slug] ?? "center",
        }}
      />
      <div className="relative m-3 flex flex-col rounded-[22px] border border-white/65 bg-[#f7efe8]/[0.92] px-5 py-5 text-[#191715] shadow-[0_10px_30px_rgba(0,0,0,0.13)] backdrop-blur-xl transition-[background-color,border-color] duration-300 group-hover:border-white/85 group-hover:bg-[#fff8f1]/[0.97] sm:m-4">
        <h3
          className={
            featured
              ? "font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.2vw,2rem)] font-bold leading-[1.08] tracking-[-0.035em]"
              : "font-[family-name:var(--font-heading)] text-[clamp(1.15rem,1.5vw,1.4rem)] font-bold leading-[1.15] tracking-[-0.03em]"
          }
        >
          {service.name}
        </h3>
        <p className="mt-2.5 mb-4 text-[12.5px] leading-[1.6] text-[#3b3632] sm:text-[13px]">{service.shortDesc}</p>
        <Link
          href={`/services/${service.slug}/`}
          aria-label={`Explore ${service.name}`}
          className="group/btn inline-flex min-h-10 w-fit items-center justify-center gap-2 rounded-[12px] bg-[#161616] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#ed2024] sm:text-[13px]"
        >
          Explore service <Chevron className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export function Solutions() {
  const [featured, ...rest] = SERVICES; // 1 featured + 5

  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="bg-white py-20 sm:py-28">
      <div className="container-emlen">
        <div id="solutions-heading">
          <SectionHeading
            eyebrow="Our Solutions"
            title={<>The right support for every stage of <span className="text-red">your event.</span></>}
            lead="From planning and promotion to delivery and engagement, we provide end-to-end and specialist event solutions for businesses."
          />
        </div>

        {/* Bento: tall featured card on the left, photo grid on the right */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-12 xl:grid-cols-5 xl:gap-5">
          <div className="sm:col-span-2 xl:col-span-2">
            <PhotoServiceCard service={featured} featured />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 xl:col-span-3 xl:gap-5">
            {rest.map((service, i) => (
              <div key={service.slug} className={i === rest.length - 1 ? "sm:col-span-2 xl:col-span-2" : ""}>
                <PhotoServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

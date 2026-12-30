import Link from "next/link";
import type { ServiceContent } from "@/content/services";
import { SERVICES } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";
import { Button } from "@/elements/Button";

/**
 * Editorial, illustrative corporate-event photography.
 * Source: Unsplash (free image collection); replace with approved Events by Emlen
 * photography under public/images/services when available.
 *
 * Store the image mapping separately from the card so the seven service routes
 * and their descriptions remain sourced only from the canonical services file.
 */
const SERVICE_IMAGES: Record<string, { url: string; position?: string }> = {
  "event-management": {
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85",
    position: "center 40%",
  },
  "conferences-and-summits": {
    url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85",
    position: "center",
  },
  "workshops-and-masterclasses": {
    url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85",
    position: "center",
  },
  "speakers-and-panels": {
    url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=900&q=85",
    position: "center 35%",
  },
  "event-marketing": {
    url: "https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1100&q=85",
    position: "center",
  },
  "networking-and-roundtables": {
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1100&q=85",
    position: "center",
  },
  "event-hosting-and-delivery": {
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1100&q=85",
    position: "center",
  },
};

function PhotoServiceCard({
  service,
  index,
  featured = false,
}: {
  service: ServiceContent;
  index: number;
  featured?: boolean;
}) {
  const photo = SERVICE_IMAGES[service.slug];

  return (
    <article className="group relative isolate flex h-[455px] min-w-0 flex-col justify-end overflow-hidden rounded-[28px] bg-[#282320] shadow-[0_12px_34px_rgba(22,22,22,0.08)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(22,22,22,0.16)] focus-within:-translate-y-1.5 sm:h-[480px] xl:h-[510px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055] group-focus-within:scale-[1.055]"
        style={{
          backgroundImage: `linear-gradient(180deg,rgba(20,16,16,0.02) 0%,rgba(20,16,16,0.04) 35%,rgba(20,16,16,0.34) 100%),url("${photo.url}")`,
          backgroundPosition: photo.position || "center",
        }}
      />
      <span className="absolute left-5 top-5 rounded-full border border-white/60 bg-black/30 px-3 py-1.5 text-[11px] font-semibold tracking-[0.11em] text-white backdrop-blur-md">
        {featured ? "FULL EVENT SUPPORT" : `0${index + 1} / 07`}
      </span>
      <div className="relative m-3 flex min-h-[244px] flex-col rounded-[24px] border border-white/65 bg-[#f7efe8]/[0.89] px-4 py-5 text-[#191715] shadow-[0_10px_30px_rgba(0,0,0,0.13)] backdrop-blur-xl transition-[background-color,border-color] duration-300 group-hover:border-white/85 group-hover:bg-[#fff8f1]/[0.95] sm:m-4 sm:px-5 sm:py-5">
        <h3 className={featured
          ? "font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.25vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#191715]"
          : "font-[family-name:var(--font-heading)] text-[clamp(1.1rem,1.55vw,1.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#191715]"}>
          {service.name}
        </h3>
        <p className="mt-3 mb-5 flex-1 text-[12.5px] leading-[1.65] text-[#393532] sm:text-[13px]">
          {service.shortDesc}
        </p>
        <Link
          href={`/services/${service.slug}/`}
          aria-label={`Explore ${service.name}`}
          className="inline-flex min-h-11 w-fit items-center justify-center gap-3 rounded-[13px] bg-[#161616] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#ed2024] focus-visible:outline-offset-2 sm:px-5 sm:text-[13px]"
        >
          Explore service <span aria-hidden="true" className="text-[20px] leading-none">→</span>
        </Link>
      </div>
    </article>
  );
}

/**
 * Desktop: row 1 has 4 cards; the featured first occupies two of five grid
 * tracks. Row 2 has three equally sized cards.
 * Mobile/tablet: cards stack naturally without clipped or hover-only content.
 */
export function Solutions() {
  const firstRow = SERVICES.slice(0, 4);
  const secondRow = SERVICES.slice(4, 7);

  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="bg-white py-20 sm:py-28">
      <div className="container-emlen">
        <div id="solutions-heading">
          <SectionHeading
            eyebrow="Our Solutions"
            title="The right support for every stage of your event."
            lead="Seven ways we help businesses plan, promote and deliver professional events."
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-12 xl:grid-cols-5 xl:gap-5">
          {firstRow.map((service, index) => (
            <div
              key={service.slug}
              className={index === 0 ? "min-w-0 sm:col-span-2 xl:col-span-2" : "min-w-0"}
            >
              <PhotoServiceCard
                service={service}
                index={index}
                featured={index === 0}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-5 xl:grid-cols-3 xl:gap-5">
          {secondRow.map((service, index) => (
            <PhotoServiceCard
              key={service.slug}
              service={service}
              index={index + firstRow.length}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <Button href="/services/" variant="secondary" withArrow>
            Explore All Services
          </Button>
        </div>
      </div>
    </section>
  );
}

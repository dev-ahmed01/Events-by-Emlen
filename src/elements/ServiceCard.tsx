import Link from "next/link";
import type { ServiceContent } from "@/content/services";

export function ServiceCard({ service, index }: { service: ServiceContent; index?: number }) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-card transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className="relative aspect-[16/10] bg-charcoal"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(18,16,16,0.25), rgba(18,16,16,0.72)), url('/images/services/${service.slug}.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {typeof index === "number" && (
          <span className="absolute left-4 top-4 font-[family-name:var(--font-heading)] text-[14px] font-bold text-white/70">0{index + 1}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="t-h3">{service.name}</h3>
        <p className="mt-2 flex-1 text-[14px] text-mute">{service.shortDesc}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-red">
          Explore service <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

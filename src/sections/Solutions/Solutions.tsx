import Link from "next/link";
import type { CSSProperties } from "react";
import { SERVICES, type ServiceContent } from "@/content/services";
import { SectionHeading } from "@/elements/SectionHeading";
import { Button } from "@/elements/Button";
import { Globe } from "@/sections/Globe/Globe";

const FEATURED = "international-tours-delegations";
const PHOTO = new Set(["cxo-meetups", "business-networking"]);

const GRAD: Record<string, string> = {
  "business-launch": "linear-gradient(150deg,#240a0b 0%, #7c1418 58%, #ED2024 150%)",
  "award-shows": "linear-gradient(150deg,#1b1410 0%, #4a2e13 58%, #c0892a 155%)",
  "venue-hotel-booking": "linear-gradient(150deg,#141414 0%, #2b2522 58%, #6a564e 155%)",
};

function ExploreLink({ slug, light }: { slug: string; light?: boolean }) {
  return (
    <Link
      href={`/services/${slug}/`}
      className={
        "mt-5 inline-flex w-fit items-center gap-2 rounded-[12px] px-4 py-2.5 text-[13px] font-semibold transition-transform hover:-translate-y-0.5 " +
        (light ? "bg-white text-ink" : "bg-ink text-white")
      }
    >
      Explore service
      <span aria-hidden>→</span>
    </Link>
  );
}

function PhotoCard({ s, className }: { s: ServiceContent; className?: string }) {
  return (
    <article
      className={"group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[24px] border border-line " + (className ?? "")}
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(16,14,14,0.05) 0%, rgba(16,14,14,0.45) 48%, rgba(16,14,14,0.92) 100%), url('/images/services/${s.slug}.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative p-6 text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">
        <h3 className="font-[family-name:var(--font-heading)] text-[21px] font-bold leading-tight">{s.name}</h3>
        <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-white/90">{s.shortDesc}</p>
        <ExploreLink slug={s.slug} light />
      </div>
    </article>
  );
}

function GradientCard({ s, className }: { s: ServiceContent; className?: string }) {
  return (
    <article
      className={"group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[24px] border border-white/10 text-white " + (className ?? "")}
      style={{ background: GRAD[s.slug] ?? "linear-gradient(150deg,#161616,#2a2422)" }}
    >
      <span className="pointer-events-none absolute -right-3 -top-5 font-[family-name:var(--font-heading)] text-[120px] font-extrabold leading-none text-white/10">
        0{s.order}
      </span>
      <div className="relative p-6">
        <h3 className="font-[family-name:var(--font-heading)] text-[21px] font-bold leading-tight">{s.name}</h3>
        <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-white/85">{s.shortDesc}</p>
        <ExploreLink slug={s.slug} light />
      </div>
    </article>
  );
}

function Card({ s, className, style }: { s: ServiceContent; className?: string; style?: CSSProperties }) {
  const inner = PHOTO.has(s.slug) ? <PhotoCard s={s} className="h-full" /> : <GradientCard s={s} className="h-full" />;
  return (
    <div className={className} style={style}>
      {inner}
    </div>
  );
}

export function Solutions() {
  const featured = SERVICES.find((s) => s.slug === FEATURED)!;
  const rest = SERVICES.filter((s) => s.slug !== FEATURED);

  return (
    <section id="solutions" className="bg-paper">
      <div className="container-emlen py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Solutions"
          title={<>The right support for every stage of <span className="text-red">your event.</span></>}
          lead="From private CXO rooms to global delegations, we design and deliver business events end to end."
        />

        {/* Featured globe card + two photo cards */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* International Tours & Delegations — the globe showcase */}
          <article className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-ink text-white lg:col-span-7 lg:row-span-2">
            <div
              className="absolute inset-0 -z-0"
              style={{ background: "radial-gradient(120% 90% at 70% 10%, rgba(237,32,36,0.18), transparent 55%), #0f0e0e" }}
            />
            <Globe className="pointer-events-none absolute right-[-8%] top-1/2 z-0 h-[115%] w-[75%] -translate-y-1/2 opacity-95" />
            <div className="relative z-10 p-7 sm:p-9">
              <p className="t-eyebrow text-red-soft">Flagship</p>
            </div>
            <div className="relative z-10 max-w-md p-7 sm:p-9 [text-shadow:0_2px_18px_rgba(0,0,0,0.75)]">
              <h3 className="font-[family-name:var(--font-heading)] text-[28px] font-bold leading-tight text-white sm:text-[32px]">{featured.name}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/90">{featured.shortDesc}</p>
              <Link
                href={`/services/${featured.slug}/`}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-[12px] bg-red px-5 py-3 text-[14px] font-semibold text-white shadow-cta transition-transform hover:-translate-y-0.5"
              >
                Explore service <span aria-hidden>→</span>
              </Link>
            </div>
          </article>

          <Card s={rest[0]} className="lg:col-span-5" />
          <Card s={rest[1]} className="lg:col-span-5" />
        </div>

        {/* Remaining services */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(2).map((s) => (
            <Card key={s.slug} s={s} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/services/" withArrow>Explore All Services</Button>
        </div>
      </div>
    </section>
  );
}

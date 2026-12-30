import Link from "next/link";
import { Hero } from "@/sections/Hero/Hero";
import { SectionHeading } from "@/elements/SectionHeading";
import { ServiceCard } from "@/elements/ServiceCard";
import { Check } from "@/elements/icons";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { CtaBand } from "@/sections/common/CtaBand";
import { SERVICES, type ServiceContent } from "@/content/services";
import type { FaqItem } from "@/content/faqs";

function serviceFaqs(s: ServiceContent): FaqItem[] {
  return [
    { q: `What does ${s.name.toLowerCase()} involve?`, a: s.fullDesc, category: s.slug },
    { q: "Can we outsource only part of this?", a: "Yes. You can work with us across the full scope or for a single specialist element — we shape the engagement around what you actually need.", category: s.slug },
    { q: "How do we get started?", a: "Share a few details through the enquiry form below and we'll review your brief and come back to you about the next steps.", category: s.slug },
  ];
}

export function ServiceDetailTemplate({ service }: { service: ServiceContent }) {
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  return (
    <>
      <Hero
        eyebrow="Our Services"
        heading={service.name}
        subheading={service.heroSubheading}
        ctaHref="#enquiry"
        image={`/images/services/${service.slug}.jpg`}
        minimal
      />

      {/* Overview */}
      <section className="container-emlen py-18 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Overview" title="What this service entails." />
            <p className="t-lead mt-5">{service.fullDesc}</p>
          </div>
          {/* What's included */}
          <div className="rounded-[24px] border border-line bg-paper p-7">
            <p className="t-eyebrow mb-4">What&apos;s Included</p>
            <ul className="space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14.5px] text-slate">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How we help */}
      <section className="bg-paper py-18 sm:py-24">
        <div className="container-emlen">
          <SectionHeading eyebrow="How We Help" title="A clear path from brief to delivery." align="center" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            {service.process.map((p, i) => (
              <div key={p.title} className="rounded-[24px] border border-line bg-white p-6 shadow-card">
                <span className="font-[family-name:var(--font-heading)] text-[14px] font-bold text-red">0{i + 1}</span>
                <h3 className="mt-2 t-h3">{p.title}</h3>
                <p className="mt-2 text-[14px] text-mute">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="container-emlen py-18 sm:py-24">
        <SectionHeading eyebrow="Related Services" title="You might also need…" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
        <div className="mt-8">
          <Link href="/services/" className="inline-flex items-center gap-1 text-[14px] font-semibold text-red">View all services →</Link>
        </div>
      </section>

      <FAQ items={serviceFaqs(service)} eyebrow="FAQ" title={`${service.name} — questions`} />
      <Enquiry sourcePage={`/services/${service.slug}/`} serviceSlug={service.slug} />
      <CtaBand />
    </>
  );
}

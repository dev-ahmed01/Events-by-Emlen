import { Hero } from "@/sections/Hero/Hero";
import { SectionHeading } from "@/elements/SectionHeading";
import { Approach } from "@/sections/Approach/Approach";
import { Benefits } from "@/sections/Benefits/Benefits";
import { CtaBand } from "@/sections/common/CtaBand";

const BELIEFS = [
  { title: "Start with the objective", body: "Every event should earn its place. We begin with what the business is trying to achieve, then design around it." },
  { title: "Plan for the audience", body: "Logistics matter, but people matter more. We keep the attendee experience at the centre of planning." },
  { title: "Own the delivery", body: "We take responsibility for the detail, so the day runs to plan and your team can be present." },
];

export function AboutTemplate() {
  return (
    <>
      <Hero
        eyebrow="About Events by Emlen"
        heading="Built for businesses that want their events handled properly."
        subheading="We are an outsourced corporate events partner, helping UK businesses plan, promote and deliver professional events without the overhead of an internal team."
        minimal
      />

      <section className="container-emlen py-18 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="Who We Are" title="Your events team, on demand." />
          <div className="space-y-4 text-[15px] leading-relaxed text-slate">
            <p>Events by Emlen helps businesses outsource their professional events rather than coordinating everything internally. From CXO meet-ups and networking events to award shows, business launches and international delegations, we act as a dedicated external events partner.</p>
            <p>We are a new company, part of the Emlen family of business services. That means we bring a modern, considered approach — and we are honest about where we are. We don&apos;t claim a long back-catalogue of events; we focus on doing the work in front of us properly.</p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-18 sm:py-24">
        <div className="container-emlen">
          <SectionHeading eyebrow="What We Believe" title="A simple approach to professional events." align="center" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            {BELIEFS.map((b) => (
              <div key={b.title} className="rounded-[24px] border border-line bg-white p-6 shadow-card">
                <h3 className="t-h3">{b.title}</h3>
                <p className="mt-2 text-[14px] text-mute">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Approach />
      <Benefits />
      <CtaBand title="Let's talk about your next event." />
    </>
  );
}

import { Button } from "@/elements/Button";

/**
 * WE "Benefits" design. A calm two-column section that mirrors Workspace by
 * Emlen's "Why us" block: heading, intro and a CTA on the left, and a column
 * of clean cards on the right — each a white rounded card with a pink-squared
 * red plus icon, a bold title and a one-line note. Static, no animation, which
 * is exactly how WE renders it. One component, used on the home page and every
 * service page.
 */
const BENEFITS = [
  {
    title: "Events built around your goals",
    description: "Every brief is shaped around your audience, format and the results you have in mind.",
  },
  {
    title: "One team, idea to delivery",
    description: "A single point of coordination for the people, suppliers and production behind your event.",
  },
  {
    title: "Flexible support, at every stage",
    description: "Bring us in to run a complete event or to own an individual part of the process.",
  },
  {
    title: "Clarity from the first conversation",
    description: "Scope, timelines and responsibilities are clear before any delivery begins.",
  },
] as const;

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function WhyDifferent({ eyebrow = "Benefits" }: { eyebrow?: string } = {}) {
  return (
    <section id="why-different" className="ee-bn-section bg-[#fffaf7] py-20 sm:py-24">
      <div className="container-emlen">
        <div className="ee-bn-grid">
          <div className="ee-bn-copy">
            <p className="t-eyebrow ee-bn-kicker">{eyebrow}</p>
            <h2 className="ee-bn-h2">
              Built around your business. <span className="text-red">Delivered with care.</span>
            </h2>
            <p className="ee-bn-intro">
              A coordinated team to make the work behind your event easier — from defining the brief to taking care of the details.
            </p>
            <Button href="/contact/" withArrow className="rounded-full">Discuss Your Event</Button>
          </div>

          <div className="ee-bn-cards">
            {BENEFITS.map((benefit) => (
              <article key={benefit.title} className="ee-bn-card">
                <span className="ee-bn-ico"><PlusIcon /></span>
                <h3 className="ee-bn-ct">{benefit.title}</h3>
                <p className="ee-bn-cp">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

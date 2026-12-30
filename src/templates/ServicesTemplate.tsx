import { Hero } from "@/sections/Hero/Hero";
import { Solutions } from "@/sections/Solutions/Solutions";
import { OurPresence } from "@/sections/OurPresence/OurPresence";
import { Approach } from "@/sections/Approach/Approach";
import { WhyDifferent } from "@/sections/WhyDifferent/WhyDifferent";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { FAQS } from "@/content/faqs";

/**
 * All Services uses the same shared sections and design tokens as the homepage.
 * Do not create separate visual copies: edits to these components should stay
 * consistent across Home and All Services.
 */
export function ServicesTemplate() {
  const faqs = FAQS.filter((item) => item.category === "home");

  return (
    <>
      {/* 01 — Hero: same photography and type treatment as the homepage. */}
      <Hero
        eyebrow="Our Services"
        heading="Corporate event solutions, built around your business."
        subheading="From CXO meet-ups and business launches to award shows and international delegations, we help businesses plan, coordinate and deliver professional events."
        image="/images/hero.webp"
        ctaHref="/contact/"
        ctaLabel="Discuss Your Event"
        align="center"
        showSecondary={false}
        minimal
      />

      {/* 02 — Six confirmed service cards: canonical service content, photo-grid design. */}
      <Solutions eyebrow="Our Services" showAllCta={false} />

      {/* 03 — Reuse the seven-country highlighted map and red country pins. */}
      <OurPresence />

      {/* 04 — Reuse the Discover → Plan → Deliver staircase animation. */}
      <Approach />

      {/* 05 — Reuse the WE-style pinned scroll-stacking benefits as Why Us. */}
      <WhyDifferent eyebrow="Why Us" />

      {/* Trust and enquiry form are shared with Home. */}
      <Enquiry sourcePage="/services/" />

      {/* FAQ — reuse the WE-style two-column accordion. */}
      <FAQ
        items={faqs}
        title="Before you decide."
        lead="Answers to the practical questions that matter when choosing an outsourced corporate events partner."
      />
    </>
  );
}

import { Hero } from "@/sections/Hero/Hero";
import { HeroHighlights } from "@/sections/Hero/HeroHighlights";
import { ClientMarquee } from "@/sections/ClientMarquee/ClientMarquee";
import { Solutions } from "@/sections/Solutions/Solutions";
import { OurPresence } from "@/sections/OurPresence/OurPresence";
import { Approach } from "@/sections/Approach/Approach";
import { LeadMagnet } from "@/sections/LeadMagnet/LeadMagnet";
import { Benefits } from "@/sections/Benefits/Benefits";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { FAQS } from "@/content/faqs";

export function HomeTemplate() {
  const homeFaqs = FAQS.filter((f) => f.category === "home");
  return (
    <>
      <Hero
        heading="Your events team, without the overhead."
        subheading="From conferences and workshops to speaker-led sessions and professional networking events, we help businesses plan, promote and deliver events that bring people together."
      />
      <HeroHighlights />
      <ClientMarquee />
      <Solutions />
      <OurPresence />
      <Approach />
      <LeadMagnet />
      <Benefits />
      <Enquiry sourcePage="/" />
      <FAQ items={homeFaqs} lead="Common questions about working with an outsourced corporate events partner." />
    </>
  );
}

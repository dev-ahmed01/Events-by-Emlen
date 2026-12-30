import { HomeHero } from "@/sections/Hero/HomeHero";
import { ClientMarquee } from "@/sections/ClientMarquee/ClientMarquee";
import { Solutions } from "@/sections/Solutions/Solutions";
import { OurPresence } from "@/sections/OurPresence/OurPresence";
import { Approach } from "@/sections/Approach/Approach";
import { WhyDifferent } from "@/sections/WhyDifferent/WhyDifferent";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { FAQS } from "@/content/faqs";

export function HomeTemplate() {
  const homeFaqs = FAQS.filter((f) => f.category === "home");
  return (
    <>
      <HomeHero />
      <ClientMarquee />
      <Solutions />
      <OurPresence />
      <Approach />
      <WhyDifferent />
      <Enquiry sourcePage="/" />
      <FAQ
        items={homeFaqs}
        eyebrow="Good to know"
        title="Before you decide."
        lead="Answers to the practical questions that matter when choosing an outsourced corporate events partner."
      />
    </>
  );
}

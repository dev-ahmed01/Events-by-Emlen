import { AboutHero } from "@/sections/About/AboutHero";
import { AboutStory } from "@/sections/About/AboutStory";
import { AboutPrinciples } from "@/sections/About/AboutPrinciples";
import { AboutFounder } from "@/sections/About/AboutFounder";
import { ClientMarquee } from "@/sections/ClientMarquee/ClientMarquee";
import { OurPresence } from "@/sections/OurPresence/OurPresence";
import { Approach } from "@/sections/Approach/Approach";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { FAQS } from "@/content/faqs";

/** About is assembled from discrete sections and shared approved UI components. */
export function AboutTemplate(){
  return (
    <>
      <AboutHero />
      <ClientMarquee />
      <AboutStory />
      <AboutPrinciples />
      <AboutFounder />
      <OurPresence />
      <Approach />
      <Enquiry sourcePage="/about/" />
      <FAQ items={FAQS.filter(item=>item.category==="about")}
        title="Before you decide."
        lead="A few useful answers about working with Events by Emlen as your outsourced event partner." />
    </>
  );
}

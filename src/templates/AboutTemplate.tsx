import { AboutHero } from "@/sections/About/AboutHero";
import { AboutPillars } from "@/sections/About/AboutPillars";
import { AboutCapabilities } from "@/sections/About/AboutCapabilities";
import { ClientMarquee } from "@/sections/ClientMarquee/ClientMarquee";
import { Solutions } from "@/sections/Solutions/Solutions";
import { Enquiry } from "@/sections/Enquiry/Enquiry";
import { FAQ } from "@/sections/FAQ/FAQ";
import { FAQS } from "@/content/faqs";

/**
 * About: hero → who-we-are claim cards → what we handle (highlights) →
 * our clients → our services → founder note + the shared enquiry form.
 */
export function AboutTemplate(){
  return (
    <>
      <AboutHero />
      <AboutPillars />
      <AboutCapabilities />
      <ClientMarquee />
      <Solutions />
      <Enquiry sourcePage="/about/" />
      <FAQ items={FAQS.filter(item=>item.category==="about")}
        title="Before you decide."
        lead="A few useful answers about working with Events by Emlen as your outsourced event partner." />
    </>
  );
}

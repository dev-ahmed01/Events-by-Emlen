import { HomeHero } from "@/sections/Hero/HomeHero";
import { ClientMarquee } from "@/sections/ClientMarquee/ClientMarquee";
import { Solutions } from "@/sections/Solutions/Solutions";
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
      <HomeHero />
      <ClientMarquee />
      <Solutions />
      <Approach />
      <LeadMagnet />
      <Benefits />
      <Enquiry sourcePage="/" />
      <FAQ items={homeFaqs} lead="Common questions about working with an outsourced corporate events partner." />
    </>
  );
}

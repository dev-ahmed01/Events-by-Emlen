import { ServicesTemplate } from "@/templates/ServicesTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Corporate Event Services",
  description: "Seven corporate event solutions — from end-to-end management to conferences, workshops, speakers, marketing, networking and on-site delivery.",
  path: "/services/",
});

export default function ServicesPage() { return <ServicesTemplate />; }

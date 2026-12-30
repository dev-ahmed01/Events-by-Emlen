import { ServicesTemplate } from "@/templates/ServicesTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Corporate Event Services",
  description: "Explore six corporate event services: CXO meet-ups, business networking, business launches, international tours and delegations, award shows, and venue and hotel booking.",
  path: "/services/",
});

export default function ServicesPage() { return <ServicesTemplate />; }

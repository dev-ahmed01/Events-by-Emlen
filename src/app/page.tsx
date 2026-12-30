import { HomeTemplate } from "@/templates/HomeTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Events by Emlen — Your events team, without the overhead",
  description:
    "Outsource your corporate events to Events by Emlen. We help UK businesses plan, promote and deliver conferences, workshops, speaker sessions and networking events.",
  path: "/",
});

export default function HomePage() {
  return <HomeTemplate />;
}

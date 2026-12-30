import { UpcomingEventsTemplate } from "@/templates/UpcomingEventsTemplate";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300; // re-read published events from the DB every 5 minutes

export const metadata = pageMeta({
  title: "Upcoming Events",
  description: "Explore upcoming professional events, workshops and business experiences from Events by Emlen.",
  path: "/upcoming-events/",
});

export default function UpcomingEventsPage() { return <UpcomingEventsTemplate />; }

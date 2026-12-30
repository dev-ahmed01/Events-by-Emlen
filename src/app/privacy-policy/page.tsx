import { LegalTemplate } from "@/templates/LegalTemplate";
import { PRIVACY } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Events by Emlen handles personal data collected through this website.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() { return <LegalTemplate doc={PRIVACY} />; }

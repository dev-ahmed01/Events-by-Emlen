import { LegalTemplate } from "@/templates/LegalTemplate";
import { TERMS } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description: "The terms governing use of the Events by Emlen website.",
  path: "/terms-and-conditions/",
});

export default function TermsPage() { return <LegalTemplate doc={TERMS} />; }

import { ContactTemplate } from "@/templates/ContactTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Events by Emlen",
  description: "Tell us about your corporate event. We'll review your brief and explore the next steps.",
  path: "/contact/",
});

export default function ContactPage() { return <ContactTemplate />; }

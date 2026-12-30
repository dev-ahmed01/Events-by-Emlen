import { LegalDirectoryTemplate } from "@/templates/LegalDirectoryTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata=pageMeta({
  title:"Terms & Policies",
  description:"Explore the privacy, website, booking, cancellation, cookie and accessibility policies for Events by Emlen.",
  path:"/legal/",
});

export default function LegalDirectoryPage() {
  return <LegalDirectoryTemplate />;
}

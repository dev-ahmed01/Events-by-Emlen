import { LegalDirectoryTemplate } from "@/templates/LegalDirectoryTemplate";
import { pageMeta } from "@/lib/seo";
import { LEGAL_PUBLICATION_APPROVED } from "@/content/legal";

export const metadata={
  ...pageMeta({
    title:"Terms & Policies",
    description:"Explore the privacy, website, booking, cancellation, cookie and accessibility policies for Events by Emlen.",
    path:"/legal/",
  }),
  robots: {index:LEGAL_PUBLICATION_APPROVED, follow:true},
};

export default function LegalDirectoryPage() {
  return <LegalDirectoryTemplate />;
}

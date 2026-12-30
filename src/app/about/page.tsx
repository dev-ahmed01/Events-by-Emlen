import { AboutTemplate } from "@/templates/AboutTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Events by Emlen",
  description: "Events by Emlen is an outsourced corporate events partner helping UK businesses plan, promote and deliver professional events.",
  path: "/about/",
});

export default function AboutPage() { return <AboutTemplate />; }

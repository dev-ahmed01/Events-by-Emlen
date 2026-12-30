import { AboutTemplate } from "@/templates/AboutTemplate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us — Corporate Events Partner",
  description: "Meet Events by Emlen, a UK-based outsourced corporate events partner focused on business goals, thoughtful planning, guest experience and coordinated delivery.",
  path: "/about/",
});

export default function AboutPage(){return <AboutTemplate/>;}

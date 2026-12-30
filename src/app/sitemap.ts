import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || SITE.domain).replace(/\/$/, "");
  const now = new Date();
  const routes = ["/", "/about/", "/contact/", "/services/", "/upcoming-events/", "/privacy-policy/", "/terms-and-conditions/"];
  const staticEntries = routes.map((r) => ({ url: `${base}${r}`, lastModified: now, changeFrequency: "monthly" as const, priority: r === "/" ? 1 : 0.7 }));
  const serviceEntries = SERVICES.map((s) => ({ url: `${base}/services/${s.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 }));
  return [...staticEntries, ...serviceEntries];
}

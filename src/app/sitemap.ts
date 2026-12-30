import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { LEGAL_DOCUMENTS, LEGAL_PUBLICATION_APPROVED } from "@/content/legal";
import { SITE } from "@/content/site";

export default function sitemap():MetadataRoute.Sitemap {
  const base=(process.env.NEXT_PUBLIC_SITE_URL||SITE.domain).replace(/\/$/,"");
  const now=new Date();
  const main=["/","/about/","/contact/","/services/","/upcoming-events/","/legal/"];
  const pages=main.map(path=>({url:`${base}${path}`,lastModified:now,changeFrequency:"monthly" as const,priority:path==="/"?1:0.7}));
  const services=SERVICES.map(s=>({url:`${base}/services/${s.slug}/`,lastModified:now,changeFrequency:"monthly" as const,priority:0.8}));
  const legal=LEGAL_PUBLICATION_APPROVED ? LEGAL_DOCUMENTS.map(doc=>({url:`${base}/legal/${doc.slug}/`,lastModified:now,changeFrequency:"yearly" as const,priority:0.4})) : [];
  return [...pages.filter(page=>LEGAL_PUBLICATION_APPROVED||!page.url.endsWith("/legal/")),...services,...legal];
}

import type { Metadata } from "next";
import { SITE } from "@/content/site";

const base = process.env.NEXT_PUBLIC_SITE_URL || SITE.domain;

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const url = `${base.replace(/\/$/, "")}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.brandName,
      locale: "en_GB",
      type: "website",
      images: opts.ogImage ? [{ url: opts.ogImage }] : undefined,
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/templates/ServiceDetailTemplate";
import { SERVICES, getService } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({ title: service.seoTitle, description: service.seoDesc, path: `/services/${slug}/` });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

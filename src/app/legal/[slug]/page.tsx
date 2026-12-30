import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LegalTemplate } from "@/templates/LegalTemplate";
import { LEGAL_DOCUMENTS, LEGAL_PUBLICATION_APPROVED } from "@/content/legal";
import { getLegalPage } from "@/modules/legal/function";
import { pageMeta } from "@/lib/seo";

type PageProps={params:Promise<{slug:string}>};

export function generateStaticParams() {
  return LEGAL_DOCUMENTS.map(doc=>({slug:doc.slug}));
}

export async function generateMetadata({params}:PageProps):Promise<Metadata> {
  const {slug}=await params;
  const doc=getLegalPage(slug);
  if (!doc) return {title:"Policy not found"};
  return {...pageMeta({title:doc.title,description:doc.description,path:`/legal/${doc.slug}/`}),robots:{index:LEGAL_PUBLICATION_APPROVED,follow:true}};
}

export default async function LegalPolicyPage({params}:PageProps) {
  const {slug}=await params;
  const doc=getLegalPage(slug);
  if(!doc) notFound();
  return <LegalTemplate doc={doc}/>;
}

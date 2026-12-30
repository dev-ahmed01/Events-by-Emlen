/** WE-style legal module: content registry + shared page template.
 * Keep policy copy separate from page layout; no unreviewed DB writes.
 */
import { LEGAL_DOCUMENTS, getLegalDocument } from "@/content/legal";
export const LEGAL_MODULE = {
  key: "legal",
  basePath: "/legal/",
  template: "LegalTemplate",
  directoryTemplate: "LegalDirectoryTemplate",
  documents: LEGAL_DOCUMENTS,
} as const;
export const getLegalPage = getLegalDocument;
export function getLegalDirectory() {
  return LEGAL_DOCUMENTS.map(doc=>({
    title:doc.title,
    description:doc.description,
    icon:doc.icon,
    slug:doc.slug,
    href:`/legal/${doc.slug}/`,
  }));
}

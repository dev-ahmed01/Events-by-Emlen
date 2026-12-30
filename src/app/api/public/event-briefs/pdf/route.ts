import { briefToPdf } from "@/lib/pdf";
import type { GeneratedBrief } from "@/modules/event-briefs/generate";

export const runtime = "nodejs";

// Streams a PDF built from a generated brief payload (POST body — no PII in the URL).
export async function POST(req: Request) {
  let body: { brief?: GeneratedBrief };
  try { body = await req.json(); } catch { return new Response("Invalid request", { status: 400 }); }
  const brief = body.brief;
  if (!brief || !brief.reference || !Array.isArray(brief.sections)) {
    return new Response("Invalid brief", { status: 422 });
  }
  const bytes = await briefToPdf(brief);
  return new Response(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${brief.reference}-event-brief.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}

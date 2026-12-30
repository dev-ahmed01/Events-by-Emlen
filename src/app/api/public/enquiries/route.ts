import { NextResponse } from "next/server";
import { enquirySchema } from "@/modules/enquiries/schema";
import { createEnquiry, DatabaseUnavailable } from "@/modules/enquiries/service";
import { rateLimit, clientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const { ok } = rateLimit(`enquiry:${ip}`);
  if (!ok) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ message: "Invalid request." }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) { const k = String(i.path[0]); if (!fieldErrors[k]) fieldErrors[k] = i.message; }
    return NextResponse.json({ message: "Please check the form.", fieldErrors }, { status: 422 });
  }

  // Honeypot: silently accept but do nothing if filled.
  if (parsed.data.website) return NextResponse.json({ reference: "ENQ-OK" }, { status: 200 });

  try {
    const { reference } = await createEnquiry(parsed.data);
    return NextResponse.json({ reference }, { status: 201 });
  } catch (e) {
    if (e instanceof DatabaseUnavailable) {
      return NextResponse.json({ message: "We can't save your enquiry right now. Please try again shortly or email us directly." }, { status: 503 });
    }
    return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
  }
}

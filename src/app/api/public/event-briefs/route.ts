import { NextResponse } from "next/server";
import { briefSchema } from "@/modules/event-briefs/schema";
import { createBrief } from "@/modules/event-briefs/service";
import { rateLimit, clientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const { ok } = rateLimit(`brief:${ip}`);
  if (!ok) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ message: "Invalid request." }, { status: 400 }); }

  const parsed = briefSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) { const k = String(i.path[0]); if (!fieldErrors[k]) fieldErrors[k] = i.message; }
    return NextResponse.json({ message: "Please check the form.", fieldErrors }, { status: 422 });
  }
  if (parsed.data.website) return NextResponse.json({ message: "Invalid request." }, { status: 400 });

  try {
    const { reference, brief } = await createBrief(parsed.data);
    return NextResponse.json({ reference, brief }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "We couldn't generate your brief. Please try again." }, { status: 500 });
  }
}

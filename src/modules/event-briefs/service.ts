import { prisma, hasDatabase } from "@/lib/db";
import { makeReference } from "@/lib/utils";
import { generateBrief, type GeneratedBrief } from "./generate";
import type { BriefInput } from "./schema";

const FORMAT_MAP: Record<string, "IN_PERSON" | "VIRTUAL" | "HYBRID"> = {
  "In-person": "IN_PERSON",
  Virtual: "VIRTUAL",
  Hybrid: "HYBRID",
};

export async function createBrief(input: BriefInput): Promise<{ reference: string; brief: GeneratedBrief }> {
  const reference = makeReference("BRIEF");
  const brief = generateBrief(input, reference);

  // Persist best-effort. The generated brief is still returned even if no DB,
  // so the visitor can always download their document.
  if (hasDatabase()) {
    try {
      await prisma.eventBrief.create({
        data: {
          reference,
          objective: input.objective,
          audience: input.audienceSize || "to be confirmed",
          format: FORMAT_MAP[input.format] ?? "IN_PERSON",
          timeframe: input.timeframe || null,
          location: input.location || null,
          attendees: input.audienceSize || null,
          services: input.support,
          generated: brief as unknown as object,
        },
      });
    } catch {
      // swallow — do not block the user's download on a storage error
    }
  }

  return { reference, brief };
}

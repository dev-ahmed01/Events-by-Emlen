import { prisma, hasDatabase } from "@/lib/db";
import { makeReference } from "@/lib/utils";
import { sendNotification, mailConfigured } from "@/lib/mail";
import type { EnquiryInput } from "./schema";

export class DatabaseUnavailable extends Error {}

export async function createEnquiry(input: EnquiryInput): Promise<{ reference: string }> {
  if (!hasDatabase()) throw new DatabaseUnavailable("No database configured");

  const reference = makeReference("ENQ");

  let enquiryId: string;
  try {
    const svc = input.serviceSlug
      ? await prisma.service.findUnique({ where: { slug: input.serviceSlug }, select: { id: true } }).catch(() => null)
      : null;

    const created = await prisma.enquiry.create({
      data: {
        reference,
        name: input.name,
        company: input.company,
        workEmail: input.workEmail,
        phone: input.phone || null,
        eventType: input.eventType,
        supportNeeded: input.services || null,
        eventDate: input.eventDate || null,
        location: input.location || null,
        attendees: input.attendees || null,
        budgetRange: input.budgetRange || null,
        description: input.description,
        sourcePage: input.sourcePage || null,
        serviceId: svc?.id ?? null,
        utm: input.utm ?? {},
        marketingOptIn: Boolean(input.marketingOptIn),
      },
      select: { id: true },
    });
    enquiryId = created.id;
  } catch (e) {
    throw new DatabaseUnavailable(e instanceof Error ? e.message : "db error");
  }

  // Best-effort notification; record failure for retry rather than losing the lead.
  if (mailConfigured()) {
    const text = [
      `New event enquiry — ${reference}`,
      `Name: ${input.name}`,
      `Company: ${input.company}`,
      `Email: ${input.workEmail}`,
      `Event type: ${input.eventType}`,
      input.eventDate ? `Timeframe: ${input.eventDate}` : "",
      input.attendees ? `Attendees: ${input.attendees}` : "",
      input.location ? `Location: ${input.location}` : "",
      input.budgetRange ? `Budget: ${input.budgetRange}` : "",
      "",
      input.description,
    ].filter(Boolean).join("\n");
    const result = await sendNotification(`New event enquiry — ${reference}`, text);
    if (!result.sent) {
      await prisma.enquiry.update({ where: { id: enquiryId }, data: { notifyError: result.error ?? "unknown" } }).catch(() => {});
    }
  }

  return { reference };
}

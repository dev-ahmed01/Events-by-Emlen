import { z } from "zod";

export const EVENT_TYPES = [
  "Conference / Summit",
  "Workshop / Masterclass",
  "Speaker / Panel Event",
  "Networking / Roundtable",
  "Event Marketing Support",
  "Full Event Management",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().min(1, "Please enter your company name").max(160),
  workEmail: z.string().trim().email("Please enter a valid work email").max(200),
  eventType: z.enum(EVENT_TYPES, { message: "Please choose an event type" }),
  description: z.string().trim().min(10, "Please tell us a little about your event").max(4000),
  // optional
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  eventDate: z.string().trim().max(120).optional().or(z.literal("")),
  attendees: z.string().trim().max(80).optional().or(z.literal("")),
  location: z.string().trim().max(160).optional().or(z.literal("")),
  services: z.string().trim().max(200).optional().or(z.literal("")),
  budgetRange: z.string().trim().max(80).optional().or(z.literal("")),
  marketingOptIn: z.boolean().default(false),
  sourcePage: z.string().trim().max(200).optional().or(z.literal("")),
  serviceSlug: z.string().trim().max(80).optional().or(z.literal("")),
  utm: z.record(z.string(), z.string()).optional(),
  // honeypot — must be empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

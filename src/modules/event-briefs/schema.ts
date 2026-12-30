import { z } from "zod";

export const BRIEF_EVENT_TYPES = [
  "CXO Meet-up",
  "Business Networking Event",
  "Business Launch Event",
  "International Tour / Delegation",
  "Award Show",
  "Venue & Hotel Booking",
  "Not decided yet",
] as const;

export const BRIEF_FORMATS = ["In-person", "Virtual", "Hybrid", "Not decided yet"] as const;

export const briefSchema = z.object({
  // Step 1 — Your Event
  eventType: z.enum(BRIEF_EVENT_TYPES, { message: "Please choose what you're planning" }),
  objective: z.string().trim().min(3, "Please describe your main objective").max(500),
  format: z.enum(BRIEF_FORMATS, { message: "Please choose a format" }),
  // Step 2 — Your Requirements
  location: z.string().trim().max(160).optional().or(z.literal("")),
  audienceSize: z.string().trim().max(80).optional().or(z.literal("")),
  timeframe: z.string().trim().max(120).optional().or(z.literal("")),
  support: z.array(z.string().max(80)).max(12).default([]),
  // Step 3 — Receive Your Brief
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().min(1, "Please enter your company").max(160),
  workEmail: z.string().trim().email("Please enter a valid work email").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  marketingOptIn: z.boolean().default(false),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export type BriefInput = z.infer<typeof briefSchema>;

export const SUPPORT_OPTIONS = [
  "Guest-list curation",
  "Venue & hotel sourcing",
  "Production & staging",
  "Travel & logistics",
  "Marketing & invitations",
  "On-the-day delivery",
] as const;

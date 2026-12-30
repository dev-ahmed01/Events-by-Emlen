import type { BriefInput } from "./schema";

export type GeneratedBrief = {
  title: string;
  reference: string;
  preparedFor: string;
  date: string;
  sections: { heading: string; body: string[] }[];
  disclaimer: string;
};

const notDecided = (v?: string) => !v || v.trim() === "" || /not decided/i.test(v);

// Deterministic, template-based brief. No AI. All recommendations are preliminary.
export function generateBrief(input: BriefInput, reference: string): GeneratedBrief {
  const audience = notDecided(input.audienceSize) ? "to be confirmed" : input.audienceSize!;
  const location = notDecided(input.location) ? "to be confirmed" : input.location!;
  const timeframe = notDecided(input.timeframe) ? "to be confirmed" : input.timeframe!;
  const format = notDecided(input.format) ? "to be confirmed" : input.format;
  const type = notDecided(input.eventType) ? "corporate event" : input.eventType;
  const support = input.support.length ? input.support : ["Planning & logistics"];

  const promo =
    format === "Virtual"
      ? "For a virtual format, prioritise a clear registration page, calendar reminders and a simple joining experience."
      : format === "Hybrid"
        ? "For a hybrid format, plan separate journeys for in-person and online attendees, with promotion tuned to each."
        : "For an in-person format, plan early invitations, a clear registration route and reminder communications to protect attendance.";

  return {
    title: "Corporate Event Brief",
    reference,
    preparedFor: `${input.name}, ${input.company}`,
    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    sections: [
      { heading: "Event overview", body: [`A ${String(type).toLowerCase()} planned by ${input.company}.`, `Intended format: ${format}. Proposed location: ${location}. Proposed timeframe: ${timeframe}.`] },
      { heading: "Main business objective", body: [input.objective] },
      { heading: "Intended audience", body: [`Expected audience: ${audience}.`, "Defining the audience precisely will shape the format, venue and promotion plan."] },
      { heading: "Event format", body: [`${format}.`, "The format should follow the objective and the audience you most want in the room."] },
      { heading: "Key requirements", body: support.map((s) => `• ${s}`) },
      {
        heading: "Preliminary planning considerations",
        body: [
          "Confirm the objective and the single most important outcome for the event.",
          "Set an outline date and a realistic lead time for planning and promotion.",
          "Agree a budget framework so scope and suppliers can be shaped around it.",
        ],
      },
      { heading: "Audience-promotion considerations", body: [promo, "Decide early how you will measure a successful turnout."] },
      {
        heading: "Suggested next steps",
        body: [
          "Share this brief with your team to align on objectives and scope.",
          "Send the brief to Events by Emlen to explore how we could support delivery.",
          "Arrange a short discovery conversation to turn this into a working plan.",
        ],
      },
    ],
    disclaimer:
      "This is a preliminary starting brief generated from the details you provided. It is not a completed event plan and does not confirm any speakers, suppliers, venues, prices or bookings.",
  };
}

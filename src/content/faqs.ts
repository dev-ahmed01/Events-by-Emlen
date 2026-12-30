// FAQ content per spec section 18. Category "home" shown on homepage.

export type FaqItem = { q: string; a: string; category: string };

export const FAQS: FaqItem[] = [
  {
    q: "What types of corporate events do you manage?",
    a: "We support conferences and summits, workshops and masterclasses, speaker-led and panel sessions, networking events and executive roundtables, and the marketing and delivery around them. If your event is professional and business-focused, it is likely something we can help with.",
    category: "home",
  },
  {
    q: "Can Events by Emlen manage the entire event?",
    a: "Yes. We can act as your outsourced events team across the full event, from concept and planning through to on-the-day delivery and handover. We can also take on a defined part of the event if that is all you need.",
    category: "home",
  },
  {
    q: "Can you help promote an event and attract attendees?",
    a: "Event communications, promotion and attendee outreach can form part of the agreed scope. We help plan the promotion, set up registration and run targeted outreach so the right people know about your event.",
    category: "home",
  },
  {
    q: "Do you arrange speakers and workshop facilitators?",
    a: "We coordinate speakers and facilitators as part of an engagement — shaping the session, briefing them and managing them on the day. We do not claim access to specific named personalities unless that has been confirmed for your event.",
    category: "home",
  },
  {
    q: "Can we outsource only one part of our event?",
    a: "Yes. Many clients work with us on a single element — for example speaker coordination, registration and promotion, or on-site delivery — rather than the whole event. We scope the engagement around what you actually need.",
    category: "home",
  },
  {
    q: "How early should we contact you?",
    a: "Earlier is better, because it gives more room to plan well. That said, feasibility depends on the brief, the date and the scope, so it is always worth getting in touch to talk it through.",
    category: "home",
  },
  {
    q: "How do we get started?",
    a: "Tell us what you are planning using the event enquiry form. We will review your brief and come back to you to explore the next steps.",
    category: "home",
  },
];

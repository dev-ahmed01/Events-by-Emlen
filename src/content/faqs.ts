// FAQ content per spec section 18. Category "home" shown on homepage.

export type FaqItem = { q: string; a: string; category: string };

export const FAQS: FaqItem[] = [
  {
    q: "What types of corporate events do you manage?",
    a: "We support CXO meet-ups, business networking events, business launch events, international tours and delegations, corporate award shows, and venue and hotel booking. Each engagement is scoped around your business objectives.",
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
    q: "Can you coordinate venues, hotels and international delegations?",
    a: "Yes. We can help with venue sourcing, hotel arrangements, travel coordination and delegation logistics as part of the agreed event scope. Availability and supplier commitments are confirmed for each brief.",
    category: "home",
  },
  {
    q: "Can we outsource only one part of our event?",
    a: "Yes. You can work with us on a single element — for example venue and hotel booking, guest coordination or on-site event delivery — rather than the whole event. We scope the engagement around what you actually need.",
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
  {
    q: "What does an outsourced events partner do?",
    a: "We join your planning process as an external events team, bringing together the people, programme, suppliers and operational details for the scope you agree with us.",
    category: "about",
  },
  {
    q: "Can you work alongside our internal marketing or leadership team?",
    a: "Yes. We can coordinate with your team and take responsibility for clearly defined parts of an event, including planning, attendee communications, production or on-the-day support.",
    category: "about",
  },
  {
    q: "Do you support both small gatherings and larger corporate events?",
    a: "We can discuss executive meet-ups, networking events, business launches, award shows and international delegations. The right format and delivery scope depend on the brief.",
    category: "about",
  },
  {
    q: "Where does Events by Emlen have a presence?",
    a: "Our stated presence covers the United Kingdom, France, Belgium, the Netherlands, India, Saudi Arabia and Canada. Delivery arrangements are confirmed for each event and location.",
    category: "about",
  },
  {
    q: "How do we begin working together?",
    a: "Send us an outline of the event and what you would like to achieve. We will review your brief, discuss the practical requirements and agree the proposed scope before work begins.",
    category: "about",
  },
];

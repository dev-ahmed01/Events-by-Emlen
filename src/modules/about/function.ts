/**
 * About-page content module.
 * Keep company claims here so content and presentation remain separate.
 * No event counts, client results or founder quotations are invented.
 */
export const ABOUT_PAGE = {
  hero: {
    lead: "Business events,",
    accent: "without the complexity.",
    description: "We help businesses bring the right people together by taking care of the planning, promotion and delivery behind professional events.",
    image: "/images/services/cxo-meetups.webp",
    imageAlt: "Senior business leaders in a focused professional roundtable meeting",
  },
  pillars: {
    eyebrow: "WHO WE ARE",
    lead: "An events partner",
    accent: "built around your business.",
    cards: [
      {
        stat: "10+ years",
        title: "Group experience",
        body: "Our team brings more than a decade of combined experience across corporate events, hospitality and delegate programmes — bringing planning, promotion and delivery together under one roof.",
      },
      {
        stat: "7 countries",
        title: "Where we operate",
        body: "We support events across the United Kingdom, France, Belgium, the Netherlands, India, Saudi Arabia and Canada, so the right people can be brought together wherever your business needs them.",
      },
      {
        stat: "End to end",
        title: "Managed for you",
        body: "From the first brief to the final guest, we take responsibility for strategy, suppliers, logistics and on-the-day delivery — giving your team a single, accountable point of contact.",
      },
    ],
  },
  introduction: {
    eyebrow: "WHO WE ARE",
    lead: "Your business has the idea.",
    accent: "We bring it together.",
    paragraphs: [],
    points: [
      {
        title: "Understand the brief",
        body: "We start with your business objectives, audience and the decisions that matter.",
        image: "/images/services/business-networking.webp",
        imageAlt: "Business attendees networking at an event",
        imagePosition: "54% center",
      },
      {
        title: "Build the right plan",
        body: "A practical programme with the right people, suppliers and responsibilities in place.",
        image: "/images/services/business-launch.jpg",
        imageAlt: "Professionals attending a corporate presentation",
        imagePosition: "center 48%",
      },
      {
        title: "Take care of the details",
        body: "From guest coordination to the event day, we keep the experience running smoothly.",
        image: "/images/hero.webp",
        imageAlt: "Corporate speaker presenting to a seated audience",
        imagePosition: "center 48%",
      },
    ],
  },
  principles: {
    eyebrow: "HOW WE HELP BUSINESSES",
    lead: "Practical support for",
    accent: "every business goal.",
    introduction: "Whether you have a single event to deliver or an entire programme to coordinate, our approach fits your objectives, your audience and your team.",
    cards: [
      {
        number: "01",
        title: "Your goals come first",
        description: "We begin with what your business needs the event to achieve, then build the plan around it.",
      },
      {
        number: "02",
        title: "The right people, connected",
        description: "We help you engage the guests, speakers and partners who matter to your business.",
      },
      {
        number: "03",
        title: "One coordinated partner",
        description: "We align suppliers, timelines and responsibilities so your team has one clear point of contact.",
      },
      {
        number: "04",
        title: "Support when you need it",
        description: "Use us for the full event or a specialist task, without adding another internal team.",
      },
    ],
  },
  founder: {
    eyebrow: "A NOTE FROM THE FOUNDER",
    lead: "The standard behind",
    accent: "every event.",
    name: "Amaan Mirza",
    role: "Founder, Emlen Global",
    image: "/images/founder.webp",
    body: "Events by Emlen is built around a simple promise: understand what your business needs, bring the right people together and take responsibility for the details. We believe an event should feel effortless for its hosts — and genuinely valuable for everyone attending.",
  },
} as const;

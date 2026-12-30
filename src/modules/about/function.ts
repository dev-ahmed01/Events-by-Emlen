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
    image: "/images/services/business-networking.webp",
    imageAlt: "Corporate guests networking and speaking together at a professional business event",
  },
  introduction: {
    eyebrow: "WHO WE ARE",
    lead: "Your business has the idea.",
    accent: "We bring it together.",
    paragraphs: [
      "Events by Emlen is an outsourced corporate events partner. We work with businesses that have an event to deliver but do not want to build a full in-house events team to make it happen.",
      "Whether it is an executive meet-up, a product launch, a business networking event, an award ceremony or an international delegation, we join the process at the stage where you need us. We help turn the brief into a coordinated plan, align suppliers and people, and support the delivery.",
    ],
    points: [
      {
        title: "Understand the brief",
        body: "We start with your business objectives, audience and the decisions that matter.",
        image: "/images/services/cxo-meetups.webp",
        imageAlt: "Business leaders discussing an event brief around a meeting table",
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
    eyebrow: "WHAT MATTERS TO US",
    lead: "The details change.",
    accent: "The principles don't.",
    introduction: "A conference, a private leadership dinner and an international business visit are different experiences. Our standards for how we work should stay the same.",
    cards: [
      {
        number: "01",
        title: "Business first",
        description: "We start with the reason for bringing people together, not a ready-made event package.",
      },
      {
        number: "02",
        title: "People at the centre",
        description: "From speakers to guests, we plan for the people whose experience determines the outcome.",
      },
      {
        number: "03",
        title: "Clear ownership",
        description: "A coordinated approach with straightforward communication, defined responsibilities and fewer loose ends.",
      },
      {
        number: "04",
        title: "Flexible by design",
        description: "Hand us the full event or a single specialist part. The scope should fit your business.",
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

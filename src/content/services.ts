// Canonical service content. Single source of truth for seed data + runtime defaults.
// Do not duplicate this per-page; templates read from here (or the DB override).

export type ServiceContent = {
  slug: string;
  name: string;
  menuLabel: string;
  menuGroup: "signature" | "global" | "support";
  shortDesc: string;
  heroSubheading: string;
  fullDesc: string;
  included: string[];
  process: { title: string; detail: string }[];
  seoTitle: string;
  seoDesc: string;
  order: number;
};

export const SERVICES: ServiceContent[] = [
  {
    slug: "cxo-meetups",
    name: "CXO Meet-ups",
    menuLabel: "CXO Meet-ups",
    menuGroup: "signature",
    shortDesc:
      "Curated, invitation-only gatherings that bring senior decision-makers together for conversations that matter.",
    heroSubheading:
      "Private, high-trust rooms built for the people who set the agenda.",
    fullDesc:
      "CXO meet-ups only work when the room is right. We curate the guest list, design an intimate format and handle every detail of the setting, so founders, directors and C-suite leaders can have the candid, high-value conversations they came for — without the noise of a larger event.",
    included: [
      "Audience definition and curated guest list",
      "Invitation, RSVP and concierge communications",
      "Intimate format and discussion design",
      "Premium venue sourcing and private dining",
      "On-the-day hosting and facilitation",
      "Follow-up introductions and relationship support",
    ],
    process: [
      { title: "Discover", detail: "We define who should be in the room and the outcome you want." },
      { title: "Plan", detail: "We curate the list, shape the format and secure the setting." },
      { title: "Deliver", detail: "We host the room and keep the conversation on point." },
    ],
    seoTitle: "CXO Meet-ups & Executive Gatherings | Events by Emlen",
    seoDesc:
      "Curated, invitation-only CXO meet-ups for senior leaders. Events by Emlen designs and runs intimate executive gatherings that build real relationships.",
    order: 1,
  },
  {
    slug: "business-networking",
    name: "Business Networking Events",
    menuLabel: "Business Networking Events",
    menuGroup: "signature",
    shortDesc:
      "Designed networking that puts the right people in the room and gives them a reason to connect.",
    heroSubheading:
      "Networking that is planned for outcomes, not left to chance.",
    fullDesc:
      "The best networking is engineered, not improvised. We plan the format, curate who attends, coordinate the venue and run the evening so your guests leave with conversations and connections worth their time — and a clear, positive impression of your brand.",
    included: [
      "Format and theme design",
      "Targeted guest-list curation and outreach",
      "Invitation and registration management",
      "Venue, catering and hospitality coordination",
      "On-the-day hosting and facilitated introductions",
      "Post-event follow-up support",
    ],
    process: [
      { title: "Discover", detail: "We define your audience and what a good connection looks like." },
      { title: "Plan", detail: "We build the format, guest list, venue and run-of-show." },
      { title: "Deliver", detail: "We host the evening and make the introductions happen." },
    ],
    seoTitle: "Business Networking Events | Events by Emlen",
    seoDesc:
      "Professionally designed business networking events — curated guest lists, venue coordination and hosting that turns a room of people into real connections.",
    order: 2,
  },
  {
    slug: "business-launch",
    name: "Business Launch Events",
    menuLabel: "Business Launch Events",
    menuGroup: "signature",
    shortDesc:
      "Launch moments that land — brand reveals, product launches and openings that command attention.",
    heroSubheading:
      "A launch is a first impression. We make it count.",
    fullDesc:
      "A launch only happens once. Whether you are unveiling a brand, a product or a new chapter for your business, we design the moment, coordinate the production and manage the room so your announcement lands with impact and the right audience is there to see it.",
    included: [
      "Launch concept, theme and creative direction",
      "Production, staging, lighting and AV coordination",
      "Guest-list, invitation and registration management",
      "Press, partner and VIP coordination",
      "Run-of-show and on-the-day delivery",
      "Content capture and post-launch follow-up",
    ],
    process: [
      { title: "Discover", detail: "We clarify the message and the audience for your launch." },
      { title: "Plan", detail: "We design the moment, production and guest experience." },
      { title: "Deliver", detail: "We run the launch so the reveal lands cleanly." },
    ],
    seoTitle: "Business & Product Launch Events | Events by Emlen",
    seoDesc:
      "Brand, product and business launch events designed and delivered end to end. Events by Emlen makes your launch moment land with the right audience.",
    order: 3,
  },
  {
    slug: "international-tours-delegations",
    name: "International Tours & Delegations",
    menuLabel: "International Tours & Delegations",
    menuGroup: "global",
    shortDesc:
      "Business tours, trade missions and delegations — the itinerary, logistics and introductions, handled worldwide.",
    heroSubheading:
      "We take your business across borders, and handle everything in between.",
    fullDesc:
      "Taking a delegation abroad — or hosting one — involves a hundred moving parts across time zones. We plan the itinerary, coordinate travel and venues, arrange meetings and manage the on-the-ground logistics, so your delegates can focus on the relationships and opportunities, not the arrangements.",
    included: [
      "Itinerary and programme design",
      "Travel, transfer and accommodation coordination",
      "Meeting, venue and site-visit scheduling",
      "Local partner and supplier management",
      "On-the-ground delegate support and hosting",
      "Briefings, materials and post-tour follow-up",
    ],
    process: [
      { title: "Discover", detail: "We define the objectives, markets and delegates involved." },
      { title: "Plan", detail: "We build the itinerary, logistics and meeting schedule." },
      { title: "Deliver", detail: "We run the tour on the ground, end to end." },
    ],
    seoTitle: "International Tours, Delegations & Trade Missions | Events by Emlen",
    seoDesc:
      "International business tours and delegations managed end to end — itinerary, travel, venues, meetings and on-the-ground delivery across global markets.",
    order: 4,
  },
  {
    slug: "award-shows",
    name: "Award Shows",
    menuLabel: "Award Shows",
    menuGroup: "global",
    shortDesc:
      "Award ceremonies and gala evenings that celebrate your people and your brand in style.",
    heroSubheading:
      "A night that does justice to the people being recognised.",
    fullDesc:
      "An award show is equal parts celebration and brand statement. We handle the format, production, hosting and hospitality — from the entry process and judging support to the stage, the show and the dinner — so the evening feels special and runs flawlessly from the first guest to the final toast.",
    included: [
      "Awards format, categories and entry-process support",
      "Show structure, scripting and host coordination",
      "Stage, production, lighting and AV management",
      "Venue, catering and gala-dinner coordination",
      "Guest-list, seating and hospitality management",
      "Run-of-show and full on-the-night delivery",
    ],
    process: [
      { title: "Discover", detail: "We define what you are celebrating and the tone of the night." },
      { title: "Plan", detail: "We design the show, production, venue and hospitality." },
      { title: "Deliver", detail: "We run the ceremony so the evening flows start to finish." },
    ],
    seoTitle: "Corporate Award Shows & Gala Ceremonies | Events by Emlen",
    seoDesc:
      "Award shows and gala ceremonies designed and delivered end to end — show production, hosting, hospitality and flawless on-the-night delivery.",
    order: 5,
  },
  {
    slug: "venue-hotel-booking",
    name: "Venue & Hotel Booking",
    menuLabel: "Venue & Hotel Booking",
    menuGroup: "support",
    shortDesc:
      "The right space at the right rate — venue sourcing, hotel blocks and accommodation, handled for you.",
    heroSubheading:
      "We find the space, negotiate the terms and manage the booking.",
    fullDesc:
      "Finding and securing the right venue or hotel takes time and leverage. We source options against your brief, negotiate rates and terms, manage room blocks and handle the contracting and logistics — so you get the right space on the right terms without the back-and-forth.",
    included: [
      "Brief-led venue and hotel sourcing",
      "Site visits and shortlist recommendations",
      "Rate and contract negotiation",
      "Room-block and accommodation management",
      "Supplier and logistics coordination",
      "Booking administration and single point of contact",
    ],
    process: [
      { title: "Discover", detail: "We capture your requirements, dates and budget." },
      { title: "Plan", detail: "We source, shortlist and negotiate the options." },
      { title: "Deliver", detail: "We secure the booking and manage the details." },
    ],
    seoTitle: "Venue Sourcing & Hotel Booking | Events by Emlen",
    seoDesc:
      "Venue sourcing and hotel booking for business events — shortlists, rate negotiation and room-block management handled by one team.",
    order: 6,
  },
];

export const getService = (slug: string): ServiceContent | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);

// Which services have a photographic plate in /public/images/services/<slug>.webp.
// Others render a branded gradient treatment until a photo is supplied.
export const SERVICE_PHOTOS: Record<string, boolean> = {
  "cxo-meetups": true,
  "business-networking": true,
  "business-launch": false,
  "international-tours-delegations": false, // showcased with the live globe
  "award-shows": false,
  "venue-hotel-booking": false,
};

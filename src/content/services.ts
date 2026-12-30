// Canonical service content. Single source of truth for seed data + runtime defaults.
// Do not duplicate this per-page; templates read from here (or the DB override).

export type ServiceContent = {
  slug: string;
  name: string;
  menuLabel: string;
  menuGroup: "planning" | "engagement" | "marketing";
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
    slug: "event-management",
    name: "End-to-End Event Management",
    menuLabel: "End-to-End Event Management",
    menuGroup: "planning",
    shortDesc:
      "From initial concept and planning through logistics, suppliers and event-day coordination.",
    heroSubheading:
      "A single team to carry your event from first idea to final handover.",
    fullDesc:
      "When you need your event handled properly without building an internal events function, we act as your outsourced events team. We take the brief, shape the plan, coordinate suppliers and run the day, so your people can stay focused on the business.",
    included: [
      "Discovery session to define objectives, audience and scope",
      "Event concept, format and outline programme",
      "Budget framework and supplier coordination",
      "Venue sourcing and logistics management",
      "Run-of-show, scheduling and on-site coordination",
      "Post-event handover and review",
    ],
    process: [
      { title: "Discover", detail: "We clarify your objectives, audience and constraints." },
      { title: "Plan", detail: "We build the programme, budget framework and supplier plan." },
      { title: "Deliver", detail: "We coordinate the day and manage delivery end to end." },
    ],
    seoTitle: "End-to-End Corporate Event Management | Events by Emlen",
    seoDesc:
      "Outsource your corporate event from concept to delivery. Events by Emlen plans, coordinates and runs professional business events across the UK.",
    order: 1,
  },
  {
    slug: "conferences-and-summits",
    name: "Corporate Conferences & Summits",
    menuLabel: "Corporate Conferences & Summits",
    menuGroup: "planning",
    shortDesc:
      "Professional planning and delivery for industry conferences, business summits and corporate gatherings.",
    heroSubheading:
      "Structured, well-run conferences that respect your audience's time.",
    fullDesc:
      "Conferences and summits bring a lot of moving parts together. We help you plan the agenda, coordinate speakers and suppliers, manage the logistics and keep the day running to time, so delegates leave with a clear impression of your organisation.",
    included: [
      "Agenda and programme design",
      "Speaker and session coordination",
      "Venue, staging and AV supplier management",
      "Delegate registration and communications support",
      "On-site coordination and run-of-show",
      "Post-event review",
    ],
    process: [
      { title: "Discover", detail: "We define the conference goals, themes and audience." },
      { title: "Plan", detail: "We shape the agenda, speakers, venue and logistics." },
      { title: "Deliver", detail: "We coordinate the programme on the day, start to finish." },
    ],
    seoTitle: "Corporate Conference & Summit Management | Events by Emlen",
    seoDesc:
      "Conference and summit management for UK businesses — agenda, speakers, logistics and on-site delivery handled by one coordinated team.",
    order: 2,
  },
  {
    slug: "workshops-and-masterclasses",
    name: "Workshops & Masterclasses",
    menuLabel: "Workshops & Masterclasses",
    menuGroup: "engagement",
    shortDesc:
      "Structured professional learning experiences, interactive sessions and business-led training programmes.",
    heroSubheading:
      "Focused, interactive sessions designed around a clear learning outcome.",
    fullDesc:
      "Workshops and masterclasses work when the format matches the outcome. We help you design the session, coordinate facilitators, prepare materials and run an experience that keeps participants engaged and sends them away with something useful.",
    included: [
      "Session design around a defined outcome",
      "Facilitator coordination",
      "Materials and participant resources",
      "Venue or virtual platform setup",
      "Interactive format and timing",
      "Feedback capture",
    ],
    process: [
      { title: "Discover", detail: "We define the learning outcome and participants." },
      { title: "Plan", detail: "We design the session, facilitators and materials." },
      { title: "Deliver", detail: "We run the workshop and capture feedback." },
    ],
    seoTitle: "Corporate Workshops & Masterclasses | Events by Emlen",
    seoDesc:
      "Professional workshop and masterclass management — session design, facilitation and delivery for business learning and training.",
    order: 3,
  },
  {
    slug: "speakers-and-panels",
    name: "Keynote Speakers & Panel Discussions",
    menuLabel: "Keynote Speakers & Panel Discussions",
    menuGroup: "engagement",
    shortDesc:
      "Speaker coordination, agenda development, professional panels and thought-leadership sessions.",
    heroSubheading:
      "Speaker-led sessions and panels that give your audience a reason to attend.",
    fullDesc:
      "A strong speaker or a well-run panel can define an event. We help you shape the session, coordinate speakers and panellists, brief them properly and manage the format so the conversation stays sharp and on time.",
    included: [
      "Session and panel format design",
      "Speaker and panellist coordination",
      "Briefing and agenda development",
      "Moderation planning",
      "Technical and staging coordination",
      "On-the-day speaker management",
    ],
    process: [
      { title: "Discover", detail: "We define the theme and the role of each speaker." },
      { title: "Plan", detail: "We coordinate speakers, briefs and the session format." },
      { title: "Deliver", detail: "We manage speakers and the panel on the day." },
    ],
    seoTitle: "Keynote Speakers & Panel Discussions | Events by Emlen",
    seoDesc:
      "Speaker and panel coordination for corporate events — format design, briefing and on-the-day management of keynote and panel sessions.",
    order: 4,
  },
  {
    slug: "event-marketing",
    name: "Event Marketing & Audience Acquisition",
    menuLabel: "Event Marketing & Audience Acquisition",
    menuGroup: "marketing",
    shortDesc:
      "Promotion strategy, event communications, registration support and targeted delegate outreach.",
    heroSubheading:
      "Get the right people in the room with a clear promotion plan.",
    fullDesc:
      "An event is only as good as its audience. We help you plan the promotion, set up registration, prepare the communications and run targeted outreach so the right delegates know about your event and turn up.",
    included: [
      "Promotion strategy and messaging",
      "Registration and booking setup",
      "Email and communications sequence",
      "Targeted delegate outreach",
      "Attendance tracking",
      "Post-event follow-up support",
    ],
    process: [
      { title: "Discover", detail: "We define the audience you need in the room." },
      { title: "Plan", detail: "We build the promotion, registration and outreach plan." },
      { title: "Deliver", detail: "We run the campaign and track attendance." },
    ],
    seoTitle: "Event Marketing & Audience Acquisition | Events by Emlen",
    seoDesc:
      "Event marketing services — promotion strategy, registration, communications and delegate outreach to fill your corporate event.",
    order: 5,
  },
  {
    slug: "networking-and-roundtables",
    name: "Networking Events & Executive Roundtables",
    menuLabel: "Networking & Executive Roundtables",
    menuGroup: "engagement",
    shortDesc:
      "Focused business networking, executive discussions and opportunities for meaningful professional engagement.",
    heroSubheading:
      "Curated networking and roundtables built for real conversation.",
    fullDesc:
      "The best networking is designed, not left to chance. We help you plan the format, curate the guest list, coordinate the venue and facilitate roundtables so the people in the room have conversations worth their time.",
    included: [
      "Format and guest-list design",
      "Invitation and RSVP management",
      "Roundtable structure and facilitation",
      "Venue and catering coordination",
      "On-the-day hosting support",
      "Follow-up facilitation",
    ],
    process: [
      { title: "Discover", detail: "We define who should be in the room and why." },
      { title: "Plan", detail: "We design the format, guest list and venue." },
      { title: "Deliver", detail: "We host and facilitate the session." },
    ],
    seoTitle: "Networking Events & Executive Roundtables | Events by Emlen",
    seoDesc:
      "Business networking and executive roundtable management — curated guest lists, facilitated discussion and professional hosting.",
    order: 6,
  },
  {
    slug: "event-hosting-and-delivery",
    name: "Event Hosting & On-Site Delivery",
    menuLabel: "Event Hosting & On-Site Delivery",
    menuGroup: "planning",
    shortDesc:
      "Practical on-the-day event support, guest coordination, speaker management and programme delivery.",
    heroSubheading:
      "On-the-day support so your event runs to plan.",
    fullDesc:
      "Sometimes the plan exists and you just need a professional team to run the day. We provide on-site coordination, guest and speaker management and run-of-show delivery so everything happens on time and your team can be present rather than operational.",
    included: [
      "Run-of-show and schedule management",
      "Guest and delegate coordination",
      "Speaker and session management",
      "Supplier and AV liaison on the day",
      "Registration desk and front-of-house",
      "Live issue resolution",
    ],
    process: [
      { title: "Discover", detail: "We review your existing plan and the day's requirements." },
      { title: "Plan", detail: "We prepare the run-of-show and coordination plan." },
      { title: "Deliver", detail: "We run the event on the day, end to end." },
    ],
    seoTitle: "Event Hosting & On-Site Delivery | Events by Emlen",
    seoDesc:
      "On-site event delivery and hosting — run-of-show, guest and speaker coordination and live management for your corporate event.",
    order: 7,
  },
];

export const getService = (slug: string): ServiceContent | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);

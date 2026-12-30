/**
 * Legal content registry. All six policies use one design template.
 * The content below is a business/legal-review DRAFT, not a signed agreement
 * or a claim of confirmed business practices. Never copy WE's India-specific
 * policies into a UK corporate-events website.
 */
export type LegalIcon = "lock" | "file" | "cookie" | "calendar" | "wallet" | "accessibility";
export type LegalSection = { heading: string; paragraphs: string[]; list?: string[] };
export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  icon: LegalIcon;
  updated: string;
  intro: string;
  sections: LegalSection[];
  reviewNote: string;
};

/** Switch on only when all six policy drafts are approved for publication. */
export const LEGAL_PUBLICATION_APPROVED = false;
const UPDATED = "Draft — awaiting business and legal approval";
const NOTICE = "This is a working draft for business and legal review. Confirm the organisation's actual practices, applicable UK requirements, contact information and relevant contractual terms before approving it.";

export const PRIVACY: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  description: "Understand how information supplied through our website and event enquiries is handled.",
  icon: "lock",
  updated: UPDATED,
  intro: "Events by Emlen is operated by Emlen Global Limited, registered in England and Wales under company number 17652903. This draft explains the handling of personal information when you browse our site, make an event enquiry or prepare an event brief. It must be checked against the company's actual processing activities before final publication.",
  sections: [
    { heading: "Who we are", paragraphs: ["Events by Emlen is a brand of Emlen Global Limited. [REVIEW] Confirm the registered office, data controller identity and dedicated privacy contact details."] },
    { heading: "Information we collect", paragraphs: ["When you contact us or submit an event brief, the details can include your name, company, work email, contact number, event requirements, preferred location, dates, budget and other information you choose to provide.", "[REVIEW] Verify whether the live service also collects analytics, technical logs, identifiers, marketing preferences or information from third parties."] },
    { heading: "How information is used", paragraphs: ["Information submitted through an event enquiry is used to assess and respond to the request, discuss suitable services and arrange next steps. Brief Builder details may be used to prepare the requested brief.", "We should not use an enquiry as automatic permission to send unrelated marketing. Any optional marketing permission should be collected separately."] },
    { heading: "Lawful basis for processing", paragraphs: ["The applicable basis depends on the actual processing purpose. Responding to a business enquiry may involve legitimate interests or pre-contractual steps; consent may apply to optional marketing.", "[REVIEW] Confirm and document the lawful basis for each activity, including any legitimate interests assessment where required."] },
    { heading: "Sharing and suppliers", paragraphs: ["Website hosting, data storage, form handling and email notifications may involve service providers who process information on our behalf.", "[REVIEW] Identify the actual providers, recipients, contractual safeguards and any transfers outside the UK."] },
    { heading: "How long information is kept", paragraphs: ["Records should only be kept for as long as necessary for their intended purposes, subject to applicable legal obligations.", "[REVIEW] Set actual retention periods or objective retention criteria for enquiries, event briefs, marketing preferences and application logs."] },
    { heading: "Your rights", paragraphs: ["Depending on the circumstances, UK data protection law can give individuals rights to access, correct or erase their information, restrict processing, object, transfer information and withdraw consent where consent is used.", "You can also raise concerns with the UK Information Commissioner's Office (ICO). Some rights are subject to conditions and exceptions."] },
    { heading: "Cookies and similar technologies", paragraphs: ["See our separate Cookie Policy for information about cookies and similar storage technologies.", "[REVIEW] Audit actual cookies and analytics tools. Non-essential cookies must not be activated until an appropriate consent mechanism is in place."] },
    { heading: "Security", paragraphs: ["We aim to use reasonable technical and organisational safeguards appropriate to the information we hold.", "[REVIEW] Verify this description against the actual hosting, database, access controls, backups and incident procedures."] },
    { heading: "Contact and updates", paragraphs: ["Questions about data handling should be directed through our Contact page until the dedicated privacy email and postal address are confirmed.", "Material changes to this policy should be reflected in a new review date and version."] },
  ],
  reviewNote: NOTICE,
};

export const TERMS: LegalDoc = {
  slug: "terms-of-use",
  title: "Terms of Use",
  description: "The conditions for using our website and information about our services.",
  icon: "file",
  updated: UPDATED,
  intro: "These draft website terms concern visiting and using eventsbyemlen.com. They do not replace an event proposal, booking confirmation or separately signed agreement for event services.",
  sections: [
    { heading: "Website operator", paragraphs: ["This website is operated under the Events by Emlen brand by Emlen Global Limited, registered in England and Wales under company number 17652903.", "[REVIEW] Confirm the registered office and required company disclosures."] },
    { heading: "Permitted use", paragraphs: ["You may access information about our services and submit genuine business enquiries. You must not attempt to interfere with the security, operation or availability of the website."] },
    { heading: "Information about services", paragraphs: ["Descriptions of services and event formats are general information and do not constitute a binding proposal or guarantee of availability. Details and scope are agreed separately for each event."] },
    { heading: "Enquiries and event briefs", paragraphs: ["Submitting an enquiry or generating an indicative event brief does not reserve a venue, speaker, date or other service.", "Any estimates, suggested arrangements and timelines are subject to further discussion and confirmation."] },
    { heading: "Intellectual property", paragraphs: ["Unless otherwise indicated, the site's branding, design, copy and other material belong to Emlen Global Limited or their respective licensors. Reuse requires appropriate permission."] },
    { heading: "External websites", paragraphs: ["Links to third-party websites are provided for convenience. Their operators determine their content and privacy practices."] },
    { heading: "Liability and legal rights", paragraphs: ["[REVIEW] Obtain approved wording about website availability, accuracy, permitted liability limitations and non-excludable legal rights. No blanket exclusion of statutory rights should be inferred from this draft."] },
    { heading: "Applicable law and contact", paragraphs: ["[REVIEW] Confirm the applicable law and dispute-resolution terms for website use with UK legal counsel.", "Questions can be submitted through the Contact page."] },
  ],
  reviewNote: NOTICE,
};

export const COOKIES: LegalDoc = {
  slug: "cookie-policy",
  title: "Cookie Policy",
  description: "Learn about cookies, device storage and your privacy choices.",
  icon: "cookie",
  updated: UPDATED,
  intro: "Cookies and similar technologies can store or access information on a visitor's device. This policy is an initial explanation and must be reconciled with a real audit of the production website before approval.",
  sections: [
    { heading: "What cookies are", paragraphs: ["Cookies are small data items used by websites for activities such as essential session management, preferences, measurement and advertising. Similar storage technologies may be subject to the same rules."] },
    { heading: "Strictly necessary storage", paragraphs: ["Some storage can be essential to delivering a service you request or maintaining security. [REVIEW] Identify which, if any, are actually used by this application and their duration."] },
    { heading: "Analytics and performance", paragraphs: ["Analytics and measurement technologies are not assumed to be essential simply because they improve reporting.", "[REVIEW] List the actual analytics providers and ensure appropriate visitor controls before enabling non-essential technologies."] },
    { heading: "Marketing technologies", paragraphs: ["Advertising pixels and similar tracking must not be treated as necessary site functionality. [REVIEW] Confirm whether any such technologies are used and ensure appropriate consent handling."] },
    { heading: "Your choices", paragraphs: ["Where non-essential technologies are used, the website should offer appropriate, understandable consent choices before activation and a simple way to change them.", "[REVIEW] Implement and link a working consent preference control if non-essential cookies are deployed."] },
    { heading: "Cookie inventory and changes", paragraphs: ["[REVIEW] Publish the verified cookie names, providers, purposes and lifetimes after a production audit. Recheck this inventory when integrations change."] },
  ],
  reviewNote: NOTICE,
};

export const EVENT_SERVICES: LegalDoc = {
  slug: "event-services-policy",
  title: "Event Services & Bookings",
  description: "How event proposals, briefs and bookings are handled.",
  icon: "calendar",
  updated: UPDATED,
  intro: "This page outlines the stages of a potential corporate-event engagement. It is not a binding event-services contract or a confirmation that any specific dates, speakers, suppliers or venues have been reserved.",
  sections: [
    { heading: "Initial event enquiry", paragraphs: ["Clients can share the type of event, business objectives, audience, expected attendance, location and preferred dates. An initial enquiry is a request to discuss services, not a booking."] },
    { heading: "Proposal and scope", paragraphs: ["An event proposal may describe deliverables, supplier requirements, responsibilities, planning milestones and proposed costs.", "[REVIEW] Confirm the internal approval process and who is authorised to issue commercial proposals."] },
    { heading: "Booking and confirmation", paragraphs: ["No venue, travel, delegate programme, speaker or event date should be described as confirmed until the relevant parties have agreed the arrangements.", "[REVIEW] Specify the signed agreement and deposit/PO conditions, if any, used to confirm engagements."] },
    { heading: "Third-party arrangements", paragraphs: ["Hotels, venues, transport companies, speakers and production suppliers may have separate terms and availability.", "[REVIEW] Establish how third-party terms, permissions and responsibilities are disclosed in each project contract."] },
    { heading: "Changes and approvals", paragraphs: ["Changes to scope, dates, guest numbers and supplier requirements can affect feasibility and commercial terms.", "[REVIEW] Define the authorised change-request and approval process in project agreements."] },
    { heading: "Event delivery and safety", paragraphs: ["Responsibilities for venue rules, accessibility, risk assessments, safeguarding where relevant and event-specific insurance should be allocated in the signed scope.", "[REVIEW] Confirm operational requirements for different event types and jurisdictions."] },
    { heading: "Contract priority", paragraphs: ["A separately agreed event-services contract, purchase order and approved statement of work, where applicable, take precedence for commercial project-specific conditions."] },
  ],
  reviewNote: NOTICE,
};

export const PAYMENTS: LegalDoc = {
  slug: "payments-and-cancellations",
  title: "Payments & Cancellations",
  description: "Understand how fees, changes and cancellations are agreed.",
  icon: "wallet",
  updated: UPDATED,
  intro: "Payment and cancellation conditions depend on the signed event agreement and supplier arrangements. No universal refund guarantee or cancellation schedule is being stated on this website.",
  sections: [
    { heading: "Quotes and fees", paragraphs: ["Fees should be set out in an agreed written proposal, quotation or contract, including the applicable scope and any third-party costs.", "[REVIEW] Confirm VAT presentation, invoicing entity and quotation validity rules."] },
    { heading: "Deposits and payment dates", paragraphs: ["[REVIEW] Confirm whether deposits are required and the applicable invoice schedule, payment method and settlement terms. No specific deposit or payment deadline has been assumed."] },
    { heading: "Supplier commitments", paragraphs: ["Venues, accommodation, travel, production and other third-party suppliers may impose their own payment, amendment and cancellation conditions. These should be disclosed in the agreed scope."] },
    { heading: "Changes to the event", paragraphs: ["A change in event date, venue, audience size, requirements or other scope may change the cost. Any revised terms should be agreed in writing before additional work is undertaken."] },
    { heading: "Cancellations and refunds", paragraphs: ["[REVIEW] The signed engagement must state the applicable cancellation procedure, fees, supplier commitments and any available refunds. Nothing on this draft page guarantees a refund or excludes applicable legal rights."] },
    { heading: "Disputes and queries", paragraphs: ["[REVIEW] Confirm the billing contact, dispute-handling process and any applicable jurisdiction-specific requirements. Visitors can currently use the Contact page to raise a query."] },
  ],
  reviewNote: NOTICE,
};

export const ACCESSIBILITY: LegalDoc = {
  slug: "accessibility-statement",
  title: "Accessibility Statement",
  description: "Our approach to providing an accessible website and event experience.",
  icon: "accessibility",
  updated: UPDATED,
  intro: "We aim to make our online information and event communications usable by people with different accessibility needs. This statement is a draft and does not claim a verified WCAG conformity level.",
  sections: [
    { heading: "Website accessibility", paragraphs: ["We aim to provide readable content, navigable links, descriptive labels and keyboard-accessible controls.", "[REVIEW] Complete an independent website accessibility audit and identify unresolved barriers before publishing any specific compliance claim."] },
    { heading: "Event accessibility", paragraphs: ["Accessibility requirements vary by venue, event format and attendee needs. Please raise relevant access requirements early during the event planning process.", "[REVIEW] Confirm the services and accommodations that can be offered for each event."] },
    { heading: "Accessible information", paragraphs: ["If an online document or enquiry flow is not accessible, visitors should have a way to request an alternative format or assistance.", "[REVIEW] Add a verified contact channel for accessibility requests."] },
    { heading: "Known limitations", paragraphs: ["[REVIEW] Record any known issues found through testing and the intended remedies; do not state that the site is fully accessible without evidence."] },
    { heading: "Review and feedback", paragraphs: ["Feedback about accessibility can be submitted through the Contact page. This statement should be updated after material accessibility improvements and reviews."] },
  ],
  reviewNote: NOTICE,
};

export const LEGAL_DOCUMENTS = [PRIVACY, TERMS, COOKIES, EVENT_SERVICES, PAYMENTS, ACCESSIBILITY] as const satisfies readonly LegalDoc[];
export type LegalSlug = typeof LEGAL_DOCUMENTS[number]["slug"];
export const getLegalDocument = (slug:string): LegalDoc | undefined =>
  LEGAL_DOCUMENTS.find(doc=>doc.slug===slug);

// Editable legal DRAFTS. Items needing business/legal confirmation are marked [REVIEW].
// No retention periods, processors or legal specifics are invented.

export type LegalSection = { heading: string; paragraphs: string[]; list?: string[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[]; reviewNote: string };

const UPDATED = "Draft — pending review";

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  updated: UPDATED,
  intro:
    "This policy explains how Events by Emlen (Emlen Global Limited) handles personal data collected through this website. It is a working draft and must be reviewed and approved before launch.",
  sections: [
    { heading: "Who we are", paragraphs: ["Events by Emlen is a trading name of Emlen Global Limited, registered in England and Wales (company number 17652903). [REVIEW] Confirm the registered office address and the data controller contact details before publication."] },
    { heading: "Personal data we collect", paragraphs: ["When you submit an event enquiry or use the Corporate Event Brief Builder, we collect the details you provide — such as your name, company, work email, optional phone number and the information you share about your event."] },
    { heading: "How we use your data", paragraphs: ["We use your details to respond to your enquiry, prepare your event brief, and discuss how we might support your event. If you separately opt in, we may send occasional event insights; you can withdraw this at any time."] },
    { heading: "Lawful bases", paragraphs: ["We rely on legitimate interests to respond to business enquiries, and on consent for any optional marketing. [REVIEW] Confirm lawful bases with legal advice before launch."] },
    { heading: "Sharing and service providers", paragraphs: ["We use service providers to host this website and, where configured, to send email notifications. [REVIEW] List the specific processors and any international transfers once confirmed."] },
    { heading: "Retention", paragraphs: ["[REVIEW] Define how long enquiry and brief records are kept before publication. Do not state a period until confirmed."] },
    { heading: "Your rights", paragraphs: ["Under UK GDPR you have rights to access, rectify, erase and object to the processing of your personal data, and to lodge a complaint with the Information Commissioner's Office (ICO)."] },
    { heading: "Cookies and analytics", paragraphs: ["This website does not set non-essential analytics or advertising cookies without appropriate consent. [REVIEW] Document any analytics or cookies added before launch."] },
    { heading: "Contact", paragraphs: ["[REVIEW] Add the business contact email and postal address for privacy queries and complaints."] },
  ],
  reviewNote: "This Privacy Policy is a draft. Items marked [REVIEW] require business and legal confirmation before this page is treated as final.",
};

export const TERMS: LegalDoc = {
  title: "Terms & Conditions",
  updated: UPDATED,
  intro:
    "These website terms govern your use of the Events by Emlen website. They are a working draft and must be reviewed and approved before launch. They do not form the terms of any event-services engagement.",
  sections: [
    { heading: "Use of this website", paragraphs: ["You may use this website for lawful purposes and to learn about and enquire about our services."] },
    { heading: "Accuracy of information", paragraphs: ["We aim to keep the information on this site accurate and up to date, but it is provided for general information and may change without notice."] },
    { heading: "Intellectual property", paragraphs: ["The content, branding and design of this website are owned by or licensed to Emlen Global Limited and may not be reproduced without permission."] },
    { heading: "Appropriate use", paragraphs: ["You must not misuse this website, attempt to gain unauthorised access, or submit unlawful or harmful content through our forms."] },
    { heading: "External links", paragraphs: ["This site may link to third-party websites. We are not responsible for the content or practices of those sites."] },
    { heading: "Limitation of liability", paragraphs: ["[REVIEW] Confirm the limitation-of-liability wording with legal advice before publication."] },
    { heading: "Governing law", paragraphs: ["These terms are governed by the laws of England and Wales. [REVIEW] Confirm jurisdiction wording before launch."] },
    { heading: "Contact", paragraphs: ["[REVIEW] Add the business contact details for questions about these terms."] },
  ],
  reviewNote: "These Terms are a draft. Items marked [REVIEW] require business and legal confirmation before this page is treated as final. They are not contractual event-booking or payment terms.",
};

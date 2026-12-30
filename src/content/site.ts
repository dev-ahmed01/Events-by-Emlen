// Global site settings — defaults. Contact details marked PENDING are NOT invented.
// They must be supplied by the business before production launch.

export type SocialLink = { label: string; url: string };

export const SITE = {
  brandName: "Events by Emlen",
  domain: "https://eventsbyemlen.com",
  footerTagline: "Your outsourced partner for business events.",
  positioning: "Your events team, without the overhead.",
  // PENDING CONTENT — supplied by business before launch. Do not invent.
  contactEmail: null as string | null,
  contactPhone: null as string | null,
  address: null as string | null,
  socialLinks: [] as SocialLink[],
  copyrightText:
    "Copyright © 2026 Events by Emlen | Emlen Global Limited registered in England and Wales No. 17652903",
  legalEntity: "Emlen Global Limited",
  companyNumber: "17652903",
};

export const NAV_PRIMARY = [
  { label: "About Us", href: "/about/" },
  { label: "Our Services", href: "/services/", hasMega: true },
];

export const NAV_SECONDARY = [{ label: "Upcoming Events", href: "/upcoming-events/" }];

export const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Our Services", href: "/services/" },
  { label: "Upcoming Events", href: "/upcoming-events/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
];

// Verified client organisations supplied by the business owner.
// No specific delivered-project details are claimed. Logo files are the
// organisations' own brand marks, sourced from their official websites.

export type Client = {
  name: string;
  website: string;
  altText: string;
  logoAsset: string | null;
  // "wordmark" = the logo already contains the name (show it alone);
  // "mark" = icon-only logo (show it beside the name).
  logoType?: "wordmark" | "mark";
};

export const CLIENTS: Client[] = [
  { name: "SM Business Forum", website: "https://smbf.global/", altText: "SM Business Forum logo", logoAsset: "/images/clients/smbf.png", logoType: "wordmark" },
  { name: "T3AM Global", website: "https://www.t3am.global/", altText: "T3AM Global logo", logoAsset: "/images/clients/t3am.png", logoType: "mark" },
  { name: "Unitas Global", website: "https://unitas-global.com/", altText: "Unitas Global logo", logoAsset: "/images/clients/unitas.png", logoType: "wordmark" },
  { name: "BA Hub", website: "https://bahub.co/", altText: "BA Hub logo", logoAsset: "/images/clients/bahub.jpg", logoType: "mark" },
];

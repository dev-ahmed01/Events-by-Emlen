// Verified client organisations supplied by the business owner.
// No specific delivered-project details are claimed. Logo assets are pending;
// an honest wordmark fallback is rendered until approved logo files are supplied.

export type Client = {
  name: string;
  website: string;
  altText: string;
  logoAsset: string | null;
};

export const CLIENTS: Client[] = [
  { name: "SM Business Forum", website: "https://smbf.global/", altText: "SM Business Forum", logoAsset: null },
  { name: "T3AM Global", website: "https://www.t3am.global/", altText: "T3AM Global", logoAsset: null },
  { name: "Unitas Global", website: "https://unitas-global.com/", altText: "Unitas Global", logoAsset: null },
  { name: "BA Hub", website: "https://bahub.co/", altText: "BA Hub", logoAsset: null },
];

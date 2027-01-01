import type { Metadata } from "next";
import { Bricolage_Grotesque, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/sections/Navbar/Navbar";
import { Footer } from "@/sections/Footer/Footer";
import { SITE } from "@/content/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const base = process.env.NEXT_PUBLIC_SITE_URL || SITE.domain;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: "Events by Emlen — Your events team, without the overhead",
    template: "%s | Events by Emlen",
  },
  description:
    "Events by Emlen helps UK businesses plan, promote and deliver professional events — from conferences and workshops to speaker-led sessions and networking.",
  applicationName: SITE.brandName,
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], shortcut: "/icon.svg" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${bricolage.variable} ${poppins.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

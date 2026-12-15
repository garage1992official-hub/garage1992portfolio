import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteIntro } from "@/components/SiteIntro";
import { SiteNav } from "@/components/SiteNav";
import { SmoothScroll } from "@/components/SmoothScroll";

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport = { themeColor: "#0c0c0c" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Pre-Owned Automobiles Est. 1992 | Garage 1992",
  description:
    "Trusted through generations. Driven by experience. Established since 1992 — pre-owned everyday cars, SUVs, premium automobiles and luxury vehicles.",
  openGraph: {
    title: "Pre-Owned Automobiles Est. 1992 | Garage 1992",
    description:
      "Three decades of automotive industry experience. Explore pre-owned everyday, premium and luxury vehicles with confidence.",
    siteName: "Garage 1992",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${editorial.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#page">
          Skip to content
        </a>
        <SiteIntro />
        <SmoothScroll />
        <SiteHeader />
        <main id="page">{children}</main>
        <SiteNav />
      </body>
    </html>
  );
}

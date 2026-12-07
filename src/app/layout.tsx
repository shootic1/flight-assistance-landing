import type { Metadata, Viewport } from "next";
import { Bitter, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { AnalyticsScripts, GtmNoScript } from "@/components/analytics/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { site } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

// Both fonts are downloaded at build time and served from your own domain.
const displayFont = Bitter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bitter",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const title = `Flight Booking Assistance by Phone | ${site.name}`;
const description = `${site.name} is an independent travel agency. Call ${site.phone.display} for help searching and booking domestic and international flights.`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1d36",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="bg-white font-sans text-ink-700 antialiased">
        <GtmNoScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-900"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <StickyCallBar />
        </MotionProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}

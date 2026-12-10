import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

// The logo's "L B" letterforms are Futura; Jost is the open-source Futura cut,
// used for every piece of text on the site (one family only).
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3218",
  ),
  title: "LOB Padel Retreats Bali | Play. Explore. Restore.",
  description:
    "Padel retreats in Bali for every level: high-level coaching, boutique hotels, local culture and recovery. Improve your game, unwind your soul.",
  openGraph: {
    title: "LOB Padel Retreats Bali",
    description: "Play. Explore Bali. Restore. Improve your game, unwind your soul.",
    images: ["/images/dream-1350.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#A3583A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jost.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

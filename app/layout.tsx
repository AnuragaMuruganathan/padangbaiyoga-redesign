import type { Metadata, Viewport } from "next";
import { Amaranth } from "next/font/google";
import "./globals.css";

// The logo's own typeface, used for every piece of text on the site.
const amaranth = Amaranth({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-amaranth",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Padang Bai Yoga Balé | Hatha yoga above Padang Bai bay, Bali",
  description:
    "Hatha yoga classes in an open balé above Padang Bai, Bali. Thursday and Saturday mornings, 8:00 – 9:30am, November to March. Every level welcome.",
  openGraph: {
    title: "Padang Bai Yoga Balé",
    description: "Hatha yoga in an open balé high above Padang Bai bay, Bali.",
    images: [{ url: "/img/hero-bay-class-1280.webp", width: 1280, height: 627 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={amaranth.variable}>
      <body>{children}</body>
    </html>
  );
}

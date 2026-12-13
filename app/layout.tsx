import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { display, wedding } from "@/lib/wedding";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-cormorant",
  preload: false,
});
const avakine = localFont({
  src: "../assets/avakine.woff2",
  weight: "400",
  variable: "--font-avakine",
});
const marquis = localFont({
  src: "../assets/marquis.woff2",
  weight: "400",
  variable: "--font-marquis",
  preload: false,
});

const title = `${wedding.bride.name} & ${wedding.groom.name} | Wedding Invitation`;
const description = `With joy in our hearts, we invite you to celebrate our wedding on ${display.weekday}, ${display.long} at ${wedding.venue}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e8dfcd",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${cormorant.variable} ${avakine.variable} ${marquis.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

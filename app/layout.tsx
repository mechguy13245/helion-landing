import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";

const syne = localFont({
  src: "../public/fonts/syne-extrabold.ttf",
  variable: "--font-display",
  display: "swap",
  weight: "800",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://helion.agency"),
  title: "Helion — Software Studio & AI Consulting",
  description:
    "Helion builds in-house software, custom enterprise systems, and practical AI workflows for established businesses.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Helion — Software Studio & AI Consulting",
    description: "Software that hits different. AI that actually ships.",
    url: "/",
    siteName: "Helion",
    type: "website",
    images: [
      { url: "/solar-glass.jpg", alt: "An iridescent glass solar ring" },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${syne.variable}`}
    >
      <body id="top">{children}</body>
    </html>
  );
}

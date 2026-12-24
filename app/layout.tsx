import Script from "next/script";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { PUBLIC_ORIGIN } from "./public-site";

export const metadata: Metadata = {
  metadataBase: new URL(PUBLIC_ORIGIN),
  title: "Helion — Software Development Studio",
  description:
    "Helion Studio LLC builds applications, custom business systems, and software integrations.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Helion — Software Development Studio",
    description:
      "Software, built well. Applications, business systems, and integrations.",
    url: "/",
    siteName: "Helion",
    type: "website",
    images: [
      {
        url: "/template-canopy.avif",
        alt: "Trees framing a sunlit patch of sky",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body id="top">
        {process.env.POSTHOG_PROJECT_TOKEN && (
          <Script
            id="helion-analytics"
            src="/helion-analytics.js"
            strategy="beforeInteractive"
            data-product="helion"
            data-surface="landing"
            data-project-token={process.env.POSTHOG_PROJECT_TOKEN}
          />
        )}
        {children}
      </body>
    </html>
  );
}

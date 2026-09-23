import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import SiteChrome from "@/components/layout/SiteChrome";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import WebsiteJsonLd from "@/components/seo/WebsiteJsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alfirdaus.com.ng"),

  title: {
    default: "Alfirdaus Technologies | Technology for Islamic Education",
    template: "%s | Alfirdaus Technologies",
  },

  description:
    "Alfirdaus Technologies builds practical technology for Islamic schools, educators, students, and scholars, including Hifz management, educational platforms, websites, and custom software.",

  applicationName: "Alfirdaus Technologies",

  authors: [
    {
      name: "Alfirdaus Technologies Limited",
      url: "https://alfirdaus.com.ng",
    },
  ],

  creator: "Alfirdaus Technologies Limited",
  publisher: "Alfirdaus Technologies Limited",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "Alfirdaus Technologies",
    title: "Alfirdaus Technologies | Technology for Islamic Education",
    description:
      "Practical technology built around the real needs of Islamic schools, educators, students, and scholars.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Alfirdaus Technologies — Technology built for Islamic education",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Alfirdaus Technologies | Technology for Islamic Education",
    description:
      "Practical technology built around the real needs of Islamic schools, educators, students, and scholars.",
    images: ["/opengraph-image"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <OrganizationJsonLd />
        <WebsiteJsonLd />

        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
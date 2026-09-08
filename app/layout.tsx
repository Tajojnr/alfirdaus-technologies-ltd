import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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
    "Alfirdaus Technologies builds practical technology for Islamic schools, from Qur'an memorization and school administration to teacher recruitment, student preparation, and digital solutions.",

  applicationName: "Alfirdaus Technologies",

  authors: [
    {
      name: "Alfirdaus Technologies Limited",
      url: "https://alfirdaus.com.ng",
    },
  ],

  creator: "Alfirdaus Technologies Limited",
  publisher: "Alfirdaus Technologies Limited",

  keywords: [
    "Alfirdaus Technologies",
    "Islamic school software",
    "Islamic school management system",
    "Hifz management system",
    "Quran memorization tracking",
    "Quran school software",
    "Islamic education technology",
    "Tahfiz management system",
    "Islamic school Nigeria",
    "EdTech Nigeria",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://alfirdaus.com.ng",
    siteName: "Alfirdaus Technologies",
    title: "Alfirdaus Technologies | Technology for Islamic Education",
    description:
      "Practical technology built around the real needs of Islamic schools and educators.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Alfirdaus Technologies | Technology for Islamic Education",
    description:
      "Practical technology built around the real needs of Islamic schools and educators.",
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

  <Navbar />

  <main>{children}</main>

  <Footer />
</body>
    </html>
  );
}
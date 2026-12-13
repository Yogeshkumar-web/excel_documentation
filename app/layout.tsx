import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { SITE_URL } from "@/lib/mdx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_DESCRIPTION =
  "MIS Executive aur office reporting ke liye complete practical MS Excel guide — Formulas, VLOOKUP, XLOOKUP, Pivot Tables & Power Query.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "MIS & Excel Guide",
  title: {
    default: "MIS & Excel Guide",
    template: "%s | MIS & Excel Guide",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "MIS",
    "MIS Executive",
    "MS Excel",
    "Excel Formulas",
    "VLOOKUP",
    "XLOOKUP",
    "Pivot Table",
    "Power Query",
    "Excel Guide in Hindi",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "MIS & Excel Guide",
    title: "MIS & Excel Guide",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "MIS & Excel Guide",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <Sidebar>{children}</Sidebar>
      </body>
    </html>
  );
}

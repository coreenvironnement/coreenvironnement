import type { Metadata } from "next";
import { Geist_Mono, Manrope } from "next/font/google";

import "./globals.css";
import "./vitrine.css";

import { LayoutChrome } from "@/components/layout-chrome";
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata";
import { SEO_BRAND_NAME, SEO_TITLE_TEMPLATE } from "@/lib/seo/page-title";
import { getSiteUrl } from "@/lib/seo/site-url";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Location de benne en Île-de-France",
    template: SEO_TITLE_TEMPLATE,
  },
  description:
    "Location de bennes en Île-de-France. Dès 330 € HT, tarif selon adresse et déchet, commande en 2 minutes, livraison rapide sous 24 h.",
  keywords: [
    "location benne",
    "benne Île-de-France",
    "location benne Paris",
    "benne gravats",
    "benne chantier",
    SEO_BRAND_NAME,
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SEO_BRAND_NAME,
    images: getShareOpenGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    images: getShareTwitterImages(),
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      {
        url: "/images/faviconcore-environnement.png",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: "/images/faviconcore-environnement.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={manrope.variable}>
      <body
        className={`${manrope.variable} ${geistMono.variable} relative min-h-screen bg-background font-sans antialiased`}
      >
        <LayoutChrome>{children}</LayoutChrome>
      </body>
    </html>
  );
}



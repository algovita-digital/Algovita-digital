import type { Metadata } from "next";
import { Bowlby_One, Bowlby_One_SC, Inter } from "next/font/google";
import PageLoader from "@/components/PageLoader";
import "./globals.css";

/*
  Free stand-ins for the fonts named in DESIGN.md:
  - Lateral 800    -> Bowlby One (listed as a substitute in the design file)
  - Aeonik Pro     -> Inter      (listed as a substitute in the design file)
*/
const display = Bowlby_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
});

const brand = Bowlby_One_SC({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-brand-src",
  display: "swap",
});

const ui = Inter({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-ui-src",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://algovitadigital.online"),
  title: {
    default: "Algovita Digital",
    template: "%s | Algovita Digital",
  },
  description:
    "Algovita Digital builds custom Next.js and MERN websites, e-commerce storefronts, and AI automation solutions for businesses in Kerala and across the globe.",
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Algovita Digital",
    title: "Algovita Digital | Web Development & AI Automation Agency",
    description:
      "Algovita Digital builds custom Next.js and MERN websites, e-commerce storefronts, and AI automation solutions for businesses in Kerala and across the globe.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Algovita Digital web development and AI automation services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Algovita Digital | Web Development & AI Automation Agency",
    description:
      "Algovita Digital builds custom Next.js and MERN websites, e-commerce storefronts, and AI automation solutions for businesses in Kerala and across the globe.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/algovita-favicon.png",
    shortcut: "/algovita-favicon.png",
    apple: "/algovita-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${brand.variable} ${ui.variable} font-aeonik`}>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/home/footer";
import { Header } from "@/components/home/header";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import "./refinements.css";
import "./homepage-sections.css";
import "./inner-pages.css";
import "./studio.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "OUMATRA — From Sound. Beyond Silence.",
    template: "%s | OUMATRA",
  },
  description:
    "We build our own digital products and work with businesses to design and develop theirs.",
  applicationName: "OUMATRA",
  alternates: { canonical: "/" },
  keywords: ["OUMATRA", "digital products", "application development"],
  openGraph: {
    title: "OUMATRA — From Sound. Beyond Silence.",
    description:
      "We build our own digital products and work with businesses to design and develop theirs.",
    images: [{ url: "/brand/social/oumatra-social-avatar.png", width: 512, height: 512, alt: "OUMATRA" }],
    type: "website",
    locale: "en_US",
    siteName: "OUMATRA",
  },
  twitter: {
    card: "summary",
    title: "OUMATRA — From Sound. Beyond Silence.",
    description:
      "We build our own digital products and work with businesses to design and develop theirs.",
    images: ["/brand/social/oumatra-social-avatar.png"],
  },
  icons: {
    icon: [
      { url: "/brand/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon/favicon.ico", sizes: "any" },
    ],
    apple: "/brand/favicon/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${sourceSerif.variable}`}>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

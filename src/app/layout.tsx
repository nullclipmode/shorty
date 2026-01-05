import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Shorty - Short links, big results",
    template: "%s | Shorty",
  },
  description:
    "Turn long URLs into powerful marketing tools. Track every click, optimize every campaign, grow your reach.",
  keywords: ["link shortener", "url shortener", "marketing", "analytics", "tracking"],
  authors: [{ name: "Shorty" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shorty.vercel.app",
    siteName: "Shorty",
    title: "Shorty - Short links, big results",
    description:
      "Turn long URLs into powerful marketing tools. Track every click, optimize every campaign, grow your reach.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shorty - Short links, big results",
    description:
      "Turn long URLs into powerful marketing tools. Track every click, optimize every campaign, grow your reach.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}

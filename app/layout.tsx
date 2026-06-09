import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cortex Studio — Websites & AI Automation, engineered to perform",
  description:
    "We design high-converting websites and engineer AI automations that compound revenue. Trusted by ambitious startups and scale-ups.",
  openGraph: {
    title: "Cortex Studio — Websites & AI Automation",
    description:
      "Premium websites and AI automation systems for ambitious teams.",
    type: "website",
  },
  metadataBase: new URL("https://cortex.studio"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="min-h-dvh bg-background font-sans">{children}</body>
    </html>
  );
}

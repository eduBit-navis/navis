import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAVIS - Next-gen Academy for Virtual Intelligence & Skills",
  description:
    "Empowering rural education through digital innovation. Interactive learning platform for students and teachers in Nabha and surrounding areas.",
  generator: "NAVIS Education Platform (eduBit)",
  keywords: [
    "education",
    "digital learning",
    "rural schools",
    "Punjab",
    "Nabha",
    "virtual intelligence",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}

// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.revique.in"),
  title: {
    default: "Revique | Revenue, reimagined.",
    template: "%s | Revique",
  },
  description:
    "The AI-native operating system that discovers opportunities, automates sales workflows, and helps your business close more deals.",
  keywords: [
    "AI CRM",
    "Revenue Operations",
    "Sales Automation",
    "B2B SaaS",
    "AI Sales Agents",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.revique.in",
    siteName: "Revique",
    title: "Revique | Your Revenue Engine. Now Autonomous.",
    description:
      "The AI-native operating system that discovers opportunities and automates sales workflows.",
    images: [
      {
        url: "/og-image.jpg", // You will need to add a 1200x630 image to your public folder
        width: 1200,
        height: 630,
        alt: "Revique Platform Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revique | Revenue, reimagined.",
    description: "The AI-native operating system for modern sales teams.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased scroll-smooth`}
    >
      <body className="bg-background text-foreground min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}

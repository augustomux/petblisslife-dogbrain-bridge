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
  title: "Brain Training for Dogs Review - Fix Barking & Obedience in 15 Mins Daily",
  description: "Discover positive, science-backed dog training that fixes barking, obedience, and behavior issues in just 15 minutes a day. Honest independent review.",
  keywords: ["dog training", "brain training for dogs", "dog obedience", "stop dog barking", "positive reinforcement training"],
  authors: [{ name: "Pet Bliss Life" }],
  openGraph: {
    title: "Brain Training for Dogs Review - Fix Barking & Obedience in 15 Mins Daily",
    description: "Positive, science-backed dog training for real behavioral fixes. See results in 2-3 weeks—no force needed.",
    type: "website",
    locale: "en_US",
    siteName: "Pet Bliss Life",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brain Training for Dogs Review - Fix Barking & Obedience",
    description: "Positive, science-backed dog training that works in 15 mins/day.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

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
  description:
    "An honest review of Brain Training for Dogs: 21 brain games in 7 levels, 15-minute daily sessions, and a 60-day guarantee. See what's inside before you buy.",
  keywords: ["dog training", "brain training for dogs", "dog obedience", "stop dog barking", "positive reinforcement training"],
  authors: [{ name: "Pet Bliss Life" }],
  openGraph: {
    title: "Brain Training for Dogs Review - Fix Barking & Obedience in 15 Mins Daily",
    description:
      "An honest review of Brain Training for Dogs: 21 brain games in 7 levels, 15-minute daily sessions, and a 60-day guarantee.",
    type: "website",
    locale: "en_US",
    siteName: "Pet Bliss Life",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brain Training for Dogs Review - Fix Barking & Obedience",
    description:
      "An honest review of Brain Training for Dogs: 21 brain games, 15-minute daily sessions, 60-day guarantee.",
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

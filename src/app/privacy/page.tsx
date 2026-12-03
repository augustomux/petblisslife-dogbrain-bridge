import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Privacy Policy - Pet Bliss Life",
  description: "Privacy policy for Pet Bliss Life. How we collect, use, and protect your information.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-gray-900 flex flex-col`}>
      <section className="flex-1 flex flex-col justify-center py-12 px-4 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight text-gray-900 mb-8 text-center">
            Privacy Policy
          </h1>
          
          <div className="prose prose-gray max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Last updated: December 2026
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Information We Collect</h2>
            <p className="leading-relaxed">
              This website does not collect any personal information from visitors. We do not use cookies, tracking scripts, analytics, or any form of user identification. No names, emails, IP addresses, or behavioral data are stored.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. Affiliate Links</h2>
            <p className="leading-relaxed">
              This site contains affiliate links to third-party products (ClickBank). When you click an affiliate link and make a purchase, we may earn a commission at no additional cost to you. The affiliate vendor (ClickBank) handles all transaction data, payment processing, and customer information according to their own privacy policy.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. External Links</h2>
            <p className="leading-relaxed">
              This site links to external websites (including the affiliate offer page). We are not responsible for the privacy practices or content of those sites. We encourage you to review their privacy policies.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. Children&apos;s Privacy</h2>
            <p className="leading-relaxed">
              This site is not directed at children under 13. We do not knowingly collect information from children.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Changes to This Policy</h2>
            <p className="leading-relaxed">
              We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. Contact</h2>
            <p className="leading-relaxed">
              Questions about this policy? Contact us via the <a href="https://www.clickbank.com" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">ClickBank support</a> for affiliate-related inquiries.
            </p>
          </div>

          <div className="mt-12 text-center">
            <Link href="/" className="text-green-600 hover:underline font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-10 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-sm md:text-base text-gray-300">
          <p className="mb-3">&copy; 2026 Brain Training for Dogs Review. Independent assessment. Not affiliated with course creator.</p>
          <p>
            <a href="/privacy" className="hover:text-green-400 transition-colors mr-3 md:mr-4">Privacy Policy</a>
            <span className="text-gray-600 mx-2">|</span>
            <a href="/terms" className="hover:text-green-400 transition-colors ml-3 md:ml-4">Terms of Use</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
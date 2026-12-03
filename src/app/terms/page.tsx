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
  title: "Terms of Use - Pet Bliss Life",
  description: "Terms of use for Pet Bliss Life. Please read before using this website.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <main className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-gray-900 flex flex-col`}>
      <section className="flex-1 flex flex-col justify-center py-12 px-4 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight text-gray-900 mb-8 text-center">
            Terms of Use
          </h1>
          
          <div className="prose prose-gray max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Last updated: December 2026
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Acceptance of Terms</h2>
            <p className="leading-relaxed">
              By accessing and using this website (petblisslife.com), you agree to be bound by these Terms of Use. If you do not agree, please do not use this site.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. Nature of This Site</h2>
            <p className="leading-relaxed">
              This is an independent affiliate review site for the &quot;Brain Training for Dogs&quot; digital course sold via ClickBank. We are not the product creator, vendor, or affiliated with the course author. We provide honest, independent opinions based on research and analysis.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. Affiliate Disclosure</h2>
            <p className="leading-relaxed">
              This site contains affiliate links. When you click a link to the vendor&apos;s sales page and make a purchase, we earn a commission at no extra cost to you. This compensation does not influence our review content, which remains honest and unbiased.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. No Professional Advice</h2>
            <p className="leading-relaxed">
              Content on this site is for informational purposes only and does not constitute professional veterinary, behavioral, or training advice. Always consult a qualified professional for your dog&apos;s specific needs.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Accuracy of Information</h2>
            <p className="leading-relaxed">
              We strive for accuracy but cannot guarantee that all information is current, complete, or error-free. Product details, pricing, and offers are controlled by the vendor and may change without notice.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. External Links</h2>
            <p className="leading-relaxed">
              This site links to third-party websites (including the ClickBank order form). We do not control, endorse, or assume responsibility for their content, privacy practices, or terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">7. Limitation of Liability</h2>
            <p className="leading-relaxed">
              To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this site or reliance on its content.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">8. Governing Law</h2>
            <p className="leading-relaxed">
              These terms are governed by the laws of the United States and the State of Delaware, without regard to conflict of law principles.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">9. Changes to Terms</h2>
            <p className="leading-relaxed">
              We may modify these terms at any time. Continued use of the site after changes constitutes acceptance of the new terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">10. Contact</h2>
            <p className="leading-relaxed">
              For questions about these terms, contact ClickBank support at <a href="https://www.clickbank.com" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">clickbank.com</a>.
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
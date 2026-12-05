import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Dog Training Guides — Brain Training for Dogs",
  description:
    "Force-free dog training guides: leash training, impulse control, puppy biting and calm behavior, built on 15-minute brain games.",
  alternates: { canonical: "https://www.petblisslife.com/articles" },
};

export default function ArticlesIndexPage() {
  const articles = getAllArticles();

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      <div className="bg-[#C8E7E9] border-b border-[#A5F3FC]">
        <p className="max-w-3xl mx-auto px-4 md:px-6 py-3 text-xs md:text-sm text-[#1E293B] text-center">
          Affiliate disclosure: This page contains affiliate links. We may earn
          a commission at no extra cost to you. We only recommend what we
          genuinely trust.
        </p>
      </div>

      <div className="flex-1 max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16 w-full">
        <nav className="text-sm text-[#64748B] mb-6">
          <Link href="/" className="hover:text-[#1E293B] transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Guides</span>
        </nav>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-[#1E293B] mb-4">
          Dog Training Guides
        </h1>
        <p className="text-lg text-[#64748B] mb-10">
          Force-free, science-backed guides you can start in 15 minutes a day.
          No shock collars, no fear, just mental games.
        </p>

        <ul className="grid gap-5">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/articles/${article.slug}`}
                className="block rounded-2xl border border-gray-200 p-6 hover:border-[#C8E7E9] hover:shadow-md transition-all"
              >
                <span className="block text-xs uppercase tracking-wide text-[#64748B] mb-2">
                  {article.category}
                </span>
                <span className="block text-xl md:text-2xl font-bold text-[#1E293B] mb-2">
                  {article.title}
                </span>
                <span className="block text-[#64748B]">
                  {article.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <footer className="py-10 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-sm md:text-base text-gray-300">
          <p className="mb-3">
            &copy; 2026 Brain Training for Dogs Review. Independent assessment.
            Not affiliated with course creator.
          </p>
          <p>
            <a
              href="/privacy"
              className="hover:text-green-400 transition-colors mr-3 md:mr-4"
            >
              Privacy Policy
            </a>
            <span className="text-gray-600 mx-2">|</span>
            <a
              href="/terms"
              className="hover:text-green-400 transition-colors ml-3 md:ml-4"
            >
              Terms of Use
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}

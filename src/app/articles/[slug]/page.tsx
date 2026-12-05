import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllArticles, getArticle, SITE_URL } from "@/lib/articles";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return { title: "Article not found" };
  }

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `${SITE_URL}/articles/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: `${SITE_URL}/articles/${article.slug}`,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const related = getAllArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Affiliate disclosure — top of page (FTC) */}
      <div className="bg-[#C8E7E9] border-b border-[#A5F3FC]">
        <p className="max-w-3xl mx-auto px-4 md:px-6 py-3 text-xs md:text-sm text-[#1E293B] text-center">
          Affiliate disclosure: This article contains affiliate links. We may
          earn a commission at no extra cost to you. We only recommend what we
          genuinely trust.
        </p>
      </div>

      <article className="flex-1">
        {/* Header */}
        <header className="max-w-3xl mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-6">
          <nav className="text-sm text-[#64748B] mb-6">
            <Link href="/" className="hover:text-[#1E293B] transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>{article.category}</span>
          </nav>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-[#1E293B]">
            {article.title}
          </h1>

          <p className="mt-4 text-lg text-[#64748B]">{article.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#64748B]">
            <span>By {article.author}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={article.date}>{article.date}</time>
            {article.tags.length > 0 && (
              <>
                <span aria-hidden="true">•</span>
                <span>{article.tags.slice(0, 3).join(" · ")}</span>
              </>
            )}
          </div>
        </header>

        {/* Cover */}
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={1200}
            height={630}
            className="w-full h-auto rounded-2xl shadow-lg"
            priority
          />
        </div>

        {/* Body */}
        <div
          className="max-w-3xl mx-auto px-4 md:px-6 py-10 md:py-14 prose prose-lg max-w-none
            [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-[#1E293B]
            [&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-[#1E293B]
            [&_p]:leading-relaxed [&_p]:text-[#334155] [&_p]:mb-5
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2 [&_ul]:text-[#334155]
            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2 [&_ol]:text-[#334155]
            [&_li]:leading-relaxed
            [&_strong]:font-semibold [&_strong]:text-[#1E293B]
            [&_a]:text-[#0e7490] [&_a]:underline [&_a]:underline-offset-2
            [&_blockquote]:border-l-4 [&_blockquote]:border-[#C8E7E9] [&_blockquote]:bg-[#F3F4F6] [&_blockquote]:rounded-r-lg [&_blockquote]:py-4 [&_blockquote]:px-5 [&_blockquote]:my-6 [&_blockquote]:text-[#334155]
            [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-sm [&_table]:text-[#334155]
            [&_th]:bg-[#F3F4F6] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:border [&_th]:border-gray-200
            [&_td]:px-3 [&_td]:py-2 [&_td]:border [&_td]:border-gray-200
            [&_hr]:my-10 [&_hr]:border-gray-200
            [&_code]:bg-[#F3F4F6] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />

        {/* CTA */}
        <div className="max-w-3xl mx-auto px-4 md:px-6 pb-12">
          <div className="rounded-2xl bg-[#F3F4F6] border border-gray-200 p-6 md:p-8 text-center">
            <h2 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-3">
              See How The 7 Modules Work
            </h2>
            <p className="text-[#64748B] mb-6 max-w-xl mx-auto">
              Curious how a full 7-level system builds on this foundation? See
              what each module covers before you decide if it fits your dog.
            </p>
            <a
              href={article.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-block bg-[#C8E7E9] hover:bg-[#A5F3FC] transition-colors text-[#1E293B] font-semibold py-4 px-8 rounded-full text-lg shadow-sm"
            >
              Watch The Free Presentation
            </a>
            <p className="text-xs text-[#64748B] mt-4">
              Affiliate disclosure: This link earns a commission at no extra
              cost to you. Results vary. Not a substitute for professional
              veterinary behavioral advice.
            </p>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="max-w-3xl mx-auto px-4 md:px-6 pb-12">
            <h2 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-5">
              Related Guides
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/articles/${item.slug}`}
                    className="block rounded-xl border border-gray-200 p-4 hover:border-[#C8E7E9] hover:shadow-sm transition-all h-full"
                  >
                    <span className="block font-semibold text-[#1E293B] mb-1">
                      {item.title}
                    </span>
                    <span className="block text-sm text-[#64748B]">
                      {item.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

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

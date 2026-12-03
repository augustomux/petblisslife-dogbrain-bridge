export default function HomePage() {
  const affiliateUrl = process.env.AFFILIATE_URL || "https://658e09-2yg-l1i29t2s8b7qa58.hop.clickbank.net";

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ===================== HEADER ===================== */}
      <header className="border-b border-gray-200 bg-white shadow-sm sticky top-0">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-900">
              Brain Training for Dogs
            </h1>
            <nav>
              <ul className="flex gap-4 text-sm text-gray-500">
                <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="/terms" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* ===================== HERO / ABOVE THE FOLD ===================== */}
      <section className="min-h-screen pt-12 pb-20">
        {/* White background container */}
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          {/* Main title area with light blue accent */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tighter text-gray-900">
              Stop Dog Barking & Obedience Issues Forever
            </h1>
            // eslint-disable-next-line react/no-unescaped-entities
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover the brain training games that fix behavioral issues in just 10-15 minutes a day. 
            No punishment, just positive results for you and your canine companion.
            </p>
          </div>

          {/* CTA Button with primary blue accent */}
          <div className="text-center">
            <a
              href={affiliateUrl}
              className="inline-block bg-primary text-white font-medium py-4 px-8 rounded-full text-lg hover:bg-secondary transition-colors shadow-lg focus:ring-2 focus-ring-primary focus-ring-offset-2 focus-ring-offset-white"
              target="_blank"
              rel="noopener sponsored"
            >
              Get Free Dog Training Tips
            </a>
          </div>
          {/* Policy note under button */}
          <p className="text-sm mt-3 text-gray-500">
            This page contains an affiliate link. If you buy through it, I may earn a commission at no extra cost to you.
          </p>
          {/* FTC disclaimer small text */}
          <p className="text-xs mt-2 text-gray-400">
            Independent reviewer. Not affiliated with Adrienne Farricelli or the course creator.
          </p>
          {/* Divider */}
          <div className="my-8 border-y border-gray-200/50"></div>
          {/* Brief overview */}
          <p className="text-base text-gray-500 mb-8">
            Transform your dog's behavior through mental stimulation and positive reinforcement techniques 
            used by professional trainers worldwide.
          </p>
        </div>
      </section>

      {/* ===================== BENEFITS SECTION ===================== */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Real Benefits for You and Your Dog</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Benefit 1 */}
            <div className="group bg-white rounded-xl p-6 hover:bg-gray-100 transition-colors shadow-sm border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <svg className="w-7 h-7 group-hover:text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2 group-hover:text-primary transition-colors">Strengthens Bond</h3>
              <p className="text-sm text-gray-500">
                Positive training builds trust between you and your dog.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="group bg-white rounded-xl p-6 hover:bg-gray-100 transition-colors shadow-sm border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <svg className="w-7 h-7 group-hover:text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2 group-hover:text-primary transition-colors">Reduces Anxiety</h3>
              <p className="text-sm text-gray-500">
                Mental stimulation calms anxious dogs naturally.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="group bg-white rounded-xl p-6 hover:bg-gray-100 transition-colors shadow-sm border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <svg className="w-7 h-7 group-hover:text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2 group-hover:text-primary transition-colors">No Prior Experience</h3>
              <p className="text-sm text-gray-500">
                Step-by-step videos make it easy for anyone to follow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">How It Works in 3 Simple Steps</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-2xl">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                </svg>
                1
              </div>
              <h3 className="text-xl font-medium mb-2">Choose Your Game</h3>
              <p className="text-sm">Select from 21 progressive mental training games</p>
            </div>

            <div className="">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-2xl">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                </svg>
                2
              </div>
              <h3 className="text-xl font-medium mb-2">Follow Videos</h3>
              <p className="text-sm">Watch certified trainer Adrienne Farricelli demonstrate</p>
            </div>

            <div className="">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-2xl">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                </svg>
                3
              </div>
              <h3 className="text-xl font-medium mb-2">See Results</h3>
              <p className="text-sm">Watch your dog improve in 2-3 weeks</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== HONEST ASSESSMENT ===================== */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Honest Assessment: What to Expect</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group bg-white rounded-xl p-6 hover:bg-gray-100 transition-colors shadow-sm border border-gray-100">
              <h3 className="text-xl font-medium mb-3 text-gray-700">Works For:</h3>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>Dog owners tired of excessive barking</li>
                <li>Puppy parents wanting gentle training</li>
                <li>People who prefer force-free methods</li>
                <li>Those with 10-15 minutes daily to commit</li>
              </ul>
            </div>

            <div className="group bg-white rounded-xl p-6 hover:bg-gray-100 transition-colors shadow-sm border border-gray-100">
              <h3 className="text-xl font-medium mb-3 text-gray-700">Keep In Mind:</h3>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>Results vary by dog breed and personality</li>
                <li>Requires consistent daily practice</li>
                <li>Not a quick fix — expect 2-3 weeks for improvement</li>
                <li>Consult a vet for severe aggression issues</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== EMAIL CAPTURE ===================== */}
      <section className="py-12 md:py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Get Free Dog Training Tips</h2>
            <p className="text-gray-500">Join thousands receiving weekly training tips directly to your inbox.</p>
          </div>

          <form className="space-y-4" action="#" method="POST">
            <div>
              <input
                type="email"
                name="email"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:ring-2 focus-primary focus-outline-none placeholder-gray-300"
                placeholder="Enter your email"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white font-medium py-3 px-6 rounded-full text-lg hover:bg-secondary transition-colors flex items-center justify-center gap-2"
            >
              Send Me Tips
            </button>
          </form>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-medium mb-3 text-white">Brain Training for Dogs</h4>
              <p className="text-gray-300 text-sm">
                Independent resource for dog owners. Helping you build a better relationship with your canine companion.
              </p>
            </div>

            <div>
              <h5 className="font-medium mb-3 text-white">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-primary transition-colors">Terms of Use</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-medium mb-3 text-white">Affiliate Disclosure</h5>
              <p className="text-sm text-gray-300">
                This page contains affiliate links. If you make a purchase through these links, 
                I may receive a commission at no extra cost to you. I only promote products 
                I believe in and that may help my readers.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200/10 text-center text-xs">
            <p className="text-gray-300">© 2026 Brain Training for Dogs Review. All rights reserved.</p>
            <p className="text-gray-300">This site is not affiliated with the official Brain Training for Dogs website.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
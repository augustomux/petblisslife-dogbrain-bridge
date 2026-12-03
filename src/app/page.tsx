export default function HomePage() {
  const affiliateUrl = process.env.AFFILIATE_URL || "https://658e09-2yg-l1i29t2s8b7qa58.hop.clickbank.net";

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* ===================== HERO (FOCO MÁXIMO) ===================== */}
      <section className="flex-1 flex flex-col justify-center text-center py-12 px-4 md:py-20">
        <div className="max-w-4xl mx-auto">
          {/* Título Forte e Direto (Tom Americano) */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
            Fix Dog Barking & Obedience Issues in Just 15 Mins Daily
          </h1>
          {/* Sub-copy Honesto e Direto */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Positive, science-backed training for real behavioral fixes. See results in 2-3 weeks—no force needed.
          </p>

          {/* CTA Principal (Verde Vivo) */}
          <div className="mb-8">
            <a
              href={affiliateUrl}
              className="inline-block bg-green-600 text-white font-bold py-5 px-12 rounded-full text-xl md:text-2xl hover:bg-green-700 transition-all duration-200 shadow-xl hover:shadow-2xl focus:ring-4 focus:ring-green-500/30 focus:ring-offset-2 focus:ring-offset-white"
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              Get Instant Access
            </a>
          </div>

          {/* Disclaimer FTC (Obrigatório) */}
          <p className="text-xs md:text-sm text-gray-500 max-w-2xl mx-auto">
            Affiliate Disclosure: This page uses affiliate links. I may earn a commission at no extra cost to you. Honest promotion only.
          </p>
        </div>
      </section>

      {/* ===================== VIDEO DEMO ===================== */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-900">
            See the Training in Action
          </h2>
          <div className="relative w-full aspect-video max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl bg-gray-100">
            <iframe
              src="https://www.youtube.com/embed/gm2lw8wCpkw?rel=0"
              title="Brain Training for Dogs - Demo"
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-sm text-gray-500 text-center mt-4">
            Watch how simple brain games transform behavior — no force, just fun.
          </p>
        </div>
      </section>

      {/* ===================== BENEFÍCIOS RÁPIDOS ===================== */}
      <section className="py-12 md:py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-center text-gray-900">
            What You Gain in 15 Mins/Day:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-green-600">✅ Stronger Bond</h3>
              <p className="text-sm md:text-base text-gray-600">Positive training builds trust, not fear.</p>
            </div>
            <div className="text-center p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-green-600">🧘 Less Anxiety</h3>
              <p className="text-sm md:text-base text-gray-600">Mental stimulation naturally calms anxious behavior.</p>
            </div>
            <div className="text-center p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-green-600">🐾 Beginner Friendly</h3>
              <p className="text-sm md:text-base text-gray-600">Simple, video-guided steps for any dog owner.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER / LEGAL ===================== */}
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
  )
}
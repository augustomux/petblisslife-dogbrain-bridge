export default function HomePage() {
  const affiliateUrl = process.env.AFFILIATE_URL || "https://658e09-2yg-l1i29t2s8b7qa58.hop.clickbank.net";

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ===================== HERO (FOCO MÁXIMO) ===================== */}
      <section className="min-h-screen flex flex-col justify-center text-center py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Título Forte e Direto (Tom Americano) */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4 tracking-tighter text-gray-900">
            Fix Dog Barking & Obedience Issues in Just 15 Mins Daily
          </h1>
          {/* Sub-copy Honesto e Direto */}
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Positive, science-backed training for real behavioral fixes. See results in 2-3 weeks—no force needed.
          </p>

          {/* CTA Principal (Cor #C8E7E9) */}
          <div className="text-center mb-6">
            <a
              href={affiliateUrl}
              className="inline-block bg-primary text-gray-900 font-bold py-4 px-10 rounded-full text-xl hover:bg-secondary transition-colors shadow-xl focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-white"
              target="_blank"
              rel="noopener sponsored"
            >
              GET FREE TRAINING TIPS NOW
            </a>
          </div>
          
          {/* Disclaimer FTC (Obrigatório) */}
          <p className="text-xs mt-4 text-gray-500">
            Affiliate Disclosure: This page uses affiliate links. I may earn a commission at no extra cost to you. Honest promotion only.
          </p>
        </div>
      </section>

      {/* ===================== BENEFÍCIOS RÁPIDOS ===================== */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">What You Gain in 15 Mins/Day:</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-4">
              <h3 className="text-xl font-semibold mb-2 text-primary">✅ Stronger Bond</h3>
              <p className="text-sm text-gray-600">Positive training builds trust, not fear.</p>
            </div>
            <div className="text-center p-4">
              <h3 className="text-xl font-semibold mb-2 text-primary">🧘 Less Anxiety</h3>
              <p className="text-sm text-gray-600">Mental stimulation naturally calms anxious behavior.</p>
            </div>
            <div className="text-center p-4">
              <h3 className="text-xl font-semibold mb-2 text-primary">🐾 Beginner Friendly</h3>
              <p className="text-sm text-gray-600">Simple, video-guided steps for any dog owner.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* ===================== FOOTER / LEGAL ===================== */}
      <footer className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-sm text-gray-300">
            <p>&copy; 2026 Brain Training for Dogs Review. Independent assessment. Not affiliated with course creator.</p>
            <p className="mt-2"><a href="/privacy" className="hover:text-primary">Privacy Policy</a> | <a href="/terms" className="hover:text-primary">Terms of Use</a></p>
        </div>
      </footer>
    </main>
  )
}
export default function HomePage() {
  const affiliateUrl = process.env.AFFILIATE_URL || "https://658e09-2yg-l1i29t2s8b7qa58.hop.clickbank.net";

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ===================== HERO (FOCO MÁXIMO) ===================== */}
      <section className="min-h-screen flex flex-col justify-center text-center py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Título Forte e Direto */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4 tracking-tighter text-gray-900">
            Pare o Latido e Resolva Comportamentos em Dogues em 15 Minutos/Dia
          </h1>
          {/* Sub-copy Honesto e Direto */}
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Treinamento positivo baseado em ciência, sem punição. Resultados visíveis em 2-3 semanas.
          </p>

          {/* CTA Principal (O mais importante) */}
          <div className="text-center mb-6">
            <a
              href={affiliateUrl}
              className="inline-block bg-primary text-white font-bold py-4 px-10 rounded-full text-xl hover:bg-secondary transition-colors shadow-xl focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-white"
              target="_blank"
              rel="noopener sponsored"
            >
              QUERO OS DICAS GRATUITAS DO CURSO
            </a>
          </div>
          
          {/* Disclaimer FTC (Obrigatório) */}
          <p className="text-xs mt-4 text-gray-500">
            Aviso de Afiliado: Esta página usa links de afiliados. Posso ganhar comissão sem custo extra para você. Promoção honesta.
          </p>
        </div>
      </section>

      {/* ===================== BENEFÍCIOS RÁPIDOS ===================== */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">O que você ganha em 15 min/dia:</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-4">
              <h3 className="text-xl font-semibold mb-2 text-primary">✅ Vínculo Forte</h3>
              <p className="text-sm text-gray-600">Treinamento positivo constrói confiança, não medo.</p>
            </div>
            <div className="text-center p-4">
              <h3 className="text-xl font-semibold mb-2 text-primary">🧘 Menos Ansiedade</h3>
              <p className="text-sm text-gray-600">Estimulação mental acalma o comportamento ansioso.</p>
            </div>
            <div className="text-center p-4">
              <h3 className="text-xl font-semibold mb-2 text-primary">🐾 Sem Experiência</h3>
              <p className="text-sm text-gray-600">Vídeos passo a passo para qualquer dono de pet.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* ===================== FOOTER / LEGAL ===================== */}
      <footer className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-sm text-gray-300">
            <p>&copy; 2026 Brain Training for Dogs Review. Avaliação independente. Não afiliado ao criador do curso.</p>
            <p className="mt-2"><a href="/privacy" className="hover:text-primary">Política de Privacidade</a> | <a href="/terms" className="hover:text-primary">Termos de Uso</a></p>
        </div>
      </footer>
    </main>
  )
}
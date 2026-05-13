export default function CtaBanner() {
  return (
    <section className="py-24 px-5 bg-[#0d0d0d]" id="cta">
      <div className="max-w-2xl mx-auto">
        {/* Main CTA card */}
        <div
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center"
          style={{
            background: 'linear-gradient(135deg, #1a1600 0%, #111100 50%, #0a0a0a 100%)',
            border: '1px solid rgba(212,175,55,0.25)',
            boxShadow: '0 0 80px rgba(212,175,55,0.08)',
          }}
        >
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#d4af37]/6 blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/20 mb-6">
              <svg className="w-8 h-8 text-[#d4af37]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.12-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
            </div>

            <h2 className="text-white text-2xl sm:text-3xl font-black leading-tight mb-3">
              まずは無料体験から
            </h2>
            <p className="text-[#d4af37] text-lg font-black mb-2">
              公式LINEで申し込み受付中
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md mx-auto">
              体験は無料です。ウェアとシューズがあればすぐ参加できます。
              まずは気軽にLINEでご連絡ください。
            </p>

            {/* LINE CTA Button */}
            <a
              href="#"
              className="inline-flex items-center gap-3 font-black text-white text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,185,0,0.4)] uppercase tracking-wide"
              style={{ background: 'linear-gradient(135deg, #06C755 0%, #00a544 100%)', boxShadow: '0 0 24px rgba(6,199,85,0.3)' }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
              </svg>
              公式LINEで無料体験を申し込む
            </a>

            <p className="text-gray-600 text-xs mt-6">
              ※ 返信は通常24時間以内。まずは「体験希望」とメッセージを送ってください。
            </p>
          </div>
        </div>

        {/* FAQ mini section */}
        <div className="mt-10 bg-[#111] border border-white/5 rounded-2xl divide-y divide-white/5">
          {[
            { q: 'サッカー経験がなくても参加できますか？', a: 'はい、経験不問です。身体の動かし方から丁寧に指導します。' },
            { q: '道具は何を持っていけばいいですか？', a: '動きやすい服装とシューズがあれば参加できます。' },
            { q: '兄弟で一緒に参加できますか？', a: '兄弟割引もございます。LINEでご相談ください。' },
          ].map((item) => (
            <div key={item.q} className="px-6 py-5">
              <p className="text-white text-sm font-bold mb-1.5">
                <span className="text-[#d4af37] mr-2">Q.</span>{item.q}
              </p>
              <p className="text-gray-400 text-sm">
                <span className="text-gray-500 mr-2">A.</span>{item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

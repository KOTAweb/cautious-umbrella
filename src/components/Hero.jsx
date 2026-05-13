export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-5 overflow-hidden">
      {/* Background gradient + grid pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-[#0a0a0a]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
      {/* Neon glow blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#d4af37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full bg-[#e8ff00]/4 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#e8ff00] animate-pulse" />
          <span className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase">
            小学生 アジリティ専門スクール
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
          <span className="text-white">一瞬で抜き去る</span>
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(135deg, #d4af37 0%, #e8ff00 50%, #d4af37 100%)',
            }}
          >
            『キレ』を、その手に。
          </span>
        </h1>

        {/* Sub copy */}
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          元プロが教える独自の身体操作メソッド。<br />
          ライバルを置き去りにするアジリティを作る。
        </p>

        {/* CTA Button */}
        <a
          href="#cta"
          className="inline-flex items-center gap-3 bg-[#e8ff00] text-black font-black text-lg px-8 py-4 rounded-full shadow-[0_0_40px_rgba(232,255,0,0.35)] hover:shadow-[0_0_60px_rgba(232,255,0,0.55)] hover:scale-105 transition-all duration-300 uppercase tracking-wide"
        >
          <span>無料体験に申し込む</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>

        {/* Trust indicators */}
        <div className="flex justify-center gap-8 mt-12 text-center">
          {[
            { value: '元プロ', label: '直接指導' },
            { value: '実績', label: '海外2カ国' },
            { value: '毎週', label: '水曜開催' },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-[#d4af37] text-xl font-black">{item.value}</div>
              <div className="text-gray-500 text-xs mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Placeholder hero image */}
      <div className="relative z-10 mt-14 w-full max-w-lg mx-auto">
        <div className="aspect-video rounded-2xl border border-[#d4af37]/20 bg-[#111] flex flex-col items-center justify-center gap-3 shadow-[0_0_60px_rgba(212,175,55,0.1)]">
          <svg className="w-16 h-16 text-[#d4af37]/30" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" fill="currentColor" />
          </svg>
          <span className="text-[#d4af37]/40 text-sm">練習風景・動画イメージ</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 mt-10 flex flex-col items-center gap-2 text-gray-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent" />
      </div>
    </section>
  )
}

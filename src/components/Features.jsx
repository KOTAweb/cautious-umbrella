const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    number: '01',
    title: '元プロによる直接指導',
    description:
      'ルーマニア・ボスニアでプレーした元プロ選手が、本物の「身体の使い方」を直接伝授。教科書には載っていない実戦レベルの動きを習得できます。',
    accent: '#d4af37',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    number: '02',
    title: '初速を高めるトレーニング',
    description:
      '独自の「内懐理論」に基づいた身体操作で、最初の1歩から圧倒的な加速を実現。「足が遅い」と言われた子どもが、見違えるほどのスタートダッシュを手に入れます。',
    accent: '#e8ff00',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    number: '03',
    title: 'サッカーの試合に直結するメニュー',
    description:
      '「アジリティ」だけに終わらせない。ドリブル突破・方向転換・マーカーの外し方など、試合でそのまま使えるサッカー特化型のプログラムで構成されています。',
    accent: '#d4af37',
  },
]

export default function Features() {
  return (
    <section className="py-24 px-5 bg-[#0a0a0a]">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase mb-3">
            Why BRZINA?
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
            BRZINAが選ばれる<br />
            <span className="text-[#d4af37]">3つの理由</span>
          </h2>
        </div>

        {/* Feature cards */}
        <div className="flex flex-col gap-5">
          {features.map((f) => (
            <div
              key={f.number}
              className="group relative bg-[#111] border border-white/5 rounded-2xl p-6 sm:p-8 hover:border-[#d4af37]/30 transition-all duration-300 overflow-hidden"
            >
              {/* Card glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(ellipse at top left, ${f.accent}08 0%, transparent 60%)` }} />

              <div className="relative flex gap-5 items-start">
                {/* Icon */}
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${f.accent}15`, color: f.accent }}
                >
                  {f.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-black tracking-widest" style={{ color: f.accent }}>
                      {f.number}
                    </span>
                    <h3 className="text-white text-lg font-black">{f.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const career = [
  { year: '〜2015', label: 'ルーマニア プロリーグ所属' },
  { year: '〜2018', label: 'ボスニア プロリーグ所属' },
  { year: '帰国後', label: 'アジリティ専門コーチとして活動開始' },
  { year: '現在', label: 'BRZINAアジリティ塾 主宰' },
]

export default function CoachProfile() {
  return (
    <section className="py-24 px-5 bg-[#0d0d0d]">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase mb-3">
            Coach
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
            コーチプロフィール
          </h2>
        </div>

        {/* Profile card */}
        <div className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden">
          {/* Coach image placeholder */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/7] bg-gradient-to-br from-[#1a1a1a] to-[#111] flex flex-col items-center justify-center gap-4 border-b border-white/5">
            <div className="w-24 h-24 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center">
              <svg className="w-12 h-12 text-[#d4af37]/40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
            <span className="text-[#d4af37]/30 text-sm">コーチ写真イメージ</span>

            {/* Pro badge */}
            <div className="absolute top-4 right-4 bg-[#d4af37] text-black text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
              元プロ選手
            </div>
          </div>

          {/* Profile info */}
          <div className="p-6 sm:p-8">
            {/* Name */}
            <div className="mb-6">
              <h3 className="text-white text-2xl font-black mb-1">吉川 幸汰</h3>
              <p className="text-[#d4af37] text-sm font-semibold tracking-wider">
                KOTA YOSHIKAWA
              </p>
            </div>

            {/* Message */}
            <blockquote className="relative border-l-2 border-[#d4af37] pl-5 mb-8">
              <p className="text-gray-300 text-sm leading-relaxed italic">
                「足が速い子が勝つ」のではなく、「正しい動き方を知った子が勝つ」。
                海外でプロとして戦った経験から辿り着いた答えが、BRZINAのメソッドです。
                1人1人の身体の特徴に合わせて、最短で「キレ」を引き出します。
              </p>
            </blockquote>

            {/* Career timeline */}
            <div>
              <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-4">Career</p>
              <div className="flex flex-col gap-3">
                {career.map((item) => (
                  <div key={item.year} className="flex items-center gap-4">
                    <span className="flex-shrink-0 text-[#d4af37] text-xs font-black w-20 text-right">
                      {item.year}
                    </span>
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-2 h-2 rounded-full bg-[#d4af37] flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Country flags area */}
            <div className="flex gap-3 mt-8 pt-6 border-t border-white/5">
              {[
                { code: '🇷🇴', label: 'ルーマニア' },
                { code: '🇧🇦', label: 'ボスニア' },
                { code: '🇯🇵', label: '日本' },
              ].map((country) => (
                <div
                  key={country.label}
                  className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1.5"
                >
                  <span className="text-base">{country.code}</span>
                  <span className="text-gray-400 text-xs">{country.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

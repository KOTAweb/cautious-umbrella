const details = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    label: '開催日',
    value: '毎週水曜日',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: '場所',
    value: '谷田部多目的広場',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: '対象',
    value: '小学生（全学年）',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: '月会費',
    value: '¥5,000（月4回）',
    highlight: true,
  },
]

export default function Schedule() {
  return (
    <section className="py-24 px-5 bg-[#0a0a0a]" id="schedule">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase mb-3">
            Overview
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
            開催概要・料金
          </h2>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {details.map((item) => (
            <div
              key={item.label}
              className={`rounded-2xl p-5 border flex items-center gap-4 ${
                item.highlight
                  ? 'bg-[#d4af37]/10 border-[#d4af37]/40'
                  : 'bg-[#111] border-white/5'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  item.highlight ? 'bg-[#d4af37]/20 text-[#d4af37]' : 'bg-white/5 text-gray-400'
                }`}
              >
                {item.icon}
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-0.5">{item.label}</p>
                <p className={`font-black text-base ${item.highlight ? 'text-[#d4af37]' : 'text-white'}`}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="rounded-2xl overflow-hidden border border-white/5 bg-[#111]">
          <div className="h-48 flex flex-col items-center justify-center gap-3 text-gray-600">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <span className="text-sm">地図イメージ / 谷田部多目的広場</span>
          </div>
          <div className="px-5 py-4 border-t border-white/5">
            <p className="text-gray-400 text-sm">
              <span className="text-white font-bold">アクセス：</span>
              つくば市谷田部 多目的広場（詳細はLINEでお伝えします）
            </p>
          </div>
        </div>

        {/* Flow steps */}
        <div className="mt-12">
          <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-6 text-center">
            参加までの流れ
          </p>
          <div className="flex flex-col gap-0">
            {[
              { step: '01', title: 'LINEで友だち追加', desc: '公式LINEに登録するだけでOK' },
              { step: '02', title: '無料体験を予約', desc: '希望日程をメッセージで送信' },
              { step: '03', title: '体験参加', desc: 'ウェア・シューズがあればOK' },
              { step: '04', title: '入会手続き', desc: '気に入ったらそのまま入会可能' },
            ].map((item, i, arr) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#d4af37] text-xs font-black">{item.step}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px flex-1 bg-[#d4af37]/15 my-1" style={{ minHeight: '28px' }} />
                  )}
                </div>
                <div className="pb-7">
                  <p className="text-white font-bold text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a0a] px-5 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo area */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xl font-black tracking-widest text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(90deg, #d4af37, #e8ff00)' }}
              >
                BRZINA
              </span>
              <span className="text-white text-sm font-bold">アジリティ塾</span>
            </div>
            <p className="text-gray-600 text-xs">元プロ直伝・サッカー特化型アジリティスクール</p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center sm:items-end gap-2">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[#06C755] text-sm font-bold hover:underline"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
              </svg>
              公式LINE
            </a>
            <p className="text-gray-700 text-xs">毎週水曜日 / 谷田部多目的広場</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-gray-700 text-xs">
            © 2024 BRZINAアジリティ塾. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

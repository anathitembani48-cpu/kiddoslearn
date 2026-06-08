import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import numbers from '@/data/numbers'

export const Route = createFileRoute('/numbers/')({
  component: NumbersPage,
})

function NumbersPage() {
  const [selected, setSelected] = useState<number | null>(null)
  const selectedNum = numbers.find((n) => n.numeral === selected)

  return (
    <div className="min-h-screen py-10 px-4">
      {/* Page Header */}
      <div className="max-w-5xl mx-auto text-center mb-10">
        <div className="text-7xl mb-4 animate-bounce-gentle inline-block">🔢</div>
        <h1
          className="text-5xl md:text-6xl font-bold mb-4"
          style={{ fontFamily: "'Fredoka One', cursive", color: '#1d4ed8' }}
        >
          Numbers 1 to 20
        </h1>
        <p
          className="text-xl text-blue-600 font-semibold"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Tap a number to see it up close! 👆
        </p>
      </div>

      {/* Selected number spotlight */}
      {selectedNum && (
        <div
          className="max-w-sm mx-auto mb-10 animate-pop-in"
          key={selectedNum.numeral}
        >
          <div
            className={`bg-gradient-to-br ${selectedNum.color} rounded-3xl p-8 text-center shadow-2xl border-4 border-white`}
          >
            <div
              className="text-9xl font-bold text-white drop-shadow-lg mb-2"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {selectedNum.numeral}
            </div>
            <div
              className="text-4xl text-white font-bold mb-4"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {selectedNum.word}
            </div>
            {/* Emoji dots */}
            <div className="flex flex-wrap justify-center gap-2 max-w-xs mx-auto">
              {Array.from({ length: selectedNum.numeral }).map((_, i) => (
                <span
                  key={i}
                  className="text-2xl animate-pop-in"
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  {selectedNum.emoji}
                </span>
              ))}
            </div>
            <button
              onClick={() => setSelected(null)}
              className="mt-5 bg-white/30 hover:bg-white/50 text-white font-bold px-5 py-2 rounded-full transition-all duration-200 hover:scale-105 border-2 border-white/50"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}

      {/* Numbers Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-3">
        {numbers.map((num, i) => (
          <button
            key={num.numeral}
            onClick={() => setSelected(num.numeral === selected ? null : num.numeral)}
            className={`
              card-hover rounded-2xl overflow-hidden shadow-lg border-4 transition-all duration-200
              animate-slide-up cursor-pointer
              ${num.numeral === selected ? 'border-yellow-400 scale-110 shadow-yellow-300 shadow-xl' : 'border-white'}
            `}
            style={{ animationDelay: `${i * 0.04}s`, opacity: 0 }}
          >
            <div className={`bg-gradient-to-br ${num.color} p-3 text-center`}>
              <div
                className="text-3xl font-bold text-white drop-shadow"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                {num.numeral}
              </div>
              <div className="text-xl mt-1">{num.emoji}</div>
              <div
                className="text-white text-xs font-bold mt-1 opacity-90"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {num.word}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Tip */}
      <div
        className="max-w-md mx-auto mt-10 text-center bg-blue-100 border-4 border-blue-300 rounded-3xl p-5"
      >
        <p
          className="text-blue-700 font-bold text-lg"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          🌟 Tip: Click any number to see how many {numbers[0].emoji} there are!
        </p>
      </div>

      {/* Back home */}
      <div className="text-center mt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-transform no-underline"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          🏠 Back to Home
        </Link>
      </div>
    </div>
  )
}

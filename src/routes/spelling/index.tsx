import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import alphabet from '@/data/alphabet'

export const Route = createFileRoute('/spelling/')({
  component: SpellingPage,
})

function SpellingPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const selectedEntry = alphabet.find((a) => a.letter === selected)

  return (
    <div className="min-h-screen py-10 px-4">
      {/* Page Header */}
      <div className="max-w-5xl mx-auto text-center mb-10">
        <div className="text-7xl mb-4 animate-bounce-gentle inline-block">📝</div>
        <h1
          className="text-5xl md:text-6xl font-bold mb-4"
          style={{ fontFamily: "'Fredoka One', cursive", color: '#15803d' }}
        >
          ABC Alphabet
        </h1>
        <p
          className="text-xl text-green-600 font-semibold"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Tap a letter to learn a new word! 🔤
        </p>
      </div>

      {/* Selected letter spotlight */}
      {selectedEntry && (
        <div
          className="max-w-sm mx-auto mb-10 animate-pop-in"
          key={selectedEntry.letter}
        >
          <div
            className={`bg-gradient-to-br ${selectedEntry.color} rounded-3xl p-8 text-center shadow-2xl border-4 border-white`}
          >
            {/* Letter */}
            <div
              className="text-9xl font-bold text-white drop-shadow-lg leading-none"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {selectedEntry.letter}
            </div>
            <div className="text-8xl my-4 animate-float">
              {selectedEntry.emoji}
            </div>
            <div
              className="text-4xl text-white font-bold"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {selectedEntry.word}
            </div>
            {/* Spell it out */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {selectedEntry.word.split('').map((char, i) => (
                <span
                  key={i}
                  className="bg-white/30 border-2 border-white/50 text-white font-bold text-xl w-10 h-10 rounded-xl flex items-center justify-center animate-pop-in"
                  style={{
                    fontFamily: "'Fredoka One', cursive",
                    animationDelay: `${i * 0.08}s`,
                  }}
                >
                  {char}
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

      {/* Alphabet Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9 gap-3">
        {alphabet.map((entry, i) => (
          <button
            key={entry.letter}
            onClick={() => setSelected(entry.letter === selected ? null : entry.letter)}
            className={`
              card-hover rounded-2xl overflow-hidden shadow-lg border-4 transition-all duration-200
              animate-slide-up cursor-pointer text-left w-full
              ${entry.letter === selected ? 'border-yellow-400 scale-110 shadow-yellow-300 shadow-xl' : 'border-white'}
            `}
            style={{ animationDelay: `${i * 0.03}s`, opacity: 0 }}
          >
            <div className={`bg-gradient-to-br ${entry.color} p-3 text-center`}>
              <div
                className="text-3xl font-bold text-white drop-shadow leading-none"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                {entry.letter}
              </div>
              <div className="text-2xl mt-1">{entry.emoji}</div>
              <div
                className="text-white text-xs font-bold mt-1 opacity-90 truncate"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {entry.word}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Full alphabet strip */}
      <div className="max-w-4xl mx-auto mt-12">
        <div
          className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl p-6 text-center shadow-xl border-4 border-white"
        >
          <h3
            className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            The Full Alphabet 🎉
          </h3>
          <div
            className="text-3xl md:text-4xl font-bold text-white tracking-widest"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            {alphabet.map((a) => a.letter).join(' ')}
          </div>
        </div>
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

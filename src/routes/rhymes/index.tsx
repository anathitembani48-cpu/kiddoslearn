import { Link, createFileRoute } from '@tanstack/react-router'
import rhymes from '@/data/rhymes'

export const Route = createFileRoute('/rhymes/')({
  component: RhymesPage,
})

function RhymesPage() {
  return (
    <div className="min-h-screen py-10 px-4">
      {/* Page Header */}
      <div
        className="max-w-5xl mx-auto text-center mb-12"
      >
        <div className="text-7xl mb-4 animate-bounce-gentle inline-block">🎵</div>
        <h1
          className="text-5xl md:text-6xl font-bold mb-4"
          style={{ fontFamily: "'Fredoka One', cursive", color: '#be185d' }}
        >
          Nursery Rhymes
        </h1>
        <p
          className="text-xl text-pink-600 font-semibold"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Click on a rhyme to read and sing along! 🎶
        </p>
      </div>

      {/* Rhyme Cards Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {rhymes.map((rhyme, i) => (
          <Link
            key={rhyme.id}
            to="/rhymes/$rhymeId"
            params={{ rhymeId: rhyme.id }}
            className="no-underline block"
          >
            <div
              className="card-hover rounded-3xl overflow-hidden shadow-lg border-4 border-white animate-slide-up bg-white"
              style={{ animationDelay: `${i * 0.08}s`, opacity: 0 }}
            >
              {/* Top gradient */}
              <div className={`bg-gradient-to-br ${rhyme.color} p-6 text-center`}>
                <span
                  className="text-6xl inline-block animate-float"
                  style={{ animationDelay: `${i * 0.25}s` }}
                >
                  {rhyme.emoji}
                </span>
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h2
                  className="text-lg font-bold text-gray-800 mb-2 leading-tight"
                  style={{ fontFamily: "'Fredoka One', cursive" }}
                >
                  {rhyme.title}
                </h2>
                <p
                  className="text-sm text-gray-500 italic"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                >
                  "{rhyme.preview}"
                </p>
                <div
                  className="mt-3 inline-block bg-gradient-to-r from-pink-400 to-rose-500 text-white text-sm font-bold px-4 py-2 rounded-full"
                >
                  Read It! 📖
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Back home */}
      <div className="text-center mt-12">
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

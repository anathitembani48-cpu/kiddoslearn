import { Link, createFileRoute } from '@tanstack/react-router'
import rhymes from '@/data/rhymes'

export const Route = createFileRoute('/rhymes/$rhymeId')({
  component: RhymeDetailPage,
})

function RhymeDetailPage() {
  const { rhymeId } = Route.useParams()
  const rhyme = rhymes.find((r) => r.id === rhymeId)

  if (!rhyme) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="text-7xl mb-4">🤔</div>
        <h1
          className="text-4xl font-bold text-gray-700 mb-4"
          style={{ fontFamily: "'Fredoka One', cursive" }}
        >
          Oops! Rhyme not found!
        </h1>
        <Link
          to="/rhymes"
          className="bg-pink-500 text-white font-bold px-8 py-4 rounded-full text-xl no-underline hover:bg-pink-600 transition-colors"
        >
          ← Back to Rhymes
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <Link
          to="/rhymes"
          className="inline-flex items-center gap-2 text-pink-600 font-bold text-lg no-underline hover:text-pink-800 transition-colors mb-8 group"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
          Back to all rhymes
        </Link>

        {/* Rhyme Card */}
        <div
          className="rounded-3xl overflow-hidden shadow-2xl animate-pop-in border-4 border-white"
        >
          {/* Header gradient */}
          <div
            className={`bg-gradient-to-br ${rhyme.color} p-10 text-center relative overflow-hidden`}
          >
            {/* Background floating decorations */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {['✨', '⭐', '🌟', '✨'].map((s, i) => (
                <span
                  key={i}
                  className="absolute text-3xl opacity-30 animate-float"
                  style={{
                    left: `${i * 25 + 5}%`,
                    top: `${i % 2 === 0 ? '10%' : '60%'}`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            <span className="text-9xl inline-block animate-float relative z-10">
              {rhyme.emoji}
            </span>

            <h1
              className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mt-4 relative z-10"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              {rhyme.title}
            </h1>
          </div>

          {/* Rhyme text */}
          <div className="bg-white p-8 md:p-12">
            <div
              className="text-2xl md:text-3xl leading-loose text-gray-700 text-center"
              style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}
            >
              {rhyme.lines.map((line, i) =>
                line === '' ? (
                  <div key={i} className="h-6" />
                ) : (
                  <p
                    key={i}
                    className="mb-1 animate-slide-up"
                    style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}
                  >
                    {line}
                  </p>
                )
              )}
            </div>

            {/* Decorative stars */}
            <div className="flex justify-center gap-3 text-3xl mt-8">
              {['⭐', '🌟', '⭐', '🌟', '⭐'].map((s, i) => (
                <span
                  key={i}
                  className="animate-sparkle inline-block"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation between rhymes */}
        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          {rhymes.map((r) => (
            <Link
              key={r.id}
              to="/rhymes/$rhymeId"
              params={{ rhymeId: r.id }}
              className={`
                text-2xl p-3 rounded-2xl border-4 transition-all duration-200 no-underline
                hover:scale-110 hover:shadow-lg
                ${r.id === rhymeId
                  ? 'border-pink-500 bg-pink-100 scale-110 shadow-lg'
                  : 'border-gray-200 bg-white'}
              `}
              title={r.title}
            >
              {r.emoji}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

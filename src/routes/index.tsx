import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const sections = [
  {
    to: '/rhymes',
    emoji: '🎵',
    title: 'Nursery Rhymes',
    description: 'Sing along to classic rhymes like Twinkle Twinkle and Humpty Dumpty!',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    border: 'border-pink-300',
    shadow: 'hover:shadow-pink-300',
    badge: '8 Rhymes',
    badgeColor: 'bg-pink-200 text-pink-800',
  },
  {
    to: '/numbers',
    emoji: '🔢',
    title: 'Numbers 1–20',
    description: 'Count and learn numbers from 1 to 20 with fun emoji friends!',
    color: 'from-blue-400 to-indigo-500',
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    shadow: 'hover:shadow-blue-300',
    badge: '20 Numbers',
    badgeColor: 'bg-blue-200 text-blue-800',
  },
  {
    to: '/spelling',
    emoji: '📝',
    title: 'ABC Spelling',
    description: 'Explore the full alphabet with fun words and pictures for every letter!',
    color: 'from-green-400 to-emerald-500',
    bg: 'bg-green-50',
    border: 'border-green-300',
    shadow: 'hover:shadow-green-300',
    badge: 'A to Z',
    badgeColor: 'bg-green-200 text-green-800',
  },
]

const floatingEmojis = ['⭐', '🌈', '🎈', '🌟', '🎉', '🦋', '🌸', '🎊']

function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ── Hero Section ── */}
      <section
        className="relative overflow-hidden py-16 px-4 text-center"
        style={{
          background: 'linear-gradient(160deg, #fef3c7 0%, #fde8ff 50%, #dbeafe 100%)',
        }}
      >
        {/* Floating background emojis */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {floatingEmojis.map((emoji, i) => (
            <span
              key={i}
              className="absolute text-4xl opacity-20 animate-float"
              style={{
                left: `${(i * 13 + 5) % 95}%`,
                top: `${(i * 17 + 10) % 80}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${3 + (i % 3)}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="flex justify-center mb-4">
            <span className="text-7xl animate-bounce-gentle inline-block">🌈</span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold mb-4 rainbow-text"
            style={{ fontFamily: "'Fredoka One', cursive", lineHeight: 1.1 }}
          >
            Welcome to KiddoLearn!
          </h1>

          <p
            className="text-xl md:text-2xl text-purple-700 font-bold mb-6"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            The most fun place to learn rhymes, numbers & the alphabet! 🎓
          </p>

          {/* Star decorations */}
          <div className="flex justify-center gap-2 text-3xl">
            {['⭐', '🌟', '✨', '🌟', '⭐'].map((s, i) => (
              <span
                key={i}
                className="animate-sparkle inline-block"
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section Cards ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2
          className="text-center text-4xl font-bold text-purple-700 mb-12"
          style={{ fontFamily: "'Fredoka One', cursive" }}
        >
          What would you like to learn today? 🤔
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sections.map((section, i) => (
            <Link
              key={section.to}
              to={section.to}
              className="no-underline block"
            >
              <div
                className={`
                  card-hover rounded-3xl border-4 ${section.border} ${section.bg}
                  overflow-hidden shadow-xl ${section.shadow}
                  animate-slide-up
                `}
                style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}
              >
                {/* Card top gradient band */}
                <div
                  className={`bg-gradient-to-r ${section.color} p-8 text-center`}
                >
                  <span
                    className="text-8xl inline-block animate-bounce-gentle"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  >
                    {section.emoji}
                  </span>
                </div>

                {/* Card body */}
                <div className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    <span
                      className={`${section.badgeColor} text-sm font-bold px-3 py-1 rounded-full`}
                    >
                      {section.badge}
                    </span>
                  </div>

                  <h3
                    className="text-3xl font-bold text-gray-800 mb-3"
                    style={{ fontFamily: "'Fredoka One', cursive" }}
                  >
                    {section.title}
                  </h3>

                  <p
                    className="text-gray-600 text-lg leading-relaxed"
                    style={{ fontFamily: "'Nunito', sans-serif" }}
                  >
                    {section.description}
                  </p>

                  <div
                    className={`
                      mt-5 inline-block bg-gradient-to-r ${section.color}
                      text-white font-bold text-lg px-6 py-3 rounded-full
                      shadow-md transition-transform duration-200 hover:scale-105
                    `}
                    style={{ fontFamily: "'Nunito', sans-serif" }}
                  >
                    Let's Go! →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Fun Facts Banner ── */}
      <section
        className="py-12 px-4 text-center"
        style={{
          background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)',
        }}
      >
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-8 drop-shadow"
          style={{ fontFamily: "'Fredoka One', cursive" }}
        >
          Did You Know? 🤩
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { emoji: '🎵', fact: 'Singing rhymes helps you remember words!', bg: 'bg-white/20' },
            { emoji: '🔢', fact: 'Numbers help us count everything around us!', bg: 'bg-white/20' },
            { emoji: '📝', fact: 'Knowing the alphabet is the first step to reading!', bg: 'bg-white/20' },
          ].map((item, i) => (
            <div
              key={i}
              className={`${item.bg} backdrop-blur-sm rounded-2xl p-5 border-2 border-white/30`}
            >
              <div className="text-4xl mb-3">{item.emoji}</div>
              <p
                className="text-white font-bold text-lg"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {item.fact}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

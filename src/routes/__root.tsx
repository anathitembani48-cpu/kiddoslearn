import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'KiddoLearn - Fun Learning for Kids' },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/', label: '🏠 Home', color: 'hover:bg-yellow-400' },
  { to: '/rhymes', label: '🎵 Rhymes', color: 'hover:bg-pink-400' },
  { to: '/numbers', label: '🔢 Numbers', color: 'hover:bg-blue-400' },
  { to: '/spelling', label: '📝 Spelling', color: 'hover:bg-green-400' },
]

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-amber-50 dotted-bg">
        {/* ── Nav Bar ── */}
        <nav
          className="sticky top-0 z-50 shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #f43f5e 0%, #f97316 25%, #eab308 50%, #22c55e 75%, #3b82f6 100%)',
            backgroundSize: '300% 300%',
            animation: 'rainbow-bg 6s ease infinite',
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group no-underline">
              <span
                className="text-3xl animate-bounce-gentle inline-block"
                style={{ animationDelay: '0s' }}
              >
                🌈
              </span>
              <span
                className="font-bold text-white drop-shadow-md text-2xl tracking-wide"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                KiddoLearn
              </span>
            </Link>

            {/* Nav Links */}
            <div className="flex items-center gap-2 flex-wrap">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`
                    px-4 py-2 rounded-full font-bold text-sm text-white
                    bg-white/20 backdrop-blur-sm border-2 border-white/40
                    transition-all duration-200 hover:scale-110 hover:bg-white/40
                    hover:shadow-lg active:scale-95 no-underline
                  `}
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                  activeProps={{ className: 'bg-white/50 border-white shadow-inner scale-105' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* ── Main Content ── */}
        <main className="min-h-screen">
          <Outlet />
        </main>

        {/* ── Footer ── */}
        <footer className="mt-16 py-8 text-center"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          }}
        >
          <div className="flex justify-center gap-3 text-3xl mb-3">
            {['🌟', '🎈', '🌈', '🎉', '⭐', '🎊', '🌸'].map((emoji, i) => (
              <span
                key={i}
                className="animate-bounce-gentle inline-block"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {emoji}
              </span>
            ))}
          </div>
          <p
            className="text-white font-bold text-lg"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            KiddoLearn — Learning is Fun! 🎓
          </p>
          <p className="text-white/70 text-sm mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Made with ❤️ for little learners everywhere
          </p>
        </footer>

        <Scripts />
      </body>
    </html>
  )
}

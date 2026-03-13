import { Link, useLocation } from 'react-router-dom'

/**
 * Navbar — Fixed top navigation bar.
 * Shows logo, desktop nav links, and mobile hamburger toggle.
 */
export default function Navbar({ onMenuClick }) {
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/introduction', label: 'Intro' },
    { to: '/techniques', label: 'Techniques' },
    { to: '/examples', label: 'Examples' },
    { to: '/best-practices', label: 'Best Practices' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 bg-[#0a0a12]/90 backdrop-blur-md border-b border-[#252540]">
      <div className="flex items-center h-full px-4 gap-4">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg border border-[#252540] text-[#6b6b90] hover:text-[#b0b0c8] hover:border-[#32325a] transition-colors"
          aria-label="Toggle sidebar"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect y="1" width="14" height="1.5" rx="0.75" fill="currentColor"/>
            <rect y="6.25" width="14" height="1.5" rx="0.75" fill="currentColor"/>
            <rect y="11.5" width="14" height="1.5" rx="0.75" fill="currentColor"/>
          </svg>
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <span className="text-[#7c6fff] text-lg">⚡</span>
          <span
            className="font-display font-bold text-[15px] text-[#e0e0f0] tracking-tight
              group-hover:text-white transition-colors"
          >
            PromptCraft
          </span>
          <span className="hidden sm:inline text-[10px] font-display font-semibold tracking-widest
            uppercase text-[#7c6fff] bg-[#7c6fff]/10 border border-[#7c6fff]/25 px-2 py-0.5 rounded-full">
            BETA
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-display text-[13px] font-medium px-3 py-1.5 rounded-lg transition-all
                ${location.pathname === link.to
                  ? 'text-[#a89fff] bg-[#7c6fff]/12'
                  : 'text-[#6b6b90] hover:text-[#b0b0c8] hover:bg-white/5'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 font-display text-[12px] font-semibold
              text-[#6b6b90] hover:text-[#b0b0c8] border border-[#252540] hover:border-[#32325a]
              px-3 py-1.5 rounded-lg transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}

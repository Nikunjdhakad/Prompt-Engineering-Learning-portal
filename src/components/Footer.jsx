import { Link } from 'react-router-dom'

/**
 * Footer — Bottom of every page.
 */
export default function Footer() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/introduction', label: 'Introduction' },
    { to: '/techniques', label: 'Techniques' },
    { to: '/examples', label: 'Examples' },
    { to: '/best-practices', label: 'Best Practices' },
  ]

  return (
    <footer className="border-t border-[#252540] mt-16 py-10 px-8">
      <div className="max-w-4xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center
          justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[#7c6fff]">⚡</span>
              <span className="font-display font-bold text-[15px] text-[#e0e0f0]">PromptCraft</span>
            </div>
            <p className="font-display text-[12px] text-[#444466]">
              A free educational portal for learning Prompt Engineering.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="font-display text-[12px] text-[#444466] hover:text-[#a89fff]
                  transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-[#252540] pt-6 flex flex-col sm:flex-row
          items-center justify-between gap-3">
          <p className="font-display text-[11px] text-[#333355]">
            © {new Date().getFullYear()} PromptCraft · Built for Innovations House Technologies
          </p>
          <p className="font-display text-[11px] text-[#333355]">
            React · Vite · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

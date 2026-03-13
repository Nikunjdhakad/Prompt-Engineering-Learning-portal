import { NavLink } from 'react-router-dom'

/**
 * Sidebar — Persistent left-side navigation.
 * Collapses to off-canvas drawer on mobile.
 */

const navSections = [
  {
    label: 'Getting Started',
    items: [
      { to: '/', icon: '🏠', label: 'Home' },
      { to: '/introduction', icon: '📖', label: 'Introduction', badge: null },
    ],
  },
  {
    label: 'Core Content',
    items: [
      { to: '/techniques', icon: '🛠️', label: 'Techniques', badge: '4' },
      { to: '/examples', icon: '✨', label: 'Examples' },
    ],
  },
  {
    label: 'Reference',
    items: [
      { to: '/best-practices', icon: '✅', label: 'Best Practices' },
    ],
  },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`fixed top-14 left-0 bottom-0 z-40 w-64 bg-[#0e0e1a] border-r border-[#252540]
        sidebar-scroll transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
    >
      <div className="py-4">
        {navSections.map((section) => (
          <div key={section.label} className="mb-1">
            {/* Section label */}
            <p className="font-display text-[10px] font-bold tracking-[0.15em] uppercase
              text-[#444466] px-5 py-2">
              {section.label}
            </p>

            {/* Nav items */}
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-5 py-2 mx-2 rounded-lg font-display text-[13.5px]
                  font-medium border-l-2 transition-all
                  ${isActive
                    ? 'text-[#a89fff] bg-[#7c6fff]/10 border-[#7c6fff]'
                    : 'text-[#6b6b90] border-transparent hover:text-[#b0b0c8] hover:bg-white/4'
                  }`
                }
              >
                <span className="text-[14px] w-5 text-center">{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold bg-[#7c6fff] text-white
                    px-1.5 py-0.5 rounded-full leading-none">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom promo box */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="rounded-xl border border-[#7c6fff]/20 bg-[#7c6fff]/6 p-4">
          <p className="font-display text-[11px] font-bold uppercase tracking-widest text-[#7c6fff] mb-1">
            Pro Tip
          </p>
          <p className="text-[13px] text-[#6b6b90] leading-relaxed font-body">
            Prompt engineering is iterative. Always test and refine.
          </p>
        </div>
      </div>
    </aside>
  )
}

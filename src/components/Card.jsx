import { Link } from 'react-router-dom'

/**
 * Card — Reusable card component with multiple variants.
 *
 * Props:
 *   icon        — emoji or node for the card icon
 *   title       — card heading
 *   description — body text
 *   to          — if provided, wraps card in a <Link>
 *   tag         — optional label badge (e.g. "Beginner")
 *   tagColor    — "violet" | "cyan" | "amber" | "emerald" (default: "violet")
 *   onClick     — optional click handler
 *   className   — extra tailwind classes
 */
export default function Card({
  icon,
  title,
  description,
  to,
  tag,
  tagColor = 'violet',
  onClick,
  className = '',
  children,
}) {
  const tagStyles = {
    violet: 'bg-[#7c6fff]/12 text-[#a89fff] border-[#7c6fff]/25',
    cyan:   'bg-[#38d9f5]/10 text-[#38d9f5] border-[#38d9f5]/25',
    amber:  'bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/25',
    emerald:'bg-[#34d399]/10 text-[#34d399] border-[#34d399]/25',
  }

  const inner = (
    <div
      className={`group relative rounded-2xl border border-[#252540] bg-[#0e0e1a]
        bg-card-shine p-6 transition-all duration-300
        hover:border-[#7c6fff]/50 hover:shadow-card-hover hover:-translate-y-0.5
        ${to || onClick ? 'cursor-pointer' : ''}
        ${className}`}
      onClick={onClick}
    >
      {/* Subtle glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-[#7c6fff]/0 group-hover:bg-[#7c6fff]/4
        transition-all duration-300 pointer-events-none" />

      {/* Icon */}
      {icon && (
        <div className="text-3xl mb-4 leading-none">{icon}</div>
      )}

      {/* Tag */}
      {tag && (
        <span className={`inline-block font-display text-[10px] font-bold tracking-widest
          uppercase px-2.5 py-1 rounded-full border mb-3 ${tagStyles[tagColor]}`}>
          {tag}
        </span>
      )}

      {/* Title */}
      {title && (
        <h3 className="font-display font-bold text-[15px] text-[#e0e0f0] mb-2 leading-snug
          group-hover:text-white transition-colors">
          {title}
        </h3>
      )}

      {/* Description */}
      {description && (
        <p className="text-[14px] text-[#5a5a78] leading-relaxed font-display font-normal">
          {description}
        </p>
      )}

      {children}

      {/* Arrow for linked cards */}
      {to && (
        <div className="mt-4 flex items-center gap-1 font-display text-[12px] font-semibold
          text-[#7c6fff] group-hover:gap-2 transition-all">
          Learn more
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </div>
  )

  if (to) {
    return <Link to={to} className="block no-underline">{inner}</Link>
  }

  return inner
}

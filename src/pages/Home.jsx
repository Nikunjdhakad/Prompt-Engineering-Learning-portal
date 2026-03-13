import { Link } from 'react-router-dom'
import Card from '../components/Card'

/**
 * Home — Landing page with hero, stats, and topic cards.
 */

// Stat data
const stats = [
  { num: '5',   label: 'Core Chapters' },
  { num: '7+',  label: 'Techniques' },
  { num: '30+', label: 'Code Examples' },
  { num: 'Free', label: 'Always' },
]

// Topic cards linking to each chapter
const topicCards = [
  {
    icon: '📖',
    title: 'Introduction',
    description: 'What prompt engineering is, why it matters, and where it is used across AI applications.',
    to: '/introduction',
    tag: 'Beginner',
    tagColor: 'emerald',
  },
  {
    icon: '🛠️',
    title: 'Techniques',
    description: 'Zero-shot, few-shot, chain-of-thought, role prompting — explained with clear examples.',
    to: '/techniques',
    tag: 'Intermediate',
    tagColor: 'amber',
  },
  {
    icon: '✨',
    title: 'Examples',
    description: 'Real-world prompt templates for coding, writing, analysis, and data extraction.',
    to: '/examples',
    tag: 'Practical',
    tagColor: 'cyan',
  },
  {
    icon: '✅',
    title: 'Best Practices',
    description: "Proven principles and common anti-patterns — what works and what doesn't in production.",
    to: '/best-practices',
    tag: 'Reference',
    tagColor: 'violet',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-6 sm:px-10 pt-16 pb-14 bg-grid">
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px]
          bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(124,111,255,0.18),transparent)]
          pointer-events-none" />

        <div className="relative max-w-4xl mx-auto">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-5 animate-fade-up">
            <span className="h-px w-6 bg-[#7c6fff]" />
            <span className="font-mono text-[11px] tracking-widest text-[#7c6fff] uppercase">
              Learning Portal
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl
            text-[#e8e8f8] leading-[1.08] mb-5 animate-fade-up"
            style={{ animationDelay: '60ms' }}>
            Master the Art of{' '}
            <span className="gradient-text">Prompt Engineering</span>
          </h1>

          {/* Subheading */}
          <p className="font-body text-[18px] sm:text-xl text-[#6b6b90] max-w-xl mb-8 italic
            animate-fade-up leading-relaxed"
            style={{ animationDelay: '120ms' }}>
            A structured, practical guide to communicating with AI systems —
            from first principles to production-ready techniques.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '180ms' }}>
            <Link
              to="/introduction"
              className="inline-flex items-center gap-2 font-display font-bold text-[13px]
                uppercase tracking-wider bg-[#7c6fff] text-white px-6 py-3 rounded-xl
                hover:bg-[#6a5eee] transition-all shadow-glow-sm hover:shadow-glow
                hover:-translate-y-px"
            >
              Start Learning
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M9 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link
              to="/techniques"
              className="inline-flex items-center gap-2 font-display font-bold text-[13px]
                uppercase tracking-wider text-[#6b6b90] border border-[#252540] px-6 py-3
                rounded-xl hover:text-[#b0b0c8] hover:border-[#32325a] transition-all"
            >
              View Techniques
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        {/* ── Stats ── */}
        <section className="grid grid-cols-2 sm:grid-cols-4 border border-[#252540]
          rounded-2xl overflow-hidden my-12 animate-fade-up" style={{ animationDelay: '240ms' }}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 text-center ${i < stats.length - 1 ? 'border-r border-[#252540]' : ''}`}
            >
              <span className="block font-display font-extrabold text-2xl text-[#a89fff] mb-1">
                {s.num}
              </span>
              <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-[#444466]">
                {s.label}
              </span>
            </div>
          ))}
        </section>

        {/* ── Topic Cards ── */}
        <section className="mb-16">
          <h2 className="font-display font-bold text-xl text-[#e0e0f0] mb-2">
            What You'll Learn
          </h2>
          <p className="font-body text-[16px] text-[#5a5a78] mb-7 italic">
            Explore all chapters — designed for both beginners and working developers.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 stagger">
            {topicCards.map(card => (
              <Card key={card.to} {...card} className="animate-fade-up" />
            ))}
          </div>
        </section>

        {/* ── What is Prompt Engineering banner ── */}
        <section className="rounded-2xl border border-[#252540] bg-[#0e0e1a] p-8 mb-16
          relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64
            bg-[radial-gradient(circle,rgba(124,111,255,0.1),transparent_70%)]
            pointer-events-none" />
          <div className="relative">
            <div className="font-mono text-[10px] tracking-widest text-[#7c6fff] uppercase mb-3">
              Quick Definition
            </div>
            <h2 className="font-display font-bold text-xl text-[#e0e0f0] mb-3">
              What is Prompt Engineering?
            </h2>
            <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-5 italic max-w-xl">
              Prompt engineering is the practice of designing and refining natural language inputs to
              guide AI language models toward producing accurate, useful, and contextually appropriate outputs.
            </p>
            <Link
              to="/introduction"
              className="font-display text-[13px] font-semibold text-[#a89fff]
                hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              Read the full introduction →
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import Card from '../components/Card'

/**
 * Introduction — Explains what prompt engineering is, why it matters,
 * and where it is used.
 */

// Callout component for inline tips and notes
function Callout({ type = 'info', title, children }) {
  const styles = {
    info:    { border: 'border-[#38d9f5]/30', bg: 'bg-[#38d9f5]/6',  label: 'text-[#38d9f5]', icon: 'ℹ️' },
    tip:     { border: 'border-[#34d399]/30', bg: 'bg-[#34d399]/6',  label: 'text-[#34d399]', icon: '💡' },
    warning: { border: 'border-[#f5a623]/30', bg: 'bg-[#f5a623]/6',  label: 'text-[#f5a623]', icon: '⚠️' },
    key:     { border: 'border-[#7c6fff]/30', bg: 'bg-[#7c6fff]/8',  label: 'text-[#a89fff]', icon: '🔑' },
  }
  const s = styles[type]
  return (
    <div className={`flex gap-4 rounded-xl border ${s.border} ${s.bg} px-5 py-4 my-6`}>
      <span className="text-lg mt-0.5 flex-shrink-0">{s.icon}</span>
      <div>
        {title && (
          <p className={`font-display font-bold text-[11px] uppercase tracking-widest ${s.label} mb-1`}>
            {title}
          </p>
        )}
        <div className="font-body text-[16px] text-[#6b6b90] leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

// Comparison row component
function CompareRow({ without, with: withPE }) {
  return (
    <div className="grid sm:grid-cols-2 gap-px bg-[#252540] rounded-xl overflow-hidden my-1">
      <div className="bg-[#0e0e1a] px-5 py-4 flex items-start gap-3">
        <span className="text-red-400 mt-0.5 flex-shrink-0">✗</span>
        <span className="font-body text-[15px] text-[#5a5a78]">{without}</span>
      </div>
      <div className="bg-[#0e0e1a] px-5 py-4 flex items-start gap-3">
        <span className="text-[#34d399] mt-0.5 flex-shrink-0">✓</span>
        <span className="font-body text-[15px] text-[#8888a8]">{withPE}</span>
      </div>
    </div>
  )
}

const useCases = [
  { icon: '👩‍💻', title: 'Software Development',   description: 'Code generation, debugging, documentation, code review, architecture planning.', tag: 'Dev', tagColor: 'cyan' },
  { icon: '📊', title: 'Data Analysis',            description: 'Summarization, classification, extraction, report generation from raw data.', tag: 'Data', tagColor: 'violet' },
  { icon: '✍️', title: 'Content & Marketing',     description: 'Blog posts, ad copy, social media, email campaigns, brand voice consistency.', tag: 'Creative', tagColor: 'amber' },
  { icon: '🎓', title: 'Education & Research',     description: 'Tutoring, literature review, concept explanation, study material generation.', tag: 'Learning', tagColor: 'emerald' },
  { icon: '⚖️', title: 'Legal & Compliance',       description: 'Contract review, policy summarization, regulatory document analysis.', tag: 'Legal', tagColor: 'amber' },
  { icon: '🏥', title: 'Healthcare',               description: 'Medical note summarization, patient education materials, clinical decision support.', tag: 'Health', tagColor: 'emerald' },
]

export default function Introduction() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12 page-enter">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono text-[11px] text-[#444466] mb-8">
        <Link to="/" className="hover:text-[#a89fff] transition-colors">Home</Link>
        <span>/</span>
        <span className="text-[#6b6b90]">Introduction</span>
      </nav>

      {/* Page header */}
      <div className="mb-10">
        <span className="font-mono text-[11px] tracking-widest text-[#7c6fff] uppercase">
          Chapter 1
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#e8e8f8]
          mt-2 mb-4 leading-tight">
          Introduction to{' '}
          <span className="gradient-text">Prompt Engineering</span>
        </h1>
        <p className="font-body italic text-[18px] text-[#5a5a78] max-w-xl leading-relaxed">
          Why the way you talk to an AI matters more than you might think.
        </p>
      </div>

      {/* ── Section 1: What is it ── */}
      <section className="mb-12">
        <h2 className="font-display font-bold text-xl text-[#e0e0f0] pb-3
          border-b border-[#252540] mb-5">
          What is Prompt Engineering?
        </h2>

        <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-4">
          Large Language Models (LLMs) like GPT-4, Claude, and Gemini can write code, summarize documents,
          answer complex questions, and generate creative content — all from natural language instructions.
          But <strong className="text-[#b0b0c8]">the same question, asked differently, can produce wildly different results.</strong>
        </p>

        <Callout type="key" title="Core Definition">
          <strong className="text-[#b0b0c8]">Prompt Engineering</strong> is the discipline of designing,
          refining, and optimizing natural language inputs (prompts) to guide AI language models toward
          producing accurate, useful, and contextually appropriate outputs.
        </Callout>

        <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed">
          Think of an LLM as an extraordinarily knowledgeable assistant. The quality of work you get
          depends entirely on how well you brief them. A vague instruction like "write something about
          climate change" produces generic output. A well-engineered prompt specifying audience, tone,
          length, format, and key points produces something genuinely useful.
        </p>
      </section>

      {/* ── Section 2: Why it matters ── */}
      <section className="mb-12">
        <h2 className="font-display font-bold text-xl text-[#e0e0f0] pb-3
          border-b border-[#252540] mb-5">
          Why It Matters
        </h2>

        {/* Column headers */}
        <div className="grid sm:grid-cols-2 gap-px mb-1">
          <div className="font-display text-[11px] font-bold uppercase tracking-widest
            text-[#444466] px-5 py-2">Without Prompt Engineering</div>
          <div className="font-display text-[11px] font-bold uppercase tracking-widest
            text-[#444466] px-5 py-2">With Prompt Engineering</div>
        </div>

        <CompareRow without="Generic, surface-level answers"       withPE="Targeted, specific, actionable responses" />
        <CompareRow without="Inconsistent output format"           withPE="Structured, predictable, parseable format" />
        <CompareRow without="Hallucinated or incorrect facts"      withPE="Grounded, verifiable information" />
        <CompareRow without="One-size-fits-all tone and style"     withPE="Audience-appropriate communication" />
        <CompareRow without="Single-shot, isolated interactions"   withPE="Multi-turn reasoning workflows" />

        <Callout type="tip" title="Key Insight">
          A well-crafted prompt is essentially a mini program — it defines the model's role,
          context, task, constraints, and output format all at once.
        </Callout>
      </section>

      {/* ── Section 3: Where it's used ── */}
      <section className="mb-12">
        <h2 className="font-display font-bold text-xl text-[#e0e0f0] pb-3
          border-b border-[#252540] mb-5">
          Where It's Used
        </h2>

        <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-7">
          Prompt engineering applies across virtually every domain where LLMs are deployed:
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
          {useCases.map(card => (
            <Card key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* ── Section 4: A brief history ── */}
      <section className="mb-12">
        <h2 className="font-display font-bold text-xl text-[#e0e0f0] pb-3
          border-b border-[#252540] mb-5">
          A Brief History
        </h2>
        <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-4">
          Prompt engineering as a formal discipline emerged around 2020 with the release of GPT-3.
          Researchers noticed that model behavior was highly sensitive to prompt phrasing. Early
          techniques like "few-shot prompting" (providing examples in the prompt) showed dramatic
          performance improvements without any model fine-tuning.
        </p>
        <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed">
          Today it is a recognized skill in AI development, data science, and everyday productivity.
          Companies like OpenAI, Anthropic, and Google publish dedicated prompt guides, and some
          organizations hire "Prompt Engineers" specifically.
        </p>

        <Callout type="info" title="Good to Know">
          You don't need a machine learning background to become a good prompt engineer.
          Clear thinking, structured communication, and iterative testing are the core skills.
        </Callout>
      </section>

      {/* Page navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-[#252540]">
        <Link to="/" className="font-display text-[13px] font-semibold text-[#444466]
          hover:text-[#a89fff] transition-colors flex items-center gap-1.5">
          ← Home
        </Link>
        <Link to="/techniques" className="font-display text-[13px] font-semibold text-[#a89fff]
          hover:text-white transition-colors flex items-center gap-1.5">
          Techniques →
        </Link>
      </div>
    </div>
  )
}

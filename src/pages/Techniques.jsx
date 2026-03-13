import { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Techniques — Covers zero-shot, few-shot, chain-of-thought, and role prompting.
 */

// ── Reusable sub-components ──

function Callout({ type = 'info', title, children }) {
  const styles = {
    info:    { border: 'border-[#38d9f5]/30', bg: 'bg-[#38d9f5]/6',  label: 'text-[#38d9f5]', icon: 'ℹ️' },
    tip:     { border: 'border-[#34d399]/30', bg: 'bg-[#34d399]/6',  label: 'text-[#34d399]', icon: '💡' },
    warning: { border: 'border-[#f5a623]/30', bg: 'bg-[#f5a623]/6',  label: 'text-[#f5a623]', icon: '⚠️' },
    key:     { border: 'border-[#7c6fff]/30', bg: 'bg-[#7c6fff]/8',  label: 'text-[#a89fff]', icon: '🔑' },
  }
  const s = styles[type]
  return (
    <div className={`flex gap-4 rounded-xl border ${s.border} ${s.bg} px-5 py-4 my-5`}>
      <span className="text-lg mt-0.5 flex-shrink-0">{s.icon}</span>
      <div>
        {title && <p className={`font-display font-bold text-[11px] uppercase tracking-widest ${s.label} mb-1`}>{title}</p>}
        <div className="font-body text-[16px] text-[#6b6b90] leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

function CodeBlock({ label, children }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-[#252540] overflow-hidden my-5 code-block">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#131320] border-b border-[#252540]">
        <span className="font-mono text-[10px] tracking-wider text-[#444466] uppercase">{label}</span>
        <button
          onClick={handleCopy}
          className="font-display text-[11px] font-semibold text-[#7c6fff]
            hover:text-[#a89fff] transition-colors"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      {/* Body */}
      <div className="bg-[#0a0a12] px-5 py-4 overflow-x-auto">
        <pre className="text-[13px] text-[#8888a8] whitespace-pre-wrap font-mono leading-7">
          {children}
        </pre>
      </div>
    </div>
  )
}

// ── Technique tab data ──
const techniques = [
  {
    id: 'zero-shot',
    icon: '🎯',
    label: 'Zero-Shot',
    tag: 'Beginner',
    tagColor: 'text-[#34d399]',
  },
  {
    id: 'few-shot',
    icon: '📋',
    label: 'Few-Shot',
    tag: 'Intermediate',
    tagColor: 'text-[#f5a623]',
  },
  {
    id: 'cot',
    icon: '🔗',
    label: 'Chain-of-Thought',
    tag: 'Intermediate',
    tagColor: 'text-[#f5a623]',
  },
  {
    id: 'role',
    icon: '🎭',
    label: 'Role Prompting',
    tag: 'Beginner',
    tagColor: 'text-[#34d399]',
  },
]

// ── Content for each technique ──
function TechniqueContent({ id }) {
  if (id === 'zero-shot') return (
    <div className="page-enter">
      <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-4">
        Zero-shot prompting gives the model <strong className="text-[#b0b0c8]">no examples</strong> — just
        an instruction. The model relies entirely on its pre-trained knowledge to complete the task.
        It works remarkably well for simple, well-defined tasks.
      </p>
      <Callout type="key" title="When to Use">
        Use zero-shot for simple, common tasks: translation, basic summarization, sentiment classification,
        answering factual questions. If results are inconsistent, upgrade to few-shot.
      </Callout>
      <CodeBlock label="Zero-Shot — Sentiment Classification">
{`Classify the sentiment of the following review as Positive, Negative, or Neutral.

Review: "The new update completely broke my workflow. Unacceptable."

Sentiment:`}
      </CodeBlock>
      <p className="font-body text-[15px] text-[#5a5a78] italic mb-5">
        Expected output: <span className="text-[#34d399] font-mono not-italic">Negative</span>
      </p>
      <CodeBlock label="Zero-Shot — Translation">
{`Translate the following English text to French:

"The meeting is scheduled for Tuesday at 3 PM in the main conference room."`}
      </CodeBlock>
      <Callout type="tip" title="Pro Tip">
        For instruction-tuned models (GPT-4, Claude), zero-shot prompting is often sufficient.
        These models are specifically trained to follow natural language instructions.
      </Callout>
    </div>
  )

  if (id === 'few-shot') return (
    <div className="page-enter">
      <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-4">
        Few-shot prompting provides <strong className="text-[#b0b0c8]">2–10 labeled examples</strong> within
        the prompt itself. The model infers the pattern and applies it to a new input — in-context learning
        with no fine-tuning required.
      </p>
      <Callout type="key" title="Core Idea">
        Examples teach format, tone, and reasoning style far more efficiently than describing them in words.
        Show the model what you want, don't just tell it.
      </Callout>
      <CodeBlock label="Few-Shot — Sentiment Classification">
{`Classify each review as Positive, Negative, or Neutral.

Review: "Absolutely love this product! Best purchase this year."
Label: Positive

Review: "The item broke after two days. Very disappointed."
Label: Negative

Review: "It does what it's supposed to. Nothing special."
Label: Neutral

Review: "Arrived quickly and packaging was intact, but the color 
was slightly different from the photo."
Label:`}
      </CodeBlock>
      <h3 className="font-display font-bold text-[16px] text-[#e0e0f0] mt-6 mb-3">
        Rules for Good Examples
      </h3>
      <ul className="space-y-2 mb-5">
        {[
          'Cover the range of expected inputs including edge cases',
          'Keep format 100% consistent across all examples',
          'Ensure labels are correct — wrong examples teach wrong patterns',
          '3–5 high-quality examples beat 20 mediocre ones',
          'Place the most relevant examples closest to the final query',
        ].map(rule => (
          <li key={rule} className="flex items-start gap-2.5 font-body text-[15px] text-[#6b6b90]">
            <span className="text-[#7c6fff] mt-1 flex-shrink-0">→</span>
            {rule}
          </li>
        ))}
      </ul>
      <Callout type="tip" title="Production Tip">
        In production systems, use retrieval to dynamically select the most relevant examples from a
        database, rather than hardcoding a fixed set. This significantly improves performance on diverse inputs.
      </Callout>
    </div>
  )

  if (id === 'cot') return (
    <div className="page-enter">
      <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-4">
        Chain-of-Thought (CoT) prompting encourages the model to generate
        <strong className="text-[#b0b0c8]"> intermediate reasoning steps</strong> before producing a
        final answer. Introduced by Wei et al. (2022), it dramatically improves performance on
        arithmetic, logic, and multi-step reasoning tasks.
      </p>
      <Callout type="key" title="The Magic Phrase">
        Simply adding <strong className="text-[#b0b0c8]">"Let's think step by step"</strong> to the end
        of a prompt can dramatically improve reasoning quality. This is called zero-shot CoT.
      </Callout>
      <CodeBlock label="❌ Without CoT — Often Fails">
{`Q: Roger has 5 tennis balls. He buys 2 more cans of tennis balls.
Each can has 3 balls. How many tennis balls does he have now?

A:`}
      </CodeBlock>
      <CodeBlock label="✅ With Chain-of-Thought">
{`Q: Roger has 5 tennis balls. He buys 2 more cans of tennis balls.
Each can has 3 balls. How many tennis balls does he have now?

A: Let's think step by step.
Roger starts with 5 balls.
He buys 2 cans, each with 3 balls → 2 × 3 = 6 new balls.
Total = 5 + 6 = 11 tennis balls.`}
      </CodeBlock>
      <Callout type="warning" title="Caution">
        CoT increases token usage and response latency. Only use it when reasoning complexity
        justifies the cost. For simple classification tasks, it often adds noise.
      </Callout>
      <h3 className="font-display font-bold text-[16px] text-[#e0e0f0] mt-6 mb-3">
        When to Use CoT
      </h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { label: 'Use CoT For', items: ['Multi-step math problems', 'Logical deduction', 'Complex instruction following', 'Code debugging with explanation'], good: true },
          { label: 'Skip CoT For', items: ['Simple factual lookups', 'Single-step classification', 'Format transformation', 'Short creative generation'], good: false },
        ].map(col => (
          <div key={col.label} className="rounded-xl border border-[#252540] bg-[#0e0e1a] p-5">
            <p className="font-display font-bold text-[11px] uppercase tracking-widest text-[#444466] mb-3">
              {col.label}
            </p>
            {col.items.map(item => (
              <div key={item} className="flex items-center gap-2 font-body text-[14px] text-[#6b6b90] mb-2">
                <span className={col.good ? 'text-[#34d399]' : 'text-[#5a5a78]'}>
                  {col.good ? '✓' : '×'}
                </span>
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )

  if (id === 'role') return (
    <div className="page-enter">
      <p className="font-body text-[17px] text-[#6b6b90] leading-relaxed mb-4">
        Role prompting assigns a <strong className="text-[#b0b0c8]">persona or expertise</strong> to the
        model. By saying "You are a [role]", you activate patterns associated with that role — its
        vocabulary, reasoning style, domain knowledge, and communication norms.
      </p>
      <Callout type="key" title="Core Pattern">
        You are a [role] with [N] years of experience in [domain]. Your audience is [audience].
        Your communication style is [traits]. Task: [what you want done].
      </Callout>
      <CodeBlock label="Role Prompt — Security Auditor">
{`You are a senior cybersecurity engineer with 10 years of experience 
in application security. Review the following API endpoint code for 
security vulnerabilities. Be specific and actionable.

[code here]`}
      </CodeBlock>
      <CodeBlock label="Role Prompt — Feynman Teacher">
{`You are Richard Feynman — brilliant physicist and legendary teacher 
known for making complex ideas simple and intuitive.

Explain quantum entanglement to a curious 15-year-old with no 
physics background. Use an analogy or story.`}
      </CodeBlock>
      <CodeBlock label="Role Prompt — Harsh Editor">
{`You are a ruthless but fair editor at a top-tier technology 
publication. Review my draft and identify:
1. Weak arguments or unsupported claims
2. Unclear or jargon-heavy sentences
3. Structural problems
4. Missing context for a general-tech audience

Be direct. Don't soften feedback.

[draft here]`}
      </CodeBlock>
      <Callout type="warning" title="Important Caveat">
        Assigning a role doesn't give the model actual expertise it doesn't have — it activates
        patterns. This can also activate confident hallucination. Always verify domain-critical information.
      </Callout>
    </div>
  )

  return null
}

export default function Techniques() {
  const [active, setActive] = useState('zero-shot')
  const current = techniques.find(t => t.id === active)

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono text-[11px] text-[#444466] mb-8">
        <Link to="/" className="hover:text-[#a89fff] transition-colors">Home</Link>
        <span>/</span>
        <span className="text-[#6b6b90]">Techniques</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <span className="font-mono text-[11px] tracking-widest text-[#7c6fff] uppercase">Chapter 2</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#e8e8f8] mt-2 mb-4 leading-tight">
          Prompting <span className="gradient-text">Techniques</span>
        </h1>
        <p className="font-body italic text-[18px] text-[#5a5a78] leading-relaxed max-w-xl">
          Four essential techniques every prompt engineer should master — with examples you can copy and adapt.
        </p>
      </div>

      {/* Technique tab bar */}
      <div className="flex flex-wrap gap-2 mb-8 p-1 bg-[#0e0e1a] border border-[#252540] rounded-2xl">
        {techniques.map(t => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`flex items-center gap-2 font-display text-[13px] font-semibold
              px-4 py-2.5 rounded-xl transition-all flex-1 justify-center
              ${active === t.id
                ? 'bg-[#7c6fff] text-white shadow-glow-sm'
                : 'text-[#5a5a78] hover:text-[#b0b0c8] hover:bg-white/4'
              }`}
          >
            <span>{t.icon}</span>
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      {/* Active technique header */}
      <div className="flex items-center gap-3 mb-6 pb-5 border-b border-[#252540]">
        <span className="text-3xl">{current.icon}</span>
        <div>
          <h2 className="font-display font-bold text-xl text-[#e0e0f0]">{current.label} Prompting</h2>
          <span className={`font-display text-[11px] font-bold uppercase tracking-widest ${current.tagColor}`}>
            {current.tag}
          </span>
        </div>
      </div>

      {/* Dynamic content */}
      <TechniqueContent id={active} />

      {/* Page navigation */}
      <div className="flex items-center justify-between pt-8 border-t border-[#252540] mt-8">
        <Link to="/introduction" className="font-display text-[13px] font-semibold text-[#444466]
          hover:text-[#a89fff] transition-colors">
          ← Introduction
        </Link>
        <Link to="/examples" className="font-display text-[13px] font-semibold text-[#a89fff]
          hover:text-white transition-colors">
          Examples →
        </Link>
      </div>
    </div>
  )
}

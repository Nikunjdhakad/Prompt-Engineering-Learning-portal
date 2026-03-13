import { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Examples — Categorized, real-world prompt templates with copy functionality.
 */

function CodeBlock({ label, good = true, children }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-[#252540] overflow-hidden my-4 code-block">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#131320] border-b border-[#252540]">
        <div className="flex items-center gap-2">
          {good !== null && (
            <span className={good ? 'text-[#34d399] text-xs' : 'text-red-400 text-xs'}>
              {good ? '✓' : '✗'}
            </span>
          )}
          <span className="font-mono text-[10px] tracking-wider text-[#444466] uppercase">{label}</span>
        </div>
        <button
          onClick={handleCopy}
          className="font-display text-[11px] font-semibold text-[#7c6fff] hover:text-[#a89fff] transition-colors"
        >
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
      <div className="bg-[#0a0a12] px-5 py-4 overflow-x-auto">
        <pre className="text-[13px] text-[#8888a8] whitespace-pre-wrap font-mono leading-7">
          {children}
        </pre>
      </div>
    </div>
  )
}

function SectionHeader({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-4 pb-5 border-b border-[#252540] mb-6">
      <span className="text-3xl leading-none">{icon}</span>
      <div>
        <h2 className="font-display font-bold text-xl text-[#e0e0f0] leading-tight">{title}</h2>
        {desc && <p className="font-body italic text-[15px] text-[#5a5a78] mt-1">{desc}</p>}
      </div>
    </div>
  )
}

// Category filter data
const categories = [
  { id: 'all',     label: 'All Examples', icon: '🔭' },
  { id: 'code',    label: 'Coding',       icon: '👩‍💻' },
  { id: 'writing', label: 'Writing',      icon: '✍️'  },
  { id: 'data',    label: 'Data',         icon: '📊'  },
  { id: 'edu',     label: 'Education',    icon: '🎓'  },
]

export default function Examples() {
  const [category, setCategory] = useState('all')

  const show = (cat) => category === 'all' || category === cat

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono text-[11px] text-[#444466] mb-8">
        <Link to="/" className="hover:text-[#a89fff] transition-colors">Home</Link>
        <span>/</span>
        <span className="text-[#6b6b90]">Examples</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <span className="font-mono text-[11px] tracking-widest text-[#7c6fff] uppercase">Chapter 3</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#e8e8f8] mt-2 mb-4 leading-tight">
          Real-World <span className="gradient-text">Examples</span>
        </h1>
        <p className="font-body italic text-[18px] text-[#5a5a78] leading-relaxed max-w-xl">
          Copy-ready prompt templates for the most common professional use cases.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`flex items-center gap-1.5 font-display text-[12px] font-semibold
              px-3.5 py-2 rounded-xl border transition-all
              ${category === cat.id
                ? 'bg-[#7c6fff]/15 border-[#7c6fff]/40 text-[#a89fff]'
                : 'border-[#252540] text-[#5a5a78] hover:text-[#b0b0c8] hover:border-[#32325a]'
              }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* ── CODING ── */}
      {show('code') && (
        <section className="mb-12 page-enter">
          <SectionHeader icon="👩‍💻" title="Code Generation" desc="Prompts for writing, reviewing, and explaining code." />

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mb-2">
            REST API Endpoint Generator
          </h3>
          <CodeBlock label="Node.js + TypeScript · REST API">
{`You are a senior backend engineer using Node.js with Express and TypeScript.

Generate a REST API endpoint for user authentication with these requirements:
- POST /api/auth/login
- Input validation: email (valid format), password (min 8 chars)
- Return JWT token on success (expiry: 7 days)
- Return clear error messages on failure
- Use bcrypt for password comparison
- Include JSDoc comments
- Follow RESTful best practices

Only output the route handler code. No explanation needed.`}
          </CodeBlock>

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mt-6 mb-2">
            Code Review Assistant
          </h3>
          <CodeBlock label="Code Review · Python">
{`You are a senior software engineer doing a code review.

Review the following Python function for:
1. Correctness and edge cases
2. Performance issues  
3. Readability and naming

Format your review as numbered points.
Flag critical issues with ⚠️ and minor suggestions with 💡.

def find_user(users, id):
    for u in users:
        if u['id'] == id:
            return u`}
          </CodeBlock>

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mt-6 mb-2">
            Explain Code Like I'm 10
          </h3>
          <CodeBlock label="Code Explanation">
{`Explain the following code to someone who has never programmed before.
Use a real-world analogy. Keep it under 100 words.

[paste code here]`}
          </CodeBlock>
        </section>
      )}

      {/* ── WRITING ── */}
      {show('writing') && (
        <section className="mb-12 page-enter">
          <SectionHeader icon="✍️" title="Content Writing" desc="Prompts for blogs, social media, emails, and marketing copy." />

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mb-2">
            LinkedIn Post Generator
          </h3>
          <CodeBlock label="LinkedIn Post">
{`Write a LinkedIn post about the following topic for a senior 
software engineer audience.

Topic: [your topic]
Key insight: [main point you want to make]
Personal angle: [your experience or observation]

Requirements:
- Hook in the first line (no openers like "I'm excited to share")
- 150–200 words
- Conversational, not corporate
- End with a genuine question to spark discussion
- 3–5 relevant hashtags at the end`}
          </CodeBlock>

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mt-6 mb-2">
            Email Rewriter
          </h3>
          <CodeBlock label="Email Rewrite">
{`Rewrite the following email to be:
- More concise (cut to 60% of original length)
- Professional but warm in tone
- Action-oriented with a clear next step

Original email:
"""
[paste email here]
"""`}
          </CodeBlock>
        </section>
      )}

      {/* ── DATA ── */}
      {show('data') && (
        <section className="mb-12 page-enter">
          <SectionHeader icon="📊" title="Data Analysis" desc="Prompts for extraction, summarization, and data interpretation." />

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mb-2">
            Structured Data Extraction (JSON Output)
          </h3>
          <CodeBlock label="JSON Extraction">
{`Extract the following from the customer review and return as JSON.

Fields to extract:
- sentiment: "positive" | "negative" | "neutral"
- main_complaint: string or null
- main_praise: string or null
- rating_estimate: 1-5

Return ONLY valid JSON. No explanation.

Review: "The product looks nice but arrived damaged and customer 
support was completely unhelpful. Expected better for the price."`}
          </CodeBlock>

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mt-6 mb-2">
            Sales Data Analyst
          </h3>
          <CodeBlock label="Data Analysis Report">
{`You are a data analyst. Analyze the following sales data and provide:

1. Key trends (month-over-month)
2. Top 3 performing products by revenue
3. Any anomalies worth investigating
4. One actionable recommendation

Format as:
TRENDS: [bullet points]
TOP PRODUCTS: [numbered list]
ANOMALIES: [bullets or "None detected"]
RECOMMENDATION: [1-2 sentences]

Data:
[paste CSV or table here]`}
          </CodeBlock>
        </section>
      )}

      {/* ── EDUCATION ── */}
      {show('edu') && (
        <section className="mb-12 page-enter">
          <SectionHeader icon="🎓" title="Education & Research" desc="Prompts for tutoring, explaining concepts, and research assistance." />

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mb-2">
            Socratic Tutor
          </h3>
          <CodeBlock label="Socratic Tutoring">
{`You are a patient Socratic tutor helping a student understand [topic].

Rules:
- Never give direct answers — guide through questions
- Start with what the student already knows
- Ask one question at a time
- Celebrate progress without being sycophantic
- If stuck for 2 turns, offer a small hint

The student's question: "[their question]"

Begin by asking a diagnostic question to assess their current understanding.`}
          </CodeBlock>

          <h3 className="font-display font-semibold text-[15px] text-[#a89fff] mt-6 mb-2">
            Concept Explainer (ELI5)
          </h3>
          <CodeBlock label="ELI5 Explainer">
{`Explain [concept] to a complete beginner using:
1. A one-sentence plain English definition
2. A real-world analogy they would recognize
3. One concrete example
4. Why it matters in practice

Avoid all jargon. Maximum 150 words.`}
          </CodeBlock>
        </section>
      )}

      {/* Page navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-[#252540]">
        <Link to="/techniques" className="font-display text-[13px] font-semibold text-[#444466]
          hover:text-[#a89fff] transition-colors">
          ← Techniques
        </Link>
        <Link to="/best-practices" className="font-display text-[13px] font-semibold text-[#a89fff]
          hover:text-white transition-colors">
          Best Practices →
        </Link>
      </div>
    </div>
  )
}

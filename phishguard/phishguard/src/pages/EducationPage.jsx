import React, { useState } from 'react'
import { CheckCircle, XCircle, ArrowRight, BookOpen, Shield, AlertTriangle } from 'lucide-react'

const PHISHING_TACTICS = [
  {
    emoji: '🎭',
    title: 'Homoglyph Attacks',
    desc: 'Replacing letters with similar-looking characters to create convincing fake domains.',
    example: { fake: 'paypa1-secure.com', real: 'paypal.com' },
    tip: 'Always check the exact spelling character by character.',
  },
  {
    emoji: '🏠',
    title: 'Subdomain Spoofing',
    desc: 'Placing a trusted brand name as a subdomain of a malicious domain.',
    example: { fake: 'paypal.com.secure-verify.xyz', real: 'paypal.com' },
    tip: 'The real domain is always the second-to-last segment before the TLD.',
  },
  {
    emoji: '🆕',
    title: 'Fresh Domains',
    desc: 'Phishing domains are registered days before an attack and abandoned after.',
    example: { fake: 'account-secure-login.com (2 days old)', real: 'amazon.com (26 years old)' },
    tip: 'A domain less than 30 days old should raise immediate suspicion.',
  },
  {
    emoji: '🔒',
    title: 'Fake HTTPS',
    desc: 'Having an SSL certificate does NOT mean a site is safe — anyone can get a free cert.',
    example: { fake: 'https://definitely-phishing.tk', real: 'https://paypal.com' },
    tip: 'Check the domain, not just the padlock icon.',
  },
  {
    emoji: '🌍',
    title: 'Suspicious TLDs',
    desc: 'Cheap or free domain extensions are heavily abused for phishing campaigns.',
    example: { fake: '.xyz, .tk, .top, .click, .gq', real: '.com, .org, .gov, .edu' },
    tip: 'Be extra cautious with unfamiliar TLDs, especially for financial sites.',
  },
  {
    emoji: '📧',
    title: 'Urgent Language',
    desc: 'Creating panic to override your critical thinking: "Act now or lose access."',
    example: { fake: '"Your account will be SUSPENDED in 24 hours"', real: '"We need to verify your information"' },
    tip: 'Legitimate companies never demand immediate action via email links.',
  },
]

const QUIZ = [
  {
    question: 'Which URL is the real PayPal website?',
    options: [
      'https://paypal.com.secure-login.xyz/verify',
      'https://www.paypal.com',
      'https://secure.paypa1.com/account',
      'http://paypal-account-verify.com',
    ],
    correct: 1,
    explanation: 'The real PayPal is paypal.com. Option A has a fake TLD (.xyz). Option C uses "paypa1" (1 instead of l). Option D uses HTTP and a made-up domain.',
  },
  {
    question: 'What does it mean if a domain was registered 3 days ago?',
    options: [
      "It's a new startup — fine to trust",
      'High phishing risk — new domains are a major red flag',
      'It means the site is secure',
      "Domain age doesn't matter",
    ],
    correct: 1,
    explanation: 'Fresh domains (under 30 days) are a major phishing indicator. Attackers register new domains, run their campaign, and abandon them before being blocked.',
  },
  {
    question: 'You see a padlock icon and "https://" — is the site safe?',
    options: [
      'Yes — HTTPS means the site is verified and trustworthy',
      'No — HTTPS only encrypts the connection, not who you\'re connecting to',
      'Yes — padlock means the government has verified it',
      'Only if the padlock is green',
    ],
    correct: 1,
    explanation: 'HTTPS encrypts the *connection* between you and the server, but anyone can get a free SSL cert. A phishing site can have a valid HTTPS certificate.',
  },
  {
    question: 'Which of these is a subdomain spoofing attack?',
    options: [
      'amazon.com',
      'shop.amazon.com',
      'amazon.com.malicious-site.ru',
      'www.amazon.com',
    ],
    correct: 2,
    explanation: '"amazon.com.malicious-site.ru" — the real domain here is malicious-site.ru. "amazon.com" is just a subdomain. The domain you own is always rightmost before the TLD.',
  },
]

function QuizQuestion({ q, index, onAnswer, answered }) {
  const [selected, setSelected] = useState(null)

  const choose = (i) => {
    if (selected !== null) return
    setSelected(i)
    onAnswer(i === q.correct)
  }

  return (
    <div className="glass-card p-5">
      <p className="text-sm text-text-muted font-mono mb-2">Question {index + 1}</p>
      <p className="font-medium text-text-primary mb-4">{q.question}</p>
      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let style = 'border-border-subtle bg-bg-tertiary/40 hover:border-border-DEFAULT hover:bg-bg-tertiary'
          let icon = null
          if (selected !== null) {
            if (i === q.correct) {
              style = 'border-safe/50 bg-safe/5'
              icon = <CheckCircle className="w-4 h-4 text-safe flex-shrink-0" />
            } else if (i === selected && selected !== q.correct) {
              style = 'border-critical/50 bg-critical/5'
              icon = <XCircle className="w-4 h-4 text-critical flex-shrink-0" />
            } else {
              style = 'border-border-subtle bg-bg-tertiary/20 opacity-50'
            }
          }

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all text-sm ${style}`}
            >
              <span className="w-5 h-5 rounded-full border border-border-DEFAULT flex items-center justify-center text-xs flex-shrink-0 font-mono">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-text-primary flex-1">{opt}</span>
              {icon}
            </button>
          )
        })}
      </div>
      {selected !== null && (
        <div className={`mt-4 p-3 rounded-lg border text-sm ${selected === q.correct ? 'border-safe/30 bg-safe/5 text-safe' : 'border-critical/30 bg-critical/5 text-text-primary'}`}>
          <p className="font-medium mb-1">{selected === q.correct ? '✓ Correct!' : '✗ Not quite.'}</p>
          <p className="text-text-secondary text-xs leading-relaxed">{q.explanation}</p>
        </div>
      )}
    </div>
  )
}

export default function EducationPage() {
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [activeTactic, setActiveTactic] = useState(null)

  const handleAnswer = (correct) => {
    if (correct) setScore(s => s + 1)
    setAnswered(a => a + 1)
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">Security Education</p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Learn to spot{' '}
            <span className="gradient-text">phishing attacks</span>
          </h1>
          <p className="text-text-secondary max-w-xl mx-auto">
            Understanding how phishing works is your best defense. Learn the tactics, then test your knowledge.
          </p>
        </div>

        {/* Tactics */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-cyan-DEFAULT" />
            <h2 className="text-xl font-display font-bold">6 Common Phishing Tactics</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PHISHING_TACTICS.map((tactic, i) => (
              <button
                key={i}
                onClick={() => setActiveTactic(activeTactic === i ? null : i)}
                className={`glass-card-hover p-4 text-left transition-all ${activeTactic === i ? 'border-cyan-DEFAULT/40 bg-cyan-dim/30' : ''}`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{tactic.emoji}</span>
                  <h3 className="font-semibold text-text-primary">{tactic.title}</h3>
                  <ArrowRight className={`w-4 h-4 text-text-muted ml-auto transition-transform ${activeTactic === i ? 'rotate-90' : ''}`} />
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">{tactic.desc}</p>

                {activeTactic === i && (
                  <div className="mt-4 space-y-3">
                    <div className="p-3 rounded-lg border border-critical/30 bg-critical/5">
                      <p className="text-xs text-text-muted mb-1 font-mono">FAKE</p>
                      <p className="text-sm font-mono text-critical">{tactic.example.fake}</p>
                    </div>
                    <div className="p-3 rounded-lg border border-safe/30 bg-safe/5">
                      <p className="text-xs text-text-muted mb-1 font-mono">REAL</p>
                      <p className="text-sm font-mono text-safe">{tactic.example.real}</p>
                    </div>
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-cyan-dim border border-cyan-DEFAULT/20">
                      <Shield className="w-4 h-4 text-cyan-DEFAULT flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-cyan-DEFAULT">{tactic.tip}</p>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <h2 className="text-xl font-display font-bold">Test Your Knowledge</h2>
            </div>
            {answered > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-DEFAULT/30 bg-cyan-dim">
                <span className="text-sm font-medium text-cyan-DEFAULT">{score} / {answered} correct</span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {QUIZ.map((q, i) => (
              <QuizQuestion key={i} q={q} index={i} onAnswer={handleAnswer} answered={answered} />
            ))}
          </div>

          {answered === QUIZ.length && (
            <div className={`mt-6 p-5 rounded-xl border text-center ${score === QUIZ.length ? 'border-safe/40 bg-safe/5' : score >= QUIZ.length * 0.75 ? 'border-cyan-DEFAULT/40 bg-cyan-dim' : 'border-warning/40 bg-warning/5'}`}>
              <p className="text-2xl mb-2">
                {score === QUIZ.length ? '🏆' : score >= 3 ? '👍' : '📚'}
              </p>
              <p className="font-display font-bold text-lg mb-1">
                {score}/{QUIZ.length} — {score === QUIZ.length ? 'Perfect score!' : score >= 3 ? 'Good job!' : 'Keep learning!'}
              </p>
              <p className="text-sm text-text-secondary">
                {score === QUIZ.length
                  ? "You're a phishing detection expert. Share PhishGuard with others!"
                  : "Review the tactics above and try using PhishGuard on any suspicious URLs you receive."}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

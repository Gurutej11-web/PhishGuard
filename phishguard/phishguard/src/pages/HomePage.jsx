import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Zap, Eye, Lock, TrendingUp, Users } from 'lucide-react'
import URLInput from '../components/scanner/URLInput'
import ScanProgress from '../components/scanner/ScanProgress'
import RecentScans from '../components/scanner/RecentScans'
import { useScanner } from '../hooks/useScanner'

const STATS = [
  { icon: Shield, value: '90+', label: 'Security Feeds' },
  { icon: Zap, value: '<10s', label: 'Scan Time' },
  { icon: Eye, value: '100%', label: 'Privacy First' },
  { icon: Lock, value: 'Free', label: 'No Sign-up' },
]

const FEATURES = [
  {
    icon: '🛡️',
    title: 'Multi-Feed Intelligence',
    desc: 'Cross-references 90+ security vendor databases including VirusTotal, Google Safe Browsing, PhishTank, and URLhaus simultaneously.',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Analysis',
    desc: 'Groq AI synthesizes all threat signals into a plain-English analyst report — no security degree required to understand results.',
  },
  {
    icon: '🔬',
    title: 'Deep URL Dissection',
    desc: 'Detects homoglyph attacks, suspicious TLDs, domain age, brand impersonation, entropy scoring, and 12+ structural signals.',
  },
  {
    icon: '🌍',
    title: 'Server Intelligence',
    desc: 'Geolocates the hosting server, identifies the ISP, detects datacenter IPs, and analyzes ASN reputation.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Results',
    desc: 'Analysis completes in under 10 seconds. Every check runs in parallel for maximum speed.',
  },
  {
    icon: '🔒',
    title: 'Zero Data Retention',
    desc: 'Your URLs are never stored on our servers. Analysis is ephemeral and anonymous by design.',
  },
]

export default function HomePage({ setScanResult }) {
  const navigate = useNavigate()
  const { scan, scanning, currentStep, completedSteps, error, result } = useScanner()

  useEffect(() => {
    if (result) {
      setScanResult(result)
      navigate('/report')
    }
  }, [result])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
        <div className="absolute inset-0 bg-grid bg-grid-pattern pointer-events-none opacity-40" />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-DEFAULT/30 bg-cyan-dim mb-8">
            <div className="w-2 h-2 rounded-full bg-cyan-DEFAULT animate-pulse" />
            <span className="text-xs font-medium text-cyan-DEFAULT font-mono">Real-Time URL Threat Intelligence</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 text-balance">
            Is that URL{' '}
            <span className="relative">
              <span className="gradient-text">actually safe?</span>
              <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-DEFAULT to-blue-500 opacity-60" />
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 text-balance leading-relaxed">
            Every day, <strong className="text-text-primary">3.4 billion phishing emails</strong> are sent worldwide.
            Paste any link and get a full threat intelligence report in seconds — powered by 90+ security feeds and AI analysis.
          </p>

          {/* URL Input */}
          <URLInput onScan={scan} scanning={scanning} error={error} />

          {/* Scan Progress */}
          {scanning && (
            <ScanProgress
              currentStep={currentStep}
              completedSteps={completedSteps}
              url={typeof window !== 'undefined' ? document.querySelector('input')?.value : ''}
            />
          )}

          {/* Recent scans */}
          {!scanning && <RecentScans onScan={scan} />}
        </div>
      </div>

      {/* Stats bar */}
      <div className="border-y border-border-subtle bg-bg-secondary/50">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-dim border border-cyan-DEFAULT/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-cyan-DEFAULT" />
                </div>
                <div>
                  <p className="text-lg font-display font-bold text-text-primary">{value}</p>
                  <p className="text-xs text-text-muted">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <p className="section-label mb-3">How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold">
            One URL. Ten seconds. Full picture.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: '01', title: 'Paste any URL', desc: 'Drop in any suspicious link — no need to visit the page yourself.' },
            { step: '02', title: 'Multi-signal scan', desc: '90+ threat feeds, domain intelligence, IP reputation, and AI analysis run simultaneously.' },
            { step: '03', title: 'Read your report', desc: 'Get a clear threat score, plain-English verdict, and detailed breakdown you can actually understand.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="glass-card p-5 relative overflow-hidden">
              <div className="text-5xl font-display font-bold text-border-DEFAULT/40 mb-3">{step}</div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-5 rounded-full bg-cyan-DEFAULT"
                style={{ transform: 'translate(30%, -30%)' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-bg-secondary/30 border-y border-border-subtle">
        <div className="max-w-5xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Capabilities</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              What PhishGuard checks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-stagger">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="glass-card-hover p-5">
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
          Got a suspicious link?
        </h2>
        <p className="text-text-secondary mb-8">
          Don't risk clicking it. Analyze it first — free, instant, and private.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-primary text-base px-8 py-3.5"
        >
          Analyze a URL →
        </button>
      </div>
    </div>
  )
}

import React from 'react'
import { Shield, Github, Zap, Lock, Globe, Code } from 'lucide-react'
import { Link } from 'react-router-dom'

const APIS = [
  { name: 'VirusTotal', desc: '90+ security vendor scan', icon: '🛡️', free: true },
  { name: 'Groq AI', desc: 'AI-powered threat narrative (Llama 3.3 70B)', icon: '🤖', free: true },
  { name: 'Google Safe Browsing', desc: 'Phishing & malware detection', icon: '🔍', free: true },
  { name: 'URLhaus (abuse.ch)', desc: 'Malware URL database', icon: '⚠️', free: true },
  { name: 'RDAP', desc: 'Domain registration data', icon: '📅', free: true },
  { name: 'ip-api.com', desc: 'IP geolocation intelligence', icon: '📍', free: true },
]

const STACK = [
  { name: 'React', desc: 'UI framework', icon: '⚛️' },
  { name: 'Vite', desc: 'Build tool', icon: '⚡' },
  { name: 'Tailwind CSS', desc: 'Styling', icon: '🎨' },
  { name: 'Groq API', desc: 'AI inference (Llama 3.3)', icon: '🤖' },
  { name: 'Framer Motion', desc: 'Animations', icon: '🎬' },
  { name: 'Recharts', desc: 'Data visualization', icon: '📊' },
]

const PIPELINE = [
  { step: '1', title: 'URL Parsing', desc: 'Extract and validate all components of the URL — protocol, hostname, path, query, and fragments.' },
  { step: '2', title: 'Structure Analysis', desc: 'Run 12+ checks: homoglyph detection, entropy scoring, TLD risk, subdomain depth, brand impersonation.' },
  { step: '3', title: 'Domain Intelligence', desc: 'RDAP lookup for registration date, registrar, country, and expiry. Domain age is one of the strongest phishing signals.' },
  { step: '4', title: 'IP & Server', desc: 'Geolocate the hosting server, identify the ISP, detect datacenter hosting, and reverse-lookup the IP.' },
  { step: '5', title: 'Threat Feeds', desc: 'Simultaneously query VirusTotal (90+ vendors), Google Safe Browsing, URLhaus, and PhishTank.' },
  { step: '6', title: 'Score Calculation', desc: 'Weighted composite score across 5 signal categories. Each contributes proportionally to the final 0–100 threat score.' },
  { step: '7', title: 'AI Analysis', desc: 'All signals are sent to Groq (Llama 3.3 70B) to generate a plain-English analyst verdict in under 1 second.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Hero */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-2xl bg-cyan-dim border border-cyan-DEFAULT/30 flex items-center justify-center animate-pulse-glow">
                <Shield className="w-10 h-10 text-cyan-DEFAULT" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            About <span className="gradient-text">PhishGuard</span>
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
            PhishGuard was built for the CyberCoders 2026 Hackathon with one mission: make professional-grade
            URL threat intelligence accessible to everyone, not just security researchers.
          </p>
        </div>

        {/* Mission */}
        <div className="glass-card p-6 mb-8 border-l-4 border-cyan-DEFAULT">
          <h2 className="font-display font-bold text-lg mb-3">The Problem</h2>
          <p className="text-text-secondary leading-relaxed">
            Every day, 3.4 billion phishing emails are sent worldwide. Most people don't have access to the tools
            that security professionals use to evaluate suspicious links. Existing tools either require technical
            knowledge to interpret, or bury the important information in raw data dumps. PhishGuard solves this
            by combining multiple threat intelligence sources with AI analysis that translates technical findings
            into language anyone can understand.
          </p>
        </div>

        {/* How it works pipeline */}
        <section className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
            <Code className="w-6 h-6 text-cyan-DEFAULT" />
            How the Analysis Pipeline Works
          </h2>
          <div className="space-y-3">
            {PIPELINE.map(({ step, title, desc }) => (
              <div key={step} className="glass-card p-4 flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-dim border border-cyan-DEFAULT/30 flex items-center justify-center flex-shrink-0 font-mono text-cyan-DEFAULT font-bold text-sm">
                  {step}
                </div>
                <div>
                  <h3 className="font-medium text-text-primary mb-1">{title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* APIs */}
        <section className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
            <Globe className="w-6 h-6 text-cyan-DEFAULT" />
            Data Sources & APIs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {APIS.map(api => (
              <div key={api.name} className="glass-card p-4 flex items-start gap-3">
                <span className="text-xl">{api.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-text-primary">{api.name}</p>
                    {api.free && (
                      <span className="tag tag-safe text-xs">Free</span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary mt-0.5">{api.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-cyan-DEFAULT" />
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {STACK.map(s => (
              <div key={s.name} className="glass-card p-3.5 flex items-center gap-3">
                <span className="text-lg">{s.icon}</span>
                <div>
                  <p className="text-sm font-medium text-text-primary">{s.name}</p>
                  <p className="text-xs text-text-muted">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <div className="glass-card p-6 border border-safe/20 bg-safe/5 mb-8">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-safe flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-safe mb-2">Privacy Commitment</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                PhishGuard does not store, log, or share the URLs you analyze. Each scan is ephemeral.
                No account required. No tracking. Your security research stays private.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-3.5">
            <Shield className="w-5 h-5" />
            Start Scanning
          </Link>
        </div>
      </div>
    </div>
  )
}

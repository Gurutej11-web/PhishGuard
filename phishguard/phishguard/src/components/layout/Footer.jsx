import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Github, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <Shield className="w-6 h-6 text-cyan-DEFAULT" />
              <span className="font-display font-bold text-lg">
                Phish<span className="text-cyan-DEFAULT">Guard</span>
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Real-time URL threat intelligence powered by multiple security feeds and AI analysis. Stay safe online.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://github.com" className="tag tag-cyan hover:opacity-80 transition-opacity">
                <Github className="w-3.5 h-3.5" />
                Open Source
              </a>
              <span className="tag">
                <div className="w-1.5 h-1.5 rounded-full bg-safe" />
                Privacy-First
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs font-mono font-medium text-text-muted uppercase tracking-wider mb-4">Navigate</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'URL Scanner' },
                { to: '/learn', label: 'Learn Security' },
                { to: '/about', label: 'About PhishGuard' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-text-secondary hover:text-cyan-DEFAULT transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* APIs */}
          <div>
            <h3 className="text-xs font-mono font-medium text-text-muted uppercase tracking-wider mb-4">Powered By</h3>
            <ul className="space-y-2.5">
              {['VirusTotal', 'Google Safe Browsing', 'PhishTank', 'URLhaus', 'Groq AI'].map(api => (
                <li key={api} className="text-sm text-text-secondary flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-cyan-DEFAULT/60" />
                  {api}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-muted text-xs">
            © 2026 PhishGuard. Built for CyberCoders Hackathon.
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1.5">
            We never store your URLs.
            <span className="tag-safe tag">Privacy-First</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

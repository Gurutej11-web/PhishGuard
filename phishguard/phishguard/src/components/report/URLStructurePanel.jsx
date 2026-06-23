import React from 'react'
import { AlertTriangle, CheckCircle, Info } from 'lucide-react'

export default function URLStructurePanel({ urlStructure, url }) {
  const { flags = [], details = {}, score = 0 } = urlStructure || {}

  const isRisky = score >= 30
  const colorForScore = score >= 75 ? '#FF3B3B' : score >= 50 ? '#FF6B35' : score >= 30 ? '#F59E0B' : '#00FF88'

  // Parse URL parts for color-coded display
  let parts = null
  try {
    const parsed = new URL(url)
    parts = {
      protocol: parsed.protocol + '//',
      hostname: parsed.hostname,
      path: parsed.pathname,
      query: parsed.search,
    }
  } catch {}

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-label">URL Structure Analysis</h3>
        <span
          className="text-xs font-medium px-2 py-1 rounded"
          style={{ color: colorForScore, background: `${colorForScore}15`, border: `1px solid ${colorForScore}30` }}
        >
          Risk Score: {score}/100
        </span>
      </div>

      {/* Color-coded URL breakdown */}
      {parts && (
        <div className="p-3 bg-bg-tertiary rounded-lg border border-border-subtle mb-4 overflow-x-auto">
          <p className="text-xs text-text-muted mb-2 font-mono uppercase tracking-wider">URL Breakdown</p>
          <div className="font-mono text-sm whitespace-nowrap flex flex-wrap gap-0">
            <span style={{ color: details.protocol === 'https:' ? '#00FF88' : '#FF3B3B' }} title="Protocol">
              {parts.protocol}
            </span>
            <span
              style={{
                color: score >= 50 ? '#FF6B35' : score >= 25 ? '#F59E0B' : '#F1F5F9',
                background: score >= 50 ? 'rgba(255,107,53,0.1)' : 'transparent',
                borderRadius: '3px',
                padding: '0 2px',
              }}
              title="Domain"
            >
              {parts.hostname}
            </span>
            <span style={{ color: '#94A3B8' }} title="Path">{parts.path}</span>
            {parts.query && <span style={{ color: '#6B7280' }} title="Query">{parts.query}</span>}
          </div>
          <div className="flex gap-4 mt-2">
            <span className="text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-safe inline-block" />
              <span className="text-text-muted">Protocol</span>
            </span>
            <span className="text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-warning inline-block" />
              <span className="text-text-muted">Domain</span>
            </span>
            <span className="text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-text-secondary inline-block" />
              <span className="text-text-muted">Path & Query</span>
            </span>
          </div>
        </div>
      )}

      {/* Flags */}
      <div className="space-y-2">
        {flags.length === 0 ? (
          <div className="flex items-center gap-2.5 p-3 rounded-lg bg-safe/5 border border-safe/20">
            <CheckCircle className="w-4 h-4 text-safe flex-shrink-0" />
            <p className="text-sm text-safe">No URL structure issues detected</p>
          </div>
        ) : (
          flags.map((flag, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-critical/5 border border-critical/20">
              <AlertTriangle className="w-4 h-4 text-critical flex-shrink-0 mt-0.5" />
              <p className="text-sm text-text-primary">{flag}</p>
            </div>
          ))
        )}
      </div>

      {/* Details grid */}
      {details && Object.keys(details).length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            { key: 'protocol', label: 'Protocol' },
            { key: 'port', label: 'Port' },
            { key: 'urlLength', label: 'URL Length' },
            { key: 'subdomainDepth', label: 'Subdomain Depth' },
            { key: 'entropy', label: 'Domain Entropy' },
            { key: 'tld', label: 'TLD' },
          ].map(({ key, label }) => details[key] !== undefined && (
            <div key={key} className="p-2.5 rounded-lg bg-bg-tertiary border border-border-subtle">
              <p className="text-xs text-text-muted">{label}</p>
              <p className="text-sm font-mono text-text-code mt-0.5">{String(details[key])}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

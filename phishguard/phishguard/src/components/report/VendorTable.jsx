import React, { useState } from 'react'
import { ExternalLink, Filter, ChevronDown, ChevronUp } from 'lucide-react'

export default function VendorTable({ virusTotal }) {
  const [filter, setFilter] = useState('all')
  const [showAll, setShowAll] = useState(false)

  if (!virusTotal?.vendors?.length) {
    return (
      <div className="glass-card p-6 text-center">
        <p className="text-text-muted text-sm">VirusTotal data unavailable — add your API key in .env</p>
      </div>
    )
  }

  const filtered = virusTotal.vendors.filter(v => {
    if (filter === 'flagged') return v.flagged
    if (filter === 'clean') return !v.flagged
    return true
  })

  const displayed = showAll ? filtered : filtered.slice(0, 20)

  const getCategoryColor = (cat) => {
    if (cat === 'malicious') return '#FF3B3B'
    if (cat === 'phishing') return '#FF6B35'
    if (cat === 'suspicious') return '#F59E0B'
    if (cat === 'clean' || cat === 'unrated') return '#475569'
    return '#475569'
  }

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border-subtle">
        <div>
          <h3 className="font-medium text-text-primary">Security Vendor Results</h3>
          <p className="text-xs text-text-muted mt-0.5">
            <span style={{ color: virusTotal.detections > 0 ? '#FF3B3B' : '#00FF88' }}>
              {virusTotal.detections} flagged
            </span>
            {' '}/ {virusTotal.total} vendors scanned
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted" />
          {['all', 'flagged', 'clean'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-cyan-DEFAULT text-bg-primary'
                  : 'text-text-muted hover:text-text-secondary border border-border-subtle hover:border-border-DEFAULT'
              }`}
            >
              {f}
            </button>
          ))}
          {virusTotal.permalink && (
            <a
              href={virusTotal.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-cyan-DEFAULT border border-cyan-DEFAULT/30 hover:bg-cyan-dim transition-all"
            >
              Full Report <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-border-subtle">
              <th className="px-4 py-2.5 text-xs font-mono text-text-muted uppercase tracking-wider">Vendor</th>
              <th className="px-4 py-2.5 text-xs font-mono text-text-muted uppercase tracking-wider">Status</th>
              <th className="px-4 py-2.5 text-xs font-mono text-text-muted uppercase tracking-wider">Result</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((v, i) => (
              <tr
                key={v.vendor}
                className={`border-b border-border-subtle/50 table-row-hover transition-colors ${
                  v.flagged ? 'bg-critical/5' : ''
                }`}
              >
                <td className="px-4 py-2.5 font-medium text-text-primary">{v.vendor}</td>
                <td className="px-4 py-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium capitalize"
                    style={{
                      color: getCategoryColor(v.category),
                      backgroundColor: `${getCategoryColor(v.category)}15`,
                      border: `1px solid ${getCategoryColor(v.category)}30`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: getCategoryColor(v.category) }}
                    />
                    {v.category || 'unrated'}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-text-secondary font-mono text-xs">
                  {v.result || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Show more */}
      {filtered.length > 20 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full p-3 text-sm text-text-muted hover:text-cyan-DEFAULT flex items-center justify-center gap-2 transition-colors border-t border-border-subtle hover:bg-cyan-dim"
        >
          {showAll ? (
            <><ChevronUp className="w-4 h-4" /> Show Less</>
          ) : (
            <><ChevronDown className="w-4 h-4" /> Show All {filtered.length} Results</>
          )}
        </button>
      )}
    </div>
  )
}

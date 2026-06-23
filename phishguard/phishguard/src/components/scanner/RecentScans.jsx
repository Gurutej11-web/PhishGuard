import React from 'react'
import { Clock, ExternalLink } from 'lucide-react'
import { getRecentScans } from '../../utils/apiService'
import { formatDistanceToNow } from 'date-fns'

export default function RecentScans({ onScan }) {
  const scans = getRecentScans()

  if (!scans.length) return null

  return (
    <div className="w-full max-w-3xl mx-auto mt-6">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-3.5 h-3.5 text-text-muted" />
        <span className="text-xs text-text-muted font-mono uppercase tracking-wider">Recent Scans</span>
      </div>
      <div className="space-y-1.5">
        {scans.slice(0, 5).map((scan, i) => (
          <button
            key={i}
            onClick={() => onScan(scan.url)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border-subtle hover:border-border-DEFAULT bg-bg-secondary/40 hover:bg-bg-secondary transition-all group"
          >
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: scan.color, boxShadow: `0 0 6px ${scan.color}60` }}
            />
            <span className="font-mono text-xs text-text-secondary flex-1 text-left truncate">{scan.domain}</span>
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ color: scan.color, background: `${scan.color}15` }}
            >
              {scan.verdict}
            </span>
            <span className="text-xs text-text-muted">
              {formatDistanceToNow(scan.timestamp, { addSuffix: true })}
            </span>
            <ExternalLink className="w-3 h-3 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>
    </div>
  )
}

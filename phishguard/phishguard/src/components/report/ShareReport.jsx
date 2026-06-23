import React, { useState } from 'react'
import { Share2, Copy, CheckCircle, Twitter, Link } from 'lucide-react'

export default function ShareReport({ result }) {
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(false)

  const shareText = `🔍 I analyzed ${result.hostname} with PhishGuard\n\n${result.verdict.emoji} Verdict: ${result.verdict.label}\n📊 Threat Score: ${result.threatScore}/100\n\nCheck any URL for free:`
  const shareUrl = window.location.href

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tweetIt = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(window.location.origin)}`
    window.open(url, '_blank', 'noopener')
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-DEFAULT text-text-secondary hover:text-text-primary hover:border-cyan-DEFAULT/40 hover:bg-cyan-dim transition-all text-sm font-medium"
      >
        <Share2 className="w-4 h-4" />
        Share Report
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-64 glass-card p-3 z-50 shadow-card-hover">
            <p className="text-xs text-text-muted mb-3">Share this threat report</p>
            <div className="space-y-2">
              <button
                onClick={copyLink}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-bg-tertiary transition-colors text-sm text-text-secondary hover:text-text-primary"
              >
                {copied ? <CheckCircle className="w-4 h-4 text-safe" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Link copied!' : 'Copy report link'}
              </button>
              <button
                onClick={tweetIt}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-bg-tertiary transition-colors text-sm text-text-secondary hover:text-text-primary"
              >
                <Twitter className="w-4 h-4" />
                Share on Twitter/X
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

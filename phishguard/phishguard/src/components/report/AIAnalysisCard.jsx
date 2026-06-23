import React from 'react'
import { Brain, Zap, AlertTriangle } from 'lucide-react'

export default function AIAnalysisCard({ analysis, verdict }) {
  if (!analysis) return null

  return (
    <div
      className="relative overflow-hidden rounded-xl p-5 border"
      style={{
        background: `linear-gradient(135deg, rgba(13,19,33,0.95) 0%, rgba(7,11,20,0.98) 100%)`,
        borderColor: `${verdict.border}`,
        boxShadow: `0 0 30px ${verdict.color}15`,
      }}
    >
      {/* Corner decoration */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full"
        style={{ background: verdict.color, transform: 'translate(50%, -50%)' }}
      />

      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${verdict.color}20`, border: `1px solid ${verdict.border}` }}
        >
          <Brain className="w-4 h-4" style={{ color: verdict.color }} />
        </div>
        <div>
          <p className="text-xs font-mono text-text-muted uppercase tracking-widest">AI Security Analyst</p>
          <div className="flex items-center gap-2 mt-0.5">
            <Zap className="w-3 h-3 text-cyan-DEFAULT" />
            <span className="text-xs text-cyan-DEFAULT font-medium">
              {analysis.source === 'groq' ? `Powered by Groq · ${analysis.model}` : 'Automated Analysis'}
            </span>
          </div>
        </div>

        {/* Verdict badge inline */}
        <div
          className="ml-auto px-3 py-1 rounded-full text-xs font-bold"
          style={{ backgroundColor: verdict.bg, border: `1px solid ${verdict.border}`, color: verdict.color }}
        >
          {verdict.emoji} {verdict.label}
        </div>
      </div>

      {/* Analysis text */}
      <p className="text-text-primary leading-relaxed text-sm">
        {analysis.text}
      </p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-border-subtle flex items-center gap-2">
        <AlertTriangle className="w-3.5 h-3.5 text-text-muted" />
        <span className="text-xs text-text-muted">AI analysis is advisory only. Always verify with multiple sources before trusting any URL.</span>
      </div>
    </div>
  )
}

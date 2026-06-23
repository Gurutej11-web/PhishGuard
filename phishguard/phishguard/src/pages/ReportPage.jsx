import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, ExternalLink, RefreshCw, Copy, CheckCircle } from 'lucide-react'
import ThreatGauge from '../components/report/ThreatGauge'
import AIAnalysisCard from '../components/report/AIAnalysisCard'
import SignalGrid from '../components/report/SignalGrid'
import VendorTable from '../components/report/VendorTable'
import DomainPanel from '../components/report/DomainPanel'
import URLStructurePanel from '../components/report/URLStructurePanel'
import ShareReport from '../components/report/ShareReport'
import { truncateUrl } from '../utils/urlAnalysis'

export default function ReportPage({ result }) {
  const navigate = useNavigate()
  const [urlCopied, setUrlCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-text-muted mb-4">No scan results found.</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Run a Scan
          </button>
        </div>
      </div>
    )
  }

  const copyUrl = async () => {
    await navigator.clipboard.writeText(result.url)
    setUrlCopied(true)
    setTimeout(() => setUrlCopied(false), 2000)
  }

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'feeds', label: `Threat Feeds${result.virusTotal?.total ? ` (${result.virusTotal.total})` : ''}` },
    { id: 'domain', label: 'Domain & IP' },
    { id: 'url', label: 'URL Analysis' },
  ]

  const verdictGlow = {
    boxShadow: `0 0 40px ${result.verdict.color}20, inset 0 1px 0 ${result.verdict.color}20`,
    borderColor: result.verdict.border,
  }

  return (
    <div className="min-h-screen pt-20 pb-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-text-muted hover:text-text-secondary transition-colors mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          New scan
        </button>

        {/* Report header card */}
        <div
          className="glass-card p-6 mb-6 border"
          style={verdictGlow}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
            {/* Gauge */}
            <div className="flex-shrink-0">
              <ThreatGauge score={result.threatScore} verdict={result.verdict} />
            </div>

            {/* Meta info */}
            <div className="flex-1 min-w-0">
              {/* URL */}
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs text-text-muted font-mono uppercase tracking-wider">Scanned URL</p>
                <button onClick={copyUrl} className="text-text-muted hover:text-cyan-DEFAULT transition-colors copy-btn">
                  {urlCopied ? <CheckCircle className="w-3.5 h-3.5 text-safe" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-cyan-DEFAULT transition-colors"
                  title="Open URL (dangerous)"
                  onClick={e => {
                    if (!window.confirm('⚠️ Warning: This URL may be dangerous. Are you sure you want to visit it?')) {
                      e.preventDefault()
                    }
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="font-mono text-sm text-text-code break-all mb-4">
                {result.url}
              </p>

              {/* Key stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg bg-bg-tertiary border border-border-subtle">
                  <p className="text-xs text-text-muted">Domain Age</p>
                  <p className="text-sm font-medium text-text-primary mt-0.5">
                    {result.domainInfo?.ageLabel || 'Unknown'}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-bg-tertiary border border-border-subtle">
                  <p className="text-xs text-text-muted">Vendors Flagged</p>
                  <p className="text-sm font-medium mt-0.5" style={{ color: result.virusTotal?.detections > 0 ? '#FF3B3B' : '#00FF88' }}>
                    {result.virusTotal?.total
                      ? `${result.virusTotal.detections} / ${result.virusTotal.total}`
                      : 'N/A'}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-bg-tertiary border border-border-subtle">
                  <p className="text-xs text-text-muted">Server Country</p>
                  <p className="text-sm font-medium text-text-primary mt-0.5">
                    {result.ipInfo?.country || 'Unknown'}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-bg-tertiary border border-border-subtle">
                  <p className="text-xs text-text-muted">Scan Duration</p>
                  <p className="text-sm font-medium text-text-primary mt-0.5">
                    {result.scanDuration}s
                  </p>
                </div>
              </div>

              {/* Timestamp + Share */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  <Clock className="w-3.5 h-3.5" />
                  Scanned {new Date(result.scannedAt).toLocaleString()}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-muted hover:text-text-primary border border-border-subtle hover:border-border-DEFAULT transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Rescan
                  </button>
                  <ShareReport result={result} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Analysis */}
        {result.aiAnalysis && (
          <div className="mb-6">
            <AIAnalysisCard analysis={result.aiAnalysis} verdict={result.verdict} />
          </div>
        )}

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 border-b border-border-subtle">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium transition-all -mb-px border-b-2 ${
                activeTab === tab.id
                  ? 'text-cyan-DEFAULT border-cyan-DEFAULT'
                  : 'text-text-muted border-transparent hover:text-text-secondary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-5">
          {activeTab === 'overview' && (
            <SignalGrid result={result} />
          )}

          {activeTab === 'feeds' && (
            <VendorTable virusTotal={result.virusTotal} />
          )}

          {activeTab === 'domain' && (
            <DomainPanel
              domainInfo={result.domainInfo}
              ipInfo={result.ipInfo}
              hostname={result.hostname}
            />
          )}

          {activeTab === 'url' && (
            <URLStructurePanel urlStructure={result.urlStructure} url={result.url} />
          )}
        </div>

        {/* Footer disclaimer */}
        <div className="mt-8 p-4 rounded-xl border border-border-subtle bg-bg-secondary/40">
          <p className="text-xs text-text-muted text-center leading-relaxed">
            PhishGuard provides threat intelligence for informational purposes only. Results are not a guarantee of safety.
            Always exercise caution with unknown URLs. This tool does not visit or execute the scanned URL.
          </p>
        </div>
      </div>
    </div>
  )
}

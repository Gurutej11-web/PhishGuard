import React from 'react'
import { Globe, Shield, Link2, Server, RefreshCw, Search } from 'lucide-react'

function SignalCard({ icon: Icon, title, score, maxScore = 100, color, findings, children }) {
  const pct = Math.min((score / maxScore) * 100, 100)

  const getBarColor = (s) => {
    if (s >= 75) return '#FF3B3B'
    if (s >= 50) return '#F59E0B'
    if (s >= 25) return '#22D3EE'
    return '#00FF88'
  }

  const barColor = color || getBarColor(pct)
  const riskLabel = pct >= 75 ? 'High Risk' : pct >= 50 ? 'Medium Risk' : pct >= 25 ? 'Low Risk' : 'Clean'

  return (
    <div className="glass-card-hover p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${barColor}15`, border: `1px solid ${barColor}30` }}
          >
            <Icon className="w-4 h-4" style={{ color: barColor }} />
          </div>
          <div>
            <p className="text-sm font-medium text-text-primary">{title}</p>
            <p className="text-xs font-medium mt-0.5" style={{ color: barColor }}>{riskLabel}</p>
          </div>
        </div>
        <span className="text-lg font-display font-bold" style={{ color: barColor }}>
          {Math.round(pct)}
        </span>
      </div>

      {/* Score bar */}
      <div className="progress-bar mb-3">
        <div
          className="progress-fill"
          style={{ width: `${pct}%`, background: barColor, boxShadow: `0 0 8px ${barColor}60`, transition: 'width 1s ease-out' }}
        />
      </div>

      {/* Findings */}
      {findings && findings.length > 0 ? (
        <ul className="space-y-1">
          {findings.slice(0, 3).map((f, i) => (
            <li key={i} className="text-xs text-text-secondary flex items-start gap-1.5">
              <span className="text-text-muted mt-0.5 flex-shrink-0">•</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-safe flex items-center gap-1.5">
          <span>✓</span> No issues detected
        </p>
      )}

      {children}
    </div>
  )
}

export default function SignalGrid({ result }) {
  const {
    urlStructure,
    domainInfo,
    virusTotal,
    googleSafeBrowsing,
    ipInfo,
    urlhaus,
    phishTank,
  } = result

  // Domain score
  let domainScore = 0
  const domainFindings = []
  if (domainInfo?.ageInDays !== null && domainInfo?.ageInDays !== undefined) {
    if (domainInfo.ageInDays < 7) { domainScore = 90; domainFindings.push(`Domain is only ${domainInfo.ageLabel} old`) }
    else if (domainInfo.ageInDays < 30) { domainScore = 70; domainFindings.push(`Recently registered: ${domainInfo.ageLabel} ago`) }
    else if (domainInfo.ageInDays < 90) { domainScore = 35; domainFindings.push(`Domain is ${domainInfo.ageLabel} old`) }
    else domainFindings.push(`Established domain: ${domainInfo.ageLabel} old`)
  } else {
    domainScore = 25
    domainFindings.push('Domain age could not be determined')
  }
  if (domainInfo?.country && domainInfo.country !== 'Unknown') {
    domainFindings.push(`Hosted in ${domainInfo.country}`)
  }
  if (domainInfo?.registrar && domainInfo.registrar !== 'Unknown') {
    domainFindings.push(`Registrar: ${domainInfo.registrar}`)
  }

  // Feed score
  let feedScore = 0
  const feedFindings = []
  if (virusTotal?.detections > 0) {
    feedScore = Math.min((virusTotal.detections / virusTotal.total) * 100, 100)
    feedFindings.push(`VirusTotal: ${virusTotal.detections}/${virusTotal.total} vendors flagged`)
  } else if (virusTotal?.total > 0) {
    feedFindings.push(`VirusTotal: Clean (0/${virusTotal.total})`)
  }
  if (googleSafeBrowsing?.unsafe) {
    feedScore = Math.max(feedScore, 80)
    feedFindings.push(`Google: ${googleSafeBrowsing.threats.join(', ')}`)
  } else {
    feedFindings.push('Google Safe Browsing: Clear')
  }
  if (urlhaus?.listed) {
    feedScore = Math.max(feedScore, 70)
    feedFindings.push(`URLhaus: Listed as ${urlhaus.threat || 'malicious'}`)
  } else {
    feedFindings.push('URLhaus: Not listed')
  }
  if (phishTank?.inDatabase) {
    feedScore = Math.max(feedScore, 65)
    feedFindings.push('PhishTank: Matches phishing patterns')
  }

  // IP score
  let ipScore = 0
  const ipFindings = []
  if (ipInfo?.isHosting) {
    ipScore += 20
    ipFindings.push('Datacenter/hosting IP (could be anonymous)')
  }
  if (ipInfo?.ip) ipFindings.push(`IP: ${ipInfo.ip}`)
  if (ipInfo?.isp) ipFindings.push(`ISP: ${ipInfo.isp}`)
  if (ipInfo?.city) ipFindings.push(`Location: ${ipInfo.city}, ${ipInfo.country}`)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-stagger">
      <SignalCard
        icon={Link2}
        title="URL Structure"
        score={urlStructure?.score || 0}
        findings={urlStructure?.flags?.length > 0 ? urlStructure.flags : null}
      />
      <SignalCard
        icon={Globe}
        title="Domain Trust"
        score={domainScore}
        findings={domainFindings}
      />
      <SignalCard
        icon={Shield}
        title="Threat Feeds"
        score={feedScore}
        findings={feedFindings.length > 0 ? feedFindings : null}
      />
      <SignalCard
        icon={Server}
        title="Server & IP"
        score={ipScore}
        findings={ipFindings.length > 0 ? ipFindings : null}
      />
      <SignalCard
        icon={Search}
        title="Safe Browsing"
        score={googleSafeBrowsing?.unsafe ? 85 : 0}
        findings={
          googleSafeBrowsing?.unsafe
            ? [`Threats detected: ${googleSafeBrowsing.threats.join(', ')}`]
            : ['Google Safe Browsing: Clear', 'No known malware or phishing']
        }
      />
      <SignalCard
        icon={RefreshCw}
        title="Redirect Safety"
        score={urlStructure?.details?.protocol === 'http:' ? 30 : 0}
        findings={
          urlStructure?.details?.protocol === 'http:'
            ? ['Unencrypted HTTP connection', 'No SSL/TLS protection']
            : ['HTTPS encryption active', 'Secure connection protocol']
        }
      />
    </div>
  )
}

import React from 'react'
import { Globe, Calendar, Clock, MapPin, Building, Copy, CheckCircle } from 'lucide-react'
import { useState } from 'react'

function InfoRow({ icon: Icon, label, value, mono, highlight }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="flex items-start gap-3 py-3 border-b border-border-subtle/50 last:border-0">
      <Icon className="w-4 h-4 text-text-muted mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-text-muted uppercase tracking-wider font-mono">{label}</p>
        <p className={`text-sm mt-0.5 ${mono ? 'font-mono text-text-code' : 'text-text-primary'} ${highlight ? 'font-medium' : ''} truncate`}>
          {value || 'Unknown'}
        </p>
      </div>
      {mono && value && (
        <button
          onClick={copy}
          className="flex-shrink-0 p-1 text-text-muted hover:text-cyan-DEFAULT transition-colors copy-btn"
        >
          {copied ? <CheckCircle className="w-3.5 h-3.5 text-safe" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      )}
    </div>
  )
}

export default function DomainPanel({ domainInfo, ipInfo, hostname }) {
  const getAgeRisk = (days) => {
    if (!days && days !== 0) return { color: '#6B7280', label: 'Unknown' }
    if (days < 7) return { color: '#FF3B3B', label: 'Critical — very new' }
    if (days < 30) return { color: '#FF6B35', label: 'High risk — recently registered' }
    if (days < 90) return { color: '#F59E0B', label: 'Moderate — relatively new' }
    if (days < 365) return { color: '#22D3EE', label: 'Low risk' }
    return { color: '#00FF88', label: 'Established domain' }
  }

  const ageRisk = getAgeRisk(domainInfo?.ageInDays)

  // Age bar width
  const ageBarWidth = domainInfo?.ageInDays
    ? Math.min((domainInfo.ageInDays / (365 * 5)) * 100, 100)
    : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Domain info */}
      <div className="glass-card p-4">
        <h3 className="section-label mb-4">Domain Intelligence</h3>
        <InfoRow icon={Globe} label="Hostname" value={hostname} mono />
        <InfoRow icon={Calendar} label="Registration Date" value={domainInfo?.registered ? new Date(domainInfo.registered).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown'} />
        <InfoRow icon={Clock} label="Domain Age" value={domainInfo?.ageLabel || 'Unknown'} highlight />
        <InfoRow icon={Building} label="Registrar" value={domainInfo?.registrar || 'Unknown'} />
        <InfoRow icon={Calendar} label="Expiry Date" value={domainInfo?.expiryDate ? new Date(domainInfo.expiryDate).toLocaleDateString() : 'Unknown'} />
        <InfoRow icon={MapPin} label="Country" value={domainInfo?.country || 'Unknown'} />

        {/* Age risk bar */}
        {domainInfo?.ageInDays !== undefined && domainInfo.ageInDays !== null && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-text-muted">Domain Age Risk</span>
              <span className="text-xs font-medium" style={{ color: ageRisk.color }}>{ageRisk.label}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${ageBarWidth}%`,
                  background: `linear-gradient(90deg, ${ageRisk.color}, ${ageRisk.color}88)`,
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>New</span>
              <span>5+ years</span>
            </div>
          </div>
        )}
      </div>

      {/* IP / Server info */}
      <div className="glass-card p-4">
        <h3 className="section-label mb-4">Server & IP Intelligence</h3>
        <InfoRow icon={Globe} label="IP Address" value={ipInfo?.ip || 'Unknown'} mono />
        <InfoRow icon={MapPin} label="Server Location" value={ipInfo?.city ? `${ipInfo.city}, ${ipInfo.country}` : ipInfo?.country || 'Unknown'} />
        <InfoRow icon={Building} label="ISP / Provider" value={ipInfo?.isp || 'Unknown'} />
        <InfoRow icon={Building} label="Organization" value={ipInfo?.org || 'Unknown'} />
        <InfoRow icon={Globe} label="ASN" value={ipInfo?.as || 'Unknown'} mono />
        <InfoRow
          icon={Clock}
          label="Hosting Type"
          value={ipInfo?.isHosting ? 'Datacenter / Hosting Provider' : 'Residential / Business'}
        />

        {/* Hosting badge */}
        {ipInfo?.isHosting !== undefined && (
          <div className="mt-4 p-3 rounded-lg border" style={{
            borderColor: ipInfo.isHosting ? 'rgba(245,158,11,0.3)' : 'rgba(0,255,136,0.3)',
            background: ipInfo.isHosting ? 'rgba(245,158,11,0.05)' : 'rgba(0,255,136,0.05)',
          }}>
            <p className="text-xs" style={{ color: ipInfo.isHosting ? '#F59E0B' : '#00FF88' }}>
              {ipInfo.isHosting
                ? '⚠ Datacenter IP — often used for anonymity and mass hosting. Phishing sites frequently use these.'
                : '✓ Non-datacenter IP — consistent with a legitimate business or residential host.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

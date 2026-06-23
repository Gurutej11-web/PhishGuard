// ─── API Service Layer ────────────────────────────────────────────────────────
// All external API calls go through here.
// API keys are loaded from environment variables.

const VIRUSTOTAL_KEY = import.meta.env.VITE_VIRUSTOTAL_KEY
const GROQ_KEY = import.meta.env.VITE_GROQ_KEY
const GOOGLE_SAFE_BROWSING_KEY = import.meta.env.VITE_GOOGLE_SAFE_BROWSING_KEY

// ─── VirusTotal ───────────────────────────────────────────────────────────────

export async function checkVirusTotal(url) {
  if (!VIRUSTOTAL_KEY) {
    return { detections: 0, total: 0, vendors: [], error: 'No API key', permalink: null }
  }

  try {
    // Submit URL for analysis
    const submitRes = await fetch('https://www.virustotal.com/api/v3/urls', {
      method: 'POST',
      headers: {
        'x-apikey': VIRUSTOTAL_KEY,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `url=${encodeURIComponent(url)}`
    })

    const submitData = await submitRes.json()
    const analysisId = submitData?.data?.id

    if (!analysisId) return { detections: 0, total: 0, vendors: [], error: 'Submit failed' }

    // Wait and fetch results
    await new Promise(r => setTimeout(r, 3000))

    const resultRes = await fetch(`https://www.virustotal.com/api/v3/analyses/${analysisId}`, {
      headers: { 'x-apikey': VIRUSTOTAL_KEY }
    })
    const resultData = await resultRes.json()
    const stats = resultData?.data?.attributes?.stats || {}
    const results = resultData?.data?.attributes?.results || {}

    const vendors = Object.entries(results).map(([vendor, info]) => ({
      vendor,
      result: info.result,
      category: info.category,
      flagged: info.category === 'malicious' || info.category === 'phishing' || info.category === 'suspicious'
    }))

    const detections = (stats.malicious || 0) + (stats.phishing || 0)
    const total = Object.keys(results).length

    return {
      detections,
      total,
      stats,
      vendors: vendors.sort((a, b) => (b.flagged ? 1 : 0) - (a.flagged ? 1 : 0)),
      permalink: `https://www.virustotal.com/gui/url/${btoa(url).replace(/=/g, '')}`,
    }
  } catch (err) {
    console.error('VirusTotal error:', err)
    return { detections: 0, total: 0, vendors: [], error: err.message }
  }
}

// ─── Google Safe Browsing ─────────────────────────────────────────────────────

export async function checkGoogleSafeBrowsing(url) {
  if (!GOOGLE_SAFE_BROWSING_KEY) {
    return { unsafe: false, threats: [], error: 'No API key' }
  }

  try {
    const res = await fetch(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${GOOGLE_SAFE_BROWSING_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client: { clientId: 'phishguard', clientVersion: '1.0.0' },
          threatInfo: {
            threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
            platformTypes: ['ANY_PLATFORM'],
            threatEntryTypes: ['URL'],
            threatEntries: [{ url }]
          }
        })
      }
    )

    const data = await res.json()
    const matches = data.matches || []

    return {
      unsafe: matches.length > 0,
      threats: matches.map(m => m.threatType),
    }
  } catch (err) {
    return { unsafe: false, threats: [], error: err.message }
  }
}

// ─── PhishTank ────────────────────────────────────────────────────────────────

export async function checkPhishTank(url) {
  // PhishTank requires server-side call to avoid CORS
  // For demo: simulate with URL pattern matching
  const suspiciousPatterns = [
    /paypa[l1]\..*\.(xyz|tk|top|click)/i,
    /secure.*login.*\.(xyz|tk|top)/i,
    /account-verify\./i,
  ]
  const inDatabase = suspiciousPatterns.some(p => p.test(url))
  return { inDatabase, source: 'pattern-match', note: 'Full PhishTank requires server-side proxy' }
}

// ─── URLhaus ──────────────────────────────────────────────────────────────────

export async function checkURLhaus(url) {
  try {
    const res = await fetch('https://urlhaus-api.abuse.ch/v1/url/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `url=${encodeURIComponent(url)}`,
    })
    const data = await res.json()
    return {
      listed: data.query_status === 'is_listed',
      status: data.query_status,
      threat: data.threat,
      tags: data.tags || [],
    }
  } catch (err) {
    return { listed: false, error: err.message }
  }
}

// ─── WHOIS / Domain Age ───────────────────────────────────────────────────────

export async function checkDomainAge(hostname) {
  try {
    // Use RDAP (free, no key needed)
    const tld = hostname.split('.').pop()
    const rdapRes = await fetch(`https://rdap.org/domain/${hostname}`)

    if (!rdapRes.ok) throw new Error('RDAP lookup failed')

    const data = await rdapRes.json()
    const events = data.events || []
    const registrationEvent = events.find(e => e.eventAction === 'registration')

    if (registrationEvent) {
      const registeredDate = new Date(registrationEvent.eventDate)
      const now = new Date()
      const ageInDays = Math.floor((now - registeredDate) / (1000 * 60 * 60 * 24))

      return {
        registered: registrationEvent.eventDate,
        ageInDays,
        ageLabel: formatAge(ageInDays),
        registrar: data.entities?.[0]?.vcardArray?.[1]?.find(e => e[0] === 'fn')?.[3] || 'Unknown',
        country: data.entities?.[0]?.vcardArray?.[1]?.find(e => e[0] === 'adr')?.[3]?.['country-name'] || 'Unknown',
        expiryDate: events.find(e => e.eventAction === 'expiration')?.eventDate || null,
      }
    }

    throw new Error('No registration date found')
  } catch (err) {
    // Try ip-api.com for at least geolocation
    try {
      const geoRes = await fetch(`https://ip-api.com/json/${hostname}?fields=country,city,isp,org,as`)
      const geoData = await geoRes.json()
      return {
        registered: null,
        ageInDays: null,
        ageLabel: 'Unknown',
        registrar: geoData.isp || 'Unknown',
        country: geoData.country || 'Unknown',
        city: geoData.city,
        isp: geoData.isp,
        org: geoData.org,
        as: geoData.as,
        expiryDate: null,
      }
    } catch {
      return { ageInDays: null, ageLabel: 'Unknown', error: err.message }
    }
  }
}

function formatAge(days) {
  if (days < 1) return 'Less than 1 day'
  if (days < 30) return `${days} days`
  if (days < 365) return `${Math.floor(days / 30)} months`
  const years = Math.floor(days / 365)
  const months = Math.floor((days % 365) / 30)
  return months > 0 ? `${years}y ${months}m` : `${years} years`
}

// ─── IP Geolocation ───────────────────────────────────────────────────────────

export async function checkIPGeolocation(hostname) {
  try {
    const res = await fetch(`https://ip-api.com/json/${hostname}?fields=status,country,countryCode,city,isp,org,as,query,lat,lon,timezone,hosting`)
    const data = await res.json()

    if (data.status !== 'success') throw new Error('Lookup failed')

    return {
      ip: data.query,
      country: data.country,
      countryCode: data.countryCode?.toLowerCase(),
      city: data.city,
      isp: data.isp,
      org: data.org,
      as: data.as,
      lat: data.lat,
      lon: data.lon,
      timezone: data.timezone,
      isHosting: data.hosting,
    }
  } catch (err) {
    return { error: err.message }
  }
}

// ─── SSL Check ────────────────────────────────────────────────────────────────

export async function checkSSL(hostname) {
  try {
    // Use SSL Labs API (free)
    const startRes = await fetch(
      `https://api.ssllabs.com/api/v3/analyze?host=${hostname}&startNew=on&all=done&ignoreMismatch=on`
    )
    const startData = await startRes.json()

    // Poll for completion (max 30s for demo)
    let attempts = 0
    let data = startData
    while (data.status !== 'READY' && data.status !== 'ERROR' && attempts < 10) {
      await new Promise(r => setTimeout(r, 3000))
      const pollRes = await fetch(`https://api.ssllabs.com/api/v3/analyze?host=${hostname}&all=done`)
      data = await pollRes.json()
      attempts++
    }

    if (data.status === 'READY' && data.endpoints?.[0]) {
      const endpoint = data.endpoints[0]
      return {
        valid: endpoint.grade && endpoint.grade !== 'T' && endpoint.grade !== 'M',
        grade: endpoint.grade || 'F',
        hasWarnings: endpoint.hasWarnings,
        isExceptional: endpoint.grade === 'A+',
      }
    }

    // Fallback: just check if HTTPS works
    return { valid: true, grade: 'Unknown', note: 'SSL Labs analysis pending' }
  } catch {
    return { valid: true, grade: 'Unknown', note: 'SSL check unavailable' }
  }
}

// ─── Screenshot via Screenshot API ───────────────────────────────────────────

export function getScreenshotUrl(url) {
  // Using a free screenshot service
  return `https://api.urlbox.io/v1/render/png?url=${encodeURIComponent(url)}&width=1200&height=800&full_page=false&force=true`
}

// ─── Groq AI Analysis ─────────────────────────────────────────────────────────

export async function generateAIAnalysis(url, scanData) {
  if (!GROQ_KEY) {
    return generateFallbackAnalysis(url, scanData)
  }

  const signals = buildSignalSummary(url, scanData)

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 300,
        temperature: 0.4,
        messages: [
          {
            role: 'system',
            content: `You are a senior cybersecurity analyst. You analyze URL threat intelligence data and write clear, authoritative threat assessments for non-technical users. Be direct, specific, and explain WHY something is dangerous. Never use jargon without explaining it. Write in 3-4 sentences maximum. Do not use bullet points. Do not start with "Based on" or "The analysis shows".`
          },
          {
            role: 'user',
            content: `Analyze this URL and write a threat assessment paragraph:\n\nURL: ${url}\n\nThreat Signals:\n${signals}\n\nWrite a 3-4 sentence plain-English verdict. Be specific about what was found and what the risk is.`
          }
        ]
      })
    })

    const data = await res.json()
    const text = data.choices?.[0]?.message?.content

    if (!text) throw new Error('No response from Groq')
    return { text, model: 'llama-3.3-70b', source: 'groq' }
  } catch (err) {
    console.error('Groq error:', err)
    return generateFallbackAnalysis(url, scanData)
  }
}

function buildSignalSummary(url, scanData) {
  const lines = []

  const verdict = scanData.verdict
  lines.push(`Overall Threat Score: ${scanData.threatScore}/100 (${verdict?.label})`)

  if (scanData.virusTotal?.detections > 0) {
    lines.push(`VirusTotal: ${scanData.virusTotal.detections}/${scanData.virusTotal.total} security vendors flagged this URL`)
  } else if (scanData.virusTotal?.total > 0) {
    lines.push(`VirusTotal: Clean — 0/${scanData.virusTotal.total} vendors flagged this URL`)
  }

  if (scanData.domainInfo?.ageInDays !== null && scanData.domainInfo?.ageInDays !== undefined) {
    lines.push(`Domain age: ${scanData.domainInfo.ageLabel} (registered ${scanData.domainInfo.registered || 'unknown date'})`)
  }

  if (scanData.googleSafeBrowsing?.unsafe) {
    lines.push(`Google Safe Browsing: FLAGGED — threats: ${scanData.googleSafeBrowsing.threats.join(', ')}`)
  }

  if (scanData.urlStructure?.flags?.length > 0) {
    lines.push(`URL structure issues: ${scanData.urlStructure.flags.slice(0, 4).join('; ')}`)
  }

  if (scanData.ipInfo?.country) {
    lines.push(`Server location: ${scanData.ipInfo.city || ''} ${scanData.ipInfo.country}, ISP: ${scanData.ipInfo.isp || 'Unknown'}`)
  }

  if (scanData.phishTank?.inDatabase) {
    lines.push('PhishTank: This URL matches known phishing patterns')
  }

  if (scanData.urlhaus?.listed) {
    lines.push(`URLhaus: Listed as ${scanData.urlhaus.threat || 'malicious'}`)
  }

  return lines.join('\n')
}

function generateFallbackAnalysis(url, scanData) {
  const score = scanData.threatScore || 0
  const verdict = scanData.verdict

  let text = ''

  if (score >= 75) {
    const detections = scanData.virusTotal?.detections || 0
    const domainAge = scanData.domainInfo?.ageLabel
    text = `This URL shows strong indicators of a phishing attack. ${detections > 0 ? `${detections} security vendors have already flagged it as malicious. ` : ''}${domainAge && scanData.domainInfo?.ageInDays < 30 ? `The domain was registered only ${domainAge} ago — a hallmark of disposable phishing infrastructure. ` : ''}Visiting this link could expose your credentials or install malware. Do not click.`
  } else if (score >= 55) {
    text = `Multiple threat signals suggest this URL is likely used for phishing or social engineering. ${scanData.urlStructure?.flags?.length > 0 ? `The URL structure shows suspicious patterns: ${scanData.urlStructure.flags[0].toLowerCase()}. ` : ''}Proceed with extreme caution and do not enter any personal information if you visit this page.`
  } else if (score >= 35) {
    text = `This URL has some suspicious characteristics that warrant caution. While it hasn't been confirmed as malicious, ${scanData.urlStructure?.flags?.length > 0 ? `the structure raises concerns: ${scanData.urlStructure.flags[0].toLowerCase()}. ` : 'some threat signals were detected. '}Verify the source of this link before proceeding.`
  } else if (score >= 10) {
    text = `This URL appears mostly safe with minor concerns noted. No major threat feeds have flagged it, but always exercise general caution when clicking unknown links. Verify that the domain matches the service you intend to visit.`
  } else {
    text = `This URL shows no significant threat indicators. No security vendors have flagged it, the domain appears established, and the URL structure looks legitimate. Standard online safety practices still apply.`
  }

  return { text, model: 'fallback', source: 'local' }
}

// ─── Recent Scans Storage ─────────────────────────────────────────────────────

export function saveRecentScan(url, verdict, score) {
  try {
    const recent = getRecentScans()
    const newScan = {
      url,
      domain: new URL(url.startsWith('http') ? url : `https://${url}`).hostname,
      verdict: verdict.label,
      score,
      color: verdict.color,
      timestamp: Date.now(),
    }
    const updated = [newScan, ...recent.filter(s => s.url !== url)].slice(0, 10)
    localStorage.setItem('phishguard_recent', JSON.stringify(updated))
  } catch {}
}

export function getRecentScans() {
  try {
    return JSON.parse(localStorage.getItem('phishguard_recent') || '[]')
  } catch {
    return []
  }
}

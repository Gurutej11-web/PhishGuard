// ─── URL Structure Analysis ───────────────────────────────────────────────────

export function parseURL(rawUrl) {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`)
    return { valid: true, url }
  } catch {
    return { valid: false, url: null }
  }
}

export function analyzeURLStructure(rawUrl) {
  const { valid, url } = parseURL(rawUrl)
  if (!valid) return { score: 100, flags: ['Invalid URL format'], details: {} }

  const flags = []
  let riskScore = 0

  const hostname = url.hostname
  const fullUrl = url.href

  // 1. IP address as domain
  const ipPattern = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/
  if (ipPattern.test(hostname)) {
    flags.push('IP address used as domain (major red flag)')
    riskScore += 40
  }

  // 2. Suspicious TLDs
  const suspiciousTLDs = ['.xyz', '.tk', '.top', '.click', '.gq', '.cf', '.ml', '.ga', '.pw', '.cc', '.ws', '.biz']
  const tld = '.' + hostname.split('.').pop()
  if (suspiciousTLDs.includes(tld)) {
    flags.push(`Suspicious TLD: ${tld}`)
    riskScore += 20
  }

  // 3. URL length
  if (fullUrl.length > 100) {
    flags.push(`Abnormally long URL (${fullUrl.length} chars)`)
    riskScore += 15
  }

  // 4. Homoglyph detection
  const homoglyphs = {
    '0': 'o', '1': 'l', '3': 'e', '4': 'a', '5': 's', '@': 'a',
    'rn': 'm', 'vv': 'w'
  }
  const homoglyphBrands = ['paypal', 'amazon', 'google', 'microsoft', 'apple', 'netflix', 'facebook', 'twitter', 'instagram', 'bank', 'chase', 'wellsfargo']
  let homoglyphFound = false
  for (const brand of homoglyphBrands) {
    // Check if hostname contains suspicious variations
    const normalized = hostname.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/rn/g, 'm')
    if (normalized.includes(brand) && !hostname.includes(brand)) {
      flags.push(`Homoglyph attack detected: impersonating "${brand}"`)
      riskScore += 50
      homoglyphFound = true
      break
    }
  }

  // 5. Subdomain depth
  const subdomains = hostname.split('.').length - 2
  if (subdomains > 3) {
    flags.push(`Excessive subdomain depth (${subdomains} levels)`)
    riskScore += 20
  }

  // 6. Suspicious keywords in path
  const suspiciousKeywords = ['verify', 'confirm', 'secure', 'login', 'signin', 'account', 'update', 'password', 'credential', 'bank', 'paypal', 'amazon']
  const pathLower = (url.pathname + url.search).toLowerCase()
  const foundKeywords = suspiciousKeywords.filter(kw => pathLower.includes(kw))
  if (foundKeywords.length >= 2) {
    flags.push(`Multiple phishing keywords in URL: ${foundKeywords.slice(0, 3).join(', ')}`)
    riskScore += 25
  }

  // 7. Brand impersonation in subdomain (not main domain)
  const brands = ['paypal', 'amazon', 'google', 'microsoft', 'apple', 'netflix', 'facebook', 'chase', 'wellsfargo', 'bankofamerica']
  const domainParts = hostname.split('.')
  const mainDomain = domainParts.slice(-2).join('.')
  for (const brand of brands) {
    if (hostname.includes(brand) && !mainDomain.includes(brand)) {
      flags.push(`Brand name "${brand}" appears in subdomain, not in main domain`)
      riskScore += 35
      break
    }
  }

  // 8. URL entropy (randomness)
  const entropy = calculateEntropy(hostname)
  if (entropy > 4.0 && hostname.length > 15) {
    flags.push(`High domain entropy (${entropy.toFixed(2)}) — may be auto-generated`)
    riskScore += 15
  }

  // 9. Encoded characters
  if (fullUrl.includes('%') && (fullUrl.match(/%[0-9A-F]{2}/gi) || []).length > 3) {
    flags.push('Excessive URL encoding — may be hiding malicious content')
    riskScore += 15
  }

  // 10. Non-standard port
  if (url.port && !['80', '443', ''].includes(url.port)) {
    flags.push(`Non-standard port: ${url.port}`)
    riskScore += 20
  }

  // 11. HTTP (not HTTPS)
  if (url.protocol === 'http:') {
    flags.push('No HTTPS — connection is not encrypted')
    riskScore += 20
  }

  // 12. Double domain / at sign
  if (fullUrl.includes('@')) {
    flags.push('URL contains "@" — can be used to disguise real destination')
    riskScore += 40
  }

  return {
    score: Math.min(riskScore, 100),
    flags,
    details: {
      protocol: url.protocol,
      hostname,
      path: url.pathname,
      query: url.search,
      port: url.port || (url.protocol === 'https:' ? '443' : '80'),
      tld,
      subdomainDepth: subdomains,
      urlLength: fullUrl.length,
      entropy: entropy.toFixed(2),
      hasHomoglyph: homoglyphFound,
      keywords: foundKeywords,
    }
  }
}

function calculateEntropy(str) {
  const freq = {}
  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1
  const len = str.length
  return -Object.values(freq).reduce((sum, f) => {
    const p = f / len
    return sum + p * Math.log2(p)
  }, 0)
}

// ─── Threat Score Calculation ─────────────────────────────────────────────────

export function calculateThreatScore(results) {
  const {
    urlStructure,
    domainAge,
    sslInfo,
    virusTotalDetections,
    virusTotalTotal,
    googleSafeBrowsing,
    phishTank,
    urlhaus,
  } = results

  let score = 0
  let weights = []

  // Threat feeds (35%)
  let feedScore = 0
  if (googleSafeBrowsing?.unsafe) feedScore += 40
  if (phishTank?.inDatabase) feedScore += 35
  if (urlhaus?.listed) feedScore += 35
  if (virusTotalTotal > 0) {
    const ratio = virusTotalDetections / virusTotalTotal
    feedScore += Math.round(ratio * 100)
  }
  feedScore = Math.min(feedScore, 100)
  weights.push({ score: feedScore, weight: 0.35 })

  // Domain trust (25%)
  let domainScore = 0
  if (domainAge !== null && domainAge !== undefined) {
    if (domainAge < 7) domainScore = 90
    else if (domainAge < 30) domainScore = 70
    else if (domainAge < 90) domainScore = 40
    else if (domainAge < 365) domainScore = 15
    else domainScore = 0
  } else {
    domainScore = 30 // unknown = somewhat suspicious
  }
  weights.push({ score: domainScore, weight: 0.25 })

  // SSL (15%)
  let sslScore = 0
  if (!sslInfo?.valid) sslScore = 80
  else if (sslInfo?.selfSigned) sslScore = 60
  else if (sslInfo?.daysUntilExpiry < 7) sslScore = 50
  else if (sslInfo?.certAge < 3) sslScore = 30 // cert issued very recently
  weights.push({ score: sslScore, weight: 0.15 })

  // URL structure (25%)
  weights.push({ score: urlStructure?.score || 0, weight: 0.25 })

  // Calculate weighted average
  const totalScore = weights.reduce((sum, w) => sum + w.score * w.weight, 0)
  return Math.round(totalScore)
}

export function getVerdict(score) {
  if (score >= 75) return { label: 'CONFIRMED THREAT', color: '#FF3B3B', bg: 'rgba(255,59,59,0.1)', border: 'rgba(255,59,59,0.4)', emoji: '🔴', level: 4 }
  if (score >= 55) return { label: 'LIKELY PHISHING', color: '#FF6B35', bg: 'rgba(255,107,53,0.1)', border: 'rgba(255,107,53,0.4)', emoji: '🟠', level: 3 }
  if (score >= 35) return { label: 'SUSPICIOUS', color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.4)', emoji: '🟡', level: 2 }
  if (score >= 10) return { label: 'LOW RISK', color: '#22D3EE', bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.4)', emoji: '🔵', level: 1 }
  return { label: 'SAFE', color: '#00FF88', bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.4)', emoji: '🟢', level: 0 }
}

export function formatDomain(url) {
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname
  } catch {
    return url
  }
}

export function truncateUrl(url, maxLen = 60) {
  if (url.length <= maxLen) return url
  return url.substring(0, maxLen) + '…'
}

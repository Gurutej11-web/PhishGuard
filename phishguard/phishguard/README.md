# 🛡️ PhishGuard — Real-Time URL Threat Intelligence

> Built for **CyberCoders 2026 Hackathon** — Cybersecurity Category

PhishGuard analyzes any URL and delivers a comprehensive threat intelligence report in under 10 seconds — powered by 90+ security feeds, deep URL analysis, and AI-generated assessments via Groq.

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/phishguard.git
cd phishguard

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and add your API keys (see below)

# 4. Start the dev server
npm run dev
```

Visit `http://localhost:3000`

---

## 🔑 API Keys Setup

All APIs used are **free**. Open `.env` and add:

| Variable | Service | Get Key At |
|---|---|---|
| `VITE_GROQ_KEY` | Groq AI (required for AI analysis) | [console.groq.com](https://console.groq.com) |
| `VITE_VIRUSTOTAL_KEY` | VirusTotal (90+ vendor scan) | [virustotal.com](https://www.virustotal.com/gui/my-apikey) |
| `VITE_GOOGLE_SAFE_BROWSING_KEY` | Google Safe Browsing | [developers.google.com](https://developers.google.com/safe-browsing/v4/get-started) |

> **Minimum setup:** Just add `VITE_GROQ_KEY` and the app fully works with local URL analysis.

---

## ✨ Features

### Analysis Engine
- **12+ URL structure checks** — homoglyph detection, entropy scoring, suspicious TLDs, brand impersonation, subdomain depth, encoded characters, IP-as-domain
- **Domain intelligence** — RDAP WHOIS lookup, domain age, registrar, expiry
- **IP & server intel** — Geolocation, ISP identification, datacenter detection
- **90+ threat feeds** — VirusTotal, Google Safe Browsing, URLhaus, PhishTank
- **AI analyst narrative** — Groq (Llama 3.3 70B) synthesizes all signals into plain English

### Threat Score
Weighted composite score across 5 categories:
- Threat Feeds (35%)
- Domain Trust (25%)
- URL Structure (25%)
- SSL Health (15%)

### Verdicts
🟢 **SAFE** | 🔵 **LOW RISK** | 🟡 **SUSPICIOUS** | 🟠 **LIKELY PHISHING** | 🔴 **CONFIRMED THREAT**

### UI
- Dark cyberpunk interface with animated particle network
- Animated radar scanning progress
- Radial threat score gauge
- Tabbed report: Overview, Threat Feeds, Domain & IP, URL Analysis
- Phishing education page with interactive quiz
- Mobile responsive

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS (custom design system) |
| Routing | React Router v6 |
| AI | Groq API (Llama 3.3 70B) |
| Threat Feeds | VirusTotal, Google Safe Browsing, URLhaus |
| Domain Data | RDAP, ip-api.com |
| Animations | CSS animations + Canvas particles |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/         # Navbar, Footer, ParticleBackground
│   ├── scanner/        # URLInput, ScanProgress, RecentScans
│   └── report/         # ThreatGauge, AIAnalysisCard, SignalGrid,
│                       # VendorTable, DomainPanel, URLStructurePanel
├── pages/              # HomePage, ReportPage, EducationPage, AboutPage
├── hooks/
│   └── useScanner.js   # Main scan orchestrator
└── utils/
    ├── urlAnalysis.js  # URL parsing, structural analysis, scoring
    └── apiService.js   # All external API calls + Groq integration
```

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm run build
# Connect GitHub repo to Vercel, add env variables in dashboard
```

### Netlify
```bash
npm run build
# Deploy dist/ folder, add env variables in site settings
```

> **Important:** Add all `VITE_*` environment variables in your hosting platform's settings.

---

## 🔒 Privacy

PhishGuard **never stores** URLs you analyze. All analysis is ephemeral. No login required.

---

## 📋 Hackathon Submission Notes

- **Challenge:** CyberCoders 2026 — Cybersecurity Web Track
- **Category:** URL Threat Intelligence / Phishing Detection
- **Security problem addressed:** Most people cannot identify phishing URLs without technical expertise. PhishGuard democratizes threat intelligence by combining multi-source scanning with AI-powered plain-English explanations.

---

Built with ❤️ for CyberCoders 2026

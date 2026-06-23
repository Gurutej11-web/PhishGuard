import React, { useEffect, useState } from 'react'

export default function ThreatGauge({ score, verdict }) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 100)
    return () => clearTimeout(timer)
  }, [score])

  const radius = 64
  const circumference = 2 * Math.PI * radius
  const maxAngle = 0.75 // 270 degrees (3/4 of circle)
  const dashOffset = circumference * (1 - (animated / 100) * maxAngle)

  // Color stops
  const getColor = (s) => {
    if (s >= 75) return '#FF3B3B'
    if (s >= 55) return '#FF6B35'
    if (s >= 35) return '#F59E0B'
    if (s >= 10) return '#22D3EE'
    return '#00FF88'
  }

  const color = getColor(score)
  const trackOffset = circumference * (1 - maxAngle)

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <svg viewBox="0 0 160 160" className="w-full h-full -rotate-[135deg]">
          {/* Track */}
          <circle
            cx="80" cy="80" r={radius}
            fill="none"
            stroke="#1E2D40"
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={trackOffset}
            strokeLinecap="round"
          />
          {/* Score arc */}
          <circle
            cx="80" cy="80" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease',
              filter: `drop-shadow(0 0 8px ${color}60)`,
            }}
          />
          {/* Tick marks */}
          {[0, 25, 50, 75, 100].map(tick => {
            const angle = (tick / 100) * maxAngle * 360 - 135
            const rad = (angle * Math.PI) / 180
            const x1 = 80 + 72 * Math.cos(rad)
            const y1 = 80 + 72 * Math.sin(rad)
            const x2 = 80 + 80 * Math.cos(rad)
            const y2 = 80 + 80 * Math.sin(rad)
            return (
              <line
                key={tick}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#1E2D40"
                strokeWidth="2"
              />
            )
          })}
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-4xl font-display font-bold leading-none"
            style={{ color, textShadow: `0 0 20px ${color}60` }}
          >
            {animated}
          </span>
          <span className="text-xs text-text-muted mt-1 font-mono">/ 100</span>
        </div>
      </div>

      {/* Verdict badge */}
      <div
        className="mt-3 px-4 py-1.5 rounded-full text-sm font-display font-bold tracking-wide verdict-pulse"
        style={{
          backgroundColor: verdict.bg,
          border: `1px solid ${verdict.border}`,
          color: verdict.color,
          boxShadow: `0 0 20px ${verdict.color}40`,
        }}
      >
        {verdict.emoji} {verdict.label}
      </div>

      {/* Scale labels */}
      <div className="flex justify-between w-36 mt-2">
        <span className="text-xs text-safe font-mono">Safe</span>
        <span className="text-xs text-critical font-mono">Threat</span>
      </div>
    </div>
  )
}

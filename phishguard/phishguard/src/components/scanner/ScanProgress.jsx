import React from 'react'
import { CheckCircle, Circle, Loader } from 'lucide-react'
import { SCAN_STEPS } from '../../hooks/useScanner'

export default function ScanProgress({ currentStep, completedSteps, url }) {
  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div className="glass-card p-6">
        {/* Radar animation */}
        <div className="flex justify-center mb-6">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-2 border-cyan-DEFAULT/20 animate-ping" style={{ animationDuration: '1.5s' }} />
            <div className="absolute inset-2 rounded-full border border-cyan-DEFAULT/30 animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.3s' }} />
            <div className="absolute inset-4 rounded-full border border-cyan-DEFAULT/40 animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.6s' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-cyan-DEFAULT shadow-[0_0_15px_rgba(0,212,255,0.8)] animate-pulse" />
            </div>
            {/* Sweep line */}
            <div
              className="absolute inset-0 rounded-full overflow-hidden"
              style={{ animation: 'spin 2s linear infinite' }}
            >
              <div
                className="absolute top-0 left-1/2 w-0.5 h-1/2 origin-bottom"
                style={{ background: 'linear-gradient(to top, rgba(0,212,255,0.8), transparent)' }}
              />
            </div>
          </div>
        </div>

        {/* URL being scanned */}
        <p className="text-center text-text-secondary text-sm mb-6">
          Scanning <span className="font-mono text-cyan-DEFAULT truncate">{url?.length > 50 ? url.substring(0, 50) + '…' : url}</span>
        </p>

        {/* Steps */}
        <div className="space-y-2.5">
          {SCAN_STEPS.map((step, idx) => {
            const done = completedSteps.includes(step.id)
            const active = idx === currentStep && !done

            return (
              <div
                key={step.id}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                  active ? 'bg-cyan-dim border border-cyan-DEFAULT/30' : ''
                } ${done ? 'opacity-60' : idx > currentStep ? 'opacity-30' : ''}`}
              >
                <div className="flex-shrink-0 w-5 h-5">
                  {done ? (
                    <CheckCircle className="w-5 h-5 text-safe" />
                  ) : active ? (
                    <Loader className="w-5 h-5 text-cyan-DEFAULT animate-spin" />
                  ) : (
                    <Circle className="w-5 h-5 text-border-DEFAULT" />
                  )}
                </div>
                <span className="text-sm">
                  <span className="mr-2">{step.icon}</span>
                  <span className={active ? 'text-text-primary font-medium' : 'text-text-secondary'}>
                    {step.label}
                  </span>
                </span>
                {active && (
                  <div className="ml-auto flex gap-0.5">
                    {[0, 1, 2].map(i => (
                      <div
                        key={i}
                        className="w-1 h-1 rounded-full bg-cyan-DEFAULT animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-6 progress-bar">
          <div
            className="progress-fill bg-gradient-to-r from-cyan-DEFAULT to-blue-500"
            style={{ width: `${Math.round((completedSteps.length / SCAN_STEPS.length) * 100)}%` }}
          />
        </div>
        <p className="text-center text-xs text-text-muted mt-2">
          {completedSteps.length} / {SCAN_STEPS.length} checks complete
        </p>
      </div>
    </div>
  )
}

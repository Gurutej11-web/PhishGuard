import React, { useState, useRef } from 'react'
import { Search, Clipboard, X, ArrowRight, Shield } from 'lucide-react'

export default function URLInput({ onScan, scanning, error }) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e?.preventDefault()
    if (value.trim() && !scanning) {
      onScan(value.trim())
    }
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setValue(text.trim())
      inputRef.current?.focus()
    } catch {}
  }

  const clear = () => {
    setValue('')
    inputRef.current?.focus()
  }

  const isValidish = value.length > 3 && (value.includes('.') || value.includes('://'))

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className={`url-input-wrapper transition-all duration-300 ${focused || value ? 'opacity-100' : 'opacity-80'}`}>
          <div className="url-input-inner flex items-center gap-3 px-4 py-3.5">
            {/* Icon */}
            <div className={`flex-shrink-0 transition-colors duration-200 ${scanning ? 'text-cyan-DEFAULT' : 'text-text-muted'}`}>
              {scanning ? (
                <div className="relative w-5 h-5">
                  <div className="absolute inset-0 rounded-full border-2 border-cyan-DEFAULT/30 animate-ping" />
                  <div className="w-5 h-5 rounded-full border-2 border-cyan-DEFAULT border-t-transparent animate-spin" />
                </div>
              ) : (
                <Search className="w-5 h-5" />
              )}
            </div>

            {/* Input */}
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={e => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="Paste any URL to analyze — https://suspicious-site.com"
              disabled={scanning}
              className="flex-1 bg-transparent text-text-primary placeholder-text-muted font-mono text-sm outline-none disabled:opacity-50 min-w-0"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
            />

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {value && !scanning && (
                <button
                  type="button"
                  onClick={clear}
                  className="p-1.5 text-text-muted hover:text-text-secondary transition-colors rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              {!value && !scanning && (
                <button
                  type="button"
                  onClick={handlePaste}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text-muted hover:text-cyan-DEFAULT transition-colors rounded-md hover:bg-cyan-dim"
                >
                  <Clipboard className="w-3.5 h-3.5" />
                  Paste
                </button>
              )}
              <button
                type="submit"
                disabled={!isValidish || scanning}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isValidish && !scanning
                    ? 'bg-cyan-DEFAULT text-bg-primary hover:shadow-cyan hover:scale-105'
                    : 'bg-border-subtle text-text-muted cursor-not-allowed'
                }`}
              >
                {scanning ? (
                  <>Scanning<span className="animate-pulse">...</span></>
                ) : (
                  <>
                    Analyze
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="mt-2 text-sm text-critical flex items-center gap-2 pl-2">
            <span>⚠</span> {error}
          </p>
        )}

        {/* Examples */}
        {!value && !scanning && (
          <div className="mt-3 flex flex-wrap items-center gap-2 justify-center">
            <span className="text-xs text-text-muted">Try:</span>
            {[
              'https://google.com',
              'https://github.com',
              'http://paypa1-secure-verify.xyz/login',
            ].map(example => (
              <button
                key={example}
                type="button"
                onClick={() => setValue(example)}
                className="text-xs font-mono text-text-muted hover:text-cyan-DEFAULT transition-colors px-2 py-1 rounded border border-border-subtle hover:border-cyan-DEFAULT/40 hover:bg-cyan-dim"
              >
                {example.length > 40 ? example.substring(0, 40) + '…' : example}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  )
}

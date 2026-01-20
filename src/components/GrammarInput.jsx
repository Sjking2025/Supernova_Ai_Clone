import { useState, useEffect, useRef } from 'react'
import aiTutor from '../utils/aiTutor'

/**
 * GrammarInput - Input with real-time grammar error highlighting
 * Shows errors with underlines and tooltips in Tamil
 */
export default function GrammarInput({ 
  value, 
  onChange, 
  onSubmit, 
  placeholder = "Type your sentence..."
}) {
  const [errors, setErrors] = useState([])
  const [activeError, setActiveError] = useState(null)
  const inputRef = useRef(null)
  const highlightRef = useRef(null)
  
  // Check grammar as user types
  useEffect(() => {
    if (value.length > 3) {
      const foundErrors = aiTutor.checkGrammarInline(value)
      setErrors(foundErrors)
    } else {
      setErrors([])
    }
  }, [value])
  
  // Sync scroll between input and highlight overlay
  const handleScroll = () => {
    if (highlightRef.current && inputRef.current) {
      highlightRef.current.scrollTop = inputRef.current.scrollTop
      highlightRef.current.scrollLeft = inputRef.current.scrollLeft
    }
  }
  
  // Handle key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSubmit && onSubmit()
    }
  }
  
  // Render text with error highlights
  const renderHighlightedText = () => {
    if (errors.length === 0) {
      return <span className="invisible">{value || placeholder}</span>
    }
    
    const parts = []
    let lastIndex = 0
    
    errors.forEach((error, i) => {
      // Add text before error
      if (error.start > lastIndex) {
        parts.push(
          <span key={`text-${i}`} className="invisible">
            {value.substring(lastIndex, error.start)}
          </span>
        )
      }
      
      // Add error text with underline
      parts.push(
        <span
          key={`error-${i}`}
          className="relative cursor-pointer"
          onMouseEnter={() => setActiveError(error)}
          onMouseLeave={() => setActiveError(null)}
        >
          <span className="invisible">{value.substring(error.start, error.end)}</span>
          <span 
            className="absolute inset-0 border-b-2 border-wavy border-error-400"
            style={{ 
              textDecoration: 'underline wavy',
              textDecorationColor: 'var(--color-error-400, #f87171)'
            }}
          />
        </span>
      )
      
      lastIndex = error.end
    })
    
    // Add remaining text
    if (lastIndex < value.length) {
      parts.push(
        <span key="text-end" className="invisible">
          {value.substring(lastIndex)}
        </span>
      )
    }
    
    return parts
  }
  
  return (
    <div className="relative">
      {/* Highlight overlay */}
      <div 
        ref={highlightRef}
        className="absolute inset-0 pointer-events-none overflow-hidden whitespace-pre-wrap break-words p-4 text-base"
        style={{ wordBreak: 'break-word' }}
      >
        {renderHighlightedText()}
      </div>
      
      {/* Actual textarea */}
      <textarea
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full p-4 rounded-xl bg-dark-700/50 border border-dark-600 focus:border-primary-500 focus:outline-none resize-none text-base min-h-[100px]"
        style={{ 
          background: 'transparent',
          position: 'relative',
          zIndex: 1
        }}
        rows={3}
      />
      
      {/* Error indicators */}
      {errors.length > 0 && (
        <div className="flex items-center gap-2 mt-2">
          <span className="text-error-400 text-xs">
            ⚠️ {errors.length} {errors.length === 1 ? 'error' : 'errors'} found
          </span>
          <span className="text-xs text-slate-500 tamil">
            சிவப்பு அடிக்கோடிட்ட இடத்தில் கிளிக் செய்யவும்
          </span>
        </div>
      )}
      
      {/* Error tooltip */}
      {activeError && (
        <div className="absolute z-10 mt-1 left-0 right-0">
          <div className="glass rounded-xl p-4 shadow-lg border border-error-500/30 animate-fade-in">
            <div className="flex items-start gap-3">
              <span className="text-error-400 text-xl">❌</span>
              <div className="flex-1">
                <p className="text-error-400 font-medium line-through">
                  "{activeError.mistake}"
                </p>
                <p className="text-success-400 font-medium mt-1">
                  ✓ "{activeError.correct}"
                </p>
                <p className="text-sm text-slate-400 tamil mt-2">
                  {activeError.explanation}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                // Replace error with correction
                const newValue = value.substring(0, activeError.start) 
                  + activeError.correct 
                  + value.substring(activeError.end)
                onChange(newValue)
                setActiveError(null)
              }}
              className="mt-3 w-full py-2 rounded-lg bg-success-500/20 text-success-400 text-sm font-medium"
            >
              Apply Correction
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

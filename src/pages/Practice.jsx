import { useState, useRef, useEffect } from 'react'
import aiTutor from '../utils/aiTutor'
import speechHandler from '../utils/speechHandler'
import GrammarInput from '../components/GrammarInput'

export default function Practice() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your English tutor. 👋',
      tamil: 'வணக்கம்! நான் உங்கள் ஆங்கில ஆசிரியர்.',
      timestamp: new Date()
    },
    {
      role: 'assistant',
      content: 'Type any sentence in English and I\'ll help you improve! You can also ask me grammar questions.',
      tamil: 'ஏதாவது ஆங்கில வாக்கியத்தை தட்டச்சு செய்யுங்கள், நான் உங்களுக்கு உதவுவேன்! இலக்கண கேள்விகளும் கேட்கலாம்.',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const messagesEndRef = useRef(null)
  
  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])
  
  // Handle send message
  const handleSend = async () => {
    if (!input.trim()) return
    
    const userMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)
    
    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500))
    
    // Get AI response
    const analysis = aiTutor.analyze(userMessage.content)
    
    const assistantMessage = {
      role: 'assistant',
      content: analysis.response,
      tamil: analysis.tamilExplanation,
      hasError: analysis.hasError,
      errors: analysis.errors,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, assistantMessage])
    setIsTyping(false)
    
    // Add to conversation history
    aiTutor.addToHistory('user', userMessage.content)
    aiTutor.addToHistory('assistant', assistantMessage.content)
  }
  
  // Speak message
  const speak = async (text) => {
    setIsSpeaking(true)
    try {
      await speechHandler.speak(text, { rate: 0.8 })
    } catch (error) {
      console.error('Speech error:', error)
    }
    setIsSpeaking(false)
  }
  
  // Quick phrases
  const quickPhrases = [
    'Hello, how are you?',
    'My name is...',
    'I am a student',
    'Good morning teacher'
  ]
  
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="px-4 py-4 border-b border-dark-700">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            🤖
          </div>
          <div>
            <h1 className="font-semibold">AI English Tutor</h1>
            <p className="text-xs text-slate-400 tamil">AI ஆங்கில ஆசிரியர்</p>
          </div>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-lg mx-auto space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-primary-500 text-white rounded-br-md'
                    : 'glass rounded-bl-md'
                }`}
              >
                {/* Message content */}
                <p className="whitespace-pre-wrap">{message.content}</p>
                
                {/* Tamil explanation */}
                {message.tamil && message.role === 'assistant' && (
                  <p className="text-sm text-slate-400 tamil mt-2 pt-2 border-t border-white/10">
                    {message.tamil}
                  </p>
                )}
                
                {/* Error details */}
                {message.errors && message.errors.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    {message.errors.map((error, i) => (
                      <div key={i} className="bg-warning-500/10 rounded-lg p-3 mb-2">
                        <p className="text-sm">
                          <span className="text-error-400 line-through">{error.mistake}</span>
                          {' → '}
                          <span className="text-success-400">{error.correct}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Speak button for assistant */}
                {message.role === 'assistant' && (
                  <button
                    onClick={() => speak(message.content)}
                    className="mt-2 text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"
                  >
                    <span>{isSpeaking ? '🔊' : '🔈'}</span>
                    <span>Listen</span>
                  </button>
                )}
              </div>
            </div>
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="glass rounded-2xl rounded-bl-md p-4">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Quick Phrases */}
      <div className="px-4 py-2 border-t border-dark-700">
        <div className="max-w-lg mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            {quickPhrases.map((phrase, index) => (
              <button
                key={index}
                onClick={() => setInput(phrase)}
                className="px-3 py-1.5 rounded-full glass-light text-sm whitespace-nowrap hover:bg-white/10 transition-colors"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Input */}
      <div className="px-4 py-4 border-t border-dark-700 safe-bottom">
        <div className="max-w-lg mx-auto">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a sentence in English..."
              className="flex-1 px-4 py-3 rounded-xl bg-dark-700 border border-dark-600 focus:border-primary-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

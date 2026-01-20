import { useState } from 'react'
import { getAllVocabulary, searchVocabulary } from '../data'
import { useProgress } from '../hooks/useProgress'
import speechHandler from '../utils/speechHandler'

export default function Vocabulary() {
  const { progress } = useProgress()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedWord, setSelectedWord] = useState(null)
  const [isSpeaking, setIsSpeaking] = useState(false)
  
  const allWords = getAllVocabulary()
  const filteredWords = searchQuery ? searchVocabulary(searchQuery) : allWords
  
  // Speak word
  const speak = async (text) => {
    setIsSpeaking(true)
    try {
      await speechHandler.speak(text, { rate: 0.7 })
    } catch (error) {
      console.error('Speech error:', error)
    }
    setIsSpeaking(false)
  }
  
  // Check if word is mastered
  const isMastered = (wordId) => progress.vocabularyMastered.includes(wordId)
  
  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 py-6 max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Vocabulary</h1>
          <p className="text-slate-400 tamil">சொல்வளம் - {allWords.length} words</p>
        </div>
        
        {/* Stats */}
        <div className="glass-light rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Words Mastered</p>
              <p className="text-2xl font-bold text-success-400">
                {progress.vocabularyMastered.length} / {allWords.length}
              </p>
            </div>
            <div className="text-4xl">📚</div>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search words... (English or Tamil)"
            className="w-full px-4 py-3 pl-10 rounded-xl bg-dark-700 border border-dark-600 focus:border-primary-500 focus:outline-none"
          />
          <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        {/* Word List */}
        <div className="space-y-2">
          {filteredWords.map((word) => (
            <button
              key={word.id}
              onClick={() => setSelectedWord(selectedWord?.id === word.id ? null : word)}
              className={`w-full text-left glass rounded-xl p-4 transition-all ${
                selectedWord?.id === word.id ? 'ring-2 ring-primary-500' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{word.english}</p>
                    {isMastered(word.id) && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-success-500/20 text-success-400">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 tamil">{word.tamil}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speak(word.english)
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  🔊
                </button>
              </div>
              
              {/* Expanded view */}
              {selectedWord?.id === word.id && (
                <div className="mt-4 pt-4 border-t border-dark-600 animate-slide-up">
                  <p className="text-sm text-slate-500 mb-1">Pronunciation:</p>
                  <p className="text-slate-300 mb-3">/{word.pronunciation}/</p>
                  
                  <p className="text-sm text-slate-500 mb-1">Example:</p>
                  <p className="mb-1">{word.example_english}</p>
                  <p className="text-sm text-slate-400 tamil">{word.example_tamil}</p>
                  
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        speak(word.english)
                      }}
                      className="flex-1 py-2 rounded-lg glass-light text-sm flex items-center justify-center gap-2"
                    >
                      <span>🔊</span>
                      <span>Listen</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        speak(word.example_english)
                      }}
                      className="flex-1 py-2 rounded-lg glass-light text-sm flex items-center justify-center gap-2"
                    >
                      <span>📝</span>
                      <span>Example</span>
                    </button>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
        
        {/* Empty state */}
        {filteredWords.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-slate-400">No words found</p>
            <p className="text-sm text-slate-500 tamil">வேறு சொல்லை தேடுங்கள்</p>
          </div>
        )}
      </div>
    </div>
  )
}

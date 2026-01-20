import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { getPackStats } from '../utils/spacedRepetition'

// Import word packs
import officePack from '../data/wordpacks/office.json'

const wordPacks = [officePack]

// Future packs (shown as coming soon)
const futurePacks = [
  { id: 'hospital', name: 'Hospital', nameTamil: 'மருத்துவமனை', icon: '🏥', totalWords: 200, comingSoon: true },
  { id: 'shopping', name: 'Shopping', nameTamil: 'கடை', icon: '🛒', totalWords: 150, comingSoon: true },
  { id: 'travel', name: 'Travel', nameTamil: 'பயணம்', icon: '✈️', totalWords: 200, comingSoon: true },
  { id: 'restaurant', name: 'Restaurant', nameTamil: 'உணவகம்', icon: '🍽️', totalWords: 100, comingSoon: true },
  { id: 'daily', name: 'Daily Life', nameTamil: 'தினசரி', icon: '👋', totalWords: 300, comingSoon: true }
]

export default function WordPacks() {
  const { progress } = useProgress()
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  // Get pack progress
  const getPackProgress = (pack) => {
    const wordReviews = progress.wordReviews || {}
    const stats = getPackStats(pack.words || [], wordReviews)
    const total = pack.totalWords || pack.words?.length || 0
    const learned = stats.familiar + stats.mastered
    return {
      ...stats,
      total,
      learned,
      percentage: total > 0 ? Math.round((learned / total) * 100) : 0
    }
  }
  
  return (
    <div className="px-4 py-6 max-w-lg mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Word Packs</h1>
        <p className="text-slate-400 tamil">சூழ்நிலை வாக்கியங்கள்</p>
      </div>
      
      {/* Description */}
      <div className="glass-light rounded-xl p-4 mb-6">
        <p className="text-sm text-slate-300">
          Learn only the words YOU NEED for each situation. 
          Master words through spaced repetition.
        </p>
        <p className="text-sm text-slate-400 tamil mt-2">
          ஒவ்வொரு சூழ்நிலைக்கும் தேவையான சொற்களை மட்டும் கற்றுக்கொள்ளுங்கள்.
        </p>
      </div>
      
      {/* Active Packs */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Available Packs</h2>
        <div className="space-y-4">
          {wordPacks.map(pack => {
            const packProgress = getPackProgress(pack)
            
            return (
              <Link
                key={pack.id}
                to={`/wordpack/${pack.id}`}
                className="block glass rounded-xl p-5 card-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-2xl shrink-0">
                    {pack.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg">{pack.name}</h3>
                    <p className="text-sm text-slate-400 tamil">{pack.nameTamil}</p>
                    <p className="text-xs text-slate-500 mt-1">{pack.description}</p>
                    
                    {/* Progress Bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>{packProgress.learned} / {packProgress.total} words</span>
                        <span>{packProgress.percentage}%</span>
                      </div>
                      <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all"
                          style={{ width: `${packProgress.percentage}%` }}
                        />
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex gap-3 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-400">
                        🆕 {packProgress.new}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-warning-500/20 text-warning-400">
                        📖 {packProgress.learning}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-success-500/20 text-success-400">
                        ✓ {packProgress.mastered}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-primary-400 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
      
      {/* Coming Soon */}
      <div>
        <h2 className="text-lg font-semibold mb-4 text-slate-500">Coming Soon</h2>
        <div className="grid grid-cols-2 gap-3">
          {futurePacks.map(pack => (
            <div
              key={pack.id}
              className="glass-light rounded-xl p-4 opacity-60 cursor-not-allowed"
            >
              <div className="text-center">
                <span className="text-3xl block mb-2">{pack.icon}</span>
                <p className="font-medium text-sm">{pack.name}</p>
                <p className="text-xs text-slate-500">{pack.totalWords} words</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

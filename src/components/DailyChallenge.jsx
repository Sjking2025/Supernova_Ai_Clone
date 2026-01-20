import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'

// Generate daily challenges based on date
function generateDailyChallenges() {
  const today = new Date().toDateString()
  
  // Use date as seed for consistent challenges per day
  const seed = today.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
  
  const challenges = [
    {
      id: 'vocab',
      icon: '📝',
      title: 'Learn 5 words',
      titleTamil: '5 சொற்கள் கற்கவும்',
      target: 5,
      type: 'vocabulary',
      xp: 10,
      link: '/vocabulary'
    },
    {
      id: 'lesson',
      icon: '📚',
      title: 'Complete 1 lesson',
      titleTamil: '1 பாடம் முடிக்கவும்',
      target: 1,
      type: 'lesson',
      xp: 15,
      link: '/lessons'
    },
    {
      id: 'roleplay',
      icon: '🎭',
      title: 'Practice 1 scenario',
      titleTamil: '1 சூழ்நிலை பயிற்சி',
      target: 1,
      type: 'roleplay',
      xp: 10,
      link: '/roleplay'
    },
    {
      id: 'exercise',
      icon: '🏋️',
      title: 'Do 1 exercise set',
      titleTamil: '1 பயிற்சி தொகுப்பு',
      target: 1,
      type: 'exercise',
      xp: 10,
      link: '/exercises'
    },
    {
      id: 'chat',
      icon: '💬',
      title: 'Chat with AI Tutor',
      titleTamil: 'AI ஆசிரியருடன் உரையாடு',
      target: 3,
      type: 'chat',
      xp: 10,
      link: '/practice'
    }
  ]
  
  // Pick 3 challenges for today based on seed
  const selected = []
  const indices = [seed % 5, (seed + 1) % 5, (seed + 2) % 5]
  indices.forEach(i => {
    if (!selected.find(c => c.id === challenges[i].id)) {
      selected.push(challenges[i])
    }
  })
  
  // Fill to 3 if needed
  while (selected.length < 3) {
    const remaining = challenges.filter(c => !selected.find(s => s.id === c.id))
    if (remaining.length > 0) {
      selected.push(remaining[0])
    } else break
  }
  
  return selected.slice(0, 3)
}

export default function DailyChallenge({ compact = false }) {
  const { progress } = useProgress()
  const [challenges, setChallenges] = useState([])
  const [todayProgress, setTodayProgress] = useState({})
  
  useEffect(() => {
    setChallenges(generateDailyChallenges())
    
    // Load today's progress from localStorage
    const today = new Date().toDateString()
    const stored = localStorage.getItem('dailyChallengeProgress')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (parsed.date === today) {
        setTodayProgress(parsed.progress || {})
      } else {
        // Reset for new day
        localStorage.setItem('dailyChallengeProgress', JSON.stringify({
          date: today,
          progress: {}
        }))
        setTodayProgress({})
      }
    }
  }, [])
  
  // Check completion based on progress
  const getChallengeProgress = (challenge) => {
    const stored = todayProgress[challenge.id] || 0
    return Math.min(stored, challenge.target)
  }
  
  const isChallengeComplete = (challenge) => {
    return getChallengeProgress(challenge) >= challenge.target
  }
  
  const completedCount = challenges.filter(c => isChallengeComplete(c)).length
  const totalXP = challenges.reduce((sum, c) => sum + (isChallengeComplete(c) ? c.xp : 0), 0)
  
  if (compact) {
    return (
      <div className="glass-light rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <span className="font-semibold">Daily Challenge</span>
          </div>
          <span className="text-xs px-2 py-1 rounded-full bg-primary-500/20 text-primary-400">
            {completedCount}/3
          </span>
        </div>
        
        <div className="flex gap-2">
          {challenges.map(challenge => (
            <Link
              key={challenge.id}
              to={challenge.link}
              className={`flex-1 p-2 rounded-lg text-center ${
                isChallengeComplete(challenge)
                  ? 'bg-success-500/20 text-success-400'
                  : 'bg-dark-700 text-slate-400 hover:bg-dark-600'
              }`}
            >
              <span className="text-lg">{challenge.icon}</span>
              {isChallengeComplete(challenge) && <span className="text-xs ml-1">✓</span>}
            </Link>
          ))}
        </div>
      </div>
    )
  }
  
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-semibold text-lg">Daily Challenges</h2>
          <p className="text-xs text-slate-400 tamil">இன்றைய சவால்கள்</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Bonus XP</p>
          <p className="font-bold text-warning-400">+{totalXP}</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {challenges.map(challenge => {
          const current = getChallengeProgress(challenge)
          const complete = isChallengeComplete(challenge)
          
          return (
            <Link
              key={challenge.id}
              to={challenge.link}
              className={`block p-4 rounded-xl transition-all ${
                complete
                  ? 'bg-success-500/10 border border-success-500/30'
                  : 'bg-dark-700/50 border border-transparent hover:border-primary-500/30'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${
                  complete ? 'bg-success-500/20' : 'bg-dark-600'
                }`}>
                  {complete ? '✓' : challenge.icon}
                </div>
                
                <div className="flex-1">
                  <p className={`font-medium ${complete ? 'line-through text-slate-500' : ''}`}>
                    {challenge.title}
                  </p>
                  <p className="text-xs text-slate-500 tamil">{challenge.titleTamil}</p>
                </div>
                
                <div className="text-right">
                  <p className="text-xs text-slate-400">{current}/{challenge.target}</p>
                  <p className="text-xs text-warning-400">+{challenge.xp} XP</p>
                </div>
              </div>
              
              {/* Progress bar */}
              {!complete && (
                <div className="mt-2 h-1 bg-dark-600 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 transition-all"
                    style={{ width: `${(current / challenge.target) * 100}%` }}
                  />
                </div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

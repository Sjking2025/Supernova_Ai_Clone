import { useState, useEffect } from 'react'

// Achievement definitions
const achievements = {
  first_lesson: {
    icon: '🌟',
    title: 'First Step',
    titleTamil: 'முதல் படி',
    description: 'Complete your first lesson',
    condition: (progress) => progress.lessonsCompleted.length >= 1
  },
  five_lessons: {
    icon: '📚',
    title: 'Bookworm',
    titleTamil: 'புத்தகப் புழு',
    description: 'Complete 5 lessons',
    condition: (progress) => progress.lessonsCompleted.length >= 5
  },
  ten_lessons: {
    icon: '🎓',
    title: 'Scholar',
    titleTamil: 'அறிஞர்',
    description: 'Complete 10 lessons',
    condition: (progress) => progress.lessonsCompleted.length >= 10
  },
  twenty_lessons: {
    icon: '🏆',
    title: 'Champion',
    titleTamil: 'வெற்றியாளர்',
    description: 'Complete 20 lessons',
    condition: (progress) => progress.lessonsCompleted.length >= 20
  },
  week_streak: {
    icon: '🔥',
    title: 'On Fire',
    titleTamil: 'தீப்பற்றியது',
    description: '7 day streak',
    condition: (progress) => progress.streakDays >= 7
  },
  month_streak: {
    icon: '💎',
    title: 'Dedicated',
    titleTamil: 'அர்ப்பணிப்பு',
    description: '30 day streak',
    condition: (progress) => progress.streakDays >= 30
  },
  vocab_master_10: {
    icon: '📝',
    title: 'Word Learner',
    titleTamil: 'சொல் கற்பவர்',
    description: 'Master 10 words',
    condition: (progress) => progress.vocabularyMastered?.length >= 10
  },
  vocab_master_50: {
    icon: '📖',
    title: 'Word Expert',
    titleTamil: 'சொல் நிபுணர்',
    description: 'Master 50 words',
    condition: (progress) => progress.vocabularyMastered?.length >= 50
  },
  level_5: {
    icon: '⭐',
    title: 'Rising Star',
    titleTamil: 'வளரும் நட்சத்திரம்',
    description: 'Reach level 5',
    condition: (progress) => progress.level >= 5
  },
  level_10: {
    icon: '🌙',
    title: 'Night Owl',
    titleTamil: 'இரவு ஆந்தை',
    description: 'Reach level 10',
    condition: (progress) => progress.level >= 10
  },
  roleplay_master: {
    icon: '🎭',
    title: 'Actor',
    titleTamil: 'நடிகர்',
    description: 'Complete 5 role-play scenarios',
    condition: (progress) => (progress.practiceHistory?.filter(p => p.type === 'roleplay').length || 0) >= 5
  },
  perfect_score: {
    icon: '💯',
    title: 'Perfect',
    titleTamil: 'சரியானது',
    description: 'Get 100% on any lesson',
    condition: (progress) => progress.practiceHistory?.some(p => p.score === 100)
  }
}

export default function AchievementPopup({ achievement, onClose }) {
  const [show, setShow] = useState(false)
  
  useEffect(() => {
    // Animate in
    setTimeout(() => setShow(true), 100)
    
    // Auto close after 4 seconds
    const timer = setTimeout(() => {
      setShow(false)
      setTimeout(onClose, 300)
    }, 4000)
    
    return () => clearTimeout(timer)
  }, [onClose])
  
  if (!achievement || !achievements[achievement]) return null
  
  const ach = achievements[achievement]
  
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
      show ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => {
          setShow(false)
          setTimeout(onClose, 300)
        }}
      />
      
      {/* Popup */}
      <div className={`relative glass rounded-2xl p-8 max-w-sm w-full text-center transform transition-all duration-500 ${
        show ? 'scale-100 translate-y-0' : 'scale-75 translate-y-8'
      }`}>
        {/* Confetti effect */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-bounce"
              style={{
                left: `${10 + (i * 7)}%`,
                top: '-10%',
                backgroundColor: ['#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b'][i % 4],
                animationDelay: `${i * 0.1}s`,
                animationDuration: '1.5s'
              }}
            />
          ))}
        </div>
        
        {/* Icon */}
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full animate-pulse-slow" />
          <div className="absolute inset-2 bg-dark-800 rounded-full flex items-center justify-center">
            <span className="text-5xl">{ach.icon}</span>
          </div>
        </div>
        
        {/* Text */}
        <p className="text-sm text-primary-400 mb-1">🏆 Achievement Unlocked!</p>
        <h2 className="text-2xl font-bold mb-1">{ach.title}</h2>
        <p className="text-slate-400 tamil mb-2">{ach.titleTamil}</p>
        <p className="text-sm text-slate-500">{ach.description}</p>
        
        {/* Close button */}
        <button
          onClick={() => {
            setShow(false)
            setTimeout(onClose, 300)
          }}
          className="mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
        >
          Awesome! 🎉
        </button>
      </div>
    </div>
  )
}

// Export achievements for use elsewhere
export { achievements }

import { useProgress } from '../hooks/useProgress'
import { getLessonStats, getAllLessons } from '../data'

// Achievement definitions
const achievements = {
  first_lesson: { icon: '🌟', title: 'First Step', description: 'Complete your first lesson' },
  five_lessons: { icon: '📚', title: 'Bookworm', description: 'Complete 5 lessons' },
  ten_lessons: { icon: '🎓', title: 'Scholar', description: 'Complete 10 lessons' },
  twenty_lessons: { icon: '🏆', title: 'Champion', description: 'Complete 20 lessons' },
  week_streak: { icon: '🔥', title: 'On Fire', description: '7 day streak' },
  month_streak: { icon: '💎', title: 'Dedicated', description: '30 day streak' },
  vocab_master_10: { icon: '📝', title: 'Word Learner', description: 'Master 10 words' },
  vocab_master_50: { icon: '📖', title: 'Word Expert', description: 'Master 50 words' },
  vocab_master_100: { icon: '🧠', title: 'Word Master', description: 'Master 100 words' },
  level_5: { icon: '⭐', title: 'Rising Star', description: 'Reach level 5' },
  level_10: { icon: '🌙', title: 'Night Owl', description: 'Reach level 10' }
}

export default function Profile() {
  const { progress, levelProgress } = useProgress()
  const stats = getLessonStats()
  const lessons = getAllLessons()
  
  // Calculate days learning
  const daysLearning = progress.lessonsCompleted.length > 0 
    ? Math.ceil((new Date() - new Date(progress.lastActiveDate || new Date())) / (1000 * 60 * 60 * 24)) + progress.streakDays
    : 0
  
  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 py-6 max-w-lg mx-auto">
        {/* Profile Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-4xl mx-auto mb-4">
            🎓
          </div>
          <h1 className="text-2xl font-bold">Student</h1>
          <p className="text-slate-400 tamil">மாணவர்</p>
        </div>
        
        {/* Level Card */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-slate-400">Current Level</p>
              <p className="text-4xl font-bold gradient-text">Level {progress.level}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Total XP</p>
              <p className="text-2xl font-bold text-primary-400">{progress.xp}</p>
            </div>
          </div>
          
          {/* XP Progress */}
          <div>
            <div className="flex justify-between text-sm text-slate-400 mb-1">
              <span>{progress.xp % 100} XP</span>
              <span>100 XP to Level {progress.level + 1}</span>
            </div>
            <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full progress-glow transition-all"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="glass-light rounded-xl p-4">
            <p className="text-3xl font-bold text-primary-400">{progress.lessonsCompleted.length}</p>
            <p className="text-sm text-slate-400">Lessons Done</p>
            <p className="text-xs text-slate-500 tamil">முடிக்கப்பட்ட பாடங்கள்</p>
          </div>
          <div className="glass-light rounded-xl p-4">
            <p className="text-3xl font-bold text-warning-400">{progress.streakDays}</p>
            <p className="text-sm text-slate-400">Day Streak 🔥</p>
            <p className="text-xs text-slate-500 tamil">தொடர்ச்சியான நாட்கள்</p>
          </div>
          <div className="glass-light rounded-xl p-4">
            <p className="text-3xl font-bold text-success-400">{progress.vocabularyMastered.length}</p>
            <p className="text-sm text-slate-400">Words Mastered</p>
            <p className="text-xs text-slate-500 tamil">கற்ற சொற்கள்</p>
          </div>
          <div className="glass-light rounded-xl p-4">
            <p className="text-3xl font-bold text-accent-400">{progress.achievements.length}</p>
            <p className="text-sm text-slate-400">Achievements</p>
            <p className="text-xs text-slate-500 tamil">சாதனைகள்</p>
          </div>
        </div>
        
        {/* Achievements */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Achievements</h2>
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(achievements).map(([id, achievement]) => {
              const earned = progress.achievements.includes(id)
              return (
                <div
                  key={id}
                  className={`glass-light rounded-xl p-3 text-center transition-all ${
                    earned ? '' : 'opacity-40 grayscale'
                  }`}
                >
                  <div className="text-2xl mb-1">{achievement.icon}</div>
                  <p className="text-xs font-medium truncate">{achievement.title}</p>
                </div>
              )
            })}
          </div>
        </div>
        
        {/* Learning Progress */}
        <div className="glass-light rounded-xl p-4 mb-6">
          <h2 className="font-semibold mb-3">Learning Progress</h2>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Beginner</span>
                <span>{progress.lessonsCompleted.filter(id => lessons.find(l => l.id === id)?.level === 'beginner').length} / {stats.byLevel.beginner}</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-success-500 rounded-full"
                  style={{ 
                    width: `${(progress.lessonsCompleted.filter(id => lessons.find(l => l.id === id)?.level === 'beginner').length / stats.byLevel.beginner) * 100}%` 
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Intermediate</span>
                <span>0 / {stats.byLevel.intermediate}</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <div className="h-full bg-warning-500 rounded-full" style={{ width: '0%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Advanced</span>
                <span>0 / {stats.byLevel.advanced}</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <div className="h-full bg-error-500 rounded-full" style={{ width: '0%' }} />
              </div>
            </div>
          </div>
        </div>
        
        {/* App Info */}
        <div className="text-center text-sm text-slate-500">
          <p className="mb-1">Supernova Free v1.0.0</p>
          <p className="tamil">100% இலவசம் • Open Source</p>
          <p className="mt-2">Made with ❤️ for Tamil Students</p>
        </div>
      </div>
    </div>
  )
}

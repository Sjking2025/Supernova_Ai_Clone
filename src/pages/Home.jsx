import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { getLessonStats, getAllLessons } from '../data'
import DailyChallenge from '../components/DailyChallenge'

export default function Home() {
  const { progress, loading, levelProgress } = useProgress()
  const stats = getLessonStats()
  const lessons = getAllLessons()
  
  // Get recommended lesson
  const getRecommendedLesson = () => {
    // First incomplete lesson
    const incomplete = lessons.find(l => !progress.lessonsCompleted.includes(l.id))
    return incomplete || lessons[0]
  }
  
  const recommendedLesson = getRecommendedLesson()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">✦</div>
          <p className="text-slate-400">Loading<span className="loading-dots"></span></p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="px-4 py-6 max-w-lg mx-auto animate-fade-in">
      {/* Welcome Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">
          Welcome back! 👋
        </h1>
        <p className="text-slate-400 tamil">
          இன்று கற்க தயாரா?
        </p>
      </div>
      
      {/* Progress Card */}
      <div className="glass rounded-2xl p-5 mb-6 card-hover">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm mb-1">Your Level</p>
            <p className="text-3xl font-bold gradient-text">Level {progress.level}</p>
          </div>
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <span className="text-2xl">🎓</span>
          </div>
        </div>
        
        {/* XP Progress Bar */}
        <div className="mb-2">
          <div className="flex justify-between text-sm text-slate-400 mb-1">
            <span>{progress.xp % 100} / 100 XP</span>
            <span>Level {progress.level + 1}</span>
          </div>
          <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full progress-glow transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass-light rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-primary-400">{progress.lessonsCompleted.length}</p>
          <p className="text-xs text-slate-400 mt-1">Lessons Done</p>
        </div>
        <div className="glass-light rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-warning-400">{progress.streakDays}</p>
          <p className="text-xs text-slate-400 mt-1">Day Streak 🔥</p>
        </div>
        <div className="glass-light rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-success-400">{progress.vocabularyMastered.length}</p>
          <p className="text-xs text-slate-400 mt-1">Words Known</p>
        </div>
      </div>
      
      {/* Continue Learning Card */}
      {recommendedLesson && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Continue Learning</h2>
          <Link 
            to={`/lesson/${recommendedLesson.id}`}
            className="block glass rounded-2xl p-5 card-hover border border-primary-500/30"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-2xl">
                {recommendedLesson.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{recommendedLesson.title_english}</p>
                <p className="text-sm text-slate-400 tamil">{recommendedLesson.title_tamil}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-400">
                    {recommendedLesson.level}
                  </span>
                  <span className="text-xs text-slate-500">
                    ~{recommendedLesson.estimated_time} min
                  </span>
                </div>
              </div>
              <div className="text-primary-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      )}
      
      {/* Daily Challenge */}
      <div className="mb-6">
        <DailyChallenge />
      </div>
      
      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Quick Practice</h2>
        <div className="grid grid-cols-2 gap-3">
          <Link 
            to="/practice"
            className="glass-light rounded-xl p-4 card-hover flex flex-col items-center text-center"
          >
            <span className="text-3xl mb-2">💬</span>
            <span className="font-medium">AI Tutor</span>
            <span className="text-xs text-slate-400 tamil">AI ஆசிரியர்</span>
          </Link>
          <Link 
            to="/roleplay"
            className="glass-light rounded-xl p-4 card-hover flex flex-col items-center text-center"
          >
            <span className="text-3xl mb-2">🎭</span>
            <span className="font-medium">Role-Play</span>
            <span className="text-xs text-slate-400 tamil">உரையாடல்</span>
          </Link>
          <Link 
            to="/exercises"
            className="glass-light rounded-xl p-4 card-hover flex flex-col items-center text-center"
          >
            <span className="text-3xl mb-2">🏋️</span>
            <span className="font-medium">Exercises</span>
            <span className="text-xs text-slate-400 tamil">பயிற்சிகள்</span>
          </Link>
          <Link 
            to="/wordpacks"
            className="glass-light rounded-xl p-4 card-hover flex flex-col items-center text-center"
          >
            <span className="text-3xl mb-2">📚</span>
            <span className="font-medium">Word Packs</span>
            <span className="text-xs text-slate-400 tamil">சொல் தொகுப்புகள்</span>
          </Link>
        </div>
      </div>
      
      {/* Daily Goal */}
      <div className="glass-light rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Daily Goal</h2>
          <span className="text-xs px-2 py-1 rounded-full bg-success-500/20 text-success-400">
            {Math.min(progress.lessonsCompleted.length, 3)}/3 ✓
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${progress.lessonsCompleted.length >= 1 ? 'bg-success-500' : 'bg-dark-600'}`}>
              {progress.lessonsCompleted.length >= 1 && <span className="text-xs">✓</span>}
            </div>
            <span className={progress.lessonsCompleted.length >= 1 ? 'text-slate-300' : 'text-slate-500'}>
              Complete 1 lesson
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${progress.lessonsCompleted.length >= 2 ? 'bg-success-500' : 'bg-dark-600'}`}>
              {progress.lessonsCompleted.length >= 2 && <span className="text-xs">✓</span>}
            </div>
            <span className={progress.lessonsCompleted.length >= 2 ? 'text-slate-300' : 'text-slate-500'}>
              Complete 2 lessons
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${progress.lessonsCompleted.length >= 3 ? 'bg-success-500' : 'bg-dark-600'}`}>
              {progress.lessonsCompleted.length >= 3 && <span className="text-xs">✓</span>}
            </div>
            <span className={progress.lessonsCompleted.length >= 3 ? 'text-slate-300' : 'text-slate-500'}>
              Complete 3 lessons
            </span>
          </div>
        </div>
      </div>
      
      {/* Total Stats Footer */}
      <div className="mt-6 text-center text-sm text-slate-500">
        <p>📚 {stats.total} lessons • 📝 {stats.totalVocabulary} words</p>
        <p className="tamil mt-1">100% இலவசம் • எப்போதும் இலவசம்</p>
      </div>
    </div>
  )
}

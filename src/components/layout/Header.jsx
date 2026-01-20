import { Link } from 'react-router-dom'
import { useProgress } from '../../hooks/useProgress'

export default function Header() {
  const { progress } = useProgress()
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass safe-top">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <span className="text-white text-lg">✦</span>
          </div>
          <span className="font-bold text-lg gradient-text">Supernova</span>
        </Link>
        
        {/* Stats */}
        <div className="flex items-center gap-3">
          {/* Streak */}
          <div className="flex items-center gap-1 text-sm">
            <span className="streak-fire">🔥</span>
            <span className="font-semibold text-warning-400">{progress.streakDays}</span>
          </div>
          
          {/* XP */}
          <div className="flex items-center gap-1 text-sm">
            <span>⭐</span>
            <span className="font-semibold text-primary-400">{progress.xp}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

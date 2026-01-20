import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { getAllLessons, getCategories } from '../data'

export default function Lessons() {
  const { progress, isLessonCompleted } = useProgress()
  const lessons = getAllLessons()
  const categories = getCategories()
  
  const [activeCategory, setActiveCategory] = useState('all')
  const [viewMode, setViewMode] = useState('list') // 'list' or 'grid'
  
  // Filter lessons
  const filteredLessons = activeCategory === 'all' 
    ? lessons 
    : lessons.filter(l => l.category === activeCategory)
  
  return (
    <div className="px-4 py-6 max-w-lg mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Lessons</h1>
        <p className="text-slate-400 tamil">பாடங்கள் - {lessons.length} total</p>
      </div>
      
      {/* Category Filter */}
      <div className="mb-6 overflow-x-auto pb-2 -mx-4 px-4">
        <div className="flex gap-2 min-w-max">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-primary-500 text-white'
                : 'glass-light text-slate-300 hover:bg-white/10'
            }`}
          >
            All ({lessons.length})
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${
                activeCategory === cat.id
                  ? 'bg-primary-500 text-white'
                  : 'glass-light text-slate-300 hover:bg-white/10'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Progress Summary */}
      <div className="glass-light rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Completed</p>
            <p className="text-xl font-bold">
              {progress.lessonsCompleted.length} / {lessons.length}
            </p>
          </div>
          <div className="w-16 h-16 relative">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18" cy="18" r="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                className="text-dark-700"
              />
              <circle
                cx="18" cy="18" r="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={`${(progress.lessonsCompleted.length / lessons.length) * 94.2} 94.2`}
                strokeLinecap="round"
                className="text-primary-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">
              {Math.round((progress.lessonsCompleted.length / lessons.length) * 100)}%
            </div>
          </div>
        </div>
      </div>
      
      {/* Lessons List */}
      <div className="space-y-3">
        {filteredLessons.map((lesson, index) => {
          const completed = isLessonCompleted(lesson.id)
          const isLocked = index > 0 && !isLessonCompleted(filteredLessons[index - 1]?.id) && !completed
          
          return (
            <Link
              key={lesson.id}
              to={isLocked ? '#' : `/lesson/${lesson.id}`}
              className={`block glass rounded-xl p-4 card-hover transition-all ${
                isLocked ? 'opacity-50 cursor-not-allowed' : ''
              } ${completed ? 'border border-success-500/30' : ''}`}
              onClick={(e) => isLocked && e.preventDefault()}
            >
              <div className="flex items-center gap-4">
                {/* Lesson Number/Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                  completed 
                    ? 'bg-success-500/20 text-success-400' 
                    : isLocked
                      ? 'bg-dark-700 text-slate-500'
                      : 'bg-gradient-to-br from-primary-500/20 to-accent-500/20'
                }`}>
                  {completed ? '✓' : isLocked ? '🔒' : lesson.icon}
                </div>
                
                {/* Lesson Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`font-medium truncate ${isLocked ? 'text-slate-500' : ''}`}>
                      {lesson.title_english}
                    </p>
                    {completed && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-success-500/20 text-success-400">
                        Done
                      </span>
                    )}
                  </div>
                  <p className={`text-sm truncate tamil ${isLocked ? 'text-slate-600' : 'text-slate-400'}`}>
                    {lesson.title_tamil}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">
                      {lesson.vocabulary?.length || 0} words
                    </span>
                    <span className="text-xs text-slate-600">•</span>
                    <span className="text-xs text-slate-500">
                      ~{lesson.estimated_time} min
                    </span>
                  </div>
                </div>
                
                {/* Arrow */}
                {!isLocked && (
                  <div className="text-slate-500">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </Link>
          )
        })}
      </div>
      
      {/* Empty State */}
      {filteredLessons.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">📚</p>
          <p className="text-slate-400">No lessons in this category yet</p>
          <p className="text-sm text-slate-500 tamil">விரைவில் வரும்!</p>
        </div>
      )}
    </div>
  )
}

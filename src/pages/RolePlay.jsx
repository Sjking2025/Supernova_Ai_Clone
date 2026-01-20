import { useState } from 'react'
import { Link } from 'react-router-dom'
import scenarios from '../data/scenarios.json'
import { useProgress } from '../hooks/useProgress'

export default function RolePlay() {
  const { progress } = useProgress()
  const [filter, setFilter] = useState('all')
  
  const filteredScenarios = filter === 'all' 
    ? scenarios 
    : scenarios.filter(s => s.difficulty === filter)
  
  // Check if scenario is completed
  const isCompleted = (scenarioId) => {
    return progress.practiceHistory?.some(p => p.scenarioId === scenarioId)
  }
  
  return (
    <div className="px-4 py-6 max-w-lg mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Role-Play Practice</h1>
        <p className="text-slate-400 tamil">நடைமுறை உரையாடல் பயிற்சி</p>
      </div>
      
      {/* Description */}
      <div className="glass-light rounded-xl p-4 mb-6">
        <p className="text-sm text-slate-300">
          Practice real-world conversations in different scenarios. 
          Choose the best response and learn from feedback!
        </p>
        <p className="text-sm text-slate-400 tamil mt-2">
          வெவ்வேறு சூழ்நிலைகளில் உண்மையான உரையாடல்களை பயிற்சி செய்யுங்கள்.
        </p>
      </div>
      
      {/* Difficulty Filter */}
      <div className="flex gap-2 mb-6">
        {['all', 'beginner', 'intermediate'].map(level => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
              filter === level
                ? 'bg-primary-500 text-white'
                : 'glass-light text-slate-300 hover:bg-white/10'
            }`}
          >
            {level === 'all' ? 'All' : level}
          </button>
        ))}
      </div>
      
      {/* Scenarios Grid */}
      <div className="space-y-4">
        {filteredScenarios.map(scenario => (
          <Link
            key={scenario.id}
            to={`/roleplay/${scenario.id}`}
            className="block glass rounded-xl p-5 card-hover"
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-2xl shrink-0">
                {scenario.icon}
              </div>
              
              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{scenario.title_english}</h3>
                  {isCompleted(scenario.id) && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-success-500/20 text-success-400">
                      ✓
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-400 tamil mb-2">{scenario.title_tamil}</p>
                <p className="text-xs text-slate-500 line-clamp-2 tamil">
                  {scenario.description_tamil}
                </p>
                
                <div className="flex items-center gap-3 mt-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    scenario.difficulty === 'beginner' 
                      ? 'bg-success-500/20 text-success-400'
                      : 'bg-warning-500/20 text-warning-400'
                  }`}>
                    {scenario.difficulty}
                  </span>
                  <span className="text-xs text-slate-500">
                    ~{scenario.estimated_time} min
                  </span>
                  <span className="text-xs text-slate-500">
                    {scenario.dialogue.filter(d => d.speaker === 'system').length} responses
                  </span>
                </div>
              </div>
              
              {/* Arrow */}
              <div className="text-slate-500 shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      {/* Empty State */}
      {filteredScenarios.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">🎭</p>
          <p className="text-slate-400">No scenarios in this category</p>
        </div>
      )}
    </div>
  )
}

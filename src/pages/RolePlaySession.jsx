import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import scenarios from '../data/scenarios.json'
import { useProgress } from '../hooks/useProgress'
import { addPracticeSession } from '../utils/progressManager'
import speechHandler from '../utils/speechHandler'

export default function RolePlaySession() {
  const { scenarioId } = useParams()
  const navigate = useNavigate()
  const { earnXP } = useProgress()
  
  const [scenario, setScenario] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  
  useEffect(() => {
    const found = scenarios.find(s => s.id === scenarioId)
    if (found) {
      setScenario(found)
      setTotalQuestions(found.dialogue.filter(d => d.speaker === 'system').length)
    } else {
      navigate('/roleplay')
    }
  }, [scenarioId, navigate])
  
  if (!scenario) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-4xl animate-bounce">🎭</div>
      </div>
    )
  }
  
  const currentDialogue = scenario.dialogue[currentStep]
  const isUserTurn = currentDialogue?.speaker === 'system'
  
  // Speak text
  const speak = async (text) => {
    setIsSpeaking(true)
    try {
      await speechHandler.speak(text, { rate: 0.8 })
    } catch (error) {
      console.error('Speech error:', error)
    }
    setIsSpeaking(false)
  }
  
  // Handle option selection
  const handleSelect = (option, index) => {
    if (selectedOption !== null) return
    
    setSelectedOption(index)
    setShowFeedback(true)
    
    if (option.correct) {
      setScore(prev => prev + 1)
    }
  }
  
  // Move to next step
  const nextStep = () => {
    setSelectedOption(null)
    setShowFeedback(false)
    
    if (currentStep < scenario.dialogue.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Complete scenario
      completeScenario()
    }
  }
  
  // Complete the scenario
  const completeScenario = async () => {
    setIsComplete(true)
    
    // Calculate percentage
    const percentage = Math.round((score / totalQuestions) * 100)
    
    // Award XP based on score
    const xpEarned = Math.round((percentage / 100) * 20) + 5
    await earnXP(xpEarned, 'roleplay')
    
    // Save to practice history
    await addPracticeSession({
      type: 'roleplay',
      scenarioId: scenario.id,
      score: percentage,
      xpEarned
    })
  }
  
  // Calculate progress
  const progress = ((currentStep + 1) / scenario.dialogue.length) * 100
  
  return (
    <div className="min-h-screen pb-24">
      {/* Progress Bar */}
      <div className="fixed top-14 left-0 right-0 z-40 bg-dark-900/80 backdrop-blur-sm">
        <div className="max-w-lg mx-auto px-4 py-2">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/roleplay')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-sm text-slate-400">
              {score}/{totalQuestions}
            </span>
          </div>
        </div>
      </div>
      
      <div className="pt-12 px-4 max-w-lg mx-auto">
        {!isComplete ? (
          <div className="animate-slide-up">
            {/* Scenario Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-sm mb-2">
                <span>{scenario.icon}</span>
                <span>{scenario.title_english}</span>
              </div>
              <p className="text-xs text-slate-500">{scenario.setting}</p>
            </div>
            
            {/* Dialogue Display */}
            {!isUserTurn ? (
              // NPC speaking
              <div className="glass rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center text-sm">
                    {currentDialogue.speaker === 'Shopkeeper' ? '🧑‍💼' :
                     currentDialogue.speaker === 'Doctor' ? '👨‍⚕️' :
                     currentDialogue.speaker === 'Waiter' ? '🧑‍🍳' :
                     currentDialogue.speaker === 'Interviewer' ? '👔' :
                     currentDialogue.speaker === 'Receptionist' ? '💁' : '👤'}
                  </div>
                  <span className="text-sm font-medium text-slate-400">
                    {currentDialogue.speaker}
                  </span>
                </div>
                
                <p className="text-lg mb-2">{currentDialogue.text}</p>
                <p className="text-sm text-slate-400 tamil">{currentDialogue.tamil}</p>
                
                <button
                  onClick={() => speak(currentDialogue.text)}
                  disabled={isSpeaking}
                  className="mt-4 flex items-center gap-2 text-primary-400 text-sm"
                >
                  <span>{isSpeaking ? '🔊' : '🔈'}</span>
                  <span>Listen</span>
                </button>
              </div>
            ) : (
              // User's turn
              <div className="mb-6">
                <div className="glass-light rounded-xl p-4 mb-4">
                  <p className="text-sm text-slate-400 mb-1">Your turn:</p>
                  <p className="tamil">{currentDialogue.instruction_tamil}</p>
                </div>
                
                <div className="space-y-3">
                  {currentDialogue.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelect(option, index)}
                      disabled={selectedOption !== null}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        selectedOption === null
                          ? 'glass hover:bg-white/10'
                          : option.correct
                            ? 'bg-success-500/20 border border-success-500'
                            : selectedOption === index
                              ? 'bg-error-500/20 border border-error-500'
                              : 'glass opacity-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-sm ${
                          selectedOption === null
                            ? 'bg-dark-600'
                            : option.correct
                              ? 'bg-success-500 text-white'
                              : selectedOption === index
                                ? 'bg-error-500 text-white'
                                : 'bg-dark-600'
                        }`}>
                          {selectedOption !== null && option.correct
                            ? '✓'
                            : selectedOption === index && !option.correct
                              ? '✗'
                              : String.fromCharCode(65 + index)}
                        </span>
                        <span className="flex-1">{option.text}</span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {/* Feedback */}
                {showFeedback && (
                  <div className={`mt-4 p-4 rounded-xl animate-slide-up ${
                    currentDialogue.options[selectedOption]?.correct
                      ? 'bg-success-500/10 border border-success-500/30'
                      : 'bg-warning-500/10 border border-warning-500/30'
                  }`}>
                    <p className="font-medium mb-1">
                      {currentDialogue.options[selectedOption]?.correct
                        ? '✓ Correct! சரி!'
                        : '✗ ' + currentDialogue.options[selectedOption]?.feedback}
                    </p>
                    {currentDialogue.options[selectedOption]?.correct && (
                      <p className="text-sm text-slate-400">
                        {currentDialogue.options[selectedOption]?.feedback}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
            
            {/* Next Button */}
            {(!isUserTurn || showFeedback) && (
              <button
                onClick={nextStep}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
              >
                {currentStep < scenario.dialogue.length - 1 ? 'Continue' : 'Complete'}
              </button>
            )}
          </div>
        ) : (
          // Completion Screen
          <div className="animate-bounce-in text-center pt-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-success-500 to-primary-500 flex items-center justify-center text-5xl mx-auto mb-6">
              🎉
            </div>
            <h1 className="text-3xl font-bold mb-2">Scenario Complete!</h1>
            <p className="text-slate-400 tamil text-lg mb-6">சூழ்நிலை முடிந்தது!</p>
            
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-400">
                    {Math.round((score / totalQuestions) * 100)}%
                  </p>
                  <p className="text-sm text-slate-400">Score</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-warning-400">
                    +{Math.round((score / totalQuestions) * 20) + 5}
                  </p>
                  <p className="text-sm text-slate-400">XP Earned</p>
                </div>
              </div>
            </div>
            
            {/* Tips */}
            {scenario.tips && scenario.tips.length > 0 && (
              <div className="glass-light rounded-xl p-4 mb-6 text-left">
                <p className="font-semibold mb-2">💡 Tips to Remember</p>
                {scenario.tips.map((tip, index) => (
                  <p key={index} className="text-sm text-slate-400 tamil mb-1">
                    • {tip.tamil}
                  </p>
                ))}
              </div>
            )}
            
            <div className="space-y-3">
              <button
                onClick={() => {
                  setCurrentStep(0)
                  setScore(0)
                  setSelectedOption(null)
                  setShowFeedback(false)
                  setIsComplete(false)
                }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
              >
                Try Again
              </button>
              <button
                onClick={() => navigate('/roleplay')}
                className="w-full py-4 rounded-xl glass-light font-medium"
              >
                Back to Scenarios
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
